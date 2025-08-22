// import React, { useState, useEffect, useRef, useRoute } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   KeyboardAvoidingView,
//   Platform,
//   Alert,
//   ActivityIndicator,
//   Animated,
//   Easing,
// } from "react-native";
// import { TextInput, HelperText } from "react-native-paper";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import Icon from "react-native-vector-icons/Ionicons";
// import { useNavigation } from "@react-navigation/native";
// import LottieView from "lottie-react-native";
// import { LinearGradient } from "expo-linear-gradient";
// import color from "../../utils/color";
// import BackButton from "../../components/BackButton";
// import { createPassword } from "../../api/userApi";
// const DatMatKhauMoi = ({ route }) => {
//   const navigation = useNavigation();
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [isPasswordVisible, setPasswordVisible] = useState(false);
//   const [isConfirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [isLoading, setLoading] = useState(false);
//   const { email } = route.params;
//   const passwordInputRef = useRef(null);
//   const confirmPasswordInputRef = useRef(null);
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const scaleAnim = useRef(new Animated.Value(0.9)).current;

//   useEffect(() => {
//     // Auto-focus password field
//     passwordInputRef.current?.focus();

//     // Fade and scale animation
//     Animated.parallel([
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 800,
//         useNativeDriver: true,
//       }),
//       Animated.timing(scaleAnim, {
//         toValue: 1,
//         duration: 800,
//         easing: Easing.bezier(0.17, 0.67, 0.83, 0.67),
//         useNativeDriver: true,
//       }),
//     ]).start();
//   }, []);

//   const handleChangePassword = async () => {
//     let newErrors = {};
//     if (!password) {
//       newErrors.password = "Vui lòng nhập mật khẩu";
//     } else if (password.length < 8) {
//       newErrors.password = "Mật khẩu tối thiểu 8 kí tự";
//     }
//     if (!confirmPassword) {
//       newErrors.confirmPassword = "Vui lòng nhập lại mật khẩu";
//     } else if (password !== confirmPassword) {
//       newErrors.confirmPassword = "Mật khẩu không khớp";
//     }

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);

//       const shakeAnim = new Animated.Value(0);
//       Animated.sequence([
//         Animated.timing(shakeAnim, {
//           toValue: 10,
//           duration: 50,
//           useNativeDriver: true,
//         }),
//         Animated.timing(shakeAnim, {
//           toValue: -10,
//           duration: 50,
//           useNativeDriver: true,
//         }),
//         Animated.timing(shakeAnim, {
//           toValue: 10,
//           duration: 50,
//           useNativeDriver: true,
//         }),
//         Animated.timing(shakeAnim, {
//           toValue: 0,
//           duration: 50,
//           useNativeDriver: true,
//         }),
//       ]).start();

//       return;
//     }

//     setLoading(true);
//     setErrors({});

//     try {
//       // Gửi yêu cầu đổi mật khẩu với cả password và username
//       await createPassword(password, email); // Thêm username vào đây

//       setLoading(false);
//       Alert.alert("Thông Báo", "Mật khẩu đã được thay đổi thành công!", [
//         { text: "OK", onPress: () => navigation.navigate("DangNhap") },
//       ]);
//     } catch (error) {
//       setLoading(false);
//       Alert.alert("Lỗi", error.message || "Không thể đổi mật khẩu.");
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === "ios" ? "padding" : "height"}
//       style={styles.container}
//     >
//       <LinearGradient
//         colors={[color.mainColor, "#FF8E8E"]}
//         start={{ x: 0, y: 0 }}
//         end={{ x: 1, y: 0 }}
//         style={styles.header}
//       >
//         <TouchableOpacity
//           style={styles.iconButton}
//           onPress={() => navigation.goBack()}
//         >
//           <Ionicons name="chevron-back" size={30} color="#fff" />
//         </TouchableOpacity>
//       </LinearGradient>

