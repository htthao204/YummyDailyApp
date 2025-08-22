// import React from "react";
// import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
// import {
//   createDrawerNavigator,
//   DrawerContentScrollView,
// } from "@react-navigation/drawer";
// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import Icon from "react-native-vector-icons/FontAwesome";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import color from "../../utils/color";
// import AdminTrangChu from "../Admin/AdminTrangChu";
// import QuanLyNguoiDung from "../Admin/QuanLyNguoiDung";
// import QuanLyCongThuc from "../Admin/QuanLyCongThuc";
// import QuanLyDanhGia from "../Admin/QuanLyDanhGia";
// import CaiDat from "../Admin/CaiDat";
// import DuyetCongThuc from "../Admin/DuyetCongThuc";
// import ChiTietCongThuc from "../Dishes/ChiTietCongThuc";
// import { clearAuthToken } from "../../api/apiInstance";

// const Drawer = createDrawerNavigator();
// const Tab = createBottomTabNavigator();
// const Stack = createNativeStackNavigator();

// // Navigation configuration with synchronized icons
// const navigationConfig = [
//   {
//     label: "Trang chủ",
//     screen: "AdminTrangChu",
//     drawerIcon: { name: "home-outline", type: "ionicons" },
//     tabIcon: { name: "home", type: "font-awesome" },
//   },
//   {
//     label: "Người Dùng",
//     screen: "QuanLyNguoiDung",
//     drawerIcon: { name: "people-outline", type: "ionicons" },
//     tabIcon: { name: "users", type: "font-awesome" },
//   },
//   {
//     label: "Công thức",
//     screen: "QuanLyCongThuc",
//     drawerIcon: { name: "book-outline", type: "ionicons" },
//     tabIcon: { name: "archive", type: "font-awesome" },
//   },
//   {
//     label: "Duyệt công thức",
//     screen: "DuyetCongThuc",
//     drawerIcon: { name: "checkmark-circle-outline", type: "ionicons" },
//     tabIcon: { name: "check-circle", type: "font-awesome" },
//   },
//   {
//     label: "Đánh giá",
//     screen: "QuanLyDanhGia",
//     drawerIcon: { name: "star-outline", type: "ionicons" },
//     tabIcon: { name: "star", type: "font-awesome" },
//   },
//   {
//     label: "Cài đặt",
//     screen: "CaiDat",
//     drawerIcon: { name: "settings-outline", type: "ionicons" },
//     tabIcon: { name: "cog", type: "font-awesome" },
//   },
// ];

// // Custom Admin Drawer Content
// function CustomAdminDrawerContent(props) {
//   const { state, navigation } = props;
//   const bottomTabState = state.routes[state.index]?.state;
//   const currentScreen =
//     bottomTabState?.index !== undefined
//       ? bottomTabState.routes?.[bottomTabState.index]?.name
//       : "AdminTrangChu";

//   return (
//     <View style={styles.container}>
//       <DrawerContentScrollView {...props}>
//         {/* Admin Profile Section */}
//         <View style={styles.profileContainer}>
//           <Image
//             source={{ uri: "https://randomuser.me/api/portraits/lego/1.jpg" }}
//             style={styles.profileImage}
//           />
//           <View style={styles.profileTextContainer}>
//             <Text style={styles.profileName}>Admin</Text>
//             <Text style={styles.profileEmail}>admin@cookhub.com</Text>
//           </View>
//         </View>

