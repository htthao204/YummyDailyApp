import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const NotificationIcon = ({ size = 28, color = "white" }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.notificationButton}
      onPress={() => navigation.navigate("ThongBao")}
      activeOpacity={0.7}
    >
      <Ionicons name="notifications-outline" size={size} color={color} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  notificationButton: {
    width: 45,
    height: 47,
    padding: 8,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
  },
});

export default NotificationIcon;
