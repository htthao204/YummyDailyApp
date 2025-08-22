import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  View,
  Switch,
  Modal,
  Text,
  TouchableOpacity,
} from "react-native";
import { List, Divider, Surface } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Linking } from "react-native";
import Header from "../../components/Header";
import { useTheme } from "../context/ThemeContext";

const CaiDat = ({ navigation }) => {
  const { theme, toggleTheme, isDarkTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [modalNotificationsVisible, setModalNotificationsVisible] =
    useState(false);
  const [modalLanguageVisible, setModalLanguageVisible] = useState(false);
  const [modalSecurityVisible, setModalSecurityVisible] = useState(false);
  const [modalHelpVisible, setModalHelpVisible] = useState(false);
  const [modalLogoutVisible, setModalLogoutVisible] = useState(false);
  const [language, setLanguage] = useState("vi");

  const toggleNotifications = () => setNotifications((prev) => !prev);

  const handleLogout = () => {
    // Logic đăng xuất: xóa token, reset navigation
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <Header showBackButton={false} showMenuButton={true} title="Cài đặt" />
      <ScrollView
        style={[styles.container, { backgroundColor: theme.background }]}
        contentContainerStyle={styles.contentContainer}
      >
        <Surface
          style={[
            styles.section,
            { elevation: 2, backgroundColor: theme.cardBackground },
          ]}
        >
          <List.Section>
            <List.Subheader
              style={[styles.subheader, { color: theme.primary }]}
            >
              QUẢN LÝ HỆ THỐNG
            </List.Subheader>
            <List.Item
              title="Quản lý thông báo"
              left={() => <List.Icon icon="bell" color={theme.primary} />}
              right={() => (
                <List.Icon icon="chevron-right" color={theme.secondary} />
              )}
              onPress={() => setModalNotificationsVisible(true)}
              style={styles.listItem}
              titleStyle={[styles.itemTitle, { color: theme.text }]}
            />
            <Divider
              style={[styles.divider, { backgroundColor: theme.line }]}
            />
            <List.Item
              title="Chế độ tối"
              left={() => (
                <List.Icon icon="weather-night" color={theme.primary} />
              )}
              right={() => (
                <Switch
                  value={isDarkTheme}
                  onValueChange={toggleTheme}
                  trackColor={{ false: theme.lightbg, true: theme.lightbg }}
                  thumbColor={isDarkTheme ? theme.accent : theme.white}
                />
              )}
              style={styles.listItem}
              titleStyle={[styles.itemTitle, { color: theme.text }]}
            />
            <Divider
              style={[styles.divider, { backgroundColor: theme.line }]}
            />
            <List.Item
              title="Ngôn ngữ"
              left={() => <List.Icon icon="translate" color={theme.primary} />}
              right={() => (
                <List.Icon icon="chevron-right" color={theme.secondary} />
              )}
              onPress={() => setModalLanguageVisible(true)}
              style={styles.listItem}
              titleStyle={[styles.itemTitle, { color: theme.text }]}
            />
          </List.Section>
        </Surface>

        {/* Phần Khác */}
        <Surface
          style={[
            styles.section,
            {
              elevation: 2,
              marginTop: 20,
              backgroundColor: theme.cardBackground,
            },
          ]}
        >
          <List.Section>
            <List.Subheader
              style={[styles.subheader, { color: theme.primary }]}
            >
              KHÁC
            </List.Subheader>
            <List.Item
              title="Bảo mật"
              left={() => <List.Icon icon="lock" color={theme.primary} />}
              right={() => (
                <List.Icon icon="chevron-right" color={theme.secondary} />
              )}
              onPress={() => setModalSecurityVisible(true)}
              style={styles.listItem}
              titleStyle={[styles.itemTitle, { color: theme.text }]}
            />
            <Divider
              style={[styles.divider, { backgroundColor: theme.line }]}
            />
            <List.Item
              title="Trợ giúp & Hỗ trợ"
              left={() => (
                <List.Icon icon="help-circle" color={theme.primary} />
              )}
              right={() => (
                <List.Icon icon="chevron-right" color={theme.secondary} />
              )}
              onPress={() => setModalHelpVisible(true)}
              style={styles.listItem}
              titleStyle={[styles.itemTitle, { color: theme.text }]}
            />
            <Divider
              style={[styles.divider, { backgroundColor: theme.line }]}
            />
            <List.Item
              title="Đăng xuất"
              left={() => <List.Icon icon="logout" color={theme.error} />}
              titleStyle={[styles.itemTitle, { color: theme.error }]}
              onPress={() => setModalLogoutVisible(true)}
              style={styles.listItem}
            />
          </List.Section>
        </Surface>
      </ScrollView>

      {/* Modal Quản lý thông báo */}
      <CustomModal
        visible={modalNotificationsVisible}
        onClose={() => setModalNotificationsVisible(false)}
        title="🔔 Quản lý thông báo"
        content={[
          {
            text: "Thông báo đẩy",
            rightComponent: (
              <Switch
                value={notifications}
                onValueChange={toggleNotifications}
                trackColor={{ false: theme.disabled, true: theme.primary }}
                thumbColor={notifications ? theme.accent : theme.white}
              />
            ),
          },
          {
            text: "Nếu bạn tắt thông báo, bạn có thể bỏ lỡ các cập nhật quan trọng.",
          },
        ]}
        theme={theme}
      />

      {/* Modal Ngôn ngữ */}
      <CustomLanguageModal
        visible={modalLanguageVisible}
        onClose={() => setModalLanguageVisible(false)}
        selectedLang={language}
        onSelectLang={(lang) => setLanguage(lang)}
        theme={theme}
      />

      {/* Modal Bảo mật */}
      <CustomModal
        visible={modalSecurityVisible}
        onClose={() => setModalSecurityVisible(false)}
        title="🔒 Cài đặt bảo mật"
        content={[
          {
            icon: "lock",
            label: "Đổi mật khẩu",
            value: "Nhấn để đổi mật khẩu",
            type: "navigate",
            action: () => navigation.navigate("ChangePassword"),
          },
          {
            text: "Đảm bảo mật khẩu của bạn mạnh và được cập nhật thường xuyên.",
          },
        ]}
        theme={theme}
      />

      {/* Modal Trợ giúp & Hỗ trợ */}
      <CustomModal
        visible={modalHelpVisible}
        onClose={() => setModalHelpVisible(false)}
        title="📞 Trợ giúp & Hỗ trợ"
        content={[
          {
            icon: "mail",
            label: "Email:",
            value: "thuynguyenbich12@gmail.com",
            type: "email",
          },
          {
            icon: "call",
            label: "Hotline:",
            value: "0862897128",
            type: "phone",
          },
          {
            text: "Nếu bạn cần hỗ trợ, vui lòng liên hệ với chúng tôi.",
          },
        ]}
        theme={theme}
      />

      {/* Modal Đăng xuất */}
      <CustomModal
        visible={modalLogoutVisible}
        onClose={() => setModalLogoutVisible(false)}
        title="🚪 Đăng xuất"
        content={[
          {
            text: "Bạn có chắc chắn muốn đăng xuất?",
          },
        ]}
        theme={theme}
        extraButton={{
          text: "Đăng xuất",
          onPress: handleLogout,
          colors: [theme.error, theme.error],
        }}
      />
    </View>
  );
};

const CustomModal = ({
  visible,
  onClose,
  title,
  content,
  theme,
  extraButton,
}) => {
  const handlePress = (item) => {
    if (item.type === "email") {
      Linking.openURL(
        `mailto:${item.value}?subject=Phản hồi từ người dùng&body=Góp ý của tôi là...`
      );
    } else if (item.type === "phone") {
      Linking.openURL(`tel:${item.value}`);
    } else if (item.type === "navigate" && item.action) {
      item.action();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View
        style={[styles.modalContainer, { backgroundColor: theme.modalOverlay }]}
      >
        <View
          style={[
            styles.modalContent,
            { backgroundColor: theme.cardBackground },
          ]}
        >
          <Text style={[styles.modalTitle, { color: theme.text }]}>
            {title}
          </Text>

          {content.map((item, index) => (
            <View
              key={index}
              style={[
                styles.modalItem,
                item.rightComponent && styles.modalItemWithSwitch,
              ]}
            >
              {item.icon && (
                <Ionicons
                  name={item.icon}
                  size={20}
                  color={theme.primary}
                  style={styles.modalIcon}
                />
              )}
              {item.rightComponent ? (
                <View style={styles.switchContainer}>
                  <Text style={[styles.modalText, { color: theme.text }]}>
                    {item.text}
                  </Text>
                  {item.rightComponent}
                </View>
              ) : (
                <Text style={[styles.modalText, { color: theme.text }]}>
                  {item.label ? (
                    <>
                      {item.label + " "}
                      <Text
                        style={[styles.clickableText, { color: theme.accent }]}
                      >
                        {item.value}
                      </Text>
                    </>
                  ) : (
                    item.text
                  )}
                </Text>
              )}
            </View>
          ))}

          <View style={styles.modalButtonContainer}>
            {extraButton && (
              <TouchableOpacity
                onPress={extraButton.onPress}
                activeOpacity={0.8}
                style={styles.gradientWrapper}
              >
                <LinearGradient
                  colors={extraButton.colors}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[
                    styles.closeButtonGradient,
                    { shadowColor: theme.shadow || "#000" },
                  ]}
                >
                  <Text style={[styles.buttonText, { color: theme.white }]}>
                    {extraButton.text}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              onPress={onClose}
              activeOpacity={0.8}
              style={styles.gradientWrapper}
            >
              <LinearGradient
                colors={[theme.primary, theme.secondary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                  styles.closeButtonGradient,
                  { shadowColor: theme.shadow || "#000" },
                ]}
              >
                <Text style={[styles.buttonText, { color: theme.white }]}>
                  Đóng
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const CustomLanguageModal = ({
  visible,
  onClose,
  selectedLang,
  onSelectLang,
  theme,
}) => {
  const languages = [
    { code: "vi", label: "Tiếng Việt" },
    { code: "en", label: "English" },
  ];

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View
        style={[styles.modalContainer, { backgroundColor: theme.modalOverlay }]}
      >
        <View
          style={[
            styles.modalContent,
            { backgroundColor: theme.cardBackground },
          ]}
        >
          <Text style={[styles.modalTitle, { color: theme.text }]}>
            🌐 Chọn ngôn ngữ
          </Text>

          {languages.map((lang) => (
            <TouchableOpacity
              key={lang.code}
              style={[
                styles.langOption,
                { backgroundColor: theme.lightbg },
                selectedLang === lang.code && {
                  backgroundColor: theme.primary,
                },
              ]}
              onPress={() => {
                onSelectLang(lang.code);
                onClose();
              }}
            >
              <Text
                style={[
                  styles.langText,
                  { color: theme.text },
                  selectedLang === lang.code && {
                    color: theme.white,
                    fontWeight: "bold",
                  },
                ]}
              >
                {lang.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 10,
  },
  contentContainer: {
    paddingBottom: 30,
  },
  section: {
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: "hidden",
  },
  subheader: {
    fontWeight: "bold",
    fontSize: 14,
    paddingLeft: 16,
    paddingTop: 12,
  },
  listItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  itemTitle: {
    fontSize: 16,
  },
  divider: {
    marginHorizontal: 16,
  },
  versionText: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 12,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "90%",
    padding: 25,
    borderRadius: 16,
    alignItems: "flex-start",
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    alignSelf: "center",
  },
  modalItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    width: "100%",
  },
  modalItemWithSwitch: {
    justifyContent: "space-between",
  },
  modalIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  modalText: {
    fontSize: 16,
    flex: 1,
    flexWrap: "wrap",
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  clickableText: {
    textDecorationLine: "underline",
  },
  modalButtonContainer: {
    width: "100%",
    alignItems: "center",
    marginTop: 25,
  },
  gradientWrapper: {
    width: "50%",
    marginBottom: 10,
  },
  closeButtonGradient: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 10,
    alignItems: "center",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  langOption: {
    width: "100%",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  langText: {
    fontSize: 16,
  },
});

export default CaiDat;
