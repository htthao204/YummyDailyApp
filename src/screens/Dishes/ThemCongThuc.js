// import React, { useState, useEffect, useMemo } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Image,
//   Platform,
//   KeyboardAvoidingView,
//   Alert,
//   Modal,
//   Keyboard,
//   TouchableWithoutFeedback,
// } from "react-native";
// import * as ImagePicker from "expo-image-picker";
// import LottieView from "lottie-react-native";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import { LinearGradient } from "expo-linear-gradient";
// import WheelPicker from "react-native-wheely";
// import ModalSelector from "react-native-modal-selector";

// import BackButton from "../../components/BackButton";
// import { useCategories } from "../context/CategoryContext";
// import { useTheme } from "../context/ThemeContext";

// const ThemCongThuc = ({ navigation }) => {
//   const { theme } = useTheme(); // Sử dụng theme
//   const [recipeName, setRecipeName] = useState("");
//   const [description, setDescription] = useState("");
//   const [image, setImage] = useState(null);
//   const [cookingTime, setCookingTime] = useState("");
//   const [difficulty, setDifficulty] = useState("Dễ");
//   const [servings, setServings] = useState("");
//   const [videoUrl, setVideoUrl] = useState("");
//   const [ingredients, setIngredients] = useState([{ name: "" }]);
//   const [steps, setSteps] = useState([{ image: null, description: "" }]);
//   const [showTimePicker, setShowTimePicker] = useState(false);
//   const [tempCookingTime, setTempCookingTime] = useState(30);
//   const [category, setCategory] = useState(null);

//   const {
//     categories,
//     loading: categoryLoading,
//     error: categoryError,
//     reloadCategories,
//   } = useCategories();
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const timeOptions = Array.from({ length: 180 }, (_, i) => (i + 1).toString());

//   const difficultyOptions = [
//     { key: "Dễ", label: "Dễ" },
//     { key: "Trung bình", label: "Trung bình" },
//     { key: "Khó", label: "Khó" },
//   ];

//   const categoryOptions = categories.map((cat) => ({
//     key: cat.categoryId || cat.categoryName,
//     label: cat.categoryName,
//   }));

//   const handleTimePickerConfirm = () => {
//     setCookingTime(tempCookingTime.toString());
//     setShowTimePicker(false);
//   };

//   const handleTimePickerCancel = () => {
//     setShowTimePicker(false);
//   };

//   const pickImage = async () => {
//     const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
//     if (status !== "granted") {
//       Alert.alert(
//         "Cần quyền truy cập",
//         "Ứng dụng cần quyền truy cập thư viện ảnh"
//       );
//       return;
//     }

//     let result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       allowsEditing: true,
//       aspect: [4, 3],
//       quality: 0.8,
//     });

//     if (!result.canceled) {
//       setImage(result.assets[0].uri);
//     }
//   };

//   const addIngredient = () => {
//     setIngredients([...ingredients, { name: "" }]);
//   };

//   const removeIngredient = (index) => {
//     if (ingredients.length > 1) {
//       const updated = ingredients.filter((_, i) => i !== index);
//       setIngredients(updated);
//     }
//   };

//   const updateIngredient = (index, key, value) => {
//     const updated = [...ingredients];
//     updated[index][key] = value;
//     setIngredients(updated);
//   };

//   const addStep = () => {
//     setSteps([...steps, { image: null, description: "" }]);
//   };

//   const removeStep = (index) => {
//     if (steps.length > 1) {
//       const updated = steps.filter((_, i) => i !== index);
//       setSteps(updated);
//     }
//   };

//   const updateStep = (index, key, value) => {
//     const updated = [...steps];
//     updated[index][key] = value;
//     setSteps(updated);
//   };

//   const validateForm = () => {
//     if (!recipeName.trim()) {
//       Alert.alert("Lỗi", "Vui lòng nhập tên món ăn");
//       return false;
//     }
//     if (!description.trim()) {
//       Alert.alert("Lỗi", "Vui lòng nhập mô tả món ăn");
//       return false;
//     }
//     if (!image) {
//       Alert.alert("Lỗi", "Vui lòng chọn ảnh đại diện");
//       return false;
//     }
//     if (!servings.trim()) {
//       Alert.alert("Lỗi", "Vui lòng nhập số khẩu phần");
//       return false;
//     }
//     if (!cookingTime.trim()) {
//       Alert.alert("Lỗi", "Vui lòng nhập thời gian nấu");
//       return false;
//     }
//     if (!category) {
//       Alert.alert("Lỗi", "Vui lòng chọn danh mục");
//       return false;
//     }
//     if (ingredients.some((ing) => !ing.name.trim())) {
//       Alert.alert("Lỗi", "Vui lòng nhập đầy đủ nguyên liệu");
//       return false;
//     }
//     if (steps.some((step) => !step.description.trim())) {
//       Alert.alert("Lỗi", "Vui lòng nhập đầy đủ các bước thực hiện");
//       return false;
//     }
//     return true;
//   };

//   const saveRecipe = () => {
//     if (validateForm()) {
//       const recipeData = {
//         recipeName,
//         description,
//         image,
//         cookingTime,
//         difficulty,
//         servings,
//         category,
//         ingredients,
//         steps,
//       };
//       console.log("Recipe data:", recipeData);
//       Alert.alert("Thành công", "Công thức đã được lưu!");
//       navigation.goBack();
//     }
//   };

