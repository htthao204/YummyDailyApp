import React, { useState } from "react";
import {
  View,
  Text,
  Switch,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Linking } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "../context/ThemeContext";

const CaiDat = () => {
  const { theme, toggleTheme, isDarkTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [modalHoTroVisible, setModalHoTroVisible] = useState(false);
  const [modalGioiThieuVisible, setModalGioiThieuVisible] = useState(false);
  const [language, setLanguage] = useState("vi");

  const toggleNotifications = () => setNotifications((prev) => !prev);

  const navigation = useNavigation();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.headerWrapper}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[theme.primary, theme.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              styles.headerContainer,
              { shadowColor: theme.shadow || "#000" },
            ]}
          >
            <Ionicons name="arrow-back" size={20} color={theme.white} />
            <Text style={[styles.headerTitle, { color: theme.white }]}>
              Cài đặt
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <View
        style={[
          styles.menuContainer,
          { backgroundColor: theme.cardBackground },
        ]}
      >
        <SettingItem
          icon="moon"
          text="Chế độ tối"
          rightComponent={
            <Switch
              value={isDarkTheme}
              onValueChange={toggleTheme}
              trackColor={{ false: theme.line, true: theme.primary }}
              thumbColor={isDarkTheme ? theme.white : theme.cardBackground}
            />
          }
          theme={theme}
          textColor={theme.text}
        />

        <SettingItem
          icon="notifications"
          text="Thông báo"
          rightComponent={
            <Switch
              value={notifications}
              onValueChange={toggleNotifications}
              trackColor={{ false: theme.line, true: theme.primary }}
              thumbColor={notifications ? theme.white : theme.cardBackground}
            />
          }
          theme={theme}
          textColor={theme.text}
        />

        <SettingItem
          icon="help-circle"
          text="Hỗ trợ & Phản hồi"
          onPress={() => navigation.navigate("HoTro")} 
          textColor={theme.text}
          theme={theme}
        />

        {/* <SettingItem
          icon="globe"
          text={`Ngôn ngữ: ${language === "vi" ? "Tiếng Việt" : "English"}`}
          onPress={() => setModalGioiThieuVisible(true)}
          theme={theme}
          textColor={theme.text}
        /> */}
      </View>

      <CustomLanguageModal
        visible={modalGioiThieuVisible}
        onClose={() => setModalGioiThieuVisible(false)}
        selectedLang={language}
        onSelectLang={(lang) => setLanguage(lang)}
        theme={theme}
      />
    </View>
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

const CustomModal = ({ visible, onClose, title, content, theme }) => {
  const handlePress = (item) => {
    if (item.type === "email") {
      Linking.openURL(
        `mailto:${item.value}?subject=Phản hồi từ người dùng&body=Góp ý của tôi là...`
      );
    } else if (item.type === "phone") {
      Linking.openURL(`tel:${item.value}`);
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
            <TouchableOpacity
              key={index}
              style={styles.modalItem}
              onPress={() => handlePress(item)}
              activeOpacity={item.type ? 0.6 : 1}
              disabled={!item.type}
            >
              <Ionicons
                name={item.icon}
                size={20}
                color={theme.primary}
                style={styles.modalIcon}
              />
              {item.type ? (
                <Text style={[styles.modalText, { color: theme.text }]}>
                  {item.label + " "}
                  <Text style={[styles.clickableText, { color: theme.accent }]}>
                    {item.value}
                  </Text>
                </Text>
              ) : (
                <Text style={[styles.modalText, { color: theme.text }]}>
                  {item.text}
                </Text>
              )}
            </TouchableOpacity>
          ))}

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
    </Modal>
  );
};

const SettingItem = ({
  icon,
  text,
  rightComponent,
  onPress,
  textColor,
  theme,
}) => {
  return (
    <TouchableOpacity
      style={[styles.menuItem, { borderBottomColor: theme.line }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Ionicons name={icon} size={24} color={textColor} />
      <Text style={[styles.menuText, { color: textColor }]}>{text}</Text>
      {rightComponent || (
        <Ionicons name="chevron-forward" size={24} color={theme.secondary} />
      )}
    </TouchableOpacity>
  );
};

export default CaiDat;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 10,
  },
  headerWrapper: {
    width: "100%",
    paddingHorizontal: 10,
    marginTop: 10,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignSelf: "flex-start",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 8,
  },
  menuContainer: {
    borderRadius: 10,
    paddingVertical: 5,
    elevation: 2,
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
    alignItems: "flex-start",
    marginBottom: 15,
    width: "100%",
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
  gradientWrapper: {
    width: "100%",
    alignItems: "center",
    marginTop: 25,
  },
  closeButtonGradient: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 10,
    width: "50%",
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
  clickableText: {
    textDecorationLine: "underline",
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
