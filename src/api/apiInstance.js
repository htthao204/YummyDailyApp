import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

export const API_URL = "http://192.168.3.103:8080/api";
// export const API_URL = "http://192.168.2.104:8080/api";

const apiInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

let cachedToken = null; // Lưu token vào bộ nhớ để tối ưu

// Lấy token từ AsyncStorage hoặc bộ nhớ cache
const getAuthToken = async () => {
  if (cachedToken) {
    console.log("📦 Token lấy từ cache:", cachedToken);
    return cachedToken;
  }
  try {
    const token = await AsyncStorage.getItem("authToken");
    cachedToken = token || null;
    console.log("📦 Token lấy từ AsyncStorage:", cachedToken);
    return cachedToken;
  } catch (error) {
    console.error("❌ Lỗi khi lấy token từ AsyncStorage:", error);
    return null;
  }
};

// Hàm cập nhật token (khi đăng nhập thành công)
export const setAuthToken = async (token) => {
  try {
    cachedToken = token;
    await AsyncStorage.setItem("authToken", token);
    console.log("✅ Token đã được lưu vào AsyncStorage:", token);
  } catch (error) {
    console.error("❌ Lỗi khi lưu token vào AsyncStorage:", error);
  }
};

// Hàm xoá token (khi đăng xuất)
export const clearAuthToken = async () => {
  try {
    cachedToken = null;
    await AsyncStorage.multiRemove(["authToken", "userInfo"]); // Xoá cả token và user
    console.log("🧹 Token và user đã được xóa khỏi AsyncStorage");
  } catch (error) {
    console.error("❌ Lỗi khi xóa dữ liệu đăng nhập:", error);
  }
};

// Interceptor để thêm token vào request
apiInstance.interceptors.request.use(
  async (config) => {
    const token = await getAuthToken();
    console.log("🚀 Token gửi đi:", token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor xử lý lỗi 401 (token hết hạn)
apiInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      console.warn("⚠ Token hết hạn, yêu cầu đăng nhập lại!");
      await clearAuthToken();
    }
    return Promise.reject(error);
  }
);

export default apiInstance;
