import apiInstance from "./apiInstance";
import AsyncStorage from "@react-native-async-storage/async-storage";
// ✅ Hàm lấy vai trò của người dùng
export const fetchGetUserRole = async () => {
  try {
    const response = await apiInstance.get("/users/myinfor");
    console.log("📥 Phản hồi từ server khi lấy role:", response.data);

    const roles = response.data?.result?.roles;
    if (!Array.isArray(roles)) {
      throw new Error("Cấu trúc dữ liệu roles không hợp lệ");
    }
    return roles;
  } catch (error) {
    console.error(
      "❌ Lỗi khi lấy role:",
      error.response?.data || error.message
    );
    throw new Error(error.response?.data?.message || "Lỗi kết nối đến server");
  }
};
// export const fetchMyInfo = async () => {
//   try {
//     console.log("🔄 Đang gửi yêu cầu lấy thông tin người dùng...");
//     const response = await apiInstance.get("/users/myinfor");

//     console.log("📥 Phản hồi từ server:", {
//       status: response.status,
//       data: response.data?.result,
//     });

//     const user = response.data?.result;
//     if (!user) {
//       throw new Error("Không nhận được thông tin người dùng");
//     }

//     console.log("✅ Lấy thông tin người dùng thành công");

//     if (user) {
//       await AsyncStorage.setItem("currentUser", JSON.stringify(user)); // Lưu vào AsyncStorage
//       console.log("📦 Lưu thông tin người dùng vào AsyncStorage thành công");
//       return user;
//     }
//   } catch (error) {
//     console.error("❌ Lỗi khi lấy thông tin người dùng:", {
//       errorMessage: error.message,
//       responseError: error.response?.data,
//       stack: error.stack,
//     });

//     throw new Error(
//       error.response?.data?.message ||
//         "Không thể lấy thông tin người dùng. Vui lòng thử lại sau."
//     );
//   }
// };
export const fetchMyInfo = async () => {
  try {
    console.log("🔄 Đang gửi yêu cầu lấy thông tin người dùng...");
    const response = await apiInstance.get("/users/myinfor");
    const user = response.data?.result;
    //console.log("TT ng dung:", user);
    return user;
  } catch (error) {
    console.error("❌ Lỗi khi lấy thông tin người dùng:", {});

    throw new Error(
      error.response?.data?.message ||
        "Không thể lấy thông tin người dùng. Vui lòng thử lại sau."
    );
  }
};

// ✅ Hàm lấy danh sách người dùng
export const fetchGetAllUsers = async () => {
  try {
    const response = await apiInstance.get("/users");
    return response.data.result;
  } catch (error) {
    console.error(
      "❌ Lỗi khi lấy danh sách người dùng:",
      error.response?.data || error.message
    );
    throw new Error(
      "Không thể tải danh sách người dùng! Vui lòng kiểm tra đăng nhập."
    );
  }
};
export const getUserById = async (userId) => {
  try {
    const response = await apiInstance.get(`/users/${userId}`); // Thay {userId} bằng ${userId}
    return response.data.result;
  } catch (error) {
    console.error(
      "❌ Lỗi khi lấy người dùng by id:",
      error.response?.data || error.message
    );
    throw new Error(
      "Không thể tải danh sách người dùng by id! Vui lòng kiểm tra đăng nhập."
    );
  }
};

export const createUser = async (userData) => {
  try {
    console.log("🔄 Đang gửi yêu cầu tạo người dùng...", userData);
    const response = await apiInstance.post("/users", userData);

    console.log("📥 Phản hồi từ server:", {
      status: response.status,
      data: response.data?.result,
    });

    const user = response.data?.result;
    if (!user) {
      throw new Error("Không nhận được thông tin người dùng đã tạo");
    }

    console.log("✅ Tạo người dùng thành công");
    return user;
  } catch (error) {
    console.error("❌ Lỗi khi tạo người dùng:", {
      errorMessage: error.message,
      responseError: error.response?.data,
      stack: error.stack,
    });

    throw new Error(
      error.response?.data?.message ||
        "Không thể tạo người dùng. Vui lòng thử lại sau."
    );
  }
};
export const searchUserByEmail = async (email) => {
  try {
    console.log("🔄 Đang gửi yêu cầu tìm kiếm người dùng với email:", email);
    const response = await apiInstance.get("/users/search/email", {
      params: { email },
    });

    console.log("📥 Phản hồi từ server:", {
      status: response.status,
      data: response.data?.result,
    });

    const user = response.data?.result;
    if (!user) {
      throw new Error("Không tìm thấy người dùng");
    }

    console.log("✅ Tìm kiếm người dùng thành công");
    return user;
  } catch (error) {
    console.error("❌ Lỗi khi tìm kiếm người dùng:", {
      errorMessage: error.message,
      responseError: error.response?.data,
      stack: error.stack,
    });

    throw new Error(
      error.response?.data?.message ||
        "Không thể tìm kiếm người dùng. Vui lòng thử lại sau."
    );
  }
};