//       <Animated.View
//         style={{
//           opacity: fadeAnim,
//           transform: [{ scale: scaleAnim }],
//           flex: 1,
//         }}
//       >
//         <View style={styles.welcomeContainer}>
//           <Text style={styles.welcomeText}>Tạo Mật Khẩu Mới</Text>
//           <Text style={styles.subTitle}>Nhập mật khẩu mới để tiếp tục</Text>
//         </View>

//         <View style={styles.inputContainer}>
//           <Text style={styles.label}>Mật Khẩu Mới</Text>
//           <TextInput
//             mode="outlined"
//             placeholder="Nhập mật khẩu mới"
//             placeholderTextColor="#A0A3BD"
//             value={password}
//             onChangeText={setPassword}
//             secureTextEntry={!isPasswordVisible}
//             error={!!errors.password}
//             style={styles.input}
//             outlineColor="#EFF0F6"
//             activeOutlineColor={color.mainColor}
//             outlineStyle={{ borderRadius: 12 }}
//             returnKeyType="next"
//             onSubmitEditing={() => confirmPasswordInputRef.current?.focus()}
//             ref={passwordInputRef}
//             right={
//               <TextInput.Icon
//                 icon={isPasswordVisible ? "eye-off" : "eye"}
//                 onPress={() => setPasswordVisible(!isPasswordVisible)}
//                 color="#A0A3BD"
//               />
//             }
//             testID="password-input"
//             accessibilityLabel="New password input"
//           />
//           <HelperText
//             type="error"
//             visible={!!errors.password}
//             style={styles.helperText}
//           >
//             {errors.password}
//           </HelperText>

//           <Text style={styles.label}>Xác Nhận Mật Khẩu</Text>
//           <TextInput
//             mode="outlined"
//             placeholder="Nhập lại mật khẩu"
//             placeholderTextColor="#A0A3BD"
//             value={confirmPassword}
//             onChangeText={setConfirmPassword}
//             secureTextEntry={!isConfirmPasswordVisible}
//             error={!!errors.confirmPassword}
//             style={styles.input}
//             outlineColor="#EFF0F6"
//             activeOutlineColor={color.mainColor}
//             outlineStyle={{ borderRadius: 12 }}
//             returnKeyType="done"
//             // onSubmitEditing={handleChangePassword}
//             ref={confirmPasswordInputRef}
//             right={
//               <TextInput.Icon
//                 icon={isConfirmPasswordVisible ? "eye-off" : "eye"}
//                 onPress={() =>
//                   setConfirmPasswordVisible(!isConfirmPasswordVisible)
//                 }
//                 color="#A0A3BD"
//               />
//             }
//             testID="confirm-password-input"
//             accessibilityLabel="Confirm password input"
//           />
//           <HelperText
//             type="error"
//             visible={!!errors.confirmPassword}
//             style={styles.helperText}
//           >
//             {errors.confirmPassword}
//           </HelperText>

//           <LinearGradient
//             colors={[color.mainColor, "#FF8E8E"]}
//             start={{ x: 0, y: 0 }}
//             end={{ x: 1, y: 0 }}
//             style={styles.button}
//           >
//             <TouchableOpacity
//               style={[styles.buttonInner, isLoading && styles.disabledButton]}
//               onPress={handleChangePassword}
//               disabled={isLoading}
//               activeOpacity={0.8}
//               testID="change-password-button"
//               accessibilityLabel="Change password button"
//             >
//               {isLoading ? (
//                 <ActivityIndicator size="small" color="#FFF" />
//               ) : (
//                 <View style={styles.buttonContent}>
//                   <Text style={styles.buttonText}>Đổi Mật Khẩu</Text>
//                   <Icon
//                     name="checkmark-circle-outline"
//                     size={20}
//                     color="#FFF"
//                     style={styles.buttonIcon}
//                   />
//                 </View>
//               )}
//             </TouchableOpacity>
//           </LinearGradient>
//         </View>

