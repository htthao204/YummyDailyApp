import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  LayoutAnimation,
  UIManager,
  Platform,
  Modal,
  TextInput,
  Image,
  Animated,
  Easing,
  Alert
} from "react-native";
import Collapsible from "react-native-collapsible";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../context/ThemeContext";
import * as ImagePicker from "expo-image-picker";

// Enable animation for Android
if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FAQ_DATA = [
  {
    title: "Tài khoản & Đăng nhập",
    icon: "person-circle-outline",
    questions: [
      {
        q: "Làm sao để bắt đầu với một tài khoản mới?",
        a: "Rất đơn giản! Chỉ cần dùng email hoặc tài khoản Google để đăng ký ngay trong ứng dụng.",
      },
      {
        q: "Tôi quên mật khẩu, có cách nào lấy lại không?",
        a: "Đừng lo, bạn chỉ cần nhấn vào 'Quên mật khẩu' và làm theo hướng dẫn. Chúng tôi sẽ gửi mã xác nhận qua email để bạn đặt lại mật khẩu mới.",
      },
      {
        q: "Tự dưng tài khoản bị khóa thì phải làm sao?",
        a: "Có thể do hệ thống phát hiện hoạt động bất thường. Hãy liên hệ bộ phận hỗ trợ để được kiểm tra và mở lại tài khoản cho bạn nhé!",
      },
    ],
  },
  {
    title: "Công thức nấu ăn",
    icon: "book-outline",
    questions: [
      {
        q: "Tôi muốn chia sẻ công thức riêng thì làm thế nào?",
        a: "Bạn vào mục 'Chia sẻ công thức', điền tên món, nguyên liệu, các bước nấu và hình ảnh. Mọi người sẽ có cơ hội học hỏi từ bạn!",
      },
      {
        q: "Lỡ đăng sai thì có sửa lại được không?",
        a: "Được chứ! Chỉ cần vào phần 'Công thức của tôi' là bạn có thể chỉnh sửa tùy ý.",
      },
    ],
  },
  {
    title: "Đánh giá & Bình luận",
    icon: "chatbubble-ellipses-outline",
    questions: [
      {
        q: "Tôi có thể đánh giá món ăn không?",
        a: "Tất nhiên! Sau khi thử công thức, bạn hãy để lại vài dòng cảm nhận và đánh giá sao để người khác có thêm thông tin nhé!",
      },
    ],
  },
  {
    title: "Yêu thích & Lưu lại",
    icon: "heart-outline",
    questions: [
      {
        q: "Làm sao để lưu công thức mình thích?",
        a: "Chỉ cần nhấn vào biểu tượng trái tim ở mỗi công thức là món ăn ấy sẽ được thêm vào danh sách yêu thích của bạn.",
      },
    ],
  },
  {
    title: "Hỗ trợ & Góp ý",
    icon: "help-circle-outline",
    questions: [
      {
        q: "Ứng dụng bị lỗi thì tôi nên làm gì?",
        a: "Bạn có thể gửi phản hồi cho chúng tôi kèm ảnh chụp lỗi (nếu có). Đội ngũ kỹ thuật sẽ xử lý nhanh nhất có thể!",
      },
    ],
  },
];


const FAQItem = ({ item, isActive, onPress, theme }) => {
  const [activeQuestion, setActiveQuestion] = useState(null);

  const toggleQuestion = (index) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  const rotateAnim = new Animated.Value(isActive ? 1 : 0);
  
  Animated.timing(rotateAnim, {
    toValue: isActive ? 1 : 0,
    duration: 200,
    easing: Easing.linear,
    useNativeDriver: true,
  }).start();

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg']
  });

  return (
    <View style={[styles.faqContainer, { 
      backgroundColor: theme.cardBackground,
      shadowColor: theme.shadow,
      elevation: 3
    }]}>
      <TouchableOpacity 
        onPress={onPress}
        activeOpacity={0.8}
        style={styles.faqHeader}
      >
        <View style={styles.faqIconContainer}>
          <Ionicons 
            name={item.icon} 
            size={22} 
            color={theme.primary} 
          />
        </View>
        <Text style={[styles.faqTitle, { color: theme.text }]}>
          {item.title}
        </Text>
        <Animated.View style={{ transform: [{ rotate }] }}>
          <Ionicons 
            name="chevron-down" 
            size={20} 
            color={theme.text} 
          />
        </Animated.View>
      </TouchableOpacity>
      
      <Collapsible collapsed={!isActive}>
        <View style={styles.questionsContainer}>
          {item.questions.map((question, qIndex) => {
            const isQuestionActive = activeQuestion === qIndex;
            const questionRotateAnim = new Animated.Value(isQuestionActive ? 1 : 0);

            Animated.timing(questionRotateAnim, {
              toValue: isQuestionActive ? 1 : 0,
              duration: 200,
              easing: Easing.linear,
              useNativeDriver: true,
            }).start();

            const questionRotate = questionRotateAnim.interpolate({
              inputRange: [0, 1],
              outputRange: ['0deg', '180deg']
            });

            return (
              <View key={qIndex} style={styles.questionItem}>
                <TouchableOpacity 
                  onPress={() => toggleQuestion(qIndex)}
                  activeOpacity={0.8}
                  style={styles.questionHeader}
                >
                  <Text style={[styles.questionText, { color: theme.text }]}>
                    {question.q}
                  </Text>
                  <Animated.View style={{ transform: [{ rotate: questionRotate }] }}>
                    <Ionicons 
                      name="chevron-down" 
                      size={20} 
                      color={theme.text} 
                    />
                  </Animated.View>
                </TouchableOpacity>
                <Collapsible collapsed={!isQuestionActive}>
                  <Text style={[styles.answerText, { color: theme.secondaryText }]}>
                    {question.a}
                  </Text>
                </Collapsible>
              </View>
            );
          })}
        </View>
      </Collapsible>
    </View>
  );
};

