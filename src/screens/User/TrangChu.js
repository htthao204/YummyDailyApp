import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  ImageBackground,
  Dimensions,
  Easing,
  ActivityIndicator,
  FlatList,
  ScrollView,
  SafeAreaView,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
// import { Image as Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import Icon from "react-native-vector-icons/FontAwesome";
import NotificationIcon from "../../components/NotificationIcon";
import { fetchMyInfo, getFavoriteByUser } from "../../api/userApi";
import apiInstance from "../../api/apiInstance";
import { getPagedRecipes, getPagedSeasonalRecipes } from "../../api/recipeApi";
import { fetchPagedCategories } from "../../api/CategoryApi";
import { useTheme } from "../context/ThemeContext";
import { Image } from "expo-image";

const slides = [
  {
    id: 1,
    title: "Khám phá ẩm thực",
    text: "Hơn 1000 công thức đang chờ bạn khám phá!",
    image: {
      uri: "https://i.pinimg.com/736x/e2/03/b8/e203b87156881cf20fe66c7203855e4d.jpg",
    },
    gradient: ["#FF9A9E", "#FAD0C4"],
    buttonText: "Khám phá ngay",
  },
  {
    id: 2,
    title: "Mùa hè sôi động",
    text: "Các món giải nhiệt hoàn hảo cho ngày nóng",
    image: {
      uri: "https://i.pinimg.com/736x/d6/3b/2d/d63b2d41335c8f560711f625420a96d8.jpg",
    },
    gradient: ["#A1C4FD", "#C2E9FB"],
    buttonText: "Xem công thức",
  },
  {
    id: 3,
    title: "Bữa sáng dinh dưỡng",
    text: "Bắt đầu ngày mới tràn đầy năng lượng",
    image: {
      uri: "https://i.pinimg.com/736x/67/be/9d/67be9d78575b20dcb3f30dd7747cb79f.jpg",
    },
    gradient: ["#FFECD2", "#FCB69F"],
    buttonText: "Chế biến ngay",
  },
];

const tips = [
  {
    id: 1,
    title: "Bảo quản rau củ",
    image: {
      uri: "https://i.pinimg.com/736x/9a/32/51/9a3251e176544a068d5d6c9f46d51a8e.jpg",
    },
    content: [
      "Không rửa rau trước khi bảo quản",
      "Bọc rau trong giấy báo hoặc khăn giấy ẩm",
      "Để trong ngăn mát tủ lạnh (4-6°C)",
    ],
  },
  {
    id: 2,
    title: "Bảo quản thịt tươi",
    image: {
      uri: "https://i.pinimg.com/736x/fd/13/69/fd13698867e26a123d1bb5150436306f.jpg",
    },
    content: [
      "Chia thành phần nhỏ vừa dùng",
      "Bọc kín bằng màng bọc thực phẩm",
      "Để ngăn đông (-18°C) nếu không dùng trong 2 ngày",
    ],
  },
  {
    id: 3,
    title: "Bảo quản trái cây",
    image: {
      uri: "https://i.pinimg.com/736x/9b/cf/e7/9bcfe7a919ad52fc496cc664354a1822.jpg",
    },
    content: [
      "Không để chung với rau củ",
      "Các loại quả chín nhanh để riêng",
      "Nhiệt độ phòng cho trái cây chưa chín",
    ],
  },
];

const { width, height } = Dimensions.get("window");
const CARD_WIDTH = width * 0.8;
const SPACING = 10;
const PAGE_SIZE = 10;

