import {
  StyleSheet,
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  Alert,
  Switch,
} from "react-native";
import { useEffect, useState } from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient"; // Thêm LinearGradient
import { useTheme } from "../context/ThemeContext"; // Import từ ThemeContext
import { fetchGetAllUsers } from "../../api/userApi";
import Header from "../../components/Header.js";
import { Image } from "expo-image";
const QuanLyNguoiDung = ({ navigation }) => {
  const { theme } = useTheme(); // Sử dụng ThemeContext thay vì useTheme từ react-navigation
  const [users, setUsers] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    fullName: "",
    email: "",
    password: "",
    roles: ["USER"],
    active: true,
  });
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const loadUsers = async () => {
    try {
      const data = await fetchGetAllUsers();
      if (Array.isArray(data)) {
        const formattedUsers = data.map((user, index) => ({
          id: user.userId?.toString() || index.toString(),
          userId: user.userId,
          name: user.fullName || user.username || `Người dùng ${index + 1}`,
          username: user.username,
          email: user.email || "Không có email",
          roles: user.roles || ["USER"],
          active: user.active !== false,
          avatar: user.avatar || `https://i.pravatar.cc/150?img=${index % 70}`,
        }));
        setUsers(formattedUsers);
      }
    } catch (error) {
      console.error("❌ Lỗi khi lấy danh sách người dùng:", error.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadUsers();
  };

  const handleInputChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSaveUser = async () => {
    try {
      if (!formData.username || !formData.email) {
        Alert.alert("Lỗi", "Vui lòng nhập tên đăng nhập và email");
        return;
      }

      const userData = {
        ...formData,
        roles: isAdmin ? ["ADMIN"] : ["USER"],
      };

      if (currentUser) {
        // Cập nhật người dùng (giả định có API updateUser)
        // await updateUser(currentUser.userId, userData);
        Alert.alert("Thành công", "Cập nhật người dùng thành công");
      } else {
        // Tạo người dùng mới (giả định có API createUser)
        if (!formData.password) {
          Alert.alert("Lỗi", "Vui lòng nhập mật khẩu");
          return;
        }
        // await createUser(userData);
        Alert.alert("Thành công", "Thêm người dùng mới thành công");
      }

      setModalVisible(false);
      loadUsers();
    } catch (error) {
      Alert.alert("Lỗi", error.message || "Có lỗi xảy ra");
    }
  };

  const handleDeleteUser = (userId) => {
    Alert.alert("Xác nhận", "Bạn có chắc chắn muốn xóa người dùng này?", [
      {
        text: "Hủy",
        style: "cancel",
      },
      {
        text: "Xóa",
        onPress: async () => {
          try {
            // await deleteUser(userId); // Giả định có API deleteUser
            loadUsers();
            Alert.alert("Thành công", "Xóa người dùng thành công");
          } catch (error) {
            Alert.alert("Lỗi", error.message || "Có lỗi xảy ra");
          }
        },
      },
    ]);
  };

  const openEditModal = (user = null) => {
    setCurrentUser(user);
    if (user) {
      setFormData({
        username: user.username,
        fullName: user.name,
        email: user.email,
        password: "",
        roles: user.roles,
        active: user.active,
      });
      setIsAdmin(user.roles.includes("ADMIN"));
    } else {
      setFormData({
        username: "",
        fullName: "",
        email: "",
        password: "",
        roles: ["USER"],
        active: true,
      });
      setIsAdmin(false);
    }
    setModalVisible(true);
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchText.toLowerCase()) ||
      user.email.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderUserItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.userCard, { backgroundColor: theme.cardBackground }]}
      onPress={() => openEditModal(item)}
    >
      <View style={styles.avatarContainer}>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
        {item.active ? (
          <View
            style={[styles.activeIndicator, { backgroundColor: theme.success }]}
          />
        ) : (
          <View
            style={[styles.inactiveIndicator, { backgroundColor: theme.error }]}
          />
        )}
      </View>

      <View style={styles.userInfo}>
        <View style={styles.userHeader}>
          <Text
            style={[styles.userName, { color: theme.text }]}
            numberOfLines={1}
          >
            {item.name}
          </Text>
          {item.roles.includes("ADMIN") && (
            <View
              style={[
                styles.adminBadge,
                {
                  backgroundColor: " Falls back to theme.accent with opacity ",
                },
              ]}
            >
              <Icon name="star" size={14} color={theme.accent} />
              <Text style={[styles.adminText, { color: theme.accent }]}>
                ADMIN
              </Text>
            </View>
          )}
        </View>

        <Text
          style={[styles.userEmail, { color: theme.text }]}
          numberOfLines={1}
        >
          {item.username}
        </Text>

        <View style={styles.userMeta}>
          <Text style={[styles.userId, { color: theme.text }]}>
            ID: {item.userId}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.moreButton}
        onPress={() => openEditModal(item)}
      >
        <Icon name="more-vert" size={24} color={theme.text} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <Header
        title="Quản lý người dùng"
        showMenuButton={true}
        showBackButton={false}
      />

      <View
        style={[
          styles.searchContainer,
          { backgroundColor: theme.cardBackground },
        ]}
      >
        <Icon name="search" size={20} color={theme.input} />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Tìm kiếm người dùng..."
          placeholderTextColor={theme.input}
          value={searchText}
          onChangeText={setSearchText}
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={() => setSearchText("")}>
            <Icon name="close" size={20} color={theme.input} />
          </TouchableOpacity>
        )}
      </View>

      {/* User List */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.id}
          renderItem={renderUserItem}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <Icon name="people-outline" size={60} color={theme.input} />
              <Text style={[styles.emptyText, { color: theme.text }]}>
                Không tìm thấy người dùng
              </Text>
            </View>
          )}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[theme.primary]}
              tintColor={theme.primary}
            />
          }
          contentContainerStyle={styles.listContent}
        />
      )}

      {/* Floating Add Button */}
      <TouchableOpacity
        style={[styles.floatingButton, { backgroundColor: theme.primary }]}
        onPress={() => openEditModal()}
      >
        <LinearGradient
          colors={[theme.primary, theme.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.floatingButtonGradient}
        >
          <Icon name="add" size={30} color={theme.white} />
        </LinearGradient>
      </TouchableOpacity>

      {/* User Modal */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <SafeAreaView
          style={[styles.modalContainer, { backgroundColor: theme.background }]}
        >
          {/* Modal Header */}
          <View style={[styles.modalHeader, { borderBottomColor: theme.line }]}>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Icon name="arrow-back" size={24} color={theme.text} />
            </TouchableOpacity>
            <Text style={[styles.modalTitle, { color: theme.text }]}>
              {currentUser ? "Chỉnh sửa người dùng" : "Thêm người dùng mới"}
            </Text>
            <View style={{ width: 24 }} />
          </View>

          {/* Modal Content */}
          <ScrollView style={styles.modalContent}>
            {/* Avatar Section */}
            {currentUser && (
              <View style={styles.avatarModalContainer}>
                <Image
                  source={{ uri: currentUser.avatar }}
                  style={styles.modalAvatar}
                />
                <Text style={[styles.modalAvatarText, { color: theme.text }]}>
                  {currentUser.name}
                </Text>
              </View>
            )}

            {/* Form Fields */}
            <View style={styles.formSection}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Thông tin cơ bản
              </Text>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: theme.text }]}>
                  Tên đầy đủ
                </Text>
                <TextInput
                  style={[
                    styles.inputField,
                    {
                      backgroundColor: theme.cardBackground,
                      color: theme.text,
                      borderColor: theme.line,
                    },
                  ]}
                  placeholder="Nhập tên đầy đủ"
                  placeholderTextColor={theme.input}
                  value={formData.fullName}
                  onChangeText={(text) => handleInputChange("fullName", text)}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: theme.text }]}>
                  Tên đăng nhập
                </Text>
                <TextInput
                  style={[
                    styles.inputField,
                    {
                      backgroundColor: theme.cardBackground,
                      color: theme.text,
                      borderColor: theme.line,
                    },
                  ]}
                  placeholder="Nhập tên đăng nhập"
                  placeholderTextColor={theme.input}
                  value={formData.username}
                  onChangeText={(text) => handleInputChange("username", text)}
                  editable={!currentUser}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: theme.text }]}>
                  Email
                </Text>
                <TextInput
                  style={[
                    styles.inputField,
                    {
                      backgroundColor: theme.cardBackground,
                      color: theme.text,
                      borderColor: theme.line,
                    },
                  ]}
                  placeholder="Nhập email"
                  placeholderTextColor={theme.input}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={formData.usename}
                  onChangeText={(text) => handleInputChange("email", text)}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: theme.text }]}>
                  Mật khẩu
                </Text>
                <TextInput
                  style={[
                    styles.inputField,
                    {
                      backgroundColor: theme.cardBackground,
                      color: theme.text,
                      borderColor: theme.line,
                    },
                  ]}
                  placeholder={
                    currentUser ? "Để trống nếu không đổi" : "Nhập mật khẩu"
                  }
                  placeholderTextColor={theme.input}
                  secureTextEntry={true}
                  value={formData.password}
                  onChangeText={(text) => handleInputChange("password", text)}
                />
              </View>
            </View>

            {/* Settings Section */}
            <View style={styles.formSection}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Cài đặt tài khoản
              </Text>

              <View
                style={[
                  styles.settingItem,
                  { backgroundColor: theme.cardBackground },
                ]}
              >
                <View style={styles.settingInfo}>
                  <Icon name="shield" size={20} color={theme.primary} />
                  <Text style={[styles.settingLabel, { color: theme.text }]}>
                    Quyền quản trị viên
                  </Text>
                </View>
                <Switch
                  value={isAdmin}
                  onValueChange={setIsAdmin}
                  thumbColor={isAdmin ? theme.primary : theme.white}
                  trackColor={{
                    false: theme.disabled,
                    true: theme.secondary,
                  }}
                />
              </View>

              <View
                style={[
                  styles.settingItem,
                  { backgroundColor: theme.cardBackground },
                ]}
              >
                <View style={styles.settingInfo}>
                  <Icon
                    name={formData.active ? "check-circle" : "remove-circle"}
                    size={20}
                    color={formData.active ? theme.success : theme.error}
                  />
                  <Text style={[styles.settingLabel, { color: theme.text }]}>
                    Trạng thái tài khoản
                  </Text>
                </View>
                <Switch
                  value={formData.active}
                  onValueChange={(value) => handleInputChange("active", value)}
                  thumbColor={formData.active ? theme.success : theme.white}
                  trackColor={{ false: theme.disabled, true: theme.success }}
                />
              </View>
            </View>

            {/* Delete Button for existing user */}
            {currentUser && (
              <TouchableOpacity
                style={[
                  styles.deleteAccountButton,
                  { borderColor: theme.line },
                ]}
                onPress={() => handleDeleteUser(currentUser.userId)}
              >
                <Text
                  style={[styles.deleteAccountText, { color: theme.error }]}
                >
                  Xóa tài khoản
                </Text>
              </TouchableOpacity>
            )}
          </ScrollView>

          {/* Save Button */}
          <TouchableOpacity style={styles.saveButton} onPress={handleSaveUser}>
            <LinearGradient
              colors={[theme.primary, theme.secondary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.saveButtonGradient}
            >
              <Text style={[styles.saveButtonText, { color: theme.white }]}>
                {currentUser ? "CẬP NHẬT" : "TẠO MỚI"}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </SafeAreaView>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    height: 50,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    marginLeft: 10,
    fontSize: 16,
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 12,
    elevation: 1,
  },
  avatarContainer: {
    position: "relative",
    marginRight: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  activeIndicator: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#fff",
  },
  inactiveIndicator: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#fff",
  },
  userInfo: {
    flex: 1,
  },
  userHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  userName: {
    fontSize: 16,
    fontWeight: "600",
    marginRight: 8,
  },
  adminBadge: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  adminText: {
    fontSize: 12,
    fontWeight: "bold",
    marginLeft: 4,
  },
  userEmail: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 5,
  },
  userMeta: {
    flexDirection: "row",
    alignItems: "center",
  },
  userId: {
    fontSize: 12,
    opacity: 0.5,
  },
  moreButton: {
    padding: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 15,
    textAlign: "center",
  },
  listContent: {
    paddingBottom: 80,
  },
  floatingButton: {
    position: "absolute",
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  floatingButtonGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  avatarModalContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  modalAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  modalAvatarText: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 10,
  },
  formSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 15,
    opacity: 0.8,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 8,
  },
  inputField: {
    height: 50,
    borderRadius: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    fontSize: 16,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  settingInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingLabel: {
    fontSize: 16,
    marginLeft: 10,
  },
  deleteAccountButton: {
    marginTop: 30,
    padding: 15,
    alignItems: "center",
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  deleteAccountText: {
    fontWeight: "500",
  },
  saveButton: {
    margin: 20,
    borderRadius: 10,
    alignItems: "center",
    elevation: 2,
  },
  saveButtonGradient: {
    width: "100%",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  saveButtonText: {
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default QuanLyNguoiDung;
