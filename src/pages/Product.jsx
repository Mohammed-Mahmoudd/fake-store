import React, { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ClipLoader from "react-spinners/ClipLoader";
import "./Product.css";

export default function Product() {
  const { products, categories, getAllProducts, getProductsByCategory } = useContext(ProductContext);

  if (!products || products.length === 0) {
    return (
      <div className="loading-screen">
        <ClipLoader color="#ff334b" size={60} />
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="page-container">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="header-section text-center"
      >
        <h1 className="main-title">Curated <span className="text-gradient">Collections</span></h1>
        <p className="subtitle">Explore the finest selection of premium products.</p>
        
        <div className="category-filter">
          <button className="btn-category" onClick={getAllProducts}>All</button>
          {categories.map(cat => (
            <button 
              key={cat} 
              className="btn-category" 
              onClick={() => getProductsByCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="product-grid"
      >
        {products.map((product) => (
          <motion.div variants={itemVariants} key={product.id} className="grid-item">
            <Link to={`/products/${product.id}`} className="modern-card">
              <div className="card-image-container">
                <img src={product.image} alt={product.title} />
              </div>
              <div className="card-content">
                <h3 className="card-title text-truncate">{product.title}</h3>
                <div className="card-footer">
                  <span className="price">${product.price}</span>
                  <span className="view-btn">View</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
