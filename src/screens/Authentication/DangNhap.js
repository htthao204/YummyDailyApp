// import React, { useState, useEffect, useRef } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   ActivityIndicator,
//   Keyboard,
//   ScrollView,
//   Animated,
//   Easing,
// } from "react-native";
// import { TextInput, HelperText } from "react-native-paper";
// import Icon from "react-native-vector-icons/Ionicons";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useNavigation } from "@react-navigation/native";
// import { login } from "../../api/authApi.js";
// import { fetchGetUserRole } from "../../api/userApi.js";
// import { clearAuthToken } from "../../api/apiInstance.js";
// import LottieView from "lottie-react-native";
// import { LinearGradient } from "expo-linear-gradient";
// import color from "../../utils/color.js";
// import { loginWithGoogle } from "../../api/GoogleLoginapi.js";

// const DangNhap = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [secureText, setSecureText] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const [rememberPassword, setRememberPassword] = useState(false);
//   const [errors, setErrors] = useState({});
//   const navigation = useNavigation();

//   const usernameInputRef = useRef();
//   const passwordInputRef = useRef();
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const scaleAnim = useRef(new Animated.Value(0.9)).current;

//   useEffect(() => {
//     loadCredentials();

//     // Animation khi mở màn hình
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

//     // Focus on username field when screen loads
//     usernameInputRef.current?.focus();
//   }, []);

//   const loadCredentials = async () => {
//     try {
//       const savedUsername = await AsyncStorage.getItem("username");
//       const savedPassword = await AsyncStorage.getItem("password");

//       if (savedUsername && savedPassword) {
//         setUsername(savedUsername);
//         setPassword(savedPassword);
//         setRememberPassword(true);
//       }
//     } catch (err) {
//       console.error("Lỗi khi load dữ liệu:", err);
//     }
//   };
//   // const handleGoogleLogin = async () => {
//   //   setLoading(true);
//   //   try {
//   //     const { currentUser } = await loginWithGoogle();

//   //     if (!currentUser || !currentUser.roles) {
//   //       throw new Error("Không lấy được vai trò người dùng!");
//   //     }

//   //     const roles = currentUser.roles;

//   //     if (roles.includes("ADMIN")) {
//   //       navigation.replace("AdminDrawerTab");
//   //     } else {
//   //       navigation.replace("UserDrawerTab");
//   //     }
//   //   } catch (error) {
//   //     Alert.alert("Lỗi Google Login", error.message || "Đã có lỗi xảy ra.");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   const saveCredentials = async () => {
//     try {
//       if (rememberPassword) {
//         await AsyncStorage.setItem("username", username);
//         await AsyncStorage.setItem("password", password);
//       } else {
//         await AsyncStorage.removeItem("username");
//         await AsyncStorage.removeItem("password");
//       }
//     } catch (err) {
//       console.error("Lỗi khi lưu dữ liệu:", err);
//     }
//   };
//   const handleLogin = async () => {
//     console.log("goi ham login");
//     if (!username || !password) {
//       setErrors({
//         username: !username ? "Vui lòng nhập tên đăng nhập" : "",
//         password: !password ? "Vui lòng nhập mật khẩu" : "",
//       });
//       return;
//     }

//     setLoading(true);
//     setErrors({});

//     try {
//       //await clearAuthToken(); // Clear previous token
//       await login(username, password); // Login and save token
//       await saveCredentials(); // Save user credentials

//       const roles = await fetchGetUserRole(); // Get user roles

//       if (Array.isArray(roles)) {
//         if (roles.includes("ADMIN")) {
//           navigation.replace("AdminDrawerTab"); // Redirect to Admin tab
//         } else {
//           navigation.replace("UserDrawerTab"); // Redirect to User tab
//         }
//       } else {
//         throw new Error("Role không hợp lệ"); // If roles are invalid
//       }
//     } catch (error) {
//       Alert.alert("Đăng nhập thất bại", error.message || "Vui lòng thử lại.");
//     } finally {
//       setLoading(false); // Stop loading
//     }
//   };

