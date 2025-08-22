import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  // Image,
  // ImageBackground,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  FlatList,
  Dimensions,
  Modal,
} from "react-native";
import React, { useEffect, useState, useRef, useCallback } from "react";
import { WebView } from "react-native-webview";
import { Ionicons } from "@expo/vector-icons";
import color from "../../utils/color";
import { LinearGradient } from "expo-linear-gradient";
import { useRecipes } from "../context/RecipeContext";
import { useRatings } from "../context/RatingContext";
import { useUser } from "../context/UserContext";
import { Image } from 'expo-image';

const { width } = Dimensions.get("window");
const spacing = 20;

const ChiTietCongThucModal = ({ visible, recipeId, onClose }) => {
  const {
    recipes,
    loading: recipeLoading,
    error: recipeError,
    reloadRecipes,
  } = useRecipes();
  const {
    ratings,
    loading: ratingsLoading,
    error,
    reloadRatings,
  } = useRatings();
  const {
    user,
    loading: userLoading,
    error: userError,
    reloadUser,
  } = useUser();

  const [userReview, setUserReview] = useState([]);
  const filteredRatings = ratings.filter(
    (rating) => rating.recipeId === recipeId
  );
  const averageRating = filteredRatings.length
    ? (
        filteredRatings.reduce((total, item) => total + item.ratingScore, 0) /
        filteredRatings.length
      ).toFixed(1)
    : "Chưa có đánh giá";

  const [selectedTab, setSelectedTab] = useState("nguyenLieu");
  const [recipe, setRecipe] = useState(null);
  const [ingredients, setIngredients] = useState([]);
  const [cookingSteps, setCookingSteps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasReviewed, setHasReviewed] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 0, comment: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Animation refs
  const tabAnim = useRef(new Animated.Value(0)).current;
  const contentAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    contentAnim.setValue(0);
    Animated.timing(contentAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [selectedTab]);

  // Handle tab switch with animation
  const switchTab = (tab) => {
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
  };

  // Handle rating
  const handleRating = (rating) => {
    setNewReview({ ...newReview, rating });
  };

  // Submit review
  const submitReview = () => {
    if (newReview.rating === 0 || newReview.comment.trim() === "") return;

    setIsSubmitting(true);
    setTimeout(() => {
      const newReviewObj = {
        id: filteredRatings.length + userReview.length + 1,
        name: user?.fullName || "Bạn",
        date: new Date().toLocaleDateString("vi-VN"),
        rating: newReview.rating,
        comment: newReview.comment,
      };
      setUserReview([newReviewObj, ...userReview]);
      setNewReview({ rating: 0, comment: "" });
      setIsSubmitting(false);
      setHasReviewed(true);
    }, 1000);
  };

  // Get YouTube embed URL
  const getEmbedUrl = (url) => {
    const match = url?.match(/(?:\?v=|\.be\/)([a-zA-Z0-9_-]+)/);
    const videoId = match?.[1];
    return videoId
      ? `https://www.youtube.com/embed/${videoId}?controls=1&showinfo=0&rel=0&modestbranding=1`
      : url;
  };

  // Load recipe data
  useEffect(() => {
    if (!recipeId) {
      setLoading(false);
      return;
    }

    const foundRecipe = recipes.find((r) => r.recipeId === recipeId);
    if (foundRecipe) {
      setRecipe(foundRecipe);
      setIngredients(
        Array.isArray(foundRecipe.ingredientRecipeResponses)
          ? foundRecipe.ingredientRecipeResponses
          : []
      );
      setCookingSteps(
        Array.isArray(foundRecipe.cookingStepResponses)
          ? foundRecipe.cookingStepResponses
          : []
      );
    } else {
      setRecipe(null);
      setIngredients([]);
      setCookingSteps([]);
    }

    setLoading(false);
  }, [recipeId, recipes]);

  // Render review item
  const renderReviewItem = useCallback(
    ({ item }) => (
      <View style={styles.reviewCard}>
        <View style={styles.reviewHeader}>
          <View style={styles.userInfo}>
            <Ionicons name="person-circle" size={32} color="#4A90E2" />
            <View>
              <Text style={styles.userName}>
                {item.user?.fullName || item.name}
              </Text>
              <Text style={styles.reviewDate}>{item.date}</Text>
            </View>
          </View>
          <View style={styles.starContainer}>
            {[...Array(5)].map((_, i) => (
              <Ionicons
                key={i}
                name={
                  i < (item.ratingScore || item.rating)
                    ? "star"
                    : "star-outline"
                }
                size={16}
                color={
                  i < (item.ratingScore || item.rating) ? "#FFC107" : "#E0E0E0"
                }
              />
            ))}
          </View>
        </View>
        <Text style={styles.reviewText}>
          {item.description || item.comment}
        </Text>
      </View>
    ),
    []
  );

  const renderStars = (score) => {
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
  };

  if (recipeLoading || loading) {
    return (
      <Modal visible={visible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <TouchableOpacity style={styles.closeButtonModal} onPress={onClose}>
              <Ionicons name="close" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={color.mainColor} />
              <Text style={styles.loadingText}>Đang tải công thức...</Text>
            </View>
          </View>
        </View>
      </Modal>
    );
  }

  if (recipeError) {
    return (
      <Modal visible={visible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <TouchableOpacity style={styles.closeButtonModal} onPress={onClose}>
              <Ionicons name="close" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.errorContainer}>
              <Ionicons name="alert-circle-outline" size={50} color="#FF6B6B" />
              <Text style={styles.errorText}>{recipeError}</Text>
              <TouchableOpacity
                style={styles.retryButton}
                onPress={reloadRecipes}
              >
                <Text style={styles.retryText}>Thử lại</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  }

  if (!recipe) {
    return (
      <Modal visible={visible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <TouchableOpacity style={styles.closeButtonModal} onPress={onClose}>
              <Ionicons name="close" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.emptyContainer}>
              <Ionicons name="sad-outline" size={50} color="#888" />
              <Text style={styles.emptyText}>Không tìm thấy công thức</Text>
              <TouchableOpacity
                style={styles.backButtonEmpty}
                onPress={onClose}
              >
                <Text style={styles.backText}>Đóng</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={styles.modalContainer}>
            <TouchableOpacity style={styles.closeButtonModal} onPress={onClose}>
              <Ionicons name="close" size={24} color="white" />
            </TouchableOpacity>
            <ScrollView
              style={styles.body}
              showsVerticalScrollIndicator={false}
            >
              {/* Header Image */}
              <View style={styles.mediaContainer}>
                <Image
                  source={
                    recipe?.recipeImage
                      ? { uri: recipe.recipeImage }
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
              </View>

              {/* Recipe Content */}
              <View style={styles.content}>
                <View style={styles.recipeHeader}>
                  <Text style={styles.title}>
                    {recipe?.recipeName || "Tên món ăn"}
                  </Text>
                  <View style={styles.servingContainer}>
                    <Text style={styles.serving}>
                      🍽️ {recipe?.numberOfPeople} người
                    </Text>
                    <Text style={styles.serving}>
                      ⏱️ {recipe?.cookingTime} phút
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
                  {recipe?.description || "Mô tả món ăn"}
                </Text>

                {/* Tab Navigation */}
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

                {/* Tab Content */}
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
                                  {
                                    ingredient?.ingredientsResponse
                                      ?.ingredientName
                                  }
                                </Text>
                                <Text style={styles.ingredientMeasure}>
                                  {ingredient?.quantity}{" "}
                                  {ingredient?.ingredientsResponse?.unit}
                                </Text>
                              </View>
                            </View>
                          ))}
                        </View>
                      ) : (
                        <View style={styles.emptyContainer}>
                          <Ionicons name="sad-outline" size={48} color="#ccc" />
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
                                  {step.description}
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
                          <Ionicons name="sad-outline" size={48} color="#ccc" />
                          <Text style={styles.emptyMessage}>
                            Không có hướng dẫn chế biến
                          </Text>
                        </View>
                      )}
                    </View>
                  )}
                </Animated.View>
              </View>

              {/* Video Section */}
              <View style={styles.videoContainer}>
                <Text style={styles.sectionTitle}>Video hướng dẫn</Text>
                <WebView
                  style={styles.webView}
                  source={{ uri: getEmbedUrl(recipe.introductionVideo) }}
                  allowsFullscreenVideo
                  allowsInlineMediaPlayback
                  mediaPlaybackRequiresUserAction={false}
                  javaScriptEnabled
                  domStorageEnabled
                />
              </View>

              {/* Reviews Section */}
              <View style={styles.reviewsContainer}>
                <Text style={styles.sectionTitle}>
                  Đánh giá ({filteredRatings.length + userReview.length})
                </Text>
                {[...filteredRatings, ...userReview].map((item, index) => (
                  <View key={item.ratingId?.toString() || `user-${index}`}>
                    {renderReviewItem({ item })}
                    {index < filteredRatings.length + userReview.length - 1 && (
                      <View style={styles.divider} />
                    )}
                  </View>
                ))}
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
                          name={
                            star <= newReview.rating ? "star" : "star-outline"
                          }
                          size={28}
                          color="#FFC107"
                        />
                      </TouchableOpacity>
                    ))}
                  </View>
                  <TextInput
                    style={styles.commentInput}
                    placeholder="Viết đánh giá của bạn..."
                    placeholderTextColor="#888"
                    multiline
                    numberOfLines={4}
                    value={newReview.comment}
                    onChangeText={(text) =>
                      setNewReview({ ...newReview, comment: text })
                    }
                  />
                  <TouchableOpacity
                    style={[
                      styles.submitButton,
                      (newReview.rating === 0 ||
                        newReview.comment.trim() === "") &&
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
                      <ActivityIndicator color="#fff" />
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
                    color: "green",
                    marginBottom: 150,
                  }}
                >
                  🎉 Cảm ơn bạn đã đánh giá!
                </Text>
              )}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

