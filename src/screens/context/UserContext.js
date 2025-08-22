import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchMyInfo } from "../../api/userApi";
import apiInstance from "../../api/apiInstance";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Dữ liệu user, mặc định là null
  const [loading, setLoading] = useState(true); // Trạng thái loading khi đang tải user
  const [error, setError] = useState(null); // Thông báo lỗi nếu có

  // Hàm lấy thông tin người dùng từ AsyncStorage và API
  const loadUser = async () => {
    try {
      const token = await AsyncStorage.getItem("authToken"); // Kiểm tra token
      if (token) {
        const userInfo = await fetchMyInfo(); // Gọi API lấy thông tin người dùng
        if (userInfo) {
          setUser(userInfo); // Nếu có thông tin người dùng, set vào state
          await AsyncStorage.setItem("userInfo", JSON.stringify(userInfo)); // Lưu thông tin người dùng vào AsyncStorage
        } else {
          setError("Không có thông tin người dùng.");
        }
      } else {
        setError("Không có token người dùng.");
      }
    } catch (err) {
      console.error("❌ Lỗi khi tải thông tin người dùng:", err);
      setError("Không thể tải thông tin người dùng.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser(); // Gọi loadUser khi component mount
  }, []);

  const logout = async () => {
    try {
      await AsyncStorage.removeItem("userInfo"); // Xóa thông tin user khỏi AsyncStorage
      await AsyncStorage.removeItem("authToken"); // Xóa token khỏi AsyncStorage

      setUser(null); // Đặt user về null khi logout
    } catch (error) {
      console.error("❌ Lỗi khi logout:", error);
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        loading,
        error,
        logout,
        reloadUser: loadUser, // Hàm tải lại thông tin người dùng
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext); // Hook để sử dụng context