export const updateUser = async (userId, userData) => {
  try {
    console.log("🔄 Đang gửi yêu cầu sửa  người dùng...", userData);
    const response = await apiInstance.put(`/users/${userId}`, userData);

    console.log("📥 Phản hồi từ server:", {
      status: response.status,
      data: response.data?.result,
    });

    const user = response.data?.result;
    if (!user) {
      throw new Error("Không nhận được thông tin người dùng đã sửa");
    }

    console.log("✅ Lưu người dùng thành công");
    return user;
  } catch (error) {
    console.error("❌ Lỗi khi cập nhật người dùng:", {
      errorMessage: error.message,
      responseError: error.response?.data,
      stack: error.stack,
    });

    throw new Error(
      error.response?.data?.message ||
        "Không thể lưu người dùng. Vui lòng thử lại sau."
    );
  }
};
export const changePassword = async (passwordChange) => {
  try {
    console.log("🔄 Đang gửi yêu cầu đổi mật khẩu...", passwordChange);

    const response = await apiInstance.put(
      `/users/change-password`,
      passwordChange
    );

    console.log("📥 Phản hồi từ server:", {
      status: response.status,
      data: response.data,
    });

    // Kiểm tra nếu status không phải 200 (OK)
    if (response.status !== 200) {
      throw new Error("Không thể đổi mật khẩu. Vui lòng thử lại.");
    }

    console.log("✅ Đổi mật khẩu thành công");
    return true;
  } catch (error) {
    console.error("❌ Lỗi khi đổi mật khẩu:", {
      errorMessage: error.message,
      responseError: error.response?.data,
      stack: error.stack,
    });

    throw new Error(
      error.response?.data?.message ||
        "Không thể đổi mật khẩu. Vui lòng thử lại sau."
    );
  }
};
export const createPassword = async (password, username) => {
  try {
    console.log("🔄 Đang gửi yêu cầu đặt lại mật khẩu...", password, username);

    const response = await apiInstance.put(
      `/users/create-password/${password}?userName=${username}` // ✅ gửi mật khẩu trong URL và tên người dùng trong query parameter
    );

    console.log("📥 Phản hồi từ server:", {
      status: response.status,
      data: response.data,
    });

    if (response.status !== 200) {
      throw new Error("Không thể đổi mật khẩu. Vui lòng thử lại.");
    }

    console.log("✅ Đổi mật khẩu thành công");
    return true;
  } catch (error) {
    console.error("❌ Lỗi khi đổi mật khẩu:", {
      errorMessage: error.message,
      responseError: error.response?.data,
      stack: error.stack,
    });

    throw new Error(
      error.response?.data?.message ||
        "Không thể đổi mật khẩu. Vui lòng thử lại sau."
    );
  }
};

export const getFavoriteByUser = async (userId) => {
  try {
    const response = await apiInstance.get(`/user-favorites/user/${userId}`);
    console.log("response hihii", response.data.result);
    return response.data.result;
  } catch (error) {
    console.error(
      "❌ Lỗi khi lấy danh sách công thức yêu thích:",
      error.response?.data || error.message
    );

    if (error.response?.status === 404) {
      throw new Error("Không tìm thấy danh sách yêu thích");
    } else if (error.response?.status === 400) {
      throw new Error("Yêu cầu không hợp lệ");
    } else {
      throw new Error("Lỗi hệ thống khi lấy danh sách yêu thích");
    }
  }
};
