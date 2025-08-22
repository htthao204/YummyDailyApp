// import React, { useState, useEffect, useRef } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   ActivityIndicator,
//   Animated,
//   Easing,
// } from "react-native";
// import { TextInput, HelperText } from "react-native-paper";
// import Icon from "react-native-vector-icons/Ionicons";
// import { useNavigation } from "@react-navigation/native";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import LottieView from "lottie-react-native";
// import { LinearGradient } from "expo-linear-gradient";
// import color from "../../utils/color";
// import { createUser } from "../../api/userApi";
// import unidecode from "unidecode";
// import BackButton from "../../components/BackButton";
// const DangKy = () => {
//   const navigation = useNavigation();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [name, setName] = useState("");
//   const [matKhauVisible, setMatKhauVisible] = useState(false);
//   const [xacNhanMatKhauVisible, setXacNhanMatKhauVisible] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   const nameInputRef = useRef(null);
//   const emailInputRef = useRef(null);
//   const passwordInputRef = useRef(null);
//   const confirmPasswordInputRef = useRef(null);
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const scaleAnim = useRef(new Animated.Value(0.9)).current;

//   useEffect(() => {
//     // Auto-focus name field
//     nameInputRef.current?.focus();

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

//   const isValidEmail = (email) => {
//     const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//     return emailRegex.test(email);
//   };

//   const isValidName = (name) => {
//     const nameRegex = /^[A-Za-zÀ-ỹ\s]+$/; // Hỗ trợ cả ký tự tiếng Việt
//     return nameRegex.test(name);
//   };

//   const handleRegister = async () => {
//     let newErrors = {};

//     if (!email || !password || !confirmPassword || !name) {
//       newErrors = {
//         email: !email ? "Vui lòng nhập email" : "",
//         password: !password ? "Vui lòng nhập mật khẩu" : "",
//         confirmPassword: !confirmPassword ? "Vui lòng nhập lại mật khẩu" : "",
//         name: !name ? "Vui lòng nhập tên" : "",
//       };
//     }

//     if (email && !isValidEmail(email)) {
//       newErrors.email = "Email không đúng định dạng";
//     }

//     if (password && password.length < 6) {
//       newErrors.password = "Mật khẩu tối thiểu 6 kí tự";
//     }

//     if (password && confirmPassword && password !== confirmPassword) {
//       newErrors.confirmPassword = "Mật khẩu không khớp";
//     }

//     // Kiểm tra tên với regex tương thích server

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       setLoading(false);

//       // Shake animation for error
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
//       const userData = {
//         username: email,
//         password: password,
//         fullName: name,
//         avatar: "",
//         roles: ["USER"],
//       };
//       console.log("Payload gửi đi:", userData); // Debug
//       await createUser(userData);
//       Alert.alert("Thông Báo", "Đăng ký thành công!", [
//         { text: "OK", onPress: () => navigation.navigate("DangNhap") },
//       ]);
//     } catch (error) {
//       Alert.alert(
//         "Lỗi",
//         error.response?.data?.message || "Đăng ký thất bại. Vui lòng thử lại."
//       );
//     } finally {
//       setLoading(false);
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

//         <LottieView
//           source={require("../../../assets/hello.json")}
//           autoPlay
//           loop
//           style={styles.lottieAnimation}
//           testID="lottie-animation"
//         />
//       </LinearGradient>
//       <ScrollView
//         contentContainerStyle={styles.scrollContent}
//         showsVerticalScrollIndicator={false}
//         keyboardShouldPersistTaps="handled"
//       >
//         <Animated.View
//           style={{
//             opacity: fadeAnim,
//             transform: [{ scale: scaleAnim }],
//           }}
//         >
//           <View style={styles.welcomeContainer}>
//             <Text style={styles.welcomeText}>Đăng Ký</Text>
//             <Text style={styles.subTitle}>Tạo tài khoản để bắt đầu</Text>
//           </View>

//           <View style={styles.inputContainer}>
//             <Text style={styles.label}>Họ và Tên</Text>
//             <TextInput
//               mode="outlined"
//               placeholder="Nhập tên của bạn"
//               placeholderTextColor="#A0A3BD"
//               value={name}
//               onChangeText={setName}
//               error={!!errors.name}
//               style={styles.input}
//               outlineColor="#EFF0F6"
//               activeOutlineColor={color.mainColor}
//               outlineStyle={{ borderRadius: 12 }}
//               returnKeyType="next"
//               onSubmitEditing={() => emailInputRef.current?.focus()}
//               ref={nameInputRef}
//               testID="name-input"
//               accessibilityLabel="Name input"
//             />
//             <HelperText
//               type="error"
//               visible={!!errors.name}
//               style={styles.helperText}
//             >
//               {errors.name}
//             </HelperText>