//         {/* Menu Items */}
//         <View style={styles.menuContainer}>
//           {navigationConfig.map((item, index) => {
//             const isActive = currentScreen === item.screen;
//             return (
//               <TouchableOpacity
//                 key={index}
//                 style={[styles.menuItem, isActive && styles.activeMenuItem]}
//                 onPress={() =>
//                   navigation.navigate("AdminBottomTabs", {
//                     screen: item.screen,
//                   })
//                 }
//               >
//                 {item.drawerIcon.type === "ionicons" ? (
//                   <Ionicons
//                     name={item.drawerIcon.name}
//                     size={22}
//                     color={isActive ? color.mainColor : "#666"}
//                     style={styles.menuIcon}
//                   />
//                 ) : (
//                   <Icon
//                     name={item.drawerIcon.name}
//                     size={20}
//                     color={isActive ? color.mainColor : "#666"}
//                     style={styles.menuIcon}
//                   />
//                 )}
//                 <Text
//                   style={[styles.menuText, isActive && styles.activeMenuText]}
//                 >
//                   {item.label}
//                 </Text>
//                 {isActive && <View style={styles.activeIndicator} />}
//               </TouchableOpacity>
//             );
//           })}
//         </View>
//       </DrawerContentScrollView>

//       {/* Logout Section */}
//       <View style={styles.footer}>
//         <TouchableOpacity
//           style={styles.logoutButton}
//           onPress={async () => {
//             try {
//               await clearAuthToken();
//               navigation.reset({
//                 index: 0,
//                 routes: [{ name: "Login" }],
//               });
//             } catch (error) {
//               console.error("❌ Lỗi khi đăng xuất:", error.message);
//             }
//           }}
//         >
//           <Ionicons name="log-out-outline" size={22} color="#ff6b6b" />
//           <Text style={styles.logoutText}>Đăng xuất</Text>
//         </TouchableOpacity>
//         <Text style={styles.versionText}>Phiên bản 1.0.0</Text>
//       </View>
//     </View>
//   );
// }

// // Stack Navigator for Recipe Approval
// const DuyetCongThucStack = () => {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="DuyetCongThuc" component={DuyetCongThuc} />
//       <Stack.Screen name="ChiTietCongThuc" component={ChiTietCongThuc} />
//     </Stack.Navigator>
//   );
// };

// // Render icon based on type
// const renderIcon = ({ type, name, color, size }) => {
//   if (type === "ionicons") {
//     return <Ionicons name={name} size={size} color={color} />;
//   }
//   return <Icon name={name} size={size} color={color} />;
// };

// // Admin Bottom Tabs
// const AdminBottomTabs = ({ navigation }) => {
//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         tabBarIcon: ({ color, size }) => {
//           const tabConfig = navigationConfig.find(
//             (item) => item.screen === route.name
//           );
//           return renderIcon({
//             type: tabConfig?.tabIcon.type || "font-awesome",
//             name: tabConfig?.tabIcon.name || "circle",
//             color,
//             size,
//           });
//         },
//         headerShown: false,
//         headerTitle: (props) => (
//           <View style={styles.headerTitleContainer}>
//             <Text style={styles.headerTitleText}>{props.children}</Text>
//           </View>
//         ),
//         headerStyle: {
//           backgroundColor: color.mainColor,
//           elevation: 0,
//           shadowOpacity: 0,
//         },
//         headerTintColor: "#fff",
//         headerLeft: () => (
//           <TouchableOpacity
//             onPress={() => navigation.toggleDrawer()}
//             style={styles.headerButton}
//           >
//             <Ionicons name="menu" size={24} color="#fff" />
//           </TouchableOpacity>
//         ),
//         tabBarActiveTintColor: color.mainColor,
//         tabBarInactiveTintColor: "#666",
//         tabBarStyle: {
//           borderTopWidth: 0,
//           elevation: 5,
//           shadowOpacity: 0.1,
//           shadowRadius: 5,
//         },
//       })}
//     >
//       {navigationConfig.map((item) => (
//         <Tab.Screen
//           key={item.screen}
//           name={item.screen}
//           component={
//             item.screen === "DuyetCongThuc"
//               ? DuyetCongThucStack
//               : item.screen === "AdminTrangChu"
//               ? AdminTrangChu
//               : item.screen === "QuanLyNguoiDung"
//               ? QuanLyNguoiDung
//               : item.screen === "QuanLyCongThuc"
//               ? QuanLyCongThuc
//               : item.screen === "QuanLyDanhGia"
//               ? QuanLyDanhGia
//               : CaiDat
//           }
//           options={{ title: item.label }}
//         />
//       ))}
//     </Tab.Navigator>
//   );
// };

