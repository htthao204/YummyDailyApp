import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ChaoMung from "../Authentication/ChaoMung";
import ChaoMung2 from "../Authentication/ChaoMung2";
import DangNhap from "../Authentication/DangNhap";
import DangKy from "../Authentication/DangKy";
import QuenMatKhau from "../Authentication/QuenMatKhau";
import NhapOTP from "../Authentication/NhapOTP";
import DatMatKhauMoi from "../Authentication/DatMatKhauMoi";

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ChaoMung" component={ChaoMung} />
      <Stack.Screen name="ChaoMung2" component={ChaoMung2} />
      <Stack.Screen name="DangNhap" component={DangNhap} />
      <Stack.Screen name="DangKy" component={DangKy} />
      <Stack.Screen name="QuenMatKhau" component={QuenMatKhau} />
      <Stack.Screen name="NhapOTP" component={NhapOTP} />
      <Stack.Screen name="DatMatKhauMoi" component={DatMatKhauMoi} />
    </Stack.Navigator>
  );
};

export default AuthStack;
