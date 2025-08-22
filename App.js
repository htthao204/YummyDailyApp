import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActivityIndicator, View } from "react-native";

import { AuthProvider } from "./src/utils/AuthContext";
import DrawerTab from "./src/screens/UserTab/DrawerTab";
import AdminDrawerTabs from "./src/screens/AdminTab/AdminDrawerTabs";
import { fetchGetUserRole } from "./src/api/userApi";
import ThemCongThuc from "./src/screens/Dishes/ThemCongThuc";
import AuthStack from "./src/screens/UserTab/AuthStack";
import ThongBao from "./src/screens/User/ThongBao";

import { UserProvider } from "./src/screens/context/UserContext";

import { ThemeProvider } from "./src/screens/context/ThemeContext";

const Stack = createNativeStackNavigator();

export default function App() {
  const [initialRoute, setInitialRoute] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        const token = await AsyncStorage.getItem("authToken");
        console.log("📦 Token lấy từ AsyncStorage:", token);

        if (token) {
          const data = await fetchGetUserRole();
          console.log("👤 Dữ liệu người dùng từ API:", data);

          const roles = data.result?.roles || [];

          if (roles.includes("ADMIN")) {
            setInitialRoute("AdminDrawerTab");
          } else {
            setInitialRoute("UserDrawerTab");
          }
        } else {
          console.log("⚠️ Không tìm thấy token trong AsyncStorage.");
          setInitialRoute("AuthStack");
        }
      } catch (error) {
        console.warn("❌ Token không hợp lệ hoặc lỗi khi lấy role:", error);
        await AsyncStorage.removeItem("authToken");
        setInitialRoute("AuthStack");
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#6200ee" />
      </View>
    );
  }

  return (
    <ThemeProvider>
      <AuthProvider>
        <UserProvider>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
              <NavigationContainer>
                <Stack.Navigator
                  initialRouteName={initialRoute}
                  screenOptions={{ headerShown: false }}
                >
                  <Stack.Screen name="AuthStack" component={AuthStack} />
                  <Stack.Screen
                    name="AdminDrawerTab"
                    component={AdminDrawerTabs}
                  />
                  <Stack.Screen name="UserDrawerTab" component={DrawerTab} />
                  <Stack.Screen name="ThemCongThuc" component={ThemCongThuc} />
                  <Stack.Screen name="ThongBao" component={ThongBao} />
                </Stack.Navigator>
              </NavigationContainer>
            </SafeAreaProvider>
          </GestureHandlerRootView>
        </UserProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