//   // Di chuyển StyleSheet.create vào đây và dùng useMemo
//   const styles = useMemo(
//     () =>
//       StyleSheet.create({
//         container: {
//           flex: 1,
//           width: "100%",
//           backgroundColor: theme.background, // Thay mặc định
//         },
//         header: {
//           flexDirection: "row",
//           alignItems: "center",
//           justifyContent: "space-between",
//           paddingTop: Platform.OS === "ios" ? 50 : 40,
//           paddingBottom: 20,
//           paddingHorizontal: 20,
//           borderBottomLeftRadius: 30,
//           borderBottomRightRadius: 30,
//           shadowColor: theme.shadow || "#000", // Thay #000
//           shadowOffset: { width: 0, height: 4 },
//           shadowOpacity: 0.2,
//           shadowRadius: 5,
//           elevation: 8,
//         },
//         backButton: {
//           padding: 8,
//           borderRadius: 20,
//           backgroundColor: "rgba(255,255,255,0.3)",
//           width: 40,
//           height: 40,
//           justifyContent: "center",
//           alignItems: "center",
//         },
//         headerTitle: {
//           fontSize: 20,
//           fontWeight: "bold",
//           color: theme.white || "#FFF", // Thay #FFF
//           marginLeft: 15,
//           textAlign: "center",
//         },
//         headerAnimation: {
//           width: 70,
//           height: 70,
//         },
//         card: {
//           backgroundColor: theme.cardBackground, // Thay #FFF
//           borderRadius: 15,
//           marginHorizontal: 20,
//           marginTop: 20,
//           padding: 15,
//           shadowColor: theme.shadow || "#000", // Thay #000
//           shadowOffset: { width: 0, height: 2 },
//           shadowOpacity: 0.1,
//           shadowRadius: 4,
//           elevation: 3,
//         },
//         formContainer: {
//           paddingHorizontal: 20,
//           marginTop: 10,
//         },
//         modalSelector: {
//           width: "100%",
//           borderWidth: 1,
//           borderColor: theme.line || "#FFE5E9", // Thay #FFE5E9
//           borderRadius: 12,
//           paddingHorizontal: 15,
//           paddingVertical: 12,
//           backgroundColor: theme.cardBackground, // Thay #FFF9FA
//           fontSize: 15,
//           color: theme.text, // Thay #333
//         },
//         formGroup: {
//           marginBottom: 15,
//         },
//         row: {
//           flexDirection: "row",
//           justifyContent: "space-between",
//         },
//         label: {
//           fontWeight: "600",
//           marginBottom: 8,
//           color: theme.text, // Thay #555
//           fontSize: 15,
//         },
//         required: {
//           color: theme.primary, // Thay color.mainColor
//         },
//         input: {
//           borderWidth: 1,
//           borderColor: theme.line || "#FFE5E9", // Thay #FFE5E9
//           borderRadius: 12,
//           paddingHorizontal: 15,
//           paddingVertical: 12,
//           backgroundColor: theme.cardBackground, // Thay #FFF9FA
//           fontSize: 15,
//           color: theme.text, // Thay #333
//         },
//         multilineInput: {
//           minHeight: 80,
//           textAlignVertical: "top",
//         },
//         inputWithIcon: {
//           position: "relative",
//         },
//         inputIcon: {
//           position: "absolute",
//           left: 12,
//           top: 12,
//           color: theme.primary, // Thay color.mainColor
//         },
//         inputText: {
//           fontSize: 15,
//           color: theme.text, // Thay #333 hoặc #999
//         },
//         inputTextFilled: {
//           color: theme.text, // Thay #333
//         },
//         inputTextPlaceholder: {
//           color: theme.text, // Thay #999
//         },
//         inputWithDelete: {
//           flexDirection: "row",
//           alignItems: "center",
//         },
//         deleteButton: {
//           padding: 10,
//           marginLeft: 8,
//         },
//         imagePicker: {
//           borderRadius: 12,
//           alignItems: "center",
//           justifyContent: "center",
//           backgroundColor: theme.cardBackground, // Thay #FFF9FA
//           borderWidth: 1,
//           borderColor: theme.line || "#FFE5E9", // Thay #FFE5E9
//           height: 200,
//         },
//         imagePickerWithImage: {
//           padding: 0,
//           overflow: "hidden",
//         },
//         imagePickerContent: {
//           alignItems: "center",
//           padding: 20,
//         },
//         imagePickerText: {
//           color: theme.primary, // Thay color.mainColor
//           fontSize: 16,
//           fontWeight: "600",
//           marginTop: 10,
//         },
//         imagePickerSubText: {
//           color: theme.text, // Thay #999
//           fontSize: 12,
//           marginTop: 4,
//         },
//         imagePreview: {
//           width: "100%",
//           height: "100%",
//         },
//         imageOverlay: {
//           position: "absolute",
//           backgroundColor: "rgba(0,0,0,0.4)",
//           width: "100%",
//           height: "100%",
//           justifyContent: "center",
//           alignItems: "center",
//         },
//         imageOverlayText: {
//           color: theme.white || "#FFF", // Thay #FFF
//           marginTop: 5,
//           fontSize: 14,
//         },
//         sectionHeader: {
//           flexDirection: "row",
//           justifyContent: "space-between",
//           alignItems: "center",
//           marginBottom: 8,
//         },
//         smallAddButton: {
//           padding: 6,
//         },
//         ingredientGroup: {
//           marginBottom: 10,
//         },
//         stepGroup: {
//           marginBottom: 15,
//         },
//         stepNumber: {
//           fontSize: 14,
//           color: theme.primary, // Thay color.mainColor
//           marginBottom: 5,
//           fontWeight: "500",
//         },
//         saveButton: {
//           borderRadius: 12,
//           overflow: "hidden",
//           marginTop: 30,
//           shadowColor: theme.shadow || theme.primary, // Thay color.mainColor
//           shadowOffset: { width: 0, height: 4 },
//           shadowOpacity: 0.3,
//           shadowRadius: 6,
//           elevation: 8,
//         },
//         gradientButton: {
//           padding: 16,
//           borderRadius: 12,
//           flexDirection: "row",
//           justifyContent: "center",
//           alignItems: "center",
//         },
//         saveButtonText: {
//           color: theme.white || "#FFF", // Thay #FFF
//           fontWeight: "bold",
//           fontSize: 16,
//         },
//         modalOverlay: {
//           flex: 1,
//           backgroundColor: "rgba(0, 0, 0, 0.4)",
//         },
//         timePickerContainer: {
//           backgroundColor: theme.cardBackground, // Thay #FFF
//           borderTopLeftRadius: 20,
//           borderTopRightRadius: 20,
//           padding: 20,
//           position: "absolute",
//           bottom: 0,
//           width: "100%",
//         },
//         wheelPickerContainer: {
//           flexDirection: "row",
//           alignItems: "center",
//           justifyContent: "center",
//           marginVertical: 10,
//           height: 150,
//         },
//         wheelPicker: {
//           width: 100,
//           height: 150,
//         },
//         wheelItemText: {
//           color: theme.text, // Thay #999
//           fontSize: 20,
//         },
//         wheelSelectedItemText: {
//           color: theme.primary, // Thay color.mainColor
//           fontSize: 24,
//           fontWeight: "bold",
//         },
//         loadingText: {
//           color: theme.text, // Thay #666
//           textAlign: "center",
//           padding: 10,
//         },
//         errorText: {
//           color: theme.error || "red", // Thay red
//           textAlign: "center",
//           padding: 10,
//         },
//         timeUnit: {
//           fontSize: 20,
//           marginLeft: 10,
//           color: theme.primary, // Thay color.mainColor
//           fontWeight: "bold",
//         },
//         timePickerTitle: {
//           fontSize: 18,
//           fontWeight: "bold",
//           textAlign: "center",
//           marginBottom: 10,
//           color: theme.text, // Thay #333
//         },
//         timePickerButtons: {
//           flexDirection: "row",
//           justifyContent: "space-between",
//           marginTop: 20,
//         },
//         timePickerButton: {
//           paddingVertical: 10,
//           borderRadius: 8,
//           alignItems: "center",
//           width: 120,
//         },
//         confirmButton: {
//           backgroundColor: theme.primary, // Thay color.mainColor
//         },
//         cancelButton: {
//           backgroundColor: theme.cardBackground, // Thay #FFF
//           borderRadius: 8,
//           padding: 10,
//         },
//         confirmButtonText: {
//           color: theme.white || "#FFF", // Thay #FFF
//           fontWeight: "bold",
//           fontSize: 14,
//         },
//         cancelButtonText: {
//           color: theme.primary, // Thay color.mainColor
//           fontWeight: "bold",
//         },
//       }),
//     [theme]
//   );

