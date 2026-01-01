import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const getAllProducts = async () => {
    try {
      setProducts([]); // Trigger loading state
      const response = await axios.get("https://fakestoreapi.com/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const getCategories = async () => {
    try {
      const response = await axios.get(
        "https://fakestoreapi.com/products/categories"
      );
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const getProductsByCategory = async (category) => {
    try {
      setProducts([]); // Trigger loading state
      const response = await axios.get(`https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`);
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products by category:', error);
    }
  };

  useEffect(() => {
    // Initial load
    const loadData = async () => {
      await getAllProducts();
      await getCategories();
    };
    loadData();
  }, []);

  return (
    <ProductContext.Provider
      value={{ products, categories, getAllProducts, getProductsByCategory }}
    >
      {children}
    </ProductContext.Provider>
  );
}
