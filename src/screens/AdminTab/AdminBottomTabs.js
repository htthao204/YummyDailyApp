import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import { StyleSheet, View } from "react-native";
import AdminTrangChu from "../Admin/AdminTrangChu";
import QuanLyNguoiDung from "../Admin/QuanLyNguoiDung";
import QuanLyCongThuc from "../Admin/QuanLyCongThuc";
import QuanLyDanhGia from "../Admin/QuanLyDanhGia";
import CaiDat from "../Admin/CaiDat";
import DuyetCongThuc from "../Admin/DuyetCongThuc";

const Tab = createBottomTabNavigator();

const AdminBottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          switch (route.name) {
            case "AdminTrangChu":
              iconName = "home-outline";
              break;
            case "QuanLyNguoiDung":
              iconName = "people-outline";
              break;
            case "QuanLyCongThuc":
              iconName = "book-outline";
              break;
            case "DuyetCongThuc":
              iconName = "checkmark-circle-outline";
              break;
            case "QuanLyDanhGia":
              iconName = "star-outline";
              break;
            case "CaiDat":
              iconName = "settings-outline";
              break;
            default:
              iconName = "ellipse-outline";
          }
          return (
            <View
              style={
                focused ? styles.iconContainerActive : styles.iconContainer
              }
            >
              <Ionicons
                name={iconName}
                size={size}
                color={color}
                style={focused ? styles.iconActive : styles.icon}
              />
            </View>
          );
        },
        headerShown: false,
        tabBarActiveTintColor: "#FF6B6B",
        tabBarInactiveTintColor: "#888888",
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.label,
        tabBarItemStyle: styles.tabItem,
      })}
    >
      <Tab.Screen
        name="AdminTrangChu"
        component={AdminTrangChu}
        options={{ tabBarLabel: "Trang chủ" }}
      />
      <Tab.Screen
        name="DuyetCongThuc"
        component={DuyetCongThuc}
        options={{ tabBarLabel: "Duyệt công thức" }}
      />
      <Tab.Screen
        name="QuanLyNguoiDung"
        component={QuanLyNguoiDung}
        options={{ tabBarLabel: "Người dùng" }}
      />
      <Tab.Screen
        name="QuanLyCongThuc"
        component={QuanLyCongThuc}
        options={{ tabBarLabel: "Công thức" }}
      />
      <Tab.Screen
        name="QuanLyDanhGia"
        component={QuanLyDanhGia}
        options={{ tabBarLabel: "Đánh giá" }}
      />
      <Tab.Screen
        name="CaiDat"
        component={CaiDat}
        options={{ tabBarLabel: "Cài đặt" }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    paddingBottom: 10,
    paddingTop: 10,
    backgroundColor: "#fff",
    borderTopWidth: 0,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 5,
  },
  tabItem: {
    paddingVertical: 5,
  },
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
    padding: 5,
  },
  iconContainerActive: {
    justifyContent: "center",
    alignItems: "center",
    padding: 5,
    backgroundColor: "rgba(255, 107, 107, 0.1)",
    borderRadius: 20,
  },
  icon: {
    opacity: 0.8,
  },
  iconActive: {
    transform: [{ scale: 1.1 }],
  },
});

export default AdminBottomTabs;
