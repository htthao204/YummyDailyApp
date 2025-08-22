// import {
//   StyleSheet,
//   Text,
//   View,
//   ImageBackground,
//   TouchableOpacity,
//   TextInput,
//   FlatList,
//   ActivityIndicator,
//   Dimensions,
//   Animated,
//   Easing,
//   RefreshControl,
//   Alert,
// } from "react-native";
// import React, { useState, useEffect, useRef, useCallback } from "react";
// import Icon from "react-native-vector-icons/FontAwesome";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import color from "../../utils/color";
// import { useNavigation } from "@react-navigation/native";
// import { getPagedRecipes } from "../../api/recipeApi";
// import { LinearGradient } from "expo-linear-gradient";
// import { fetchMyInfo, getFavoriteByUser } from "../../api/userApi";
// import Header from "../../components/Header";
// import { useUser } from "../context/UserContext";
// import debounce from "lodash/debounce";
// import apiInstance from "../../api/apiInstance";
// import { getAllRatingsPaged } from "../../api/ratingApi";

// const { width } = Dimensions.get("window");

// const YeuThich = () => {
//   const navigation = useNavigation();
//   const {
//     user: contextUser,
//     loading: userLoading,
//     error: userError,
//   } = useUser();
//   const [searchText, setSearchText] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [refreshing, setRefreshing] = useState(false);
//   const [favorites, setFavorites] = useState([]);
//   const [myRecipes, setMyRecipes] = useState([]);
//   const [removedItems, setRemovedItems] = useState([]);
//   const [activeTab, setActiveTab] = useState("favoriteTab");
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const scaleAnim = useRef(new Animated.Value(0.95)).current;
//   const [user, setUser] = useState(null);
//   const [favoriteRecipeIds, setFavoriteRecipeIds] = useState([]);
//   const [recipes, setRecipes] = useState([]);
//   const [recipePage, setRecipePage] = useState(0);
//   const [isLoadingRecipes, setIsLoadingRecipes] = useState(false);
//   const [recipeError, setRecipeError] = useState(null);
//   const [hasMoreRecipes, setHasMoreRecipes] = useState(true);
//   const [ratings, setRatings] = useState([]);
//   const [ratingsPage, setRatingsPage] = useState(0);
//   const [hasMoreRatings, setHasMoreRatings] = useState(true);
//   const [isLoadingRatings, setIsLoadingRatings] = useState(false);
//   const [ratingsError, setRatingsError] = useState(null);
//   const itemsPerPage = 10;
//   const handleSearch = (text) => {
//     setSearchText(text);

//     if (!text.trim()) {
//       setFilteredRecipes(allRecipes); // Nếu rỗng thì hiển thị lại tất cả
//       return;
//     }

//     const filtered = allRecipes.filter((recipe) =>
//       recipe.name.toLowerCase().includes(text.toLowerCase())
//     );
//     setFilteredRecipes(filtered);
//   };
//   const fetchRecipeById = async (recipeId) => {
//     try {
//       const response = await apiInstance.get(`/recipes/${recipeId}`);
//       return response.data;
//     } catch (error) {
//       throw new Error("Không thể lấy công thức");
//     }
//   };

//   // Fetch recipes
//   useEffect(() => {
//     const loadRecipes = async () => {
//       if (!hasMoreRecipes || isLoadingRecipes) return;
//       setIsLoadingRecipes(true);
//       setRecipeError(null);

//       try {
//         const data = await getPagedRecipes({
//           page: recipePage,
//           size: itemsPerPage,
//           sort: "generatedDate,desc",
//           categoryId: null,
//         });
//         setRecipes((prev) =>
//           recipePage === 0 ? data.content : [...prev, ...data.content]
//         );
//         setHasMoreRecipes(!data.last);
//         setRecipePage((prev) => prev + 1);
//       } catch (error) {
//         setRecipeError("Không thể tải công thức. Vui lòng thử lại.");
//         setIsLoadingRecipes(false);
//         Alert.alert("Lỗi", "Không thể tải công thức. Vui lòng thử lại.");
//       } finally {
//         setIsLoadingRecipes(false);
//       }
//     };
//     loadRecipes();
//   }, [recipePage, hasMoreRecipes]);

//   // Fetch ratings
//   useEffect(() => {
//     const fetchReviews = async () => {
//       if (!hasMoreRatings || isLoadingRatings) return;
//       setIsLoadingRatings(true);
//       setRatingsError(null);

//       try {
//         const response = await getAllRatingsPaged({
//           page: ratingsPage,
//           size: itemsPerPage,
//         });
//         if (response?.content) {
//           const recipesForRatings = await Promise.all(
//             response.content.map(async (rating) => {
//               try {
//                 const recipe = await fetchRecipeById(rating.recipeId);
//                 return recipe;
//               } catch (error) {
//                 console.error(
//                   `Lỗi khi lấy công thức ${rating.recipeId}:`,
//                   error
//                 );
//                 return { recipeName: "Không xác định" };
//               }
//             })
//           );

//           console.log("Danh sách recipe lấy được:", recipesForRatings);

//           const formattedReviews = response.content.map((rating, index) => ({
//             id: rating.ratingId,
//             user: rating.user?.username || "Ẩn danh",
//             avatar:
//               rating.user?.avatar ||
//               "https://randomuser.me/api/portraits/men/1.jpg",
//             recipe: recipesForRatings[index]?.recipeName || "Không xác định",
//             rating: rating.ratingScore || 0,
//             comment: rating.description || "Không có mô tả",
//             date: new Date(rating.date).toLocaleDateString(), // Thay moment bằng toLocaleDateString
//             status: rating.status || "approved",
//           }));

//           setRatings((prev) =>
//             ratingsPage === 0
//               ? formattedReviews
//               : [...prev, ...formattedReviews]
//           );
//           setHasMoreRatings(!response.last);
//           setRatingsPage((prev) => prev + 1);
//         }
//       } catch (error) {
//         console.error("Lỗi khi lấy đánh giá:", error);
//         setRatingsError("Không thể tải đánh giá. Vui lòng thử lại.");
//         Alert.alert("Lỗi", "Không thể tải đánh giá. Vui lòng thử lại.");
//       } finally {
//         setIsLoadingRatings(false);
//       }
//     };

//     fetchReviews();
//   }, [ratingsPage, hasMoreRatings]);

//   // Fetch user info
//   useEffect(() => {
//     const getMyInfo = async () => {
//       try {
//         const response = await fetchMyInfo();
//         console.log("Dữ liệu từ fetchMyInfo:", response);
//         setUser(response);
//       } catch (error) {
//         console.error("Lỗi khi gọi fetchMyInfo:", error);
//       }
//     };
//     getMyInfo();
//   }, []);

//   // Fetch favorite recipes
//   useEffect(() => {
//     const fetchFavoriteStatus = async () => {
//       try {
//         if (user?.userId) {
//           const result = await getFavoriteByUser(user.userId);
//           const favoriteRecipeIds = result.map((favorite) => favorite.recipeId);
//           setFavoriteRecipeIds(favoriteRecipeIds);
//         }
//       } catch (error) {
//         console.error("Lỗi khi lấy danh sách yêu thích:", error);
//       }
//     };

//     if (!userLoading && user?.userId) {
//       fetchFavoriteStatus();
//     }
//   }, [user?.userId, userLoading]);

//   // Load favorite recipes
//   useEffect(() => {
//     const loadFavorites = () => {
//       setLoading(true);
//       try {
//         const calculateAverageRating = (recipeId) => {
//           const recipeRatings = ratings.filter((r) => r.recipeId === recipeId);
//           if (recipeRatings.length === 0) return null;
//           const total = recipeRatings.reduce(
//             (sum, r) => sum + r.ratingScore,
//             0
//           );
//           return (total / recipeRatings.length).toFixed(1);
//         };

//         const favoritesData = recipes
//           .filter(
//             (recipe) =>
//               favoriteRecipeIds.includes(recipe.recipeId) &&
//               !removedItems.includes(recipe.recipeId)
//           )
//           .slice(0, recipePage * itemsPerPage)
//           .map((recipe) => ({
//             ...recipe,
//             ratingScore: calculateAverageRating(recipe.recipeId),
//           }));

