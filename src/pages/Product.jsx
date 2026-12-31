import { useState } from "react";
import "./Product.css";
import Headphones from "../assets/Headphones.png";
import Fashion from "../assets/Hoodie.png";
import HomeKitchen from "../assets/home_&_kitchen.png";
import Beauty from "../assets/beuty_care.png";
import Sports from "../assets/sports_&_fitness.png";
import Stationery from "../assets/book_&stationary.png";

const PRODUCTS_PER_PAGE = 6;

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
  const [sortOption, setSortOption] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);

  const toggleSelection = (value, setter) => {
    setter((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setPrice(20000);
    setSelectedCategories([]);
    setSelectedRatings([]);
    setSelectedAvailability([]);
    setCurrentPage(1);
  };

  const filteredProducts = [...products].filter((product) => {
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);
    const matchesPrice = price >= 20000 || product.price <= price;
    const matchesRating =
      selectedRatings.length === 0 ||
      selectedRatings.some((rating) => product.rating >= Number(rating));
    const matchesAvailability =
      selectedAvailability.length === 0 ||
      selectedAvailability.includes("In Stock");

    return (
      matchesCategory &&
      matchesPrice &&
      matchesRating &&
      matchesAvailability
    );
  });

  const sortedProducts = [...filteredProducts];
  if (sortOption === "price-asc") {
    sortedProducts.sort((first, second) => first.price - second.price);
  } else if (sortOption === "price-desc") {
    sortedProducts.sort((first, second) => second.price - first.price);
  } else if (sortOption === "rating-desc") {
    sortedProducts.sort(
      (first, second) =>
        second.rating - first.rating || second.reviews - first.reviews
    );
  }

  const totalPages = Math.ceil(sortedProducts.length / PRODUCTS_PER_PAGE);
  const firstProductIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const currentPageProducts = sortedProducts.slice(
    firstProductIndex,
    firstProductIndex + PRODUCTS_PER_PAGE
  );
  const firstVisibleProduct =
    sortedProducts.length === 0 ? 0 : firstProductIndex + 1;
  const lastVisibleProduct = Math.min(
    firstProductIndex + PRODUCTS_PER_PAGE,
    sortedProducts.length
  );

  const handleSortChange = (event) => {
    setSortOption(event.target.value);
    setCurrentPage(1);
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
                onChange={(event) => {
                  setPrice(Number(event.target.value));
                  setCurrentPage(1);
                }}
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
              <div className="products-results">
                <p>
                  Showing {firstVisibleProduct}–{lastVisibleProduct} of{" "}
                  {sortedProducts.length} products
                </p>
                <span>{sortedProducts.length} products</span>
              </div>
              <label className="sort-control">
                <span>Sort by</span>
                <select value={sortOption} onChange={handleSortChange}>
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Top Rated</option>
                </select>
              </label>
            </div>

            {currentPageProducts.length > 0 ? (
              <div className="products-grid">
                {currentPageProducts.map((product) => (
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
            ) : (
              <div className="products-empty-state">
                <h2>No products found</h2>
                <p>Try changing your filters to see more products.</p>
                <button type="button" onClick={clearFilters}>
                  Clear filters
                </button>
              </div>
            )}

            {totalPages > 1 && (
              <nav className="products-pagination" aria-label="Product pages">
                <button
                  className="pagination-button pagination-direction"
                  type="button"
                  onClick={() => setCurrentPage((page) => page - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                  (page) => (
                    <button
                      className={`pagination-button${currentPage === page ? " active" : ""}`}
                      type="button"
                      key={page}
                      aria-label={`Go to page ${page}`}
                      aria-current={currentPage === page ? "page" : undefined}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  )
                )}
                <button
                  className="pagination-button pagination-direction"
                  type="button"
                  onClick={() => setCurrentPage((page) => page + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </nav>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Product;