//             <Text style={styles.label}>Email</Text>
//             <TextInput
//               mode="outlined"
//               placeholder="Nhập email của bạn"
//               placeholderTextColor="#A0A3BD"
//               value={email}
//               onChangeText={setEmail}
//               error={!!errors.email}
//               style={styles.input}
//               outlineColor="#EFF0F6"
//               activeOutlineColor={color.mainColor}
//               outlineStyle={{ borderRadius: 12 }}
//               keyboardType="email-address"
//               autoCapitalize="none"
//               returnKeyType="next"
//               onSubmitEditing={() => passwordInputRef.current?.focus()}
//               ref={emailInputRef}
//               testID="email-input"
//               accessibilityLabel="Email input"
//             />
//             <HelperText
//               type="error"
//               visible={!!errors.email}
//               style={styles.helperText}
//             >
//               {errors.email}
//             </HelperText>

//             <Text style={styles.label}>Mật Khẩu</Text>
//             <TextInput
//               mode="outlined"
//               placeholder="Nhập mật khẩu"
//               placeholderTextColor="#A0A3BD"
//               value={password}
//               onChangeText={setPassword}
//               secureTextEntry={!matKhauVisible}
//               error={!!errors.password}
//               style={styles.input}
//               outlineColor="#EFF0F6"
//               activeOutlineColor={color.mainColor}
//               outlineStyle={{ borderRadius: 12 }}
//               returnKeyType="next"
//               onSubmitEditing={() => confirmPasswordInputRef.current?.focus()}
//               ref={passwordInputRef}
//               right={
//                 <TextInput.Icon
//                   icon={matKhauVisible ? "eye-off" : "eye"}
//                   onPress={() => setMatKhauVisible(!matKhauVisible)}
//                   color="#A0A3BD"
//                 />
//               }
//               testID="password-input"
//               accessibilityLabel="Password input"
//             />
//             <HelperText
//               type="error"
//               visible={!!errors.password}
//               style={styles.helperText}
//             >
//               {errors.password}
//             </HelperText>

//             <Text style={styles.label}>Xác Nhận Mật Khẩu</Text>
//             <TextInput
//               mode="outlined"
//               placeholder="Nhập lại mật khẩu"
//               placeholderTextColor="#A0A3BD"
//               value={confirmPassword}
//               onChangeText={setConfirmPassword}
//               secureTextEntry={!xacNhanMatKhauVisible}
//               error={!!errors.confirmPassword}
//               style={styles.input}
//               outlineColor="#EFF0F6"
//               activeOutlineColor={color.mainColor}
//               outlineStyle={{ borderRadius: 12 }}
//               returnKeyType="done"
//               onSubmitEditing={handleRegister}
//               ref={confirmPasswordInputRef}
//               right={
//                 <TextInput.Icon
//                   icon={xacNhanMatKhauVisible ? "eye-off" : "eye"}
//                   onPress={() =>
//                     setXacNhanMatKhauVisible(!xacNhanMatKhauVisible)
//                   }
//                   color="#A0A3BD"
//                 />
//               }
//               testID="confirm-password-input"
//               accessibilityLabel="Confirm password input"
//             />
//             <HelperText
//               type="error"
//               visible={!!errors.confirmPassword}
//               style={styles.helperText}
//             >
//               {errors.confirmPassword}
//             </HelperText>

//             <LinearGradient
//               colors={[color.mainColor, "#FF8E8E"]}
//               start={{ x: 0, y: 0 }}
//               end={{ x: 1, y: 0 }}
//               style={styles.registerButton}
//             >
//               <TouchableOpacity
//                 style={[
//                   styles.registerButtonInner,
//                   loading && styles.disabledButton,
//                 ]}
//                 onPress={handleRegister}
//                 disabled={loading}
//                 activeOpacity={0.8}
//                 testID="register-button"
//                 accessibilityLabel="Register button"
//               >
//                 {loading ? (
//                   <ActivityIndicator size="small" color="#FFF" />
//                 ) : (
//                   <View style={styles.buttonContent}>
//                     <Text style={styles.registerButtonText}>Đăng Ký</Text>
//                     <Icon
//                       name="person-add-outline"
//                       size={20}
//                       color="#FFF"
//                       style={styles.buttonIcon}
//                     />
//                   </View>
//                 )}
//               </TouchableOpacity>
//             </LinearGradient>
//           </View>