//         setFavorites(favoritesData);
//         setHasMoreRecipes(
//           favoritesData.length <
//             recipes.filter(
//               (recipe) =>
//                 favoriteRecipeIds.includes(recipe.recipeId) &&
//                 !removedItems.includes(recipe.recipeId)
//             ).length
//         );
//       } catch (error) {
//         console.error("Lỗi khi lọc công thức yêu thích:", error);
//         setFavorites([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (recipes?.length && favoriteRecipeIds?.length) {
//       loadFavorites();
//     }
//   }, [recipes, favoriteRecipeIds, removedItems, recipePage]);

//   // Load my recipes
//   useEffect(() => {
//     const loadMyRecipes = async () => {
//       if (!user?.userId || !recipes?.length) return;
//       setLoading(true);
//       try {
//         const filteredRecipes = recipes
//           .filter((recipe) => recipe.userId === user.userId)
//           .slice(0, recipePage * itemsPerPage);
//         setMyRecipes(filteredRecipes);
//         setHasMoreRecipes(
//           filteredRecipes.length <
//             recipes.filter((recipe) => recipe.userId === user.userId).length
//         );
//       } catch (error) {
//         console.error("Lỗi khi fetch công thức của tôi:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (activeTab === "myRecipesTab") {
//       loadMyRecipes();
//     }
//   }, [activeTab, recipes, user, recipePage]);

//   // Fade and scale animation on mount
//   useEffect(() => {
//     Animated.parallel([
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 800,
//         easing: Easing.out(Easing.quad),
//         useNativeDriver: true,
//       }),
//       Animated.timing(scaleAnim, {
//         toValue: 1,
//         duration: 800,
//         easing: Easing.out(Easing.quad),
//         useNativeDriver: true,
//       }),
//     ]).start();
//   }, []);

//   // Pull-to-refresh handler
//   const reloadRecipes = useCallback(async () => {
//     setRecipePage(0);
//     setRecipes([]);
//     setHasMoreRecipes(true);
//     setRecipeError(null);
//   }, []);

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true);
//     await reloadRecipes();
//     setRefreshing(false);
//   }, [reloadRecipes]);

//   // Debounced search
//   const debouncedSearch = useCallback(
//     debounce((text) => {
//       setSearchText(text);
//     }, 300),
//     []
//   );

//   // Handle load more
//   const handleLoadMore = useCallback(() => {
//     if (!isLoadingRecipes && hasMoreRecipes) {
//       setIsLoadingRecipes(true);
//       setRecipePage((prevPage) => prevPage + 1);
//     }
//   }, [isLoadingRecipes, hasMoreRecipes]);

//   const toggleFavorite = (id) => {
//     setRemovedItems((prev) => [...prev, id]);
//   };

//   const renderRecipeItem = ({ item }) => (
//     <TouchableOpacity
//       style={styles.recipeContainer}
//       onPress={() =>
//         navigation.navigate("DanhMuc", {
//           screen: "ChiTietCongThuc",
//           params: { recipeId: item.recipeId },
//         })
//       }
//       activeOpacity={0.7}
//     >
//       <ImageBackground
//         source={{
//           uri: item.recipeImage || "https://via.placeholder.com/150",
//         }}
//         style={styles.dishImage}
//         imageStyle={styles.dishImageStyle}
//       >
//         <LinearGradient
//           colors={["transparent", "rgba(0,0,0,0.8)"]}
//           style={styles.imageGradient}
//         >
//           {activeTab === "favoriteTab" && (
//             <TouchableOpacity
//               style={styles.heartIcon}
//               onPress={() => toggleFavorite(item.recipeId)}
//             >
//               <Icon name="heart" size={20} color="red" />
//             </TouchableOpacity>
//           )}
//           {activeTab === "favoriteTab" && (
//             <View style={styles.ratingContainer}>
//               <Icon name="star" size={14} color="#FFD700" />
//               <Text style={styles.ratingText}>{item.ratingScore || "4.7"}</Text>
//             </View>
//           )}
//           {activeTab === "myRecipesTab" && item.state && (
//             <View
//               style={[
//                 styles.statusBadge,
//                 item.state === "APPROVED" && styles.statusApproved,
//                 item.state === "PENDING" && styles.statusPending,
//                 item.state === "REJECTED" && styles.statusRejected,
//               ]}
//             >
//               <Text style={styles.statusText}>
//                 {item.state === "APPROVED"
//                   ? "Đã duyệt"
//                   : item.state === "PENDING"
//                   ? "Đang chờ"
//                   : "Từ chối"}
//               </Text>
//             </View>
//           )}
//         </LinearGradient>
//       </ImageBackground>
//       <View style={styles.recipeInfo}>
//         <Text style={styles.dishName} numberOfLines={1}>
//           {item.recipeName || "Tên công thức"}
//         </Text>
//         <Text style={styles.categoryText}>Danh mục {item.categoryId}</Text>
//         <View style={styles.infoContainer}>
//           <View style={styles.infoItem}>
//             <Icon name="clock-o" size={12} color="#666" />
//             <Text style={styles.infoText}>
//               {item.cookingTime ? `${item.cookingTime} phút` : "30 phút"}
//             </Text>
//           </View>
//           <View style={styles.infoItem}>
//             <Icon name="user" size={12} color="#666" />
//             <Text style={styles.infoText}>
//               {item.numberOfPeople ? `${item.numberOfPeople} người` : "2 người"}
//             </Text>
//           </View>
//         </View>
//       </View>
//     </TouchableOpacity>
//   );

//   const renderFooter = () => {
//     if (!isLoadingRecipes) return null;
//     return (
//       <View style={styles.footerLoader}>
//         <ActivityIndicator size="small" color={color.mainColor} />
//       </View>
//     );
//   };

//   const renderContent = () => {
//     if (loading || isLoadingRecipes || isLoadingRatings || userLoading) {
//       return (
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="large" color={color.mainColor} />
//           <Text style={styles.loadingText}>Đang tải dữ liệu...</Text>
//         </View>
//       );
//     }

//     if (recipeError || ratingsError || userError) {
//       return (
//         <View style={styles.emptyContainer}>
//           <Icon name="exclamation-circle" size={60} color="#F44336" />
//           <Text style={styles.emptyText}>
//             {recipeError || ratingsError || userError}
//           </Text>
//           <TouchableOpacity style={styles.createButton} onPress={onRefresh}>
//             <Text style={styles.createButtonText}>Thử lại</Text>
//           </TouchableOpacity>
//         </View>
//       );
//     }

//     const data = activeTab === "favoriteTab" ? favorites : myRecipes;
//     const filteredData = data.filter((item) =>
//       item?.recipeName?.toLowerCase()?.includes(searchText.toLowerCase())
//     );

//     if (filteredData.length === 0) {
//       return (
//         <View style={styles.emptyContainer}>
//           <Ionicons
//             name={
//               activeTab === "favoriteTab" ? "heart-outline" : "book-outline"
//             }
//             size={60}
//             color="#ccc"
//           />
//           <Text style={styles.emptyText}>
//             {activeTab === "favoriteTab"
//               ? "Chưa có công thức yêu thích"
//               : "Bạn chưa tạo công thức nào"}
//           </Text>
//           {activeTab === "myRecipesTab" && (
//             <TouchableOpacity
//               style={styles.createButton}
//               onPress={() => navigation.navigate("CreateRecipe")}
//             >
//               <Text style={styles.createButtonText}>Tạo công thức mới</Text>
//             </TouchableOpacity>
//           )}
//         </View>
//       );
//     }

//     return (
//       <FlatList
//         data={filteredData}
//         keyExtractor={(item) => item.recipeId.toString()}
//         renderItem={renderRecipeItem}
//         contentContainerStyle={styles.recipeListContainer}
//         numColumns={2}
//         columnWrapperStyle={styles.columnWrapper}
//         showsVerticalScrollIndicator={false}
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={onRefresh}
//             colors={[color.mainColor]}
//           />
//         }
//         onEndReached={handleLoadMore}
//         onEndReachedThreshold={0.5}
//         ListFooterComponent={renderFooter}
//       />
//     );
//   };

