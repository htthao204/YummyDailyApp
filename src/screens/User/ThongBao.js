import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Animated,
  Alert,
  Modal,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { fetchMyInfo } from "../../api/userApi";
import {
  getNotificationByUserId,
  markNotificationAsRead,
} from "../../api/notificationApi";
import Header from "../../components/Header";
import { useTheme } from "../context/ThemeContext";
import {
  connectWebSocket,
  disconnectWebSocket,
} from "../../api/WebSocketClient";

// Hàm định dạng thời gian
const formatTime = (dateString) => {
  if (!dateString || typeof dateString !== "string") {
    console.warn("Invalid date string:", dateString);
    return "Không xác định";
  }
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    console.warn("Invalid Date for:", dateString);
    return "Không xác định";
  }
  return date.toLocaleString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const ThongBao = ({ navigation }) => {
  const { theme } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const [sortOrder, setSortOrder] = useState("newest");
  const [notifications, setNotifications] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [connectionStatus, setConnectionStatus] =
    useState("🔄 Đang kết nối...");

  // Lấy thông tin người dùng
  useEffect(() => {
    const getMyInfo = async () => {
      try {
        const response = await fetchMyInfo();
        setCurrentUser(response);
      } catch (error) {
        console.error("Lỗi khi lấy thông tin người dùng:", error.message);
      }
    };
    getMyInfo();
  }, []);

  // Lấy danh sách thông báo ban đầu
  useEffect(() => {
    const getNotifications = async () => {
      try {
        const result = await getNotificationByUserId(currentUser?.userId);
        if (Array.isArray(result)) {
          setNotifications(result);
        } else {
          console.warn("Dữ liệu thông báo không phải mảng:", result);
          setNotifications([]);
        }
      } catch (error) {
        console.error("❌ Lỗi khi lấy danh sách thông báo:", error.message);
        setNotifications([]);
      }
    };
    if (currentUser?.userId) {
      getNotifications();
    }
  }, [currentUser?.userId]);
  useEffect(() => {
    if (currentUser?.userId) {
      // Hàm xử lý khi nhận được thông báo mới
      const handleMessageReceived = (messageBody) => {
        try {
          const newNotification = JSON.parse(messageBody); // Parse dữ liệu từ WebSocket
          setNotifications((prev) => [newNotification, ...prev]); // Thêm thông báo mới vào đầu danh sách
          setConnectionStatus("✅ Đã kết nối");
        } catch (error) {
          console.error("❌ Lỗi xử lý thông báo:", error);
        }
      };

      // Hàm xử lý khi kết nối thành công
      const handleConnect = () => {
        setConnectionStatus("✅ Đã kết nối");
      };

      // Hàm xử lý lỗi
      const handleError = (error) => {
        setConnectionStatus("❌ Lỗi kết nối");
        console.error("WebSocket error:", error);
      };

      // Kết nối WebSocket
      connectWebSocket(handleMessageReceived, handleConnect, handleError);

      // Ngắt kết nối khi component unmount
      return () => {
        disconnectWebSocket();
        setConnectionStatus("🔌 Đã ngắt kết nối");
      };
    }
  }, [currentUser?.userId]);
  // Hiệu ứng fade-in cho toàn bộ màn hình
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  // Hiệu ứng slide cho dropdown
  useEffect(() => {
    if (modalVisible) {
      Animated.timing(slideAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [modalVisible]);

  // Sắp xếp thông báo
  const sortedNotifications = [...notifications].sort((a, b) => {
    const dateA = new Date(a.createdAt);
    const dateB = new Date(b.createdAt);
    return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
  });

  // Đánh dấu thông báo là đã đọc
  const markAsRead = async (notificationId) => {
    try {
      await markNotificationAsRead(notificationId, true);
      setNotifications((prev) =>
        prev.map((n) =>
          n.notificationId === notificationId ? { ...n, read: true } : n
        )
      );
    } catch (error) {
      console.error("❌ Lỗi khi đánh dấu thông báo:", error.message);
      Alert.alert(
        "Lỗi",
        "Không thể đánh dấu thông báo là đã đọc. Vui lòng thử lại."
      );
    }
  };

  // Xử lý nhấn giữ để đánh dấu đã đọc
  const handleLongPress = (item) => {
    if (!item.read) {
      Alert.alert(
        "Thông báo",
        "Bạn muốn đánh dấu là đã đọc?",
        [
          { text: "Hủy", style: "cancel" },
          {
            text: "Đánh dấu",
            onPress: () => markAsRead(item.notificationId),
          },
        ],
        { cancelable: true }
      );
    }
  };

  // Render mỗi mục thông báo
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.notificationItem,
        { borderColor: theme.text, backgroundColor: theme.lightbg },
        !item.read && [
          styles.unreadItem,
          {
            borderLeftColor: theme.primary,
            backgroundColor: theme.success,
          },
        ],
      ]}
      onLongPress={() => handleLongPress(item)}
      delayLongPress={300}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name={
            item.notificationType === "NEW_RECIPE_SUBMISSION"
              ? "restaurant-outline"
              : "notifications-outline"
          }
          size={24}
          color={!item.read ? theme.primary : theme.primary}
        />
      </View>
      <View style={styles.contentContainer}>
        <Text
          style={[
            styles.notificationTitle,
            { color: theme.text },
            !item.read && styles.unreadTitle,
          ]}
        >
          {item.title}
        </Text>
        <Text
          style={[
            styles.notificationMessage,
            { color: theme.text },
            !item.read && styles.unreadMessage,
          ]}
        >
          {item.message}
        </Text>
        <Text style={[styles.notificationTime, { color: theme.secondary }]}>
          {formatTime(item.createdAt)}
        </Text>
      </View>
      {!item.read && (
        <View style={[styles.unreadDot, { backgroundColor: theme.primary }]} />
      )}
    </TouchableOpacity>
  );

  // Hiển thị khi không có thông báo
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons
        name="notifications-off-outline"
        size={48}
        color={theme.secondary}
      />
      <Text style={[styles.emptyText, { color: theme.text }]}>
        Không có thông báo
      </Text>
    </View>
  );

  // Tính số thông báo chưa đọc
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <Animated.View
      style={[
        styles.container,
        { opacity: fadeAnim, backgroundColor: theme.background },
      ]}
    >
      <Header
        showBackButton={true}
        showMenuButton={false}
        title="Thông báo"
        hasUnread={unreadCount > 0}
      />
      <View
        style={[styles.sortContainer, { backgroundColor: theme.background }]}
      >
        <TouchableOpacity
          style={[
            styles.sortButton,
            { backgroundColor: theme.cardBackground, borderColor: theme.line },
          ]}
          onPress={() => setModalVisible(true)}
          activeOpacity={0.7}
        >
          <Ionicons name="funnel-outline" size={18} color={theme.primary} />
          <Text style={[styles.sortButtonText, { color: theme.text }]}>
            {sortOrder === "newest" ? "Mới nhất" : "Cũ nhất"}
          </Text>
          <Ionicons name="chevron-down" size={16} color={theme.primary} />
        </TouchableOpacity>
        <Text style={[styles.connectionStatus, { color: theme.text }]}>
          {connectionStatus}
        </Text>
      </View>
      <Modal
        animationType="none"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          style={[styles.modalOverlay, { backgroundColor: theme.modalOverlay }]}
          onPress={() => setModalVisible(false)}
        />
        <Animated.View
          style={[
            styles.modalContent,
            { backgroundColor: theme.cardBackground },
            {
              transform: [
                {
                  translateY: slideAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-10, 0],
                  }),
                },
                {
                  scale: slideAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.95, 1],
                  }),
                },
              ],
              opacity: slideAnim,
            },
          ]}
        >
          <TouchableOpacity
            style={[
              styles.sortOption,
              sortOrder === "newest" && styles.selectedOption,
            ]}
            onPress={() => {
              setSortOrder("newest");
              setModalVisible(false);
            }}
          >
            <Text style={[styles.sortOptionText, { color: theme.text }]}>
              Mới nhất
            </Text>
            {sortOrder === "newest" && (
              <Ionicons
                name="checkmark-circle"
                size={20}
                color={theme.primary}
              />
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.sortOption,
              sortOrder === "oldest" && styles.selectedOption,
            ]}
            onPress={() => {
              setSortOrder("oldest");
              setModalVisible(false);
            }}
          >
            <Text style={[styles.sortOptionText, { color: theme.text }]}>
              Cũ nhất
            </Text>
            {sortOrder === "oldest" && (
              <Ionicons
                name="checkmark-circle"
                size={20}
                color={theme.primary}
              />
            )}
          </TouchableOpacity>
        </Animated.View>
      </Modal>
      <FlatList
        data={sortedNotifications}
        renderItem={renderItem}
        keyExtractor={(item) =>
          item.notificationId != null
            ? item.notificationId.toString()
            : Math.random().toString()
        }
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmpty}
      />
    </Animated.View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 80,
  },
  sortContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  sortButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  sortButtonText: {
    fontSize: 14,
    marginHorizontal: 8,
    fontWeight: "600",
  },
  connectionStatus: {
    fontSize: 12,
    fontWeight: "500",
  },
  modalOverlay: {
    flex: 1,
  },
  modalContent: {
    position: "absolute",
    top: 165,
    right: 16,
    borderRadius: 12,
    paddingVertical: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: 160,
  },
  sortOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    justifyContent: "space-between",
  },
  selectedOption: {
    backgroundColor: "rgba(255, 96, 96, 0.1)",
  },
  sortOptionText: {
    fontSize: 14,
    fontWeight: "500",
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  notificationItem: {
    flexDirection: "row",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
  },
  unreadItem: {
    borderLeftWidth: 4,
    shadowOpacity: 0.12,
  },
  iconContainer: {
    marginRight: 16,
    justifyContent: "center",
    alignItems: "center",
    width: 40,
  },
  contentContainer: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 4,
  },
  unreadTitle: {
    fontWeight: "700",
  },
  notificationMessage: {
    fontSize: 14,
    marginBottom: 6,
  },
  unreadMessage: {
    fontWeight: "500",
  },
  notificationTime: {
    fontSize: 12,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    alignSelf: "center",
    marginLeft: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 12,
  },
});

export default ThongBao;
