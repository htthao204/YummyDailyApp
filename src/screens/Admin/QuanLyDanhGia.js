import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient"; // Thêm LinearGradient
import { useTheme } from "../context/ThemeContext"; // Import ThemeContext
import Header from "../../components/Header";
import { getAllRatingsPaged } from "../../api/ratingApi.js";
import { fetchRecipeById } from "../../api/recipeApi.js";
import moment from "moment";
import { Image } from "expo-image";
const QuanLyDanhGia = () => {
  const { theme } = useTheme(); // Sử dụng ThemeContext
  const [reviews, setReviews] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const PAGE_SIZE = 10;

  // Fetch reviews and recipes from backend
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        const response = await getAllRatingsPaged({
          page,
          size: PAGE_SIZE,
        });
        if (response?.content) {
          const recipes = [];
          for (const rating of response.content) {
            try {
              const recipe = await fetchRecipeById(rating.recipeId);
              recipes.push(recipe);
            } catch (error) {
              console.error(`Lỗi khi lấy công thức ${rating.recipeId}:`, error);
              recipes.push({ recipeName: "Không xác định" });
            }
          }

          // Map ratings with recipe names
          const formattedReviews = response.content.map((rating, index) => ({
            id: rating.ratingId,
            user: rating.user.username || "Ẩn danh",
            avatar:
              rating.user.avatar ||
              "https://randomuser.me/api/portraits/men/1.jpg",
            recipe: recipes[index].recipeName || "Không xác định",
            rating: rating.ratingScore || 0,
            comment: rating.description || "Không có mô tả",
            date: moment(rating.date).fromNow(),
            status: rating.status || "approved",
          }));

          setReviews((prev) =>
            page === 0 ? formattedReviews : [...prev, ...formattedReviews]
          );
          setTotalElements(response.totalElements || formattedReviews.length);
          setHasMore(!response.last);
        }
      } catch (error) {
        console.error("Error fetching reviews:", error);
        alert("Không thể tải đánh giá. Vui lòng thử lại.");
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [page]);

  // Load more reviews
  const loadMoreReviews = () => {
    if (!loading && hasMore) {
      setPage((prev) => prev + 1);
    }
  };

  // Filter reviews
  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.user.toLowerCase().includes(searchText.toLowerCase()) ||
      review.recipe.toLowerCase().includes(searchText.toLowerCase()) ||
      review.comment.toLowerCase().includes(searchText.toLowerCase());

    const matchesFilter =
      selectedFilter === "all" || review.status === selectedFilter;

    return matchesSearch && matchesFilter;
  });

  // Handle status change
  const handleStatusChange = (id, newStatus) => {
    setLoading(true);
    setTimeout(() => {
      setReviews(
        reviews.map((review) =>
          review.id === id ? { ...review, status: newStatus } : review
        )
      );
      setLoading(false);
      setModalVisible(false);
    }, 800);
  };

  // Render stars
  const renderStars = (rating) => (
    <View style={styles.starContainer}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Icon
          key={star}
          name={star <= rating ? "star" : "star-border"}
          size={20}
          color={theme.star} // Sử dụng theme.star cho màu sao
        />
      ))}
    </View>
  );

  // Render review item
  const renderReviewItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.reviewCard,
        { backgroundColor: theme.cardBackground },
        item.status === "reported" && { borderLeftColor: theme.error },
        item.status === "pending" && { borderLeftColor: theme.warning },
      ]}
      onPress={() => {
        setSelectedReview(item);
        setModalVisible(true);
      }}
    >
      <View style={styles.userInfo}>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
        <View style={styles.userDetails}>
          <Text style={[styles.userName, { color: theme.text }]}>
            {item.user}
          </Text>
          <Text style={[styles.recipeName, { color: theme.input }]}>
            {item.recipe}
          </Text>
          {renderStars(item.rating)}
        </View>
        <Text style={[styles.dateText, { color: theme.input }]}>
          {item.date}
        </Text>
      </View>

      <Text style={[styles.commentText, { color: theme.text }]}>
        {item.comment}
      </Text>

      <View
        style={[styles.statusBadge, { backgroundColor: theme.badgeBackground }]}
      >
        <Text style={[styles.statusText, { color: theme.primary }]}>
          {item.status === "approved"
            ? "Đã duyệt"
            : item.status === "pending"
            ? "Chờ duyệt"
            : "Bị báo cáo"}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header
        title={"Quản lý đánh giá"}
        showBackButton={false}
        showMenuButton={true}
      />
      <View
        style={[
          styles.searchInputContainer,
          { backgroundColor: theme.cardBackground },
        ]}
      >
        <Icon
          name="search"
          size={20}
          color={theme.input}
          style={styles.searchIcon}
        />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Tìm kiếm đánh giá..."
          placeholderTextColor={theme.input}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>
      <View
        style={[
          styles.searchContainer,
          { backgroundColor: theme.cardBackground },
        ]}
      >
        <View style={styles.filterContainer}>
          {["all", "approved", "pending", "reported"].map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                { backgroundColor: theme.cardBackground },
                selectedFilter === filter && {
                  backgroundColor: theme.primary,
                },
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: theme.text },
                  selectedFilter === filter && { color: theme.white },
                ]}
              >
                {filter === "all"
                  ? "Tất cả"
                  : filter === "approved"
                  ? "Đã duyệt"
                  : filter === "pending"
                  ? "Chờ duyệt"
                  : "Báo cáo"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Reviews list */}
      {loading && page === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredReviews}
          renderItem={renderReviewItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
          onEndReached={loadMoreReviews}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loading && <ActivityIndicator size="small" color={theme.primary} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Icon name="rate-review" size={50} color={theme.input} />
              <Text style={[styles.emptyText, { color: theme.text }]}>
                Không có đánh giá nào
              </Text>
            </View>
          }
        />
      )}

      {/* Modal for review details */}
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
              styles.modalContainer,
              { backgroundColor: theme.cardBackground },
            ]}
          >
            {selectedReview && (
              <>
                <View
                  style={[
                    styles.modalHeader,
                    { borderBottomColor: theme.line },
                  ]}
                >
                  <Text style={[styles.modalTitle, { color: theme.text }]}>
                    Chi tiết đánh giá
                  </Text>
                  <TouchableOpacity onPress={() => setModalVisible(false)}>
                    <Icon name="close" size={24} color={theme.text} />
                  </TouchableOpacity>
                </View>

                <View style={styles.userInfo}>
                  <Image
                    source={{ uri: selectedReview.avatar }}
                    style={styles.modalAvatar}
                  />
                  <View style={styles.userDetails}>
                    <Text style={[styles.userName, { color: theme.text }]}>
                      {selectedReview.user}
                    </Text>
                    <Text style={[styles.recipeName, { color: theme.input }]}>
                      {selectedReview.recipe}
                    </Text>
                    {renderStars(selectedReview.rating)}
                  </View>
                </View>

                <Text style={[styles.modalComment, { color: theme.text }]}>
                  {selectedReview.comment}
                </Text>

                <View style={styles.modalActions}>
                  {selectedReview.status !== "approved" && (
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() =>
                        handleStatusChange(selectedReview.id, "approved")
                      }
                      disabled={loading}
                    >
                      <LinearGradient
                        colors={[theme.primary, theme.secondary]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.actionButtonGradient}
                      >
                        {loading ? (
                          <ActivityIndicator color={theme.white} />
                        ) : (
                          <>
                            <Icon name="check" size={18} color={theme.white} />
                            <Text
                              style={[
                                styles.actionButtonText,
                                { color: theme.white },
                              ]}
                            >
                              Duyệt
                            </Text>
                          </>
                        )}
                      </LinearGradient>
                    </TouchableOpacity>
                  )}

                  {selectedReview.status !== "reported" && (
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() =>
                        handleStatusChange(selectedReview.id, "reported")
                      }
                      disabled={loading}
                    >
                      <LinearGradient
                        colors={[theme.warning, theme.warning]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.actionButtonGradient}
                      >
                        {loading ? (
                          <ActivityIndicator color={theme.white} />
                        ) : (
                          <>
                            <Icon name="flag" size={18} color={theme.white} />
                            <Text
                              style={[
                                styles.actionButtonText,
                                { color: theme.white },
                              ]}
                            >
                              Báo cáo
                            </Text>
                          </>
                        )}
                      </LinearGradient>
                    </TouchableOpacity>
                  )}

                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => {
                      setReviews(
                        reviews.filter((r) => r.id !== selectedReview.id)
                      );
                      setModalVisible(false);
                    }}
                    disabled={loading}
                  >
                    <LinearGradient
                      colors={[theme.error, theme.error]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.actionButtonGradient}
                    >
                      {loading ? (
                        <ActivityIndicator color={theme.white} />
                      ) : (
                        <>
                          <Icon name="delete" size={18} color={theme.white} />
                          <Text
                            style={[
                              styles.actionButtonText,
                              { color: theme.white },
                            ]}
                          >
                            Xóa
                          </Text>
                        </>
                      )}
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </>
            )}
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 50,
  },
  searchContainer: {
    padding: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderRadius: 20,
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    paddingHorizontal: 12,
    marginVertical: 15,
    marginHorizontal: 15,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
  },
  filterContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  filterButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15,
  },
  filterText: {
    fontSize: 12,
    fontWeight: "600",
  },
  listContainer: {
    padding: 16,
  },
  reviewCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderLeftWidth: 4,
    borderLeftColor: "transparent",
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  modalAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 16,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: "600",
  },
  recipeName: {
    fontSize: 14,
    marginTop: 2,
  },
  starContainer: {
    flexDirection: "row",
    marginTop: 4,
  },
  dateText: {
    fontSize: 12,
  },
  commentText: {
    fontSize: 14,
    lineHeight: 20,
  },
  modalComment: {
    fontSize: 15,
    lineHeight: 22,
    marginVertical: 16,
  },
  statusBadge: {
    alignSelf: "flex-end",
    marginTop: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 50,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 16,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  modalContainer: {
    borderRadius: 16,
    padding: 20,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  actionButtonGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
  },
  actionButtonText: {
    marginLeft: 8,
    fontWeight: "600",
  },
});

export default QuanLyDanhGia;
