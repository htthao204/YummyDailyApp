import apiInstance from "./apiInstance";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const login = async (username, password) => {
  try {
    const response = await apiInstance.post("/auth/token", {
      username,
      password,
    });

    const token = response.data?.result?.token;
    if (!token) throw new Error("Không nhận được token từ server!");

    // ✅ Lưu token vào AsyncStorage
    await AsyncStorage.setItem("authToken", token);
    console.log("✅ Token đã được lưu:", token);

    // ✅ Gọi API lấy thông tin vai trò của người dùng
    const userRoleResponse = await apiInstance.get("/users/myinfor");
    const currentUserResponse = await apiInstance.get("/users/myinfor");
    const currentUser = currentUserResponse.data?.result;
    const roles = userRoleResponse.data?.result?.roles || [];

    // ✅ Lưu vai trò vào AsyncStorage
    await AsyncStorage.setItem("userRoles", JSON.stringify(roles));
    console.log("✅ Vai trò đã được lưu:", roles);
    await AsyncStorage.setItem("currentUser", JSON.stringify(currentUser));
    return { token, roles };
  } catch (error) {
    console.error(
      "❌ Lỗi khi đăng nhập:",
      error.response?.data || error.message
    );
    throw new Error(error.response?.data?.message || "Lỗi kết nối đến server");
  }
};
// export const login = async (username, password) => {
//   try {
//     // Gọi API để lấy token từ server
//     const response = await apiInstance.post("/auth/token", {
//       username,
//       password,
//     });

//     const token = response.data?.result?.token;
//     if (!token) throw new Error("Không nhận được token từ server!");

//     // Lưu token vào AsyncStorage
//     await AsyncStorage.setItem("authToken", token);
//     console.log("✅ Token đã được lưu:", token);

//     // Gọi API lấy thông tin người dùng
//     const userRoleResponse = await apiInstance.get("/users/myinfor");
//     const currentUser = userRoleResponse.data?.result;

//     // Lưu thông tin người dùng vào AsyncStorage
//     await AsyncStorage.setItem("userInfo", JSON.stringify(currentUser));
//     console.log("✅ Người dùng đã được lưu:", currentUser);

//     return { token, currentUser }; // Trả về token và thông tin người dùng
//   } catch (error) {
//     console.error(
//       "❌ Lỗi khi đăng nhập:",
//       error.response?.data || error.message
//     );
//     throw new Error(error.response?.data?.message || "Lỗi kết nối đến server");
//   }
// };

// ✅ Hàm kiểm tra trạng thái đăng nhập
export const checkLoginStatus = async () => {
  try {
    const token = await AsyncStorage.getItem("authToken");
    if (!token) return null;

    // ✅ Gọi API để xác thực token
    const userInfo = await apiInstance.get("/users/myinfor");
    const roles = userInfo.data?.result?.roles || [];

    return { token, roles };
  } catch (error) {
    console.warn("⚠ Token không hợp lệ hoặc hết hạn. Vui lòng đăng nhập lại.");
    await AsyncStorage.removeItem("authToken");
    return null;
  }
};

// ✅ Hàm đăng xuất