//         <View style={styles.loginContainer}>
//           <Text style={styles.loginText}>Quay lại </Text>
//           <TouchableOpacity
//             onPress={() => navigation.navigate("DangNhap")}
//             testID="login-link"
//             accessibilityLabel="Back to login link"
//           >
//             <Text style={styles.loginLink}>Đăng Nhập</Text>
//           </TouchableOpacity>
//         </View>
//       </Animated.View>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F8F8F8",
//   },
//   header: {
//     height: 120,
//     justifyContent: "center",

//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 10,
//     paddingTop: 20,
//     position: "relative",
//     zIndex: 10,
//   },
//   backButton: {
//     position: "absolute",
//     left: 20,
//     top: 40,
//   },
//   lottieAnimation: {
//     width: 180,
//     height: 180,
//   },
//   welcomeContainer: {
//     paddingHorizontal: 24,
//     marginTop: 24,
//     alignItems: "center",
//   },
//   welcomeText: {
//     fontSize: 28,
//     fontWeight: "700",
//     color: "#14142B",
//   },
//   iconButton: {
//     backgroundColor: "rgba(255,255,255,0.2)",
//     width: 40,
//     height: 40,
//     marginLeft: 10,
//     borderRadius: 20,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   subTitle: {
//     fontSize: 16,
//     color: "#6E7191",
//     marginTop: 8,
//     textAlign: "center",
//   },
//   inputContainer: {
//     paddingHorizontal: 24,
//     marginTop: 24,
//   },
//   label: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: "#4E4B66",
//     marginBottom: 8,
//   },
//   input: {
//     backgroundColor: "#FFF",
//     borderRadius: 12,
//     fontSize: 16,
//     marginBottom: 4,
//     elevation: 2,
//   },
//   helperText: {
//     fontSize: 12,
//     marginBottom: 12,
//   },
//   button: {
//     borderRadius: 12,
//     marginTop: 24,
//     shadowColor: color.mainColor,
//     shadowOffset: { width: 0, height: 8 },
//     shadowOpacity: 0.3,
//     shadowRadius: 12,
//     elevation: 8,
//   },
//   buttonInner: {
//     paddingVertical: 16,
//     borderRadius: 12,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   disabledButton: {
//     opacity: 0.7,
//   },
//   buttonContent: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   buttonText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#FFF",
//   },
//   buttonIcon: {
//     marginLeft: 8,
//   },
//   loginContainer: {
//     flexDirection: "row",
//     justifyContent: "center",
//     marginTop: 32,
//     marginBottom: 24,
//   },
//   loginText: {
//     fontSize: 14,
//     color: "#6E7191",
//   },
//   loginLink: {
//     fontSize: 14,
//     color: color.mainColor,
//     fontWeight: "600",
//   },
// });

// export default DatMatKhauMoi;
import React, { useState, useEffect, useRef, useRoute, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  Animated,
  Easing,
} from "react-native";
import { TextInput, HelperText } from "react-native-paper";
import Ionicons from "react-native-vector-icons/Ionicons";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import LottieView from "lottie-react-native";
import { LinearGradient } from "expo-linear-gradient";
import BackButton from "../../components/BackButton";
import { createPassword } from "../../api/userApi";
import { useTheme } from "../context/ThemeContext";