//   return (
//     <KeyboardAvoidingView
//       style={{ flex: 1, backgroundColor: theme.background }}
//       behavior={Platform.OS === "ios" ? "padding" : "height"}
//       keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
//     >
//       <LinearGradient
//         colors={[theme.primary, theme.secondary]} // Thay [color.mainColor, "#FF8E8E"]
//         start={{ x: 0, y: 0 }}
//         end={{ x: 1, y: 0 }}
//         style={styles.header}
//       >
//         <BackButton />
//         <Text style={styles.headerTitle}>Thêm công thức của bạn</Text>
//         <LottieView
//           source={require("../../../assets/addRecipe.json")}
//           autoPlay
//           loop
//           style={styles.headerAnimation}
//         />
//       </LinearGradient>

//       <ScrollView
//         style={styles.container}
//         contentContainerStyle={{ paddingBottom: 40 }}
//       >
//         <View style={styles.card}>
//           <TouchableOpacity
//             style={[
//               styles.imagePicker,
//               image ? styles.imagePickerWithImage : null,
//             ]}
//             onPress={pickImage}
//           >
//             {image ? (
//               <>
//                 <Image source={{ uri: image }} style={styles.imagePreview} />
//                 <View style={styles.imageOverlay}>
//                   <Ionicons
//                     name="camera"
//                     size={24}
//                     color={theme.white || "#FFF"}
//                   />
//                   <Text style={styles.imageOverlayText}>Thay đổi ảnh</Text>
//                 </View>
//               </>
//             ) : (
//               <View style={styles.imagePickerContent}>
//                 <Ionicons
//                   name="camera-outline"
//                   size={32}
//                   color={theme.primary} // Thay color.mainColor
//                 />
//                 <Text style={styles.imagePickerText}>Chọn ảnh đại diện</Text>
//                 <Text style={styles.imagePickerSubText}>Tỉ lệ ảnh 4:3</Text>
//               </View>
//             )}
//           </TouchableOpacity>
//         </View>

//         <View style={styles.formContainer}>
//           <View style={styles.formGroup}>
//             <Text style={styles.label}>
//               Tên món <Text style={styles.required}>*</Text>
//             </Text>
//             <TextInput
//               style={styles.input}
//               value={recipeName}
//               onChangeText={setRecipeName}
//               placeholder="Ví dụ: Canh bí đỏ thịt bằm"
//               placeholderTextColor={theme.input}
//             />
//           </View>

//           <View style={styles.formGroup}>
//             <Text style={styles.label}>
//               Mô tả <Text style={styles.required}>*</Text>
//             </Text>
//             <TextInput
//               style={[styles.input, styles.multilineInput]}
//               value={description}
//               onChangeText={setDescription}
//               placeholder="Mô tả ngắn gọn về món ăn..."
//               placeholderTextColor={theme.input}
//               multiline
//               numberOfLines={3}
//             />
//           </View>

//           <View style={styles.row}>
//             <View style={[styles.formGroup, { flex: 1, marginRight: 10 }]}>
//               <Text style={styles.label}>
//                 Khẩu phần <Text style={styles.required}>*</Text>
//               </Text>
//               <View style={styles.inputWithIcon}>
//                 <TextInput
//                   style={[styles.input, { paddingLeft: 35 }]}
//                   value={servings}
//                   onChangeText={setServings}
//                   placeholder="4"
//                   placeholderTextColor={theme.input}
//                   keyboardType="numeric"
//                 />
//                 <Ionicons
//                   name="people-outline"
//                   size={20}
//                   color={theme.primary}
//                   style={styles.inputIcon}
//                 />
//               </View>
//             </View>

//             <View style={[styles.formGroup, { flex: 1 }]}>
//               <Text style={styles.label}>
//                 Thời gian nấu (phút) <Text style={styles.required}>*</Text>
//               </Text>
//               <View style={styles.inputWithIcon}>
//                 <TouchableOpacity
//                   onPress={() => setShowTimePicker(true)}
//                   style={[
//                     styles.input,
//                     { paddingLeft: 35, justifyContent: "center" },
//                   ]}
//                 >
//                   <Text
//                     style={[
//                       styles.inputText,
//                       cookingTime
//                         ? styles.inputTextFilled
//                         : styles.inputTextPlaceholder,
//                     ]}
//                   >
//                     {cookingTime ? `${cookingTime} phút` : "Chọn thời gian"}
//                   </Text>
//                 </TouchableOpacity>
//                 <Ionicons
//                   name="time-outline"
//                   size={20}
//                   color={theme.primary}
//                   style={styles.inputIcon}
//                 />
//               </View>
//             </View>
//           </View>

//           <View style={styles.formGroup}>
//             <Text style={styles.label}>
//               Độ khó <Text style={styles.required}>*</Text>
//             </Text>
//             <ModalSelector
//               data={difficultyOptions}
//               initValue="Dễ"
//               onChange={(option) => setDifficulty(option.key)}
//               style={styles.modalSelector}
//               selectTextStyle={styles.inputText}
//               initValueTextStyle={styles.inputTextPlaceholder}
//               cancelText="Hủy"
//               cancelStyle={styles.cancelButton}
//               cancelTextStyle={styles.cancelButtonText}
//               overlayStyle={styles.modalOverlay}
//               sectionTextStyle={styles.timePickerTitle}
//               optionTextStyle={styles.inputText}
//             >
//               <View
//                 style={{
//                   flexDirection: "row",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                 }}
//               >
//                 <Text style={styles.inputText}>
//                   {difficulty || "Chọn độ khó"}
//                 </Text>
//                 <Ionicons name="chevron-down" size={20} color={theme.text} />
//               </View>
//             </ModalSelector>
//           </View>
//           <View style={styles.formGroup}>
//             <Text style={styles.label}>
//               Danh mục <Text style={styles.required}>*</Text>
//             </Text>
//             {loading ? (
//               <Text style={styles.loadingText}>Đang tải danh mục...</Text>
//             ) : error ? (
//               <Text style={styles.errorText}>{error}</Text>
//             ) : (
//               <ModalSelector
//                 data={categoryOptions}
//                 initValue="Chọn danh mục"
//                 onChange={(option) => setCategory(option.key)}
//                 selectedKey={category}
//                 style={styles.modalSelector}
//                 selectStyle={[
//                   styles.input,
//                   { flexDirection: "row", alignItems: "center" },
//                 ]}
//                 selectTextStyle={styles.inputText}
//                 initValueTextStyle={styles.inputTextPlaceholder}
//                 cancelText="Hủy"
//                 cancelStyle={styles.cancelButton}
//                 cancelTextStyle={styles.cancelButtonText}
//                 overlayStyle={styles.modalOverlay}
//                 sectionTextStyle={styles.timePickerTitle}
//                 optionTextStyle={styles.inputText}
//               >
//                 <View
//                   style={{
//                     flexDirection: "row",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                   }}
//                 >
//                   <Text style={styles.inputText}>
//                     {category
//                       ? categories.find(
//                           (c) => c.id === category || c.name === category
//                         )?.name
//                       : "Chọn danh mục"}
//                   </Text>
//                   <Ionicons name="chevron-down" size={20} color={theme.text} />
//                 </View>
//               </ModalSelector>
//             )}
//           </View>
//           <View style={styles.formGroup}>
//             <View style={styles.sectionHeader}>
//               <Text style={styles.label}>
//                 Nguyên liệu <Text style={styles.required}>*</Text>
//               </Text>
//               <TouchableOpacity
//                 onPress={addIngredient}
//                 style={styles.smallAddButton}
//               >
//                 <Ionicons name="add" size={20} color={theme.primary} />
//               </TouchableOpacity>
//             </View>

//             {ingredients.map((ingredient, index) => (
//               <View key={index} style={styles.ingredientGroup}>
//                 <View style={styles.inputWithDelete}>
//                   <TextInput
//                     style={[styles.input, { flex: 1 }]}
//                     placeholder={`Nguyên liệu ${index + 1}`}
//                     placeholderTextColor={theme.input}
//                     value={ingredient.name}
//                     onChangeText={(val) => updateIngredient(index, "name", val)}
//                   />
//                   {ingredients.length > 1 && (
//                     <TouchableOpacity
//                       onPress={() => removeIngredient(index)}
//                       style={styles.deleteButton}
//                     >
//                       <Ionicons
//                         name="trash-outline"
//                         size={18}
//                         color={theme.primary}
//                       />
//                     </TouchableOpacity>
//                   )}
//                 </View>
//               </View>
//             ))}
//           </View>