//           <View style={styles.loginContainer}>
//             <Text style={styles.loginText}>Bạn đã có tài khoản? </Text>
//             <TouchableOpacity
//               onPress={() => navigation.navigate("DangNhap")}
//               testID="login-link"
//               accessibilityLabel="Back to login link"
//             >
//               <Text style={styles.loginLink}>Đăng Nhập</Text>
//             </TouchableOpacity>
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
//   scrollContent: {
//     paddingBottom: 30,
//     flexGrow: 1,
//   },
//   lottieAnimation: {
//     width: 120,
//     height: 120,
//     transform: [{ scale: 3 }],
//     marginRight: 40,
//   },
//   header: {
//     height: 120,
//     justifyContent: "space-between",
//     alignItems: "center",
//     flexDirection: "row",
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
//   iconButton: {
//     backgroundColor: "rgba(255,255,255,0.2)",
//     width: 40,
//     height: 40,
//     marginLeft: 10,
//     borderRadius: 20,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   registerButton: {
//     borderRadius: 12,
//     marginTop: 24,
//     shadowColor: color.mainColor,
//     shadowOffset: { width: 0, height: 8 },
//     shadowOpacity: 0.3,
//     shadowRadius: 12,
//     elevation: 8,
//   },
//   registerButtonInner: {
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
//   registerButtonText: {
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

// export default DangKy;
import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Animated,
  Easing,
} from "react-native";
import { TextInput, HelperText } from "react-native-paper";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import LottieView from "lottie-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { createUser } from "../../api/userApi";
import unidecode from "unidecode";
import BackButton from "../../components/BackButton";
import { useTheme } from "../context/ThemeContext";