//   // Dynamic checkbox style
//   const checkboxStyle = {
//     width: 20,
//     height: 20,
//     borderRadius: 4,
//     borderWidth: 1,
//     borderColor: rememberPassword ? color.mainColor : "#A0A3BD",
//     backgroundColor: rememberPassword ? color.mainColor : "transparent",
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: 8,
//   };

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === "ios" ? "padding" : "height"}
//       style={styles.container}
//     >
//       <View style={styles.header}>
//         <LottieView
//           source={require("../../../assets/hello.json")}
//           autoPlay
//           loop
//           style={styles.lottieAnimation}
//           testID="lottie-animation"
//         />
//         {/* </LinearGradient> */}
//       </View>
//       <ScrollView
//         contentContainerStyle={styles.scrollContainer}
//         keyboardShouldPersistTaps="handled"
//       >
//         <Animated.View
//           style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}
//         >
//           {/* Nội dung form đăng nhập */}
//           <View style={styles.content}>
//             <View style={styles.welcomeContainer}>
//               <Text style={styles.welcomeText}>Chào mừng trở lại</Text>
//               <Text style={styles.subTitle}>Đăng nhập để tiếp tục</Text>
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.label}>Email</Text>
//               <TextInput
//                 mode="outlined"
//                 placeholder="Nhập email của bạn"
//                 placeholderTextColor="#A0A3BD"
//                 value={username}
//                 onChangeText={setUsername}
//                 error={!!errors.username}
//                 style={styles.input}
//                 outlineColor="#EFF0F6"
//                 activeOutlineColor={color.mainColor}
//                 outlineStyle={{ borderRadius: 12 }}
//                 returnKeyType="next"
//                 blurOnSubmit={false}
//                 onSubmitEditing={() => passwordInputRef.current?.focus()}
//                 left={<TextInput.Icon icon="email-outline" color="#A0A3BD" />}
//                 keyboardType="email-address"
//                 autoCapitalize="none"
//                 ref={usernameInputRef}
//                 testID="username-input"
//                 accessibilityLabel="Email input"
//               />
//               <HelperText
//                 type="error"
//                 visible={!!errors.username}
//                 style={styles.helperText}
//               >
//                 {errors.username}
//               </HelperText>

//               <Text style={styles.label}>Mật khẩu</Text>
//               <TextInput
//                 mode="outlined"
//                 placeholder="Nhập mật khẩu"
//                 placeholderTextColor="#A0A3BD"
//                 value={password}
//                 onChangeText={setPassword}
//                 secureTextEntry={secureText}
//                 error={!!errors.password}
//                 style={styles.input}
//                 outlineColor="#EFF0F6"
//                 activeOutlineColor={color.mainColor}
//                 outlineStyle={{ borderRadius: 12 }}
//                 returnKeyType="done"
//                 ref={passwordInputRef}
//                 left={<TextInput.Icon icon="lock-outline" color="#A0A3BD" />}
//                 right={
//                   <TextInput.Icon
//                     icon={secureText ? "eye-off" : "eye"}
//                     onPress={() => setSecureText(!secureText)}
//                     color="#A0A3BD"
//                   />
//                 }
//                 testID="password-input"
//                 accessibilityLabel="Password input"
//               />
//               <HelperText
//                 type="error"
//                 visible={!!errors.password}
//                 style={styles.helperText}
//               >
//                 {errors.password}
//               </HelperText>

//               <View style={styles.rememberForgetContainer}>
//                 <TouchableOpacity
//                   style={styles.rememberContainer}
//                   onPress={() => setRememberPassword(!rememberPassword)}
//                   testID="remember-checkbox"
//                   accessibilityLabel="Remember login checkbox"
//                 >
//                   <View style={checkboxStyle}>
//                     {rememberPassword && (
//                       <Icon name="checkmark" size={16} color="#FFF" />
//                     )}
//                   </View>
//                   <Text style={styles.rememberText}>Ghi nhớ đăng nhập</Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                   onPress={() => navigation.navigate("QuenMatKhau")}
//                   testID="forgot-password-link"
//                   accessibilityLabel="Forgot password link"
//                 >
//                   <Text style={styles.forgetPasswordText}>Quên mật khẩu?</Text>
//                 </TouchableOpacity>
//               </View>
//             </View>