// // Admin Drawer Navigator
// const AdminDrawerTab = () => {
//   return (
//     <Drawer.Navigator
//       drawerContent={(props) => <CustomAdminDrawerContent {...props} />}
//       screenOptions={{
//         drawerType: "slide",
//         drawerStyle: {
//           width: 300,
//           backgroundColor: "#fff",
//         },
//         overlayColor: "rgba(0,0,0,0.1)",
//         sceneContainerStyle: {
//           backgroundColor: "#fff",
//         },
//       }}
//     >
//       <Drawer.Screen
//         name="AdminBottomTabs"
//         component={AdminBottomTabs}
//         options={{ headerShown: false }}
//       />
//     </Drawer.Navigator>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//   },
//   profileContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     padding: 20,
//     paddingTop: 40,
//     paddingBottom: 30,
//     borderBottomWidth: 1,
//     borderBottomColor: "#f0f0f0",
//     backgroundColor: color.mainColor,
//   },
//   profileImage: {
//     width: 70,
//     height: 70,
//     borderRadius: 35,
//     marginRight: 15,
//     borderWidth: 2,
//     borderColor: "#fff",
//   },
//   profileTextContainer: {
//     flex: 1,
//   },
//   profileName: {
//     fontSize: 18,
//     fontWeight: "600",
//     color: "#fff",
//     marginBottom: 5,
//   },
//   profileEmail: {
//     fontSize: 14,
//     color: "rgba(255,255,255,0.8)",
//   },
//   menuContainer: {
//     marginTop: 10,
//     paddingHorizontal: 10,
//   },
//   menuItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 12,
//     paddingHorizontal: 15,
//     borderRadius: 8,
//     marginBottom: 5,
//     position: "relative",
//   },
//   activeMenuItem: {
//     backgroundColor: "rgba(255, 165, 0, 0.1)",
//   },
//   menuIcon: {
//     marginRight: 15,
//     width: 24,
//     textAlign: "center",
//   },
//   menuText: {
//     fontSize: 16,
//     color: "#333",
//     fontWeight: "500",
//     flex: 1,
//   },
//   activeMenuText: {
//     color: color.mainColor,
//     fontWeight: "600",
//   },
//   activeIndicator: {
//     position: "absolute",
//     left: 0,
//     height: "70%",
//     width: 4,
//     backgroundColor: color.mainColor,
//     borderTopRightRadius: 2,
//     borderBottomRightRadius: 2,
//   },
//   footer: {
//     padding: 20,
//     borderTopWidth: 1,
//     borderTopColor: "#f0f0f0",
//   },
//   logoutButton: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 12,
//     paddingHorizontal: 15,
//   },
//   logoutText: {
//     fontSize: 16,
//     color: "#ff6b6b",
//     fontWeight: "500",
//     marginLeft: 15,
//   },
//   versionText: {
//     fontSize: 12,
//     color: "#999",
//     textAlign: "center",
//     marginTop: 10,
//   },
//   headerTitleContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   headerTitleText: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#fff",
//   },
//   headerButton: {
//     marginLeft: 15,
//     padding: 5,
//   },
//   headerRightContainer: {
//     marginRight: 15,
//   },
// });

// export default AdminDrawerTab;

// import React from "react";
// import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
// import {
//   createDrawerNavigator,
//   DrawerContentScrollView,
// } from "@react-navigation/drawer";
// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import Icon from "react-native-vector-icons/FontAwesome";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import color from "../../utils/color";
// import AdminTrangChu from "../Admin/AdminTrangChu";
// import QuanLyNguoiDung from "../Admin/QuanLyNguoiDung";
// import QuanLyCongThuc from "../Admin/QuanLyCongThuc";
// import QuanLyDanhGia from "../Admin/QuanLyDanhGia";
// import CaiDat from "../Admin/CaiDat";
// import DuyetCongThuc from "../Admin/DuyetCongThuc";
// import ChiTietCongThuc from "../Dishes/ChiTietCongThuc";
// import { clearAuthToken } from "../../api/apiInstance";