//           <View style={styles.formGroup}>
//             <View style={styles.sectionHeader}>
//               <Text style={styles.label}>
//                 Các bước thực hiện <Text style={styles.required}>*</Text>
//               </Text>
//               <TouchableOpacity onPress={addStep} style={styles.smallAddButton}>
//                 <Ionicons name="add" size={20} color={theme.primary} />
//               </TouchableOpacity>
//             </View>

//             {steps.map((step, index) => (
//               <View key={index} style={styles.stepGroup}>
//                 <Text style={styles.stepNumber}>Bước {index + 1}</Text>
//                 <View style={styles.inputWithDelete}>
//                   <TextInput
//                     style={[styles.input, styles.multilineInput, { flex: 1 }]}
//                     placeholder={`Mô tả bước ${index + 1}`}
//                     placeholderTextColor={theme.input}
//                     value={step.description}
//                     onChangeText={(val) =>
//                       updateStep(index, "description", val)
//                     }
//                     multiline
//                     numberOfLines={3}
//                   />
//                   {steps.length > 1 && (
//                     <TouchableOpacity
//                       onPress={() => removeStep(index)}
//                       style={styles.deleteButton}
//                     >
//                       <Ionicons
//                         name="trash-outline"
//                         size={18}
//                         color={theme.primary}
//                       />
//                     </TouchableOpacity>
//                   )}
//                 </View>
//               </View>
//             ))}
//           </View>

//           <TouchableOpacity
//             style={styles.saveButton}
//             onPress={saveRecipe}
//             activeOpacity={0.8}
//           >
//             <LinearGradient
//               colors={[theme.primary, theme.secondary]} // Thay [color.mainColor, "#FF8E8E"]
//               style={styles.gradientButton}
//               start={{ x: 0, y: 0 }}
//               end={{ x: 1, y: 0 }}
//             >
//               <Text style={styles.saveButtonText}>Lưu công thức</Text>
//               <Ionicons
//                 name="save-outline"
//                 size={20}
//                 color={theme.white || "#FFF"}
//                 style={{ marginLeft: 8 }}
//               />
//             </LinearGradient>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>

//       {/* Time Picker Modal với Wheel Picker */}
//       <Modal visible={showTimePicker} transparent={true} animationType="slide">
//         <TouchableWithoutFeedback onPress={handleTimePickerCancel}>
//           <View style={styles.modalOverlay} />
//         </TouchableWithoutFeedback>

//         <View style={styles.timePickerContainer}>
//           <Text style={styles.timePickerTitle}>Chọn thời gian nấu</Text>

//           <View style={styles.wheelPickerContainer}>
//             <WheelPicker
//               selectedIndex={tempCookingTime - 1}
//               options={timeOptions}
//               onChange={(index) => setTempCookingTime(index + 1)}
//               itemHeight={50}
//               containerStyle={styles.wheelPicker}
//               itemTextStyle={styles.wheelItemText}
//               selectedItemTextStyle={styles.wheelSelectedItemText}
//             />
//             <Text style={styles.timeUnit}>phút</Text>
//           </View>

//           <View style={styles.timePickerButtons}>
//             <TouchableOpacity
//               onPress={handleTimePickerConfirm}
//               style={[styles.timePickerButton, styles.confirmButton]}
//             >
//               <Text style={styles.confirmButtonText}>Xác nhận</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               onPress={handleTimePickerCancel}
//               style={[styles.timePickerButton, styles.cancelButton]}
//             >
//               <Text style={styles.cancelButtonText}>Hủy</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </KeyboardAvoidingView>
//   );
// };

// export default ThemCongThuc;
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  Platform,
  KeyboardAvoidingView,
  Alert,
  Modal,
  TouchableWithoutFeedback,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import LottieView from "lottie-react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import WheelPicker from "react-native-wheely";
import ModalSelector from "react-native-modal-selector";
import { Picker } from "@react-native-picker/picker";
import BackButton from "../../components/BackButton";
import { fetchPagedCategories } from "../../api/CategoryApi";
import { useTheme } from "../context/ThemeContext"; // Import useTheme

const PAGE_SIZE = 20;

