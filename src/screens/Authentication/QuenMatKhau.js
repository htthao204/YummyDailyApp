// import React, { useState, useEffect, useRef } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   KeyboardAvoidingView,
//   Platform,
//   ActivityIndicator,
//   Animated,
//   Easing,
// } from "react-native";
// import { TextInput, HelperText } from "react-native-paper";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import { Icon } from "react-native-vector-icons/FontAwesome";
// import { useNavigation } from "@react-navigation/native";
// import LottieView from "lottie-react-native";
// import { LinearGradient } from "expo-linear-gradient";
// import color from "../../utils/color";
// import { searchUserByEmail } from "../../api/userApi";

// const QuenMatKhau = () => {
//   const navigation = useNavigation();
//   const [email, setEmail] = useState("");
//   const [errors, setErrors] = useState({});
//   const [isLoading, setIsLoading] = useState(false);

//   const emailInputRef = useRef();
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const scaleAnim = useRef(new Animated.Value(0.9)).current;

//   useEffect(() => {
//     // Focus on email field when screen loads
//     emailInputRef.current?.focus();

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

//   const handleSendOTP = async () => {
//     let newErrors = {};

//     if (!email) {
//       newErrors.email = "Vui lòng nhập email";
//     }

//     const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
//     if (email && !emailRegex.test(email)) {
//       newErrors.email = "Email không đúng định dạng";
//     }

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       // Shake animation...
//       const shake小米 = new Animated.Value(0);
//       Animated.sequence([
//         Animated.timing(shake小米, {
//           toValue: 10,
//           duration: 50,
//           useNativeDriver: true,
//         }),
//         Animated.timing(shake小米, {
//           toValue: -10,
//           duration: 50,
//           useNativeDriver: true,
//         }),
//         Animated.timing(shake小米, {
//           toValue: 10,
//           duration: 50,
//           useNativeDriver: true,
//         }),
//         Animated.timing(shake小米, {
//           toValue: 0,
//           duration: 50,
//           useNativeDriver: true,
//         }),
//       ]).start();
//       return;
//     }

//     setIsLoading(true);
//     setErrors({});

//     try {
//       // Kiểm tra email tồn tại
//       const response = await searchUserByEmail(email);
//       console.log("✅ Email tồn tại, tiến hành gửi OTP...", response);

//       setIsLoading(false);
//       navigation.navigate("NhapOTP", { email });
//     } catch (error) {
//       setIsLoading(false);
//       if (error.message.includes("Không tìm thấy người dùng")) {
//         setErrors({ email: "Email này chưa được đăng ký" });
//       } else {
//         setErrors({
//           email: error.message || "Lỗi khi gửi OTP. Vui lòng thử lại.",
//         });
//       }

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
//           <Text style={styles.welcomeText}>Quên Mật Khẩu</Text>
//           <Text style={styles.subTitle}>Nhập email để nhận mã OTP</Text>
//         </View>

//         <View style={styles.inputContainer}>
//           <Text style={styles.label}>Email</Text>
//           <TextInput
//             mode="outlined"
//             placeholder="Nhập email của bạn"
//             placeholderTextColor="#A0A3BD"
//             keyboardType="email-address"
//             value={email}
//             onChangeText={setEmail}
//             error={!!errors.email}
//             style={styles.input}
//             outlineColor="#EFF0F6"
//             activeOutlineColor={color.mainColor}
//             outlineStyle={{ borderRadius: 12 }}
//             left={<TextInput.Icon icon="email-outline" color="#A0A3BD" />}
//             returnKeyType="done"
//             onSubmitEditing={handleSendOTP}
//             ref={emailInputRef}
//             testID="email-input"
//             accessibilityLabel="Email input"
//           />
//           <HelperText
//             type="error"
//             visible={!!errors.email}
//             style={styles.helperText}
//           >
//             {errors.email}
//           </HelperText>

