import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
} from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
  TextInput,
  Keyboard,
  RefreshControl,
  Animated,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import Header from "../../components/Header";
import { useTheme } from "../context/ThemeContext";
import { Image as ExpoImage } from "expo-image";
import { searchCategories, fetchGetCategories } from "../../api/CategoryApi";
import { getAllRecipes, fetchGetRecipeByCategory } from "../../api/recipeApi";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.9;
const SPACING = 16;
const CATEGORY_IMAGE_SIZE = 70;

const DanhMuc = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { theme } = useTheme();
  const [categories, setCategories] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);
  const [isLoadingRecipes, setIsLoadingRecipes] = useState(false);
  const [categoryError, setCategoryError] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState({
    categoryId: "all",
    categoryName: "Tất cả",
    categoryImage: null,
  });
  const [recipeError, setRecipeError] = useState(null);
  const [text, setText] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const reloadCategories = async () => {
    setCategories([]);
    setCategoryError(null);
    setIsLoadingCategories(true);
    try {
      const newCategories = await fetchGetCategories();
      setCategories(Array.isArray(newCategories) ? newCategories : []);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        "Không thể tải danh mục. Vui lòng thử lại.";
      setCategoryError(errorMessage);
      console.error("Category reload error:", errorMessage);
      Alert.alert("Lỗi", errorMessage);
    } finally {
      setIsLoadingCategories(false);
    }
  };

  const fetchRecipes = useCallback(
    async (reset = false) => {
      setRecipeError(null);
      setIsLoadingRecipes(true);
      try {
        const allRecipes = await getAllRecipes();
        const normalizedRecipes = Array.isArray(allRecipes)
          ? allRecipes.map((recipe) => ({
              ...recipe,
              recipeId: String(recipe.recipeId.id || recipe.recipeId),
            }))
          : [];
        setRecipes(normalizedRecipes);
        if (reset) {
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }).start();
        }
      } catch (error) {
        const errorMessage =
          error.response?.data?.message ||
          "Không thể tải công thức. Vui lòng thử lại.";
        setRecipeError(errorMessage);
        console.error("Lỗi khi tải công thức:", errorMessage);
        Alert.alert("Lỗi", errorMessage);
      } finally {
        setIsLoadingRecipes(false);
      }
    },
    [fadeAnim]
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await reloadCategories();
      await fetchRecipes(true);
    } catch (error) {
      setRecipeError("Lỗi khi làm mới dữ liệu.");
      Alert.alert("Lỗi", "Không thể làm mới dữ liệu.");
    } finally {
      setRefreshing(false);
    }
  }, [fetchRecipes]);

  useEffect(() => {
    const loadInitialData = async () => {
      await reloadCategories();
      await fetchRecipes(true);
    };
    loadInitialData();
  }, []);

  useEffect(() => {
    const loadRecipes = async () => {
      if (!selectedCategory) return;

      setRecipeError(null);
      setIsLoadingRecipes(true);

      try {
        let data = [];
        if (selectedCategory.categoryId === "all") {
          data = await getAllRecipes();
        } else {
          data = await fetchGetRecipeByCategory(selectedCategory.categoryId);
        }

        const normalizedData = Array.isArray(data)
          ? data.map((recipe) => ({
              ...recipe,
              recipeId: String(recipe.recipeId.id || recipe.recipeId),
            }))
          : [];
        setRecipes(normalizedData);

        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }).start();
      } catch (error) {
        const errorMessage =
          error.response?.data?.message ||
          "Không thể tải công thức. Vui lòng thử lại.";
        setRecipeError(errorMessage);
        console.error("Lỗi khi tải công thức:", errorMessage);
        Alert.alert("Lỗi", errorMessage);
      } finally {
        setIsLoadingRecipes(false);
      }
    };

    loadRecipes();
  }, [selectedCategory?.categoryId, fadeAnim]);

  const handleSearch = useCallback(async (keyword) => {
    if (!keyword.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }
    try {
      setIsSearching(true);
      const response = await searchCategories(keyword);
      setSearchResults(Array.isArray(response) ? response : []);
    } catch (error) {
      console.error("Lỗi khi tìm kiếm danh mục:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  }, []);

  const handleBack = useCallback(() => {
    setText("");
    setSearchResults([]);
    setIsSearching(false);
    setIsFocused(false);
    Keyboard.dismiss();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (text) handleSearch(text);
      else setSearchResults([]);
    }, 500);
    return () => clearTimeout(timer);
  }, [text, handleSearch]);

  const displayCategories = useMemo(
    () =>
      searchResults.length > 0 || isSearching ? searchResults : categories,
    [searchResults, isSearching, categories]
  );

  const displayRecipes = useMemo(() => recipes, [recipes]);

  const renderCategoryItem = useCallback(
    ({ item }) => (
      <TouchableOpacity
        accessibilityLabel={`Chọn danh mục ${item.categoryName}`}
        onPress={() => {
          if (selectedCategory?.categoryId !== item.categoryId) {
            setSelectedCategory(item);
            fadeAnim.setValue(0);
          }
        }}
        style={[
          styles.categoryItem,
          (selectedCategory?.categoryId === item.categoryId ||
            (item.categoryId === "all" &&
              selectedCategory.categoryId === "all")) &&
            styles.categoryItemSelected,
        ]}
      >
        <View
          style={[
            styles.categoryImageContainer,
            {
              backgroundColor: theme.lightbg,
              borderColor:
                selectedCategory?.categoryId === item.categoryId ||
                (item.categoryId === "all" &&
                  selectedCategory.categoryId === "all")
                  ? theme.primary
                  : theme.border,
            },
          ]}
        >
          {item.categoryImage ? (
            <ExpoImage
              source={{ uri: item.categoryImage }}
              style={styles.categoryImage}
              cachePolicy="disk"
              contentFit="cover"
              placeholder={{ uri: "https://example.com/placeholder.jpg" }}
            />
          ) : (
            <Ionicons name="apps" size={24} color={theme.primary} />
          )}
        </View>
        <Text
          style={[
            styles.categoryText,
            { color: theme.text },
            (selectedCategory?.categoryId === item.categoryId ||
              (item.categoryId === "all" &&
                selectedCategory.categoryId === "all")) && {
              fontWeight: "bold",
              color: theme.primary,
            },
          ]}
        >
          {item.categoryName}
        </Text>
      </TouchableOpacity>
    ),
    [selectedCategory, theme]
  );

  const renderRecipeItem = useCallback(
    ({ item }) => (
      <Animated.View style={{ opacity: fadeAnim }}>
        <TouchableOpacity
          accessibilityLabel={`Xem công thức ${item.recipeName}`}
          style={[styles.dishCard, { backgroundColor: theme.cardBackground }]}
          activeOpacity={0.8}
          onPress={() =>
            navigation.navigate("ChiTietCongThuc", {
              recipeId: String(item.recipeId.id || item.recipeId),
              fromScreen: "DanhMuc",
            })
          }
        >
          <ExpoImage
            source={{ uri: item.recipeImage }}
            style={styles.dishImage}
            cachePolicy="disk"
            contentFit="cover"
            placeholder={{ uri: "https://example.com/placeholder.jpg" }}
          />
          <View style={styles.dishInfo}>
            <Text
              style={[styles.dishName, { color: theme.text }]}
              numberOfLines={1}
            >
              {item.recipeName}
            </Text>
            <View style={styles.dishFooter}>
              <View style={styles.infoContainer}>
                <Ionicons name="time" size={14} color={theme.primary} />
                <Text style={[styles.infoText, { color: theme.textSecondary }]}>
                  {item.cookingTime || "30"} phút
                </Text>
              </View>
              <View style={styles.infoContainer}>
                <Ionicons name="people" size={14} color={theme.primary} />
                <Text style={[styles.infoText, { color: theme.textSecondary }]}>
                  {item.numberOfPeople || "4 người"}
                </Text>
              </View>
              <View
                style={[
                  styles.ratingContainer,
                  { backgroundColor: theme.lightbg },
                ]}
              >
                <Ionicons name="star" size={14} color="#FFD700" />
                <Text
                  style={[styles.ratingText, { color: theme.textSecondary }]}
                >
                  {item.rating || "4.0"}
                </Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    ),
    [navigation, fadeAnim, theme]
  );

  const displayCategoriesWithAll = useMemo(() => {
    return [
      { categoryId: "all", categoryName: "Tất cả", categoryImage: null },
      ...displayCategories,
    ];
  }, [displayCategories]);

  if (isLoadingCategories) {
    return (
      <View
        style={[styles.loadingContainer, { backgroundColor: theme.background }]}
      >
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (categoryError) {
    return (
      <View
        style={[styles.errorContainer, { backgroundColor: theme.background }]}
      >
        <Text style={[styles.errorText, { color: theme.error }]}>
          {categoryError}
        </Text>
        <TouchableOpacity
          style={[styles.retryButton, { backgroundColor: theme.primary }]}
          onPress={reloadCategories}
        >
          <Text style={[styles.retryButtonText, { color: theme.white }]}>
            Thử lại
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Header
          title="Danh mục công thức"
          showBackButton={false}
          showMenuButton={true}
        />
        <View
          style={[
            styles.searchContainer,
            { backgroundColor: theme.background },
          ]}
        >
          {(isFocused || text.length > 0) && (
            <TouchableOpacity
              accessibilityLabel="Quay lại"
              onPress={handleBack}
              style={styles.backButton}
            >
              <Ionicons
                name="arrow-back"
                size={24}
                color={theme.textSecondary}
              />
            </TouchableOpacity>
          )}
          <View
            style={[
              styles.inputContainer,
              {
                backgroundColor: theme.cardBackground,
                borderColor: theme.border,
              },
              isFocused && [
                styles.inputContainerFocused,
                { borderColor: theme.primary },
              ],
            ]}
          >
            <Ionicons
              name="search"
              size={18}
              color={isFocused ? theme.primary : theme.text}
              style={styles.searchIcon}
            />
            <TextInput
              onChangeText={setText}
              value={text}
              placeholder="Tìm kiếm công thức..."
              placeholderTextColor={theme.input}
              style={[styles.input, { color: theme.text }]}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              clearButtonMode="while-editing"
              returnKeyType="search"
              onSubmitEditing={() => handleSearch(text)}
              accessibilityLabel="Tìm kiếm danh mục công thức"
            />
            {text.length > 0 && (
              <TouchableOpacity
                accessibilityLabel="Xóa tìm kiếm"
                onPress={() => setText("")}
              >
                <Ionicons
                  name="close-circle"
                  size={18}
                  color={theme.textSecondary}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>

        <FlatList
          data={[{ key: "categories" }, { key: "recipes" }]}
          renderItem={({ item }) =>
            item.key === "categories" ? (
              <View
                style={[
                  styles.sectionContainer,
                  { backgroundColor: theme.cardBackground },
                ]}
              >
                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                  Danh mục
                </Text>
                {isSearching ? (
                  <View style={styles.loadingSmallContainer}>
                    <ActivityIndicator size="small" color={theme.primary} />
                  </View>
                ) : displayCategoriesWithAll.length > 0 ? (
                  <FlatList
                    data={displayCategoriesWithAll}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item) => item.categoryId.toString()}
                    renderItem={renderCategoryItem}
                    contentContainerStyle={styles.categoryListContent}
                    initialNumToRender={5}
                    maxToRenderPerBatch={10}
                    windowSize={5}
                  />
                ) : (
                  <View style={styles.emptyContainer}>
                    <Ionicons
                      name="search-off"
                      size={50}
                      color={theme.textSecondary}
                    />
                    <Text
                      style={[styles.emptyText, { color: theme.textSecondary }]}
                    >
                      {text.length > 0
                        ? "Không tìm thấy danh mục nào"
                        : "Chưa có danh mục"}
                    </Text>
                  </View>
                )}
              </View>
            ) : (
              <View
                style={[
                  styles.sectionContainer,
                  { backgroundColor: theme.background },
                ]}
              >
                {isLoadingRecipes ? (
                  <View style={styles.loadingSmallContainer}>
                    <ActivityIndicator size="large" color={theme.primary} />
                  </View>
                ) : recipeError ? (
                  <View style={styles.emptyContainer}>
                    <Ionicons
                      name="alert-circle-outline"
                      size={50}
                      color={theme.textSecondary}
                    />
                    <Text
                      style={[styles.emptyText, { color: theme.textSecondary }]}
                    >
                      {recipeError}
                    </Text>
                    <TouchableOpacity
                      style={[
                        styles.retryButton,
                        { backgroundColor: theme.primary },
                      ]}
                      onPress={() => fetchRecipes(true)}
                    >
                      <Text
                        style={[styles.retryButtonText, { color: theme.white }]}
                      >
                        Thử lại
                      </Text>
                    </TouchableOpacity>
                  </View>
                ) : displayRecipes.length > 0 ? (
                  <FlatList
                    data={displayRecipes}
                    renderItem={renderRecipeItem}
                    keyExtractor={(item) => `recipe-${item.recipeId}`}
                    contentContainerStyle={styles.recipeListContent}
                    initialNumToRender={5}
                    maxToRenderPerBatch={10}
                    windowSize={5}
                  />
                ) : (
                  <View style={styles.emptyContainer}>
                    <Ionicons
                      name="fast-food-outline"
                      size={50}
                      color={theme.textSecondary}
                    />
                    <Text
                      style={[styles.emptyText, { color: theme.textSecondary }]}
                    >
                      {selectedCategory.categoryId !== "all"
                        ? "Chưa có công thức nào trong danh mục này"
                        : "Chưa có công thức nào"}
                    </Text>
                  </View>
                )}
              </View>
            )
          }
          keyExtractor={(item) => item.key}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[theme.primary]}
              tintColor={theme.primary}
            />
          }
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 70,
  },
  sectionContainer: {
    marginTop: SPACING,
    padding: SPACING,
    borderRadius: 12,
    marginHorizontal: SPACING,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  searchContainer: {
    paddingHorizontal: SPACING,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    marginRight: 8,
  },
  inputContainer: {
    flexDirection: "row",
    flex: 7,
    alignItems: "center",
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 50,
    borderWidth: 1,
  },
  inputContainerFocused: {
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 0,
    fontFamily: "sans-serif-medium",
  },
  categoryListContent: {
    paddingRight: SPACING,
  },
  categoryItem: {
    alignItems: "center",
    width: 90,
  },
  categoryImageContainer: {
    width: CATEGORY_IMAGE_SIZE,
    height: CATEGORY_IMAGE_SIZE,
    borderRadius: CATEGORY_IMAGE_SIZE / 2,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    marginBottom: 8,
  },
  categoryItemSelected: {
    // Border color applied inline
  },
  categoryImage: {
    width: CATEGORY_IMAGE_SIZE - 10,
    height: CATEGORY_IMAGE_SIZE - 10,
    borderRadius: (CATEGORY_IMAGE_SIZE - 10) / 2,
  },
  categoryText: {
    fontSize: 13,
    textAlign: "center",
    flexWrap: "wrap",
  },
  recipeListContent: {
    paddingBottom: SPACING,
  },
  dishCard: {
    width: "100%",
    marginBottom: SPACING,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  dishImage: {
    width: "100%",
    height: 200,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  dishInfo: {
    padding: SPACING,
  },
  dishName: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  dishFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  infoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  infoText: {
    fontSize: 13,
    marginLeft: 6,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  ratingText: {
    fontSize: 13,
    marginLeft: 4,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingSmallContainer: {
    paddingVertical: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    fontWeight: "600",
    fontSize: 14,
  },
  emptyContainer: {
    paddingVertical: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    marginTop: 10,
    textAlign: "center",
  },
});

export default DanhMuc;
