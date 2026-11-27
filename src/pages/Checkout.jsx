import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import "./Checkout.css";

function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [placedOrder, setPlacedOrder] = useState(null);

  let cartItems = [];

  try {
    cartItems = JSON.parse(localStorage.getItem("vijayora-cart")) || [];
  } catch {
    cartItems = [];
  }

  const cartProducts = cartItems
    .map((item) => {
      const product = products.find((product) => product.id === item.productId);

      return product ? { ...product, quantity: item.quantity } : null;
    })
    .filter(Boolean);

  const totalItems = cartProducts.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const subtotal = cartProducts.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  function handlePlaceOrder(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const order = {
      orderId: `VJ${Date.now().toString().slice(-8)}`,
      customer: {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        address: formData.get("address"),
        city: formData.get("city"),
        state: formData.get("state"),
        pincode: formData.get("pincode"),
      },
      items: cartProducts,
      total: subtotal,
      paymentMethod,
      orderDate: new Date().toLocaleDateString("en-IN"),
    };

    // Save all orders instead of overwriting the previous order.
    let existingOrders = [];

    try {
      existingOrders =
        JSON.parse(localStorage.getItem("vijayora-orders")) || [];
    } catch {
      existingOrders = [];
    }

    existingOrders.unshift(order);

    localStorage.setItem("vijayora-orders", JSON.stringify(existingOrders));

    // Keep the latest order separately for confirmation.
    localStorage.setItem("vijayora-last-order", JSON.stringify(order));

    setPlacedOrder(order);

    // Clear the cart after successful order placement.
    localStorage.removeItem("vijayora-cart");
    window.dispatchEvent(new Event("vijayora-cart-updated"));
  }

  if (placedOrder) {
    return (
      <main className="checkout-page">
        <section className="checkout-success">
          <div className="checkout-success-icon">✓</div>
          <span>VIJAYORA ORDER CONFIRMATION</span>

          <h1>
            Thank you for <em>your order.</em>
          </h1>

          <p>Your order has been placed successfully in this demo checkout.</p>

          <div className="checkout-order-id">
            <span>ORDER REFERENCE</span>
            <strong>{placedOrder.orderId}</strong>
          </div>

          <div className="checkout-success-details">
            <div>
              <span>Customer</span>
              <strong>{placedOrder.customer.name}</strong>
            </div>

            <div>
              <span>Total</span>
              <strong>₹{placedOrder.total.toLocaleString("en-IN")}</strong>
            </div>

            <div>
              <span>Payment method</span>
              <strong>
                {placedOrder.paymentMethod === "cod"
                  ? "Cash on Delivery"
                  : "UPI (Demo)"}
              </strong>
            </div>
          </div>

          <Link to="/orders" className="checkout-primary-button">
            VIEW MY ORDERS ↗
          </Link>

          <Link to="/shop" className="checkout-back-link">
            Continue shopping
          </Link>
        </section>
      </main>
    );
  }

  if (cartProducts.length === 0) {
    return (
      <main className="checkout-page">
        <section className="checkout-empty">
          <h1>Your bag is empty.</h1>
          <p>Add products to your bag before proceeding to checkout.</p>

          <Link to="/shop" className="checkout-primary-button">
            EXPLORE THE SHOP ↗
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-heading">
        <span>VIJAYORA · SECURE CHECKOUT</span>
        <h1>
          Almost <em>yours.</em>
        </h1>
        <p>Complete your details to place your order.</p>
      </div>

      <form className="checkout-layout" onSubmit={handlePlaceOrder}>
        <div className="checkout-form-section">
          <section className="checkout-card">
            <div className="checkout-section-heading">
              <span>01</span>
              <h2>Contact information</h2>
            </div>

            <div className="checkout-fields">
              <label>
                Full name
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </label>

              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>

              <label>
                Mobile number
                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit mobile number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  autoComplete="tel"
                  required
                />
              </label>
            </div>
          </section>

          <section className="checkout-card">
            <div className="checkout-section-heading">
              <span>02</span>
              <h2>Delivery address</h2>
            </div>

            <div className="checkout-fields">
              <label className="checkout-full-width">
                House number and street address
                <textarea
                  name="address"
                  placeholder="Enter your complete delivery address"
                  autoComplete="street-address"
                  rows="3"
                  required
                />
              </label>

              <label>
                City
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  autoComplete="address-level2"
                  required
                />
              </label>

              <label>
                State
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  autoComplete="address-level1"
                  required
                />
              </label>

              <label>
                PIN code
                <input
                  type="text"
                  name="pincode"
                  placeholder="6-digit PIN code"
                  pattern="[0-9]{6}"
                  maxLength="6"
                  autoComplete="postal-code"
                  required
                />
              </label>
            </div>
          </section>

          <section className="checkout-card">
            <div className="checkout-section-heading">
              <span>03</span>
              <h2>Payment method</h2>
            </div>

            <div className="checkout-payment-options">
              <label className="checkout-payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(event) => setPaymentMethod(event.target.value)}
                />

                <span>
                  <strong>Cash on Delivery</strong>
                  <small>Pay when your order arrives.</small>
                </span>
              </label>

              <label className="checkout-payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={(event) => setPaymentMethod(event.target.value)}
                />

                <span>
                  <strong>UPI Payment</strong>
                  <small>
                    Demo selection only. No payment will be processed.
                  </small>
                </span>
              </label>
            </div>
          </section>
        </div>

        <aside className="checkout-summary">
          <span>YOUR ORDER</span>
          <h2>Order summary</h2>

          <div className="checkout-summary-items">
            {cartProducts.map((item) => (
              <div className="checkout-summary-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <strong>{item.name}</strong>
                  <span>Qty: {item.quantity}</span>
                </div>

                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            ))}
          </div>

          <div className="checkout-total-row">
            <span>Items ({totalItems})</span>
            <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
          </div>

          <div className="checkout-total-row">
            <span>Delivery</span>
            <strong>Not calculated</strong>
          </div>

          <div className="checkout-grand-total">
            <span>Subtotal</span>
            <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
          </div>

          <p className="checkout-demo-note">
            This is a demonstration checkout. No actual payment or delivery
            booking will take place.
          </p>

          <button type="submit" className="checkout-primary-button">
            PLACE ORDER ↗
          </button>

          <Link to="/cart" className="checkout-back-link">
            ← Return to bag
          </Link>
        </aside>
      </form>
    </main>
  );
}

export default Checkout;