// const Drawer = createDrawerNavigator();
// const Tab = createBottomTabNavigator();
// const Stack = createNativeStackNavigator();

// // Navigation configuration with synchronized icons
// const navigationConfig = [
//   {
//     label: "Trang chủ",
//     screen: "AdminTrangChu",
//     drawerIcon: { name: "home-outline", type: "ionicons" },
//     tabIcon: { name: "home-outline", type: "ionicons" }, // Changed to outline
//   },
//   {
//     label: "Người Dùng",
//     screen: "QuanLyNguoiDung",
//     drawerIcon: { name: "people-outline", type: "ionicons" },
//     tabIcon: { name: "people-outline", type: "ionicons" }, // Changed to outline
//   },
//   {
//     label: "Công thức",
//     screen: "QuanLyCongThuc",
//     drawerIcon: { name: "book-outline", type: "ionicons" },
//     tabIcon: { name: "book-outline", type: "ionicons" }, // Changed to outline
//   },
//   {
//     label: "Duyệt công thức",
//     screen: "DuyetCongThuc",
//     drawerIcon: { name: "checkmark-circle-outline", type: "ionicons" },
//     tabIcon: { name: "checkmark-circle-outline", type: "ionicons" }, // Changed to outline
//   },
//   {
//     label: "Đánh giá",
//     screen: "QuanLyDanhGia",
//     drawerIcon: { name: "star-outline", type: "ionicons" },
//     tabIcon: { name: "star-outline", type: "ionicons" }, // Changed to outline
//   },
//   {
//     label: "Cài đặt",
//     screen: "CaiDat",
//     drawerIcon: { name: "settings-outline", type: "ionicons" },
//     tabIcon: { name: "settings-outline", type: "ionicons" }, // Changed to outline
//   },
// ];

// // Custom Admin Drawer Content
// function CustomAdminDrawerContent(props) {
//   const { state, navigation } = props;
//   const bottomTabState = state.routes[state.index]?.state;
//   const currentScreen =
//     bottomTabState?.index !== undefined
//       ? bottomTabState.routes?.[bottomTabState.index]?.name
//       : "AdminTrangChu";

//   return (
//     <View style={styles.container}>
//       <DrawerContentScrollView {...props}>
//         {/* Admin Profile Section */}
//         <View style={styles.profileContainer}>
//           <Image
//             source={{ uri: "https://randomuser.me/api/portraits/lego/1.jpg" }}
//             style={styles.profileImage}
//           />
//           <View style={styles.profileTextContainer}>
//             <Text style={styles.profileName}>Admin</Text>
//             <Text style={styles.profileEmail}>admin@cookhub.com</Text>
//           </View>
//         </View>

//         {/* Menu Items */}
//         <View style={styles.menuContainer}>
//           {navigationConfig.map((item, index) => {
//             const isActive = currentScreen === item.screen;
//             return (
//               <TouchableOpacity
//                 key={index}
//                 style={[styles.menuItem, isActive && styles.activeMenuItem]}
//                 onPress={() =>
//                   navigation.navigate("AdminBottomTabs", {
//                     screen: item.screen,
//                   })
//                 }
//               >
//                 {item.drawerIcon.type === "ionicons" ? (
//                   <Ionicons
//                     name={item.drawerIcon.name}
//                     size={22}
//                     color={isActive ? color.mainColor : "#666"}
//                     style={styles.menuIcon}
//                   />
//                 ) : (
//                   <Icon
//                     name={item.drawerIcon.name}
//                     size={20}
//                     color={isActive ? color.mainColor : "#666"}
//                     style={styles.menuIcon}
//                   />
//                 )}
//                 <Text
//                   style={[styles.menuText, isActive && styles.activeMenuText]}
//                 >
//                   {item.label}
//                 </Text>
//                 {isActive && <View style={styles.activeIndicator} />}
//               </TouchableOpacity>
//             );
//           })}
//         </View>
//       </DrawerContentScrollView>

