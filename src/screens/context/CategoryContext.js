// // CategoryContext.js
// import React, { createContext, useContext, useEffect, useState } from "react";
// import { fetchGetCategories } from "../../api/CategoryApi";

// const CategoryContext = createContext();

// export const CategoryProvider = ({ children }) => {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const loadCategories = async () => {
//     try {
//       setLoading(true);
//       const data = await fetchGetCategories(true);
//       setCategories(data);
//     } catch (err) {
//       console.error("❌ Lỗi khi tải danh mục:", err);
//       setError("Không thể tải danh mục");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadCategories();
//   }, []);

//   return (
//     <CategoryContext.Provider
//       value={{ categories, loading, error, reloadCategories: loadCategories }}
//     >
//       {children}
//     </CategoryContext.Provider>
//   );
// };

// export const useCategories = () => useContext(CategoryContext);
import React, { createContext, useContext, useEffect, useState } from "react";
import { searchPagedCategories } from "../../api/CategoryApi";

const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]); // List of categories
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0); // Current page
  const [size, setSize] = useState(10); // Items per page
  const [totalPages, setTotalPages] = useState(0); // Total pages
  const [totalElements, setTotalElements] = useState(0); // Total categories
  const [keyword, setKeyword] = useState(""); // Search keyword

  const loadCategories = async (
    newPage = 0,
    newSize = size,
    newKeyword = keyword
  ) => {
    try {
      setLoading(true);
      setError(null);

      // Fetch paginated categories
      const data = await searchPagedCategories(newKeyword, newPage, newSize);

      // Update state with paginated data
      if (newPage === 0) {
        // Reset categories for new search or initial load
        setCategories(data.content || []);
      } else {
        // Append new categories for lazy loading
        setCategories((prev) => [...prev, ...(data.content || [])]);
      }

      setTotalPages(data.totalPages || 0);
      setTotalElements(data.totalElements || 0);
      setPage(newPage);
      setSize(newSize);
      setKeyword(newKeyword);
    } catch (err) {
      console.error("❌ Lỗi khi tải danh mục:", err);
      setError(err.message || "Không thể tải danh mục");
    } finally {
      setLoading(false);
    }
  };

  // Load next page
  const nextPage = () => {
    if (page < totalPages - 1) {
      loadCategories(page + 1, size, keyword);
    }
  };

  // Load previous page (optional, if needed)
  const prevPage = () => {
    if (page > 0) {
      loadCategories(page - 1, size, keyword);
    }
  };

  // Change page size and reset to first page
  const changePageSize = (newSize) => {
    loadCategories(0, newSize, keyword);
  };

  // Search categories with keyword
  const searchCategories = (newKeyword) => {
    loadCategories(0, size, newKeyword); // Reset to first page for new search
  };

  // Initial load
  useEffect(() => {
    loadCategories();
  }, []);

  return (
    <CategoryContext.Provider
      value={{
        categories,
        loading,
        error,
        page,
        size,
        totalPages,
        totalElements,
        reloadCategories: loadCategories,
        nextPage,
        prevPage,
        changePageSize,
        searchCategories,
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategories = () => useContext(CategoryContext);
