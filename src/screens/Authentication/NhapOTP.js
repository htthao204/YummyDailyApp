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
// import Ionicons from "react-native-vector-icons/Ionicons";
// import { TextInput, HelperText } from "react-native-paper";
// import Icon from "react-native-vector-icons/Ionicons";
// import { useNavigation } from "@react-navigation/native";
// import LottieView from "lottie-react-native";
// import { LinearGradient } from "expo-linear-gradient";
// import color from "../../utils/color";
// import BackButton from "../../components/BackButton";
// const NhapOTP = ({ route }) => {
//   const navigation = useNavigation();
//   const { email } = route.params;
//   const [loading, setLoading] = useState(false);
//   const [otp1, setOtp1] = useState("");
//   const [otp2, setOtp2] = useState("");
//   const [otp3, setOtp3] = useState("");
//   const [otp4, setOtp4] = useState("");
//   const [errors, setErrors] = useState({});

//   const otpInput1 = useRef(null);
//   const otpInput2 = useRef(null);
//   const otpInput3 = useRef(null);
//   const otpInput4 = useRef(null);

//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const scaleAnim = useRef(new Animated.Value(0.9)).current;

//   const otp = otp1 + otp2 + otp3 + otp4;

//   useEffect(() => {
//     // Auto-focus first OTP input
//     otpInput1.current?.focus();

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

//   const handleVerifyOTP = () => {
//     if (!otp1 || !otp2 || !otp3 || !otp4) {
//       setErrors({ otp: "Vui lòng nhập đầy đủ mã OTP" });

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

//     setErrors({});
//     setLoading(true);

//     // Giả lập chờ xác thực (ví dụ gọi API mất 2s)
//     setTimeout(() => {
//       console.log("OTP entered:", otp);
//       setLoading(false);
//       navigation.navigate("DatMatKhauMoi", { email });
//     }, 2000);
//   };

//   const handleResendOTP = () => {
//     setLoading(true);
//     // Giả lập gửi lại OTP
//     setTimeout(() => {
//       console.log("Resend OTP to:", email);
//       setLoading(false);
//       setOtp1("");
//       setOtp2("");
//       setOtp3("");
//       setOtp4("");
//       otpInput1.current?.focus();
//     }, 2000);
//   };

//   const handleInputChange = (value, field, nextField, prevField) => {
//     if (value.length > 1) value = value.slice(0, 1);

//     switch (field) {
//       case "otp1":
//         setOtp1(value);
//         break;
//       case "otp2":
//         setOtp2(value);
//         break;
//       case "otp3":
//         setOtp3(value);
//         break;
//       case "otp4":
//         setOtp4(value);
//         break;
//     }

//     if (value && nextField) {
//       nextField.current.focus();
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
//           <Text style={styles.welcomeText}>Xác Minh OTP</Text>
//           <Text style={styles.subTitle}>Nhập mã OTP được gửi đến {email}</Text>
//         </View>