export default ChiTietCongThucModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: width * 0.9,
    maxHeight: Dimensions.get("window").height * 0.85,
    backgroundColor: "#F5F6F5",
    borderRadius: 20,
    overflow: "hidden",
    position: "relative",
  },
  closeButtonModal: {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 10,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    borderRadius: 20,
    padding: 8,
  },
  container: {
    flex: 1,
    backgroundColor: "#F5F6F5",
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
  content: {
    padding: 16,
  },
  recipeHeader: {
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#2D2D2D",
    lineHeight: 36,
  },
  servingContainer: {
    flexDirection: "row",
    marginVertical: 8,
  },
  serving: {
    fontSize: 14,
    fontWeight: "600",
    color: color.mainColor,
    backgroundColor: "rgba(255, 107, 107, 0.1)",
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
    color: "#666",
  },
  description: {
    fontSize: 16,
    color: "#555",
    lineHeight: 24,
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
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
    color: "#888",
  },
  tabButtonTextActive: {
    color: color.mainColor,
  },
  tabIndicator: {
    position: "absolute",
    bottom: 4,
    left: 4,
    width: (width - 40) / 2,
    height: 3,
    backgroundColor: color.mainColor,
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
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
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
    color: "#333",
    marginBottom: 4,
  },
  ingredientMeasure: {
    fontSize: 13,
    color: color.mainColor,
  },
  stepsContainer: {
    marginBottom: 24,
  },
  stepsList: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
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
    backgroundColor: color.mainColor,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  stepNumberText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  stepContent: {
    flex: 1,
    paddingBottom: 8,
  },
  stepText: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24,
  },
  stepDivider: {
    height: 1,
    backgroundColor: "#E9ECEF",
    marginTop: 16,
  },
  videoContainer: {
    height: 200,
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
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
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: "#000",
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
    color: "#333",
  },
  reviewDate: {
    marginLeft: 8,
    fontSize: 12,
    color: "#6C757D",
  },
  starContainer: {
    flexDirection: "row",
  },
  reviewText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#495057",
    paddingLeft: 40,
  },
  divider: {
    height: 1,
    backgroundColor: "#E9ECEF",
    marginVertical: 8,
  },
  inputContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 100,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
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
    borderColor: "#E9ECEF",
    borderRadius: 8,
    padding: 12,
    minHeight: 100,
    textAlignVertical: "top",
    marginBottom: 16,
    fontSize: 15,
    backgroundColor: "#FFF",
  },
  submitButton: {
    backgroundColor: color.mainColor,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  disabledButton: {
    backgroundColor: "#CED4DA",
  },
  submitText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 15,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F6F5",
    padding: 16,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#888",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F6F5",
    padding: 16,
  },
  errorText: {
    fontSize: 16,
    color: "#FF6B6B",
    marginVertical: 16,
    textAlign: "center",
  },
  retryButton: {
    backgroundColor: color.mainColor,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "700",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginHorizontal: 16,
  },
  emptyText: {
    fontSize: 16,
    color: "#888",
    marginVertical: 16,
  },
  backButtonEmpty: {
    backgroundColor: color.mainColor,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  backText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 16,
  },
});
