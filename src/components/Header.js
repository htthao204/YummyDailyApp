// import React from "react";
// import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
// import { LinearGradient } from "expo-linear-gradient";
// import { Ionicons } from "@expo/vector-icons";
// import { useNavigation } from "@react-navigation/native";
// import color from "../utils/color";
// import BackButton from "./BackButton";
// const Header = ({ title, showBackButton = false, showMenuButton = true }) => {
//   const navigation = useNavigation();

//   return (
//     <LinearGradient
//       colors={[color.mainColor, "#FF8E8E"]}
//       start={{ x: 0, y: 0 }}
//       end={{ x: 1, y: 0 }}
//       style={styles.header}
//     >
//       <View style={styles.headerContent}>
//         {/* Nút menu hoặc nút back */}
//         {showBackButton ? (
//           <BackButton />
//         ) : showMenuButton ? (
//           <TouchableOpacity
//             onPress={() => navigation.openDrawer()}
//             style={styles.menuButton}
//             activeOpacity={0.7}
//           >
//             <Ionicons name="menu" size={28} color="white" />
//           </TouchableOpacity>
//         ) : (
//           <View style={styles.menuButtonPlaceholder} />
//         )}

//         {/* Tiêu đề */}
//         <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
//           {title}
//         </Text>

//         {/* Placeholder để cân bằng layout */}
//         <View style={styles.menuButtonPlaceholder} />
//       </View>
//     </LinearGradient>
//   );
// };

// export default Header;

// const styles = StyleSheet.create({
//   header: {
//     height: 120,
//     paddingTop: 50,
//     paddingBottom: 20,
//     paddingHorizontal: 20,
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 4,
//     },
//     shadowOpacity: 0.2,
//     shadowRadius: 6,
//     elevation: 8,
//   },
//   headerContent: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//   },
//   menuButton: {
//     padding: 8,
//     borderRadius: 20,
//     backgroundColor: "rgba(255,255,255,0.2)",
//   },
//   menuButtonPlaceholder: {
//     width: 36, // Cùng kích thước với menuButton để cân bằng
//   },
//   iconButton: {
//     backgroundColor: "rgba(255,255,255,0.2)",
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "white",
//     flex: 1,
//     marginHorizontal: 15,
//     textAlign: "center",
//   },
// });
import React, { useMemo } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import BackButton from "./BackButton";
import { useTheme } from "../screens/context/ThemeContext";

const Header = ({ title, showBackButton = false, showMenuButton = true }) => {
  const { theme } = useTheme(); // Sử dụng theme
  const navigation = useNavigation();

  // Di chuyển StyleSheet.create vào đây và dùng useMemo
  const styles = useMemo(
    () =>
      StyleSheet.create({
        header: {
          height: 120,
          paddingTop: 50,
          paddingBottom: 20,
          paddingHorizontal: 20,
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
          shadowColor: theme.shadow || "#000", // Thay #000
          shadowOffset: {
            width: 0,
            height: 4,
          },
          shadowOpacity: 0.2,
          shadowRadius: 6,
          elevation: 8,
        },
        headerContent: {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        },
        menuButton: {
          padding: 8,
          borderRadius: 20,
          backgroundColor: "rgba(255,255,255,0.2)", // Giữ nguyên vì là hiệu ứng mờ
        },
        menuButtonPlaceholder: {
          width: 36, // Cùng kích thước với menuButton để cân bằng
        },
        iconButton: {
          backgroundColor: "rgba(255,255,255,0.2)", // Giữ nguyên vì là hiệu ứng mờ
          width: 40,
          height: 40,
          borderRadius: 20,
          justifyContent: "center",
          alignItems: "center",
        },
        title: {
          fontSize: 20,
          fontWeight: "bold",
          color: theme.white || "#FFF", // Thay white
          flex: 1,
          marginHorizontal: 15,
          textAlign: "center",
        },
      }),
    [theme]
  );

  return (
    <LinearGradient
      colors={[theme.primary, theme.secondary]} // Thay [color.mainColor, "#FF8E8E"]
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.header}
    >
      <View style={styles.headerContent}>
        {/* Nút menu hoặc nút back */}
        {showBackButton ? (
          <BackButton />
        ) : showMenuButton ? (
          <TouchableOpacity
            onPress={() => navigation.openDrawer()}
            style={styles.menuButton}
            activeOpacity={0.7}
          >
            <Ionicons name="menu" size={28} color={theme.white || "#FFF"} />
            {/* Thay white */}
          </TouchableOpacity>
        ) : (
          <View style={styles.menuButtonPlaceholder} />
        )}

        {/* Tiêu đề */}
        <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
          {title}
        </Text>

        {/* Placeholder để cân bằng layout */}
        <View style={styles.menuButtonPlaceholder} />
      </View>
    </LinearGradient>
  );
};

export default Header;
