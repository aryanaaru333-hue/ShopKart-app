import { useState } from "react";
import { Link } from "react-router-dom";
import { FaCheck, FaMinus, FaPlus, FaTrash } from "react-icons/fa6";
import "./Cart.css";

const formatPrice = (amount) =>
  `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const Cart = ({ cart, dispatch }) => {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const shipping = subtotal === 0 || subtotal >= 499 ? 0 : 49;
  const total = subtotal + shipping;

  const placeOrder = () => {
    dispatch({ type: "clear" });
    setOrderPlaced(true);
  };

  return (
    <main className="cart-page">
      <header className="cart-heading">
        <div>
          <p className="cart-eyebrow">YOUR SHOPPING BAG</p>
          <h1>Shopping Cart</h1>
          <p className="cart-subtitle">
            {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
          </p>
        </div>
        {cart.length > 0 && (
          <button
            className="cart-clear-button"
            type="button"
            onClick={() => dispatch({ type: "clear" })}
          >
            <FaTrash aria-hidden="true" />
            Clear cart
          </button>
        )}
      </header>

      {cart.length === 0 ? (
        <section className="empty-cart">
          <div className="empty-cart-icon" aria-hidden="true">🛒</div>
          <h2>Your cart is waiting</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <Link className="cart-primary-button" to="/products">
            Continue shopping
          </Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-items-panel" aria-label="Cart items">
            <div className="cart-table-header">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
            </div>
            {cart.map((item) => (
              <article
                className="cart-item-row"
                key={`${item.id}-${item.name}`}
              >
                <div className="cart-product-cell">
                  <div className="cart-product-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="cart-product-info">
                    <h2>{item.name}</h2>
                    {item.category && <p>{item.category}</p>}
                    <button
                      className="cart-remove-mobile"
                      type="button"
                      onClick={() =>
                        dispatch({
                          type: "remove",
                          id: item.id,
                          name: item.name,
                        })
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <span className="cart-unit-price">{formatPrice(item.price)}</span>
                <div className="cart-quantity">
                  <button
                    type="button"
                    aria-label={`Decrease ${item.name} quantity`}
                    onClick={() =>
                      dispatch({
                        type: "decrease",
                        id: item.id,
                        name: item.name,
                      })
                    }
                  >
                    <FaMinus aria-hidden="true" />
                  </button>
                  <span aria-live="polite">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase ${item.name} quantity`}
                    onClick={() =>
                      dispatch({
                        type: "increase",
                        id: item.id,
                        name: item.name,
                      })
                    }
                  >
                    <FaPlus aria-hidden="true" />
                  </button>
                </div>
                <strong className="cart-line-total">
                  {formatPrice(item.price * item.quantity)}
                </strong>
                <button
                  className="cart-remove-desktop"
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() =>
                    dispatch({
                      type: "remove",
                      id: item.id,
                      name: item.name,
                    })
                  }
                >
                  <FaTrash aria-hidden="true" />
                </button>
              </article>
            ))}
            <Link className="cart-continue-link" to="/products">
              ← Continue shopping
            </Link>
          </section>

          <aside className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal ({itemCount} items)</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            <p className="shipping-note">
              {shipping === 0
                ? "You qualify for free shipping."
                : "Free shipping on orders above ₹499."}
            </p>
            <div className="summary-total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <button
              className="cart-primary-button checkout-button"
              type="button"
              onClick={placeOrder}
            >
              Place order
            </button>
            <p className="secure-checkout">Secure checkout · Easy 7-day returns</p>
          </aside>
        </div>
      )}

      {orderPlaced && (
        <div
          className="order-success-backdrop"
          role="presentation"
          onClick={() => setOrderPlaced(false)}
        >
          <section
            className="order-success-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-success-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="order-success-icon">
              <FaCheck aria-hidden="true" />
            </div>
            <h2 id="order-success-title">Order placed successfully!</h2>
            <p>Thank you for shopping with ShopKart. Your order is confirmed.</p>
            <button
              className="cart-primary-button"
              type="button"
              onClick={() => setOrderPlaced(false)}
            >
              Continue shopping
            </button>
          </section>
        </div>
      )}
    </main>
  );
};

export default Cart;
