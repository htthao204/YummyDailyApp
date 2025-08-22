import React, { createContext, useState, useEffect, useContext } from "react";
import { AsyncStorage } from "@react-native-async-storage/async-storage";

// Tạo context
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);

  useEffect(() => {
    const getToken = async () => {
      const savedToken = await AsyncStorage.getItem("authToken");
      setToken(savedToken);
    };

    getToken();
  }, []);

  // Hàm kiểm tra đăng nhập
  const checkLogin = async () => {
    const savedToken = await AsyncStorage.getItem("authToken");
    return savedToken ? true : false;
  };

  // Cập nhật token
  const updateToken = async (newToken) => {
    setToken(newToken);
    await AsyncStorage.setItem("authToken", newToken);
  };

  return (
    <AuthContext.Provider value={{ token, updateToken, checkLogin }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook để sử dụng context
export const useAuth = () => {
  return useContext(AuthContext);
};
