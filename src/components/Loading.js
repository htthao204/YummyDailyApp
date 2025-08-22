// Loading.js
import React from "react";
import { View, ActivityIndicator, Text, StyleSheet } from "react-native";
import color from "../utils/color";

const Loading = ({ message = "Đang tải dữ liệu..." }) => (
  <View style={styles.loadingContainer}>
    <ActivityIndicator size="large" color={color.mainColor} />
    <Text style={styles.loadingText}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: color.mainColor,
  },
});

export default Loading;