//       {/* Logout Section */}
//       <View style={styles.footer}>
//         <TouchableOpacity
//           style={styles.logoutButton}
//           onPress={async () => {
//             try {
//               await clearAuthToken();

//               navigation.reset({
//                 index: 0,
//                 routes: [
//                   {
//                     name: "AuthStack",
//                     state: {
//                       routes: [{ name: "DangNhap" }],
//                     },
//                   },
//                 ],
//               });
//             } catch (error) {
//               console.error("Lỗi khi đăng xuất:", error.message);
//             }
//           }}
//         >
//           <Icon name="sign-out" size={20} color="#ff6b6b" />
//           <Text style={styles.logoutText}>Đăng xuất</Text>
//         </TouchableOpacity>
//         {/* <Text style={styles.versionText}>Phiên bản 1.0.0</Text> */}
//       </View>
//     </View>
//   );
// }

// // Stack Navigator for Recipe Approval
// const DuyetCongThucStack = () => {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="DuyetCongThuc" component={DuyetCongThuc} />
//       <Stack.Screen name="ChiTietCongThuc" component={ChiTietCongThuc} />
//     </Stack.Navigator>
//   );
// };

// // Render icon based on type
// const renderIcon = ({ type, name, color, size }) => {
//   if (type === "ionicons") {
//     return <Ionicons name={name} size={size} color={color} />;
//   }
//   return <Icon name={name} size={size} color={color} />;
// };

// // Admin Bottom Tabs
// const AdminBottomTabs = ({ navigation }) => {
//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         tabBarIcon: ({ color, size }) => {
//           const tabConfig = navigationConfig.find(
//             (item) => item.screen === route.name
//           );
//           return renderIcon({
//             type: tabConfig?.tabIcon.type || "font-awesome",
//             name: tabConfig?.tabIcon.name || "circle",
//             color,
//             size,
//           });
//         },
//         headerShown: false,
//         headerTitle: (props) => (
//           <View style={styles.headerTitleContainer}>
//             <Text style={styles.headerTitleText}>{props.children}</Text>
//           </View>
//         ),
//         headerStyle: {
//           backgroundColor: color.mainColor,
//           elevation: 0,
//           shadowOpacity: 0,
//         },
//         headerTintColor: "#fff",
//         headerLeft: () => (
//           <TouchableOpacity
//             onPress={() => navigation.toggleDrawer()}
//             style={styles.headerButton}
//           >
//             <Ionicons name="menu" size={24} color="#fff" />
//           </TouchableOpacity>
//         ),
//         tabBarActiveTintColor: color.mainColor,
//         tabBarInactiveTintColor: "#666",
//         tabBarStyle: {
//           borderTopWidth: 0,
//           elevation: 5,
//           shadowOpacity: 0.1,
//           shadowRadius: 5,
//         },
//       })}
//     >
//       {navigationConfig.map((item) => (
//         <Tab.Screen
//           key={item.screen}
//           name={item.screen}
//           component={
//             item.screen === "DuyetCongThuc"
//               ? DuyetCongThucStack
//               : item.screen === "AdminTrangChu"
//               ? AdminTrangChu
//               : item.screen === "QuanLyNguoiDung"
//               ? QuanLyNguoiDung
//               : item.screen === "QuanLyCongThuc"
//               ? QuanLyCongThuc
//               : item.screen === "QuanLyDanhGia"
//               ? QuanLyDanhGia
//               : CaiDat
//           }
//           options={{ title: item.label }}
//         />
//       ))}
//     </Tab.Navigator>
//   );
// };