export default function HoTro() {
  const { theme } = useTheme(); 
  const [activeGroup, setActiveGroup] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState("");
  const [imageUri, setImageUri] = useState(null);
  const navigation = useNavigation();

  const toggleGroup = (index) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setActiveGroup(activeGroup === index ? null : index);
  };

  const handleAttachImage = async () => {
    // Yêu cầu quyền truy cập thư viện ảnh
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (!permissionResult.granted) {
      Alert.alert(
        "Quyền truy cập bị từ chối",
        "Bạn cần cấp quyền truy cập thư viện ảnh để chọn ảnh.",
        [{ text: "OK" }]
      );
      return;
    }

    // Mở trình chọn ảnh
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    } else {
      Alert.alert("Hủy chọn ảnh", "Bạn đã hủy việc chọn ảnh.", [{ text: "OK" }]);
    }
  };

  const handleSendRequest = () => {
    setShowModal(false);
    setMessage("");
    setImageUri(null);
    Alert.alert("Thành công", "Yêu cầu hỗ trợ của bạn đã được gửi thành công!", [{ text: "OK" }]);
  };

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
              Hỗ trợ & Phản hồi
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <ScrollView 
        contentContainerStyle={[styles.scrollContainer, { paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
        removeClippedSubviews={true}
        bounces={true}
        overScrollMode="always"
      >
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Câu hỏi thường gặp
        </Text>
        
        {FAQ_DATA.map((group, index) => (
          <FAQItem
            key={index}
            item={group}
            isActive={activeGroup === index}
            onPress={() => toggleGroup(index)}
            theme={theme}
          />
        ))}

        <View style={[styles.supportCard, { backgroundColor: theme.cardBackground }]}>
          <Ionicons 
            name="help-circle" 
            size={40} 
            color={theme.accent} 
            style={styles.supportIcon}
          />
          <Text style={[styles.supportTitle, { color: theme.text }]}>
            Bạn cần thêm trợ giúp?
          </Text>
          <Text style={[styles.supportSubtitle, { color: theme.secondaryText }]}>
            Nếu không tìm thấy câu trả lời, chúng tôi luôn sẵn sàng hỗ trợ bạn
          </Text>
          
          <TouchableOpacity 
            style={[styles.supportButton, { backgroundColor: theme.accent }]}
            onPress={() => setShowModal(true)}
          >
            <Text style={styles.supportButtonText}>Liên hệ hỗ trợ</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal 
        animationType="slide" 
        visible={showModal}
        transparent={false}
      >
        <View style={[styles.modalContainer, { backgroundColor: theme.background }]}>
          <LinearGradient
            colors={[theme.primary, theme.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.modalHeader}
          >
            <TouchableOpacity 
              onPress={() => setShowModal(false)} 
              style={styles.modalBackButton}
            >
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            <Text style={styles.modalHeaderTitle}>Gửi yêu cầu hỗ trợ</Text>
            <View style={{ width: 24 }} />
          </LinearGradient>

          <ScrollView 
            contentContainerStyle={[styles.modalContent, { paddingBottom: 100 }]}
            keyboardShouldPersistTaps="handled"
            nestedScrollEnabled={true}
            showsVerticalScrollIndicator={false}
            bounces={true}
            overScrollMode="always"
          >
            <View style={[styles.inputContainer, { backgroundColor: theme.cardBackground }]}>
              <TextInput
                style={[styles.input, { color: theme.text }]}
                placeholder="Mô tả vấn đề của bạn..."
                placeholderTextColor={theme.secondaryText}
                multiline
                numberOfLines={5}
                value={message}
                onChangeText={setMessage}
              />
            </View>

            <TouchableOpacity 
              style={[styles.attachButton, { borderColor: theme.accent }]}
              onPress={handleAttachImage}
            >
              <Ionicons name="attach" size={20} color={theme.accent} />
              <Text style={[styles.attachButtonText, { color: theme.accent }]}>
                Đính kèm ảnh chụp màn hình
              </Text>
            </TouchableOpacity>

            {imageUri && (
              <View style={styles.imagePreviewContainer}>
                <Image
                  source={{ uri: imageUri }}
                  style={styles.imagePreview}
                  resizeMode="contain"
                />
                <TouchableOpacity 
                  style={styles.removeImageButton}
                  onPress={() => setImageUri(null)}
                >
                  <Ionicons name="close" size={16} color="white" />
                </TouchableOpacity>
              </View>
            )}

            <TouchableOpacity 
              style={[styles.sendButton, { 
                backgroundColor: message ? theme.accent : theme.disabled,
                opacity: message ? 1 : 0.7
              }]}
              onPress={handleSendRequest}
              disabled={!message}
            >
              <Text style={styles.sendButtonText}>Gửi yêu cầu</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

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
  scrollContainer: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 24,
    marginBottom: 16,
  },
  faqContainer: {
    borderRadius: 12,
    marginBottom: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    overflow: 'hidden',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  faqIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  faqTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  questionsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  questionItem: {
    marginBottom: 16,
  },
  questionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  questionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 8,
  },
  answerText: {
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  supportCard: {
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginTop: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  supportIcon: {
    marginBottom: 12,
  },
  supportTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  supportSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  supportButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  supportButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 18,
    paddingTop: Platform.OS === 'ios' ? 44 : 18,
  },
  modalBackButton: {
    padding: 4,
  },
  modalHeaderTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
  modalContent: {
    padding: 16,
    paddingBottom: 100,
  },
  inputContainer: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  input: {
    minHeight: 120,
    fontSize: 15,
    textAlignVertical: 'top',
  },
  attachButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    marginBottom: 16,
  },
  attachButtonText: {
    marginLeft: 8,
    fontSize: 15,
  },
  imagePreviewContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
  removeImageButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  sendButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});