import apiInstance from "./apiInstance";
export const getNotificationByUserId = async (userId) => {
  try {
    const response = await apiInstance.get(`notifications/recipient/${userId}`);
    console.log("📥 Phản hồi từ server khi lấy thông báo:", response.data);

    // ✅ Chỉ trả về result (là danh sách thông báo)
    return response.data.result;
  } catch (error) {
    console.error(
      "❌ Lỗi khi lấy thông báo:",
      error.response?.data || error.message
    );
    throw new Error(error.response?.data?.message || "Lỗi kết nối đến server");
  }
};

export const markNotificationAsRead = async (notificationId, isRead = true) => {
  try {
    const response = await apiInstance.patch(
      `notifications/${notificationId}/status`,
      null, // Không cần gửi body
      {
        params: { isRead }, // Gửi isRead dưới dạng query param
      }
    );
    console.log("✅ Cập nhật trạng thái thông báo:", response.data);
    return response.data.result;
  } catch (error) {
    console.error(
      "❌ Lỗi khi cập nhật trạng thái thông báo:",
      error.response?.data || error.message
    );
    throw new Error(
      error.response?.data?.message || "Lỗi khi cập nhật thông báo"
    );
  }
};