// // Admin Drawer Navigator
// const AdminDrawerTab = () => {
//   return (
//     <Drawer.Navigator
//       drawerContent={(props) => <CustomAdminDrawerContent {...props} />}
//       screenOptions={{
//         drawerType: "slide",
//         drawerStyle: {
//           width: 300,
//           backgroundColor: "#fff",
//         },
//         overlayColor: "rgba(0,0,0,0.1)",
//         sceneContainerStyle: {
//           backgroundColor: "#fff",
//         },
//       }}
//     >
//       <Drawer.Screen
//         name="AdminBottomTabs"
//         component={AdminBottomTabs}
//         options={{ headerShown: false }}
//       />
//     </Drawer.Navigator>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//   },
//   profileContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     padding: 20,
//     paddingTop: 40,
//     paddingBottom: 30,
//     borderBottomWidth: 1,
//     borderBottomColor: "#f0f0f0",
//     backgroundColor: color.mainColor,
//   },
//   profileImage: {
//     width: 70,
//     height: 70,
//     borderRadius: 35,
//     marginRight: 15,
//     borderWidth: 2,
//     borderColor: "#fff",
//   },
//   profileTextContainer: {
//     flex: 1,
//   },
//   profileName: {
//     fontSize: 18,
//     fontWeight: "600",
//     color: "#fff",
//     marginBottom: 5,
//   },
//   profileEmail: {
//     fontSize: 14,
//     color: "rgba(255,255,255,0.8)",
//   },
//   menuContainer: {
//     marginTop: 10,
//     paddingHorizontal: 10,
//   },
//   menuItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 12,
//     paddingHorizontal: 15,
//     borderRadius: 8,
//     marginBottom: 5,
//     position: "relative",
//   },
//   activeMenuItem: {
//     backgroundColor: "rgba(255, 165, 0, 0.1)",
//   },
//   menuIcon: {
//     marginRight: 15,
//     width: 24,
//     textAlign: "center",
//   },
//   menuText: {
//     fontSize: 16,
//     color: "#333",
//     fontWeight: "500",
//     flex: 1,
//   },
//   activeMenuText: {
//     color: color.mainColor,
//     fontWeight: "600",
//   },
//   activeIndicator: {
//     position: "absolute",
//     left: 0,
//     height: "70%",
//     width: 4,
//     backgroundColor: color.mainColor,
//     borderTopRightRadius: 2,
//     borderBottomRightRadius: 2,
//   },
//   footer: {
//     padding: 20,
//     borderTopWidth: 1,
//     borderTopColor: "#f0f0f0",
//   },
//   logoutButton: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 12,
//     paddingHorizontal: 15,
//   },
//   logoutText: {
//     fontSize: 16,
//     color: "#ff6b6b",
//     fontWeight: "500",
//     marginLeft: 15,
//   },
//   versionText: {
//     fontSize: 12,
//     color: "#999",
//     textAlign: "center",
//     marginTop: 10,
//   },
//   headerTitleContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   headerTitleText: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#fff",
//   },
//   headerButton: {
//     marginLeft: 15,
//     padding: 5,
//   },
//   headerRightContainer: {
//     marginRight: 15,
//   },
// });

