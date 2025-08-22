import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const { height } = Dimensions.get("window"); 
const GioiThieuUngDung = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Image
        source={require("../../../assets/imgs/nen.jpg")} 
        style={styles.backgroundImage}
        blurRadius={3} 
      />

      <View style={styles.headerWrapper}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back" size={20} color="#fff" />
          <Text style={styles.backText}>Giới thiệu</Text>
        </TouchableOpacity>
      </View>


      <ScrollView contentContainerStyle={styles.contentWrapper}>
        <View style={styles.overlayContent}>
          <Text style={styles.appName}>🍽️ Yummy Daily</Text>
          <Text style={styles.description}>
            Chào mừng bạn đến với{" "}
            <Text style={styles.highlight}>Yummy Daily</Text> – ứng dụng chia sẻ
            công thức nấu ăn đa dạng và hấp dẫn mỗi ngày!
            {"\n\n"}
            Từ món chính, món ăn vặt cho đến đồ uống, mọi thứ đều có thể chia sẻ
            và học hỏi từ cộng đồng yêu ẩm thực.
          </Text>

          <View style={styles.qrContainer}>
            <Ionicons name="happy-outline" size={30} color="#fff" style={styles.qrIcon} />
            <Text style={styles.qrText}>
              Kết nối với chúng tôi trên Instagram
            </Text>
            <Image
              source={require("../../../assets/imgs/qr_instagram.jpg")}
              style={styles.qrCode}
            />
            <Text style={styles.qrSubText}>
              Quét mã QR để khám phá thêm công thức, mẹo nấu ăn và cập nhật từ
              fanpage nhé!
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default GioiThieuUngDung;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    height: height, 
    resizeMode: "cover", 
  },
  headerWrapper: {
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 10,
    backgroundColor: "transparent", 
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1, 
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFA500",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 25,
    alignSelf: "flex-start",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  backText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginLeft: 8,
  },
  contentWrapper: {
    flexGrow: 1,
    justifyContent: "center", 
    paddingBottom: 10,
    marginTop: 50
  },
  overlayContent: {
    padding: 20,
    backgroundColor: "rgba(0, 0, 0, 0.4)", 
    borderRadius: 12,
    marginHorizontal: 20,
    marginVertical: 20,
  },
  appName: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#FFFBF2", 
    textAlign: "center",
    textShadowColor: "#000",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    marginBottom: 20,
  },
  highlight: {
    fontWeight: "bold",
    color: "#FFA500", 
  },
  description: {
    fontSize: 16,
    color: "#FFFBF2", 
    lineHeight: 24,
    textAlign: "center",
    textShadowColor: "#000",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    marginBottom: 25,
  },
  qrContainer: {
    alignItems: "center",
    // backgroundColor: "rgba(0, 0, 0, 0.5)", 
    borderRadius: 12,
    padding: 20,
    borderWidth: 0, 
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  qrTextWrapper: {
    flexDirection: "row",
    alignItems: "center", 
    marginBottom: 12,
  },
  qrText: {
    fontSize: 16, 
    fontWeight: "bold",
    color: "#fff", 
    textShadowColor: "#000", 
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    marginLeft: 10, 
  },
  qrIcon: {
    marginRight: 10,
  },
  qrCode: {
    width: 180,
    height: 180,
    borderRadius: 10,
    marginBottom: 12,
  },
  qrSubText: {
    fontSize: 16, 
    color: "#fff", 
    textAlign: "center",
    lineHeight: 22, 
    textShadowColor: "#000", 
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});
