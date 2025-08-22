// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   Alert,
//   StyleSheet,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { LinearGradient } from "expo-linear-gradient";
// import { changePassword } from "../../api/userApi";
// const ThayDoiMatKhau = ({ navigation }) => {
//   const [oldPassword, setOldPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [showOldPassword, setShowOldPassword] = useState(false);
//   const [showNewPassword, setShowNewPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const handleSavePassword = async () => {
//     if (!oldPassword || !newPassword || !confirmPassword) {
//       Alert.alert("Lỗi", "Vui lòng nhập đầy đủ thông tin!");
//       return;
//     }

//     if (newPassword.length < 6) {
//       Alert.alert("Lỗi", "Mật khẩu mới phải có ít nhất 6 ký tự!");
//       return;
//     }

//     if (newPassword !== confirmPassword) {
//       Alert.alert("Lỗi", "Mật khẩu xác nhận không khớp!");
//       return;
//     }

//     try {
//       await changePassword({
//         currentPassword: oldPassword,
//         newPassword: newPassword,
//       });

//       Alert.alert("✅ Thành công", "Mật khẩu đã được thay đổi!", [
//         {
//           text: "OK",
//           onPress: () => navigation.goBack(),
//         },
//       ]);
//     } catch (error) {
//       Alert.alert(
//         "❌ Thất bại",
//         error.message || "Có lỗi xảy ra khi đổi mật khẩu."
//       );
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <View style={styles.headerWrapper}>
//         <TouchableOpacity
//           onPress={() => navigation.goBack()}
//           activeOpacity={0.8}
//         >
//           <View style={styles.headerContainer}>
//             <Ionicons name="arrow-back" size={22} color="#fff" />
//             <Text style={styles.headerTitle}>Thay đổi mật khẩu</Text>
//           </View>
//         </TouchableOpacity>
//       </View>

//       <View style={styles.formBox}>
//         <PasswordInput
//           label="Mật khẩu cũ"
//           value={oldPassword}
//           onChangeText={setOldPassword}
//           secureTextEntry={!showOldPassword}
//           toggleSecure={() => setShowOldPassword(!showOldPassword)}
//         />

//         <PasswordInput
//           label="Mật khẩu mới"
//           value={newPassword}
//           onChangeText={setNewPassword}
//           secureTextEntry={!showNewPassword}
//           toggleSecure={() => setShowNewPassword(!showNewPassword)}
//         />

//         <PasswordInput
//           label="Xác nhận mật khẩu"
//           value={confirmPassword}
//           onChangeText={setConfirmPassword}
//           secureTextEntry={!showConfirmPassword}
//           toggleSecure={() => setShowConfirmPassword(!showConfirmPassword)}
//         />

//         <TouchableOpacity onPress={handleSavePassword} activeOpacity={0.9}>
//           <LinearGradient
//             colors={["#FFA500", "#FF7F50"]}
//             start={[0, 0]}
//             end={[1, 1]}
//             style={styles.saveButtonGradient}
//           >
//             <Text style={styles.saveButtonText}>Lưu thay đổi</Text>
//           </LinearGradient>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// const PasswordInput = ({
//   label,
//   value,
//   onChangeText,
//   secureTextEntry,
//   toggleSecure,
// }) => (
//   <View style={styles.inputContainer}>
//     <Text style={styles.label}>{label}</Text>
//     <View style={styles.inputWrapper}>
//       <TextInput
//         style={styles.input}
//         value={value}
//         onChangeText={onChangeText}
//         secureTextEntry={secureTextEntry}
//         placeholder={`Nhập ${label.toLowerCase()}`}
//         placeholderTextColor="#999"
//       />
//       <TouchableOpacity onPress={toggleSecure}>
//         <Ionicons
//           name={secureTextEntry ? "eye-off-outline" : "eye-outline"}
//           size={22}
//           color="#555"
//         />
//       </TouchableOpacity>
//     </View>
//   </View>
// );

// export default ThayDoiMatKhau;