// export default AdminDrawerTab;
import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
} from "@react-navigation/drawer";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Icon from "react-native-vector-icons/FontAwesome";
import Ionicons from "react-native-vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "../context/ThemeContext";
import AdminTrangChu from "../Admin/AdminTrangChu";
import QuanLyNguoiDung from "../Admin/QuanLyNguoiDung";
import QuanLyCongThuc from "../Admin/QuanLyCongThuc";
import QuanLyDanhGia from "../Admin/QuanLyDanhGia";
import CaiDat from "../Admin/CaiDat";
import DuyetCongThuc from "../Admin/DuyetCongThuc";
import ChiTietCongThuc from "../Dishes/ChiTietCongThuc";
import { clearAuthToken } from "../../api/apiInstance";

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Navigation configuration with synchronized icons
const navigationConfig = [
  {
    label: "Trang chủ",
    screen: "AdminTrangChu",
    drawerIcon: { name: "home-outline", type: "ionicons" },
    tabIcon: { name: "home-outline", type: "ionicons" },
  },
  {
    label: "Người Dùng",
    screen: "QuanLyNguoiDung",
    drawerIcon: { name: "people-outline", type: "ionicons" },
    tabIcon: { name: "people-outline", type: "ionicons" },
  },
  {
    label: "Công thức",
    screen: "QuanLyCongThuc",
    drawerIcon: { name: "book-outline", type: "ionicons" },
    tabIcon: { name: "book-outline", type: "ionicons" },
  },
  {
    label: "Duyệt công thức",
    screen: "DuyetCongThuc",
    drawerIcon: { name: "checkmark-circle-outline", type: "ionicons" },
    tabIcon: { name: "checkmark-circle-outline", type: "ionicons" },
  },
  {
    label: "Đánh giá",
    screen: "QuanLyDanhGia",
    drawerIcon: { name: "star-outline", type: "ionicons" },
    tabIcon: { name: "star-outline", type: "ionicons" },
  },
  {
    label: "Cài đặt",
    screen: "CaiDat",
    drawerIcon: { name: "settings-outline", type: "ionicons" },
    tabIcon: { name: "settings-outline", type: "ionicons" },
  },
];

// Custom Admin Drawer Content
function CustomAdminDrawerContent(props) {
  const { theme } = useTheme();
  const { state, navigation } = props;
  const bottomTabState = state.routes[state.index]?.state;
  const currentScreen =
    bottomTabState?.index !== undefined
      ? bottomTabState.routes?.[bottomTabState.index]?.name
      : "AdminTrangChu";

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <DrawerContentScrollView {...props}>
        {/* Admin Profile Section */}
        <LinearGradient
          colors={[theme.primary, theme.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.profileContainer}
        >
          <Image
            source={{ uri: "https://randomuser.me/api/portraits/lego/1.jpg" }}
            style={[styles.profileImage, { borderColor: theme.white }]}
          />
          <View style={styles.profileTextContainer}>
            <Text style={[styles.profileName, { color: theme.white }]}>
              Admin
            </Text>
            <Text style={[styles.profileEmail, { color: theme.white }]}>
              admin@cookhub.com
            </Text>
          </View>
        </LinearGradient>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {navigationConfig.map((item, index) => {
            const isActive = currentScreen === item.screen;
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.menuItem,
                  isActive && { backgroundColor: theme.activeBackground },
                ]}
                onPress={() =>
                  navigation.navigate("AdminBottomTabs", {
                    screen: item.screen,
                  })
                }
              >
                {item.drawerIcon.type === "ionicons" ? (
                  <Ionicons
                    name={item.drawerIcon.name}
                    size={22}
                    color={isActive ? theme.primary : theme.text}
                    style={styles.menuIcon}
                  />
                ) : (
                  <Icon
                    name={item.drawerIcon.name}
                    size={20}
                    color={isActive ? theme.primary : theme.input}
                    style={styles.menuIcon}
                  />
                )}
                <Text
                  style={[
                    styles.menuText,
                    { color: isActive ? theme.primary : theme.text },
                    isActive && styles.activeMenuText,
                  ]}
                >
                  {item.label}
                </Text>
                {isActive && (
                  <View
                    style={[
                      styles.activeIndicator,
                      { backgroundColor: theme.primary },
                    ]}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </DrawerContentScrollView>

      {/* Logout Section */}
      <View style={[styles.footer, { borderTopColor: theme.line }]}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={async () => {
            try {
              await clearAuthToken();
              navigation.reset({
                index: 0,
                routes: [
                  {
                    name: "AuthStack",
                    state: {
                      routes: [{ name: "DangNhap" }],
                    },
                  },
                ],
              });
            } catch (error) {
              console.error("Lỗi khi đăng xuất:", error.message);
            }
          }}
        >
          <Icon name="sign-out" size={20} color={theme.error} />
          <Text style={[styles.logoutText, { color: theme.error }]}>
            Đăng xuất
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Stack Navigator for Recipe Approval
const DuyetCongThucStack = () => {
  const { theme } = useTheme();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.primary },
        headerTintColor: theme.white,
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <Stack.Screen
        name="DuyetCongThuc"
        component={DuyetCongThuc}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="ChiTietCongThuc" component={ChiTietCongThuc} />
    </Stack.Navigator>
  );
};

// Render icon based on type
const renderIcon = ({ type, name, color, size }) => {
  if (type === "ionicons") {
    return <Ionicons name={name} size={size} color={color} />;
  }
  return <Icon name={name} size={size} color={color} />;
};

// Admin Bottom Tabs
const AdminBottomTabs = ({ navigation }) => {
  const { theme } = useTheme();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          const tabConfig = navigationConfig.find(
            (item) => item.screen === route.name
          );
          return renderIcon({
            type: tabConfig?.tabIcon.type || "font-awesome",
            name: tabConfig?.tabIcon.name || "circle",
            color,
            size,
          });
        },
        headerShown: false,
        headerTitle: (props) => (
          <View style={styles.headerTitleContainer}>
            <Text style={[styles.headerTitleText, { color: theme.white }]}>
              {props.children}
            </Text>
          </View>
        ),
        headerStyle: {
          backgroundColor: theme.primary,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: theme.white,
        headerLeft: () => (
          <TouchableOpacity
            onPress={() => navigation.toggleDrawer()}
            style={styles.headerButton}
          >
            <Ionicons name="menu" size={24} color={theme.white} />
          </TouchableOpacity>
        ),
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.text,
        tabBarStyle: {
          backgroundColor: theme.cardBackground,
          borderTopWidth: 0,
          elevation: 5,
          shadowOpacity: 0.1,
          shadowRadius: 5,
        },
      })}
    >
      {navigationConfig.map((item) => (
        <Tab.Screen
          key={item.screen}
          name={item.screen}
          component={
            item.screen === "DuyetCongThuc"
              ? DuyetCongThucStack
              : item.screen === "AdminTrangChu"
              ? AdminTrangChu
              : item.screen === "QuanLyNguoiDung"
              ? QuanLyNguoiDung
              : item.screen === "QuanLyCongThuc"
              ? QuanLyCongThuc
              : item.screen === "QuanLyDanhGia"
              ? QuanLyDanhGia
              : CaiDat
          }
          options={{ title: item.label }}
        />
      ))}
    </Tab.Navigator>
  );
};

