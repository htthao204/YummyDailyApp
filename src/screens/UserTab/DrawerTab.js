// import React, { useEffect, useState } from "react";
// import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
// import {
//   createDrawerNavigator,
//   DrawerContentScrollView,
// } from "@react-navigation/drawer";
// import Icon from "react-native-vector-icons/FontAwesome";
// import color from "../../utils/color";
// import BottomTab from "./BottomTab";
// import { clearAuthToken } from "../../api/apiInstance";
// import { fetchMyInfo } from "../../api/userApi";
// import Ionicons from "react-native-vector-icons/Ionicons";
// const Drawer = createDrawerNavigator();

// // Cấu hình tab giống với BottomTab
// const TAB_CONFIG = [
//   {
//     label: "Trang chủ",
//     screen: "TrangChu",
//     icon: "home-outline",
//   },
//   {
//     label: "Khám phá",
//     screen: "DanhMuc",
//     icon: "compass-outline",
//   },
//   {
//     label: "Công thức",
//     screen: "YeuThich",
//     icon: "book-outline",
//   },
//   {
//     label: "Tìm kiếm",
//     screen: "TimKiem",
//     icon: "search-outline",
//   },
//   {
//     label: "Tài khoản",
//     screen: "TaiKhoan",
//     icon: "person-outline",
//   },
// ];

// function CustomDrawerContent(props) {
//   const { state, navigation } = props;
//   const bottomTabState = state.routes[state.index]?.state;
//   const [userInfo, setUserInfo] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const loadUserData = async () => {
//       try {
//         const response = await fetchMyInfo();
//         setUserInfo(response);
//       } catch (err) {
//         console.error("Failed to fetch user info:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadUserData();
//   }, []);

//   const currentScreen =
//     bottomTabState?.routes?.[bottomTabState.index]?.name || "TrangChu";

//   return (
//     <View style={styles.container}>
//       <DrawerContentScrollView {...props}>
//         {/* User Profile Section */}
//         <View style={styles.profileContainer}>
//           <TouchableOpacity
//             onPress={() => navigation.navigate("Main", { screen: "TaiKhoan" })}
//           >
//             <Image
//               source={{
//                 uri:
//                   userInfo?.avatar ||
//                   "https://www.ismartkids.vn/uploads/images/cute-la-gi-cach-de-tro-thanh-mot-co-gai-cute-2.jpeg",
//               }}
//               style={styles.profileImage}
//             />
//           </TouchableOpacity>
//           <View style={styles.profileTextContainer}>
//             <Text style={styles.profileName}>
//               {userInfo?.fullName || "Người dùng"}
//             </Text>
//             <Text style={styles.profileEmail}>
//               {userInfo?.username || "username@example.com"}
//             </Text>
//           </View>
//         </View>

//         {/* Menu Items */}
//         <View style={styles.menuContainer}>
//           {TAB_CONFIG.map((item, index) => {
//             const isActive = currentScreen === item.screen;
//             return (
//               <TouchableOpacity
//                 key={index}
//                 style={[styles.menuItem, isActive && styles.activeMenuItem]}
//                 onPress={() =>
//                   navigation.navigate("Main", { screen: item.screen })
//                 }
//               >
//                 <Ionicons
//                   name={item.icon}
//                   size={22}
//                   color={isActive ? color.mainColor : "#666"}
//                   style={styles.menuIcon}
//                 />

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

// const DrawerTab = () => {
//   return (
//     <Drawer.Navigator
//       drawerContent={(props) => <CustomDrawerContent {...props} />}
//       screenOptions={{
//         headerShown: false,
//         drawerType: "slide",
//         drawerStyle: {
//           width: 300,
//           backgroundColor: "#fff",
//         },
//         overlayColor: "rgba(0,0,0,0.1)",
//       }}
//     >
//       <Drawer.Screen name="Main" component={BottomTab} />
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
//     paddingBottom: 20,
//     borderBottomWidth: 1,
//     borderBottomColor: "#f0f0f0",
//   },
//   profileImage: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     marginRight: 15,
//     borderWidth: 2,
//     borderColor: color.mainColor,
//   },
//   profileTextContainer: {
//     flex: 1,
//   },
//   profileName: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#333",
//     marginBottom: 5,
//   },
//   profileEmail: {
//     fontSize: 14,
//     color: "#666",
//   },
//   menuContainer: {
//     marginTop: 10,
//   },
//   menuItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 15,
//     paddingHorizontal: 20,
//     position: "relative",
//   },
//   activeMenuItem: {
//     backgroundColor: "rgba(255, 107, 107, 0.1)",
//   },
//   menuIcon: {
//     marginRight: 15,
//     width: 24,
//   },
//   menuText: {
//     fontSize: 16,
//     color: "#333",
//     fontWeight: "500",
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
//     marginBottom: 10,
//   },
//   logoutButton: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 10,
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
// });

// export default DrawerTab;
import React, { useEffect, useState, useMemo } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
} from "@react-navigation/drawer";
import Icon from "react-native-vector-icons/FontAwesome";
import Ionicons from "react-native-vector-icons/Ionicons";
import BottomTab from "./BottomTab";
import { clearAuthToken } from "../../api/apiInstance";
import { fetchMyInfo } from "../../api/userApi";
import { useTheme } from "../context/ThemeContext";

const Drawer = createDrawerNavigator();