//             <LinearGradient
//               colors={[color.mainColor, "#FF8E8E"]}
//               start={{ x: 0, y: 0 }}
//               end={{ x: 1, y: 0 }}
//               style={styles.loginButton}
//             >
//               <TouchableOpacity
//                 style={[
//                   styles.loginButtonInner,
//                   loading && styles.loginButtonDisabled,
//                 ]}
//                 onPress={handleLogin}
//                 disabled={loading}
//                 activeOpacity={0.8}
//                 testID="login-button"
//                 accessibilityLabel="Login button"
//               >
//                 {loading ? (
//                   <ActivityIndicator size="small" color="#FFF" />
//                 ) : (
//                   <Text style={styles.loginButtonText}>Đăng nhập</Text>
//                 )}
//               </TouchableOpacity>
//             </LinearGradient>

//             <View style={styles.dividerContainer}>
//               <View style={styles.dividerLine} />
//               <Text style={styles.dividerText}>hoặc tiếp tục với</Text>
//               <View style={styles.dividerLine} />
//             </View>

//             <View style={styles.altLoginButtons}>
//               <TouchableOpacity
//                 style={styles.altLoginButton}
//                 activeOpacity={0.7}
//                 //onPress={handleGoogleLogin} // <== thêm dòng này
//                 testID="google-login-button"
//                 accessibilityLabel="Login with Google"
//               >
//                 <Icon name="logo-google" size={24} color="#DB4437" />
//                 <Text style={styles.altLoginButtonText}>Google</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={styles.altLoginButton}
//                 activeOpacity={0.7}
//                 testID="facebook-login-button"
//                 accessibilityLabel="Login with Facebook"
//               >
//                 <Icon name="logo-facebook" size={24} color="#4267B2" />
//                 <Text style={styles.altLoginButtonText}>Facebook</Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.signUpContainer}>
//               <Text style={styles.signUpText}>Bạn chưa có tài khoản? </Text>
//               <TouchableOpacity
//                 onPress={() => navigation.navigate("DangKy")}
//                 testID="signup-link"
//                 accessibilityLabel="Sign up link"
//               >
//                 <Text style={styles.signUpLink}>Đăng ký ngay</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </Animated.View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F8F8F8",
//   },
//   scrollContainer: {
//     flexGrow: 1,
//   },
//   lottieAnimation: {
//     width: 120,
//     height: 120,
//     transform: [{ scale: 3.5 }],
//   },
//   header: {
//     height: 150,
//     justifyContent: "center",
//     alignItems: "center",
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 10,
//     paddingTop: 30,
//     position: "relative",
//     zIndex: 10,
//   },
//   content: {
//     paddingHorizontal: 24,
//     marginTop: 24,
//   },
//   welcomeContainer: {
//     marginBottom: 32,
//   },
//   welcomeText: {
//     fontSize: 28,
//     fontWeight: "700",
//     color: "#14142B",
//     textAlign: "center",
//   },
//   subTitle: {
//     fontSize: 16,
//     color: "#6E7191",
//     textAlign: "center",
//     marginTop: 8,
//   },
//   inputContainer: {
//     marginBottom: 16,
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
//   },
//   helperText: {
//     fontSize: 12,
//     marginBottom: 12,
//   },
//   rememberForgetContainer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginTop: 8,
//   },
//   rememberContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   rememberText: {
//     fontSize: 14,
//     color: "#4E4B66",
//   },
//   forgetPasswordText: {
//     fontSize: 14,
//     color: color.mainColor,
//     fontWeight: "600",
//   },
//   loginButton: {
//     borderRadius: 12,
//     marginTop: 24,
//     shadowColor: color.mainColor,
//     shadowOffset: { width: 0, height: 8 },
//     shadowOpacity: 0.3,
//     shadowRadius: 12,
//     elevation: 8,
//   },
//   loginButtonInner: {
//     paddingVertical: 16,
//     borderRadius: 12,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   loginButtonDisabled: {
//     opacity: 0.7,
//   },
//   loginButtonText: {
//     fontSize: 16,
//     fontWeight: "600",