// Admin Drawer Navigator
const AdminDrawerTab = () => {
  const { theme } = useTheme();
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomAdminDrawerContent {...props} />}
      screenOptions={{
        drawerType: "slide",
        drawerStyle: {
          width: 300,
          backgroundColor: theme.background,
        },
        overlayColor: "rgba(0,0,0,0.1)",
        sceneContainerStyle: {
          backgroundColor: theme.background,
        },
      }}
    >
      <Drawer.Screen
        name="AdminBottomTabs"
        component={AdminBottomTabs}
        options={{ headerShown: false }}
      />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    paddingTop: 40,
    paddingBottom: 30,
    borderBottomWidth: 1,
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 15,
    borderWidth: 2,
  },
  profileTextContainer: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 5,
  },
  profileEmail: {
    fontSize: 14,
    opacity: 0.8,
  },
  menuContainer: {
    marginTop: 10,
    paddingHorizontal: 10,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 5,
    position: "relative",
  },
  menuIcon: {
    marginRight: 15,
    width: 24,
    textAlign: "center",
  },
  menuText: {
    fontSize: 16,
    fontWeight: "500",
    flex: 1,
  },
  activeMenuText: {
    fontWeight: "600",
  },
  activeIndicator: {
    position: "absolute",
    left: 0,
    height: "70%",
    width: 4,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "500",
    marginLeft: 15,
  },
  versionText: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 10,
  },
  headerTitleContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitleText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  headerButton: {
    marginLeft: 15,
    padding: 5,
  },
});

export default AdminDrawerTab;