//   return (
//     <LinearGradient colors={["#f7f7f7", "#e8ecef"]} style={styles.container}>
//       <Animated.View
//         style={[
//           styles.innerContainer,
//           { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
//         ]}
//       >
//         <Header
//           title={
//             activeTab === "favoriteTab"
//               ? "Công thức yêu thích"
//               : "Công thức của tôi"
//           }
//           showBackButton={false}
//           showMenuButton={true}
//         />
//         <View style={styles.searchContainer}>
//           <LinearGradient
//             colors={["#ffffff", "#f0f0f0"]}
//             style={styles.searchBar}
//           >
//             <Ionicons
//               name="search"
//               size={20}
//               color="#999"
//               style={styles.searchIcon}
//             />
//             <TextInput
//               onChangeText={debouncedSearch}
//               placeholder="Tìm kiếm công thức..."
//               placeholderTextColor="#999"
//               style={styles.searchInput}
//             />
//           </LinearGradient>
//         </View>
//         <View style={styles.tabContainer}>
//           <TouchableOpacity
//             style={[
//               styles.tab,
//               activeTab === "favoriteTab" && styles.activeTab,
//             ]}
//             onPress={() => setActiveTab("favoriteTab")}
//             activeOpacity={0.7}
//           >
//             <Ionicons
//               name="heart"
//               size={20}
//               color={activeTab === "favoriteTab" ? "white" : color.mainColor}
//             />
//             <Text
//               style={[
//                 styles.tabText,
//                 activeTab === "favoriteTab" && styles.activeTabText,
//               ]}
//             >
//               Yêu thích
//             </Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={[
//               styles.tab,
//               activeTab === "myRecipesTab" && styles.activeTab,
//             ]}
//             onPress={() => setActiveTab("myRecipesTab")}
//             activeOpacity={0.7}
//           >
//             <Ionicons
//               name="book"
//               size={20}
//               color={activeTab === "myRecipesTab" ? "white" : color.mainColor}
//             />
//             <Text
//               style={[
//                 styles.tabText,
//                 activeTab === "myRecipesTab" && styles.activeTabText,
//               ]}
//             >
//               Của tôi
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {renderContent()}
//         {activeTab === "myRecipesTab" && (
//           <TouchableOpacity
//             style={styles.fab}
//             onPress={() => navigation.navigate("CreateRecipe")}
//           >
//             <Ionicons name="add" size={30} color="white" />
//           </TouchableOpacity>
//         )}
//       </Animated.View>
//     </LinearGradient>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   innerContainer: {
//     flex: 1,
//   },
//   searchContainer: {
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//   },
//   searchBar: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderRadius: 20,
//     paddingHorizontal: 16,
//     height: 50,
//     elevation: 4,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.15,
//     shadowRadius: 6,
//   },
//   searchIcon: {
//     marginRight: 12,
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 16,
//     color: "#333",
//   },
//   tabContainer: {
//     flexDirection: "row",
//     marginHorizontal: 16,
//     borderRadius: 15,
//     backgroundColor: "#e0e0e0",
//     overflow: "hidden",
//     elevation: 4,
//     marginBottom: 12,
//   },
//   tab: {
//     flex: 1,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     paddingVertical: 14,
//   },
//   activeTab: {
//     backgroundColor: color.mainColor,
//   },
//   tabText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#555",
//     marginLeft: 8,
//   },
//   activeTabText: {
//     color: "white",
//   },
//   recipeListContainer: {
//     paddingHorizontal: 12,
//     paddingBottom: 80,
//   },
//   columnWrapper: {
//     justifyContent: "space-between",
//     marginBottom: 12,
//   },
//   recipeContainer: {
//     width: "48%",
//     borderRadius: 20,
//     backgroundColor: "white",
//     overflow: "hidden",
//     elevation: 4,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.2,
//     shadowRadius: 8,
//     marginBottom: 12,
//   },
//   dishImage: {
//     width: "100%",
//     height: 160,
//   },
//   dishImageStyle: {
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//   },
//   imageGradient: {
//     flex: 1,
//     justifyContent: "flex-end",
//     padding: 12,
//   },
//   heartIcon: {
//     position: "absolute",
//     top: 12,
//     right: 12,
//     backgroundColor: "rgba(255,255,255,0.9)",
//     borderRadius: 20,
//     padding: 8,
//     elevation: 2,
//   },
//   ratingContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "rgba(255,255,255,0.9)",
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 12,
//     alignSelf: "flex-start",
//   },
//   ratingText: {
//     marginLeft: 6,
//     fontWeight: "700",
//     color: "#333",
//     fontSize: 13,
//   },
//   recipeInfo: {
//     padding: 12,
//   },
//   dishName: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: "#222",
//     marginBottom: 6,
//   },
//   categoryText: {
//     fontSize: 13,
//     color: "#777",
//     marginBottom: 8,
//   },
//   infoContainer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//   },
//   infoItem: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   infoText: {
//     fontSize: 13,
//     color: "#777",
//     marginLeft: 4,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   loadingText: {
//     marginTop: 16,
//     fontSize: 16,
//     color: "#666",
//   },
//   emptyContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     paddingHorizontal: 40,
//   },
//   emptyText: {
//     marginTop: 16,
//     fontSize: 18,
//     color: "#888",
//     textAlign: "center",
//   },
//   createButton: {
//     marginTop: 20,
//     backgroundColor: color.mainColor,
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     borderRadius: 25,
//   },
//   createButtonText: {
//     color: "white",
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   statusBadge: {
//     position: "absolute",
//     top: 12,
//     left: 12,
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 12,
//     backgroundColor: "#ccc",
//   },
//   statusApproved: {
//     backgroundColor: "#4CAF50",
//   },
//   statusPending: {
//     backgroundColor: "#FFC107",
//   },
//   statusRejected: {
//     backgroundColor: "#F44336",
//   },
//   statusText: {
//     color: "white",
//     fontSize: 12,
//     fontWeight: "700",
//   },
//   fab: {
//     position: "absolute",
//     bottom: 24,
//     right: 24,
//     backgroundColor: color.mainColor,
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     alignItems: "center",
//     justifyContent: "center",
//     elevation: 6,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//   },
//   footerLoader: {
//     paddingVertical: 20,
//     alignItems: "center",
//   },
// });

// export default YeuThich;
// import {
//   StyleSheet,
//   Text,
//   View,
//   ImageBackground,
//   TouchableOpacity,
//   TextInput,
//   FlatList,
//   ActivityIndicator,
//   Dimensions,
//   Animated,
//   Easing,
//   RefreshControl,
//   Alert,
// } from "react-native";
// import React, { useState, useEffect, useRef, useCallback } from "react";
// import Icon from "react-native-vector-icons/FontAwesome";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import { useNavigation } from "@react-navigation/native";
// import { fetchRecipeById, getPagedRecipes } from "../../api/recipeApi";
// import { LinearGradient } from "expo-linear-gradient";
// import { fetchMyInfo, getFavoriteByUser } from "../../api/userApi";
// import Header from "../../components/Header";
// import { useUser } from "../context/UserContext";
// import debounce from "lodash/debounce";
// import { getAllRatingsPaged } from "../../api/ratingApi";
// import { useTheme } from "../context/ThemeContext"; // Import useTheme

// const { width } = Dimensions.get("window");

// const YeuThich = () => {
//   const navigation = useNavigation();
//   const { theme } = useTheme(); // Use theme context

//   const [searchText, setSearchText] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [refreshing, setRefreshing] = useState(false);
//   const [favorites, setFavorites] = useState([]);
//   const [myRecipes, setMyRecipes] = useState([]);
//   const [removedItems, setRemovedItems] = useState([]);
//   const [activeTab, setActiveTab] = useState("favoriteTab");
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const scaleAnim = useRef(new Animated.Value(0.95)).current;
//   const [user, setUser] = useState(null);
//   const [favoriteRecipeIds, setFavoriteRecipeIds] = useState([]);
//   const [recipes, setRecipes] = useState([]);
//   const [recipePage, setRecipePage] = useState(0);
//   const [isLoadingRecipes, setIsLoadingRecipes] = useState(false);
//   const [recipeError, setRecipeError] = useState(null);
//   const [hasMoreRecipes, setHasMoreRecipes] = useState(true);
//   const [ratings, setRatings] = useState([]);
//   const [ratingsPage, setRatingsPage] = useState(0);
//   const [hasMoreRatings, setHasMoreRatings] = useState(true);
//   const [isLoadingRatings, setIsLoadingRatings] = useState(false);
//   const [ratingsError, setRatingsError] = useState(null);
//   const itemsPerPage = 10;

//   const handleSearch = (text) => {
//     setSearchText(text);
//     if (!text.trim()) {
//       setFilteredRecipes(recipes);
//       return;
//     }
//     const filtered = recipes.filter((recipe) =>
//       recipe.name.toLowerCase().includes(text.toLowerCase())
//     );
//     setFilteredRecipes(filtered);
//   };

//   // const fetchRecipeById = async (recipeId) => {
//   //   try {
//   //     const response = await apiInstance.get(`/recipes/${recipeId}`);
//   //     return response.data;
//   //   } catch (error) {
//   //     throw new Error("Không thể lấy công thức");
//   //   }
//   // };

//   // Fetch recipes
//   useEffect(() => {
//     const loadRecipes = async () => {
//       if (!hasMoreRecipes || isLoadingRecipes) return;
//       setIsLoadingRecipes(true);
//       setRecipeError(null);

//       try {
//         const data = await getPagedRecipes({
//           page: recipePage,
//           size: itemsPerPage,
//           sort: "generatedDate,desc",
//           categoryId: null,
//         });
//         setRecipes((prev) =>
//           recipePage === 0 ? data.content : [...prev, ...data.content]
//         );
//         setHasMoreRecipes(!data.last);
//         setRecipePage((prev) => prev + 1);
//       } catch (error) {
//         setRecipeError("Không thể tải công thức. Vui lòng thử lại.");
//         setIsLoadingRecipes(false);
//         Alert.alert("Lỗi", "Không thể tải công thức. Vui lòng thử lại.");
//       } finally {
//         setIsLoadingRecipes(false);
//       }
//     };
//     loadRecipes();
//   }, [recipePage, hasMoreRecipes]);

//   // Fetch ratings
//   useEffect(() => {
//     const fetchReviews = async () => {
//       if (!hasMoreRatings || isLoadingRatings) return;
//       setIsLoadingRatings(true);
//       setRatingsError(null);

//       try {
//         const response = await getAllRatingsPaged({
//           page: ratingsPage,
//           size: itemsPerPage,
//         });
//         if (response?.content) {
//           const recipesForRatings = await Promise.all(
//             response.content.map(async (rating) => {
//               try {
//                 const recipe = await fetchRecipeById(rating.recipeId);
//                 return recipe;
//               } catch (error) {
//                 console.error(
//                   `Lỗi khi lấy công thức ${rating.recipeId}:`,
//                   error
//                 );
//                 return { recipeName: "Không xác định" };
//               }
//             })
//           );

//           const formattedReviews = response.content.map((rating, index) => ({
//             id: rating.ratingId,
//             user: rating.user?.username || "Ẩn danh",
//             avatar:
//               rating.user?.avatar ||
//               "https://randomuser.me/api/portraits/men/1.jpg",
//             recipe: recipesForRatings[index]?.recipeName || "Không xác định",
//             rating: rating.ratingScore || 0,
//             comment: rating.description || "Không có mô tả",
//             date: new Date(rating.date).toLocaleDateString(),
//             status: rating.status || "approved",
//           }));

//           setRatings((prev) =>
//             ratingsPage === 0
//               ? formattedReviews
//               : [...prev, ...formattedReviews]
//           );
//           setHasMoreRatings(!response.last);
//           setRatingsPage((prev) => prev + 1);
//         }
//       } catch (error) {
//         console.error("Lỗi khi lấy đánh giá:", error);
//         setRatingsError("Không thể tải đánh giá. Vui lòng thử lại.");
//         Alert.alert("Lỗi", "Không thể tải đánh giá. Vui lòng thử lại.");
//       } finally {
//         setIsLoadingRatings(false);
//       }
//     };

//     fetchReviews();
//   }, [ratingsPage, hasMoreRatings]);

//   // Fetch user info
//   useEffect(() => {
//     const getMyInfo = async () => {
//       try {
//         const response = await fetchMyInfo();
//         setUser(response);
//       } catch (error) {
//         console.error("Lỗi khi gọi fetchMyInfo:", error);
//       }
//     };
//     getMyInfo();
//   }, []);

//   // Fetch favorite recipes
//   useEffect(() => {
//     const fetchFavoriteStatus = async () => {
//       try {
//         if (user?.userId) {
//           const result = await getFavoriteByUser(user.userId);
//           const favoriteRecipeIds = result.map((favorite) => favorite.recipeId);
//           setFavoriteRecipeIds(favoriteRecipeIds);
//         }
//       } catch (error) {
//         console.error("Lỗi khi lấy danh sách yêu thích:", error);
//       }
//     };

//     if (!userLoading && user?.userId) {
//       fetchFavoriteStatus();
//     }
//   }, [user?.userId, userLoading]);

//   // Load favorite recipes
//   useEffect(() => {
//     const loadFavorites = () => {
//       setLoading(true);
//       try {
//         const calculateAverageRating = (recipeId) => {
//           const recipeRatings = ratings.filter((r) => r.recipeId === recipeId);
//           if (recipeRatings.length === 0) return null;
//           const total = recipeRatings.reduce(
//             (sum, r) => sum + r.ratingScore,
//             0
//           );
//           return (total / recipeRatings.length).toFixed(1);
//         };

//         const favoritesData = recipes
//           .filter(
//             (recipe) =>
//               favoriteRecipeIds.includes(recipe.recipeId) &&
//               !removedItems.includes(recipe.recipeId)
//           )
//           .slice(0, recipePage * itemsPerPage)
//           .map((recipe) => ({
//             ...recipe,
//             ratingScore: calculateAverageRating(recipe.recipeId),
//           }));

//         setFavorites(favoritesData);
//         setHasMoreRecipes(
//           favoritesData.length <
//             recipes.filter(
//               (recipe) =>
//                 favoriteRecipeIds.includes(recipe.recipeId) &&
//                 !removedItems.includes(recipe.recipeId)
//             ).length
//         );
//       } catch (error) {
//         console.error("Lỗi khi lọc công thức yêu thích:", error);
//         setFavorites([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (recipes?.length && favoriteRecipeIds?.length) {
//       loadFavorites();
//     }
//   }, [recipes, favoriteRecipeIds, removedItems, recipePage]);

//   // Load my recipes
//   useEffect(() => {
//     const loadMyRecipes = async () => {
//       if (!user?.userId || !recipes?.length) return;
//       setLoading(true);
//       try {
//         const filteredRecipes = recipes
//           .filter((recipe) => recipe.userId === user.userId)
//           .slice(0, recipePage * itemsPerPage);
//         setMyRecipes(filteredRecipes);
//         setHasMoreRecipes(
//           filteredRecipes.length <
//             recipes.filter((recipe) => recipe.userId === user.userId).length
//         );
//       } catch (error) {
//         console.error("Lỗi khi fetch công thức của tôi:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (activeTab === "myRecipesTab") {
//       loadMyRecipes();
//     }
//   }, [activeTab, recipes, user, recipePage]);

//   // Fade and scale animation on mount
//   useEffect(() => {
//     Animated.parallel([
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 800,
//         easing: Easing.out(Easing.quad),
//         useNativeDriver: true,
//       }),
//       Animated.timing(scaleAnim, {
//         toValue: 1,
//         duration: 800,
//         easing: Easing.out(Easing.quad),
//         useNativeDriver: true,
//       }),
//     ]).start();
//   }, []);

//   // Pull-to-refresh handler
//   const reloadRecipes = useCallback(async () => {
//     setRecipePage(0);
//     setRecipes([]);
//     setHasMoreRecipes(true);
//     setRecipeError(null);
//   }, []);

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true);
//     await reloadRecipes();
//     setRefreshing(false);
//   }, [reloadRecipes]);