// Cấu hình tab giống với BottomTab
const TAB_CONFIG = [
  {
    label: "Trang chủ",
    screen: "TrangChu",
    icon: "home-outline",
  },
  {
    label: "Khám phá",
    screen: "DanhMuc",
    icon: "compass-outline",
  },
  {
    label: "Công thức",
    screen: "YeuThich",
    icon: "book-outline",
  },
  {
    label: "Tìm kiếm",
    screen: "TimKiem",
    icon: "search-outline",
  },
  {
    label: "Tài khoản",
    screen: "TaiKhoan",
    icon: "person-outline",
  },
];

function CustomDrawerContent(props) {
  const { state, navigation } = props;
  const { theme } = useTheme(); // Sử dụng theme
  const bottomTabState = state.routes[state.index]?.state;
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const response = await fetchMyInfo();
        setUserInfo(response);
      } catch (err) {
        console.error("Failed to fetch user info:", err);
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, []);

  const currentScreen =
    bottomTabState?.routes?.[bottomTabState.index]?.name || "TrangChu";

  // Di chuyển StyleSheet.create vào đây và dùng useMemo
  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flex: 1,
          backgroundColor: theme.lightbg,
        },
        profileContainer: {
          flexDirection: "row",
          alignItems: "center",
          padding: 20,
          paddingTop: 40,
          paddingBottom: 20,
          borderBottomWidth: 1,
          borderBottomColor: theme.line || theme.text,
        },
        profileImage: {
          width: 60,
          height: 60,
          borderRadius: 30,
          marginRight: 15,
          borderWidth: 2,
          borderColor: theme.primary,
        },
        profileTextContainer: {
          flex: 1,
        },
        profileName: {
          fontSize: 16,
          fontWeight: "600",
          color: theme.text,
          marginBottom: 5,
        },
        profileEmail: {
          fontSize: 14,
          color: theme.text,
        },
        menuContainer: {
          marginTop: 10,
        },
        menuItem: {
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: 15,
          paddingHorizontal: 20,
          position: "relative",
        },
        activeMenuItem: {
          backgroundColor: theme.secondary + "20",
        },
        menuIcon: {
          marginRight: 15,
          width: 24,
        },
        menuText: {
          fontSize: 16,
          color: theme.text,
          fontWeight: "500",
        },
        activeMenuText: {
          color: theme.primary,
          fontWeight: "600",
        },
        activeIndicator: {
          position: "absolute",
          left: 0,
          height: "70%",
          width: 4,
          backgroundColor: theme.primary,
          borderTopRightRadius: 2,
          borderBottomRightRadius: 2,
        },
        footer: {
          padding: 20,
          borderTopWidth: 1,
          borderTopColor: theme.line || theme.text,
          marginBottom: 10,
        },
        logoutButton: {
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: 10,
        },
        logoutText: {
          fontSize: 16,
          color: theme.primary,
          fontWeight: "500",
          marginLeft: 15,
        },
        versionText: {
          fontSize: 12,
          color: theme.text,
          textAlign: "center",
          marginTop: 10,
        },
      }),
    [theme]
  );

  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props}>
        {/* User Profile Section */}
        <View style={styles.profileContainer}>
          <TouchableOpacity
            onPress={() => navigation.navigate("Main", { screen: "TaiKhoan" })}
          >
            <Image
              source={{
                uri:
                  userInfo?.avatar ||
                  "https://www.ismartkids.vn/uploads/images/cute-la-gi-cach-de-tro-thanh-mot-co-gai-cute-2.jpeg",
              }}
              style={styles.profileImage}
            />
          </TouchableOpacity>
          <View style={styles.profileTextContainer}>
            <Text style={styles.profileName}>
              {userInfo?.fullName || "Người dùng"}
            </Text>
            <Text style={styles.profileEmail}>
              {userInfo?.username || "username@example.com"}
            </Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {TAB_CONFIG.map((item, index) => {
            const isActive = currentScreen === item.screen;
            return (
              <TouchableOpacity
                key={index}
                style={[styles.menuItem, isActive && styles.activeMenuItem]}
                onPress={() =>
                  navigation.navigate("Main", { screen: item.screen })
                }
              >
                <Ionicons
                  name={item.icon}
                  size={22}
                  color={isActive ? theme.primary : theme.text}
                  style={styles.menuIcon}
                />
                <Text
                  style={[styles.menuText, isActive && styles.activeMenuText]}
                >
                  {item.label}
                </Text>
                {isActive && <View style={styles.activeIndicator} />}
              </TouchableOpacity>
            );
          })}
        </View>
      </DrawerContentScrollView>

      {/* Logout Section */}
      <View style={styles.footer}>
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
          <Icon name="sign-out" size={20} color={theme.primary} />
          <Text style={styles.logoutText}>Đăng xuất</Text>
        </TouchableOpacity>
        {/* <Text style={styles.versionText}>Phiên bản 1.0.0</Text> */}
      </View>
    </View>
  );
}

const DrawerTab = () => {
  const { theme } = useTheme(); // Sử dụng theme

  // Di chuyển drawerStyle vào screenOptions và sử dụng theme
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: "slide",
        drawerStyle: {
          width: 300,
          backgroundColor: theme.lightbg,
        },
        overlayColor: theme.modalOverlay + "80",
      }}
    >
      <Drawer.Screen name="Main" component={BottomTab} />
    </Drawer.Navigator>
  );
};

export default DrawerTab;
