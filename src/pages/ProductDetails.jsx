import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => setProduct(response.data))
      .catch((error) => console.error("Error fetching product details:", error));
  }, [id]);

  if (!product) {
    return (
      <div className="loading-screen text-white">
        Loading...
      </div>
    );
  }

  const addToCart = () => {
    Swal.fire({
      icon: "success",
      title: "Added to Cart!",
      text: `${product.title} has been added successfully.`,
      background: '#1e1e23',
      color: '#fff',
      confirmButtonColor: "#ff334b",
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="details-container"
    >
      <Helmet>
        <title>{product.title} - Product Details</title>
        <meta name="description" content={product.description} />
      </Helmet>
      
      <div className="hero-layout">
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="hero-image-section"
        >
          <div className="glass-panel image-panel">
            <img src={product.image} alt={product.title} />
          </div>
        </motion.div>

        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="hero-content-section"
        >
          <Link to="/" className="back-link">&larr; Back to Collection</Link>
          <span className="category-tag">{product.category}</span>
          <h1 className="hero-title">{product.title}</h1>
          <p className="hero-description">{product.description}</p>
          
          <div className="action-row">
            <span className="hero-price">${product.price}</span>
            <button onClick={addToCart} className="btn-modern-primary">
              Add to Cart
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
