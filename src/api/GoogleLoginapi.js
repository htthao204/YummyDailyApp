// import { GoogleSignin } from "@react-native-google-signin/google-signin";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import apiInstance from "./apiInstance";

// // Cấu hình Google Sign-In
// GoogleSignin.configure({
//   webClientId:
//     "1058050958802-cu3d469u49i7glgansj07omfdc7t3dne.apps.googleusercontent.com",
// }); // Thêm dấu } để đóng configure

// export const loginWithGoogle = async () => {
//   try {
//     // Đăng nhập với Google và lấy ID Token
//     const userInfo = await GoogleSignin.signIn();
//     const idToken = userInfo.idToken;

//     if (!idToken) throw new Error("Không nhận được ID Token từ Google!");

//     // Gửi ID Token đến server để xác thực và nhận JWT
//     const response = await apiInstance.post("/auth/google/login", { idToken });

//     const token = response?.data?.result?.token;
//     if (!token) throw new Error("Không nhận được token từ server!");

//     // Lưu token  token vào AsyncStorage (có thể mã hóa nếu cần thiết)
//     await AsyncStorage.setItem("authToken", token);
//     console.log("✅ Token đã được lưu:", token);

//     // Gọi API lấy thông tin người dùng
//     const userRoleResponse = await apiInstance.get("/users/myinfor");
//     const currentUser = userRoleResponse?.data?.result;

//     if (!currentUser) throw new Error("Không thể lấy thông tin người dùng!");

//     // Lưu thông tin người dùng vào AsyncStorage
//     await AsyncStorage.setItem("userInfo", JSON.stringify(currentUser));
//     console.log("✅ Người dùng đã được lưu:", currentUser);

//     // Trả về token và thông tin người dùng
//     return { token, currentUser };
//   } catch (error) {
//     console.error("❌ Lỗi khi đăng nhập với Google:", error.message);
//     throw new Error(error.message || "Lỗi kết nối đến server");
//   }
// };
