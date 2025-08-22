import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  // Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  ActivityIndicator,
  Animated,
  ScrollView,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useRoute } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import color from "../../utils/color";
import { useRecipes } from "../context/RecipeContext";
import { Image } from 'expo-image';

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.8;
const SPACING = 16;

const ChiTietDanhMuc = ({ navigation }) => {
  const route = useRoute();
  const { categoryId, categoryName } = route.params;
  const {
    recipes,
    loading: recipeLoading,
    error: recipeError,
    reloadRecipes,
  } = useRecipes();

  const [loading, setLoading] = useState(true);
  const scrollX = useRef(new Animated.Value(0)).current;

  // Lọc công thức theo danh mục từ RecipeContext
  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => recipe.categoryId === categoryId);
  }, [recipes, categoryId]);

  useEffect(() => {
    // Đợi RecipeContext tải xong dữ liệu
    if (!recipeLoading) {
      setLoading(false);
    }
  }, [recipeLoading]);

  const handleRecipeDetail = (recipe) => {
    navigation.navigate("ChiTietCongThuc", { recipeId: recipe.recipeId });
  };

  const renderFeaturedItem = ({ item, index }) => {
    const inputRange = [
      (index - 1) * CARD_WIDTH,
      index * CARD_WIDTH,
      (index + 1) * CARD_WIDTH,
    ];

    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.9, 1, 0.9],
      extrapolate: "clamp",
    });

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0.6, 1, 0.6],
      extrapolate: "clamp",
    });

    // Màu sắc độ khó
    let difficultyColor = "#4CAF50"; // Xanh lá - Dễ
    if (item.difficulty === "Trung bình") difficultyColor = "#FFA500"; // Cam
    if (item.difficulty === "Khó") difficultyColor = "#F44336"; // Đỏ

    return (
      <TouchableOpacity
        onPress={() => handleRecipeDetail(item)}
        activeOpacity={0.9}
      >
        <Animated.View
          style={[styles.featuredCard, { transform: [{ scale }], opacity }]}
        >
          <Image
            source={
              item.recipeImage
                ? { uri: item.recipeImage }
                : require("../../../assets/placeholder.png")
            }
            style={styles.featuredImage}
            cachePolicy="disk"
            contentFit="cover"
          />

          {/* Gradient overlay */}
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.8)"]}
            style={styles.gradientOverlay}
            start={{ x: 0.5, y: 0.3 }}
            end={{ x: 0.5, y: 1 }}
          />

          {/* Favorite icon */}
          <TouchableOpacity style={styles.heartIconFeatured}>
            <Ionicons
              name={item.isFavorite ? "heart" : "heart-outline"}
              size={24}
              color={item.isFavorite ? "#FF6B6B" : "rgba(255,255,255,0.8)"}
            />
          </TouchableOpacity>

          <View style={styles.featuredContent}>
            <Text style={styles.featuredTitle}>{item.recipeName}</Text>

            <View style={styles.featuredDetails}>
              <View style={styles.detailBadge}>
                <Ionicons name="time-outline" size={14} color="#fff" />
                <Text style={styles.detailText}>
                  {item.cookingTime || "30"} phút
                </Text>
              </View>

              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={14} color="#FFD700" />
                <Text style={styles.ratingText}>{item.rating || "4.5"}</Text>
              </View>
            </View>

            {/* Difficulty badge */}
            <View
              style={[
                styles.difficultyContainer,
                { backgroundColor: difficultyColor },
              ]}
            >
              <Ionicons name="flame" size={12} color="white" />
              <Text style={styles.difficultyText}>
                {item.difficulty || "Dễ"}
              </Text>
            </View>
          </View>
        </Animated.View>
      </TouchableOpacity>
    );
  };

  const renderRecipeItem = ({ item }) => {
    // Xác định màu sắc dựa trên độ khó
    let difficultyColor = "#4CAF50"; // Mặc định là dễ (xanh lá)
    if (item.difficulty === "Trung bình") difficultyColor = "#FFA500"; // Vàng
    if (item.difficulty === "Khó") difficultyColor = "#F44336"; // Đỏ

    return (
      <TouchableOpacity
        style={styles.dishCard}
        activeOpacity={0.8}
        onPress={() => handleRecipeDetail(item)}
      >
        <View style={styles.dishImageContainer}>
          <Image
            source={
              item.recipeImage
                ? { uri: item.recipeImage }
                : require("../../../assets/placeholder.png")
            }
            style={styles.dishImage}
            cachePolicy="disk"
            contentFit="cover"
          />

          {/* Favorite icon */}
          <TouchableOpacity style={styles.heartIcon}>
            <Ionicons
              name={item.isFavorite ? "heart" : "heart-outline"}
              size={20}
              color={item.isFavorite ? "#FF6B6B" : "rgba(255,255,255,0.8)"}
            />
          </TouchableOpacity>

          {/* Difficulty badge */}
          <View
            style={[
              styles.difficultyContainer,
              { backgroundColor: difficultyColor },
            ]}
          >
            <Ionicons name="flame" size={12} color="white" />
            <Text style={styles.difficultyText}>{item.difficulty || "Dễ"}</Text>
          </View>
        </View>

        <View style={styles.dishInfo}>
          <Text style={styles.dishName} numberOfLines={1}>
            {item.recipeName}
          </Text>

          <View style={styles.dishMetaContainer}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={14} color="#666" />
              <Text style={styles.metaText}>
                {item.cookingTime || "30"} phút
              </Text>
            </View>

            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.ratingText}>{item.rating || "4.5"}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading || recipeLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={color.mainColor} />
      </View>
    );
  }

  if (recipeError) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={50} color="#FF6B6B" />
        <Text style={styles.errorText}>{recipeError}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={reloadRecipes}>
          <Text style={styles.retryText}>Thử lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (filteredRecipes.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="sad-outline" size={50} color="#888" />
        <Text style={styles.emptyText}>
          Không có công thức nào trong danh mục này
        </Text>
        <TouchableOpacity
          style={styles.backButtonEmpty}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>Quay lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[color.mainColor, "#FF8E8E"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={28} color="white" />
          </TouchableOpacity>

          <View style={styles.headerText}>
            <Text style={styles.categoryTitle}>{categoryName}</Text>
            <Text style={styles.recipeCount}>
              {filteredRecipes.length} công thức
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Featured Recipes Carousel */}
        {filteredRecipes.length > 0 && (
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Ionicons
                name="star"
                size={20}
                color={color.mainColor}
                style={styles.sectionIcon}
              />
              <Text style={styles.sectionTitle}>Món nổi bật</Text>
            </View>

            <Animated.FlatList
              data={filteredRecipes.slice(0, 5)}
              horizontal
              showsHorizontalScrollIndicator={false}
              snapToInterval={CARD_WIDTH + SPACING}
              decelerationRate="fast"
              onScroll={Animated.event(
                [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                { useNativeDriver: true }
              )}
              contentContainerStyle={styles.carouselContent}
              renderItem={renderFeaturedItem}
              keyExtractor={(item) => `featured-${item.recipeId}`}
            />
          </View>
        )}

        {/* All Recipes Grid */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Ionicons
              name="restaurant"
              size={20}
              color={color.mainColor}
              style={styles.sectionIcon}
            />
            <Text style={styles.sectionTitle}>Tất cả công thức</Text>
          </View>

          <FlatList
            data={filteredRecipes}
            renderItem={renderRecipeItem}
            keyExtractor={(item) => `recipe-${item.recipeId}`}
            numColumns={2}
            columnWrapperStyle={styles.columnWrapper}
            scrollEnabled={false}
            contentContainerStyle={styles.gridContent}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f8f8f8",
  },
  errorText: {
    color: "#FF6B6B",
    fontSize: 16,
    textAlign: "center",
    marginVertical: 20,
  },
  retryButton: {
    backgroundColor: "#FF6B6B",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  retryText: {
    color: "#fff",
    fontWeight: "bold",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f8f8f8",
  },
  emptyText: {
    color: "#888",
    fontSize: 16,
    textAlign: "center",
    marginVertical: 20,
  },
  backButtonEmpty: {
    backgroundColor: color.mainColor,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  backText: {
    color: "#fff",
    fontWeight: "bold",
  },
  header: {
    paddingTop: 50,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 10,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  headerText: {
    flex: 1,
    marginLeft: 15,
  },
  categoryTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  recipeCount: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    marginTop: 5,
  },
  content: {
    flex: 1,
    paddingTop: 10,
  },
  sectionContainer: {
    marginBottom: 20,
    paddingHorizontal: 15,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    paddingVertical: 5,
    borderBottomWidth: 2,
    borderBottomColor: color.mainColor,
  },
  sectionIcon: {
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  carouselContent: {
    paddingLeft: 5,
    paddingRight: 15,
  },
  featuredCard: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 0.8,
    marginRight: SPACING,
    borderRadius: 15,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  featuredImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  gradientOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "60%",
  },
  heartIconFeatured: {
    position: "absolute",
    top: 15,
    right: 15,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 20,
    padding: 6,
    zIndex: 2,
  },
  featuredContent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 10,
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  featuredDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  detailBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  detailText: {
    fontSize: 12,
    color: "#fff",
    marginLeft: 5,
    fontWeight: "500",
  },
  difficultyContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    position: "absolute",
    bottom: 10,
    right: 10,
  },
  difficultyText: {
    fontSize: 11,
    color: "white",
    fontWeight: "600",
    marginLeft: 3,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  ratingText: {
    fontSize: 12,
    color: "#FFD700",
    fontWeight: "600",
    marginLeft: 4,
  },
  dishCard: {
    width: "48%",
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: "#fff",
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    marginHorizontal: "1%",
  },
  dishImageContainer: {
    position: "relative",
  },
  dishImage: {
    width: "100%",
    height: 140,
    resizeMode: "cover",
  },
  heartIcon: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 20,
    padding: 5,
    zIndex: 1,
  },
  dishInfo: {
    padding: 12,
  },
  dishName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  dishMetaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  metaText: {
    fontSize: 12,
    color: "#666",
    marginLeft: 5,
  },
  columnWrapper: {
    justifyContent: "space-between",
  },
  gridContent: {
    paddingHorizontal: 5,
  },
});

export default ChiTietDanhMuc;