const DangKy = () => {
  const { theme } = useTheme(); // Sử dụng theme
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [matKhauVisible, setMatKhauVisible] = useState(false);
  const [xacNhanMatKhauVisible, setXacNhanMatKhauVisible] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const passwordInputRef = useRef(null);
  const confirmPasswordInputRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    // Auto-focus name field
    nameInputRef.current?.focus();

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

  const isValidEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  const isValidName = (name) => {
    const nameRegex = /^[A-Za-zÀ-ỹ\s]+$/; // Hỗ trợ cả ký tự tiếng Việt
    return nameRegex.test(name);
  };

  const handleRegister = async () => {
    let newErrors = {};

    if (!email || !password || !confirmPassword || !name) {
      newErrors = {
        email: !email ? "Vui lòng nhập email" : "",
        password: !password ? "Vui lòng nhập mật khẩu" : "",
        confirmPassword: !confirmPassword ? "Vui lòng nhập lại mật khẩu" : "",
        name: !name ? "Vui lòng nhập tên" : "",
      };
    }

    if (email && !isValidEmail(email)) {
      newErrors.email = "Email không đúng định dạng";
    }

    if (password && password.length < 6) {
      newErrors.password = "Mật khẩu tối thiểu 6 kí tự";
    }

    if (password && confirmPassword && password !== confirmPassword) {
      newErrors.confirmPassword = "Mật khẩu không khớp";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);

      // Shake animation for error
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
      const userData = {
        username: email,
        password: password,
        fullName: name,
        avatar: "",
        roles: ["USER"],
      };
      console.log("Payload gửi đi:", userData); // Debug
      await createUser(userData);
      Alert.alert("Thông Báo", "Đăng ký thành công!", [
        { text: "OK", onPress: () => navigation.navigate("DangNhap") },
      ]);
    } catch (error) {
      Alert.alert(
        "Lỗi",
        error.response?.data?.message || "Đăng ký thất bại. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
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
        scrollContent: {
          paddingBottom: 30,
          flexGrow: 1,
        },
        lottieAnimation: {
          width: 120,
          height: 120,
          transform: [{ scale: 3 }],
          marginRight: 40,
        },
        header: {
          height: 120,
          justifyContent: "space-between",
          alignItems: "center",
          flexDirection: "row",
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
        iconButton: {
          backgroundColor: "rgba(255,255,255,0.2)", // Giữ nguyên vì là hiệu ứng mờ
          width: 40,
          height: 40,
          marginLeft: 10,
          borderRadius: 20,
          justifyContent: "center",
          alignItems: "center",
        },
        registerButton: {
          borderRadius: 12,
          marginTop: 24,
          shadowColor: theme.shadow || theme.primary, // Thay color.mainColor
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.3,
          shadowRadius: 12,
          elevation: 8,
        },
        registerButtonInner: {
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
        registerButtonText: {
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
          <Icon
            name="chevron-back"
            size={30}
            color={theme.white || "#FFF"} // Thay #fff
          />
        </TouchableOpacity>

        <LottieView
          source={require("../../../assets/hello.json")}
          autoPlay
          loop
          style={styles.lottieAnimation}
          testID="lottie-animation"
        />
      </LinearGradient>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          }}
        >
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>Đăng Ký</Text>
            <Text style={styles.subTitle}>Tạo tài khoản để bắt đầu</Text>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Họ và Tên</Text>
            <TextInput
              mode="outlined"
              placeholder="Nhập tên của bạn"
              placeholderTextColor={theme.text} // Thay #A0A3BD
              value={name}
              onChangeText={setName}
              error={!!errors.name}
              style={styles.input}
              outlineColor={theme.line || "#EFF0F6"} // Thay #EFF0F6
              activeOutlineColor={theme.primary} // Thay color.mainColor
              outlineStyle={{ borderRadius: 12 }}
              returnKeyType="next"
              onSubmitEditing={() => emailInputRef.current?.focus()}
              ref={nameInputRef}
              testID="name-input"
              accessibilityLabel="Name input"
            />
            <HelperText
              type="error"
              visible={!!errors.name}
              style={styles.helperText}
            >
              {errors.name}
            </HelperText>

            <Text style={styles.label}>Email</Text>
            <TextInput
              mode="outlined"
              placeholder="Nhập email của bạn"
              placeholderTextColor={theme.text} // Thay #A0A3BD
              value={email}
              onChangeText={setEmail}
              error={!!errors.email}
              style={styles.input}
              outlineColor={theme.line || "#EFF0F6"} // Thay #EFF0F6
              activeOutlineColor={theme.primary} // Thay color.mainColor
              outlineStyle={{ borderRadius: 12 }}
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="next"
              onSubmitEditing={() => passwordInputRef.current?.focus()}
              ref={emailInputRef}
              testID="email-input"
              accessibilityLabel="Email input"
            />
            <HelperText
              type="error"
              visible={!!errors.email}
              style={styles.helperText}
            >
              {errors.email}
            </HelperText>

            <Text style={styles.label}>Mật Khẩu</Text>
            <TextInput
              mode="outlined"
              placeholder="Nhập mật khẩu"
              placeholderTextColor={theme.text} // Thay #A0A3BD
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!matKhauVisible}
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
                  icon={matKhauVisible ? "eye-off" : "eye"}
                  onPress={() => setMatKhauVisible(!matKhauVisible)}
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

            <Text style={styles.label}>Xác Nhận Mật Khẩu</Text>
            <TextInput
              mode="outlined"
              placeholder="Nhập lại mật khẩu"
              placeholderTextColor={theme.text} // Thay #A0A3BD
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!xacNhanMatKhauVisible}
              error={!!errors.confirmPassword}
              style={styles.input}
              outlineColor={theme.line || "#EFF0F6"} // Thay #EFF0F6
              activeOutlineColor={theme.primary} // Thay color.mainColor
              outlineStyle={{ borderRadius: 12 }}
              returnKeyType="done"
              onSubmitEditing={handleRegister}
              ref={confirmPasswordInputRef}
              right={
                <TextInput.Icon
                  icon={xacNhanMatKhauVisible ? "eye-off" : "eye"}
                  onPress={() =>
                    setXacNhanMatKhauVisible(!xacNhanMatKhauVisible)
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
              style={styles.registerButton}
            >
              <TouchableOpacity
                style={[
                  styles.registerButtonInner,
                  loading && styles.disabledButton,
                ]}
                onPress={handleRegister}
                disabled={loading}
                activeOpacity={0.8}
                testID="register-button"
                accessibilityLabel="Register button"
              >
                {loading ? (
                  <ActivityIndicator
                    size="small"
                    color={theme.white || "#FFF"}
                  />
                ) : (
                  <View style={styles.buttonContent}>
                    <Text style={styles.registerButtonText}>Đăng Ký</Text>
                    <Icon
                      name="person-add-outline"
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
            <Text style={styles.loginText}>Bạn đã có tài khoản? </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate("DangNhap")}
              testID="login-link"
              accessibilityLabel="Back to login link"
            >
              <Text style={styles.loginLink}>Đăng Nhập</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default DangKy;
