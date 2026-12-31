import { useState } from "react";
import { Link } from 'react-router-dom'
import './Navbar.css'
import Logo from '../assets/ShopKart.png'
import { FaSearch } from "react-icons/fa";
import { FaCartShopping, FaChevronDown, FaUser } from "react-icons/fa6";


const Navbar = ({ cartCount = 0 }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <>

    <div className="top-bar">

      <div className="container-fluid">
        <span className="new-badge">NEW</span>
        Free shipping on orders above ₹499 | Easy 7-day returns
      </div>
    </div>
    {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          {/* Logo */}
          <a className="navbar-brand" href="/">
            <img
            src={Logo}
              alt="ShopKart"
              className="shopkart-logo"
            />
          </a>
          <div className="dropdown category-dropdown">
            <button
              className="category-btn dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              {" "}
              All Categories{" "}
            </button>
            <ul className="dropdown-menu">
              <li>
                {" "}
                <a className="dropdown-item" href="#">
                  {" "}
                  Electronics{" "}
                </a>{" "}
              </li>
              <li>
                {" "}
                <a className="dropdown-item" href="#">
                  {" "}
                  Fashion{" "}
                </a>{" "}
              </li>
              <li>
                {" "}
                <a className="dropdown-item" href="#">
                  {" "}
                  Home & Kitchen{" "}
                </a>{" "}
              </li>
              <li>
                {" "}
                <a className="dropdown-item" href="#">
                  {" "}
                  Beauty & Personal Care{" "}
                </a>{" "}
              </li>
              <li>
                {" "}
                <a className="dropdown-item" href="#">
                  {" "}
                  Sports & Fitness{" "}
                </a>{" "}
              </li>
              <li>
                {" "}
                <a className="dropdown-item" href="#">
                  {" "}
                  Books & Stationery{" "}
                </a>{" "}
              </li>
            </ul>
          </div>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="shopKartNavbar"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <span className="navbar-toggler-icon"></span>{" "}
          </button>

          {/* Navigation */}
          <div
            className={`collapse navbar-collapse${menuOpen ? " show" : ""}`}
            id="shopKartNavbar"
          >
            <ul className="navbar-nav main-nav">
              <li className="nav-item">
                {" "}
                <a className="nav-link active" href="/">
                  {" "}
                  Home
                </a>{" "}
              </li>
              <li className="nav-item">
                {" "}
                <a className="nav-link" href="/products">
                  {" "}
                  Products
                </a>
              </li>
              <li className="nav-item">
                {" "}
                <a className="nav-link" href="#">
                  {" "}
                  Deals{" "}
                </a>{" "}
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About Us</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
            </ul>
            {/* Search */}
            <div className="search-box">
              <input type="text" placeholder="Search for products..." />
              <button className="search-btn">
                <FaSearch className="search-icon"/>

              </button>
            </div>
            {/* Icons */}
            <div className="nav-actions">
              <div className="cart-wrapper">
                <Link
                  className="cart-link"
                  to="/cart"
                  aria-label={`Shopping cart with ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
                >
                  <FaCartShopping className="nav-icon" />
                  <span className="cart-count">{cartCount}</span>
                </Link>
              </div>
            </div>
            <div
              className="dropdown account-dropdown"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setAccountOpen(false);
                }
              }}
            >
              <button
                className="account-btn"
                type="button"
                aria-expanded={accountOpen}
                aria-haspopup="menu"
                onClick={() => setAccountOpen((isOpen) => !isOpen)}
              >
                <span className="account-avatar" aria-hidden="true">
                  <FaUser />
                </span>
                <span>My Account</span>
                <FaChevronDown className="account-chevron" aria-hidden="true" />
              </button>

              <ul
                className={`dropdown-menu account-menu${accountOpen ? " show" : ""}`}
                role="menu"
              >
                <li className="account-menu-heading">Welcome to ShopKart</li>
                <li>
                  <Link
                    className="dropdown-item"
                    to="/login"
                    role="menuitem"
                    onClick={() => setAccountOpen(false)}
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    className="dropdown-item"
                    to="/register"
                    role="menuitem"
                    onClick={() => setAccountOpen(false)}
                  >
                    Create an account
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar