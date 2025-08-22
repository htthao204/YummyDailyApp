// import {
//   StyleSheet,
//   Text,
//   View,
//   FlatList,
//   ActivityIndicator,
//   TouchableOpacity,
//   Image,
//   Dimensions,
//   TextInput,
//   Keyboard,
//   ScrollView,
//   RefreshControl,
//   Animated,
//   KeyboardAvoidingView,
//   Platform,
// } from "react-native";
// import React, {
//   useState,
//   useEffect,
//   useCallback,
//   useRef,
//   useMemo,
// } from "react";
// import { useNavigation, useRoute } from "@react-navigation/native";
// import color from "../../utils/color";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import Header from "../../components/Header";
// import { useCategories } from "../context/CategoryContext";
// import { useRecipes } from "../context/RecipeContext";
// import { searchCategories } from "../../api/CategoryApi";

// const { width } = Dimensions.get("window");
// const CARD_WIDTH = width * 0.9;
// const SPACING = 16;
// const CATEGORY_IMAGE_SIZE = 70;

// const DanhMuc = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const categoryId = route?.params?.categoryId;

//   const {
//     recipes,
//     loading: recipeLoading,
//     error: recipeError,
//     reloadRecipes,
//   } = useRecipes();
//   //console.log("recipe cong thuc:", recipes);

//   const {
//     categories,
//     loading: categoryLoading,
//     error: categoryError,
//     reloadCategories,
//   } = useCategories();
//   const [selectedCategory, setSelectedCategory] = useState({
//     categoryId: "all",
//     categoryName: "Tất cả",
//     categoryImage: null,
//   });

//   const [text, setText] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [isSearching, setIsSearching] = useState(false);
//   const [isFocused, setIsFocused] = useState(false);
//   const [refreshing, setRefreshing] = useState(false);
//   const fadeAnim = useRef(new Animated.Value(0)).current;

//   // Memoized reloadRecipes to prevent unnecessary re-renders
//   const memoizedReloadRecipes = useCallback(
//     async (categoryId) => {
//       if (categoryId) {
//         await reloadRecipes(categoryId);
//       }
//     },
//     [reloadRecipes]
//   );

//   // Handle pull-to-refresh
//   const onRefresh = useCallback(async () => {
//     setRefreshing(true);
//     try {
//       await reloadCategories();
//       if (selectedCategory) {
//         await memoizedReloadRecipes(selectedCategory.categoryId);
//       }
//     } catch (error) {
//       console.error("Lỗi khi làm mới:", error);
//     } finally {
//       setRefreshing(false);
//     }
//   }, [selectedCategory, memoizedReloadRecipes, reloadCategories]);

//   //   useEffect(() => {
//   //     if (categories.length > 0 && !selectedCategory) {
//   //       setSelectedCategory(categories[0]);
//   //     }
//   //   }, [categories, selectedCategory]);

//   // Load recipes and animate when category changes
//   useEffect(() => {
//     const loadInitialData = async () => {
//       await reloadCategories();
//       await reloadRecipes(); // Load tất cả công thức ngay từ đầu
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 300,
//         useNativeDriver: true,
//       }).start();
//     };
//     loadInitialData();
//   }, []);
//   useEffect(() => {
//     if (selectedCategory) {
//       const fetchRecipes = async () => {
//         await reloadRecipes(selectedCategory.categoryId);
//         Animated.timing(fadeAnim, {
//           toValue: 1,
//           duration: 300,
//           useNativeDriver: true,
//         }).start();
//       };
//       fetchRecipes();
//     }
//   }, [selectedCategory?.categoryId]);
//   // Handle search
//   const handleSearch = useCallback(async (keyword) => {
//     if (!keyword.trim()) {
//       setSearchResults([]);
//       setIsSearching(false);
//       return;
//     }
//     try {
//       setIsSearching(true);
//       const response = await searchCategories(keyword);
//       setSearchResults(Array.isArray(response) ? response : []);
//     } catch (error) {
//       console.error("Lỗi khi tìm kiếm danh mục:", error);
//       setSearchResults([]);
//     } finally {
//       setIsSearching(false);
//     }
//   }, []);

//   const handleBack = useCallback(() => {
//     setText("");
//     setSearchResults([]);
//     setIsSearching(false);
//     setIsFocused(false);
//     Keyboard.dismiss();
//   }, []);

//   // Debounce search
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       if (text) handleSearch(text);
//       else setSearchResults([]);
//     }, 500);
//     return () => clearTimeout(timer);
//   }, [text, handleSearch]);

//   const displayCategories = useMemo(
//     () =>
//       searchResults.length > 0 || isSearching ? searchResults : categories,
//     [searchResults, isSearching, categories]
//   );

//   // Render category item
//   const renderCategoryItem = useCallback(
//     ({ item }) => (
//       <TouchableOpacity
//         accessibilityLabel={`Chọn danh mục ${item.categoryName}`}
//         onPress={() => {
//           if (item.categoryId === "all") {
//             showAllRecipes();
//           } else if (selectedCategory?.categoryId !== item.categoryId) {
//             setSelectedCategory(item);
//             fadeAnim.setValue(0);
//           }
//         }}
//         style={[
//           styles.categoryItem,
//           (selectedCategory?.categoryId === item.categoryId ||
//             (item.categoryId === "all" && !selectedCategory)) &&
//             styles.categoryItemSelected,
//         ]}
//       >
//         <View style={styles.categoryImageContainer}>
//           {item.categoryImage ? (
//             <Image
//               source={{ uri: item.categoryImage }}
//               style={styles.categoryImage}
//               resizeMode="cover"
//             />
//           ) : (
//             <Ionicons name="apps" size={24} color={color.mainColor} />
//           )}
//         </View>
//         <Text
//           style={[
//             styles.categoryText,
//             (selectedCategory?.categoryId === item.categoryId ||
//               (item.categoryId === "all" && !selectedCategory)) &&
//               styles.categoryTextSelected,
//           ]}
//         >
//           {item.categoryName}
//         </Text>
//       </TouchableOpacity>
//     ),
//     [selectedCategory, fadeAnim, showAllRecipes]
//   );

//   // Render recipe item
//   const renderRecipeItem = useCallback(
//     ({ item }) => (
//       <Animated.View style={{ opacity: fadeAnim }}>
//         <TouchableOpacity
//           accessibilityLabel={`Xem công thức ${item.recipeName}`}
//           style={styles.dishCard}
//           activeOpacity={0.8}
//           onPress={() => navigation.navigate("ChiTietCongThuc", item)}
//         >
//           <Image
//             source={{ uri: item.recipeImage }}
//             style={styles.dishImage}
//             resizeMode="cover"
//           />
//           <View style={styles.dishInfo}>
//             <Text style={styles.dishName} numberOfLines={1}>
//               {item.recipeName}
//             </Text>

//             <View style={styles.dishFooter}>
//               <View style={styles.infoContainer}>
//                 <Ionicons name="time" size={14} color="gold" />
//                 <Text style={styles.infoText}>{item.cookingTime} phút</Text>
//               </View>
//               <View style={styles.infoContainer}>
//                 <Ionicons name="people" size={14} color="gold" />
//                 <Text style={styles.infoText}>
//                   {item.numberOfPeople || "4 người"}
//                 </Text>
//               </View>
//               <View style={styles.ratingContainer}>
//                 <Ionicons name="star" size={14} color="#FFD700" />
//                 <Text style={styles.ratingText}>{item.rating || "4.0"}</Text>
//               </View>
//             </View>
//           </View>
//         </TouchableOpacity>
//       </Animated.View>
//     ),
//     [navigation, fadeAnim]
//   );
//   const displayCategoriesWithAll = useMemo(() => {
//     const baseCategories =
//       searchResults.length > 0 || isSearching ? searchResults : categories;

//     return [
//       { categoryId: "all", categoryName: "Tất cả", categoryImage: null },
//       ...baseCategories,
//     ];
//   }, [searchResults, isSearching, categories]);
//   //   useEffect(() => showAllRecipes);
//   const showAllRecipes = useCallback(() => {
//     setSelectedCategory({
//       categoryId: "all",
//       categoryName: "Tất cả",
//       categoryImage: null,
//     });
//     fadeAnim.setValue(0);
//     Animated.timing(fadeAnim, {
//       toValue: 1,
//       duration: 300,
//       useNativeDriver: true,
//     }).start();
//   }, [fadeAnim]);
//   // Memoized recipes to prevent unnecessary re-renders
//   const filteredRecipes = useMemo(() => {
//     if (selectedCategory.categoryId === "all") return recipes;
//     return recipes.filter(
//       (recipe) => recipe.categoryId === selectedCategory.categoryId
//     );
//   }, [recipes, selectedCategory]);

//   if (categoryLoading) {
//     return (
//       <View style={styles.loadingContainer}>
//         <ActivityIndicator size="large" color={color.mainColor} />
//       </View>
//     );
//   }

//   if (categoryError) {
//     return (
//       <View style={styles.errorContainer}>
//         <Text style={styles.errorText}>{categoryError}</Text>
//         <TouchableOpacity style={styles.retryButton} onPress={reloadCategories}>
//           <Text style={styles.retryButtonText}>Thử lại</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   }

//   return (
//     <KeyboardAvoidingView
//       style={{ flex: 1 }}
//       behavior={Platform.OS === "ios" ? "padding" : undefined}
//     >
//       <View style={styles.container}>
//         <Header
//           title={"Danh mục công thức"}
//           showBackButton={false}
//           showMenuButton={true}
//         />
//         <View style={styles.searchContainer}>
//           {(isFocused || text.length > 0) && (
//             <TouchableOpacity
//               accessibilityLabel="Quay lại"
//               onPress={handleBack}
//               style={styles.backButton}
//             >
//               <Ionicons name="arrow-back" size={24} color={color.darkgray} />
//             </TouchableOpacity>
//           )}
//           <View
//             style={[
//               styles.inputContainer,
//               isFocused && styles.inputContainerFocused,
//             ]}
//           >
//             <Ionicons
//               name="search-outline"
//               size={18}
//               color={isFocused ? color.mainColor : color.darkgray}
//               style={styles.searchIcon}
//             />
//             <TextInput
//               onChangeText={setText}
//               value={text}
//               placeholder="Tìm kiếm công thức..."
//               placeholderTextColor={color.darkgray}
//               style={styles.input}
//               onFocus={() => setIsFocused(true)}
//               onBlur={() => setIsFocused(false)}
//               clearButtonMode="while-editing"
//               returnKeyType="search"
//               onSubmitEditing={() => handleSearch(text)}
//               accessibilityLabel="Tìm kiếm danh mục công thức"
//             />
//             {text.length > 0 && (
//               <TouchableOpacity
//                 accessibilityLabel="Xóa tìm kiếm"
//                 onPress={() => setText("")}
//               >
//                 <Ionicons
//                   name="close-circle"
//                   size={18}
//                   color={color.darkgray}
//                 />
//               </TouchableOpacity>
//             )}
//           </View>
//         </View>

//         <ScrollView
//           refreshControl={
//             <RefreshControl
//               refreshing={refreshing}
//               onRefresh={onRefresh}
//               colors={[color.mainColor]}
//               tintColor={color.mainColor}
//             />
//           }
//         >
//           <View
//             style={[styles.sectionContainer, { marginBottom: SPACING - 20 }]}
//           >
//             <Text style={styles.sectionTitle}>Danh mục</Text>
//             {isSearching ? (
//               <View style={styles.loadingSmallContainer}>
//                 <ActivityIndicator size="small" color={color.mainColor} />
//               </View>
//             ) : displayCategoriesWithAll.length > 0 ? (
//               <FlatList
//                 data={displayCategoriesWithAll}
//                 horizontal
//                 showsHorizontalScrollIndicator={false}
//                 keyExtractor={(item) => item.categoryId.toString()}
//                 renderItem={renderCategoryItem}
//                 contentContainerStyle={styles.categoryListContent}
//               />
//             ) : (
//               <View style={styles.emptyContainer}>
//                 <Ionicons name="search-off" size={50} color={color.darkgray} />
//                 <Text style={styles.emptyText}>
//                   {text.length > 0
//                     ? "Không tìm thấy danh mục nào"
//                     : "Chưa có danh mục"}
//                 </Text>
//               </View>
//             )}
//           </View>

//           <View style={styles.sectionContainer}>
//             {/* <View style={styles.sectionHeader}>
//             <Text style={styles.sectionTitle}>
//               {selectedCategory
//                 ? selectedCategory.categoryName
//                 : "Tất cả công thức"}
//             </Text>
//           </View> */}

//             {recipeLoading ? (
//               <View style={styles.loadingSmallContainer}>
//                 <ActivityIndicator size="small" color={color.mainColor} />
//               </View>
//             ) : recipeError ? (
//               <View style={styles.emptyContainer}>
//                 <Ionicons
//                   name="alert-circle-outline"
//                   size={50}
//                   color={color.darkgray}
//                 />
//                 <Text style={styles.emptyText}>
//                   {recipeError || "Lỗi khi tải công thức"}
//                 </Text>
//                 <TouchableOpacity
//                   style={styles.retryButton}
//                   onPress={reloadRecipes}
//                 >
//                   <Text style={styles.retryButtonText}>Thử lại</Text>
//                 </TouchableOpacity>
//               </View>
//             ) : filteredRecipes.length > 0 ? (
//               <FlatList
//                 data={filteredRecipes}
//                 scrollEnabled={false}
//                 renderItem={renderRecipeItem}
//                 keyExtractor={(item) => `recipe-${item.recipeId}`}
//                 contentContainerStyle={styles.recipeListContent}
//               />
//             ) : (
//               <View style={styles.emptyContainer}>
//                 <Ionicons
//                   name="fast-food-outline"
//                   size={50}
//                   color={color.darkgray}
//                 />
//                 <Text style={styles.emptyText}>
//                   {selectedCategory
//                     ? "Chưa có công thức nào trong danh mục này"
//                     : "Chưa có công thức nào"}
//                 </Text>
//               </View>
//             )}
//           </View>
//         </ScrollView>
//       </View>
//     </KeyboardAvoidingView>
//   );
// };

