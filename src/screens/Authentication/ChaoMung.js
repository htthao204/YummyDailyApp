import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Animated, Easing } from "react-native";
import { useNavigation } from "@react-navigation/native";
import LottieView from "lottie-react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { Image } from "expo-image";
// Danh sách URL ảnh từ ChaoMung2
const imageUrls = [
  "https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  "https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  "https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
];

const ChaoMung = () => {
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const titleScale = useRef(new Animated.Value(0)).current;
  const titleFade = useRef(new Animated.Value(0)).current;
  const subtitleScale = useRef(new Animated.Value(0)).current;
  const subtitleFade = useRef(new Animated.Value(0)).current;
  const iconRotate = useRef(new Animated.Value(0)).current;
  const loadingProgress = useRef(new Animated.Value(0)).current;
  const [loadedImages, setLoadedImages] = useState(0);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(titleScale, {
        toValue: 1,
        duration: 800,
        easing: Easing.elastic(1),
        useNativeDriver: true,
      }),
      Animated.timing(titleFade, {
        toValue: 1,
        duration: 800,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.parallel([
      Animated.timing(subtitleScale, {
        toValue: 1,
        duration: 800,
        delay: 300,
        easing: Easing.elastic(1),
        useNativeDriver: true,
      }),
      Animated.timing(subtitleFade, {
        toValue: 1,
        duration: 800,
        delay: 300,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.timing(iconRotate, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Tải trước các ảnh và cập nhật tiến trình
    const prefetchImages = async () => {
      const totalImages = imageUrls.length;

      try {
        await Promise.all(
          imageUrls.map((url, index) =>
            Image.prefetch(url).then(() => {
              setLoadedImages((prev) => {
                const newLoaded = prev + 1;
                Animated.timing(loadingProgress, {
                  toValue: newLoaded / totalImages,
                  duration: 500,
                  easing: Easing.linear,
                  useNativeDriver: false,
                }).start();

                // Khi tất cả ảnh đã tải, thực hiện chuyển hướng
                if (newLoaded === totalImages) {
                  Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 1000,
                    easing: Easing.ease,
                    useNativeDriver: true,
                  }).start(() => {
                    navigation.replace("ChaoMung2");
                  });
                }
                return newLoaded;
              });
            })
          )
        );
      } catch (error) {
        console.error("Lỗi khi tải trước ảnh:", error);
        Animated.timing(loadingProgress, {
          toValue: 1,
          duration: 1000,
          easing: Easing.linear,
          useNativeDriver: false,
        }).start(() => {
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 1000,
            easing: Easing.ease,
            useNativeDriver: true,
          }).start(() => {
            navigation.replace("ChaoMung2");
          });
        });
      }
    };

    prefetchImages();
  }, [
    titleScale,
    titleFade,
    subtitleScale,
    subtitleFade,
    iconRotate,
    loadingProgress,
    fadeAnim,
    navigation,
  ]);

  const rotate = iconRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const loadingWidth = loadingProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.titleContainer}>
        <View style={styles.iconRow}>
          <Animated.View style={{ transform: [{ rotate }] }}>
            <Ionicons name="heart" size={24} color="#FF642F" />
          </Animated.View>
          <Animated.View style={{ transform: [{ rotate }] }}>
            <Ionicons name="star" size={24} color="#FF642F" />
          </Animated.View>
          <Animated.View style={{ transform: [{ rotate }] }}>
            <Ionicons name="pizza" size={24} color="#FF642F" />
          </Animated.View>
          <Animated.View style={{ transform: [{ rotate }] }}>
            <Ionicons name="ice-cream" size={24} color="#FF642F" />
          </Animated.View>
        </View>

        <Animated.Text
          style={[
            styles.title,
            {
              transform: [{ scale: titleScale }],
              opacity: titleFade,
            },
          ]}
        >
          YUMMY DAILY
        </Animated.Text>
      </View>

      <Animated.Text
        style={[
          styles.subtitle,
          {
            transform: [{ scale: subtitleScale }],
            opacity: subtitleFade,
          },
        ]}
      >
        Ăn ngon{" ~ "}Sống chất
      </Animated.Text>

      <LottieView
        source={require("../../../assets/animation.json")}
        autoPlay
        loop
        style={styles.animation}
      />

      <View style={styles.loadingContainer}>
        <View style={styles.loadingTrack}>
          <Animated.View style={[styles.loadingBar, { width: loadingWidth }]} />
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFD54F",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  titleContainer: {
    alignItems: "center",
  },
  iconRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 200,
    marginBottom: 10,
  },
  animation: {
    width: 300,
    height: 300,
    marginTop: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#FF642F",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 25,
    fontWeight: "600",
    color: "#fff",
    textAlign: "center",
    marginVertical: 20,
    textShadowColor: "rgba(0, 0, 0, 0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  loadingContainer: {
    width: "80%",
    marginTop: 20,
  },
  loadingTrack: {
    height: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 5,
    overflow: "hidden",
  },
  loadingBar: {
    height: "100%",
    backgroundColor: "#FF642F",
    borderRadius: 5,
  },
});

export default ChaoMung;
