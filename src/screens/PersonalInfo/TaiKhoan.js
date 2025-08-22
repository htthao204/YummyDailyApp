import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  // Image,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { FontAwesome, MaterialIcons, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Header from "../../components/Header";
import { useTheme } from "../context/ThemeContext";
import { Image } from "expo-image";

// Lưu và lấy user từ AsyncStorage
const saveUserToStorage = async (user) => {
  try {
    await AsyncStorage.setItem("currentUser", JSON.stringify(user));
  } catch (error) {
    console.error("Lỗi khi lưu user vào AsyncStorage:", error);
  }
};

const getUserFromStorage = async () => {
  try {
    const user = await AsyncStorage.getItem("currentUser");
    if (user) {
      try {
        return JSON.parse(user);
      } catch (e) {
        console.error("Dữ liệu AsyncStorage không hợp lệ:", e);
        return null;
      }
    }
    return null;
  } catch (error) {
    console.error("Lỗi khi lấy user từ AsyncStorage:", error);
    return null;
  }
};

const TaiKhoan = () => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [upgradeModalVisible, setUpgradeModalVisible] = useState(false);
  const [paymentMethodModalVisible, setPaymentMethodModalVisible] =
    useState(false);
  const [paymentDetailsModalVisible, setPaymentDetailsModalVisible] =
    useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const { theme } = useTheme();

  const membershipPlans = [
    {
      id: 1,
      name: "Premium Monthly",
      price: "99,000đ",
      duration: "1 tháng",
      features: [
        "Truy cập không giới hạn công thức",
        "Không quảng cáo",
        "Lưu trữ không giới hạn",
        "Hỗ trợ ưu tiên",
      ],
      popular: false,
    },
    {
      id: 2,
      name: "Premium Yearly",
      price: "799,000đ",
      duration: "1 năm",
      features: [
        "Tất cả tính năng gói tháng",
        "Tiết kiệm 33%",
        "Quà tặng đặc biệt",
        "Ưu đãi riêng",
      ],
      popular: true,
    },
    {
      id: 3,
      name: "Premium Lifetime",
      price: "2,999,000đ",
      duration: "Trọn đời",
      features: [
        "Sử dụng mãi mãi",
        "Cập nhật miễn phí",
        "Hỗ trợ trọn đời",
        "Quyền lợi đặc biệt",
      ],
      popular: false,
    },
  ];

  const paymentMethods = [
    {
      id: "momo",
      name: "MoMo",
      icon: require("../../../assets/imgs/iconMomo.png"),
    },
    {
      id: "zalopay",
      name: "ZaloPay",
      icon: require("../../../assets/imgs/iconZaloPay.png"),
    },
    {
      id: "bank",
      name: "Chuyển khoản",
      icon: require("../../../assets/imgs/chuyenkhoan.jpg"),
    },
  ];

  useEffect(() => {
    const loadUserData = async () => {
      try {
        setLoading(true);
        const storedUser = await getUserFromStorage();
        if (storedUser) {
          setCurrentUser(storedUser);
        } else {
          // Dữ liệu mặc định nếu không có user
          const defaultUser = {
            fullName: "Khách",
            username: "guest@example.com",
            isPremium: false,
            membershipType: null,
          };
          setCurrentUser(defaultUser);
          await saveUserToStorage(defaultUser);
        }
      } catch (error) {
        console.error("Lỗi khi lấy thông tin người dùng:", error.message);
        setError("Lỗi khi tải thông tin người dùng");
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, []);

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    setUpgradeModalVisible(false);
    setPaymentMethodModalVisible(true);
  };

  const handleSelectPaymentMethod = (method) => {
    setSelectedPaymentMethod(method);
    setPaymentMethodModalVisible(false);
    setPaymentDetailsModalVisible(true);
  };

  const handleConfirmPayment = async () => {
    try {
      // Cập nhật trạng thái user trong frontend
      const updatedUser = {
        ...currentUser,
        isPremium: true,
        membershipType: selectedPlan.name,
        membershipDuration: selectedPlan.duration,
        paymentMethod: selectedPaymentMethod.id,
        paymentDate: new Date().toISOString(),
      };

      // Lưu vào AsyncStorage
      setCurrentUser(updatedUser);
      await saveUserToStorage(updatedUser);

      // Đóng modal và reset lựa chọn
      setPaymentDetailsModalVisible(false);
      setSelectedPlan(null);
      setSelectedPaymentMethod(null);

      Alert.alert("Thành công", "Nâng cấp tài khoản thành công!");
    } catch (error) {
      console.error("Lỗi khi xử lý thanh toán:", error.message);
      Alert.alert("Lỗi", "Có lỗi xảy ra. Vui lòng thử lại.");
    }
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("currentUser");
      setCurrentUser(null);
      setModalVisible(false);
      navigation.navigate("AuthStack", { screen: "ChaoMung" });
    } catch (error) {
      console.error("Lỗi khi đăng xuất:", error);
      Alert.alert("Lỗi", "Không thể đăng xuất. Vui lòng thử lại.");
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Header
          title={"Tài khoản"}
          showBackButton={false}
          showMenuButton={true}
        />
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={[styles.loadingText, { color: theme.text }]}>
            Đang tải thông tin...
          </Text>
        </View>
      </View>
    );
  }

  if (!currentUser || error) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Header
          title={"Tài khoản"}
          showBackButton={false}
          showMenuButton={true}
        />
        <Text style={[styles.loadingText, { color: theme.text }]}>
          Không thể tải thông tin người dùng
        </Text>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate("AuthStack", { screen: "ChaoMung" })
          }
        >
          <Text style={[styles.loadingText, { color: theme.primary }]}>
            Quay lại đăng nhập
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <Header
        title={"Tài khoản"}
        showBackButton={false}
        showMenuButton={true}
      />

      <ScrollView
        style={[styles.container, { backgroundColor: theme.background }]}
      >
        <View style={styles.profileContainer}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate("ThongTinCaNhan")}
          >
          {currentUser.avatar ? (
            <LinearGradient
              colors={[theme.primary, theme.secondary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.avatarGradient}
            >
              <Image
                source={{ uri: currentUser.avatar }}
                style={[styles.avatar, { borderColor: theme.white }]}
                cachePolicy="disk"
                contentFit="cover"
              />
            </LinearGradient>
          ) : (
            <Image
              source={require("../../../assets/placeholder.png")}
              style={[styles.avatar, { borderColor: theme.white }]}
              contentFit="cover"
            />
          )}
        </TouchableOpacity>

          <View style={styles.infoContainer}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text style={[styles.name, { color: theme.text }]}>
                {currentUser.fullName || "Không có tên"}
              </Text>
              {currentUser.isPremium && (
                <View style={styles.premiumBadge}>
                  <Ionicons name="star" size={16} color="#FFD700" />
                </View>
              )}
            </View>
            <Text style={[styles.email, { color: theme.text }]}>
              {currentUser.username || "Không có email"}
            </Text>
            {currentUser.isPremium ? (
              <Text style={[styles.membershipText, { color: theme.primary }]}>
                {currentUser.membershipType || "Premium Member"}
              </Text>
            ) : (
              <TouchableOpacity
                style={styles.upgradeButton}
                onPress={() => setUpgradeModalVisible(true)}
              >
                <LinearGradient
                  colors={["#FFD700", "#FFA500"]}
                  style={styles.upgradeButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={styles.upgradeButtonText}>NÂNG CẤP NGAY</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {currentUser.isPremium && (
          <View
            style={[
              styles.premiumBenefitsContainer,
              { backgroundColor: theme.cardBackground },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Quyền lợi Premium
            </Text>
            <View style={styles.benefitItem}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <Text style={[styles.benefitText, { color: theme.text }]}>
                Truy cập không giới hạn công thức
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <Text style={[styles.benefitText, { color: theme.text }]}>
                Không quảng cáo
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <Text style={[styles.benefitText, { color: theme.text }]}>
                Lưu trữ không giới hạn
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <Text style={[styles.benefitText, { color: theme.text }]}>
                Hỗ trợ ưu tiên
              </Text>
            </View>
          </View>
        )}

        <View
          style={[
            styles.menuContainer,
            { backgroundColor: theme.cardBackground },
          ]}
        >
          <MenuItem
            icon="user"
            text="Thông tin cá nhân"
            onPress={() => navigation.navigate("ThongTinCaNhan")}
            textColor={theme.text}
            borderColor={theme.line}
          />
          <MenuItem
            icon="cog"
            text="Cài đặt"
            onPress={() => navigation.navigate("CaiDat")}
            textColor={theme.text}
            borderColor={theme.line}
          />
          {currentUser.isPremium && (
            <MenuItem
              icon="star"
              text="Quản lý gói Premium"
              onPress={() => setUpgradeModalVisible(true)}
              textColor={theme.text}
              borderColor={theme.line}
            />
          )}
          <MenuItem
            icon="info-circle"
            text="Giới thiệu ứng dụng"
            onPress={() => navigation.navigate("GioiThieuUngDung")}
            textColor={theme.text}
            borderColor={theme.line}
          />
          <MenuItem
            icon="lock"
            text="Thay đổi mật khẩu"
            onPress={() => navigation.navigate("ThayDoiMatKhau")}
            textColor={theme.text}
            borderColor={theme.line}
          />
        </View>

        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={{ width: "40%", alignSelf: "center", marginVertical: 20 }}
        >
          <LinearGradient
            colors={[theme.primary, theme.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.logoutButton}
          >
            <Text style={[styles.logoutText, { color: theme.white }]}>
              Đăng xuất
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View
            style={[
              styles.modalContainer,
              { backgroundColor: theme.modalOverlay },
            ]}
          >
            <View
              style={[
                styles.modalContent,
                { backgroundColor: theme.cardBackground },
              ]}
            >
              <Text style={[styles.modalTitle, { color: theme.text }]}>
                Xác nhận
              </Text>
              <Text style={[styles.modalText, { color: theme.text }]}>
                Bạn có chắc chắn muốn đăng xuất?
              </Text>
              <View style={styles.modalButtons}>
                <LinearGradient
                  colors={[theme.lightbg, theme.cardBackground]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.modalButton}
                >
                  <TouchableOpacity
                    style={{ width: "100%", alignItems: "center" }}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text
                      style={[styles.modalButtonText, { color: theme.text }]}
                    >
                      Hủy
                    </Text>
                  </TouchableOpacity>
                </LinearGradient>
                <LinearGradient
                  colors={[theme.primary, theme.secondary]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.modalButton}
                >
                  <TouchableOpacity
                    style={{ width: "100%", alignItems: "center" }}
                    onPress={handleLogout}
                  >
                    <Text
                      style={[styles.modalButtonText, { color: theme.white }]}
                    >
                      Đăng xuất
                    </Text>
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            </View>
          </View>
        </Modal>

        <Modal
          animationType="slide"
          transparent={false}
          visible={upgradeModalVisible}
          onRequestClose={() => setUpgradeModalVisible(false)}
        >
          <View
            style={[
              styles.upgradeModalContainer,
              { backgroundColor: theme.background },
            ]}
          >
            <View style={styles.upgradeHeader}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setUpgradeModalVisible(false)}
              >
                <Ionicons name="close" size={28} color={theme.text} />
              </TouchableOpacity>
              <Text style={[styles.upgradeTitle, { color: theme.text }]}>
                Nâng cấp tài khoản
              </Text>
            </View>
            <ScrollView contentContainerStyle={styles.upgradeContent}>
              <View
                style={[
                  styles.premiumHeader,
                  { backgroundColor: theme.cardBackground },
                ]}
              >
                <Ionicons name="star" size={40} color="#FFD700" />
                <Text
                  style={[styles.premiumHeaderTitle, { color: theme.text }]}
                >
                  CookApp Premium
                </Text>
                <Text
                  style={[styles.premiumHeaderSubtitle, { color: theme.text }]}
                >
                  Trải nghiệm ẩm thực không giới hạn
                </Text>
              </View>
              <View style={styles.featuresList}>
                <Text style={[styles.featuresTitle, { color: theme.text }]}>
                  Bạn sẽ nhận được:
                </Text>
                <View style={styles.featureItem}>
                  <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
                  <Text style={[styles.featureText, { color: theme.text }]}>
                    Truy cập không giới hạn công thức cao cấp
                  </Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
                  <Text style={[styles.featureText, { color: theme.text }]}>
                    Không quảng cáo
                  </Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
                  <Text style={[styles.featureText, { color: theme.text }]}>
                    Lưu trữ không giới hạn công thức yêu thích
                  </Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
                  <Text style={[styles.featureText, { color: theme.text }]}>
                    Hỗ trợ ưu tiên 24/7
                  </Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
                  <Text style={[styles.featureText, { color: theme.text }]}>
                    Công cụ lập kế hoạch bữa ăn
                  </Text>
                </View>
              </View>
              <Text style={[styles.plansTitle, { color: theme.text }]}>
                Chọn gói của bạn
              </Text>
              {membershipPlans.map((plan) => (
                <View
                  key={plan.id}
                  style={[
                    styles.planCard,
                    {
                      backgroundColor: theme.cardBackground,
                      borderColor: plan.popular ? theme.primary : theme.line,
                    },
                  ]}
                >
                  {plan.popular && (
                    <View
                      style={[
                        styles.popularBadge,
                        { backgroundColor: theme.primary },
                      ]}
                    >
                      <Text style={styles.popularBadgeText}>PHỔ BIẾN</Text>
                    </View>
                  )}
                  <Text style={[styles.planName, { color: theme.text }]}>
                    {plan.name}
                  </Text>
                  <Text style={[styles.planPrice, { color: theme.primary }]}>
                    {plan.price}
                  </Text>
                  <Text style={[styles.planDuration, { color: theme.text }]}>
                    {plan.duration}
                  </Text>
                  <View style={styles.planFeatures}>
                    {plan.features.map((feature, index) => (
                      <View key={index} style={styles.planFeatureItem}>
                        <Ionicons name="checkmark" size={16} color="#4CAF50" />
                        <Text
                          style={[
                            styles.planFeatureText,
                            { color: theme.text },
                          ]}
                        >
                          {feature}
                        </Text>
                      </View>
                    ))}
                  </View>
                  <TouchableOpacity onPress={() => handleSelectPlan(plan)}>
                    <LinearGradient
                      colors={[theme.primary, theme.secondary]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.planButton}
                    >
                      <Text style={styles.planButtonText}>
                        {currentUser.isPremium
                          ? "GIA HẠN NGAY"
                          : "NÂNG CẤP NGAY"}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              ))}
              <View style={styles.paymentMethods}>
                <Text style={[styles.paymentTitle, { color: theme.text }]}>
                  Phương thức thanh toán
                </Text>
                <View style={styles.paymentIcons}>
                  {paymentMethods.map((method) => (
                    <Image
                      key={method.id}
                      source={method.icon}
                      style={styles.paymentIcon}
                    />
                  ))}
                </View>
              </View>
              <Text style={[styles.termsText, { color: theme.text }]}>
                Bằng việc đăng ký, bạn đồng ý với Điều khoản sử dụng và Chính
                sách bảo mật của chúng tôi
              </Text>
            </ScrollView>
          </View>
        </Modal>

        <Modal
          animationType="slide"
          transparent={true}
          visible={paymentMethodModalVisible}
          onRequestClose={() => {
            setPaymentMethodModalVisible(false);
            setUpgradeModalVisible(true);
          }}
        >
          <View
            style={[
              styles.modalContainer,
              { backgroundColor: theme.modalOverlay },
            ]}
          >
            <View
              style={[
                styles.modalContent,
                { backgroundColor: theme.cardBackground },
              ]}
            >
              <Text style={[styles.modalTitle, { color: theme.text }]}>
                Chọn phương thức thanh toán
              </Text>
              <Text style={[styles.modalText, { color: theme.text }]}>
                Vui lòng chọn phương thức thanh toán cho gói{" "}
                {selectedPlan?.name}
              </Text>
              <View style={styles.paymentMethodList}>
                {paymentMethods.map((method) => (
                  <TouchableOpacity
                    key={method.id}
                    style={[
                      styles.paymentMethodItem,
                      { borderColor: theme.line },
                    ]}
                    onPress={() => handleSelectPaymentMethod(method)}
                  >
                    <Image
                      source={method.icon}
                      style={styles.paymentMethodIcon}
                    />
                    <Text
                      style={[styles.paymentMethodText, { color: theme.text }]}
                    >
                      {method.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <LinearGradient
                colors={[theme.lightbg, theme.cardBackground]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.modalButton}
              >
                <TouchableOpacity
                  style={{ width: "100%", alignItems: "center" }}
                  onPress={() => {
                    setPaymentMethodModalVisible(false);
                    setUpgradeModalVisible(true);
                  }}
                >
                  <Text style={[styles.modalButtonText, { color: theme.text }]}>
                    Hủy
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </View>
        </Modal>

        <Modal
          animationType="slide"
          transparent={true}
          visible={paymentDetailsModalVisible}
          onRequestClose={() => setPaymentDetailsModalVisible(false)}
        >
          <View
            style={[
              styles.modalContainer,
              { backgroundColor: theme.modalOverlay },
            ]}
          >
            <View
              style={[
                styles.modalContent,
                { backgroundColor: theme.cardBackground },
              ]}
            >
              <Text style={[styles.modalTitle, { color: theme.text }]}>
                Thanh toán qua {selectedPaymentMethod?.name}
              </Text>
              <Text style={[styles.modalText, { color: theme.text }]}>
                Vui lòng quét mã QR hoặc chuyển khoản để hoàn tất thanh toán
              </Text>
              {selectedPaymentMethod?.id === "momo" && (
                <View style={styles.qrContainer}>
                  <Image
                    source={require("../../../assets/imgs/momo.jpg")}
                    style={styles.qrImage}
                  />
                  <Text style={[styles.qrInstruction, { color: theme.text }]}>
                    Mở ứng dụng MoMo và quét mã QR để thanh toán{" "}
                    {selectedPlan?.price}
                  </Text>
                </View>
              )}
              {selectedPaymentMethod?.id === "zalopay" && (
                <View style={styles.qrContainer}>
                  <Image
                    source={require("../../../assets/imgs/zalopay.jpg")}
                    style={styles.qrImage}
                  />
                  <Text style={[styles.qrInstruction, { color: theme.text }]}>
                    Mở ứng dụng ZaloPay và quét mã QR để thanh toán{" "}
                    {selectedPlan?.price}
                  </Text>
                </View>
              )}
              {selectedPaymentMethod?.id === "bank" && (
                <View style={styles.bankDetailsContainer}>
                  <Image
                    source={require("../../../assets/imgs/ck.jpg")}
                    style={styles.qrImage}
                  />
                  <Text style={[styles.qrInstruction, { color: theme.text }]}>
                    Vui lòng chuyển khoản {selectedPlan?.price} với nội dung
                    trên
                  </Text>
                </View>
              )}
              <View style={styles.modalButtons}>
                <LinearGradient
                  colors={[theme.lightbg, theme.cardBackground]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.modalButton}
                >
                  <TouchableOpacity
                    style={{ width: "100%", alignItems: "center" }}
                    onPress={() => setPaymentDetailsModalVisible(false)}
                  >
                    <Text
                      style={[styles.modalButtonText, { color: theme.text }]}
                    >
                      Hủy
                    </Text>
                  </TouchableOpacity>
                </LinearGradient>
                <LinearGradient
                  colors={[theme.primary, theme.secondary]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.modalButton}
                >
                  <TouchableOpacity
                    style={{ width: "100%", alignItems: "center" }}
                    onPress={handleConfirmPayment}
                  >
                    <Text
                      style={[styles.modalButtonText, { color: theme.white }]}
                    >
                      Xác nhận thanh toán
                    </Text>
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </View>
  );
};

const MenuItem = ({ icon, text, onPress, textColor, borderColor }) => {
  return (
    <TouchableOpacity
      style={[styles.menuItem, { borderBottomColor: borderColor }]}
      onPress={onPress}
    >
      <FontAwesome name={icon} size={20} color={textColor} />
      <Text style={[styles.menuText, { color: textColor }]}>{text}</Text>
      <MaterialIcons name="keyboard-arrow-right" size={24} color={textColor} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 20,
    paddingHorizontal: 20,
  },
  avatarGradient: {
    borderRadius: 54,
    padding: 4,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 15,
    justifyContent: "center",
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 5,
  },
  email: {
    fontSize: 16,
    marginBottom: 10,
  },
  premiumBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 215, 0, 0.2)",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 10,
  },
  premiumBadgeText: {
    color: "#FFD700",
    fontSize: 12,
    fontWeight: "bold",
    marginLeft: 4,
  },
  membershipText: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 5,
  },
  upgradeButton: {
    marginTop: 10,
    borderRadius: 8,
    overflow: "hidden",
  },
  upgradeButtonGradient: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: "center",
  },
  upgradeButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 14,
  },
  premiumBenefitsContainer: {
    width: "90%",
    alignSelf: "center",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  benefitText: {
    marginLeft: 10,
    fontSize: 14,
  },
  menuContainer: {
    width: "90%",
    borderRadius: 10,
    paddingVertical: 5,
    marginBottom: 20,
    elevation: 2,
    alignSelf: "center",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
  },
  logoutButton: {
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 100,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "90%",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  modalButton: {
    flex: 1,
    padding: 12,
    marginHorizontal: 5,
    borderRadius: 8,
    alignItems: "center",
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  upgradeModalContainer: {
    flex: 1,
    paddingTop: 40,
  },
  upgradeHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  closeButton: {
    marginRight: 15,
  },
  upgradeTitle: {
    fontSize: 20,
    fontWeight: "bold",
    flex: 1,
    textAlign: "center",
  },
  upgradeContent: {
    padding: 20,
    paddingBottom: 40,
  },
  premiumHeader: {
    alignItems: "center",
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 2,
  },
  premiumHeaderTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 10,
  },
  premiumHeaderSubtitle: {
    fontSize: 16,
    marginTop: 5,
  },
  featuresList: {
    marginBottom: 30,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  featureText: {
    marginLeft: 10,
    fontSize: 16,
    flex: 1,
  },
  plansTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  planCard: {
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
    borderWidth: 2,
    elevation: 2,
  },
  popularBadge: {
    position: "absolute",
    top: -10,
    right: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  popularBadgeText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  planName: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  planPrice: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 10,
  },
  planDuration: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 15,
  },
  planFeatures: {
    marginBottom: 20,
  },
  planFeatureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  planFeatureText: {
    marginLeft: 8,
    fontSize: 14,
  },
  planButton: {
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
  },
  planButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  paymentMethods: {
    marginTop: 30,
    marginBottom: 20,
  },
  paymentTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  paymentIcons: {
    flexDirection: "row",
    justifyContent: "center",
  },
  paymentIcon: {
    width: 50,
    height: 30,
    resizeMode: "contain",
    marginHorizontal: 5,
  },
  termsText: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 20,
    color: "#888",
  },
  paymentMethodList: {
    width: "100%",
    marginBottom: 20,
  },
  paymentMethodItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
  },
  paymentMethodIcon: {
    width: 40,
    height: 24,
    resizeMode: "contain",
    marginRight: 10,
  },
  paymentMethodText: {
    fontSize: 16,
    fontWeight: "600",
  },
  qrContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  qrImage: {
    width: 250,
    height: 300,
    alignSelf: "center",
    resizeMode: "contain",
    marginBottom: 10,
  },
  qrInstruction: {
    fontSize: 14,
    textAlign: "center",
  },
  bankDetailsContainer: {
    width: "100%",
    marginBottom: 20,
  },
  bankDetailText: {
    fontSize: 14,
    marginBottom: 8,
  },
  loadingText: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 20,
  },
});

export default TaiKhoan;