//     color: "#FFF",
//   },
//   dividerContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginVertical: 24,
//   },
//   dividerLine: {
//     flex: 1,
//     height: 1,
//     backgroundColor: "#EFF0F6",
//   },
//   dividerText: {
//     fontSize: 14,
//     color: "#6E7191",
//     marginHorizontal: 12,
//   },
//   altLoginButtons: {
//     flexDirection: "row",
//     justifyContent: "center",
//     gap: 16,
//   },
//   altLoginButton: {
//     flex: 1,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: "#FFF",
//     paddingVertical: 12,
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: "#EFF0F6",
//     gap: 8,
//   },
//   altLoginButtonText: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: "#4E4B66",
//   },
//   signUpContainer: {
//     flexDirection: "row",
//     justifyContent: "center",
//     marginTop: 32,
//     marginBottom: 24,
//   },
//   signUpText: {
//     fontSize: 14,
//     color: "#6E7191",
//   },
//   signUpLink: {
//     fontSize: 14,
//     color: color.mainColor,
//     fontWeight: "600",
//   },
// });

// export default DangNhap;
import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Keyboard,
  ScrollView,
  Animated,
  Easing,
} from "react-native";
import { TextInput, HelperText } from "react-native-paper";
import Icon from "react-native-vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { login } from "../../api/authApi.js";
import { fetchGetUserRole } from "../../api/userApi.js";
import { clearAuthToken } from "../../api/apiInstance.js";
import LottieView from "lottie-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { loginWithGoogle } from "../../api/GoogleLoginapi.js";
import { useTheme } from "../context/ThemeContext.js";