//   // Debounced search
//   const debouncedSearch = useCallback(
//     debounce((text) => {
//       setSearchText(text);
//     }, 300),
//     []
//   );

//   // Handle load more
//   const handleLoadMore = useCallback(() => {
//     if (!isLoadingRecipes && hasMoreRecipes) {
//       setIsLoadingRecipes(true);
//       setRecipePage((prevPage) => prevPage + 1);
//     }
//   }, [isLoadingRecipes, hasMoreRecipes]);

//   const toggleFavorite = (id) => {
//     setRemovedItems((prev) => [...prev, id]);
//   };

//   const renderRecipeItem = ({ item }) => (
//     <TouchableOpacity
//       style={[
//         styles.recipeContainer,
//         { backgroundColor: theme.cardBackground },
//       ]}
//       onPress={() =>
//         navigation.navigate("DanhMuc", {
//           screen: "ChiTietCongThuc",
//           params: { recipeId: item.recipeId },
//         })
//       }
//       activeOpacity={0.7}
//     >
//       <ImageBackground
//         source={{
//           uri: item.recipeImage || "https://via.placeholder.com/150",
//         }}
//         style={styles.dishImage}
//         imageStyle={styles.dishImageStyle}
//       >
//         <LinearGradient
//           colors={["transparent", theme.text]}
//           style={styles.imageGradient}
//         >
//           {activeTab === "favoriteTab" && (
//             <TouchableOpacity
//               style={[styles.heartIcon, { backgroundColor: theme.lightbg }]}
//               onPress={() => toggleFavorite(item.recipeId)}
//             >
//               <Icon name="heart" size={20} color="red" />
//             </TouchableOpacity>
//           )}
//           {activeTab === "favoriteTab" && (
//             <View
//               style={[
//                 styles.ratingContainer,
//                 { backgroundColor: theme.lightbg },
//               ]}
//             >
//               <Icon name="star" size={14} color="#FFD700" />
//               <Text style={[styles.ratingText, { color: theme.text }]}>
//                 {item.ratingScore || "4.7"}
//               </Text>
//             </View>
//           )}
//           {activeTab === "myRecipesTab" && item.state && (
//             <View
//               style={[
//                 styles.statusBadge,
//                 item.state === "APPROVED" && styles.statusApproved,
//                 item.state === "PENDING" && styles.statusPending,
//                 item.state === "REJECTED" && styles.statusRejected,
//               ]}
//             >
//               <Text style={styles.statusText}>
//                 {item.state === "APPROVED"
//                   ? "Đã duyệt"
//                   : item.state === "PENDING"
//                   ? "Đang chờ"
//                   : "Từ chối"}
//               </Text>
//             </View>
//           )}
//         </LinearGradient>
//       </ImageBackground>
//       <View style={styles.recipeInfo}>
//         <Text
//           style={[styles.dishName, { color: theme.text }]}
//           numberOfLines={1}
//         >
//           {item.recipeName || "Tên công thức"}
//         </Text>
//         <Text style={[styles.categoryText, { color: theme.text }]}>
//           Danh mục {item.categoryId}
//         </Text>
//         <View style={styles.infoContainer}>
//           <View style={styles.infoItem}>
//             <Icon name="clock-o" size={12} color={theme.text} />
//             <Text style={[styles.infoText, { color: theme.text }]}>
//               {item.cookingTime ? `${item.cookingTime} phút` : "30 phút"}
//             </Text>
//           </View>
//           <View style={styles.infoItem}>
//             <Icon name="user" size={12} color={theme.text} />
//             <Text style={[styles.infoText, { color: theme.text }]}>
//               {item.numberOfPeople ? `${item.numberOfPeople} người` : "2 người"}
//             </Text>
//           </View>
//         </View>
//       </View>
//     </TouchableOpacity>
//   );

