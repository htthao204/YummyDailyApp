import React, { createContext, useContext, useEffect, useState } from "react";
import { getAllIngredients } from "../../api/recipeApi";

const IngredientContext = createContext();

export const IngredientProvider = ({ children }) => {
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadIngredients = async () => {
    try {
      setLoading(true);
      const data = await getAllIngredients(true); // true nếu cần lấy tất cả
      setIngredients(data);
    } catch (err) {
      console.error("❌ Lỗi khi tải nguyên liệu:", err);
      setError("Không thể tải nguyên liệu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIngredients();
  }, []);

  return (
    <IngredientContext.Provider
      value={{
        ingredients,
        loading,
        error,
        reloadIngredients: loadIngredients,
      }}
    >
      {children}
    </IngredientContext.Provider>
  );
};

export const useIngredients = () => useContext(IngredientContext);