//         <View style={styles.inputContainer}>
//           <Text style={styles.label}>Mã OTP</Text>
//           <View style={styles.otpContainer}>
//             <TextInput
//               ref={otpInput1}
//               mode="outlined"
//               keyboardType="number-pad"
//               maxLength={1}
//               value={otp1}
//               onChangeText={(text) =>
//                 handleInputChange(text, "otp1", otpInput2, null)
//               }
//               onKeyPress={({ nativeEvent }) => {
//                 if (nativeEvent.key === "Backspace" && !otp1) {
//                   otpInput1.current.focus();
//                 }
//               }}
//               style={styles.otpInput}
//               outlineColor="#EFF0F6"
//               activeOutlineColor={color.mainColor}
//               outlineStyle={{ borderRadius: 12 }}
//               textAlign="center"
//               testID="otp-input-1"
//               accessibilityLabel="OTP digit 1"
//             />
//             <TextInput
//               ref={otpInput2}
//               mode="outlined"
//               keyboardType="number-pad"
//               maxLength={1}
//               value={otp2}
//               onChangeText={(text) =>
//                 handleInputChange(text, "otp2", otpInput3, otpInput1)
//               }
//               onKeyPress={({ nativeEvent }) => {
//                 if (nativeEvent.key === "Backspace" && !otp2) {
//                   otpInput1.current.focus();
//                 }
//               }}
//               style={styles.otpInput}
//               outlineColor="#EFF0F6"
//               activeOutlineColor={color.mainColor}
//               outlineStyle={{ borderRadius: 12 }}
//               textAlign="center"
//               testID="otp-input-2"
//               accessibilityLabel="OTP digit 2"
//             />
//             <TextInput
//               ref={otpInput3}
//               mode="outlined"
//               keyboardType="number-pad"
//               maxLength={1}
//               value={otp3}
//               onChangeText={(text) =>
//                 handleInputChange(text, "otp3", otpInput4, otpInput2)
//               }
//               onKeyPress={({ nativeEvent }) => {
//                 if (nativeEvent.key === "Backspace" && !otp3) {
//                   otpInput2.current.focus();
//                 }
//               }}
//               style={styles.otpInput}
//               outlineColor="#EFF0F6"
//               activeOutlineColor={color.mainColor}
//               outlineStyle={{ borderRadius: 12 }}
//               textAlign="center"
//               testID="otp-input-3"
//               accessibilityLabel="OTP digit 3"
//             />
//             <TextInput
//               ref={otpInput4}
//               mode="outlined"
//               keyboardType="number-pad"
//               maxLength={1}
//               value={otp4}
//               onChangeText={(text) =>
//                 handleInputChange(text, "otp4", null, otpInput3)
//               }
//               onKeyPress={({ nativeEvent }) => {
//                 if (nativeEvent.key === "Backspace" && !otp4) {
//                   otpInput3.current.focus();
//                 }
//               }}
//               onSubmitEditing={handleVerifyOTP}
//               style={styles.otpInput}
//               outlineColor="#EFF0F6"
//               activeOutlineColor={color.mainColor}
//               outlineStyle={{ borderRadius: 12 }}
//               textAlign="center"
//               testID="otp-input-4"
//               accessibilityLabel="OTP digit 4"
//             />
//           </View>
//           <HelperText
//             type="error"
//             visible={!!errors.otp}
//             style={styles.helperText}
//           >
//             {errors.otp}
//           </HelperText>

//           <LinearGradient
//             colors={[color.mainColor, "#FF8E8E"]}
//             start={{ x: 0, y: 0 }}
//             end={{ x: 1, y: 0 }}
//             style={styles.verifyButton}
//           >
//             <TouchableOpacity
//               style={[
//                 styles.verifyButtonInner,
//                 loading && styles.disabledButton,
//               ]}
//               onPress={handleVerifyOTP}
//               disabled={loading}
//               activeOpacity={0.8}
//               testID="verify-otp-button"
//               accessibilityLabel="Verify OTP button"
//             >
//               {loading ? (
//                 <ActivityIndicator size="small" color="#FFF" />
//               ) : (
//                 <View style={styles.buttonContent}>
//                   <Text style={styles.verifyButtonText}>Xác Minh</Text>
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

//           <TouchableOpacity
//             style={styles.resendButton}
//             onPress={handleResendOTP}
//             disabled={loading}
//             testID="resend-otp-button"
//             accessibilityLabel="Resend OTP button"
//           >
//             <Text style={styles.resendText}>Gửi lại mã OTP</Text>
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
//   otpContainer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 12,
//   },
//   otpInput: {
//     backgroundColor: "#FFF",
//     borderRadius: 12,
//     width: 60,
//     height: 60,
//     fontSize: 24,
//     textAlign: "center",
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
//   verifyButton: {
//     borderRadius: 12,
//     marginTop: 24,
//     shadowColor: color.mainColor,
//     shadowOffset: { width: 0, height: 8 },
//     shadowOpacity: 0.3,
//     shadowRadius: 12,
//     elevation: 8,
//   },
//   verifyButtonInner: {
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
//   verifyButtonText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#FFF",
//   },
//   buttonIcon: {
//     marginLeft: 8,
//   },
//   resendButton: {
//     marginTop: 16,
//     alignItems: "center",
//   },
//   resendText: {
//     fontSize: 14,
//     color: color.mainColor,
//     fontWeight: "600",
//   },
// });