//   const renderFooter = () => {
//     if (!isLoadingRecipes) return null;
//     return (
//       <View style={styles.footerLoader}>
//         <ActivityIndicator size="small" color={theme.primary} />
//       </View>
//     );
//   };

//   const renderContent = () => {
//     if (loading || isLoadingRecipes || isLoadingRatings || userLoading) {
//       return (
//         <View
//           style={[
//             styles.loadingContainer,
//             { backgroundColor: theme.background },
//           ]}
//         >
//           <ActivityIndicator size="large" color={theme.primary} />
//           <Text style={[styles.loadingText, { color: theme.text }]}>
//             Đang tải dữ liệu...
//           </Text>
//         </View>
//       );
//     }

//     if (recipeError || ratingsError || userError) {
//       return (
//         <View
//           style={[styles.emptyContainer, { backgroundColor: theme.background }]}
//         >
//           <Icon name="exclamation-circle" size={60} color={theme.primary} />
//           <Text style={[styles.emptyText, { color: theme.text }]}>
//             {recipeError || ratingsError || userError}
//           </Text>
//           <TouchableOpacity
//             style={[styles.createButton, { backgroundColor: theme.primary }]}
//             onPress={onRefresh}
//           >
//             <Text style={[styles.createButtonText, { color: theme.white }]}>
//               Thử lại
//             </Text>
//           </TouchableOpacity>
//         </View>
//       );
//     }

//     const data = activeTab === "favoriteTab" ? favorites : myRecipes;
//     const filteredData = data.filter((item) =>
//       item?.recipeName?.toLowerCase()?.includes(searchText.toLowerCase())
//     );

//     if (filteredData.length === 0) {
//       return (
//         <View
//           style={[styles.emptyContainer, { backgroundColor: theme.background }]}
//         >
//           <Ionicons
//             name={
//               activeTab === "favoriteTab" ? "heart-outline" : "book-outline"
//             }
//             size={60}
//             color={theme.text}
//           />
//           <Text style={[styles.emptyText, { color: theme.text }]}>
//             {activeTab === "favoriteTab"
//               ? "Chưa có công thức yêu thích"
//               : "Bạn chưa tạo công thức nào"}
//           </Text>
//           {activeTab === "myRecipesTab" && (
//             <TouchableOpacity
//               style={[styles.createButton, { backgroundColor: theme.primary }]}
//               onPress={() => navigation.navigate("CreateRecipe")}
//             >
//               <Text style={[styles.createButtonText, { color: theme.white }]}>
//                 Tạo công thức mới
//               </Text>
//             </TouchableOpacity>
//           )}
//         </View>
//       );
//     }

//     return (
//       <FlatList
//         data={filteredData}
//         keyExtractor={(item) => item.recipeId.toString()}
//         renderItem={renderRecipeItem}
//         contentContainerStyle={styles.recipeListContainer}
//         numColumns={2}
//         columnWrapperStyle={styles.columnWrapper}
//         showsVerticalScrollIndicator={false}
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={onRefresh}
//             colors={[theme.primary]}
//           />
//         }
//         onEndReached={handleLoadMore}
//         onEndReachedThreshold={0.5}
//         ListFooterComponent={renderFooter}
//       />
//     );
//   };

