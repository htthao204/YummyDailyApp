import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "react-native-vector-icons/MaterialIcons";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useTheme } from "../context/ThemeContext"; // Import ThemeContext
import { fetchGetAllUsers } from "../../api/userApi.js";
import { getPagedRecipes } from "../../api/recipeApi.js";
import { getAllRatingsPaged } from "../../api/ratingApi.js";
import { fetchPagedCategories } from "../../api/CategoryApi.js";
import Header from "../../components/Header.js";
import { Image } from "expo-image";

const AdminTrangChu = ({ navigation }) => {
  const { theme } = useTheme(); // Sử dụng ThemeContext
  const [users, setUsers] = useState([]);
  const [userQuantity, setUserQuantity] = useState(0);
  const [recipes, setRecipes] = useState([]);
  const [recipeQuantity, setRecipeQuantity] = useState(0);
  const [recipePending, setRecipePending] = useState([]);
  const [categoryQuantity, setCategoryQuantity] = useState(0);
  const [ratingsData, setRatingsData] = useState([]);
  const [ratingQuantity, setRatingQuantity] = useState(0);
  const [loading, setLoading] = useState(true);
  const [pendingPage, setPendingPage] = useState(0);
  const [hasMorePending, setHasMorePending] = useState(true);
  const [ratingsPage, setRatingsPage] = useState(0);
  const PAGE_SIZE = 10;
  const RATINGS_PAGE_SIZE = 5;

  // Fetch all data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch users
        const usersData = await fetchGetAllUsers();
        if (Array.isArray(usersData)) {
          setUsers(usersData);
          setUserQuantity(usersData.length);
        }

        // Fetch all recipes
        const recipesData = await getPagedRecipes({
          page: 0,
          size: PAGE_SIZE,
          sort: "generatedDate,desc",
          categoryId: null,
        });
        if (recipesData?.content) {
          setRecipes(recipesData.content);
          setRecipeQuantity(
            recipesData.totalElements || recipesData.content.length
          );
        }

        // Fetch pending recipes
        const pendingRecipesData = await getPagedRecipes({
          page: pendingPage,
          size: PAGE_SIZE,
          sort: "generatedDate,desc",
          categoryId: null,
          state: "PENDING",
        });
        if (pendingRecipesData?.content) {
          setRecipePending(pendingRecipesData.content);
          setHasMorePending(!pendingRecipesData.last);
        }

        // Fetch categories
        const categoriesData = await fetchPagedCategories(0, PAGE_SIZE);
        if (categoriesData?.content) {
          setCategoryQuantity(
            categoriesData.totalElements || categoriesData.content.length
          );
        }

        // Fetch ratings
        const ratingsResponse = await getAllRatingsPaged({
          page: ratingsPage,
          size: RATINGS_PAGE_SIZE,
        });
        if (ratingsResponse?.content) {
          setRatingsData((prev) =>
            ratingsPage === 0
              ? ratingsResponse.content
              : [...prev, ...ratingsResponse.content]
          );
          setRatingQuantity(
            ratingsResponse.totalElements || ratingsResponse.content.length
          );
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        Alert.alert("Lỗi", "Không thể tải dữ liệu. Vui lòng thử lại.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [pendingPage, ratingsPage]);

  // Load more ratings
  const loadMoreRatings = () => {
    if (!loading && ratingsData.length < ratingQuantity) {
      setRatingsPage((prev) => prev + 1);
    }
  };

  // Stats data with theme colors
  const statsData = [
    {
      id: 1,
      title: "Tổng công thức",
      value: recipeQuantity,
      icon: "restaurant",
      colors: [theme.primary, `${theme.primary}90`], // Gradient từ theme
    },
    {
      id: 2,
      title: "Tổng người dùng",
      value: userQuantity,
      icon: "people",
      colors: [theme.secondary, `${theme.secondary}90`],
    },
    {
      id: 3,
      title: "Tổng danh mục",
      value: categoryQuantity,
      icon: "category",
      colors: [theme.warning, `${theme.warning}90`],
    },
    {
      id: 4,
      title: "Đánh giá mới",
      value: ratingQuantity,
      icon: "star",
      colors: [theme.success, `${theme.success}90`],
    },
  ];

  // Stat Card Component
  const StatCard = ({ item }) => (
    <LinearGradient
      colors={item.colors}
      style={styles.statCard}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View
        style={[
          styles.statIconContainer,
          { backgroundColor: theme.iconBackground },
        ]}
      >
        <Icon name={item.icon} size={24} color={theme.white} />
      </View>
      <Text style={[styles.statValue, { color: theme.white }]}>
        {item.value}
      </Text>
      <Text style={[styles.statTitle, { color: theme.white }]}>
        {item.title}
      </Text>
    </LinearGradient>
  );

  // Recipe Card Component
  const RecipeCard = ({ recipe }) => (
    <TouchableOpacity
      style={[styles.recipeCard, { backgroundColor: theme.cardBackground }]}
      onPress={() =>
        navigation.navigate("RecipeDetail", { recipeId: recipe.recipeId })
      }
    >
      <Image
        source={
          recipe.recipeImage
            ? { uri: recipe.recipeImage }
            : require("../../../assets/placeholder.png")
        }
        style={styles.recipeImage}
        contentFit="cover"
        cachePolicy="disk"
      />
      <View style={styles.recipeContent}>
        <Text
          style={[styles.recipeName, { color: theme.text }]}
          numberOfLines={1}
        >
          {recipe.recipeName}
        </Text>
        <View style={styles.recipeMeta}>
          <Icon name="access-time" size={14} color={theme.input} />
          <Text style={[styles.recipeText, { color: theme.input }]}>
            {recipe.cookingTime} phút
          </Text>
          <View
            style={[styles.pendingBadge, { backgroundColor: theme.warning }]}
          >
            <Text style={[styles.pendingBadgeText, { color: theme.white }]}>
              CHỜ DUYỆT
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.recipeActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="check" size={20} color={theme.success} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="edit" size={20} color={theme.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="delete" size={20} color={theme.error} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  // Rating Card Component
  const RatingCard = ({ rating }) => (
    <View
      style={[styles.ratingCard, { backgroundColor: theme.cardBackground }]}
    >
      <View style={styles.ratingHeader}>
        <Text style={[styles.ratingUser, { color: theme.text }]}>
          {rating.user.username || "Ẩn danh"}
        </Text>
        <View style={styles.ratingScore}>
          <Ionicons name="star" size={16} color={theme.primary} />
          <Text style={[styles.ratingScoreText, { color: theme.primary }]}>
            {rating.ratingScore.toFixed(1)}
          </Text>
        </View>
      </View>
      <Text
        style={[styles.ratingDescription, { color: theme.input }]}
        numberOfLines={2}
      >
        {rating.description || "Không có mô tả"}
      </Text>
      <Text style={[styles.ratingRecipe, { color: theme.input }]}>
        Công thức: {rating.ratingId || "Không xác định"}
      </Text>
      <Text style={[styles.ratingDate, { color: theme.input }]}>
        {new Date(rating.date).toLocaleDateString("vi-VN")}
      </Text>
      <View style={styles.ratingActions}>
        <TouchableOpacity
          style={[
            styles.ratingButton,
            { backgroundColor: theme.inputBackground },
          ]}
        >
          <Icon name="visibility-off" size={16} color={theme.input} />
          <Text style={[styles.ratingButtonText, { color: theme.input }]}>
            Ẩn
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.ratingButton, { backgroundColor: theme.warningLight }]}
        >
          <Icon name="warning" size={16} color={theme.error} />
          <Text style={[styles.ratingButtonText, { color: theme.error }]}>
            Cảnh cáo
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Handle "See All" for pending recipes
  const handleSeeAllRecipe = () => {
    console.log("Received recipes:", recipePending);
    navigation.navigate("DuyetCongThuc", { recipePending });
  };

  // Data structure for FlatList
  const flatListData = [
    { type: "stats", key: "stats" },
    { type: "pendingRecipes", key: "pendingRecipes" },
    { type: "ratingsHeader", key: "ratingsHeader" },
    ...(ratingsData.length > 0
      ? ratingsData.map((rating) => ({
          type: "rating",
          key: rating.ratingId.toString(),
          data: rating,
        }))
      : [{ type: "emptyRatings", key: "emptyRatings" }]),
    { type: "addButton", key: "addButton" },
  ];

  // Render item for FlatList
  const renderItem = ({ item }) => {
    switch (item.type) {
      case "stats":
        return (
          <View style={styles.statsContainer}>
            {statsData.map((stat) => (
              <StatCard key={stat.id} item={stat} />
            ))}
          </View>
        );
      case "pendingRecipes":
        return (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Công thức chờ duyệt
              </Text>
              <TouchableOpacity onPress={handleSeeAllRecipe}>
                <Text style={[styles.sectionLink, { color: theme.primary }]}>
                  Xem tất cả ({recipePending.length})
                </Text>
              </TouchableOpacity>
            </View>
            {recipePending.length > 0 ? (
              <FlatList
                horizontal
                data={recipePending.slice(0, 3)}
                keyExtractor={(recipe) => recipe.recipeId.toString()}
                contentContainerStyle={styles.recipeList}
                renderItem={({ item }) => <RecipeCard recipe={item} />}
                showsHorizontalScrollIndicator={false}
              />
            ) : (
              <View
                style={[
                  styles.emptyContainer,
                  { backgroundColor: theme.cardBackground },
                ]}
              >
                <Ionicons
                  name="checkmark-done"
                  size={32}
                  color={theme.primary}
                />
                <Text style={[styles.emptyText, { color: theme.input }]}>
                  Không có công thức chờ duyệt
                </Text>
              </View>
            )}
          </View>
        );
      case "ratingsHeader":
        return (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Đánh giá mới
              </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate("QuanLyDanhGia")}
              >
                <Text style={[styles.sectionLink, { color: theme.primary }]}>
                  Quản lý đánh giá
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      case "rating":
        return <RatingCard rating={item.data} />;
      case "emptyRatings":
        return (
          <Text style={[styles.emptyText, { color: theme.input }]}>
            Không có đánh giá nào
          </Text>
        );
      case "addButton":
        return (
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate("ThemCongThuc")}
          >
            <LinearGradient
              colors={[theme.primary, theme.secondary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.addButtonGradient}
            >
              <Icon name="add" size={24} color={theme.white} />
              <Text style={[styles.addButtonText, { color: theme.white }]}>
                Thêm công thức mới
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        );
      default:
        return null;
    }
  };

  // Loading state
  if (loading && ratingsPage === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header
        title={"Trang chủ"}
        showMenuButton={true}
        showBackButton={false}
      />
      <FlatList
        data={flatListData}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        onEndReached={loadMoreRatings}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading && <ActivityIndicator size="small" color={theme.primary} />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    marginTop: 20,
    marginBottom: 10,
  },
  statCard: {
    width: "48%",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 5,
  },
  statTitle: {
    fontSize: 14,
    opacity: 0.9,
  },
  section: {
    marginHorizontal: 15,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  sectionLink: {
    fontWeight: "500",
    fontSize: 14,
  },
  recipeList: {
    paddingBottom: 10,
  },
  recipeCard: {
    width: 250,
    borderRadius: 12,
    marginRight: 15,
    padding: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  recipeImage: {
    width: "100%",
    height: 120,
    borderRadius: 8,
    marginBottom: 10,
  },
  recipeContent: {
    flex: 1,
  },
  recipeName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  recipeMeta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  recipeText: {
    fontSize: 14,
    marginLeft: 5,
  },
  pendingBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  pendingBadgeText: {
    fontSize: 12,
    fontWeight: "bold",
  },
  recipeActions: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
  },
  actionButton: {
    padding: 5,
  },
  ratingCard: {
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    marginHorizontal: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  ratingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  ratingUser: {
    fontSize: 16,
    fontWeight: "600",
  },
  ratingScore: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingScoreText: {
    fontSize: 14,
    fontWeight: "600",
  },
  ratingButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  ratingDescription: {
    fontSize: 14,
    marginBottom: 8,
  },
  ratingRecipe: {
    fontSize: 12,
    fontStyle: "italic",
  },
  ratingDate: {
    fontSize: 12,
    marginBottom: 8,
  },
  ratingActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  ratingButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },
  emptyContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    borderRadius: 12,
    elevation: 1,
  },
  emptyText: {
    marginLeft: 10,
    fontSize: 16,
    textAlign: "center",
    padding: 20,
    marginHorizontal: 15,
  },
  addButton: {
    marginHorizontal: 15,
    marginBottom: 100,
    borderRadius: 12,
    elevation: 2,
  },
  addButtonGradient: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
    borderRadius: 12,
  },
  addButtonText: {
    fontWeight: "600",
    marginLeft: 10,
    fontSize: 16,
  },
});

export default AdminTrangChu;
