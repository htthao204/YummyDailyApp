// // RecipeContext.js
// import React, { createContext, useContext, useEffect, useState } from "react";
// import { getAllRecipes } from "../../api/recipeApi";

// const RecipeContext = createContext();

// export const RecipeProvider = ({ children }) => {
//   const [recipes, setRecipes] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const loadRecipes = async () => {
//     try {
//       setLoading(true);
//       const data = await getAllRecipes(true);
//       setRecipes(data);
//     } catch (err) {
//       console.error("❌ Lỗi khi tải công thức:", err);
//       setError("Không thể tải công thức");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadRecipes();
//   }, []);

//   return (
//     <RecipeContext.Provider
//       value={{ recipes, loading, error, reloadRecipes: loadRecipes }}
//     >
//       {children}
//     </RecipeContext.Provider>
//   );
// };

// export const useRecipes = () => useContext(RecipeContext);
