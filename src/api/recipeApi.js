import apiInstance from "./apiInstance";

// Lấy tất cả công thức
export const getAllRecipes = async () => {
  const response = await apiInstance.get("/recipes");
  return response.data.result;
};

// Lấy công thức theo danh mục
export const fetchGetRecipeByCategory = async (categoryId) => {
  const response = await apiInstance.get(`/recipes/category/${categoryId}`);

  return response.data.result;
};

// Lấy nguyên liệu theo công thức
export const fetchGetIngredients = async (recipeId) => {
  const response = await apiInstance.get(
    `/ingredient-recipe/recipe/${recipeId}`
  );
  return response.data;
};

// Lấy tất cả nguyên liệu
export const getAllIngredients = async () => {
  const response = await apiInstance.get(`/ingredients`);
  return response.data.result;
};

// Lấy bước nấu ăn theo công thức
export const fetchGetCookingStep = async (recipeId) => {
  const response = await apiInstance.get(`/cookingsteps/recipe/${recipeId}`);
  return response.data.result;
};

// Lấy công thức của người dùng
export const getMyRecipes = async (userId) => {
  const response = await apiInstance.get(`/recipes/user/${userId}`);
  return response.data.result;
};

// Tạo công thức
export const createRecipes = async (recipeData) => {
  try {
    const response = await apiInstance.post("/recipes", recipeData);
    console.log("✅ Công thức được tạo thành công");
    return response.data.result;
  } catch (error) {
    console.error(
      "❌ Lỗi khi tạo công thức:",
      error.response?.data || error.message
    );

    if (error.response?.status === 400) {
      throw new Error("Dữ liệu công thức không hợp lệ");
    } else if (error.response?.status === 404) {
      throw new Error("Không tìm thấy tài nguyên liên quan");
    } else {
      throw new Error("Lỗi hệ thống khi tạo công thức");
    }
  }
};

export const searchRecipe = async (searchParams) => {
  try {
    const response = await apiInstance.post(
      "/recipes/search/user",
      searchParams
    );
    // console.log("kq", response.data.result);
    return response.data.result;
  } catch (error) {
    console.error(
      "❌ Lỗi khi tìm kiếm công thức:",
      error.response?.data || error.message
    );
    throw error;
  }
};
export const searchRecipeByIngredients = async (keyword) => {
  try {
    const response = await apiInstance.get("/recipes/ingredient/search", {
      params: { keyword },
    });

    return response.data.result;
  } catch (error) {
    console.error(
      "❌ Lỗi khi tìm kiếm công thức theo nguyên liệu:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Cập nhật trạng thái công thức
export const patchRecipeState = async (recipeId, newState) => {
  try {
    const response = await apiInstance.patch(
      `/recipes/${recipeId}/state`,
      { state: newState },
      { headers: { "Content-Type": "application/json" } }
    );
    return response.data.result;
  } catch (error) {
    console.error(
      `❌ Lỗi khi cập nhật trạng thái công thức:`,
      error.response?.data || error.message
    );

    if (error.response?.status === 404) {
      throw new Error("Không tìm thấy công thức");
    } else if (error.response?.status === 400) {
      throw new Error(`Trạng thái không hợp lệ: ${newState}`);
    } else {
      throw new Error("Lỗi hệ thống khi cập nhật trạng thái");
    }
  }
};
export const updateFavoriteStatus = async (
  recipeId,
  userId,
  isFavorite,
  userFavoriteId
) => {
  try {
    // Tạo đối tượng yêu cầu
    const requestBody = {
      isActive: isFavorite,
    };

    let response;

    if (userFavoriteId) {
      // Nếu có userFavoriteId (đã có trong danh sách yêu thích), thực hiện cập nhật (PUT)
      response = await apiInstance.put(`/user-favorites/${userFavoriteId}`);
    } else {
      // Nếu không có userFavoriteId (chưa có trong danh sách yêu thích), thực hiện thêm mới (POST)
      response = await apiInstance.post(
        `/user-favorites`,
        { recipeId, isActive: isFavorite } // Dữ liệu gửi đi cho API
      );
    }

    // Trả về kết quả từ API (có thể là thông báo hoặc đối tượng UserFavoriteResponse)
    return response.data;
  } catch (error) {
    console.error(
      "❌ Lỗi khi cập nhật trạng thái yêu thích:",
      error.response?.data || error.message
    );
    throw new Error("Lỗi hệ thống khi cập nhật trạng thái yêu thích");
  }
};

export const getMyFavoriteRecipe = async (userId) => {
  const response = await apiInstance.get(`/user-favorites/user/${userId}`);
  return response.data.result;
};

export const getPagedRecipes = async ({ page, size, sort, categoryId }) => {
  const params = new URLSearchParams();
  if (page !== undefined) params.append("page", page);
  if (size !== undefined) params.append("size", size);
  params.append("sort", sort || "generatedDate,desc");
  params.append("categoryId", categoryId === null ? "null" : categoryId);

  const requestUrl = `/recipes/paged?${params.toString()}`;
  console.log("📤 Đang gửi request GET tới:", requestUrl);

  try {
    const response = await apiInstance.get(requestUrl);
    // console.log("✅ API Response:", response.data);
    return response.data.result; // Trả về result chứa content, last, ...
  } catch (err) {
    console.error("❌ Lỗi khi gọi API:", err);
    throw err;
  }
};
export const getPagedIngredients = async ({ page, size, sort }) => {
  const params = new URLSearchParams();
  if (page !== undefined) params.append("page", page);
  if (size !== undefined) params.append("size", size);
  params.append("sort", sort || "ingredientName,asc"); // Sắp xếp mặc định theo tên nguyên liệu

  const requestUrl = `/ingredients/paged?${params.toString()}`;
  // console.log("📤 Đang gửi request GET tới:", requestUrl);

  try {
    const response = await apiInstance.get(requestUrl);
    //console.log("✅ API Response:", response.data);
    return response.data.result; // Trả về result chứa content, last, ...
  } catch (err) {
    console.error("❌ Lỗi khi gọi API:", err);
    throw err;
  }
};

export const fetchRecipeById = async (recipeId) => {
  try {
    const response = await apiInstance.get(`/recipes/${recipeId}`);
    return response.data.result; // Vì dữ liệu thực tế nằm trong response.data.result
  } catch (error) {
    console.error("Lỗi khi lấy công thức:", error);
    throw error;
  }
};
// Hàm mới: Lấy công thức theo mùa với phân trang
export const getPagedSeasonalRecipes = async ({ page, size, sort }) => {
  const params = new URLSearchParams();
  if (page !== undefined) params.append("page", page);
  if (size !== undefined) params.append("size", size);
  params.append("sort", sort || "generatedDate,desc");

  const requestUrl = `/recipes/seasonal/paged?${params.toString()}`;
  // console.log("📤 Đang gửi request GET tới:", requestUrl);

  try {
    const response = await apiInstance.get(requestUrl);
    //console.log("✅ API Response:", response.data);
    return response.data.result; // Trả về result chứa content, last, ...
  } catch (error) {
    console.error(
      "❌ Lỗi khi lấy công thức theo mùa:",
      error.response?.data || error.message
    );
    if (error.response?.status === 400) {
      throw new Error("Tham số phân trang không hợp lệ");
    } else if (error.response?.status === 404) {
      throw new Error("Không tìm thấy công thức theo mùa");
    } else {
      throw new Error("Lỗi hệ thống khi lấy công thức theo mùa");
    }
  }
};