const DangNhap = () => {
  const { theme } = useTheme(); // Sử dụng theme
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [secureText, setSecureText] = useState(true);
  const [loading, setLoading] = useState(false);
  const [rememberPassword, setRememberPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigation = useNavigation();

  const usernameInputRef = useRef();
  const passwordInputRef = useRef();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    loadCredentials();

    // Animation khi mở màn hình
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

    // Focus on username field when screen loads
    usernameInputRef.current?.focus();
  }, []);

  const loadCredentials = async () => {
    try {
      const savedUsername = await AsyncStorage.getItem("username");
      const savedPassword = await AsyncStorage.getItem("password");

      if (savedUsername && savedPassword) {
        setUsername(savedUsername);
        setPassword(savedPassword);
        setRememberPassword(true);
      }
    } catch (err) {
      console.error("Lỗi khi load dữ liệu:", err);
    }
  };

  // const handleGoogleLogin = async () => {
  //   setLoading(true);
  //   try {
  //     const { currentUser } = await loginWithGoogle();
  //     if (!currentUser || !currentUser.roles) {
  //       throw new Error("Không lấy được vai trò người dùng!");
  //     }
  //     const roles = currentUser.roles;
  //     if (roles.includes("ADMIN")) {
  //       navigation.replace("AdminDrawerTab");
  //     } else {
  //       navigation.replace("UserDrawerTab");
  //     }
  //   } catch (error) {
  //     Alert.alert("Lỗi Google Login", error.message || "Đã có lỗi xảy ra.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const saveCredentials = async () => {
    try {
      if (rememberPassword) {
        await AsyncStorage.setItem("username", username);
        await AsyncStorage.setItem("password", password);
      } else {
        await AsyncStorage.removeItem("username");
        await AsyncStorage.removeItem("password");
      }
    } catch (err) {
      console.error("Lỗi khi lưu dữ liệu:", err);
    }
  };

  const handleLogin = async () => {
    console.log("goi ham login");
    if (!username || !password) {
      setErrors({
        username: !username ? "Vui lòng nhập tên đăng nhập" : "",
        password: !password ? "Vui lòng nhập mật khẩu" : "",
      });
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      //await clearAuthToken(); // Clear previous token
      await login(username, password); // Login and save token
      await saveCredentials(); // Save user credentials

      const roles = await fetchGetUserRole(); // Get user roles

      if (Array.isArray(roles)) {
        if (roles.includes("ADMIN")) {
          navigation.replace("AdminDrawerTab"); // Redirect to Admin tab
        } else {
          navigation.replace("UserDrawerTab"); // Redirect to User tab
        }
      } else {
        throw new Error("Role không hợp lệ"); // If roles are invalid
      }
    } catch (error) {
      Alert.alert("Đăng nhập thất bại", error.message || "Vui lòng thử lại.");
    } finally {
      setLoading(false); // Stop loading
    }
  };

  // Dynamic checkbox style
  const checkboxStyle = {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: rememberPassword ? theme.primary : theme.text, // Thay color.mainColor và #A0A3BD
    backgroundColor: rememberPassword ? theme.primary : "transparent",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  };

  // Di chuyển StyleSheet.create vào đây và dùng useMemo
  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flex: 1,
          backgroundColor: theme.background, // Thay #F8F8F8
        },
        scrollContainer: {
          flexGrow: 1,
        },
        lottieAnimation: {
          width: 120,
          height: 120,
          transform: [{ scale: 3.5 }],
        },
        header: {
          height: 150,
          justifyContent: "center",
          alignItems: "center",
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
          shadowColor: theme.shadow || "#000", // Thay #000
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 10,
          paddingTop: 30,
          position: "relative",
          zIndex: 10,
        },
        content: {
          paddingHorizontal: 24,
          marginTop: 24,
        },
        welcomeContainer: {
          marginBottom: 32,
        },
        welcomeText: {
          fontSize: 28,
          fontWeight: "700",
          color: theme.text, // Thay #14142B
          textAlign: "center",
        },
        subTitle: {
          fontSize: 16,
          color: theme.text, // Thay #6E7191
          textAlign: "center",
          marginTop: 8,
        },
        inputContainer: {
          marginBottom: 16,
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
        },
        helperText: {
          fontSize: 12,
          marginBottom: 12,
        },
        rememberForgetContainer: {
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 8,
        },
        rememberContainer: {
          flexDirection: "row",
          alignItems: "center",
        },
        rememberText: {
          fontSize: 14,
          color: theme.text, // Thay #4E4B66
        },
        forgetPasswordText: {
          fontSize: 14,
          color: theme.primary, // Thay color.mainColor
          fontWeight: "600",
        },
        loginButton: {
          borderRadius: 12,
          marginTop: 24,
          shadowColor: theme.shadow || theme.primary, // Thay color.mainColor
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.3,
          shadowRadius: 12,
          elevation: 8,
        },
        loginButtonInner: {
          paddingVertical: 16,
          borderRadius: 12,
          alignItems: "center",
          justifyContent: "center",
        },
        loginButtonDisabled: {
          opacity: 0.7,
        },
        loginButtonText: {
          fontSize: 16,
          fontWeight: "600",
          color: theme.white || "#FFF", // Thay #FFF
        },
        dividerContainer: {
          flexDirection: "row",
          alignItems: "center",
          marginVertical: 24,
        },
        dividerLine: {
          flex: 1,
          height: 1,
          backgroundColor: theme.line || "#EFF0F6", // Thay #EFF0F6
        },
        dividerText: {
          fontSize: 14,
          color: theme.text, // Thay #6E7191
          marginHorizontal: 12,
        },
        altLoginButtons: {
          flexDirection: "row",
          justifyContent: "center",
          gap: 16,
        },
        altLoginButton: {
          flex: 1,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: theme.cardBackground, // Thay #FFF
          paddingVertical: 12,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: theme.line || "#EFF0F6", // Thay #EFF0F6
          gap: 8,
        },
        altLoginButtonText: {
          fontSize: 14,
          fontWeight: "600",
          color: theme.text, // Thay #4E4B66
        },
        signUpContainer: {
          flexDirection: "row",
          justifyContent: "center",
          marginTop: 32,
          marginBottom: 24,
        },
        signUpText: {
          fontSize: 14,
          color: theme.text, // Thay #6E7191
        },
        signUpLink: {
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
      <View style={styles.header}>
        <LottieView
          source={require("../../../assets/hello.json")}
          autoPlay
          loop
          style={styles.lottieAnimation}
          testID="lottie-animation"
        />
      </View>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View
          style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}
        >
          {/* Nội dung form đăng nhập */}
          <View style={styles.content}>
            <View style={styles.welcomeContainer}>
              <Text style={styles.welcomeText}>Chào mừng trở lại</Text>
              <Text style={styles.subTitle}>Đăng nhập để tiếp tục</Text>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                mode="outlined"
                placeholder="Nhập email của bạn"
                placeholderTextColor={theme.text} // màu của placeholder
                value={username}
                onChangeText={setUsername}
                error={!!errors.username}
                style={[styles.input, { color: theme.text }]} // <- thêm màu chữ nhập
                outlineColor={theme.line || "#EFF0F6"}
                activeOutlineColor={theme.primary}
                outlineStyle={{ borderRadius: 12 }}
                returnKeyType="next"
                blurOnSubmit={false}
                onSubmitEditing={() => passwordInputRef.current?.focus()}
                left={
                  <TextInput.Icon icon="email-outline" color={theme.text} />
                }
                keyboardType="email-address"
                autoCapitalize="none"
                ref={usernameInputRef}
                testID="username-input"
                accessibilityLabel="Email input"
              />

              <HelperText
                type="error"
                visible={!!errors.username}
                style={styles.helperText}
              >
                {errors.username}
              </HelperText>

              <Text style={styles.label}>Mật khẩu</Text>
              <TextInput
                mode="outlined"
                placeholder="Nhập mật khẩu"
                placeholderTextColor={theme.text} // Thay #A0A3BD
                value={password}
                onChangeText={setPassword}
                secureTextEntry={secureText}
                error={!!errors.password}
                style={styles.input}
                outlineColor={theme.line || "#EFF0F6"} // Thay #EFF0F6
                activeOutlineColor={theme.primary} // Thay color.mainColor
                outlineStyle={{ borderRadius: 12 }}
                returnKeyType="done"
                ref={passwordInputRef}
                left={<TextInput.Icon icon="lock-outline" color={theme.text} />}
                right={
                  <TextInput.Icon
                    icon={secureText ? "eye-off" : "eye"}
                    onPress={() => setSecureText(!secureText)}
                    color={theme.text} // Thay #A0A3BD
                  />
                }
                testID="password-input"
                accessibilityLabel="Password input"
              />
              <HelperText
                type="error"
                visible={!!errors.password}
                style={styles.helperText}
              >
                {errors.password}
              </HelperText>

              <View style={styles.rememberForgetContainer}>
                <TouchableOpacity
                  style={styles.rememberContainer}
                  onPress={() => setRememberPassword(!rememberPassword)}
                  testID="remember-checkbox"
                  accessibilityLabel="Remember login checkbox"
                >
                  <View style={checkboxStyle}>
                    {rememberPassword && (
                      <Icon
                        name="checkmark"
                        size={16}
                        color={theme.white || "#FFF"} // Thay #FFF
                      />
                    )}
                  </View>
                  <Text style={styles.rememberText}>Ghi nhớ đăng nhập</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => navigation.navigate("QuenMatKhau")}
                  testID="forgot-password-link"
                  accessibilityLabel="Forgot password link"
                >
                  <Text style={styles.forgetPasswordText}>Quên mật khẩu?</Text>
                </TouchableOpacity>
              </View>
            </View>

            <LinearGradient
              colors={[theme.primary, theme.secondary]} // Thay [color.mainColor, "#FF8E8E"]
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.loginButton}
            >
              <TouchableOpacity
                style={[
                  styles.loginButtonInner,
                  loading && styles.loginButtonDisabled,
                ]}
                onPress={handleLogin}
                disabled={loading}
                activeOpacity={0.8}
                testID="login-button"
                accessibilityLabel="Login button"
              >
                {loading ? (
                  <ActivityIndicator
                    size="small"
                    color={theme.white || "#FFF"}
                  />
                ) : (
                  <Text style={styles.loginButtonText}>Đăng nhập</Text>
                )}
              </TouchableOpacity>
            </LinearGradient>

            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>hoặc tiếp tục với</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.altLoginButtons}>
              <TouchableOpacity
                style={styles.altLoginButton}
                activeOpacity={0.7}
                //onPress={handleGoogleLogin}
                testID="google-login-button"
                accessibilityLabel="Login with Google"
              >
                <Icon name="logo-google" size={24} color="#DB4437" />
                <Text style={styles.altLoginButtonText}>Google</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.altLoginButton}
                activeOpacity={0.7}
                testID="facebook-login-button"
                accessibilityLabel="Login with Facebook"
              >
                <Icon name="logo-facebook" size={24} color="#4267B2" />
                <Text style={styles.altLoginButtonText}>Facebook</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.signUpContainer}>
              <Text style={styles.signUpText}>Bạn chưa có tài khoản? </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate("DangKy")}
                testID="signup-link"
                accessibilityLabel="Sign up link"
              >
                <Text style={styles.signUpLink}>Đăng ký ngay</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default DangNhap;
