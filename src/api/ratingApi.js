import apiInstance from "./apiInstance";

// Lấy tất cả đánh giá (không phân trang)
export const getAllRatings = async () => {
  const response = await apiInstance.get("/ratings");
  return response.data.result;
};

// Lấy tất cả đánh giá có phân trang
export const getAllRatingsPaged = async (page = 0, size = 10) => {
  const response = await apiInstance.get("/ratings/paged", {
    params: { page, size },
  });
  return response.data.result;
};

// Lấy đánh giá theo ID công thức (không phân trang)
export const getRatingsByRecipeId = async (recipeId) => {
  const response = await apiInstance.get(`/ratings/recipe/${recipeId}`);
  return response.data;
};

// Lấy đánh giá theo ID công thức (có phân trang)
export const getRatingsByRecipePaged = async (
  recipeId,
  page = 0,
  size = 10
) => {
  const response = await apiInstance.get(`/ratings/recipe/${recipeId}/paged`, {
    params: { page, size },
  });
  return response.data;
};

// Lấy đánh giá theo ID người dùng (không phân trang)
export const getRatingsByUserId = async (userId) => {
  const response = await apiInstance.get(`/ratings/user/${userId}`);
  return response.data;
};

// Lấy đánh giá theo ID người dùng (có phân trang)
export const getRatingsByUserPaged = async (userId, page = 0, size = 10) => {
  const response = await apiInstance.get(`/ratings/user/${userId}/paged`, {
    params: { page, size },
  });
  return response.data;
};

// Lấy đánh giá theo ID
export const getRatingById = async (ratingId) => {
  const response = await apiInstance.get(`/ratings/${ratingId}`);
  return response.data;
};

// Tạo đánh giá mới
export const createRating = async (ratingData) => {
  const response = await apiInstance.post("/ratings", ratingData);
  return response.data.result;
};

// Cập nhật toàn bộ đánh giá (PUT)
export const updateRating = async (ratingId, data, userId) => {
  const response = await apiInstance.put(`/ratings/${ratingId}`, data, {
    params: { userId },
  });
  return response.data;
};

// Cập nhật một phần đánh giá (PATCH)
export const patchRating = async (ratingId, data, userId) => {
  const response = await apiInstance.patch(`/ratings/${ratingId}`, data, {
    params: { userId },
  });
  return response.data;
};

// Xóa đánh giá
export const deleteRating = async (ratingId, userId) => {
  const response = await apiInstance.delete(`/ratings/${ratingId}`, {
    params: { userId },
  });
  return response.data;
};