// // Styles remain unchanged
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: color.lightBackground,
//   },
//   sectionContainer: {
//     marginTop: SPACING,
//     backgroundColor: color.white,
//     padding: SPACING,
//     borderRadius: 12,
//     marginHorizontal: SPACING,
//     marginBottom: SPACING + 100,
//   },
//   sectionHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: SPACING,
//   },
//   sectionTitle: {
//     fontSize: 20,
//     fontWeight: "700",
//     color: color.darkText,
//   },
//   searchContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     padding: SPACING,
//     backgroundColor: color.white,
//     borderBottomColor: color.borderColor,
//   },
//   backButton: {
//     marginRight: 10,
//     padding: 5,
//   },
//   inputContainer: {
//     flex: 1,
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: color.lightGray,
//     borderRadius: 25,
//     paddingHorizontal: 15,
//     paddingVertical: 10,
//   },
//   inputContainerFocused: {
//     backgroundColor: color.white,
//     borderWidth: 1,
//     borderColor: color.mainColor,
//     shadowColor: color.mainColor,
//     shadowOffset: { width: 0, height: 0 },
//     shadowOpacity: 0.2,
//     shadowRadius: 8,
//     elevation: 3,
//   },
//   searchIcon: {
//     marginRight: 10,
//   },
//   input: {
//     flex: 1,
//     fontSize: 16,
//     color: color.black,
//     paddingVertical: 0,
//     fontFamily: "sans-serif-medium",
//   },
//   categoryListContent: {
//     paddingRight: SPACING,
//   },
//   categoryItem: {
//     alignItems: "center",
//     width: 90,
//   },
//   categoryImageContainer: {
//     width: CATEGORY_IMAGE_SIZE,
//     height: CATEGORY_IMAGE_SIZE,
//     borderRadius: CATEGORY_IMAGE_SIZE / 2,
//     backgroundColor: color.lightBackground,
//     justifyContent: "center",
//     alignItems: "center",
//     borderWidth: 2,
//     borderColor: color.lightGray,
//     marginBottom: 8,
//   },
//   categoryItemSelected: {
//     borderColor: color.mainColor,
//   },
//   categoryImage: {
//     width: CATEGORY_IMAGE_SIZE - 10,
//     height: CATEGORY_IMAGE_SIZE - 10,
//     borderRadius: (CATEGORY_IMAGE_SIZE - 10) / 2,
//   },
//   categoryText: {
//     fontSize: 13,
//     color: color.darkgray,
//     textAlign: "center",
//     flexWrap: "wrap",
//   },
//   categoryTextSelected: {
//     color: color.mainColor,
//     fontWeight: "bold",
//   },
//   recipeListContent: {
//     paddingBottom: SPACING,
//   },
//   dishCard: {
//     width: "100%",
//     marginBottom: SPACING,
//     borderRadius: 12,
//     backgroundColor: color.white,
//     overflow: "hidden",
//     elevation: 3,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.15,
//     shadowRadius: 6,
//     backgroundColor: color.lightGray,
//   },
//   dishImage: {
//     width: "100%",
//     height: 200,
//     borderTopLeftRadius: 12,
//     borderTopRightRadius: 12,
//   },
//   dishInfo: {
//     padding: SPACING,
//   },
//   dishName: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: color.darkText,
//     marginBottom: 8,
//   },
//   dishDescription: {
//     fontSize: 14,
//     color: color.grayText,
//     marginBottom: 12,
//     lineHeight: 20,
//   },
//   dishFooter: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   infoContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   infoText: {
//     fontSize: 13,
//     color: color.darkText,
//     marginLeft: 6,
//   },
//   ratingContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: color.lightBackground,
//     borderRadius: 12,
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//   },
//   ratingText: {
//     fontSize: 13,
//     color: color.darkText,
//     marginLeft: 4,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: color.white,
//   },
//   loadingSmallContainer: {
//     paddingVertical: 20,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   errorContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//     backgroundColor: color.white,
//   },
//   errorText: {
//     color: color.error,
//     fontSize: 16,
//     textAlign: "center",
//     marginBottom: 20,
//   },
//   retryButton: {
//     backgroundColor: color.mainColor,
//     paddingHorizontal: 24,
//     paddingVertical: 10,
//     borderRadius: 8,
//   },
//   retryButtonText: {
//     color: color.white,
//     fontWeight: "600",
//     fontSize: 14,
//   },
//   emptyContainer: {
//     paddingVertical: 40,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   emptyText: {
//     fontSize: 16,
//     color: color.darkgray,
//     marginTop: 10,
//     textAlign: "center",
//   },
// });

// export default DanhMuc;
