import { useEffect, useReducer } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Product from "./pages/Product";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const CART_STORAGE_KEY = "shopkart-cart";

const getInitialCart = () => {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    const parsedCart = savedCart ? JSON.parse(savedCart) : [];

    if (!Array.isArray(parsedCart)) return [];

    return parsedCart.filter(
      (item) =>
        item &&
        (typeof item.id === "string" || typeof item.id === "number") &&
        typeof item.name === "string" &&
        typeof item.price === "number" &&
        Number.isFinite(item.price) &&
        typeof item.quantity === "number" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    );
  } catch (error) {
    console.error("Unable to load the saved cart.", error);
    return [];
  }
};

const cartReducer = (cart, action) => {
  switch (action.type) {
    case "add": {
      const existingItem = cart.find(
        (item) => item.id === action.product.id && item.name === action.product.name
      );

      if (existingItem) {
        return cart.map((item) =>
          item.id === action.product.id && item.name === action.product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...cart, { ...action.product, quantity: 1 }];
    }
    case "increase":
      return cart.map((item) =>
        item.id === action.id && item.name === action.name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    case "decrease":
      return cart.map((item) =>
        item.id === action.id && item.name === action.name
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      );
    case "remove":
      return cart.filter(
        (item) => item.id !== action.id || item.name !== action.name
      );
    case "clear":
      return [];
    default:
      return cart;
  }
};

function App() {
  const [cart, dispatch] = useReducer(cartReducer, undefined, getInitialCart);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Unable to save the cart.", error);
    }
  }, [cart]);

  const addToCart = (product) => dispatch({ type: "add", product });

  return (
    <>
      <Navbar cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home onAddToCart={addToCart} />} />
        <Route path="/products" element={<Product onAddToCart={addToCart} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              dispatch={dispatch}
            />
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
