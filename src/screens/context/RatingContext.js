import React, { createContext, useContext, useEffect, useState } from "react";
import { getAllRatings } from "../../api/ratingApi";

const RatingContext = createContext();

export const RatingProvider = ({ children }) => {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadRatings = async () => {
    try {
      setLoading(true);
      const data = await getAllRatings();
      setRatings(data);
    } catch (err) {
      console.error("❌ Lỗi khi tải đánh giá:", err);
      setError("Không thể tải đánh giá");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRatings();
  }, []);

  return (
    <RatingContext.Provider
      value={{ ratings, loading, error, reloadRatings: loadRatings }}
    >
      {children}
    </RatingContext.Provider>
  );
};

export const useRatings = () => useContext(RatingContext);