//   return (
//     <LinearGradient
//       colors={[theme.background, theme.lightbg]}
//       style={styles.container}
//     >
//       <Animated.View
//         style={[
//           styles.innerContainer,
//           { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
//         ]}
//       >
//         <Header
//           title={
//             activeTab === "favoriteTab"
//               ? "Công thức yêu thích"
//               : "Công thức của tôi"
//           }
//           showBackButton={false}
//           showMenuButton={true}
//         />
//         <View
//           style={[
//             styles.searchContainer,
//             {
//               backgroundColor: theme.cardBackground,
//               borderBottomColor: theme.line,
//               backgroundColor: theme.background,
//             },
//           ]}
//         >
//           <View
//             style={[
//               styles.searchBar,
//               {
//                 borderColor: theme.secondary,
//                 borderWidth: 1,
//                 borderRadius: 50,
//                 backgroundColor: theme.cardBackground,
//               },
//             ]}
//           >
//             <Ionicons
//               name="search"
//               size={20}
//               color={theme.text}
//               style={styles.searchIcon}
//             />
//             <TextInput
//               onChangeText={debouncedSearch}
//               placeholder="Tìm kiếm công thức..."
//               placeholderTextColor={theme.text}
//               style={[styles.searchInput, { color: theme.text }]}
//             />
//           </View>
//         </View>
//         <View style={[styles.tabContainer, { backgroundColor: theme.lightbg }]}>
//           <TouchableOpacity
//             style={[
//               styles.tab,
//               activeTab === "favoriteTab" && [
//                 styles.activeTab,
//                 { backgroundColor: theme.primary },
//               ],
//             ]}
//             onPress={() => setActiveTab("favoriteTab")}
//             activeOpacity={0.7}
//           >
//             <Ionicons
//               name="heart"
//               size={20}
//               color={activeTab === "favoriteTab" ? theme.white : theme.text}
//             />
//             <Text
//               style={[
//                 styles.tabText,
//                 activeTab === "favoriteTab" && [
//                   styles.activeTabText,
//                   { color: theme.white },
//                 ],
//                 { color: theme.text },
//               ]}
//             >
//               Yêu thích
//             </Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={[
//               styles.tab,
//               activeTab === "myRecipesTab" && [
//                 styles.activeTab,
//                 { backgroundColor: theme.primary },
//               ],
//             ]}
//             onPress={() => setActiveTab("myRecipesTab")}
//             activeOpacity={0.7}
//           >
//             <Ionicons
//               name="book"
//               size={20}
//               color={activeTab === "myRecipesTab" ? theme.white : theme.text}
//             />
//             <Text
//               style={[
//                 styles.tabText,
//                 activeTab === "myRecipesTab" && [
//                   styles.activeTabText,
//                   { color: theme.white },
//                 ],
//                 { color: theme.text },
//               ]}
//             >
//               Của tôi
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {renderContent()}
//         {activeTab === "myRecipesTab" && (
//           <TouchableOpacity
//             style={[styles.fab, { backgroundColor: theme.primary }]}
//             onPress={() => navigation.navigate("CreateRecipe")}
//           >
//             <Ionicons name="add" size={30} color={theme.white} />
//           </TouchableOpacity>
//         )}
//       </Animated.View>
//     </LinearGradient>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   innerContainer: {
//     flex: 1,
//   },
//   searchContainer: {
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//   },
//   searchBar: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderRadius: 20,
//     paddingHorizontal: 16,
//     height: 50,
//     elevation: 4,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.15,
//     shadowRadius: 6,
//   },
//   searchIcon: {
//     marginRight: 12,
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 16,
//   },
//   tabContainer: {
//     flexDirection: "row",
//     marginHorizontal: 16,
//     borderRadius: 15,
//     overflow: "hidden",
//     elevation: 4,
//     marginBottom: 12,
//   },
//   tab: {
//     flex: 1,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     paddingVertical: 14,
//   },
//   activeTab: {
//     // Background color applied inline
//   },
//   tabText: {
//     fontSize: 16,
//     fontWeight: "600",
//     marginLeft: 8,
//   },
//   activeTabText: {
//     // Color applied inline
//   },
//   recipeListContainer: {
//     paddingHorizontal: 12,
//     paddingBottom: 80,
//   },
//   columnWrapper: {
//     justifyContent: "space-between",
//     marginBottom: 12,
//   },
//   recipeContainer: {
//     width: "48%",
//     borderRadius: 20,
//     overflow: "hidden",
//     elevation: 4,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.2,
//     shadowRadius: 8,
//     marginBottom: 12,
//   },
//   dishImage: {
//     width: "100%",
//     height: 160,
//   },
//   dishImageStyle: {
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//   },
//   imageGradient: {
//     flex: 1,
//     justifyContent: "flex-end",
//     padding: 12,
//   },
//   heartIcon: {
//     position: "absolute",
//     top: 12,
//     right: 12,
//     borderRadius: 20,
//     padding: 8,
//     elevation: 2,
//   },
//   ratingContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 12,
//     alignSelf: "flex-start",
//   },
//   ratingText: {
//     marginLeft: 6,
//     fontWeight: "700",
//     fontSize: 13,
//   },
//   recipeInfo: {
//     padding: 12,
//   },
//   dishName: {
//     fontSize: 16,
//     fontWeight: "700",
//     marginBottom: 6,
//   },
//   categoryText: {
//     fontSize: 13,
//     marginBottom: 8,
//   },
//   infoContainer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//   },
//   infoItem: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   infoText: {
//     fontSize: 13,
//     marginLeft: 4,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   loadingText: {
//     marginTop: 16,
//     fontSize: 16,
//   },
//   emptyContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     paddingHorizontal: 40,
//   },
//   emptyText: {
//     marginTop: 16,
//     fontSize: 18,
//     textAlign: "center",
//   },
//   createButton: {
//     marginTop: 20,
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     borderRadius: 25,
//   },
//   createButtonText: {
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   statusBadge: {
//     position: "absolute",
//     top: 12,
//     left: 12,
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 12,
//   },
//   statusApproved: {
//     backgroundColor: "#4CAF50", // Keep hardcoded as it’s specific to status
//   },
//   statusPending: {
//     backgroundColor: "#FFC107",
//   },
//   statusRejected: {
//     backgroundColor: "#F44336",
//   },
//   statusText: {
//     color: "#fff",
//     fontSize: 12,
//     fontWeight: "700",
//   },
//   fab: {
//     position: "absolute",
//     bottom: 24,
//     right: 24,
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     alignItems: "center",
//     justifyContent: "center",
//     elevation: 6,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//   },
//   footerLoader: {
//     paddingVertical: 20,
//     alignItems: "center",
//   },
// });

// export default YeuThich;
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  FlatList,
  ActivityIndicator,
  Dimensions,
  Animated,
  Easing,
  RefreshControl,
  Alert,
} from "react-native";
import React, { useState, useEffect, useRef, useCallback } from "react";
import Icon from "react-native-vector-icons/FontAwesome";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { fetchRecipeById, getPagedRecipes } from "../../api/recipeApi";
import { LinearGradient } from "expo-linear-gradient";
import { fetchMyInfo, getFavoriteByUser } from "../../api/userApi";
import Header from "../../components/Header";
import debounce from "lodash/debounce";
import { getAllRatingsPaged } from "../../api/ratingApi";
import { useTheme } from "../context/ThemeContext";

const { width } = Dimensions.get("window");