const DatMatKhauMoi = ({ route }) => {
  const { theme } = useTheme(); // Sử dụng theme
  const navigation = useNavigation();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setLoading] = useState(false);
  const { email } = route.params;
  const passwordInputRef = useRef(null);
  const confirmPasswordInputRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    // Auto-focus password field
    passwordInputRef.current?.focus();

    // Fade and scale animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        easing: Easing.bezier(0.17, 0.67, 0.83, 0.67),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleChangePassword = async () => {
    let newErrors = {};
    if (!password) {
      newErrors.password = "Vui lòng nhập mật khẩu";
    } else if (password.length < 8) {
      newErrors.password = "Mật khẩu tối thiểu 8 kí tự";
    }
    if (!confirmPassword) {
      newErrors.confirmPassword = "Vui lòng nhập lại mật khẩu";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Mật khẩu không khớp";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);

      const shakeAnim = new Animated.Value(0);
      Animated.sequence([
        Animated.timing(shakeAnim, {
          toValue: 10,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: -10,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 10,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 0,
          duration: 50,
          useNativeDriver: true,
        }),
      ]).start();

      return;
    }

    setLoading(true);
    setErrors({});

    try {
      // Gửi yêu cầu đổi mật khẩu với cả password và username
      await createPassword(password, email); // Thêm username vào đây

      setLoading(false);
      Alert.alert("Thông Báo", "Mật khẩu đã được thay đổi thành công!", [
        { text: "OK", onPress: () => navigation.navigate("DangNhap") },
      ]);
    } catch (error) {
      setLoading(false);
      Alert.alert("Lỗi", error.message || "Không thể đổi mật khẩu.");
    }
  };

  // Di chuyển StyleSheet.create vào đây và dùng useMemo
  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flex: 1,
          backgroundColor: theme.background, // Thay #F8F8F8
        },
        header: {
          height: 120,
          justifyContent: "center",
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
          shadowColor: theme.shadow || "#000", // Thay #000
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 10,
          paddingTop: 20,
          position: "relative",
          zIndex: 10,
        },
        backButton: {
          position: "absolute",
          left: 20,
          top: 40,
        },
        lottieAnimation: {
          width: 180,
          height: 180,
        },
        welcomeContainer: {
          paddingHorizontal: 24,
          marginTop: 24,
          alignItems: "center",
        },
        welcomeText: {
          fontSize: 28,
          fontWeight: "700",
          color: theme.text, // Thay #14142B
        },
        iconButton: {
          backgroundColor: "rgba(255,255,255,0.2)", // Giữ nguyên vì là hiệu ứng mờ
          width: 40,
          height: 40,
          marginLeft: 10,
          borderRadius: 20,
          justifyContent: "center",
          alignItems: "center",
        },
        subTitle: {
          fontSize: 16,
          color: theme.text, // Thay #6E7191
          marginTop: 8,
          textAlign: "center",
        },
        inputContainer: {
          paddingHorizontal: 24,
          marginTop: 24,
        },
        label: {
          fontSize: 14,
          fontWeight: "600",
          color: theme.text, // Thay #4E4B66
          marginBottom: 8,
        },
        input: {
          backgroundColor: theme.cardBackground, // Thay #FFF
          borderRadius: 12,
          fontSize: 16,
          marginBottom: 4,
          elevation: 2,
        },
        helperText: {
          fontSize: 12,
          marginBottom: 12,
        },
        button: {
          borderRadius: 12,
          marginTop: 24,
          shadowColor: theme.shadow || theme.primary, // Thay color.mainColor
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.3,
          shadowRadius: 12,
          elevation: 8,
        },
        buttonInner: {
          paddingVertical: 16,
          borderRadius: 12,
          alignItems: "center",
          justifyContent: "center",
        },
        disabledButton: {
          opacity: 0.7,
        },
        buttonContent: {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        },
        buttonText: {
          fontSize: 16,
          fontWeight: "600",
          color: theme.white || "#FFF", // Thay #FFF
        },
        buttonIcon: {
          marginLeft: 8,
        },
        loginContainer: {
          flexDirection: "row",
          justifyContent: "center",
          marginTop: 32,
          marginBottom: 24,
        },
        loginText: {
          fontSize: 14,
          color: theme.text, // Thay #6E7191
        },
        loginLink: {
          fontSize: 14,
          color: theme.primary, // Thay color.mainColor
          fontWeight: "600",
        },
      }),
    [theme]
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <LinearGradient
        colors={[theme.primary, theme.secondary]} // Thay [color.mainColor, "#FF8E8E"]
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons
            name="chevron-back"
            size={30}
            color={theme.white || "#FFF"}
          />
          {/* Thay #fff */}
        </TouchableOpacity>
      </LinearGradient>

      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
          flex: 1,
        }}
      >
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>Tạo Mật Khẩu Mới</Text>
          <Text style={styles.subTitle}>Nhập mật khẩu mới để tiếp tục</Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Mật Khẩu Mới</Text>
          <TextInput
            mode="outlined"
            placeholder="Nhập mật khẩu mới"
            placeholderTextColor={theme.text} // Thay #A0A3BD
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!isPasswordVisible}
            error={!!errors.password}
            style={styles.input}
            outlineColor={theme.line || "#EFF0F6"} // Thay #EFF0F6
            activeOutlineColor={theme.primary} // Thay color.mainColor
            outlineStyle={{ borderRadius: 12 }}
            returnKeyType="next"
            onSubmitEditing={() => confirmPasswordInputRef.current?.focus()}
            ref={passwordInputRef}
            right={
              <TextInput.Icon
                icon={isPasswordVisible ? "eye-off" : "eye"}
                onPress={() => setPasswordVisible(!isPasswordVisible)}
                color={theme.text} // Thay #A0A3BD
              />
            }
            testID="password-input"
            accessibilityLabel="New password input"
          />
          <HelperText
            type="error"
            visible={!!errors.password}
            style={styles.helperText}
          >
            {errors.password}
          </HelperText>

          <Text style={styles.label}>Xác Nhận Mật Khẩu</Text>
          <TextInput
            mode="outlined"
            placeholder="Nhập lại mật khẩu"
            placeholderTextColor={theme.text} // Thay #A0A3BD
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!isConfirmPasswordVisible}
            error={!!errors.confirmPassword}
            style={styles.input}
            outlineColor={theme.line || "#EFF0F6"} // Thay #EFF0F6
            activeOutlineColor={theme.primary} // Thay color.mainColor
            outlineStyle={{ borderRadius: 12 }}
            returnKeyType="done"
            // onSubmitEditing={handleChangePassword}
            ref={confirmPasswordInputRef}
            right={
              <TextInput.Icon
                icon={isConfirmPasswordVisible ? "eye-off" : "eye"}
                onPress={() =>
                  setConfirmPasswordVisible(!isConfirmPasswordVisible)
                }
                color={theme.text} // Thay #A0A3BD
              />
            }
            testID="confirm-password-input"
            accessibilityLabel="Confirm password input"
          />
          <HelperText
            type="error"
            visible={!!errors.confirmPassword}
            style={styles.helperText}
          >
            {errors.confirmPassword}
          </HelperText>

          <LinearGradient
            colors={[theme.primary, theme.secondary]} // Thay [color.mainColor, "#FF8E8E"]
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <TouchableOpacity
              style={[styles.buttonInner, isLoading && styles.disabledButton]}
              onPress={handleChangePassword}
              disabled={isLoading}
              activeOpacity={0.8}
              testID="change-password-button"
              accessibilityLabel="Change password button"
            >
              {isLoading ? (
                <ActivityIndicator size="small" color={theme.white || "#FFF"} />
              ) : (
                <View style={styles.buttonContent}>
                  <Text style={styles.buttonText}>Đổi Mật Khẩu</Text>
                  <Icon
                    name="checkmark-circle-outline"
                    size={20}
                    color={theme.white || "#FFF"} // Thay #FFF
                    style={styles.buttonIcon}
                  />
                </View>
              )}
            </TouchableOpacity>
          </LinearGradient>
        </View>

        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Quay lại </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("DangNhap")}
            testID="login-link"
            accessibilityLabel="Back to login link"
          >
            <Text style={styles.loginLink}>Đăng Nhập</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </KeyboardAvoidingView>
  );
};

export default DatMatKhauMoi;
