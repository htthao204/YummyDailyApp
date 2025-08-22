// import React, { useRef, useEffect } from "react";
// import { View, TouchableOpacity, StyleSheet, Animated } from "react-native";
// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// // Import các màn hình
// import TrangChu from "../User/TrangChu";
// import TimKiem from "../Search/TimKiem";
// import YeuThich from "../Favorite/YeuThich";
// import DanhMuc from "../Dishes/CongThuc";
// import TaiKhoan from "../PersonalInfo/TaiKhoan";
// import ThongTinCaNhan from "../PersonalInfo/ThongTinCaNhan";
// import CaiDat from "../PersonalInfo/CaiDat";
// import ThayDoiMatKhau from "../PersonalInfo/ThayDoiMatKhau";
// import GioiThieuUngDung from "../PersonalInfo/GioiThieuUngDung";
// import ThongTinThanhToan from "../PersonalInfo/ThongTinThanhToan";
// import ChiTietDanhMuc from "../Dishes/ChiTietDanhMuc";
// import ChiTietCongThuc from "../Dishes/ChiTietCongThuc";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import ThongBao from "../User/ThongBao";
// const Tab = createBottomTabNavigator();
// const Stack = createNativeStackNavigator();

// // Stack Navigator cho DanhMuc
// const DanhMucStack = () => {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="DanhMuc" component={DanhMuc} />
//       {/* <Stack.Screen name="ChiTietDanhMuc" component={ChiTietDanhMuc} /> */}
//       <Stack.Screen name="ChiTietCongThuc" component={ChiTietCongThuc} />
//     </Stack.Navigator>
//   );
// };

// const TaiKhoanStack = () => {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="TaiKhoan" component={TaiKhoan} />
//       {/* <Stack.Screen name="ChiaSeCongThuc" component={ChiaSeCongThuc} /> */}
//       <Stack.Screen name="ThongTinCaNhan" component={ThongTinCaNhan} />
//       <Stack.Screen name="CaiDat" component={CaiDat} />
//       <Stack.Screen name="GioiThieuUngDung" component={GioiThieuUngDung} />
//       <Stack.Screen name="ThayDoiMatKhau" component={ThayDoiMatKhau} />
//     </Stack.Navigator>
//   );
// };
// const TrangChuStack = () => {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="TrangChu" component={TrangChu} />
//       <Stack.Screen name="ThongBao" component={ThongBao} />
//     </Stack.Navigator>
//   );
// };
// const FloatingButton = ({ navigation }) => {
//   const scaleAnim = useRef(new Animated.Value(1)).current;

//   useEffect(() => {
//     Animated.loop(
//       Animated.sequence([
//         Animated.timing(scaleAnim, {
//           toValue: 1.1,
//           duration: 600,
//           useNativeDriver: true,
//         }),
//         Animated.timing(scaleAnim, {
//           toValue: 1,
//           duration: 600,
//           useNativeDriver: true,
//         }),
//       ])
//     ).start();
//   }, []);

//   return (
//     <Animated.View
//       style={[styles.floatingButton, { transform: [{ scale: scaleAnim }] }]}
//     >
//       <TouchableOpacity onPress={() => navigation.navigate("ThemCongThuc")}>
//         <Ionicons name="add" size={35} color="white" />
//       </TouchableOpacity>
//     </Animated.View>
//   );
// };
// const BottomTab = ({ navigation }) => {
//   return (
//     <>
//       <Tab.Navigator
//         screenOptions={{
//           headerShown: false,
//           tabBarActiveTintColor: "#FF6B6B",
//           tabBarInactiveTintColor: "#888888",
//           tabBarStyle: {
//             height: 85,
//             marginBottom: 0,
//             paddingTop: 10,
//             position: "absolute",
//           },
//           tabBarLabelStyle: {
//             fontSize: 10,
//             marginBottom: 5,
//           },
//           tabBarIconStyle: {
//             width: 24,
//             height: 24,
//           },
//         }}
//       >
//         <Tab.Screen
//           name="TrangChu"
//           component={TrangChuStack}
//           options={{
//             tabBarIcon: ({ color, size }) => (
//               <Ionicons name="home-outline" size={size} color={color} />
//             ),
//             tabBarLabel: "Trang chủ",
//           }}
//         />
//         <Tab.Screen
//           name="DanhMuc"
//           component={DanhMucStack}
//           options={{
//             tabBarIcon: ({ color, size }) => (
//               <Ionicons name="compass-outline" size={size} color={color} />
//             ),
//             tabBarLabel: "Khám phá",
//           }}
//         />
//         {/* Tab giữa là tab Tìm kiếm */}
//         <Tab.Screen
//           name="TimKiem"
//           component={TimKiem}
//           options={{
//             tabBarIcon: ({ color, size }) => (
//               <Ionicons name="search-outline" size={size} color={color} />
//             ),
//             tabBarLabel: "Tìm kiếm",
//           }}
//         />
//         <Tab.Screen
//           name="YeuThich"
//           component={YeuThich}
//           options={{
//             tabBarIcon: ({ color, size }) => (
//               <Ionicons name="book-outline" size={size} color={color} />
//             ),
//             tabBarLabel: "Công thức",
//           }}
//         />
//         <Tab.Screen
//           name="TaiKhoan"
//           component={TaiKhoanStack}
//           options={{
//             tabBarIcon: ({ color, size }) => (
//               <Ionicons name="person-outline" size={size} color={color} />
//             ),
//             tabBarLabel: "Tài khoản",
//           }}
//         />
//       </Tab.Navigator>
//       <FloatingButton navigation={navigation} />
//     </>
//   );
// };

