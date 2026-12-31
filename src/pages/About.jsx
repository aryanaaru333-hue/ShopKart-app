import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaHeart,
  FaShieldHalved,
  FaTag,
  FaTruckFast,
} from "react-icons/fa6";
import "./About.css";

const brands = ["boAt", "Noise", "Red Tape", "Levi's", "Minimalist", "ShopKart Picks"];

const promises = [
  {
    icon: <FaTag aria-hidden="true" />,
    title: "Value in every find",
    description: "Explore useful everyday products at prices that make sense.",
  },
  {
    icon: <FaTruckFast aria-hidden="true" />,
    title: "Shopping made simple",
    description: "Browse, choose, and keep track of your shopping in one place.",
  },
  {
    icon: <FaHeart aria-hidden="true" />,
    title: "People come first",
    description: "We aim to make every step of your shopping experience feel easy.",
  },
];

const About = () => (
  <main className="about-page">
    <section className="about-hero">
      <div className="about-hero-content">
        <p className="about-eyebrow">ABOUT SHOPKART</p>
        <h1>Good choices should feel easy.</h1>
        <p className="about-hero-description">
          ShopKart brings everyday finds together in one convenient place, so you
          can spend less time searching and more time enjoying what you choose.
        </p>
        <Link className="about-hero-button" to="/products">
          Explore products <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>

    <section className="about-story">
      <div className="about-story-mark" aria-hidden="true">
        <FaShieldHalved />
      </div>
      <div className="about-story-copy">
        <p className="about-eyebrow">A BETTER WAY TO SHOP</p>
        <h2>Everyday essentials, thoughtfully brought together.</h2>
        <p>
          From electronics and fashion to home, beauty, fitness, and books,
          ShopKart is designed to make discovering something useful feel
          straightforward. Find familiar names, explore new favourites, and
          shop at your own pace.
        </p>
      </div>
    </section>

    <section className="about-promises">
      <div className="about-section-heading">
        <p className="about-eyebrow">THE SHOPKART WAY</p>
        <h2>What matters to us</h2>
      </div>
      <div className="about-promise-grid">
        {promises.map((promise) => (
          <article className="about-promise-card" key={promise.title}>
            <span className="about-promise-icon">{promise.icon}</span>
            <h3>{promise.title}</h3>
            <p>{promise.description}</p>
          </article>
        ))}
      </div>
    </section>

    <section className="about-brands">
      <div className="about-section-heading">
        <p className="about-eyebrow">A WIDE RANGE TO EXPLORE</p>
        <h2>Brands and picks you’ll find here</h2>
        <p>Discover familiar favourites across our product categories.</p>
      </div>
      <div className="about-brand-list" aria-label="Brands available at ShopKart">
        {brands.map((brand) => (
          <span className="about-brand-name" key={brand}>{brand}</span>
        ))}
      </div>
    </section>
  </main>
);

export default About;