const ThemCongThuc = ({ navigation }) => {
  const { theme } = useTheme(); // Sử dụng theme từ ThemeContext
  const [recipeName, setRecipeName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [cookingTime, setCookingTime] = useState("");
  const [difficulty, setDifficulty] = useState("Dễ");
  const [servings, setServings] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [ingredients, setIngredients] = useState([{ name: "" }]);
  const [steps, setSteps] = useState([{ image: null, description: "" }]);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [tempCookingTime, setTempCookingTime] = useState(30);
  const [category, setCategory] = useState(null);
  const [categories, setCategories] = useState([]);
  const [categoryPage, setCategoryPage] = useState(0);
  const [hasMoreCategories, setHasMoreCategories] = useState(true);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);
  const [categoryError, setCategoryError] = useState(null);
  const timeOptions = Array.from({ length: 180 }, (_, i) => (i + 1).toString());

  const difficultyOptions = [
    { key: "Dễ", label: "Dễ" },
    { key: "Trung bình", label: "Trung bình" },
    { key: "Khó", label: "Khó" },
  ];

  useEffect(() => {
    const loadCategories = async () => {
      if (!hasMoreCategories || isLoadingCategories) return;

      setIsLoadingCategories(true);
      setCategoryError(null);

      try {
        const data = await fetchPagedCategories(categoryPage, PAGE_SIZE);
        const newCategories = Array.isArray(data.content) ? data.content : [];
        console.log("Danh mục trang", categoryPage, ":", newCategories);

        setCategories((prev) =>
          categoryPage === 0 ? newCategories : [...prev, ...newCategories]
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

  const categoryOptions = categories.map((cat) => ({
    key: cat.categoryId,
    label: cat.categoryName,
  }));

  const handleTimePickerConfirm = () => {
    setCookingTime(tempCookingTime.toString());
    setShowTimePicker(false);
  };

  const handleTimePickerCancel = () => {
    setShowTimePicker(false);
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Cần quyền truy cập",
        "Ứng dụng cần quyền truy cập thư viện ảnh"
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const addIngredient = () => {
    setIngredients([...ingredients, { name: "" }]);
  };

  const removeIngredient = (index) => {
    if (ingredients.length > 1) {
      const updated = ingredients.filter((_, i) => i !== index);
      setIngredients(updated);
    }
  };

  const updateIngredient = (index, key, value) => {
    const updated = [...ingredients];
    updated[index][key] = value;
    setIngredients(updated);
  };

  const addStep = () => {
    setSteps([...steps, { image: null, description: "" }]);
  };

  const removeStep = (index) => {
    if (steps.length > 1) {
      const updated = steps.filter((_, i) => i !== index);
      setSteps(updated);
    }
  };

  const updateStep = (index, key, value) => {
    const updated = [...steps];
    updated[index][key] = value;
    setSteps(updated);
  };

  const validateForm = () => {
    if (!recipeName.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập tên món ăn");
      return false;
    }
    if (!description.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập mô tả món ăn");
      return false;
    }
    if (!image) {
      Alert.alert("Lỗi", "Vui lòng chọn ảnh đại diện");
      return false;
    }
    if (!servings.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập số khẩu phần");
      return false;
    }
    if (!cookingTime.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập thời gian nấu");
      return false;
    }
    if (!category) {
      Alert.alert("Lỗi", "Vui lòng chọn danh mục");
      return false;
    }
    if (ingredients.some((ing) => !ing.name.trim())) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ nguyên liệu");
      return false;
    }
    if (steps.some((step) => !step.description.trim())) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ các bước thực hiện");
      return false;
    }
    return true;
  };

  const saveRecipe = () => {
    if (validateForm()) {
      const recipeData = {
        recipeName,
        description,
        image,
        cookingTime,
        difficulty,
        servings,
        category,
        ingredients,
        steps,
        videoUrl,
      };
      console.log("Recipe data:", recipeData);
      Alert.alert("Thành công", "Công thức đã được lưu!");
      navigation.goBack();
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: theme.background }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
    >
      <LinearGradient
        colors={[theme.primary, theme.primaryLight || "#FF8E8E"]} // Sử dụng theme
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <BackButton />
        <Text style={[styles.headerTitle, { color: theme.white }]}>
          Thêm công thức của bạn
        </Text>
        <LottieView
          source={require("../../../assets/addRecipe.json")}
          autoPlay
          loop
          style={styles.headerAnimation}
        />
      </LinearGradient>

      <ScrollView
        style={[styles.container, { backgroundColor: theme.background }]}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View style={[styles.card, { backgroundColor: theme.cardBackground }]}>
          <TouchableOpacity
            style={[
              styles.imagePicker,
              image ? styles.imagePickerWithImage : null,
              { borderColor: theme.border },
            ]}
            onPress={pickImage}
          >
            {image ? (
              <>
                <Image source={{ uri: image }} style={styles.imagePreview} />
                <View
                  style={[
                    styles.imageOverlay,
                    { backgroundColor: "rgba(0,0,0,0.4)" },
                  ]}
                >
                  <Ionicons name="camera" size={24} color={theme.white} />
                  <Text
                    style={[styles.imageOverlayText, { color: theme.white }]}
                  >
                    Thay đổi ảnh
                  </Text>
                </View>
              </>
            ) : (
              <View style={styles.imagePickerContent}>
                <Ionicons
                  name="camera-outline"
                  size={32}
                  color={theme.primary}
                />
                <Text
                  style={[styles.imagePickerText, { color: theme.primary }]}
                >
                  Chọn ảnh đại diện
                </Text>
                <Text
                  style={[styles.imagePickerSubText, { color: theme.input }]}
                >
                  Tỉ lệ ảnh 4:3
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.formGroup}>
            <Text style={[styles.label, { color: theme.text }]}>
              Tên món{" "}
              <Text style={[styles.required, { color: theme.primary }]}>*</Text>
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  borderColor: theme.border,
                  backgroundColor: theme.cardBackground,
                  color: theme.text,
                },
              ]}
              value={recipeName}
              onChangeText={setRecipeName}
              placeholder="Ví dụ: Canh bí đỏ thịt bằm"
              placeholderTextColor={theme.input}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={[styles.label, { color: theme.text }]}>
              Mô tả{" "}
              <Text style={[styles.required, { color: theme.primary }]}>*</Text>
            </Text>
            <TextInput
              style={[
                styles.input,
                styles.multilineInput,
                {
                  borderColor: theme.border,
                  backgroundColor: theme.cardBackground,
                  color: theme.text,
                },
              ]}
              value={description}
              onChangeText={setDescription}
              placeholder="Mô tả ngắn gọn về món ăn..."
              placeholderTextColor={theme.input}
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.formGroup, { flex: 1, marginRight: 10 }]}>
              <Text style={[styles.label, { color: theme.text }]}>
                Khẩu phần{" "}
                <Text style={[styles.required, { color: theme.primary }]}>
                  *
                </Text>
              </Text>
              <View style={styles.inputWithIcon}>
                <TextInput
                  style={[
                    styles.input,
                    {
                      paddingLeft: 35,
                      borderColor: theme.border,
                      backgroundColor: theme.cardBackground,
                      color: theme.text,
                    },
                  ]}
                  value={servings}
                  onChangeText={setServings}
                  placeholder="4"
                  placeholderTextColor={theme.input}
                  keyboardType="numeric"
                />
                <Ionicons
                  name="people-outline"
                  size={20}
                  color={theme.primary}
                  style={styles.inputIcon}
                />
              </View>
            </View>

            <View style={[styles.formGroup, { flex: 1 }]}>
              <Text style={[styles.label, { color: theme.text }]}>
                Thời gian nấu (phút){" "}
                <Text style={[styles.required, { color: theme.primary }]}>
                  *
                </Text>
              </Text>
              <View style={styles.inputWithIcon}>
                <TouchableOpacity
                  onPress={() => setShowTimePicker(true)}
                  style={[
                    styles.input,
                    {
                      paddingLeft: 35,
                      justifyContent: "center",
                      borderColor: theme.border,
                      backgroundColor: theme.cardBackground,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.inputText,
                      cookingTime
                        ? [styles.inputTextFilled, { color: theme.text }]
                        : [styles.inputTextPlaceholder, { color: theme.input }],
                    ]}
                  >
                    {cookingTime ? `${cookingTime} phút` : "Chọn thời gian"}
                  </Text>
                </TouchableOpacity>
                <Ionicons
                  name="time-outline"
                  size={20}
                  color={theme.primary}
                  style={styles.inputIcon}
                />
              </View>
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={[styles.label, { color: theme.text }]}>
              Danh mục{" "}
              <Text style={[styles.required, { color: theme.primary }]}>*</Text>
            </Text>
            {isLoadingCategories ? (
              <Text style={[styles.loadingText, { color: theme.input }]}>
                Đang tải danh mục...
              </Text>
            ) : categoryError ? (
              <View>
                <Text style={[styles.errorText, { color: theme.error }]}>
                  {categoryError}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    setCategoryPage(0);
                    setHasMoreCategories(true);
                    setCategories([]);
                    setCategoryError(null);
                  }}
                  style={[
                    styles.retryButton,
                    { backgroundColor: theme.primary },
                  ]}
                >
                  <Text style={[styles.retryText, { color: theme.white }]}>
                    Thử lại
                  </Text>
                </TouchableOpacity>
              </View>
            ) : categories.length === 0 ? (
              <Text style={[styles.errorText, { color: theme.error }]}>
                Không có danh mục nào
              </Text>
            ) : (
              <ModalSelector
                data={categoryOptions}
                initValue="Chọn danh mục"
                onChange={(option) => {
                  console.log("Selected category:", option);
                  setCategory(option.key);
                }}
                selectedKey={category}
                style={[
                  styles.modalSelector,
                  {
                    backgroundColor: theme.cardBackground,
                  },
                ]}
                selectStyle={[
                  styles.input,
                  {
                    flexDirection: "row",
                    alignItems: "center",
                    borderColor: theme.border,
                    backgroundColor: theme.cardBackground,
                  },
                ]}
                selectTextStyle={[styles.inputText, { color: theme.text }]}
                initValueTextStyle={[
                  styles.inputTextPlaceholder,
                  { color: theme.input },
                ]}
                cancelText="Hủy"
                cancelStyle={[
                  styles.cancelButton,
                  { backgroundColor: theme.primary },
                ]}
                cancelTextStyle={[
                  styles.cancelButtonText,
                  { color: theme.text },
                ]}
                overlayStyle={[
                  styles.modalOverlay,
                  //{ backgroundColor: theme.lightbg },
                ]}
                sectionTextStyle={[
                  styles.timePickerTitle,
                  { color: theme.text },
                ]}
                optionTextStyle={[styles.inputText, { color: theme.text }]}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Text style={[styles.inputText, { color: theme.text }]}>
                    {category
                      ? categories.find((c) => c.categoryId === category)
                          ?.categoryName
                      : "Chọn danh mục"}
                  </Text>
                  <Ionicons name="chevron-down" size={20} color={theme.input} />
                </View>
              </ModalSelector>
            )}
          </View>

          <View style={styles.formGroup}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.label, { color: theme.text }]}>
                Nguyên liệu{" "}
                <Text style={[styles.required, { color: theme.primary }]}>
                  *
                </Text>
              </Text>
              <TouchableOpacity
                onPress={addIngredient}
                style={[
                  styles.smallAddButton,
                  { backgroundColor: theme.cardBackground },
                ]}
              >
                <Ionicons name="add" size={20} color={theme.primary} />
              </TouchableOpacity>
            </View>

            {ingredients.map((ingredient, index) => (
              <View key={index} style={styles.ingredientGroup}>
                <View style={styles.inputWithDelete}>
                  <TextInput
                    style={[
                      styles.input,
                      {
                        flex: 1,
                        borderColor: theme.border,
                        backgroundColor: theme.cardBackground,
                        color: theme.text,
                      },
                    ]}
                    placeholder={`Nguyên liệu ${index + 1}`}
                    placeholderTextColor={theme.input}
                    value={ingredient.name}
                    onChangeText={(val) => updateIngredient(index, "name", val)}
                  />
                  {ingredients.length > 1 && (
                    <TouchableOpacity
                      onPress={() => removeIngredient(index)}
                      style={styles.deleteButton}
                    >
                      <Ionicons
                        name="trash-outline"
                        size={18}
                        color={theme.primary}
                      />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
          </View>

          <View style={styles.formGroup}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.label, { color: theme.text }]}>
                Các bước thực hiện{" "}
                <Text style={[styles.required, { color: theme.primary }]}>
                  *
                </Text>
              </Text>
              <TouchableOpacity
                onPress={addStep}
                style={[
                  styles.smallAddButton,
                  { backgroundColor: theme.cardBackground },
                ]}
              >
                <Ionicons name="add" size={20} color={theme.primary} />
              </TouchableOpacity>
            </View>

            {steps.map((step, index) => (
              <View key={index} style={styles.stepGroup}>
                <Text style={[styles.stepNumber, { color: theme.primary }]}>
                  Bước {index + 1}
                </Text>
                <View style={styles.inputWithDelete}>
                  <TextInput
                    style={[
                      styles.input,
                      styles.multilineInput,
                      {
                        flex: 1,
                        borderColor: theme.border,
                        backgroundColor: theme.cardBackground,
                        color: theme.text,
                      },
                    ]}
                    placeholder={`Mô tả bước ${index + 1}`}
                    placeholderTextColor={theme.input}
                    value={step.description}
                    onChangeText={(val) =>
                      updateStep(index, "description", val)
                    }
                    multiline
                    numberOfLines={3}
                  />
                  {steps.length > 1 && (
                    <TouchableOpacity
                      onPress={() => removeStep(index)}
                      style={styles.deleteButton}
                    >
                      <Ionicons
                        name="trash-outline"
                        size={18}
                        color={theme.primary}
                      />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.saveButton, { shadowColor: theme.primary }]}
            onPress={saveRecipe}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[theme.primary, theme.primaryLight || "#FF8E8E"]}
              style={styles.gradientButton}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={[styles.saveButtonText, { color: theme.white }]}>
                Lưu công thức
              </Text>
              <Ionicons
                name="save-outline"
                size={20}
                color={theme.white}
                style={{ marginLeft: 8 }}
              />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal visible={showTimePicker} transparent={true} animationType="slide">
        <TouchableWithoutFeedback onPress={handleTimePickerCancel}>
          <View
            style={[styles.modalOverlay, { backgroundColor: theme.overlay }]}
          />
        </TouchableWithoutFeedback>

        <View
          style={[
            styles.timePickerContainer,
            { backgroundColor: theme.cardBackground },
          ]}
        >
          <Text style={[styles.timePickerTitle, { color: theme.text }]}>
            Chọn thời gian nấu
          </Text>

          <View style={styles.wheelPickerContainer}>
            <WheelPicker
              selectedIndex={tempCookingTime - 1}
              options={timeOptions}
              onChange={(index) => setTempCookingTime(index + 1)}
              itemHeight={50}
              containerStyle={styles.wheelPicker}
              itemTextStyle={[styles.wheelItemText, { color: theme.input }]}
              selectedItemTextStyle={[
                styles.wheelSelectedItemText,
                { color: theme.primary },
              ]}
            />
            <Text style={[styles.timeUnit, { color: theme.primary }]}>
              phút
            </Text>
          </View>

          <View style={styles.timePickerButtons}>
            <TouchableOpacity
              onPress={handleTimePickerConfirm}
              style={[
                styles.timePickerButton,
                { backgroundColor: theme.primary },
              ]}
            >
              <Text style={[styles.confirmButtonText, { color: theme.white }]}>
                Xác nhận
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleTimePickerCancel}
              style={[
                styles.timePickerButton,
                {
                  backgroundColor: theme.cardBackground,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={[styles.cancelButtonText, { color: theme.primary }]}>
                Hủy
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: Platform.OS === "ios" ? 50 : 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 15,
    textAlign: "center",
  },
  headerAnimation: {
    width: 70,
    height: 70,
  },
  card: {
    borderRadius: 15,
    marginHorizontal: 20,
    marginTop: 20,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  formContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  modalSelector: {
    width: "100%",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 15,
  },
  formGroup: {
    marginBottom: 15,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  label: {
    fontWeight: "600",
    marginBottom: 8,
    fontSize: 15,
  },
  required: {
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 15,
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  inputWithIcon: {
    position: "relative",
  },
  inputIcon: {
    position: "absolute",
    left: 12,
    top: 12,
  },
  inputText: {
    fontSize: 15,
  },
  inputTextFilled: {
    fontSize: 15,
  },
  inputTextPlaceholder: {
    fontSize: 15,
  },
  inputWithDelete: {
    flexDirection: "row",
    alignItems: "center",
  },
  deleteButton: {
    padding: 10,
    marginLeft: 8,
  },
  imagePicker: {
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    height: 200,
  },
  imagePickerWithImage: {
    padding: 0,
    overflow: "hidden",
  },
  imagePickerContent: {
    alignItems: "center",
    padding: 20,
  },
  imagePickerText: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
  },
  imagePickerSubText: {
    fontSize: 12,
    marginTop: 4,
  },
  imagePreview: {
    width: "100%",
    height: "100%",
  },
  imageOverlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  imageOverlayText: {
    marginTop: 5,
    fontSize: 14,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  smallAddButton: {
    padding: 6,
    borderRadius: 8,
  },
  ingredientGroup: {
    marginBottom: 10,
  },
  stepGroup: {
    marginBottom: 15,
  },
  stepNumber: {
    fontSize: 14,
    marginBottom: 5,
    fontWeight: "500",
  },
  saveButton: {
    borderRadius: 12,
    overflow: "hidden",
    marginTop: 30,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  gradientButton: {
    padding: 16,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  saveButtonText: {
    fontWeight: "bold",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
  },
  timePickerContainer: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    position: "absolute",
    bottom: 0,
    width: "100%",
  },
  wheelPickerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
    height: 150,
  },
  wheelPicker: {
    width: 100,
    height: 150,
  },
  wheelItemText: {
    fontSize: 20,
  },
  wheelSelectedItemText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  loadingText: {
    textAlign: "center",
    padding: 10,
  },
  errorText: {
    textAlign: "center",
    padding: 10,
  },
  timeUnit: {
    fontSize: 20,
    marginLeft: 10,
    fontWeight: "bold",
  },
  timePickerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  timePickerButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  timePickerButton: {
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    width: 120,
  },
  confirmButton: {},
  cancelButton: {
    borderWidth: 1,
  },
  confirmButtonText: {
    fontWeight: "bold",
    fontSize: 14,
  },
  cancelButtonText: {
    fontWeight: "bold",
  },
});

export default ThemCongThuc;