// // CSS Styles
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#FCEFEF",
//     paddingHorizontal: 20,
//     paddingTop: 50,
//   },
//   headerWrapper: {
//     marginBottom: 30,
//   },
//   headerContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#FFA500",
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//     borderRadius: 14,
//     alignSelf: "flex-start",
//     elevation: 3,
//   },
//   headerTitle: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#fff",
//     marginLeft: 10,
//   },
//   formBox: {
//     backgroundColor: "#fff",
//     padding: 20,
//     borderRadius: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 3,
//   },
//   inputContainer: {
//     marginBottom: 18,
//   },
//   label: {
//     fontSize: 15,
//     marginBottom: 6,
//     color: "#333",
//     fontWeight: "bold",
//   },
//   inputWrapper: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderWidth: 1,
//     borderColor: "#ddd",
//     borderRadius: 10,
//     paddingHorizontal: 12,
//     backgroundColor: "#FAFAFA",
//   },
//   input: {
//     flex: 1,
//     fontSize: 15,
//     paddingVertical: 10,
//     color: "#000",
//   },
//   saveButton: {
//     backgroundColor: "#FFA500",
//     paddingVertical: 14,
//     borderRadius: 10,
//     alignItems: "center",
//     marginTop: 10,
//   },
//   saveButtonText: {
//     fontSize: 16,
//     color: "#fff",
//     fontWeight: "bold",
//   },
//   saveButtonGradient: {
//     paddingHorizontal: 24,
//     paddingVertical: 14,
//     borderRadius: 10,
//     alignItems: "center",
//     justifyContent: "center",
//     marginTop: 10,
//     alignSelf: "center",
//   },
// });
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { changePassword } from "../../api/userApi";
import { useTheme } from "../context/ThemeContext";

const ThayDoiMatKhau = ({ navigation }) => {
  const { theme } = useTheme();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSavePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ thông tin!", [
        { text: "OK", style: "cancel" },
      ]);
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert("Lỗi", "Mật khẩu mới phải có ít nhất 6 ký tự!", [
        { text: "OK", style: "cancel" },
      ]);
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Lỗi", "Mật khẩu xác nhận không khớp!", [
        { text: "OK", style: "cancel" },
      ]);
      return;
    }

    try {
      await changePassword({
        currentPassword: oldPassword,
        newPassword: newPassword,
      });

      Alert.alert("✅ Thành công", "Mật khẩu đã được thay đổi!", [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      Alert.alert(
        "❌ Thất bại",
        error.message || "Có lỗi xảy ra khi đổi mật khẩu.",
        [{ text: "OK", style: "cancel" }]
      );
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.headerWrapper}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[theme.primary, theme.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.headerContainer}
          >
            <Ionicons name="arrow-back" size={22} color={theme.white} />
            <Text style={[styles.headerTitle, { color: theme.white }]}>
              Thay đổi mật khẩu
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <View style={[styles.formBox, { backgroundColor: theme.cardBackground }]}>
        <PasswordInput
          label="Mật khẩu cũ"
          value={oldPassword}
          onChangeText={setOldPassword}
          secureTextEntry={!showOldPassword}
          toggleSecure={() => setShowOldPassword(!showOldPassword)}
          theme={theme}
        />

        <PasswordInput
          label="Mật khẩu mới"
          value={newPassword}
          onChangeText={setNewPassword}
          secureTextEntry={!showNewPassword}
          toggleSecure={() => setShowNewPassword(!showNewPassword)}
          theme={theme}
        />

        <PasswordInput
          label="Xác nhận mật khẩu"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={!showConfirmPassword}
          toggleSecure={() => setShowConfirmPassword(!showConfirmPassword)}
          theme={theme}
        />

        <TouchableOpacity onPress={handleSavePassword} activeOpacity={0.9}>
          <LinearGradient
            colors={[theme.primary, theme.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.saveButtonGradient}
          >
            <Text style={[styles.saveButtonText, { color: theme.white }]}>
              Lưu thay đổi
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const PasswordInput = ({
  label,
  value,
  onChangeText,
  secureTextEntry,
  toggleSecure,
  theme,
}) => (
  <View style={styles.inputContainer}>
    <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
    <View
      style={[
        styles.inputWrapper,
        { borderColor: theme.line, backgroundColor: theme.lightbg },
      ]}
    >
      <TextInput
        style={[styles.input, { color: theme.text }]}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        placeholder={`Nhập ${label.toLowerCase()}`}
        placeholderTextColor={theme.secondary}
      />
      <TouchableOpacity onPress={toggleSecure}>
        <Ionicons
          name={secureTextEntry ? "eye-off-outline" : "eye-outline"}
          size={22}
          color={theme.secondary}
        />
      </TouchableOpacity>
    </View>
  </View>
);

export default ThayDoiMatKhau;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  headerWrapper: {
    marginBottom: 30,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 14,
    alignSelf: "flex-start",
    elevation: 3,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
  },
  formBox: {
    padding: 20,
    borderRadius: 15,
    shadowColor: (theme) => theme.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  inputContainer: {
    marginBottom: 18,
  },
  label: {
    fontSize: 15,
    marginBottom: 6,
    fontWeight: "bold",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 10,
  },
  saveButtonGradient: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    alignSelf: "center",
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
