import { Link } from "react-router-dom";
import Logo from "../assets/ShopKart.png";
import "./Footer.css";

const Footer = () => (
  <footer className="shopkart-footer">
    <div className="footer-main">
      <div className="footer-brand">
        <Link className="footer-logo-link" to="/" aria-label="ShopKart home">
          <img src={Logo} alt="ShopKart" />
        </Link>
        <p>
          Everyday finds, familiar brands, and a simpler way to shop online.
        </p>
      </div>

      <nav className="footer-links" aria-label="Shop">
        <h2>Shop</h2>
        <Link to="/products">All products</Link>
        <Link to="/cart">Shopping cart</Link>
        <Link to="/about">About ShopKart</Link>
      </nav>

      <nav className="footer-links" aria-label="Help and information">
        <h2>Help & information</h2>
        <Link to="/contact">Contact us</Link>
        <Link to="/login">My account</Link>
        <Link to="/register">Create an account</Link>
      </nav>
    </div>

    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} ShopKart. All rights reserved.</span>
      <span>Made for easier everyday shopping.</span>
    </div>
  </footer>
);

export default Footer;
