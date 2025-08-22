import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome5";
import { LinearGradient } from "expo-linear-gradient"; // Thêm LinearGradient
import { useTheme } from "../context/ThemeContext"; // Import ThemeContext
import { patchRecipeState, getPagedRecipes } from "../../api/recipeApi";
import { useNavigation } from "@react-navigation/native";
import Header from "../../components/Header";
import { getUserById } from "../../api/userApi";
import { Image } from "expo-image";
const DuyetCongThuc = () => {
  const { theme } = useTheme(); // Sử dụng ThemeContext
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(0);
  const [isLastPage, setIsLastPage] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [userCache, setUserCache] = useState({}); // Cache thông tin người dùng
  const navigation = useNavigation();
  const pageSize = 10;

  const fetchData = useCallback(
    async (pageNum, isRefresh = false) => {
      if (loadingMore && !isRefresh) return;
      try {
        setLoading(true);
        const response = await getPagedRecipes({
          page: pageNum,
          size: pageSize,
          sort: "generatedDate,desc",
          categoryId: null,
        });

        const pendingRecipes = response.content.filter(
          (recipe) => recipe.state === "PENDING"
        );

        // Lấy thông tin người dùng cho các userId mới
        const newUserIds = pendingRecipes
          .map((recipe) => recipe.userId)
          .filter((userId) => userId && !userCache[userId]);
        const userPromises = newUserIds.map((userId) =>
          getUserById(userId).catch((err) => {
            console.warn(`Lỗi lấy thông tin user ${userId}:`, err.message);
            return { userId, username: "Ẩn danh" };
          })
        );

        const users = await Promise.all(userPromises);
        const newUserCache = users.reduce((acc, user) => {
          acc[user.userId] = user;
          return acc;
        }, {});

        setUserCache((prev) => ({ ...prev, ...newUserCache }));

        // Thêm authorName vào mỗi công thức
        const enrichedRecipes = pendingRecipes.map((recipe) => ({
          ...recipe,
          authorName:
            userCache[recipe.userId]?.username ||
            newUserCache[recipe.userId]?.username ||
            "Ẩn danh",
        }));

        if (isRefresh) {
          setRecipes(enrichedRecipes);
        } else {
          setRecipes((prev) => {
            const existingIds = new Set(prev.map((recipe) => recipe.recipeId));
            const newRecipes = enrichedRecipes.filter(
              (recipe) => !existingIds.has(recipe.recipeId)
            );
            return [...prev, ...newRecipes];
          });
        }

        setIsLastPage(response.last);
        setPage(pageNum);
      } catch (error) {
        console.error("Error fetching data:", error);
        Alert.alert("Lỗi", "Không thể tải danh sách công thức");
      } finally {
        setLoading(false);
        if (isRefresh) setRefreshing(false);
        setLoadingMore(false);
      }
    },
    [loadingMore, userCache]
  );

  useEffect(() => {
    fetchData(0);
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    setIsLastPage(false);
    await fetchData(0, true);
  };

  const loadMore = () => {
    if (!isLastPage && !loadingMore) {
      setLoadingMore(true);
      fetchData(page + 1);
    }
  };

  const approveRecipe = async (recipeId) => {
    try {
      setLoading(true);
      await patchRecipeState(recipeId, "APPROVED");
      Alert.alert("Thành công", "Công thức đã được duyệt", [
        { text: "OK", onPress: () => fetchData(0, true) },
      ]);
    } catch (err) {
      console.error("Approve error:", err);
      Alert.alert("Lỗi", err.message || "Duyệt công thức thất bại");
    } finally {
      setLoading(false);
    }
  };

  const rejectRecipe = async (recipeId) => {
    const userConfirmed = await new Promise((resolve) => {
      Alert.alert("Xác nhận", "Bạn chắc chắn muốn từ chối công thức này?", [
        { text: "Huỷ", onPress: () => resolve(false), style: "cancel" },
        { text: "Từ chối", onPress: () => resolve(true), style: "destructive" },
      ]);
    });

    if (!userConfirmed) return;

    try {
      setLoading(true);
      await patchRecipeState(recipeId, "REJECTED");
      Alert.alert("Thành công", "Công thức đã bị từ chối", [
        { text: "OK", onPress: () => fetchData(0, true) },
      ]);
    } catch (err) {
      console.error("Reject error:", err);
      Alert.alert("Lỗi", err.message || "Từ chối công thức thất bại");
    } finally {
      setLoading(false);
    }
  };

  const openRecipeDetails = (recipeId) => {
    navigation.navigate("ChiTietCongThuc", { recipeId });
  };

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={theme.primary} />
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <Header
        title={"Duyệt công thức"}
        subtitle={`${recipes.length} công thức chờ duyệt`}
        showBackButton={false}
      />
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.background }]}
      >
        {loading && !loadingMore && (
          <View
            style={[
              styles.loadingOverlay,
              { backgroundColor: theme.background + "CC" },
            ]}
          >
            <ActivityIndicator size="large" color={theme.primary} />
          </View>
        )}
        <FlatList
          data={recipes}
          keyExtractor={(item, index) => `${item.recipeId || "no-id"}-${index}`}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[theme.primary]}
            />
          }
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Icon name="clipboard-check" size={60} color={theme.input} />
              <Text style={[styles.emptyText, { color: theme.text }]}>
                Không có công thức cần duyệt
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.recipeCard,
                { backgroundColor: theme.cardBackground },
              ]}
              onPress={() => openRecipeDetails(item.recipeId)}
              activeOpacity={0.8}
            >
              <Image
                source={{ uri: item.recipeImage || DEFAULT_IMAGE }}
                style={[
                  styles.recipeImage,
                  { backgroundColor: theme.disabled },
                ]}
                resizeMode="cover"
              />
              <View style={styles.recipeContent}>
                <Text
                  style={[styles.recipeName, { color: theme.text }]}
                  numberOfLines={1}
                >
                  {item.recipeName}
                </Text>
                <View style={styles.metaContainer}>
                  <Text style={[styles.metaText, { color: theme.text }]}>
                    <Icon name="user" size={12} color={theme.input} />{" "}
                    {item.authorName}
                  </Text>
                  <Text style={[styles.metaText, { color: theme.text }]}>
                    <Icon name="clock" size={12} color={theme.input} />{" "}
                    {item.cookingTime} phút
                  </Text>
                </View>
                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => approveRecipe(item.recipeId)}
                  >
                    <LinearGradient
                      colors={[theme.success, theme.primary]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.buttonGradient}
                    >
                      <Icon name="check" size={14} color={theme.white} />
                      <Text style={[styles.buttonText, { color: theme.white }]}>
                        Duyệt
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => rejectRecipe(item.recipeId)}
                  >
                    <LinearGradient
                      colors={[theme.error, theme.secondary]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.buttonGradient}
                    >
                      <Icon name="times" size={14} color={theme.white} />
                      <Text style={[styles.buttonText, { color: theme.white }]}>
                        Từ chối
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      </SafeAreaView>
    </View>
  );
};

// Constants
const DEFAULT_IMAGE = "https://via.placeholder.com/300x200?text=No+Image";

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  listContent: {
    padding: 16,
  },
  recipeCard: {
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  recipeImage: {
    width: "100%",
    height: 180,
  },
  recipeContent: {
    padding: 16,
  },
  recipeName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  metaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  metaText: {
    fontSize: 12,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
    borderRadius: 8,
    overflow: "hidden",
  },
  buttonGradient: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
  buttonText: {
    marginLeft: 8,
    fontWeight: "500",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 16,
    textAlign: "center",
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: "center",
  },
});

export default DuyetCongThuc;
