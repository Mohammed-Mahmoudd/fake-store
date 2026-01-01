import { Offline, Online } from "react-detect-offline";
import { Routes, Route } from "react-router-dom";
import Product from "./pages/Product";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Online>
        <Navbar />
        <div className="container-fluid px-0" style={{ minHeight: '80vh' }}>
          <Routes>
            <Route path="/" element={<Product />} />
            <Route path="/products" element={<Product />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </Online>
      <Offline>
        <div className="offline-message d-flex justify-content-center align-items-center vh-100">
          <div className="alert alert-danger text-center p-4 rounded shadow-sm">
            <h4>You are offline.</h4>
            <p>Please check your internet connection.</p>
          </div>
        </div>
      </Offline>
    </>
  );
}

export default App;
