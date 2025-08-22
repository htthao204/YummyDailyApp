// import React, { createContext, useContext, useState, useEffect } from "react";

// const ApiContext = createContext();

// export const useApi = () => {
//   return useContext(ApiContext);
// };

// export const ApiProvider = ({ children }) => {
//   const [notifications, setNotifications] = useState([]);
//   const [recipes, setRecipes] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [userRole, setUserRole] = useState([]);
//   const [userInfo, setUserInfo] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Các hàm API trực tiếp trong đây
//   const getNotificationByUserId = async (userId) => {
//     // Logic giả định cho việc lấy thông báo theo userId
//     try {
//       const response = await fetch(`/api/notifications/${userId}`);
//       const data = await response.json();
//       return data;
//     } catch (error) {
//       throw new Error("Không thể lấy thông báo");
//     }
//   };

//   const markNotificationAsRead = async (notificationId, isRead) => {
//     // Logic giả định để đánh dấu thông báo là đã đọc
//     try {
//       const response = await fetch(
//         `/api/notifications/${notificationId}/read`,
//         {
//           method: "PATCH",
//           body: JSON.stringify({ isRead }),
//         }
//       );
//       const data = await response.json();
//       return data;
//     } catch (error) {
//       throw new Error("Không thể cập nhật trạng thái thông báo");
//     }
//   };

//   const getAllRecipes = async () => {
//     try {
//       const response = await fetch("/api/recipes");
//       const data = await response.json();
//       return data;
//     } catch (error) {
//       throw new Error("Không thể lấy công thức");
//     }
//   };

//   const fetchGetCategories = async () => {
//     try {
//       const response = await fetch("/api/categories");
//       const data = await response.json();
//       return data;
//     } catch (error) {
//       throw new Error("Không thể lấy danh mục");
//     }
//   };

//   const fetchGetUserRole = async () => {
//     try {
//       const response = await fetch("/api/user-role");
//       const data = await response.json();
//       return data;
//     } catch (error) {
//       throw new Error("Không thể lấy vai trò người dùng");
//     }
//   };

//   const fetchMyInfo = async () => {
//     try {
//       const response = await fetch("/api/my-info");
//       const data = await response.json();
//       return data;
//     } catch (error) {
//       throw new Error("Không thể lấy thông tin người dùng");
//     }
//   };

//   const fetchGetAllUsers = async () => {
//     try {
//       const response = await fetch("/api/users");
//       const data = await response.json();
//       return data;
//     } catch (error) {
//       throw new Error("Không thể lấy danh sách người dùng");
//     }
//   };

//   const createUser = async (userData) => {
//     try {
//       const response = await fetch("/api/users", {
//         method: "POST",
//         body: JSON.stringify(userData),
//         headers: { "Content-Type": "application/json" },
//       });
//       const data = await response.json();
//       return data;
//     } catch (error) {
//       throw new Error("Không thể tạo người dùng");
//     }
//   };

//   useEffect(() => {
//     let isMounted = true; // To track if the component is still mounted
//     const loadData = async () => {
//       try {
//         setLoading(true);
//         const fetchedNotifications = await getNotificationByUserId(1);
//         if (isMounted) setNotifications(fetchedNotifications);

//         const [
//           fetchedRecipes,
//           fetchedCategories,
//           fetchedUserRole,
//           fetchedUserInfo,
//           fetchedUsers,
//         ] = await Promise.all([
//           getAllRecipes(),
//           fetchGetCategories(),
//           fetchGetUserRole(),
//           fetchMyInfo(),
//           fetchGetAllUsers(),
//         ]);

//         if (isMounted) {
//           setRecipes(fetchedRecipes);
//           setCategories(fetchedCategories);
//           setUserRole(fetchedUserRole);
//           setUserInfo(fetchedUserInfo);
//           setUsers(fetchedUsers);
//         }
//       } catch (error) {
//         if (isMounted)
//           setError(error.message || "An unexpected error occurred");
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     };

//     loadData();

//     return () => {
//       isMounted = false; // Cleanup flag when the component unmounts
//     };
//   }, []);

//   const updateNotificationStatus = async (notificationId, isRead) => {
//     try {
//       const result = await markNotificationAsRead(notificationId, isRead);
//       setNotifications((prevNotifications) =>
//         prevNotifications.map((notification) =>
//           notification.id === notificationId
//             ? { ...notification, isRead: result.isRead }
//             : notification
//         )
//       );
//     } catch (error) {
//       console.error("Lỗi khi cập nhật trạng thái thông báo:", error);
//     }
//   };

//   const value = {
//     notifications,
//     recipes,
//     categories,
//     userRole,
//     userInfo,
//     users,
//     updateNotificationStatus,
//     createUser,
//   };

//   return <ApiContext.Provider value={value}>{children}</ApiContext.Provider>;
// };