const TrangChu = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(true);
  const [userError, setUserError] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [recipes, setRecipes] = useState([]);
  const [recipeLoading, setRecipeLoading] = useState(false);
  const [recipeError, setRecipeError] = useState(null);
  const [recipeFavorite, setRecipeFavorite] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [categoryError, setCategoryError] = useState(null);
  const [categoryPage, setCategoryPage] = useState(0);
  const [seasonalRecipes, setSeasonalRecipes] = useState([]);
  const [hasMoreCategories, setHasMoreCategories] = useState(true);
  const scrollX = useRef(new Animated.Value(0)).current;
  const categoryScrollX = useRef(new Animated.Value(0)).current; // New Animated.Value for categories
  const scrollViewRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideInterval = useRef();

  useEffect(() => {
    const fetchSeasonalRecipes = async () => {
      try {
        const currentMonth = new Date().getMonth() + 1;
        let seasonalCategory = "";
        if ([3, 4, 5].includes(currentMonth)) seasonalCategory = "Xuân";
        else if ([6, 7, 8].includes(currentMonth)) seasonalCategory = "Hè";
        else if ([9, 10, 11].includes(currentMonth)) seasonalCategory = "Thu";
        else seasonalCategory = "Đông";

        const response = await getPagedSeasonalRecipes({
          page: 0,
          size: 5,
          categoryName: seasonalCategory,
        });
        setSeasonalRecipes(
          response.content.map((recipe) => ({
            ...recipe,
            recipeId: String(recipe.recipeId.id || recipe.recipeId),
          }))
        );
      } catch (error) {
        console.error("Error fetching seasonal recipes:", error);
      }
    };
    fetchSeasonalRecipes();
  }, []);

  useEffect(() => {
    const getMyInfo = async () => {
      setUserLoading(true);
      setUserError(null);
      try {
        const response = await fetchMyInfo();
        const userData = response.data?.result;
        setUser(userData);
      } catch (error) {
        console.error("Lỗi khi lấy thông tin người dùng:", error);
        setUserError(
          error.response?.data?.message ||
            "Không thể lấy thông tin người dùng. Vui lòng thử lại sau."
        );
      } finally {
        setUserLoading(false);
      }
    };
    getMyInfo();
  }, []);

  useEffect(() => {
    const loadCategories = async () => {
      if (!hasMoreCategories || categoryLoading) return;
      setCategoryLoading(true);
      setCategoryError(null);

      try {
        const data = await fetchPagedCategories(categoryPage, PAGE_SIZE);
        setCategories((prev) =>
          categoryPage === 0
            ? data.content.map((category) => ({
                ...category,
                categoryId: String(
                  category.categoryId.id || category.categoryId
                ),
              }))
            : [
                ...prev,
                ...data.content.map((category) => ({
                  ...category,
                  categoryId: String(
                    category.categoryId.id || category.categoryId
                  ),
                })),
              ]
        );
        setHasMoreCategories(!data.last);
        setCategoryPage((prev) => prev + 1);
      } catch (error) {
        setCategoryError("Không thể tải danh mục. Vui lòng thử lại.");
        Alert.alert("Lỗi", "Không thể tải danh mục. Vui lòng thử lại.");
      } finally {
        setCategoryLoading(false);
      }
    };
    loadCategories();
  }, [categoryPage, hasMoreCategories]);

  useEffect(() => {
    const fetchFavoriteStatus = async () => {
      if (!user?.userId || userLoading) return;
      try {
        const result = await getFavoriteByUser(user.userId);
        const favoriteRecipeIds = result.map((favorite) =>
          String(favorite.recipeId.id || favorite.recipeId)
        );
        setRecipeFavorite(favoriteRecipeIds);
      } catch (error) {
        console.error("Lỗi khi lấy danh sách yêu thích:", error);
      }
    };
    fetchFavoriteStatus();
  }, [user?.userId, userLoading]);

  useEffect(() => {
    const fetchLatestRecipes = async () => {
      setRecipeLoading(true);
      setRecipeError(null);
      try {
        const data = await getPagedRecipes({
          page: 0,
          size: 5,
          sort: "generatedDate,desc",
          categoryId: null,
        });
        setRecipes(
          data.content.map((recipe) => ({
            ...recipe,
            recipeId: String(recipe.recipeId.id || recipe.recipeId),
          }))
        );
      } catch (err) {
        setRecipeError("Không thể tải công thức. Vui lòng thử lại.");
      } finally {
        setRecipeLoading(false);
      }
    };
    fetchLatestRecipes();
  }, []);
  const renderLatestRecipes = () => {
    return (
      <View style={styles.latestRecipeGrid}>
        {latestRecipes.map((item) => (
          <TouchableOpacity
            key={String(item.recipeId)}
            style={[
              styles.latestRecipeItem,
              { backgroundColor: theme.cardBackground },
            ]}
            onPress={() =>
              navigation.navigate("DanhMuc", {
                screen: "ChiTietCongThuc",
                params: {
                  recipeId: String(item.recipeId.id || item.recipeId),
                  fromScreen: "TrangChu",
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
              style={styles.latestRecipeImage}
              cachePolicy="disk"
              contentFit="cover"
            />
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>MỚI</Text>
            </View>
            {/* <View style={styles.latestRecipeContent}>
              <Text
                style={[styles.latestRecipeTitle, { color: theme.text }]}
                numberOfLines={2}
              >
                {item.recipeName}
              </Text>
              <View style={styles.recipeFooter}>
                <View style={styles.recipeDifficulty}>
                  <Ionicons
                    name="flame-outline"
                    size={12}
                    color={theme.error}
                  />
                  <Text
                    style={[
                      styles.recipeDifficultyText,
                      { color: theme.success },
                    ]}
                  >
                    {item.difficulty || "Dễ"}
                  </Text>
                </View>
                <View style={styles.recipeRating}>
                  <Ionicons name="star" size={12} color="#FFD700" />
                  <Text
                    style={[styles.recipeRatingText, { color: theme.star }]}
                  >
                    {item.rating || 4.5}
                  </Text>
                </View>
              </View>
            </View> */}
          </TouchableOpacity>
        ))}
      </View>
    );
  };
  const handleFavorite = async (recipeId) => {
    const id = String(recipeId.id || recipeId);
    const isCurrentlyFavorite = recipeFavorite.includes(id);
    const newFavoriteStatus = !isCurrentlyFavorite;

    try {
      if (newFavoriteStatus) {
        setRecipeFavorite([...recipeFavorite, id]);
      } else {
        setRecipeFavorite(recipeFavorite.filter((favId) => favId !== id));
      }
    } catch (error) {
      console.error("Lỗi khi cập nhật trạng thái yêu thích:", error);
      if (newFavoriteStatus) {
        setRecipeFavorite(recipeFavorite.filter((favId) => favId !== id));
      } else {
        setRecipeFavorite([...recipeFavorite, id]);
      }
    }
  };

  const latestRecipes = useMemo(() => {
    return recipes.map((recipe) => ({
      ...recipe,
      isFavorite: recipeFavorite.includes(
        String(recipe.recipeId.id || recipe.recipeId)
      ),
    }));
  }, [recipes, recipeFavorite]);

  const seasonalRecipesWithFavorite = useMemo(() => {
    return seasonalRecipes.map((recipe) => ({
      ...recipe,
      isFavorite: recipeFavorite.includes(
        String(recipe.recipeId.id || recipe.recipeId)
      ),
    }));
  }, [seasonalRecipes, recipeFavorite]);

  const startAutoSlide = () => {
    if (slides.length === 0) return;
    slideInterval.current = setInterval(() => {
      setActiveIndex((prev) => {
        const nextIndex = (prev + 1) % slides.length;
        try {
          scrollViewRef.current?.scrollToIndex({
            index: nextIndex,
            animated: true,
          });
        } catch (error) {
          console.warn("Error scrolling to index:", error);
        }
        return nextIndex;
      });
    }, 4000);
  };

  const stopAutoSlide = () => {
    if (slideInterval.current) {
      clearInterval(slideInterval.current);
    }
  };
  const renderSeasonalRecipeItem = ({ item }) => {
    const currentMonth = new Date().getMonth() + 1;
    let season = "";
    if ([3, 4, 5].includes(currentMonth)) season = "MÙA XUÂN";
    else if ([6, 7, 8].includes(currentMonth)) season = "MÙA HÈ";
    else if ([9, 10, 11].includes(currentMonth)) season = "MÙA THU";
    else season = "MÙA ĐÔNG";

    return (
      <TouchableOpacity
        style={[
          styles.seasonalRecipeCard,
          { backgroundColor: theme.cardBackground },
        ]}
        onPress={() =>
          navigation.navigate("DanhMuc", {
            screen: "ChiTietCongThuc",
            params: {
              recipeId: String(item.recipeId.id || item.recipeId),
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
          style={styles.seasonalRecipeImage}
          cachePolicy="disk"
          contentFit="cover"
        />
        <View style={styles.seasonalTag}>
          <Text style={styles.seasonalTagText}>{season}</Text>
        </View>
        <View style={styles.seasonalRecipeContent}>
          <Text
            style={[styles.seasonalRecipeTitle, { color: theme.text }]}
            numberOfLines={2}
          >
            {item.recipeName}
          </Text>
          <View style={styles.recipeFooter}>
            <View style={styles.recipeDifficulty}>
              <Ionicons name="flame-outline" size={12} color={theme.error} />
              <Text
                style={[styles.recipeDifficultyText, { color: theme.success }]}
              >
                {item.difficulty || "Dễ"}
              </Text>
            </View>
            <View style={styles.recipeRating}>
              <Ionicons name="star" size={12} color="#FFD700" />
              <Text style={[styles.recipeRatingText, { color: theme.star }]}>
                {item.rating || 4.5}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  const handleDotPress = (index) => {
    stopAutoSlide();
    try {
      scrollViewRef.current?.scrollToIndex({
        index,
        animated: true,
      });
    } catch (error) {
      console.warn("Error scrolling to index:", error);
    }
    setActiveIndex(index);
    startAutoSlide();
  };

  const handleScroll = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / width);
    setActiveIndex(index);
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, []);

  const getColorByIndex = (index) => {
    const colors = [
      "#FF9A9E",
      "#A1C4FD",
      "#FFECD2",
      "#84FAB0",
      "#8FD3F4",
      "#F6D365",
      "#A18CD1",
      "#FBC2EB",
      "#FFC3A0",
    ];
    return colors[index % colors.length];
  };

  const renderCarouselItem = ({ item, index }) => {
    const inputRange = [
      (index - 1) * width,
      index * width,
      (index + 1) * width,
    ];

    const translateX = scrollX.interpolate({
      inputRange,
      outputRange: [-width * 0.7, 0, width * 0.7],
    });

    return (
      <View style={styles.carouselItem}>
        <Animated.View
          style={[
            styles.carouselImageContainer,
            { transform: [{ translateX }] },
          ]}
        >
          <Image
            source={
              item.image.uri
                ? { uri: item.image.uri }
                : require("../../../assets/placeholder.png")
            }
            style={styles.carouselImage}
            cachePolicy="disk"
            contentFit="cover"
          />
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.7)"]}
            style={styles.carouselGradient}
          />
        </Animated.View>

        <View style={styles.carouselContent}>
          <LinearGradient
            colors={item.gradient}
            style={styles.carouselTextBackground}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.carouselTitle}>{item.title}</Text>
            <Text style={styles.carouselText}>{item.text}</Text>
            <TouchableOpacity
              style={styles.carouselButton}
              onPress={() => navigation.navigate("DanhMuc")}
            >
              <Text style={styles.carouselButtonText}>{item.buttonText}</Text>
              <Ionicons name="arrow-forward" size={16} color="white" />
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>
    );
  };

  const renderCategoryItem = ({ item, index }) => {
    const scale = categoryScrollX.interpolate({
      inputRange: [
        (index - 2) * 120,
        (index - 1) * 120,
        index * 120,
        (index + 1) * 120,
      ],
      outputRange: [0.9, 1.1, 1.1, 0.9],
      extrapolate: "clamp",
    });

    return (
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity
          style={[
            styles.categoryItem,
            { backgroundColor: getColorByIndex(index) },
          ]}
          onPress={() =>
            navigation.navigate("DanhMuc", {
              categoryId: String(item.categoryId.id || item.categoryId),
            })
          }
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
          <View style={styles.categoryOverlay} />
          <Text style={styles.categoryName}>{item.categoryName}</Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryBadgeText}>{index + 1}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderRecipeItem = ({ item }) => {
    return (
      <TouchableOpacity
        style={[
          styles.latestRecipeCard,
          { backgroundColor: theme.cardBackground },
        ]}
        onPress={() =>
          navigation.navigate("DanhMuc", {
            screen: "ChiTietCongThuc",
            params: {
              recipeId: String(item.recipeId.id || item.recipeId),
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
          style={styles.recipeImage}
          cachePolicy="disk"
          contentFit="cover"
        />
        <View style={styles.newBadge}>
          <Text style={styles.newBadgeText}>MỚI</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderTipItem = ({ item }) => {
    return (
      <View style={[styles.tipCard, { backgroundColor: theme.pink }]}>
        <Image source={item.image} style={styles.tipImage} contentFit="cover" />
        <View style={styles.tipContent}>
          <Text style={[styles.tipTitle, { color: theme.text }]}>
            {item.title}
          </Text>
          <View style={styles.tipList}>
            {item.content.map((tip, i) => (
              <View key={i} style={styles.tipListItem}>
                <View style={styles.tipIcon}>
                  <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                </View>
                <Text style={[styles.tipText, { color: theme.text }]}>
                  {tip}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    );
  };

  const reloadAll = () => {
    const fetchLatestRecipes = async () => {
      setRecipeLoading(true);
      setRecipeError(null);
      try {
        const data = await getPagedRecipes({
          page: 0,
          size: 5,
          sort: "createdAt,desc",
          categoryId: null,
        });
        setRecipes(
          data.content.map((recipe) => ({
            ...recipe,
            recipeId: String(recipe.recipeId.id || recipe.recipeId),
          }))
        );
      } catch (err) {
        setRecipeError("Không thể tải công thức. Vui lòng thử lại.");
      } finally {
        setRecipeLoading(false);
      }
    };
    fetchLatestRecipes();

    const reloadCategories = () => {
      setCategoryPage(0);
      setCategories([]);
      setHasMoreCategories(true);
      setCategoryError(null);
    };
    reloadCategories();

    const getMyInfo = async () => {
      setUserLoading(true);
      setUserError(null);
      try {
        const response = await apiInstance.get("/users/myinfor");
        const userData = response.data?.result;
        setUser(userData);
      } catch (error) {
        console.error("Lỗi khi lấy thông tin người dùng:", error);
        setUserError(
          error.response?.data?.message ||
            "Không thể lấy thông tin người dùng. Vui lòng thử lại sau."
        );
      } finally {
        setUserLoading(false);
      }
    };
    getMyInfo();
  };

  if (recipeLoading || userLoading || categoryLoading) {
    return (
      <View
        style={[styles.loadingContainer, { backgroundColor: theme.background }]}
      >
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={[styles.loadingText, { color: theme.text }]}>
          Đang tải dữ liệu...
        </Text>
      </View>
    );
  }

  if (recipeError || categoryError || userError) {
    return (
      <View
        style={[styles.errorContainer, { backgroundColor: theme.background }]}
      >
        <Icon name="exclamation-circle" size={50} color={theme.primary} />
        <Text style={[styles.errorText, { color: theme.text }]}>
          {recipeError || categoryError || userError}
        </Text>
        <TouchableOpacity
          style={[styles.retryButton, { backgroundColor: theme.primary }]}
          onPress={reloadAll}
        >
          <Text style={[styles.retryText, { color: theme.white }]}>
            Thử lại
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={[theme.primary, theme.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity
            onPress={() => navigation.openDrawer()}
            style={[
              styles.menuButton,
              { backgroundColor: "rgba(255,255,255,0.2)" },
            ]}
          >
            <Ionicons name="menu" size={28} color="white" />
          </TouchableOpacity>

          <View style={styles.headerText}>
            <Text style={styles.greeting}>
              {user?.fullName
                ? `Xin chào, ${user.fullName}!`
                : "Chào buổi sáng!"}
            </Text>
            <Text style={styles.subtitle}>Hôm nay bạn muốn nấu gì?</Text>
          </View>

          <NotificationIcon size={28} color="white" badgeCount={3} />
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.carouselContainer}>
          <Animated.FlatList
            data={slides}
            renderItem={renderCarouselItem}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: scrollX } } }],
              {
                useNativeDriver: true,
                listener: handleScroll,
              }
            )}
            scrollEventThrottle={16}
            ref={scrollViewRef}
            getItemLayout={(data, index) => ({
              length: width,
              offset: width * index,
              index,
            })}
          />
          <View style={styles.carouselPagination}>
            {slides.map((_, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.carouselDot,
                  activeIndex === index && styles.carouselDotActive,
                ]}
                onPress={() => handleDotPress(index)}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View
              style={[
                styles.categoryTitleDecoration,
                { backgroundColor: theme.success },
              ]}
            />
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Danh mục nổi bật
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate("DanhMuc")}>
              <Text style={[styles.sectionLink, { color: theme.primary }]}>
                Xem tất cả
              </Text>
            </TouchableOpacity>
          </View>
          <Animated.FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => String(item.categoryId)}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: categoryScrollX } } }],
              { useNativeDriver: true }
            )}
            scrollEventThrottle={16}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.categoryTitleDecoration} />
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Công thức mới nhất
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate("DanhMuc")}>
              <Text style={[styles.sectionLink, { color: theme.primary }]}>
                Xem thêm
              </Text>
            </TouchableOpacity>
          </View>
          {renderLatestRecipes()}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View
              style={[
                styles.categoryTitleDecoration,
                { backgroundColor: "pink" },
              ]}
            />
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Công thức theo mùa
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate("DanhMuc")}>
              <Text style={[styles.sectionLink, { color: theme.primary }]}>
                Khám phá
              </Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={seasonalRecipesWithFavorite}
            renderItem={renderSeasonalRecipeItem}
            keyExtractor={(item) => String(item.recipeId)}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.recipeList}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View
              style={[
                styles.categoryTitleDecoration,
                { backgroundColor: theme.search },
              ]}
            />
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Mẹo bảo quản thực phẩm
            </Text>
          </View>
          <FlatList
            data={tips}
            renderItem={renderTipItem}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tipListContainer}
          />
          <View style={[styles.noteBox, { backgroundColor: theme.lightbg }]}>
            <Ionicons name="warning" size={24} color={theme.primary} />
            <View style={styles.noteContent}>
              <Text style={[styles.noteTitle, { color: theme.error }]}>
                Lưu ý quan trọng
              </Text>
              <Text style={[styles.noteText, { color: theme.text }]}>
                • Kiểm tra hạn sử dụng{"\n"}• Phân loại thực phẩm sống/chín
                {"\n"}• Vệ sinh tủ lạnh định kỳ
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 50,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  headerContent: {
    marginTop: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  menuButton: {
    padding: 8,
    borderRadius: 20,
    marginBottom: 5,
  },
  headerText: {
    flex: 1,
    marginLeft: 15,
  },
  greeting: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  carouselContainer: {
    height: height * 0.3,
    marginTop: 20,
  },
  carouselItem: {
    width: width - 40,
    height: "100%",
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: "hidden",
  },
  carouselImageContainer: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  carouselImage: {
    width: "100%",
    height: "100%",
  },
  carouselGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  carouselContent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  carouselTextBackground: {
    padding: 10,
    borderRadius: 15,
    marginBottom: 10,
  },
  carouselTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginBottom: 5,
  },
  carouselText: {
    fontSize: 14,
    color: "white",
    marginBottom: 15,
  },
  carouselButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  carouselButtonText: {
    color: "white",
    fontWeight: "600",
    marginRight: 5,
  },
  carouselPagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  carouselDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.4)",
    marginHorizontal: 4,
  },
  carouselDotActive: {
    width: 20,
    backgroundColor: "white",
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  categoryTitleDecoration: {
    width: 4,
    height: 20,
    backgroundColor: "#FF6B6B",
    marginRight: 10, // Thêm khoảng cách với tiêu đề
  },
  sectionTitle: {
    fontSize: 18, // Giảm kích thước chút
    fontWeight: "bold",
    flex: 1,
  },
  sectionLink: {
    fontSize: 13, // Giảm kích thước
    fontWeight: "600",
    marginLeft: 10,
  },
  categoryList: {
    paddingLeft: 20,
    paddingRight: 10,
  },
  categoryItem: {
    width: 120,
    height: 160,
    borderRadius: 15,
    marginRight: 15,
    overflow: "hidden",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  categoryImage: {
    width: "100%",
    height: "100%",
  },
  categoryOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  categoryName: {
    position: "absolute",
    bottom: 15,
    left: 15,
    right: 15,
    fontSize: 14,
    fontWeight: "bold",
    color: "white",
  },
  categoryBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "white",
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryBadgeText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#333",
  },
  recipeList: {
    paddingLeft: 20,
  },
  recipeCard: {
    width: CARD_WIDTH,
    marginRight: 15,
    borderRadius: 15,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  recipeImage: {
    width: "100%",
    height: 150,
  },
  recipeContent: {
    padding: 15,
  },
  recipeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  recipeTime: {
    fontSize: 12,
  },
  recipeTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    lineHeight: 20,
  },
  recipeFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  recipeDifficulty: {
    flexDirection: "row",
    alignItems: "center",
  },
  recipeDifficultyText: {
    fontSize: 12,
    marginLeft: 5,
  },
  recipeRating: {
    flexDirection: "row",
    alignItems: "center",
  },
  recipeRatingText: {
    fontSize: 12,
    marginLeft: 5,
  },
  tipListContainer: {
    paddingLeft: 20,
  },
  tipCard: {
    width: 280,
    marginRight: 15,
    borderRadius: 15,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  tipImage: {
    width: "100%",
    height: 120,
  },
  tipContent: {
    padding: 15,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  tipList: {
    marginTop: 5,
  },
  tipListItem: {
    flexDirection: "row",
    marginBottom: 8,
  },
  tipIcon: {
    marginRight: 10,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  noteBox: {
    marginTop: 15,
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 15,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  noteContent: {
    flex: 1,
    marginLeft: 10,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  noteText: {
    fontSize: 14,
    lineHeight: 20,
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
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    textAlign: "center",
    marginVertical: 20,
  },
  retryButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  retryText: {
    fontSize: 16,
    fontWeight: "600",
  },
  // Thêm vào phần styles
  seasonalRecipeCard: {
    width: CARD_WIDTH - 40, // Nhỏ hơn một chút
    marginRight: 15,
    borderRadius: 20,
    overflow: "hidden",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  seasonalRecipeImage: {
    width: "100%",
    height: 120, // Thấp hơn
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  seasonalRecipeContent: {
    padding: 12,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  seasonalRecipeTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
    lineHeight: 18,
  },
  seasonalTag: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 10,
  },
  seasonalTagText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#FF6B6B",
  },
  // Có thể thêm style đặc biệt cho công thức mới nhất nếu cần
  latestRecipeCard: {
    width: CARD_WIDTH,
    marginRight: 15,
    borderRadius: 15,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    borderWidth: 1,
    borderColor: "#FF6B6B", // Thêm viền đỏ cho nổi bật
  },
  newBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#FF6B6B",
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 10,
  },
  newBadgeText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "white",
  },
  latestRecipeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 5,
  },
  latestRecipeItem: {
    width: width * 0.45 - 10,
    marginBottom: 15,
    borderRadius: 10,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  latestRecipeImage: {
    width: "100%",
    height: 120,
  },
});

export default TrangChu;
