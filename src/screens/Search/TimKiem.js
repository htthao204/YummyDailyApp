import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
  // Image,
  ScrollView,
  Dimensions,
  Platform,
  RefreshControl,
  TouchableWithoutFeedback,
  ActivityIndicator,
  KeyboardAvoidingView,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import { useNavigation } from "@react-navigation/native";
import Header from "../../components/Header";
import Ionicons from "react-native-vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  fetchGetRecipeByCategory,
  getAllIngredients,
  searchRecipe,
  searchRecipeByIngredients,
  getPagedRecipes,
  getPagedIngredients,
} from "../../api/recipeApi";
import apiInstance from "../../api/apiInstance";
import { fetchPagedCategories } from "../../api/CategoryApi";
import { useTheme } from "../context/ThemeContext"; // Import useTheme
import { Image } from "expo-image";

const { width } = Dimensions.get("window");

const SearchScreen = () => {
  const navigation = useNavigation();
  const { theme } = useTheme(); // Use theme context
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [activeTab, setActiveTab] = useState("recipes");
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [recentSearches, setRecentSearches] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [displayedIngredients, setDisplayedIngredients] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Local state for recipes
  const [recipes, setRecipes] = useState([]);
  const [recipeLoading, setRecipeLoading] = useState(false);
  const [recipeError, setRecipeError] = useState(null);

  // Local state for ingredients
  const [ingredients, setIngredients] = useState([]);
  const [ingredientLoading, setIngredientLoading] = useState(false);
  const [ingredientError, setIngredientError] = useState(null);
  const [ingredientPage, setIngredientPage] = useState(0);
  const [ingredientTotalPages, setIngredientTotalPages] = useState(1);

  // Local state for categories
  const [categories, setCategories] = useState([]);
  const [categoryPage, setCategoryPage] = useState(0);
  const [hasMoreCategories, setHasMoreCategories] = useState(true);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);
  const [categoryError, setCategoryError] = useState(null);
  const [displayedCategories, setDisplayedCategories] = useState([]);

  const [showHeader, setShowHeader] = useState(true);

  // Lazy loading state
  const ITEMS_PER_PAGE = 10;

  // Reload categories function for retry
  const reloadCategories = async () => {
    setCategoryPage(0);
    setCategories([]);
    setHasMoreCategories(true);
    setCategoryError(null);
    setIsLoadingCategories(true);

    try {
      const data = await fetchPagedCategories(0, ITEMS_PER_PAGE);
      const newCategories = Array.isArray(data.content) ? data.content : [];
      console.log("Reloaded categories:", newCategories);
      setCategories(newCategories);
      setDisplayedCategories(newCategories.slice(0, ITEMS_PER_PAGE));
      setHasMoreCategories(data.last !== true);
      setCategoryPage(1);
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

  // Fetch categories
  useEffect(() => {
    const loadCategories = async () => {
      if (!hasMoreCategories || isLoadingCategories) return;
      setIsLoadingCategories(true);
      setCategoryError(null);

      try {
        const data = await fetchPagedCategories(categoryPage, ITEMS_PER_PAGE);
        const newCategories = Array.isArray(data.content) ? data.content : [];
        console.log("Danh mục trang", categoryPage, ":", newCategories);

        setCategories((prev) =>
          categoryPage === 0 ? newCategories : [...prev, ...newCategories]
        );
        setDisplayedCategories((prev) =>
          categoryPage === 0
            ? newCategories.slice(0, ITEMS_PER_PAGE)
            : [...prev, ...newCategories.slice(0, ITEMS_PER_PAGE)]
        );
        setHasMoreCategories(data.last !== true);
        setCategoryPage((prev) => prev + 1);
      } catch (error) {
        const errorMessage =
          error.response?.data?.message ||
          "Không thể tải danh mục. Vui lòng thử lại.";
        setCategoryError(errorMessage);
        console.error("Category fetch error:", errorMessage);
        Alert.alert("Lỗi", errorMessage);
      } finally {
        setIsLoadingCategories(false);
      }
    };
    loadCategories();
  }, [categoryPage, hasMoreCategories]);

  const fetchInitialIngredients = async () => {
    let uniqueIngredients = [];
    let currentPage = 0;
    let totalPages = 1;

    setIngredientLoading(true);
    setIngredientError(null);

    try {
      while (uniqueIngredients.length < 10 && currentPage < totalPages) {
        const data = await getPagedIngredients({
          page: currentPage,
          size: ITEMS_PER_PAGE,
        });
        uniqueIngredients = getUniqueIngredients([
          ...uniqueIngredients,
          ...data.content,
        ]);
        totalPages = data.totalPages;
        currentPage++;
      }

      setIngredients(uniqueIngredients);
      setDisplayedIngredients(uniqueIngredients.slice(0, 10));
      setIngredientTotalPages(totalPages);
      setIngredientPage(currentPage - 1);
    } catch (err) {
      setIngredientError("Không thể tải nguyên liệu. Vui lòng thử lại.");
    } finally {
      setIngredientLoading(false);
    }
  };

  // Fetch initial recipes, ingredients, and categories on mount
  useEffect(() => {
    const fetchInitialData = async () => {
      // Fetch recipes
      setRecipeLoading(true);
      setRecipeError(null);
      try {
        const data = await getPagedRecipes({
          page: 0,
          size: 10,
          sort: "generatedDate,desc",
          categoryId: null,
        });
        setRecipes(data.content);
      } catch (err) {
        setRecipeError("Không thể tải công thức. Vui lòng thử lại.");
      } finally {
        setRecipeLoading(false);
      }

      // Fetch ingredients
      await fetchInitialIngredients();

      // Fetch categories
      await reloadCategories();
    };

    fetchInitialData();
  }, []);

  const getUniqueIngredients = (ingredientsList) => {
    const seen = new Set();
    return ingredientsList.filter((item) => {
      const normalizedName = item.ingredientName.toLowerCase().trim();
      const isDuplicate = seen.has(normalizedName);
      seen.add(normalizedName);
      return !isDuplicate;
    });
  };

  // Load recent searches
  useEffect(() => {
    const loadRecentSearches = async () => {
      try {
        const storedSearches = await AsyncStorage.getItem("recentSearches");
        if (storedSearches) {
          setRecentSearches(JSON.parse(storedSearches));
        }
      } catch (error) {
        console.log("Error loading recent searches:", error);
      }
    };
    loadRecentSearches();
  }, []);

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      await Promise.all([
        // Refetch recent searches
        (async () => {
          try {
            const storedSearches = await AsyncStorage.getItem("recentSearches");
            if (storedSearches) {
              setRecentSearches(JSON.parse(storedSearches));
            }
          } catch (error) {
            console.log("Error loading recent searches:", error);
          }
        })(),
        // Refetch categories
        reloadCategories,
        // Refetch recipes
        (async () => {
          setRecipeLoading(true);
          setRecipeError(null);
          try {
            const data = await getPagedRecipes({
              page: 0,
              size: 5,
              sort: "generatedDate,desc",
              categoryId: null,
            });
            setRecipes(data.content);
          } catch (err) {
            setRecipeError("Không thể tải công thức. Vui lòng thử lại.");
          } finally {
            setRecipeLoading(false);
          }
        })(),
        // Refetch first page of ingredients
        fetchInitialIngredients,
      ]);
      setPage(1);
      setHasMore(true);
    } catch (error) {
      console.error("Refresh error:", error);
    } finally {
      setRefreshing(false);
    }
  };

  const handleSearchByIngredient = async (ingredientName) => {
    try {
      setIsSearching(true);
      setShowHeader(true);
      const response = await searchRecipeByIngredients(ingredientName);
      setSearchQuery(ingredientName);
      setSearchResults(response || []);
      Keyboard.dismiss();
      const updatedSearches = [
        ingredientName,
        ...recentSearches.filter(
          (item) => item.toLowerCase() !== ingredientName.toLowerCase()
        ),
      ].slice(0, 10);
      setRecentSearches(updatedSearches);
      await AsyncStorage.setItem(
        "recentSearches",
        JSON.stringify(updatedSearches)
      );
    } catch (error) {
      console.error("Search by ingredient error:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      (e) => setKeyboardHeight(0)
    );
    const keyboardDidHideListener = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      () => setKeyboardHeight(0)
    );
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const handleSearch = async (query) => {
    const keyword = (query ?? searchQuery).trim();
    if (!keyword || keyword.length < 2) {
      setShowHeader(true);
      setSearchResults([]);
      return;
    }

    try {
      setIsSearching(true);
      const params = { keyword, page: 1, limit: ITEMS_PER_PAGE };
      const response = await searchRecipe(params);
      setSearchResults(response || []);
      setPage(1);
      setHasMore(response.length === ITEMS_PER_PAGE);
      Keyboard.dismiss();

      const updatedSearches = [
        keyword,
        ...recentSearches.filter(
          (item) => item.toLowerCase() !== keyword.toLowerCase()
        ),
      ].slice(0, 10);
      setRecentSearches(updatedSearches);
      await AsyncStorage.setItem(
        "recentSearches",
        JSON.stringify(updatedSearches)
      );
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const loadMoreResults = useCallback(async () => {
    if (isSearching || !hasMore || !searchQuery.trim()) return;

    try {
      setIsSearching(true);
      const nextPage = page + 1;
      const params = {
        keyword: searchQuery,
        page: nextPage,
        limit: ITEMS_PER_PAGE,
      };
      const response = await searchRecipe(params);
      if (response.length > 0) {
        setSearchResults((prev) => [...prev, ...response]);
        setPage(nextPage);
        setHasMore(response.length === ITEMS_PER_PAGE);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Load more error:", error);
    } finally {
      setIsSearching(false);
    }
  }, [isSearching, hasMore, searchQuery, page]);

  const loadMoreIngredients = async () => {
    if (ingredientLoading || ingredientPage + 1 >= ingredientTotalPages) return;

    try {
      setIngredientLoading(true);
      const nextPage = ingredientPage + 1;
      const data = await getPagedIngredients({
        page: nextPage,
        size: ITEMS_PER_PAGE,
      });
      const newIngredients = getUniqueIngredients([
        ...ingredients,
        ...data.content,
      ]);
      setIngredients(newIngredients);
      setDisplayedIngredients(
        newIngredients.slice(0, displayedIngredients.length + 10)
      );
      setIngredientPage(nextPage);
      setIngredientTotalPages(data.totalPages);
    } catch (error) {
      setIngredientError("Không thể tải thêm nguyên liệu. Vui lòng thử lại.");
    } finally {
      setIngredientLoading(false);
    }
  };

  const clearRecentSearches = async () => {
    try {
      await AsyncStorage.removeItem("recentSearches");
      setRecentSearches([]);
    } catch (error) {
      console.log("Error clearing recent searches:", error);
    }
  };

  const renderPopularRecipe = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.popularRecipeCard,
        { backgroundColor: theme.cardBackground },
      ]}
            onPress={() =>
              navigation.navigate("DanhMuc", {
                screen: "ChiTietCongThuc",
                params: {
                  recipeId: String(item.recipeId.id || item.recipeId),
                  fromScreen: "TimKiem1",
                },
              })
            }
    >
      <Image
        source={
          item.recipeImage
            ? { uri: item.recipeImage }
            : require("../../../assets/placeholder.png")
        }
        style={styles.popularRecipeImage}
        cachePolicy="disk"
        contentFit="cover"
      />
      <Text style={[styles.popularRecipeName, { color: theme.text }]}>
        {item.recipeName}
      </Text>
      <Text style={[styles.popularRecipeTime, { color: theme.text }]}>
        {item.cookingTime} phút
      </Text>
    </TouchableOpacity>
  );

  const handleSearchByCategory = async (categoryId, categoryName) => {
    try {
      setIsSearching(true);
      setSearchQuery(categoryName);
      const response = await fetchGetRecipeByCategory(categoryId);
      console.log("category lay duoc hi:" + response);
      const safeResults = Array.isArray(response) ? response : [];
      setSearchResults(safeResults);
      setPage(1);
      setHasMore(safeResults.length === ITEMS_PER_PAGE);
      Keyboard.dismiss();

      const updatedSearches = [
        categoryName,
        ...recentSearches.filter(
          (item) => item.toLowerCase() !== categoryName.toLowerCase()
        ),
      ].slice(0, 10);
      setRecentSearches(updatedSearches);
      await AsyncStorage.setItem(
        "recentSearches",
        JSON.stringify(updatedSearches)
      );
    } catch (error) {
      console.error("Search by category error:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity
      style={styles.categoryItem}
      onPress={() => handleSearchByCategory(item.categoryId, item.categoryName)}
    >
      <Image
        source={
          item.categoryImage
            ? { uri: item.categoryImage }
            : require("../../../assets/placeholder.png")
        }
        style={styles.categoryImage}
        cachePolicy="disk"
        contentFit="cover"
      />
      <Text style={[styles.categoryText, { color: theme.text }]}>
        {item.categoryName}
      </Text>
    </TouchableOpacity>
  );

  const renderIngredientItem = ({ item }) => (
    <TouchableOpacity
      style={styles.ingredientItem}
      onPress={() => handleSearchByIngredient(item.ingredientName)}
    >
      <Image
        source={
          item.ingredientImage
            ? { uri: item.ingredientImage }
            : require("../../../assets/placeholder.png")
        }
        style={[styles.ingredientImage, { backgroundColor: theme.lightbg }]}
        cachePolicy="disk"
        contentFit="cover"
      />
      <Text
        style={[styles.ingredientText, { color: theme.text }]}
        numberOfLines={2}
      >
        {item.ingredientName}
      </Text>
    </TouchableOpacity>
  );

  const renderRecentSearchItem = ({ item, index }) => (
    <View
      style={[
        styles.recentSearchItemContainer,
        { borderBottomColor: theme.line },
      ]}
    >
      <TouchableOpacity
        style={styles.recentSearchItem}
        onPress={() => {
          setSearchQuery(item);
          setIsSearchFocused(false);
          handleSearch(item);
        }}
      >
        <Icon name="history" size={16} color={theme.text} />
        <Text style={[styles.recentSearchText, { color: theme.text }]}>
          {item}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => removeRecentSearch(index)}
        style={styles.deleteSearchButton}
      >
        <Ionicons name="close" size={16} color={theme.text} />
      </TouchableOpacity>
    </View>
  );

  const removeRecentSearch = async (index) => {
    const newSearches = [...recentSearches];
    newSearches.splice(index, 1);
    setRecentSearches(newSearches);
    await AsyncStorage.setItem("recentSearches", JSON.stringify(newSearches));
  };

  const renderSearchResult = ({ item }) => (
    <TouchableOpacity
      style={[styles.resultItem, { backgroundColor: theme.cardBackground }]}
 onPress={() =>
              navigation.navigate("DanhMuc", {
                screen: "ChiTietCongThuc",
                params: {
                  recipeId: String(item.recipeId.id || item.recipeId),
                  fromScreen: "TimKiem2",
                },
              })
            }
    >
      <Image
        source={
          item.recipeImage
            ? { uri: item.recipeImage }
            : require("../../../assets/placeholder.png")
        }
        style={styles.resultImage}
        cachePolicy="disk"
        contentFit="cover"
      />
      <View style={styles.resultInfo}>
        <Text style={[styles.resultName, { color: theme.text }]}>
          {item.recipeName}
        </Text>
        <View style={styles.recipeMeta}>
          <Ionicons name="time-outline" size={12} color={theme.text} />
          <Text style={[styles.resultTime, { color: theme.text }]}>
            {item.cookingTime} phút
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const searchSuggestions = [
    "Thịt nướng",
    "Bánh mì muối ớt",
    "Bún",
    "Món ăn đường phố",
    "Tôm",
    "Cá nướng",
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {showHeader && (
        <Header
          title={"Tìm kiếm công thức"}
          showBackButton={searchResults.length > 0 || searchQuery.trim() !== ""}
          onBackPress={() => {
            setSearchResults([]);
            setSearchQuery("");
            setIsSearchFocused(false);
          }}
          showMenuButton={
            searchResults.length === 0 && searchQuery.trim() === ""
          }
        />
      )}

      <View
        style={[
          styles.searchContainer,
          {
            backgroundColor: theme.cardBackground,
            borderBottomColor: theme.line,
            backgroundColor: theme.background,
          },
        ]}
      >
        {(isSearchFocused || searchResults.length > 0) && (
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => {
              setSearchQuery("");
              setIsSearchFocused(false);
              setSearchResults([]);
              setShowHeader(true);
              Keyboard.dismiss();
            }}
          >
            <Ionicons name="chevron-back" size={35} color={theme.text} />
          </TouchableOpacity>
        )}
        <View
          style={[
            styles.searchBar,
            {
              borderColor: theme.text,
              borderWidth: 1,
              borderRadius: 50,
              backgroundColor: theme.cardBackground,
            },
            isSearchFocused && { borderColor: theme.primary },
          ]}
        >
          <Ionicons
            name="search"
            size={20}
            color={isSearchFocused ? theme.primary : theme.text}
          />
          <TextInput
            placeholder="Tìm kiếm công thức..."
            placeholderTextColor={theme.input}
            style={[styles.searchInput, { color: theme.text }]}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={() => handleSearch()}
            onFocus={() => {
              setIsSearchFocused(true);
              setShowHeader(true);
            }}
            onBlur={() => {
              if (searchResults.length === 0) {
                setShowHeader(true);
              }
            }}
            returnKeyType="search"
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={20} color={theme.text} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {isSearching ? (
        <View
          style={[
            styles.loadingContainer,
            { backgroundColor: theme.background },
          ]}
        >
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={[styles.loadingText, { color: theme.text }]}>
            Đang tìm kiếm...
          </Text>
        </View>
      ) : searchResults.length > 0 ? (
        <ScrollView
          style={[styles.content, { backgroundColor: theme.background }]}
        >
          <View
            style={[
              styles.resultsHeader,
              {
                backgroundColor: theme.cardBackground,
                borderBottomColor: theme.line,
              },
            ]}
          >
            <Text style={[styles.resultsTitle, { color: theme.text }]}>
              Kết quả cho "{searchQuery}"
            </Text>
            <Text style={[styles.resultsCount, { color: theme.text }]}>
              {searchResults.length} công thức được tìm thấy
            </Text>
          </View>
          <FlatList
            data={searchResults}
            renderItem={renderSearchResult}
            keyExtractor={(item) => item.recipeId.toString()}
            scrollEnabled={false}
            contentContainerStyle={styles.resultsList}
            onEndReached={loadMoreResults}
            onEndReachedThreshold={0.5}
            ListFooterComponent={
              hasMore ? (
                <ActivityIndicator size="small" color={theme.primary} />
              ) : null
            }
          />
        </ScrollView>
      ) : searchQuery.trim() !== "" && searchQuery.trim().length >= 2 ? (
        <ScrollView
          style={[styles.searchContent, { backgroundColor: theme.background }]}
          contentContainerStyle={styles.noResultsContainer}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[theme.primary]}
              tintColor={theme.primary}
            />
          }
        >
          <Text style={[styles.noResultsTitle, { color: theme.text }]}>
            Không tìm thấy kết quả
          </Text>
          <Text style={[styles.noResultsText, { color: theme.text }]}>
            Không có công thức nào phù hợp với "{searchQuery}"
          </Text>
          <View style={styles.suggestionsContainer}>
            <Text style={[styles.suggestionTitle, { color: theme.text }]}>
              Bạn có thể thử:
            </Text>
            <View style={styles.suggestionTags}>
              {["Món chay", "Món nhanh", "Món Việt"].map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.suggestionTag,
                    { backgroundColor: theme.lightbg },
                  ]}
                  onPress={() => {
                    setSearchQuery(item);
                    handleSearch();
                  }}
                >
                  <Text
                    style={[styles.suggestionTagText, { color: theme.primary }]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <TouchableOpacity
            style={[
              styles.searchAgainButton,
              { backgroundColor: theme.primary },
            ]}
            onPress={() => setSearchQuery("")}
          >
            <Text style={[styles.searchAgainText, { color: theme.white }]}>
              Thử từ khóa khác
            </Text>
          </TouchableOpacity>
        </ScrollView>
      ) : isSearchFocused ? (
        <ScrollView
          style={[styles.searchContent, { backgroundColor: theme.background }]}
          keyboardShouldPersistTaps="handled"
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[theme.primary]}
              tintColor={theme.primary}
            />
          }
        >
          {searchQuery ? null : (
            <>
              <View style={styles.recentSearchesHeader}>
                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                  Tìm kiếm gần đây
                </Text>
                {recentSearches.length > 0 && (
                  <TouchableOpacity onPress={clearRecentSearches}>
                    <Text
                      style={[styles.clearAllText, { color: theme.primary }]}
                    >
                      Xóa tất cả
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
              <FlatList
                data={recentSearches}
                renderItem={renderRecentSearchItem}
                keyExtractor={(item, index) => index.toString()}
                scrollEnabled={false}
                contentContainerStyle={styles.recentSearchesList}
              />
            </>
          )}
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Gợi ý tìm kiếm
          </Text>
          <FlatList
            data={searchSuggestions}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.suggestionItem,
                  { borderBottomColor: theme.line },
                ]}
                onPress={() => {
                  setSearchQuery(item);
                  setIsSearchFocused(false);
                  setShowHeader(true);
                  handleSearch(item);
                }}
              >
                <Ionicons name="search" size={16} color={theme.text} />
                <Text style={[styles.suggestionText, { color: theme.text }]}>
                  {item}
                </Text>
              </TouchableOpacity>
            )}
            keyExtractor={(item, index) => index.toString()}
            scrollEnabled={false}
            contentContainerStyle={styles.suggestionsList}
          />
        </ScrollView>
      ) : (
        <ScrollView
          style={[styles.content, { backgroundColor: theme.background }]}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[theme.primary]}
              tintColor={theme.primary}
            />
          }
        >
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Công thức nổi bật
          </Text>
          {recipeLoading ? (
            <ActivityIndicator size="large" color={theme.primary} />
          ) : recipeError ? (
            <Text style={[styles.errorText, { color: theme.text }]}>
              {recipeError}
            </Text>
          ) : (
            <FlatList
              horizontal
              data={recipes.slice(-5)}
              renderItem={renderPopularRecipe}
              keyExtractor={(item) => item.recipeId.toString()}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.popularRecipesList}
            />
          )}

          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Nguyên liệu phổ biến
          </Text>
          {ingredientLoading && ingredients.length === 0 ? (
            <ActivityIndicator size="large" color={theme.primary} />
          ) : ingredientError ? (
            <Text style={[styles.errorText, { color: theme.text }]}>
              {ingredientError}
            </Text>
          ) : (
            <FlatList
              data={displayedIngredients}
              renderItem={renderIngredientItem}
              keyExtractor={(item) => item.ingredientId.toString()}
              numColumns={5}
              scrollEnabled={false}
              columnWrapperStyle={styles.ingredientWrapper}
              contentContainerStyle={styles.ingredientList}
            />
          )}
          {displayedIngredients.length < ingredients.length ||
          ingredientPage + 1 < ingredientTotalPages ? (
            <TouchableOpacity
              onPress={loadMoreIngredients}
              style={[
                styles.viewMoreButton,
                { backgroundColor: theme.primary },
              ]}
            >
              <Text style={[styles.viewMoreText, { color: theme.white }]}>
                Xem thêm
              </Text>
            </TouchableOpacity>
          ) : null}

          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Danh mục
          </Text>
          {isLoadingCategories ? (
            <ActivityIndicator size="large" color={theme.primary} />
          ) : categoryError ? (
            <View style={styles.errorContainer}>
              <Text style={[styles.errorText, { color: theme.text }]}>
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
          ) : displayedCategories.length > 0 ? (
            <FlatList
              data={displayedCategories}
              renderItem={renderCategoryItem}
              keyExtractor={(item) => item.categoryId.toString()}
              numColumns={5}
              scrollEnabled={false}
              columnWrapperStyle={styles.categoriesWrapper}
              contentContainerStyle={styles.categoriesList}
              onEndReached={() => {
                const nextItems = categories.slice(
                  displayedCategories.length,
                  displayedCategories.length + ITEMS_PER_PAGE
                );
                if (nextItems.length > 0) {
                  setDisplayedCategories((prev) => [...prev, ...nextItems]);
                }
              }}
              onEndReachedThreshold={0.5}
              ListFooterComponent={
                displayedCategories.length < categories.length ? (
                  <ActivityIndicator size="small" color={theme.primary} />
                ) : null
              }
            />
          ) : (
            <Text style={[styles.noCategoriesText, { color: theme.text }]}>
              Chưa có danh mục
            </Text>
          )}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 70,
  },
  searchContainer: {
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  backButton: {
    justifyContent: "center",
    alignItems: "center",
  },
  searchBar: {
    flexDirection: "row",
    flex: 7,
    alignItems: "center",
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 50,
    borderWidth: 1,
    borderColor: "transparent",
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    height: "100%",
    marginLeft: 10,
  },
  content: {
    flex: 1,
  },
  searchContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  recentSearchesHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  clearAllText: {
    fontSize: 14,
  },
  popularRecipesList: {
    paddingLeft: 16,
    paddingBottom: 16,
  },
  popularRecipeCard: {
    width: 160,
    marginRight: 12,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  popularRecipeImage: {
    width: "100%",
    height: 120,
    resizeMode: "cover",
  },
  popularRecipeName: {
    fontSize: 15,
    fontWeight: "600",
    margin: 8,
  },
  popularRecipeTime: {
    fontSize: 13,
    marginHorizontal: 8,
    marginBottom: 8,
  },
  ingredientWrapper: {
    justifyContent: "space-between",
  },
  ingredientList: {
    paddingBottom: 16,
  },
  ingredientItem: {
    width: (width - 48) / 5,
    alignItems: "center",
    marginBottom: 12,
    padding: 4,
  },
  ingredientImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    resizeMode: "cover",
    marginBottom: 4,
  },
  ingredientText: {
    fontSize: 12,
    fontWeight: "500",
    textAlign: "center",
  },
  categoriesList: {
    paddingHorizontal: 16,
    paddingBottom: 90,
  },
  categoriesWrapper: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
  categoryItem: {
    width: (width - 48) / 5,
    marginBottom: 12,
  },
  categoryImage: {
    width: "100%",
    height: 70,
    borderRadius: 12,
    resizeMode: "cover",
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "500",
    textAlign: "center",
  },
  recentSearchesList: {
    paddingBottom: 8,
  },
  recentSearchItemContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  recentSearchItem: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  recentSearchText: {
    fontSize: 16,
    marginLeft: 12,
  },
  deleteSearchButton: {
    padding: 8,
  },
  suggestionsList: {
    paddingBottom: 8,
    marginBottom: 300,
  },
  suggestionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  suggestionText: {
    fontSize: 16,
    marginLeft: 12,
  },
  resultsHeader: {
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  resultsCount: {
    fontSize: 14,
    marginTop: 4,
  },
  resultsList: {
    padding: 16,
  },
  resultItem: {
    flexDirection: "row",
    borderRadius: 12,
    marginBottom: 12,
    padding: 12,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  resultImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    resizeMode: "cover",
  },
  resultInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },
  resultName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  resultTime: {
    fontSize: 13,
    marginLeft: 4,
  },
  recipeMeta: {
    flexDirection: "row",
    alignItems: "center",
  },
  noResultsContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    paddingTop: 50,
  },
  noResultsTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  noResultsText: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    maxWidth: "80%",
  },
  searchAgainButton: {
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 20,
  },
  searchAgainText: {
    fontWeight: "600",
    fontSize: 16,
  },
  suggestionsContainer: {
    marginVertical: 15,
    alignItems: "center",
  },
  suggestionTitle: {
    marginBottom: 10,
  },
  suggestionTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  suggestionTag: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    margin: 5,
  },
  suggestionTagText: {
    fontWeight: "500",
  },
  errorText: {
    fontSize: 16,
    textAlign: "center",
    marginVertical: 20,
  },
  errorContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  retryButtonText: {
    fontWeight: "600",
    fontSize: 14,
  },
  noCategoriesText: {
    fontSize: 16,
    textAlign: "center",
    marginVertical: 20,
  },
  viewMoreButton: {
    alignSelf: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginVertical: 10,
  },
  viewMoreText: {
    fontSize: 14,
    fontWeight: "600",
  },
});

export default SearchScreen;
