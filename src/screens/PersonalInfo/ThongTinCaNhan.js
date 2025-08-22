import React, { useEffect, useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  // Image,
  Modal,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { fetchMyInfo, updateUser } from "../../api/userApi";
import { useTheme } from "../context/ThemeContext";
import { Image } from "expo-image";

const ThongTinCaNhan = () => {
  const { theme } = useTheme(); // Sử dụng theme
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [nameEdit, setNameEdit] = useState("");
  const [updateSuccessModal, setUpdateSuccessModal] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  // Lấy dữ liệu từ backend
  useEffect(() => {
    const getMyInfo = async () => {
      try {
        setLoading(true);
        const response = await fetchMyInfo();
        setCurrentUser(response);
        setName(response.fullName || "");
        setEmail(response.username || response.email || "");
        setAvatar(response.avatar || "");
        setNameEdit(response.fullName || "");
        console.log("Tài khoản:", response);
      } catch (error) {
        console.error("Lỗi khi lấy thông tin người dùng:", error.message);
      } finally {
        setLoading(false);
      }
    };

    getMyInfo();
  }, []);

  const saveInfo = async () => {
    try {
      const userData = {
        username: email,
        fullName: nameEdit,
        avatar: avatar,
        roles: ["USER"],
      };

      // Gọi API updateUser để cập nhật thông tin
      await updateUser(currentUser.userId, userData);

      // Cập nhật lại thông tin người dùng
      const response = await fetchMyInfo();
      setCurrentUser(response);
      setName(response.fullName || "");
      setEmail(response.username || response.email || "");
      setAvatar(response.avatar || "");
      setNameEdit(response.fullName || "");

      // Đóng modal chỉnh sửa và hiển thị thông báo thành công
      setModalVisible(false);
      setUpdateSuccessModal(true);
    } catch (error) {
      console.error("Lỗi khi cập nhật thông tin:", error.message);
      alert("Cập nhật thông tin thất bại. Vui lòng thử lại.");
    }
  };

  // Chọn ảnh đại diện
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
      setUpdateSuccessModal(true);
      // TODO: Gọi API để cập nhật avatar lên backend nếu cần
    }
  };

  // Di chuyển StyleSheet.create vào đây và dùng useMemo
  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flex: 1,
          backgroundColor: theme.background, // Thay #FCEFEF
          alignItems: "center",
          paddingTop: 40,
        },
        headerWrapper: {
          width: "100%",
          paddingHorizontal: 10,
          marginTop: 10,
        },
        headerContainer: {
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: theme.primary, // Thay #FFA500
          paddingVertical: 12,
          paddingHorizontal: 20,
          borderRadius: 20,
          alignSelf: "flex-start",
          shadowColor: theme.shadow || "#000", // Thay #000
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 3,
          elevation: 3,
          marginBottom: 20,
        },
        headerTitle: {
          fontSize: 16,
          fontWeight: "bold",
          color: theme.white || "#fff", // Thay #fff
          marginLeft: 8,
        },
        avatarContainer: {
          position: "relative",
          marginBottom: 20,
        },
        avatarGradient: {
          width: 128,
          height: 128,
          borderRadius: 64,
          justifyContent: "center",
          alignItems: "center",
        },
        avatar: {
          width: 120,
          height: 120,
          borderRadius: 60,
        },
        cameraIcon: {
          position: "absolute",
          bottom: 5,
          right: 5,
          backgroundColor: theme.primary, // Thay #FFA500
          width: 30,
          height: 30,
          borderRadius: 15,
          alignItems: "center",
          justifyContent: "center",
          shadowColor: theme.shadow || "#000", // Thay #000
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.3,
          shadowRadius: 3,
        },
        cameraIconGradient: {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          height: "100%",
          borderRadius: 20,
        },
        infoContainer: {
          width: "90%",
          backgroundColor: theme.cardBackground, // Thay #fff
          padding: 20,
          borderRadius: 15,
          elevation: 4,
          shadowColor: theme.shadow || "#000", // Thay #000
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.2,
          shadowRadius: 5,
          marginBottom: 15,
        },
        inputGroup: {
          marginBottom: 25,
        },
        label: {
          fontSize: 14,
          fontWeight: "bold",
          color: theme.text, // Thay #555
          marginBottom: 15,
        },
        input: {
          backgroundColor: theme.line || "#fff", // Thay #fff
          borderWidth: 1,
          borderColor: theme.line || "#ddd", // Thay #ddd
          borderRadius: 10,
          fontSize: 16,
          paddingVertical: 10,
          paddingHorizontal: 15,
        },
        button: {
          width: "40%",
          paddingVertical: 12,
          paddingHorizontal: 20,
          borderRadius: 10,
          elevation: 3,
          alignItems: "center",
        },
        buttonText: {
          fontSize: 16,
          fontWeight: "bold",
          color: theme.white || "#fff", // Thay #fff
        },
        buttonsContainer: {
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 10,
        },
        emailAlert: {
          fontSize: 12,
          color: theme.error || "red", // Thay red
          marginLeft: 10,
        },
        modalContainer: {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: theme.modalOverlay || "rgba(0,0,0,0.5)", // Thay rgba(0,0,0,0.5)
        },
        modalContent: {
          backgroundColor: theme.cardBackground, // Thay #fff
          padding: 20,
          borderRadius: 10,
          width: "80%",
          maxWidth: 400,
          shadowColor: theme.shadow || "#000", // Thay #000
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 4,
          elevation: 5,
        },
        modalTitle: {
          fontSize: 18,
          fontWeight: "bold",
          marginBottom: 15,
          color: theme.text, // Thay #555
        },
        modalText: {
          fontSize: 18,
          fontWeight: "bold",
          marginBottom: 15,
          color: theme.primary, // Thay #FFA500
          textAlign: "center",
        },
        modalButton: {
          backgroundColor: theme.primary, // Thay #FFA500
          paddingVertical: 8,
          paddingHorizontal: 20,
          borderRadius: 8,
          alignItems: "center",
          justifyContent: "center",
          marginTop: 9,
          alignSelf: "center",
        },
        modalButtonText: {
          fontSize: 16,
          fontWeight: "bold",
          color: theme.white || "#fff", // Thay #fff
        },
      }),
    [theme]
  );

  // Hiển thị giao diện loading
  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: "center", marginTop: 20, color: theme.text }}>
          Đang tải...
        </Text>
      </View>
    );
  }

  // Hiển thị thông báo lỗi nếu không lấy được dữ liệu
  if (!currentUser) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: "center", marginTop: 20, color: theme.text }}>
          Không thể tải thông tin người dùng
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerWrapper}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <View style={styles.headerContainer}>
            <Ionicons
              name="arrow-back"
              size={20}
              color={theme.white || "#fff"}
            />
            <Text style={styles.headerTitle}>Thông tin cá nhân</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Avatar */}
      <View style={styles.avatarContainer}>
        <LinearGradient
          colors={[theme.primary, theme.secondary]} // Thay ["#FFB347", "#FF7E5F"]
          style={styles.avatarGradient}
        >
          <Image
            source={avatar ? avatar : require("../../../assets/placeholder.png")}
            style={styles.avatar}
            cachePolicy="disk"
            contentFit="cover"
          />
        </LinearGradient>

        <TouchableOpacity style={styles.cameraIcon} onPress={pickImage}>
          <LinearGradient
            colors={[theme.primary, theme.secondary]} // Thay ["#FFB347", "#FF7E5F"]
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.cameraIconGradient}
          >
            <FontAwesome
              name="camera"
              size={20}
              color={theme.white || "white"}
            />
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Thông tin người dùng */}
      <View style={styles.infoContainer}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Tên người dùng</Text>
          <TextInput
            style={[
              styles.input,
              { backgroundColor: theme.disabled || "#f0f0f0" },
            ]}
            value={name}
            editable={false}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[
              styles.input,
              { backgroundColor: theme.disabled || "#f0f0f0" },
            ]}
            value={email}
            editable={false}
          />
        </View>
      </View>

      {/* Nút chỉnh sửa */}
      <LinearGradient
        colors={[theme.primary, theme.secondary]} // Thay ["#FFB347", "#FF7E5F"]
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.button}
      >
        <TouchableOpacity
          style={{ width: "100%", alignItems: "center" }}
          activeOpacity={0.8}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.buttonText}>Chỉnh sửa</Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* Modal chỉnh sửa */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Chỉnh sửa thông tin</Text>

            {/* Chỉnh sửa tên */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Tên người dùng:</Text>
              <TextInput
                style={styles.input}
                value={nameEdit}
                onChangeText={setNameEdit}
                placeholder="Tên người dùng"
                placeholderTextColor={theme.text}
              />
            </View>

            {/* Email không chỉnh sửa được */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email:</Text>
              <TextInput
                style={[
                  styles.input,
                  { backgroundColor: theme.disabled || "#f0f0f0" },
                ]}
                value={email}
                editable={false}
              />
            </View>

            {/* Nút lưu và hủy */}
            <View style={styles.buttonsContainer}>
              <LinearGradient
                colors={[theme.primary, theme.secondary]} // Thay ["#FFB347", "#FF7E5F"]
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.button}
              >
                <TouchableOpacity
                  style={{ width: "100%", alignItems: "center" }}
                  onPress={saveInfo}
                >
                  <Text style={styles.buttonText}>Lưu</Text>
                </TouchableOpacity>
              </LinearGradient>

              <LinearGradient
                colors={[
                  theme.line || "#e0e0e0",
                  theme.cardBackground || "#f9f9f9",
                ]} // Thay ["#e0e0e0", "#f9f9f9"]
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.button}
              >
                <TouchableOpacity
                  style={{ width: "100%", alignItems: "center" }}
                  onPress={() => setModalVisible(false)}
                >
                  <Text
                    style={[styles.buttonText, { color: theme.text || "#333" }]}
                  >
                    Hủy
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal thông báo cập nhật thành công */}
      <Modal
        visible={updateSuccessModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setUpdateSuccessModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>Cập nhật thành công!</Text>
            <LinearGradient
              colors={[theme.primary, theme.secondary]} // Thay ["#FFB347", "#FF7E5F"]
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.modalButton}
            >
              <TouchableOpacity
                style={styles.modalButtonContent}
                onPress={() => setUpdateSuccessModal(false)}
              >
                <Text style={styles.modalButtonText}>Đóng</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ThongTinCaNhan;
