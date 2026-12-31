import { useState } from "react";
import "./Product.css";
import Headphones from "../assets/Headphones.png";
import Fashion from "../assets/Hoodie.png";
import HomeKitchen from "../assets/home_&_kitchen.png";
import Beauty from "../assets/beuty_care.png";
import Sports from "../assets/sports_&_fitness.png";
import Stationery from "../assets/book_&stationary.png";

const products = [
  {
    id: 1,
    name: "boAt Rockerz 450",
    category: "Electronics",
    price: 1599,
    originalPrice: 2499,
    rating: 4.5,
    reviews: 1200,
    image: Headphones,
  },
  {
    id: 2,
    name: "Noise ColorFit Pro 4",
    category: "Electronics",
    price: 2999,
    originalPrice: 4999,
    rating: 4.6,
    reviews: 2300,
    image: Headphones,
  },
  {
    id: 3,
    name: "Red Tape Sneakers",
    category: "Fashion",
    price: 2099,
    originalPrice: 3499,
    rating: 4.5,
    reviews: 890,
    image: Fashion,
  },
  {
    id: 4,
    name: "Levi's Everyday Jeans",
    category: "Fashion",
    price: 2099,
    originalPrice: 2999,
    rating: 4.3,
    reviews: 760,
    image: Fashion,
  },
  {
    id: 5,
    name: "Minimalist Table Lamp",
    category: "Home & Kitchen",
    price: 1199,
    originalPrice: 1799,
    rating: 4.5,
    reviews: 540,
    image: HomeKitchen,
  },
  {
    id: 6,
    name: "Daily Care Essentials",
    category: "Beauty",
    price: 799,
    originalPrice: 999,
    rating: 4.4,
    reviews: 680,
    image: Beauty,
  },
  {
    id: 7,
    name: "Active Sportswear",
    category: "Sports",
    price: 1499,
    originalPrice: 1999,
    rating: 4.2,
    reviews: 430,
    image: Sports,
  },
  {
    id: 8,
    name: "Classic Book Collection",
    category: "Books",
    price: 599,
    originalPrice: 899,
    rating: 4.7,
    reviews: 920,
    image: Stationery,
  },
];

const Product = ({ onAddToCart }) => {
  const [price, setPrice] = useState(20000);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [selectedAvailability, setSelectedAvailability] = useState([]);

  const toggleSelection = (value, setter) => {
    setter((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  };

  const clearFilters = () => {
    setPrice(20000);
    setSelectedCategories([]);
    setSelectedRatings([]);
    setSelectedAvailability([]);
  };

  return (
    <div>
      <main className="products-page">
        <section className="products-banner">
          <div className="banner-content">
            <h1>
              {" "}
              All <span>Products</span>{" "}
            </h1>
            <p> Explore our wide range of top quality products </p>
          </div>
        </section>
        <section className="products-content">
          <aside className="filter-sidebar">
            <div className="filter-title">
              <h3>FILTERS</h3>
              <button type="button" onClick={clearFilters}>
                Clear All
              </button>
            </div>

            <div className="filter-group">
              <h4>Categories</h4>
              {["Electronics", "Fashion", "Home & Kitchen", "Beauty", "Sports", "Books"].map(
                (category) => (
                  <label key={category}>
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() =>
                        toggleSelection(category, setSelectedCategories)
                      }
                    />
                    {category}
                  </label>
                )
              )}
            </div>

            <div className="filter-group">
              <h4>Price Range</h4>
              <input
                type="range"
                min="199"
                max="20000"
                value={price}
                onChange={(event) => setPrice(Number(event.target.value))}
              />
              <div className="price-range">
                <span>₹199</span>
                <span>{price >= 20000 ? "₹20,000+" : `₹${price.toLocaleString("en-IN")}`}</span>
              </div>
            </div>

            <div className="filter-group">
              <h4>Ratings</h4>
              {[
                ["5", "⭐⭐⭐⭐⭐"],
                ["4", "⭐⭐⭐⭐☆"],
                ["3", "⭐⭐⭐☆☆"],
              ].map(([value, stars]) => (
                <label key={value}>
                  <input
                    type="checkbox"
                    checked={selectedRatings.includes(value)}
                    onChange={() => toggleSelection(value, setSelectedRatings)}
                  />
                  {stars} & above
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Availability</h4>
              {["In Stock", "Out of Stock"].map((availability) => (
                <label key={availability}>
                  <input
                    type="checkbox"
                    checked={selectedAvailability.includes(availability)}
                    onChange={() =>
                      toggleSelection(availability, setSelectedAvailability)
                    }
                  />
                  {availability}
                </label>
              ))}
            </div>
          </aside>

          <div className="products-area">
            <div className="products-header">
              <p>Showing all products</p>
              <span>{products.length} products</span>
            </div>

            <div className="products-grid">
              {products.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <span className="discount-badge">
                      {Math.round(
                        ((product.originalPrice - product.price) /
                          product.originalPrice) *
                          100
                      )}
                      % OFF
                    </span>
                    <button
                      className="wishlist-button"
                      type="button"
                      aria-label={`Add ${product.name} to wishlist`}
                    >
                      ♡
                    </button>
                    <img src={product.image} alt={product.name} />
                  </div>

                  <div className="product-info">
                    <small>{product.category}</small>
                    <h3>{product.name}</h3>
                    <div className="rating">
                      <span aria-label={`${product.rating} out of 5 stars`}>
                        ★ {product.rating}
                      </span>
                      <span>({product.reviews.toLocaleString("en-IN")})</span>
                    </div>
                    <div className="product-price">
                      <span>₹{product.price.toLocaleString("en-IN")}</span>
                      <del>₹{product.originalPrice.toLocaleString("en-IN")}</del>
                    </div>
                    <button
                      className="add-cart-button"
                      type="button"
                      onClick={() => onAddToCart(product)}
                    >
                      🛒 Add to Cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Product;
