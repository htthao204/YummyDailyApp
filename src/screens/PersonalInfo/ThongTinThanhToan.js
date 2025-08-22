import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Modal, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";  //npm install expo-image-picker

const ThongTinThanhToan = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Thẻ ngân hàng");
  const [cardNumber, setCardNumber] = useState("**** **** **** 1234");
  const [cardHolder, setCardHolder] = useState("Nguyễn Văn A");
  const [expiryDate, setExpiryDate] = useState("12/25");
  const [cvc, setCvc] = useState("***");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thông Tin Thanh Toán</Text>

      <View style={styles.paymentContainer}>
        <InfoItem icon="card" label="Phương thức" value={paymentMethod} />
        <InfoItem icon="keypad" label="Số thẻ / STK" value={cardNumber} />
        <InfoItem icon="person" label="Tên chủ thẻ" value={cardHolder} />
        <InfoItem icon="calendar" label="Ngày hết hạn" value={expiryDate} />
        <InfoItem icon="lock-closed" label="CVC" value={cvc} />

        <TouchableOpacity style={styles.button} onPress={() => setModalVisible(true)}>
          <Text style={styles.buttonText}>Cập nhật</Text>
        </TouchableOpacity>
      </View>

      {/* Modal chỉnh sửa thông tin */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Cập Nhật Thông Tin</Text>

            <TextInput
              style={styles.input}
              placeholder="Phương thức"
              value={paymentMethod}
              onChangeText={setPaymentMethod}
            />
            <TextInput
              style={styles.input}
              placeholder="Số thẻ / STK"
              value={cardNumber}
              onChangeText={setCardNumber}
            />
            <TextInput
              style={styles.input}
              placeholder="Tên chủ thẻ"
              value={cardHolder}
              onChangeText={setCardHolder}
            />
            <TextInput
              style={styles.input}
              placeholder="Ngày hết hạn"
              value={expiryDate}
              onChangeText={setExpiryDate}
            />
            <TextInput
              style={styles.input}
              placeholder="CVC"
              value={cvc}
              onChangeText={setCvc}
            />

            <TouchableOpacity style={styles.button} onPress={() => setModalVisible(false)}>
              <Text style={styles.buttonText}>Lưu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

// Component hiển thị từng dòng thông tin
const InfoItem = ({ icon, label, value }) => (
  <View style={styles.infoItem}>
    <Ionicons name={icon} size={20} color="#FFA500" />
    <Text style={styles.infoLabel}>{label}:</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

export default ThongTinThanhToan;

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FCEFEF",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  paymentContainer: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    elevation: 2,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
    flex: 1,
  },
  infoValue: {
    fontSize: 16,
    color: "#333",
  },
  button: {
    marginTop: 15,
    backgroundColor: "#FFA500",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    backgroundColor: "#fff",
    width: "80%",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  input: {
    width: "100%",
    padding: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginBottom: 10,
  },
});
