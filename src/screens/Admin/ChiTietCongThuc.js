import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  // Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Share,
} from "react-native";
import { Ionicons, FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { getRecipeDetails } from "../context/recipeApi";
import { LinearGradient } from "expo-linear-gradient";
import { Video } from "expo-av";
import { Image } from 'expo-image';

const ChiTietCongThuc = ({ route, navigation }) => {
  const { recipe } = route.params;
  const [activeTab, setActiveTab] = useState("ingredients");
  useEffect(() => {
    console.log("recipe nhan duoc:", recipe);
  }, []);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Hãy thử công thức ${recipe.recipeName} này nhé!`,
        url: recipe.recipeImage,
        title: recipe.recipeName,
      });
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "ingredients":
        return (
          <View style={styles.tabContent}>
            {recipe.ingredients.map((item, index) => (
              <View key={index} style={styles.ingredientItem}>
                <Image
                  source={
                    item.ingredientImage
                      ? { uri: item.ingredientImage }
                      : require('../../../assets/placeholder.png')
                  }
                  style={styles.ingredientImage}
                  contentFit="cover"
                  cachePolicy="disk"
                />
                <View style={styles.ingredientInfo}>
                  <Text style={styles.ingredientName}>
                    {item.ingredientName}
                  </Text>
                  <Text style={styles.ingredientAmount}>
                    {item.amount} {item.unit}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        );
      case "steps":
        return (
          <View style={styles.tabContent}>
            {recipe.cookingStepResponse.map((step, index) => (
              <View key={index} style={styles.stepItem}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepText}>{step.description}</Text>
                  {step.cookingImg && (
                    <Image
                      source={{ uri: step.cookingImg }}
                      style={styles.stepImage}
                    />
                  )}
                </View>
              </View>
            ))}
          </View>
        );
      case "info":
        return (
          <View style={styles.tabContent}>
            <View style={styles.infoItem}>
              <Ionicons name="time-outline" size={24} color="#FF6B6B" />
              <Text style={styles.infoText}>
                Thời gian: {recipe.cookingTime} phút
              </Text>
            </View>
            <View style={styles.infoItem}>
              <FontAwesome name="users" size={20} color="#FF6B6B" />
              <Text style={styles.infoText}>
                Khẩu phần: {recipe.numberOfPeople} người
              </Text>
            </View>
            <View style={styles.infoItem}>
              <MaterialIcons name="restaurant" size={24} color="#FF6B6B" />
              <Text style={styles.infoText}>
                Độ khó: {recipe.difficultyLevel}
              </Text>
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  if (!recipe) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Đang tải công thức...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Header với hình ảnh và gradient */}
        <View style={styles.imageContainer}>
          <Image
            source={
              recipe.recipeImage
                ? { uri: recipe.recipeImage }
                : require('../../../assets/placeholder.png')
            }
            style={styles.recipeImage}
            contentFit="cover"
            cachePolicy="disk"
          />
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.7)"]}
            style={styles.gradient}
          />

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={28} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
            <Ionicons name="share-social" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Phần thông tin chính */}
        <View style={styles.contentContainer}>
          <Text style={styles.recipeName}>{recipe.recipeName}</Text>

          <View style={styles.authorContainer}>
            <Image
              source={
                recipe.authorAvatar
                  ? { uri: recipe.authorAvatar }
                  : require('../../../assets/placeholder.png')
              }
              style={styles.authorAvatar}
              contentFit="cover"
              cachePolicy="disk"
            />
            <Text style={styles.recipeAuthor}>
              {recipe.authorName || "Ẩn danh"}
            </Text>
          </View>

          <Text style={styles.recipeDescription}>{recipe.description}</Text>

          {/* Video hướng dẫn (nếu có) */}
          {recipe.introductionVideo && (
            <View style={styles.videoContainer}>
              <Video
                ref={videoRef}
                source={{ uri: recipe.introductionVideo }}
                rate={1.0}
                volume={1.0}
                isMuted={false}
                resizeMode="cover"
                shouldPlay={false}
                useNativeControls
                style={styles.video}
              />
            </View>
          )}

          {/* Tab navigation */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[
                styles.tabButton,
                activeTab === "ingredients" && styles.activeTab,
              ]}
              onPress={() => setActiveTab("ingredients")}
            >
              <Text style={styles.tabText}>Nguyên liệu</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tabButton,
                activeTab === "steps" && styles.activeTab,
              ]}
              onPress={() => setActiveTab("steps")}
            >
              <Text style={styles.tabText}>Các bước</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tabButton,
                activeTab === "info" && styles.activeTab,
              ]}
              onPress={() => setActiveTab("info")}
            >
              <Text style={styles.tabText}>Thông tin</Text>
            </TouchableOpacity>
          </View>

          {/* Nội dung tab */}
          {renderTabContent()}
        </View>
      </ScrollView>

      {/* Nút hành động cố định */}
      <View style={styles.actionBar}>
        <TouchableOpacity style={styles.favoriteButton}>
          <Ionicons
            name={recipe.favorite ? "heart" : "heart-outline"}
            size={28}
            color={recipe.favorite ? "#FF6B6B" : "#333"}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cookButton}
          onPress={() => Linking.openURL(recipe.sourceUrl || "#")}
        >
          <Text style={styles.cookButtonText}>Bắt đầu nấu</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    height: 300,
    width: "100%",
    position: "relative",
  },
  recipeImage: {
    width: "100%",
    height: "100%",
  },
  gradient: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 150,
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 20,
    padding: 8,
  },
  shareButton: {
    position: "absolute",
    top: 50,
    right: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 20,
    padding: 8,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  recipeName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  authorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  authorAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  recipeAuthor: {
    fontSize: 16,
    color: "#666",
  },
  recipeDescription: {
    fontSize: 16,
    lineHeight: 24,
    color: "#444",
    marginBottom: 20,
  },
  videoContainer: {
    marginVertical: 15,
    borderRadius: 12,
    overflow: "hidden",
  },
  video: {
    width: "100%",
    height: 200,
  },
  tabContainer: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    marginVertical: 15,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#FF6B6B",
  },
  tabText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  tabContent: {
    marginTop: 10,
  },
  ingredientItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  ingredientImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 15,
  },
  ingredientInfo: {
    flex: 1,
  },
  ingredientName: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 4,
  },
  ingredientAmount: {
    fontSize: 14,
    color: "#666",
  },
  stepItem: {
    flexDirection: "row",
    marginBottom: 20,
  },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#FF6B6B",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  stepNumberText: {
    color: "white",
    fontWeight: "bold",
  },
  stepContent: {
    flex: 1,
  },
  stepText: {
    fontSize: 15,
    lineHeight: 22,
    color: "#444",
    marginBottom: 10,
  },
  stepImage: {
    width: "100%",
    height: 150,
    borderRadius: 8,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  infoText: {
    fontSize: 16,
    marginLeft: 10,
    color: "#444",
  },
  actionBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    padding: 15,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  favoriteButton: {
    width: 60,
    justifyContent: "center",
    alignItems: "center",
  },
  cookButton: {
    flex: 1,
    backgroundColor: "#FF6B6B",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 15,
  },
  cookButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default ChiTietCongThuc;
