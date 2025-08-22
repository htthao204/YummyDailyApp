import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  FlatList,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { Image } from "expo-image";
const { width, height } = Dimensions.get("window");

const onboardingData = [
  {
    id: "1",
    image: {
      uri: "https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    },
    icon: "restaurant-outline",
    title: "Khám phá công thức",
    description:
      "Tìm kiếm hàng trăm công thức nấu ăn từ các đầu bếp và người dùng khác nhau, phù hợp với mọi khẩu vị.",
  },
  {
    id: "2",
    image: {
      uri: "https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    },
    icon: "nutrition-outline",
    title: "Nguyên liệu dễ tìm",
    description:
      "Nguyên liệu đơn giản, dễ tìm ở chợ hoặc siêu thị gần nhà, giúp bạn tiết kiệm thời gian và công sức.",
  },
  {
    id: "3",
    image: {
      uri: "https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    },
    icon: "heart-outline",
    title: "Nấu ăn cùng gia đình",
    description:
      "Chia sẻ công thức yêu thích và cùng nấu ăn với người thân, tạo nên những khoảnh khắc đáng nhớ.",
  },
];

const ChaoMung2 = () => {
  const navigation = useNavigation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const onViewRef = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  });
  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
    }
  };

  const handleSkip = () => {
    navigation.replace("DangNhap");
  };

  const handleGetStarted = () => {
    navigation.replace("DangNhap");
  };

  const renderItem = ({ item }) => (
    <ImageBackground source={item.image} style={styles.backgroundImage}>
      <View style={styles.overlay}>
        <View style={styles.contentContainer}>
          <Ionicons name={item.icon} size={45} color="#FF642F" />
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      </View>
    </ImageBackground>
  );

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      <FlatList
        ref={flatListRef}
        data={onboardingData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewRef.current}
        viewabilityConfig={viewConfigRef.current}
      />

      {currentIndex < 2 && (
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipText}>Bỏ qua</Text>
        </TouchableOpacity>
      )}

      <View style={styles.dotContainer}>
        {onboardingData.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor: index === currentIndex ? "#FF642F" : "#FFD54F",
              },
            ]}
          />
        ))}
      </View>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={
          currentIndex === onboardingData.length - 1
            ? handleGetStarted
            : handleNext
        }
      >
        <Text style={styles.actionButtonText}>
          {currentIndex === onboardingData.length - 1
            ? "Khám phá ngay"
            : "Tiếp tục"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    width: width,
    height: height,
    justifyContent: "flex-end",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    justifyContent: "flex-end",
  },
  contentContainer: {
    backgroundColor: "#FFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 15,
    alignItems: "center",
    height: height * 0.3,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FF642F",
    marginVertical: 10,
  },
  description: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
  },
  skipButton: {
    position: "absolute",
    top: 60,
    right: 20,
  },
  skipText: {
    fontSize: 16,
    color: "#FFF",
  },
  dotContainer: {
    position: "absolute",
    bottom: 100,
    flexDirection: "row",
    alignSelf: "center",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  actionButton: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "#FF642F",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  actionButtonText: {
    fontSize: 16,
    color: "#FFF",
    fontWeight: "bold",
  },
});

export default ChaoMung2;