// export default NhapOTP;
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
import Ionicons from "react-native-vector-icons/Ionicons";
import { TextInput, HelperText } from "react-native-paper";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import LottieView from "lottie-react-native";
import { LinearGradient } from "expo-linear-gradient";
import BackButton from "../../components/BackButton";
import { useTheme } from "../context/ThemeContext";

const NhapOTP = ({ route }) => {
  const { theme } = useTheme(); // Sử dụng theme
  const navigation = useNavigation();
  const { email } = route.params;
  const [loading, setLoading] = useState(false);
  const [otp1, setOtp1] = useState("");
  const [otp2, setOtp2] = useState("");
  const [otp3, setOtp3] = useState("");
  const [otp4, setOtp4] = useState("");
  const [errors, setErrors] = useState({});

  const otpInput1 = useRef(null);
  const otpInput2 = useRef(null);
  const otpInput3 = useRef(null);
  const otpInput4 = useRef(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  const otp = otp1 + otp2 + otp3 + otp4;

  useEffect(() => {
    // Auto-focus first OTP input
    otpInput1.current?.focus();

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

  const handleVerifyOTP = () => {
    if (!otp1 || !otp2 || !otp3 || !otp4) {
      setErrors({ otp: "Vui lòng nhập đầy đủ mã OTP" });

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

    setErrors({});
    setLoading(true);

    // Giả lập chờ xác thực (ví dụ gọi API mất 2s)
    setTimeout(() => {
      console.log("OTP entered:", otp);
      setLoading(false);
      navigation.navigate("DatMatKhauMoi", { email });
    }, 2000);
  };

  const handleResendOTP = () => {
    setLoading(true);
    // Giả lập gửi lại OTP
    setTimeout(() => {
      console.log("Resend OTP to:", email);
      setLoading(false);
      setOtp1("");
      setOtp2("");
      setOtp3("");
      setOtp4("");
      otpInput1.current?.focus();
    }, 2000);
  };

  const handleInputChange = (value, field, nextField, prevField) => {
    if (value.length > 1) value = value.slice(0, 1);

    switch (field) {
      case "otp1":
        setOtp1(value);
        break;
      case "otp2":
        setOtp2(value);
        break;
      case "otp3":
        setOtp3(value);
        break;
      case "otp4":
        setOtp4(value);
        break;
    }

    if (value && nextField) {
      nextField.current.focus();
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
        otpContainer: {
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 12,
        },
        otpInput: {
          backgroundColor: theme.cardBackground, // Thay #FFF
          borderRadius: 12,
          width: 60,
          height: 60,
          fontSize: 24,
          textAlign: "center",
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
        verifyButton: {
          borderRadius: 12,
          marginTop: 24,
          shadowColor: theme.shadow || theme.primary, // Thay color.mainColor
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.3,
          shadowRadius: 12,
          elevation: 8,
        },
        verifyButtonInner: {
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
        verifyButtonText: {
          fontSize: 16,
          fontWeight: "600",
          color: theme.white || "#FFF", // Thay #FFF
        },
        buttonIcon: {
          marginLeft: 8,
        },
        resendButton: {
          marginTop: 16,
          alignItems: "center",
        },
        resendText: {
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
          />{" "}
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
          <Text style={styles.welcomeText}>Xác Minh OTP</Text>
          <Text style={styles.subTitle}>Nhập mã OTP được gửi đến {email}</Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Mã OTP</Text>
          <View style={styles.otpContainer}>
            <TextInput
              ref={otpInput1}
              mode="outlined"
              keyboardType="number-pad"
              maxLength={1}
              value={otp1}
              onChangeText={(text) =>
                handleInputChange(text, "otp1", otpInput2, null)
              }
              onKeyPress={({ nativeEvent }) => {
                if (nativeEvent.key === "Backspace" && !otp1) {
                  otpInput1.current.focus();
                }
              }}
              style={styles.otpInput}
              outlineColor={theme.line || "#EFF0F6"} // Thay #EFF0F6
              activeOutlineColor={theme.primary} // Thay color.mainColor
              outlineStyle={{ borderRadius: 12 }}
              textAlign="center"
              testID="otp-input-1"
              accessibilityLabel="OTP digit 1"
            />
            <TextInput
              ref={otpInput2}
              mode="outlined"
              keyboardType="number-pad"
              maxLength={1}
              value={otp2}
              onChangeText={(text) =>
                handleInputChange(text, "otp2", otpInput3, otpInput1)
              }
              onKeyPress={({ nativeEvent }) => {
                if (nativeEvent.key === "Backspace" && !otp2) {
                  otpInput1.current.focus();
                }
              }}
              style={styles.otpInput}
              outlineColor={theme.line || "#EFF0F6"} // Thay #EFF0F6
              activeOutlineColor={theme.primary} // Thay color.mainColor
              outlineStyle={{ borderRadius: 12 }}
              textAlign="center"
              testID="otp-input-2"
              accessibilityLabel="OTP digit 2"
            />
            <TextInput
              ref={otpInput3}
              mode="outlined"
              keyboardType="number-pad"
              maxLength={1}
              value={otp3}
              onChangeText={(text) =>
                handleInputChange(text, "otp3", otpInput4, otpInput2)
              }
              onKeyPress={({ nativeEvent }) => {
                if (nativeEvent.key === "Backspace" && !otp3) {
                  otpInput2.current.focus();
                }
              }}
              style={styles.otpInput}
              outlineColor={theme.line || "#EFF0F6"} // Thay #EFF0F6
              activeOutlineColor={theme.primary} // Thay color.mainColor
              outlineStyle={{ borderRadius: 12 }}
              textAlign="center"
              testID="otp-input-3"
              accessibilityLabel="OTP digit 3"
            />
            <TextInput
              ref={otpInput4}
              mode="outlined"
              keyboardType="number-pad"
              maxLength={1}
              value={otp4}
              onChangeText={(text) =>
                handleInputChange(text, "otp4", null, otpInput3)
              }
              onKeyPress={({ nativeEvent }) => {
                if (nativeEvent.key === "Backspace" && !otp4) {
                  otpInput3.current.focus();
                }
              }}
              onSubmitEditing={handleVerifyOTP}
              style={styles.otpInput}
              outlineColor={theme.line || "#EFF0F6"} // Thay #EFF0F6
              activeOutlineColor={theme.primary} // Thay color.mainColor
              outlineStyle={{ borderRadius: 12 }}
              textAlign="center"
              testID="otp-input-4"
              accessibilityLabel="OTP digit 4"
            />
          </View>
          <HelperText
            type="error"
            visible={!!errors.otp}
            style={styles.helperText}
          >
            {errors.otp}
          </HelperText>

          <LinearGradient
            colors={[theme.primary, theme.secondary]} // Thay [color.mainColor, "#FF8E8E"]
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.verifyButton}
          >
            <TouchableOpacity
              style={[
                styles.verifyButtonInner,
                loading && styles.disabledButton,
              ]}
              onPress={handleVerifyOTP}
              disabled={loading}
              activeOpacity={0.8}
              testID="verify-otp-button"
              accessibilityLabel="Verify OTP button"
            >
              {loading ? (
                <ActivityIndicator size="small" color={theme.white || "#FFF"} />
              ) : (
                <View style={styles.buttonContent}>
                  <Text style={styles.verifyButtonText}>Xác Minh</Text>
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

          <TouchableOpacity
            style={styles.resendButton}
            onPress={handleResendOTP}
            disabled={loading}
            testID="resend-otp-button"
            accessibilityLabel="Resend OTP button"
          >
            <Text style={styles.resendText}>Gửi lại mã OTP</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </KeyboardAvoidingView>
  );
};

export default NhapOTP;