// const EmptyScreen = () => null;

// const styles = StyleSheet.create({
//   floatingButton: {
//     position: "absolute",
//     bottom: 80,
//     left: "88%",
//     marginLeft: -20,
//     width: 50,
//     height: 50,
//     borderRadius: 30,
//     backgroundColor: "rgba(255, 107, 129, 0.6)",
//     justifyContent: "center",
//     alignItems: "center",
//     elevation: 5,
//     shadowColor: "#FF6B81",
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.5,
//     shadowRadius: 6,
//     zIndex: 10,
//   },
// });

// export default BottomTab;
import React, { useRef, useEffect } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useTheme } from "../context/ThemeContext"; // Import useTheme

// Import các màn hình
import TrangChu from "../User/TrangChu";
import TimKiem from "../Search/TimKiem";
import YeuThich from "../Favorite/YeuThich";
import DanhMuc from "../Dishes/CongThuc";
import TaiKhoan from "../PersonalInfo/TaiKhoan";
import ThongTinCaNhan from "../PersonalInfo/ThongTinCaNhan";
import CaiDat from "../PersonalInfo/CaiDat";
import ThayDoiMatKhau from "../PersonalInfo/ThayDoiMatKhau";
import GioiThieuUngDung from "../PersonalInfo/GioiThieuUngDung";
import ThongTinThanhToan from "../PersonalInfo/ThongTinThanhToan";
import ChiTietDanhMuc from "../Dishes/ChiTietDanhMuc";
import ChiTietCongThuc from "../Dishes/ChiTietCongThuc";
import ThongBao from "../User/ThongBao";
import HoTro from "../PersonalInfo/HoTro";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const { width } = Dimensions.get("window");

// Stack Navigator cho DanhMuc
const DanhMucStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DanhMuc" component={DanhMuc} />
      <Stack.Screen name="ChiTietCongThuc" component={ChiTietCongThuc} />
    </Stack.Navigator>
  );
};

const TaiKhoanStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TaiKhoan" component={TaiKhoan} />
      <Stack.Screen name="ThongTinCaNhan" component={ThongTinCaNhan} />
      <Stack.Screen name="CaiDat" component={CaiDat} />
      <Stack.Screen name="GioiThieuUngDung" component={GioiThieuUngDung} />
      <Stack.Screen name="ThayDoiMatKhau" component={ThayDoiMatKhau} />
      <Stack.Screen name="HoTro" component={HoTro} />
    </Stack.Navigator>
  );
};

const TrangChuStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TrangChu" component={TrangChu} />
      <Stack.Screen name="ThongBao" component={ThongBao} />
    </Stack.Navigator>
  );
};

const FloatingButton = ({ navigation, theme }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.floatingButton,
        {
          backgroundColor: theme.primary, // Sử dụng theme.primary
          shadowColor: theme.secondary, // Sử dụng theme.secondary cho bóng
        },
        { transform: [{ scale: scaleAnim }] },
      ]}
    >
      <TouchableOpacity onPress={() => navigation.navigate("ThemCongThuc")}>
        <Ionicons name="add" size={35} color={theme.white || "#FFFFFF"} />
      </TouchableOpacity>
    </Animated.View>
  );
};

const BottomTab = ({ navigation }) => {
  const { theme, isDarkTheme } = useTheme(); // Sử dụng theme

  return (
    <>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: theme.primary, // Màu khi tab được chọn
          tabBarInactiveTintColor: theme.text, // Màu khi tab không được chọn
          tabBarStyle: {
            height: 85,
            marginBottom: 0,
            paddingTop: 10,
            position: "absolute",
            backgroundColor: theme.cardBackground, // Nền của tab bar
            borderTopColor: theme.line || theme.text, // Viền trên
          },
          tabBarLabelStyle: {
            fontSize: 10,
            marginBottom: 5,
            color: theme.text, // Màu chữ của label
          },
          tabBarIconStyle: {
            width: 24,
            height: 24,
          },
        }}
      >
        <Tab.Screen
          name="TrangChu"
          component={TrangChuStack}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
            tabBarLabel: "Trang chủ",
          }}
        />
        <Tab.Screen
          name="DanhMuc"
          component={DanhMucStack}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="compass-outline" size={size} color={color} />
            ),
            tabBarLabel: "Khám phá",
          }}
        />
        <Tab.Screen
          name="TimKiem"
          component={TimKiem}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="search-outline" size={size} color={color} />
            ),
            tabBarLabel: "Tìm kiếm",
          }}
        />
        <Tab.Screen
          name="YeuThich"
          component={YeuThich}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="book-outline" size={size} color={color} />
            ),
            tabBarLabel: "Công thức",
          }}
        />
        <Tab.Screen
          name="TaiKhoan"
          component={TaiKhoanStack}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person-outline" size={size} color={color} />
            ),
            tabBarLabel: "Tài khoản",
          }}
        />
      </Tab.Navigator>
      <FloatingButton navigation={navigation} theme={theme} />
    </>
  );
};

const styles = StyleSheet.create({
  floatingButton: {
    position: "absolute",
    bottom: 80,
    left: width * 0.88, // Sử dụng Dimensions để căn chỉnh
    marginLeft: -25,
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    zIndex: 10,
  },
});

export default BottomTab;