const YeuThich = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();

  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [myRecipes, setMyRecipes] = useState([]);
  const [removedItems, setRemovedItems] = useState([]);
  const [activeTab, setActiveTab] = useState("favoriteTab");
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(false); // Added userLoading state
  const [userError, setUserError] = useState(null); // Added userError state
  const [favoriteRecipeIds, setFavoriteRecipeIds] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [recipePage, setRecipePage] = useState(0);
  const [isLoadingRecipes, setIsLoadingRecipes] = useState(false);
  const [recipeError, setRecipeError] = useState(null);
  const [hasMoreRecipes, setHasMoreRecipes] = useState(true);
  const [ratings, setRatings] = useState([]);
  const [ratingsPage, setRatingsPage] = useState(0);
  const [hasMoreRatings, setHasMoreRatings] = useState(true);
  const [isLoadingRatings, setIsLoadingRatings] = useState(false);
  const [ratingsError, setRatingsError] = useState(null);
  const itemsPerPage = 10;

  const handleSearch = (text) => {
    setSearchText(text);
    if (!text.trim()) {
      setRecipes(recipes); // Reset to original recipes
      return;
    }
    const filtered = recipes.filter((recipe) =>
      recipe.name?.toLowerCase().includes(text.toLowerCase())
    );
    setRecipes(filtered);
  };

  // Fetch recipes
  useEffect(() => {
    const loadRecipes = async () => {
      if (!hasMoreRecipes || isLoadingRecipes) return;
      setIsLoadingRecipes(true);
      setRecipeError(null);

      try {
        const data = await getPagedRecipes({
          page: recipePage,
          size: itemsPerPage,
          sort: "generatedDate,desc",
          categoryId: null,
        });
        setRecipes((prev) =>
          recipePage === 0 ? data.content : [...prev, ...data.content]
        );
        setHasMoreRecipes(!data.last);
        setRecipePage((prev) => prev + 1);
      } catch (error) {
        setRecipeError("Không thể tải công thức. Vui lòng thử lại.");
        Alert.alert("Lỗi", "Không thể tải công thức. Vui lòng thử lại.");
      } finally {
        setIsLoadingRecipes(false);
      }
    };
    loadRecipes();
  }, [recipePage, hasMoreRecipes]);

  // Fetch ratings
  useEffect(() => {
    const fetchReviews = async () => {
      if (!hasMoreRatings || isLoadingRatings) return;
      setIsLoadingRatings(true);
      setRatingsError(null);

      try {
        const response = await getAllRatingsPaged({
          page: ratingsPage,
          size: itemsPerPage,
        });

        if (response?.content) {
          const recipesForRatings = await Promise.all(
            response.content.map(async (rating) => {
              try {
                const recipe = await fetchRecipeById(rating.recipeId);
                return recipe;
              } catch (error) {
                console.error(
                  `Lỗi khi lấy công thức ${rating.recipeId}:`,
                  error
                );
                return { recipeName: "Không xác định" };
              }
            })
          );

          const formattedReviews = response.content.map((rating, index) => ({
            id: rating.ratingId,
            user: rating.user?.username || "Ẩn danh",
            avatar:
              rating.user?.avatar ||
              "https://randomuser.me/api/portraits/men/1.jpg",
            recipe: recipesForRatings[index]?.recipeName || "Không xác định",
            rating: rating.ratingScore || 0,
            comment: rating.description || "Không có mô tả",
            date: new Date(rating.date).toLocaleDateString(),
            status: rating.status || "approved",
            recipeId: rating.recipeId,
          }));

          setRatings((prev) =>
            ratingsPage === 0
              ? formattedReviews
              : [...prev, ...formattedReviews]
          );
          setHasMoreRatings(!response.last);
          setRatingsPage((prev) => prev + 1);
        }
      } catch (error) {
        console.error("Lỗi khi lấy đánh giá:", error);
        setRatingsError("Không thể tải đánh giá. Vui lòng thử lại.");
        Alert.alert("Lỗi", "Không thể tải đánh giá. Vui lòng thử lại.");
      } finally {
        setIsLoadingRatings(false);
      }
    };

    fetchReviews();
  }, [ratingsPage, hasMoreRatings, isLoadingRatings]);

  // Fetch user info
  useEffect(() => {
    const getMyInfo = async () => {
      setUserLoading(true);
      setUserError(null);
      try {
        const response = await fetchMyInfo();
        setUser(response);
      } catch (error) {
        console.error("Lỗi khi gọi fetchMyInfo:", error);
        setUserError("Không thể tải thông tin người dùng. Vui lòng thử lại.");
      } finally {
        setUserLoading(false);
      }
    };
    getMyInfo();
  }, []);

  // Fetch favorite recipes
  useEffect(() => {
    const fetchFavoriteStatus = async () => {
      try {
        if (user?.userId) {
          const result = await getFavoriteByUser(user.userId);
          const favoriteRecipeIds = result.map((favorite) => favorite.recipeId);
          setFavoriteRecipeIds(favoriteRecipeIds);
        }
      } catch (error) {
        console.error("Lỗi khi lấy danh sách yêu thích:", error);
      }
    };

    if (user?.userId) {
      fetchFavoriteStatus();
    }
  }, [user?.userId]);

  // Load favorite recipes
  useEffect(() => {
    const loadFavorites = () => {
      setLoading(true);
      try {
        const calculateAverageRating = (recipeId) => {
          const recipeRatings = ratings.filter((r) => r.recipeId === recipeId);
          if (recipeRatings.length === 0) return null;
          const total = recipeRatings.reduce(
            (sum, r) => sum + r.ratingScore,
            0
          );
          return (total / recipeRatings.length).toFixed(1);
        };

        const favoritesData = recipes
          .filter(
            (recipe) =>
              favoriteRecipeIds.includes(recipe.recipeId) &&
              !removedItems.includes(recipe.recipeId)
          )
          .slice(0, recipePage * itemsPerPage)
          .map((recipe) => ({
            ...recipe,
            ratingScore: calculateAverageRating(recipe.recipeId),
          }));

        setFavorites(favoritesData);
        setHasMoreRecipes(
          favoritesData.length <
            recipes.filter(
              (recipe) =>
                favoriteRecipeIds.includes(recipe.recipeId) &&
                !removedItems.includes(recipe.recipeId)
            ).length
        );
      } catch (error) {
        console.error("Lỗi khi lọc công thức yêu thích:", error);
        setFavorites([]);
      } finally {
        setLoading(false);
      }
    };

    if (recipes?.length && favoriteRecipeIds?.length) {
      loadFavorites();
    }
  }, [recipes, favoriteRecipeIds, removedItems, recipePage]);

  // Load my recipes
  useEffect(() => {
    const loadMyRecipes = async () => {
      if (!user?.userId || !recipes?.length) return;
      setLoading(true);
      try {
        const filteredRecipes = recipes
          .filter((recipe) => recipe.userId === user.userId)
          .slice(0, recipePage * itemsPerPage);
        setMyRecipes(filteredRecipes);
        setHasMoreRecipes(
          filteredRecipes.length <
            recipes.filter((recipe) => recipe.userId === user.userId).length
        );
      } catch (error) {
        console.error("Lỗi khi fetch công thức của tôi:", error);
      } finally {
        setLoading(false);
      }
    };

    if (activeTab === "myRecipesTab") {
      loadMyRecipes();
    }
  }, [activeTab, recipes, user, recipePage]);

  // Fade and scale animation on mount
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Pull-to-refresh handler
  const reloadRecipes = useCallback(async () => {
    setRecipePage(0);
    setRecipes([]);
    setHasMoreRecipes(true);
    setRecipeError(null);
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await reloadRecipes();
    setRefreshing(false);
  }, [reloadRecipes]);

  // Debounced search
  const debouncedSearch = useCallback(
    debounce((text) => {
      setSearchText(text);
    }, 300),
    []
  );

  // Handle load more
  const handleLoadMore = useCallback(() => {
    if (!isLoadingRecipes && hasMoreRecipes) {
      setIsLoadingRecipes(true);
      setRecipePage((prevPage) => prevPage + 1);
    }
  }, [isLoadingRecipes, hasMoreRecipes]);

  const toggleFavorite = (id) => {
    setRemovedItems((prev) => [...prev, id]);
  };

  const renderRecipeItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.recipeContainer, { shadowColor: theme.shadow || "#000" }]}
            onPress={() =>
              navigation.navigate("DanhMuc", {
                screen: "ChiTietCongThuc",
                params: {
                  recipeId: String(item.recipeId.id || item.recipeId),
                  fromScreen: "YeuThich",
                },
              })
            }
      activeOpacity={0.7}
    >
      <ImageBackground
        source={{
          uri: item.recipeImage || "https://via.placeholder.com/150",
        }}
        style={styles.dishImage}
        imageStyle={styles.dishImageStyle}
      >
        <LinearGradient colors={["transparent"]} style={styles.imageGradient}>
          {activeTab === "favoriteTab" && (
            <TouchableOpacity
              style={[styles.heartIcon, { backgroundColor: theme.lightbg }]}
              onPress={() => toggleFavorite(item.recipeId)}
            >
              <Icon name="heart" size={20} color={theme.accent} />
            </TouchableOpacity>
          )}
          {activeTab === "favoriteTab" && (
            <View
              style={[
                styles.ratingContainer,
                { backgroundColor: theme.lightbg },
              ]}
            >
              <Icon name="star" size={14} color={theme.accent} />
              <Text style={[styles.ratingText, { color: theme.text }]}>
                {item.ratingScore || "4.7"}
              </Text>
            </View>
          )}
          {activeTab === "myRecipesTab" && item.state && (
            <View
              style={[
                styles.statusBadge,
                item.state === "APPROVED" && styles.statusApproved,
                item.state === "PENDING" && styles.statusPending,
                item.state === "REJECTED" && styles.statusRejected,
              ]}
            >
              <Text style={[styles.statusText, { color: theme.white }]}>
                {item.state === "APPROVED"
                  ? "Đã duyệt"
                  : item.state === "PENDING"
                  ? "Đang chờ"
                  : "Từ chối"}
              </Text>
            </View>
          )}
        </LinearGradient>
      </ImageBackground>
      <View
        style={[styles.recipeInfo, { backgroundColor: theme.cardBackground }]}
      >
        <Text
          style={[styles.dishName, { color: theme.text }]}
          numberOfLines={1}
        >
          {item.recipeName || "Tên công thức"}
        </Text>
        <Text style={[styles.categoryText, { color: theme.primary }]}>
          Danh mục {item.categoryId || "Chưa xác định"}
        </Text>
        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Icon name="clock-o" size={12} color={theme.text} />
            <Text style={[styles.infoText, { color: theme.text }]}>
              {item.cookingTime ? `${item.cookingTime} phút` : "30 phút"}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Icon name="user" size={12} color={theme.text} />
            <Text style={[styles.infoText, { color: theme.text }]}>
              {item.numberOfPeople ? `${item.numberOfPeople} người` : "2 người"}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
  const renderFooter = () => {
    if (!isLoadingRecipes) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={theme.primary} />
      </View>
    );
  };
  const renderContent = () => {
    if (loading || isLoadingRecipes || isLoadingRatings || userLoading) {
      return (
        <View
          style={[
            styles.loadingContainer,
            { backgroundColor: theme.background },
          ]}
        >
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={[styles.loadingText, { color: theme.text }]}>
            Đang tải dữ liệu...
          </Text>
        </View>
      );
    }

    if (recipeError || ratingsError || userError) {
      return (
        <View
          style={[styles.emptyContainer, { backgroundColor: theme.background }]}
        >
          <Icon name="exclamation-circle" size={60} color={theme.error} />
          <Text style={[styles.emptyText, { color: theme.text }]}>
            {recipeError || ratingsError || userError}
          </Text>
          <TouchableOpacity
            style={[styles.createButton, { backgroundColor: theme.primary }]}
            onPress={onRefresh}
          >
            <Text style={[styles.createButtonText, { color: theme.white }]}>
              Thử lại
            </Text>
          </TouchableOpacity>
        </View>
      );
    }

    const data = activeTab === "favoriteTab" ? favorites : myRecipes;
    const filteredData = data.filter((item) =>
      item?.recipeName?.toLowerCase()?.includes(searchText.toLowerCase())
    );

    if (filteredData.length === 0) {
      return (
        <View
          style={[styles.emptyContainer, { backgroundColor: theme.background }]}
        >
          <Ionicons
            name={
              activeTab === "favoriteTab" ? "heart-outline" : "book-outline"
            }
            size={60}
            color={theme.secondary}
          />
          <Text style={[styles.emptyText, { color: theme.text }]}>
            {activeTab === "favoriteTab"
              ? "Chưa có công thức yêu thích"
              : "Bạn chưa tạo công thức nào"}
          </Text>
          {activeTab === "myRecipesTab" && (
            <TouchableOpacity
              style={[styles.createButton, { backgroundColor: theme.primary }]}
              onPress={() => navigation.navigate("CreateRecipe")}
            >
              <Text style={[styles.createButtonText, { color: theme.white }]}>
                Tạo công thức mới
              </Text>
            </TouchableOpacity>
          )}
        </View>
      );
    }

    return (
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.recipeId.toString()}
        renderItem={renderRecipeItem}
        contentContainerStyle={styles.recipeListContainer}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[theme.primary]}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
      />
    );
  };

  return (
    <LinearGradient
      colors={[theme.background, theme.lightbg]}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.innerContainer,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <Header
          title={
            activeTab === "favoriteTab"
              ? "Công thức yêu thích"
              : "Công thức của tôi"
          }
          showBackButton={false}
          showMenuButton={true}
        />
        <View
          style={[
            styles.searchContainer,
            { backgroundColor: theme.background },
          ]}
        >
          <View
            style={[
              styles.searchBar,
              {
                borderColor: theme.text,
                backgroundColor: theme.cardBackground,
              },
            ]}
          >
            <Ionicons
              name="search"
              size={20}
              color={theme.text}
              style={styles.searchIcon}
            />
            <TextInput
              onChangeText={debouncedSearch}
              placeholder="Tìm kiếm công thức..."
              placeholderTextColor={theme.input}
              style={[styles.searchInput, { color: theme.text }]}
            />
          </View>
        </View>
        <View
          style={[
            styles.tabContainer,
            { backgroundColor: theme.cardBackground },
          ]}
        >
          {/* Tab Yêu thích */}
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === "favoriteTab" && {
                ...styles.activeTab,
                backgroundColor: theme.primary,
              },
            ]}
            onPress={() => setActiveTab("favoriteTab")}
            activeOpacity={0.7}
          >
            <Ionicons
              name="heart"
              size={20}
              color={activeTab === "favoriteTab" ? theme.white : theme.text}
              style={{ marginRight: 6 }}
            />
            <Text
              style={[
                styles.tabText,
                {
                  color: activeTab === "favoriteTab" ? theme.white : theme.text,
                },
              ]}
            >
              Yêu thích
            </Text>
          </TouchableOpacity>

          {/* Tab Của tôi */}
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === "myRecipesTab" && {
                ...styles.activeTab,
                backgroundColor: theme.primary,
              },
            ]}
            onPress={() => setActiveTab("myRecipesTab")}
            activeOpacity={0.7}
          >
            <Ionicons
              name="book"
              size={20}
              color={activeTab === "myRecipesTab" ? theme.white : theme.text}
              style={{ marginRight: 6 }}
            />
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    activeTab === "myRecipesTab" ? theme.white : theme.text,
                },
              ]}
            >
              Của tôi
            </Text>
          </TouchableOpacity>
        </View>

        {renderContent()}
        {activeTab === "myRecipesTab" && (
          <TouchableOpacity
            style={[
              styles.fab,
              {
                backgroundColor: theme.primary,
                shadowColor: theme.shadow || "#000",
              },
            ]}
            onPress={() => navigation.navigate("CreateRecipe")}
          >
            <Ionicons name="add" size={30} color={theme.white} />
          </TouchableOpacity>
        )}
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 50,
    borderWidth: 1,
    elevation: 4,
    //shadowOffset: { width: 0, height: 2 },
    //shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  tabContainer: {
    flexDirection: "row",
    marginHorizontal: 16,
    borderRadius: 15,
    overflow: "hidden",
    elevation: 4,
    marginBottom: 12,
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
  },
  activeTab: {
    // Background color applied inline
  },
  tabText: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  recipeListContainer: {
    paddingHorizontal: 12,
    paddingBottom: 80,
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
  recipeContainer: {
    width: "48%",
    borderRadius: 20,
    overflow: "hidden",
    elevation: 4,
    marginBottom: 12,
  },
  dishImage: {
    width: "100%",
    height: 160,
  },
  dishImageStyle: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  imageGradient: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 12,
  },
  heartIcon: {
    position: "absolute",
    top: 12,
    right: 12,
    borderRadius: 20,
    padding: 8,
    elevation: 2,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  ratingText: {
    marginLeft: 6,
    fontWeight: "700",
    fontSize: 13,
  },
  recipeInfo: {
    padding: 12,
  },
  dishName: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 6,
  },
  categoryText: {
    fontSize: 13,
    marginBottom: 8,
  },
  infoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  infoText: {
    fontSize: 13,
    marginLeft: 4,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 18,
    textAlign: "center",
  },
  createButton: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  statusBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusApproved: {
    backgroundColor: "#4CAF50",
  },
  statusPending: {
    backgroundColor: "#FFC107",
  },
  statusRejected: {
    backgroundColor: "#F44336",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: "center",
  },
});

export default YeuThich;