//           <LinearGradient
//             colors={[color.mainColor, "#FF8E8E"]}
//             start={{ x: 0, y: 0 }}
//             end={{ x: 1, y: 0 }}
//             style={styles.sendButton}
//           >
//             <TouchableOpacity
//               style={[
//                 styles.sendButtonInner,
//                 isLoading && styles.disabledButton,
//               ]}
//               onPress={handleSendOTP}
//               disabled={isLoading}
//               activeOpacity={0.8}
//               testID="send-otp-button"
//               accessibilityLabel="Send OTP button"
//             >
//               {isLoading ? (
//                 <ActivityIndicator size="small" color="#FFF" />
//               ) : (
//                 <View style={styles.buttonContent}>
//                   <Text style={styles.sendButtonText}>Gửi Mã OTP</Text>
//                   <Ionicons
//                     name="arrow-forward"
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
//   sendButton: {
//     borderRadius: 12,
//     marginTop: 24,
//     shadowColor: color.mainColor,
//     shadowOffset: { width: 0, height: 8 },
//     shadowOpacity: 0.3,
//     shadowRadius: 12,
//     elevation: 8,
//   },
//   sendButtonInner: {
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
//   sendButtonText: {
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

// export default QuenMatKhau;
import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Animated,
  Easing,
} from "react-native";
import { TextInput, HelperText } from "react-native-paper";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import LottieView from "lottie-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { searchUserByEmail } from "../../api/userApi";
import { useTheme } from "../context/ThemeContext";

const QuenMatKhau = () => {
  const { theme } = useTheme(); // Sử dụng theme
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const emailInputRef = useRef();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    // Focus on email field when screen loads
    emailInputRef.current?.focus();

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

  const handleSendOTP = async () => {
    let newErrors = {};

    if (!email) {
      newErrors.email = "Vui lòng nhập email";
    }

    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (email && !emailRegex.test(email)) {
      newErrors.email = "Email không đúng định dạng";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Shake animation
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

    setIsLoading(true);
    setErrors({});

    try {
      // Kiểm tra email tồn tại
      const response = await searchUserByEmail(email);
      console.log("✅ Email tồn tại, tiến hành gửi OTP...", response);

      setIsLoading(false);
      navigation.navigate("NhapOTP", { email });
    } catch (error) {
      setIsLoading(false);
      if (error.message.includes("Không tìm thấy người dùng")) {
        setErrors({ email: "Email này chưa được đăng ký" });
      } else {
        setErrors({
          email: error.message || "Lỗi khi gửi OTP. Vui lòng thử lại.",
        });
      }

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
        sendButton: {
          borderRadius: 12,
          marginTop: 24,
          shadowColor: theme.shadow || theme.primary, // Thay color.mainColor
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.3,
          shadowRadius: 12,
          elevation: 8,
        },
        sendButtonInner: {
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
        sendButtonText: {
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
            color={theme.white || "#FFF"} // Thay #fff
          />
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
          <Text style={styles.welcomeText}>Quên Mật Khẩu</Text>
          <Text style={styles.subTitle}>Nhập email để nhận mã OTP</Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            mode="outlined"
            placeholder="Nhập email của bạn"
            placeholderTextColor={theme.text} // Thay #A0A3BD
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            error={!!errors.email}
            style={styles.input}
            outlineColor={theme.line || "#EFF0F6"} // Thay #EFF0F6
            activeOutlineColor={theme.primary} // Thay color.mainColor
            outlineStyle={{ borderRadius: 12 }}
            left={<TextInput.Icon icon="email-outline" color={theme.text} />}
            returnKeyType="done"
            onSubmitEditing={handleSendOTP}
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

          <LinearGradient
            colors={[theme.primary, theme.secondary]} // Thay [color.mainColor, "#FF8E8E"]
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.sendButton}
          >
            <TouchableOpacity
              style={[
                styles.sendButtonInner,
                isLoading && styles.disabledButton,
              ]}
              onPress={handleSendOTP}
              disabled={isLoading}
              activeOpacity={0.8}
              testID="send-otp-button"
              accessibilityLabel="Send OTP button"
            >
              {isLoading ? (
                <ActivityIndicator size="small" color={theme.white || "#FFF"} />
              ) : (
                <View style={styles.buttonContent}>
                  <Text style={styles.sendButtonText}>Gửi Mã OTP</Text>
                  <Ionicons
                    name="arrow-forward"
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

export default QuenMatKhau;
