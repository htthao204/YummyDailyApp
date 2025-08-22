import apiInstance from "./apiInstance";

// Lấy danh mục
export const fetchGetCategories = async () => {
  const response = await apiInstance.get("/categories");
  return response.data.result;
};

// Tìm kiếm danh mục
export const searchCategories = async (keyword) => {
  try {
    const response = await apiInstance.get(
      `/categories/search?keyword=${keyword}`
    );
    return response.data.result;
  } catch (error) {
    console.error("❌ Lỗi khi tìm kiếm danh mục:", error.message);
    throw error;
  }
};
// Tìm kiếm danh mục phân trang
export const searchPagedCategories = async (keyword, page = 0, size = 10) => {
  try {
    const response = await apiInstance.get(
      `/categories/search/paged?keyword=${encodeURIComponent(
        keyword
      )}&page=${page}&size=${size}`
    );
    return response.data.result;
  } catch (error) {
    console.error("❌ Lỗi khi tìm kiếm danh mục phân trang:", error.message);
    throw error;
  }
};
export const fetchPagedCategories = async (page = 0, size = 10) => {
  try {
    const response = await apiInstance.get(
      `/categories/paged?page=${page}&size=${size}`
    );
    return response.data.result; // trả về kết quả
  } catch (error) {
    console.error("❌ Lỗi khi lấy danh mục phân trang:", error.message);
    throw error;
  }
};
export const fetchPagedSearchCategories = async (
  keyword,
  page = 0,
  size = 10
) => {
  try {
    const response = await apiInstance.get(
      `/categories/search/paged?keyword=${encodeURIComponent(
        keyword
      )}&page=${page}&size=${size}`
    );
    return response.data.result;
  } catch (error) {
    console.error("❌ Lỗi khi tìm kiếm danh mục phân trang:", error.message);
    throw error;
  }
};
