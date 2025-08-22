import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient"; // Thêm LinearGradient
import { useTheme } from "../context/ThemeContext"; // Import ThemeContext
import Header from "../../components/Header";
import { fetchPagedCategories } from "../../api/CategoryApi";
import { getPagedRecipes } from "../../api/recipeApi";
import { Image } from "expo-image";
// Component ImageWrapper for handling image loading and errors
const ImageWrapper = ({ source, style, theme }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <View style={[style, { justifyContent: "center", alignItems: "center" }]}>
      {loading && !error && (
        <ActivityIndicator
          size="small"
          color={theme.primary}
          style={StyleSheet.absoluteFill}
        />
      )}
      <Image
        source={
          error ? require("../../../assets/placeholder.png") : { uri: source }
        }
        style={[
          StyleSheet.absoluteFill,
          styles.image,
          { opacity: loading || error ? 0 : 1 },
        ]}
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
        resizeMode="cover"
      />
    </View>
  );
};

const QuanLyCongThuc = () => {
  const { theme } = useTheme(); // Sử dụng ThemeContext
  // States for categories
  const [categories, setCategories] = useState([]);
  const [categoryPage, setCategoryPage] = useState(0);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);
  const [categoryError, setCategoryError] = useState(null);
  const [hasMoreCategories, setHasMoreCategories] = useState(true);

  // States for recipes
  const [recipes, setRecipes] = useState([]);
  const [recipePage, setRecipePage] = useState(0);
  const [isLoadingRecipes, setIsLoadingRecipes] = useState(false);
  const [recipeError, setRecipeError] = useState(null);
  const [hasMoreRecipes, setHasMoreRecipes] = useState(true);

  // Common states
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("categories");
  const [modalVisible, setModalVisible] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    time: "",
    difficulty: "Dễ",
    ingredients: "",
    steps: "",
  });

  const PAGE_SIZE = 10; // Number of items per page

  // Fetch categories
  useEffect(() => {
    const loadCategories = async () => {
      if (!hasMoreCategories || isLoadingCategories) return;
      setIsLoadingCategories(true);
      setCategoryError(null);

      try {
        const data = await fetchPagedCategories(categoryPage, PAGE_SIZE);
        setCategories((prev) =>
          categoryPage === 0 ? data.content : [...prev, ...data.content]
        );
        setHasMoreCategories(!data.last);
        setIsLoadingCategories(false);
      } catch (error) {
        setCategoryError("Không thể tải danh mục. Vui lòng thử lại.");
        setIsLoadingCategories(false);
        Alert.alert("Lỗi", "Không thể tải danh mục. Vui lòng thử lại.");
      }
    };
    loadCategories();
  }, [categoryPage, hasMoreCategories]);

  // Fetch recipes
  useEffect(() => {
    const loadRecipes = async () => {
      if (!hasMoreRecipes || isLoadingRecipes) return;
      setIsLoadingRecipes(true);
      setRecipeError(null);

      try {
        const data = await getPagedRecipes({
          page: recipePage,
          size: PAGE_SIZE,
          sort: "generatedDate,desc",
          categoryId: null,
        });
        setRecipes((prev) =>
          recipePage === 0 ? data.content : [...prev, ...data.content]
        );
        setHasMoreRecipes(!data.last);
        setIsLoadingRecipes(false);
      } catch (error) {
        setRecipeError("Không thể tải công thức. Vui lòng thử lại.");
        setIsLoadingRecipes(false);
        Alert.alert("Lỗi", "Không thể tải công thức. Vui lòng thử lại.");
      }
    };
    loadRecipes();
  }, [recipePage, hasMoreRecipes]);

  // Filter data based on search query
  const filteredData =
    activeTab === "categories"
      ? categories.filter((item) =>
          item.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : recipes.filter((item) =>
          item.recipeName.toLowerCase().includes(searchQuery.toLowerCase())
        );

  // Handle save (add/edit)
  const handleSave = () => {
    if (activeTab === "categories") {
      const newCategory = {
        categoryId: currentItem
          ? currentItem.categoryId
          : categories.length + 1,
        categoryName: formData.name,
        categoryImage:
          "https://img.freepik.com/free-photo/healthy-vegetarian-food-concept_23-2148865589.jpg",
      };

      if (currentItem) {
        setCategories(
          categories.map((item) =>
            item.categoryId === currentItem.categoryId
              ? { ...item, ...newCategory }
              : item
          )
        );
      } else {
        setCategories([...categories, newCategory]);
      }
    } else {
      const newRecipe = {
        recipeId: currentItem ? currentItem.recipeId : recipes.length + 1,
        recipeName: formData.name,
        categoryId: formData.category,
        cookingTime: formData.time,
        difficultyLevel: formData.difficulty,
        description: formData.ingredients,
        recipeImage:
          "https://img.freepik.com/free-photo/top-view-table-full-delicious-food-composition_23-2149141352.jpg",
      };

      if (currentItem) {
        setRecipes(
          recipes.map((item) =>
            item.recipeId === currentItem.recipeId
              ? { ...item, ...newRecipe }
              : item
          )
        );
      } else {
        setRecipes([...recipes, newRecipe]);
      }
    }

    setModalVisible(false);
    setCurrentItem(null);
    setFormData({
      name: "",
      category: "",
      time: "",
      difficulty: "Dễ",
      ingredients: "",
      steps: "",
    });
  };

  // Handle delete
  const handleDelete = (id) => {
    if (activeTab === "categories") {
      setCategories(categories.filter((item) => item.categoryId !== id));
    } else {
      setRecipes(recipes.filter((item) => item.recipeId !== id));
    }
  };

  // Open edit modal
  const openEditModal = (item) => {
    setCurrentItem(item);
    setFormData({
      name: activeTab === "categories" ? item.categoryName : item.recipeName,
      category: item.categoryId || "",
      time: item.cookingTime || "",
      difficulty: item.difficultyLevel || "Dễ",
      ingredients: item.description || "",
      steps: "",
    });
    setModalVisible(true);
  };

  // Load more items
  const loadMore = () => {
    if (activeTab === "categories" && hasMoreCategories) {
      setCategoryPage((prev) => prev + 1);
    } else if (activeTab === "recipes" && hasMoreRecipes) {
      setRecipePage((prev) => prev + 1);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header
        title={activeTab === "categories" ? "Danh mục" : "Công thức"}
        showBackButton={false}
        showMenuButton={true}
      />

      {/* Search Bar */}
      <View
        style={[
          styles.searchContainer,
          { backgroundColor: theme.cardBackground },
        ]}
      >
        <Ionicons
          name="search"
          size={20}
          color={theme.input}
          style={styles.searchIcon}
        />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder={`Tìm kiếm ${
            activeTab === "categories" ? "danh mục" : "công thức"
          }...`}
          placeholderTextColor={theme.input}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            style={styles.clearSearchButton}
            onPress={() => setSearchQuery("")}
          >
            <Ionicons name="close" size={18} color={theme.input} />
          </TouchableOpacity>
        )}
      </View>

      {/* Tabs */}
      <View
        style={[styles.tabContainer, { backgroundColor: theme.cardBackground }]}
      >
        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === "categories" && {
              backgroundColor: theme.primary,
            },
          ]}
          onPress={() => setActiveTab("categories")}
        >
          <Ionicons
            name="list"
            size={20}
            color={activeTab === "categories" ? theme.white : theme.primary}
          />
          <Text
            style={[
              styles.tabText,
              {
                color: activeTab === "categories" ? theme.white : theme.primary,
              },
            ]}
          >
            Danh mục
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === "recipes" && {
              backgroundColor: theme.primary,
            },
          ]}
          onPress={() => setActiveTab("recipes")}
        >
          <Ionicons
            name="restaurant"
            size={20}
            color={activeTab === "recipes" ? theme.white : theme.primary}
          />
          <Text
            style={[
              styles.tabText,
              {
                color: activeTab === "recipes" ? theme.white : theme.primary,
              },
            ]}
          >
            Công thức
          </Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) =>
          activeTab === "categories"
            ? item.categoryId.toString()
            : item.recipeId.toString()
        }
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.itemContainer,
              { backgroundColor: theme.cardBackground },
            ]}
            onPress={() => openEditModal(item)}
          >
            <ImageWrapper
              source={
                activeTab === "categories"
                  ? item.categoryImage
                  : item.recipeImage
              }
              style={styles.itemImage}
              theme={theme}
            />
            <View style={styles.itemInfo}>
              <Text
                style={[styles.itemName, { color: theme.text }]}
                numberOfLines={1}
              >
                {activeTab === "categories"
                  ? item.categoryName
                  : item.recipeName}
              </Text>

              {activeTab === "recipes" && (
                <View style={styles.recipeDetails}>
                  <View style={styles.detailRow}>
                    <Ionicons name="time" size={14} color={theme.primary} />
                    <Text style={[styles.itemDetail, { color: theme.text }]}>
                      {item.cookingTime} phút
                    </Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Ionicons
                      name="speedometer"
                      size={14}
                      color={theme.primary}
                    />
                    <Text style={[styles.itemDetail, { color: theme.text }]}>
                      {item.difficultyLevel}
                    </Text>
                  </View>
                </View>
              )}

              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={[
                    styles.editButton,
                    { backgroundColor: theme.primary },
                  ]}
                  onPress={() => openEditModal(item)}
                >
                  <Ionicons name="create" size={18} color={theme.white} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.deleteButton,
                    { backgroundColor: theme.error },
                  ]}
                  onPress={() =>
                    handleDelete(
                      activeTab === "categories"
                        ? item.categoryId
                        : item.recipeId
                    )
                  }
                >
                  <Ionicons name="trash" size={18} color={theme.white} />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="sad" size={48} color={theme.input} />
            <Text style={[styles.emptyText, { color: theme.text }]}>
              Không có {activeTab === "categories" ? "danh mục" : "công thức"}{" "}
              nào
            </Text>
          </View>
        }
        ListFooterComponent={
          <>
            {(activeTab === "categories"
              ? isLoadingCategories
              : isLoadingRecipes) && (
              <ActivityIndicator
                size="large"
                color={theme.primary}
                style={styles.loadingFooter}
              />
            )}
            {(activeTab === "categories"
              ? hasMoreCategories
              : hasMoreRecipes) && (
              <TouchableOpacity
                style={[
                  styles.loadMoreButton,
                  { backgroundColor: theme.primary },
                ]}
                onPress={loadMore}
                disabled={
                  activeTab === "categories"
                    ? isLoadingCategories
                    : isLoadingRecipes
                }
              >
                <Text style={[styles.loadMoreText, { color: theme.white }]}>
                  Tải thêm
                </Text>
              </TouchableOpacity>
            )}
          </>
        }
      />

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => {
          setCurrentItem(null);
          setModalVisible(true);
        }}
      >
        <LinearGradient
          colors={[theme.primary, theme.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.floatingButtonGradient}
        >
          <Ionicons name="add" size={30} color={theme.white} />
        </LinearGradient>
      </TouchableOpacity>

      {/* Modal for Add/Edit */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View
          style={[styles.modalOverlay, { backgroundColor: "rgba(0,0,0,0.5)" }]}
        >
          <View
            style={[
              styles.modalContent,
              { backgroundColor: theme.cardBackground },
            ]}
          >
            <ScrollView contentContainerStyle={styles.modalScrollContainer}>
              <View
                style={[styles.modalHeader, { borderBottomColor: theme.line }]}
              >
                <Text style={[styles.modalTitle, { color: theme.text }]}>
                  {currentItem ? "Chỉnh sửa" : "Thêm mới"}{" "}
                  {activeTab === "categories" ? "danh mục" : "công thức"}
                </Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setModalVisible(false)}
                >
                  <Ionicons name="close" size={24} color={theme.text} />
                </TouchableOpacity>
              </View>

              <TextInput
                style={[
                  styles.input,
                  {
                    borderColor: theme.line,
                    color: theme.text,
                    backgroundColor: theme.cardBackground,
                  },
                ]}
                placeholder="Tên"
                placeholderTextColor={theme.input}
                value={formData.name}
                onChangeText={(text) =>
                  setFormData({ ...formData, name: text })
                }
              />

              {activeTab === "recipes" && (
                <>
                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: theme.text }]}>
                      Danh mục ID
                    </Text>
                    <TextInput
                      style={[
                        styles.input,
                        {
                          borderColor: theme.line,
                          color: theme.text,
                          backgroundColor: theme.cardBackground,
                        },
                      ]}
                      placeholder="Nhập ID danh mục"
                      placeholderTextColor={theme.input}
                      value={formData.category}
                      onChangeText={(text) =>
                        setFormData({ ...formData, category: text })
                      }
                    />
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: theme.text }]}>
                      Thời gian (phút)
                    </Text>
                    <TextInput
                      style={[
                        styles.input,
                        {
                          borderColor: theme.line,
                          color: theme.text,
                          backgroundColor: theme.cardBackground,
                        },
                      ]}
                      placeholder="Nhập thời gian"
                      placeholderTextColor={theme.input}
                      value={formData.time}
                      onChangeText={(text) =>
                        setFormData({ ...formData, time: text })
                      }
                      keyboardType="numeric"
                    />
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: theme.text }]}>
                      Độ khó
                    </Text>
                    <View style={styles.difficultyContainer}>
                      {["Dễ", "Trung bình", "Khó"].map((level) => (
                        <TouchableOpacity
                          key={level}
                          style={[
                            styles.difficultyButton,
                            { borderColor: theme.line },
                            formData.difficulty === level && {
                              backgroundColor: theme.primary,
                            },
                          ]}
                          onPress={() =>
                            setFormData({ ...formData, difficulty: level })
                          }
                        >
                          <Text
                            style={[
                              styles.difficultyButtonText,
                              { color: theme.text },
                              formData.difficulty === level && {
                                color: theme.white,
                              },
                            ]}
                          >
                            {level}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: theme.text }]}>
                      Mô tả/Nguyên liệu
                    </Text>
                    <TextInput
                      style={[
                        styles.input,
                        styles.multilineInput,
                        {
                          borderColor: theme.line,
                          color: theme.text,
                          backgroundColor: theme.cardBackground,
                        },
                      ]}
                      placeholder="Mô tả công thức hoặc nguyên liệu..."
                      placeholderTextColor={theme.input}
                      multiline
                      numberOfLines={4}
                      value={formData.ingredients}
                      onChangeText={(text) =>
                        setFormData({ ...formData, ingredients: text })
                      }
                    />
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: theme.text }]}>
                      Các bước thực hiện
                    </Text>
                    <TextInput
                      style={[
                        styles.input,
                        styles.multilineInput,
                        {
                          borderColor: theme.line,
                          color: theme.text,
                          backgroundColor: theme.cardBackground,
                        },
                      ]}
                      placeholder="Mỗi bước trên 1 dòng..."
                      placeholderTextColor={theme.input}
                      multiline
                      numberOfLines={6}
                      value={formData.steps}
                      onChangeText={(text) =>
                        setFormData({ ...formData, steps: text })
                      }
                    />
                  </View>
                </>
              )}

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[
                    styles.modalButton,
                    { backgroundColor: theme.disabled },
                  ]}
                  onPress={() => {
                    setModalVisible(false);
                    setCurrentItem(null);
                  }}
                >
                  <Text
                    style={[styles.cancelButtonText, { color: theme.text }]}
                  >
                    Hủy
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modalButton}
                  onPress={handleSave}
                >
                  <LinearGradient
                    colors={[theme.primary, theme.secondary]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.saveButtonGradient}
                  >
                    <Text
                      style={[styles.saveButtonText, { color: theme.white }]}
                    >
                      {currentItem ? "Cập nhật" : "Thêm mới"}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 16,
    height: 50,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    fontSize: 16,
  },
  clearSearchButton: {
    padding: 5,
  },
  floatingButton: {
    position: "absolute",
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  floatingButtonGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  tabContainer: {
    flexDirection: "row",
    margin: 16,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tabButton: {
    flex: 1,
    padding: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  tabText: {
    fontWeight: "600",
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 80, // Extra padding for floating button
  },
  itemContainer: {
    flexDirection: "row",
    borderRadius: 12,
    padding: 12,
    elevation: 1,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: "#eee",
  },
  image: {
    borderRadius: 8,
  },
  itemInfo: {
    flex: 1,
    justifyContent: "space-between",
  },
  itemName: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 4,
  },
  recipeDetails: {
    marginVertical: 4,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
    gap: 4,
  },
  itemDetail: {
    fontSize: 14,
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
    gap: 8,
  },
  editButton: {
    padding: 8,
    borderRadius: 8,
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteButton: {
    padding: 8,
    borderRadius: 8,
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  separator: {
    height: 8,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 16,
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    borderRadius: 16,
    width: "90%",
    maxHeight: "80%",
    overflow: "hidden",
  },
  modalScrollContainer: {
    padding: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    flex: 1,
  },
  closeButton: {
    padding: 4,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
  },
  multilineInput: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  difficultyContainer: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
  },
  difficultyButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: "center",
  },
  difficultyButtonText: {
    fontWeight: "500",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    gap: 12,
  },
  modalButton: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelButtonText: {
    fontWeight: "600",
  },
  saveButtonGradient: {
    width: "100%",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonText: {
    fontWeight: "600",
  },
  loadingFooter: {
    marginVertical: 20,
  },
  loadMoreButton: {
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 16,
    marginHorizontal: 16,
  },
  loadMoreText: {
    fontWeight: "600",
    fontSize: 16,
  },
});

export default QuanLyCongThuc;
