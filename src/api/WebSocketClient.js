import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import AsyncStorage from "@react-native-async-storage/async-storage";

let stompClient = null;

export const connectWebSocket = async (
  onMessageReceived,
  onConnect,
  onError
) => {
  try {
    const userJson = await AsyncStorage.getItem("currentUser");
    const user = JSON.parse(userJson);
    const userId = user?.userId;
    console.log("lay current user tu AsyncStorage:" + user.userId);

    if (!userId) {
      console.warn("⚠️ Không tìm thấy userId trong AsyncStorage");
      return;
    }

    stompClient = new Client({
      webSocketFactory: () =>
        new SockJS("http://192.168.3.103:8080/api/ws/notify"),
      reconnectDelay: 5000,
      onConnect: () => {
        console.log("✅ WebSocket connected");

        if (onConnect) onConnect();

        // 👇 Subcribe vào kênh của user cụ thể
        stompClient.subscribe(`/topic/notifications/${userId}`, (message) => {
          console.log("📥 Raw message từ WebSocket:", message.body);

          try {
            onMessageReceived(message.body);
          } catch (error) {
            console.error("❌ Lỗi parse JSON:", error);
            console.error("🔍 Nội dung message bị lỗi:", message.body);
          }
        });
      },

      onStompError: (frame) => {
        console.error("❌ STOMP error", frame);
        if (onError) onError(frame);
      },
      onWebSocketError: (evt) => {
        console.error("WebSocket error", evt);
        if (onError) onError(evt);
      },
      onWebSocketClose: (evt) => {
        console.warn("WebSocket closed", evt);
      },
    });

    stompClient.activate();
  } catch (error) {
    console.error("❌ Lỗi lấy user từ AsyncStorage:", error);
    if (onError) onError(error);
  }
};

export const disconnectWebSocket = () => {
  if (stompClient && stompClient.connected) {
    stompClient.deactivate();
  }
};
