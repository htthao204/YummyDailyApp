import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Animated,
  // Image,
  // ImageBackground,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  FlatList,
  Dimensions,
} from "react-native";
import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { WebView } from "react-native-webview";
import { Ionicons } from "@expo/vector-icons";
import { useRoute, useNavigation } from "@react-navigation/native";
// import { useRoute } from "@react-navigation/native";
import {
  fetchGetCookingStep,
  fetchGetIngredients,
  fetchRecipeById,
} from "../../api/recipeApi";
import { LinearGradient } from "expo-linear-gradient";
import apiInstance from "../../api/apiInstance";
import { createRating, getAllRatings } from "../../api/ratingApi";
import { fetchMyInfo } from "../../api/userApi";
import { useTheme } from "../context/ThemeContext";
import { Image } from 'expo-image';

const { width } = Dimensions.get("window");
const spacing = 20;

const ChiTietCongThuc = () => {
  const { theme } = useTheme();
  const route = useRoute();
  const navigation = useNavigation();
  const { recipeId, fromScreen, ...recipe } = route.params || {};
  const [selectedTab, setSelectedTab] = useState("nguyenLieu");
  const [recipeData, setRecipeData] = useState(recipe || null);
  const [ingredients, setIngredients] = useState([]);
  const [cookingSteps, setCookingSteps] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasReviewed, setHasReviewed] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 0, comment: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [user, setUser] = useState(null);

  const tabAnim = useRef(new Animated.Value(0)).current;
  const contentAnim = useRef(new Animated.Value(0)).current;

  // Hàm xử lý quay lại dựa trên fromScreen
  const handleBackOrClose = useCallback(() => {
    if (fromScreen === "TrangChu") {
      navigation.reset({
        index: 0,
        routes: [{ name: "DanhMuc" }],
      });
      navigation.navigate("TrangChu");
    } else if (fromScreen === "DanhMuc") {
      navigation.navigate("DanhMuc");
    } else if (fromScreen === "TimKiem1"){
      navigation.reset({
        index: 0,
        routes: [{ name: "DanhMuc" }],
      });
      navigation.navigate("TimKiem");
    } else if (fromScreen === "TimKiem2"){
      navigation.reset({
        index: 0,
        routes: [{ name: "DanhMuc" }],
      });
      navigation.navigate("TimKiem");
    } else if (fromScreen === "YeuThich"){
      navigation.reset({
        index: 0,
        routes: [{ name: "DanhMuc" }],
      });
      navigation.navigate("YeuThich");
    } else {
      navigation.goBack();
    }
  }, [fromScreen, navigation]);

  useEffect(() => {
    const getMyInfo = async () => {
      try {
        const response = await fetchMyInfo();
        setUser(response);
      } catch (error) {
        console.error("Lỗi khi gọi fetchMyInfo:", error);
      }
    };
    getMyInfo();
  }, []);

  useEffect(() => {
    contentAnim.setValue(0);
    Animated.timing(contentAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [selectedTab]);

  const filteredRatings = ratings.filter(
    (rating) => rating.recipeId === recipeId
  );
  const averageRating = filteredRatings.length
    ? (
        filteredRatings.reduce((total, item) => total + item.ratingScore, 0) /
        filteredRatings.length
      ).toFixed(1)
    : "Chưa có đánh giá";

  const switchTab = useCallback(
    (tab) => {
      setSelectedTab(tab);
      Animated.parallel([
        Animated.timing(tabAnim, {
          toValue: tab === "nguyenLieu" ? 0 : 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(contentAnim, {
            toValue: 0,
            duration: 150,
            useNativeDriver: true,
          }),
          Animated.timing(contentAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    },
    [tabAnim, contentAnim]
  );

  const handleRating = useCallback((rating) => {
    setNewReview((prev) => ({ ...prev, rating }));
  }, []);

  const submitReview = useCallback(async () => {
    const description = newReview.comment.trim();

    if (newReview.rating === 0 || description === "") return;

    // ✅ Kiểm tra độ dài mô tả
    if (description.length < 10 || description.length > 500) {
      Alert.alert("Cảnh báo", "Mô tả phải có từ 10 đến 500 ký tự.");
      return;
    }

    if (!user || !user.userId) {
      console.warn("User chưa được load hoặc thiếu userId");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        recipeId,
        userId: user.userId,
        ratingScore: newReview.rating,
        description,
        ratingImage: null,
      };

      const response = await createRating(payload);
      const newReviewObj = {
        ratingId: response.ratingId || Date.now(),
        recipeId,
        user: { fullName: user.fullName },
        ratingScore: newReview.rating,
        description,
        date: new Date().toLocaleDateString("vi-VN"),
      };

      setRatings((prev) => [newReviewObj, ...prev]);
      setNewReview({ rating: 0, comment: "" });
      setHasReviewed(true);
      setError(null);
    } catch (error) {
      console.error(
        "❌ Lỗi gửi đánh giá:",
        error.response?.data || error.message
      );
      const errorMessage =
        error.response?.data?.message ||
        "Không thể gửi đánh giá. Vui lòng thử lại.";
      Alert.alert("Lỗi", errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  }, [newReview, recipeId, user]);

  const getEmbedUrl = useCallback((url) => {
    if (!url) return "";
    const match = url.match(/(?:\?v=|\.be\/)([a-zA-Z0-9_-]+)/);
    const videoId = match?.[1];
    return videoId
      ? `https://www.youtube.com/embed/${videoId}?controls=1&showinfo=0&rel=0&modestbranding=1`
      : url;
  }, []);

  useEffect(() => {
    const loadRecipe = async () => {
      if (!recipeId) {
        setError("Không tìm thấy công thức");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const recipe = await fetchRecipeById(recipeId);
        setRecipeData(recipe || {});
      } catch (error) {
        const errorMessage =
          error.response?.data?.message ||
          "Không thể tải công thức. Vui lòng thử lại.";
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    loadRecipe();
  }, [recipeId]);

  useEffect(() => {
    const loadIngredients = async () => {
      if (!recipeId) return;

      try {
        const ingredientsData = await fetchGetIngredients(recipeId);
        setIngredients(Array.isArray(ingredientsData) ? ingredientsData : []);
      } catch (error) {
        console.error("Lỗi khi lấy nguyên liệu:", error);
        setError(
          error.response?.data?.message ||
            "Không thể tải nguyên liệu. Vui lòng thử lại."
        );
      }
    };

    loadIngredients();
  }, [recipeId]);

  useEffect(() => {
    const loadCookingSteps = async () => {
      if (!recipeId) return;

      try {
        const stepsData = await fetchGetCookingStep(recipeId);
        setCookingSteps(Array.isArray(stepsData) ? stepsData : []);
      } catch (error) {
        console.error("Lỗi khi lấy bước nấu:", error);
        setError(
          error.response?.data?.message ||
            "Không thể tải hướng dẫn. Vui lòng thử lại."
        );
      }
    };

    loadCookingSteps();
  }, [recipeId]);

  useEffect(() => {
    const loadRatings = async () => {
      if (!recipeId) return;

      try {
        const ratingsData = await getAllRatings();
        setRatings(Array.isArray(ratingsData) ? ratingsData : []);
      } catch (error) {
        console.error("Lỗi khi lấy đánh giá:", error);
        setError(
          error.response?.data?.message ||
            "Không thể tải đánh giá. Vui lòng thử lại."
        );
      }
    };

    loadRatings();
  }, [recipeId]);

  const renderStars = useCallback((score) => {
    const stars = [];
    const fullStars = Math.floor(score);
    const hasHalfStar = score - fullStars >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Ionicons key={`full-${i}`} name="star" size={16} color="#FFD700" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Ionicons key="half" name="star-half" size={16} color="#FFD700" />
      );
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Ionicons
          key={`empty-${i}`}
          name="star-outline"
          size={16}
          color="#FFD700"
        />
      );
    }

    return stars;
  }, []);

  const renderReviewItem = useCallback(
    ({ item }) => (
      <View style={styles.reviewCard}>
        <View style={styles.reviewHeader}>
          <View style={styles.userInfo}>
            <Ionicons name="person-circle" size={32} color="#4A90E2" />
            <View>
              <Text style={styles.userName}>
                {item.user?.fullName || "Ẩn danh"}
              </Text>
              <Text style={styles.reviewDate}>{item.date}</Text>
            </View>
          </View>
          <View style={styles.starContainer}>
            {[...Array(5)].map((_, i) => (
              <Ionicons
                key={i}
                name={i < item.ratingScore ? "star" : "star-outline"}
                size={16}
                color={i < item.ratingScore ? "#FFC107" : "#E0E0E0"}
              />
            ))}
          </View>
        </View>
        <Text style={styles.reviewText}>{item.description}</Text>
      </View>
    ),
    []
  );

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flex: 1,
          backgroundColor: theme.background,
        },
        body: {
          flex: 1,
        },
        mediaContainer: {
          height: 280,
          position: "relative",
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
          overflow: "hidden",
        },
        imageBackground: {
          width: "100%",
          height: "100%",
          justifyContent: "flex-end",
        },
        gradientOverlay: {
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 120,
        },
        closeButton: {
          position: "absolute",
          top: 40,
          left: 16,
          zIndex: 10,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          borderRadius: 20,
          padding: 8,
        },
        XButton: {
          position: "absolute",
          top: 40,
          right: 16,
          zIndex: 10,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          borderRadius: 20,
          padding: 8,
        },
        content: {
          padding: 16,
        },
        recipeHeader: {
          marginBottom: 16,
        },
        title: {
          fontSize: 28,
          fontWeight: "700",
          color: theme.text,
          lineHeight: 36,
        },
        servingContainer: {
          flexDirection: "row",
          marginVertical: 8,
        },
        serving: {
          fontSize: 14,
          fontWeight: "600",
          color: theme.primary,
          backgroundColor: theme.secondary + "20",
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 12,
          marginRight: 8,
        },
        ratingContainermini: {
          flexDirection: "row",
          alignItems: "center",
        },
        ratingText: {
          marginLeft: 8,
          fontSize: 14,
          color: theme.text,
        },
        description: {
          fontSize: 16,
          color: theme.text,
          lineHeight: 24,
          backgroundColor: theme.lightbg,
          padding: 16,
          borderRadius: 12,
          marginBottom: 16,
          shadowColor: theme.shadow || "#000",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          elevation: 2,
        },
        tabContainer: {
          flexDirection: "row",
          backgroundColor: theme.cardBackground,
          borderRadius: 12,
          padding: 4,
          marginBottom: 16,
          position: "relative",
        },
        tabButton: {
          flex: 1,
          paddingVertical: 12,
          alignItems: "center",
          borderRadius: 8,
        },
        tabButtonText: {
          fontSize: 16,
          fontWeight: "600",
          color: theme.text,
        },
        tabButtonTextActive: {
          color: theme.primary,
        },
        tabIndicator: {
          position: "absolute",
          bottom: 4,
          left: 4,
          width: (width - 40) / 2,
          height: 3,
          backgroundColor: theme.primary,
          borderRadius: 2,
        },
        tabContent: {
          minHeight: 200,
        },
        ingredientsContainer: {
          marginBottom: 24,
        },
        ingredientsGrid: {
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
        },
        ingredientCard: {
          width: (width - 48) / 2,
          backgroundColor: theme.lightbg,
          borderRadius: 12,
          padding: 12,
          marginBottom: 12,
          flexDirection: "row",
          alignItems: "center",
          shadowColor: theme.shadow || "#000",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          elevation: 2,
        },
        ingredientImage: {
          width: 40,
          height: 40,
          borderRadius: 20,
          marginRight: 12,
        },
        ingredientInfo: {
          flex: 1,
        },
        ingredientName: {
          fontSize: 14,
          fontWeight: "600",
          color: theme.text,
          marginBottom: 4,
        },
        ingredientMeasure: {
          fontSize: 13,
          color: theme.primary,
        },
        stepsContainer: {
          marginBottom: 24,
        },
        stepsList: {
          backgroundColor: theme.lightbg,
          borderRadius: 12,
          padding: 16,
          shadowColor: theme.shadow || "#000",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          elevation: 2,
        },
        stepContainer: {
          flexDirection: "row",
          marginBottom: 16,
          alignItems: "flex-start",
        },
        stepNumberContainer: {
          width: 32,
          height: 32,
          borderRadius: 16,
          backgroundColor: theme.primary,
          alignItems: "center",
          justifyContent: "center",
          marginRight: 12,
        },
        stepNumberText: {
          color: theme.white || "#FFF",
          fontWeight: "bold",
          fontSize: 16,
        },
        stepContent: {
          flex: 1,
          paddingBottom: 8,
        },
        stepText: {
          fontSize: 16,
          color: theme.text,
          lineHeight: 24,
        },
        stepDivider: {
          height: 1,
          backgroundColor: theme.line || "#E9ECEF",
          marginTop: 16,
        },
        videoContainer: {
          height: 200,
          marginHorizontal: 16,
          marginBottom: 24,
          borderRadius: 12,
          overflow: "hidden",
          shadowColor: theme.shadow || "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 4,
          elevation: 3,
        },
        webView: {
          flex: 1,
        },
        reviewsContainer: {
          marginHorizontal: 16,
          marginBottom: 24,
        },
        reviewCard: {
          backgroundColor: theme.lightbg,
          borderRadius: 12,
          padding: 16,
          marginBottom: 8,
          shadowColor: theme.shadow || "#000",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          elevation: 2,
        },
        reviewHeader: {
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 8,
        },
        userInfo: {
          flexDirection: "row",
          alignItems: "center",
        },
        userName: {
          marginLeft: 8,
          fontWeight: "600",
          fontSize: 15,
          color: theme.text,
        },
        reviewDate: {
          marginLeft: 8,
          fontSize: 12,
          color: theme.text,
        },
        starContainer: {
          flexDirection: "row",
        },
        reviewText: {
          fontSize: 14,
          lineHeight: 20,
          color: theme.text,
          paddingLeft: 40,
        },
        divider: {
          height: 1,
          backgroundColor: theme.line || "#E9ECEF",
          marginVertical: 8,
        },
        inputContainer: {
          backgroundColor: theme.lightbg,
          borderRadius: 12,
          padding: 16,
          marginHorizontal: 16,
          marginBottom: 100,
          shadowColor: theme.shadow || "#000",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          elevation: 2,
        },
        inputLabel: {
          fontSize: 16,
          fontWeight: "600",
          color: theme.text,
          marginBottom: 12,
        },
        ratingInput: {
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 16,
          paddingHorizontal: 10,
        },
        commentInput: {
          borderWidth: 1,
          borderColor: theme.line || "#E9ECEF",
          borderRadius: 8,
          padding: 12,
          minHeight: 100,
          textAlignVertical: "top",
          marginBottom: 16,
          fontSize: 15,
          backgroundColor: theme.cardBackground,
        },
        submitButton: {
          backgroundColor: theme.primary,
          paddingVertical: 14,
          borderRadius: 8,
          alignItems: "center",
        },
        disabledButton: {
          backgroundColor: theme.disabled || "#CED4DA",
        },
        submitText: {
          color: theme.white || "#FFF",
          fontWeight: "bold",
          fontSize: 15,
        },
        loadingContainer: {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: theme.background,
        },
        loadingText: {
          marginTop: 16,
          fontSize: 16,
          color: theme.text,
        },
        errorContainer: {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: theme.background,
          padding: 16,
        },
        errorText: {
          fontSize: 16,
          color: theme.error || "#FF6B6B",
          marginVertical: 16,
          textAlign: "center",
        },
        retryButton: {
          backgroundColor: theme.primary,
          paddingVertical: 12,
          paddingHorizontal: 24,
          borderRadius: 8,
        },
        retryText: {
          color: theme.white || "#FFF",
          fontWeight: "600",
          fontSize: 16,
        },
        sectionTitle: {
          fontSize: 18,
          marginBottom: 10,
          fontWeight: "700",
          color: theme.text,
        },
        emptyContainer: {
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: 40,
          backgroundColor: theme.cardBackground,
          borderRadius: 12,
          marginHorizontal: 16,
        },
        emptyText: {
          fontSize: 16,
          color: theme.text,
          marginVertical: 16,
        },
        emptyMessage: {
          fontSize: 16,
          color: theme.text,
          textAlign: "center",
        },
        backButtonEmpty: {
          backgroundColor: theme.primary,
          paddingVertical: 12,
          paddingHorizontal: 24,
          borderRadius: 8,
        },
        backText: {
          color: theme.white || "#FFF",
          fontWeight: "600",
          fontSize: 16,
        },
      }),
    [theme]
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={styles.loadingText}>Đang tải công thức...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons
          name="alert-circle-outline"
          size={50}
          color={theme.error || "#FF6B6B"}
        />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => {
            setLoading(true);
            setError(null);
          }}
        >
          <Text style={styles.retryText}>Thử lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!recipeData) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="sad-outline" size={50} color={theme.text} />
        <Text style={styles.emptyText}>Không tìm thấy công thức</Text>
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
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.container}>
        <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
          <View style={styles.mediaContainer}>
            <Image
              source={
                recipeData?.recipeImage
                  ? { uri: recipeData.recipeImage }
                  : require("../../../assets/placeholder.png")
              }
              style={StyleSheet.absoluteFillObject}
              contentFit="cover"
              cachePolicy="disk"
            />
              <LinearGradient
                colors={["rgba(0,0,0,0.6)", "transparent"]}
                style={styles.gradientOverlay}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 0.4 }}
              />
              <TouchableOpacity
                style={styles.closeButton}
                onPress={handleBackOrClose}
              >
                <Ionicons
                  name="arrow-back"
                  size={24}
                  color={theme.white || "#FFF"}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.XButton}
                onPress={handleBackOrClose}
              >
                <Ionicons
                  name="close"
                  size={24}
                  color={theme.white || "#FFF"}
                />
              </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <View style={styles.recipeHeader}>
              <Text style={styles.title}>
                {recipeData?.recipeName || "Tên món ăn"}
              </Text>
              <View style={styles.servingContainer}>
                <Text style={styles.serving}>
                  🍽️ {recipeData?.numberOfPeople || 4} người
                </Text>
                <Text style={styles.serving}>
                  ⏱️ {recipeData?.cookingTime || 30} phút
                </Text>
              </View>

              <View style={styles.ratingContainermini}>
                {filteredRatings.length > 0 ? (
                  <>
                    {renderStars(averageRating)}
                    <Text style={styles.ratingText}>
                      {averageRating} ({filteredRatings.length} đánh giá)
                    </Text>
                  </>
                ) : (
                  <Text style={styles.ratingText}>Chưa có đánh giá</Text>
                )}
              </View>
            </View>

            <Text style={styles.description}>
              {recipeData?.description || "Mô tả món ăn"}
            </Text>

            <View style={styles.tabContainer}>
              <Animated.View
                style={[
                  styles.tabIndicator,
                  {
                    transform: [
                      {
                        translateX: tabAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0, width / 2 - 20],
                        }),
                      },
                    ],
                  },
                ]}
              />
              {["nguyenLieu", "huongDan"].map((tab) => (
                <TouchableOpacity
                  key={tab}
                  style={styles.tabButton}
                  onPress={() => switchTab(tab)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.tabButtonText,
                      selectedTab === tab && styles.tabButtonTextActive,
                    ]}
                  >
                    {tab === "nguyenLieu" ? "Nguyên liệu" : "Hướng dẫn"}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Animated.View
              style={[styles.tabContent, { opacity: contentAnim }]}
            >
              {selectedTab === "nguyenLieu" ? (
                <View style={styles.ingredientsContainer}>
                  {ingredients.length > 0 ? (
                    <View style={styles.ingredientsGrid}>
                      {ingredients.map((ingredient, index) => (
                        <View
                          key={`ingredient-${index}`}
                          style={styles.ingredientCard}
                        >
                          <Image
                            source={
                              ingredient?.ingredientsResponse?.ingredientImage
                                ? { uri: ingredient.ingredientsResponse.ingredientImage }
                                : require("../../../assets/placeholder.png")
                            }
                            style={styles.ingredientImage}
                            cachePolicy="disk"
                            contentFit="cover"
                          />
                          <View style={styles.ingredientInfo}>
                            <Text style={styles.ingredientName}>
                              {ingredient?.ingredientsResponse
                                ?.ingredientName || "Nguyên liệu"}
                            </Text>
                            <Text style={styles.ingredientMeasure}>
                              {ingredient?.quantity || 1}{" "}
                              {ingredient?.ingredientsResponse?.unit ||
                                "đơn vị"}
                            </Text>
                          </View>
                        </View>
                      ))}
                    </View>
                  ) : (
                    <View style={styles.emptyContainer}>
                      <Ionicons
                        name="sad-outline"
                        size={48}
                        color={theme.text}
                      />
                      <Text style={styles.emptyMessage}>
                        Không có thông tin nguyên liệu
                      </Text>
                    </View>
                  )}
                </View>
              ) : (
                <View style={styles.stepsContainer}>
                  {cookingSteps.length > 0 ? (
                    <View style={styles.stepsList}>
                      {cookingSteps.map((step, index) => (
                        <Animated.View
                          key={`cookingstep-${index}`}
                          style={[
                            styles.stepContainer,
                            {
                              opacity: contentAnim,
                              transform: [
                                {
                                  translateY: contentAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [20, 0],
                                  }),
                                },
                              ],
                            },
                          ]}
                        >
                          <View style={styles.stepNumberContainer}>
                            <Text style={styles.stepNumberText}>
                              {step.stepNumber || index + 1}
                            </Text>
                          </View>
                          <View style={styles.stepContent}>
                            <Text style={styles.stepText}>
                              {step.description || "Mô tả bước"}
                            </Text>
                            {index < cookingSteps.length - 1 && (
                              <View style={styles.stepDivider} />
                            )}
                          </View>
                        </Animated.View>
                      ))}
                    </View>
                  ) : (
                    <View style={styles.emptyContainer}>
                      <Ionicons
                        name="sad-outline"
                        size={48}
                        color={theme.text}
                      />
                      <Text style={styles.emptyMessage}>
                        Không có hướng dẫn chế biến
                      </Text>
                    </View>
                  )}
                </View>
              )}
            </Animated.View>
          </View>

          {recipeData?.introductionVideo && (
            <View style={styles.videoContainer}>
              <Text style={styles.sectionTitle}>Video hướng dẫn</Text>
              <WebView
                style={styles.webView}
                source={{ uri: getEmbedUrl(recipeData.introductionVideo) }}
                allowsFullscreenVideo
                allowsInlineMediaPlayback
                mediaPlaybackRequiresUserAction={false}
                javaScriptEnabled
                domStorageEnabled
              />
            </View>
          )}

          <View style={styles.reviewsContainer}>
            <Text style={styles.sectionTitle}>
              Đánh giá ({filteredRatings.length})
            </Text>
            {filteredRatings.length > 0 ? (
              filteredRatings.map((item, index) => (
                <View key={item.ratingId.toString()}>
                  {renderReviewItem({ item })}
                  {index < filteredRatings.length - 1 && (
                    <View style={styles.divider} />
                  )}
                </View>
              ))
            ) : (
              <Text style={styles.emptyMessage}>Chưa có đánh giá nào</Text>
            )}
          </View>

          {!hasReviewed && (
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Đánh giá của bạn:</Text>
              <View style={styles.ratingInput}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <TouchableOpacity
                    key={star}
                    onPress={() => handleRating(star)}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name={star <= newReview.rating ? "star" : "star-outline"}
                      size={28}
                      color="#FFC107"
                    />
                  </TouchableOpacity>
                ))}
              </View>
              <TextInput
                style={styles.commentInput}
                placeholder="Viết đánh giá của bạn..."
                placeholderTextColor={theme.text}
                multiline
                numberOfLines={4}
                value={newReview.comment}
                onChangeText={(text) =>
                  setNewReview((prev) => ({ ...prev, comment: text }))
                }
              />
              <TouchableOpacity
                style={[
                  styles.submitButton,
                  (newReview.rating === 0 ||
                    newReview.comment.trim() === "" ||
                    isSubmitting) &&
                    styles.disabledButton,
                ]}
                onPress={submitReview}
                disabled={
                  newReview.rating === 0 ||
                  newReview.comment.trim() === "" ||
                  isSubmitting
                }
              >
                {isSubmitting ? (
                  <ActivityIndicator color={theme.lightbg || "#FFF"} />
                ) : (
                  <Text style={styles.submitText}>GỬI ĐÁNH GIÁ</Text>
                )}
              </TouchableOpacity>
            </View>
          )}
          {hasReviewed && (
            <Text
              style={{
                textAlign: "center",
                fontSize: 16,
                marginTop: 16,
                color: theme.success || "green",
                marginBottom: 150,
              }}
            >
              🎉 Cảm ơn bạn đã đánh giá!
            </Text>
          )}
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ChiTietCongThuc;
