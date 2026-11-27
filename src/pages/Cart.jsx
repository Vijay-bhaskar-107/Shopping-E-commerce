import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("vijayora-cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("vijayora-cart", JSON.stringify(cartItems));

    window.dispatchEvent(new Event("vijayora-cart-updated"));
  }, [cartItems]);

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

  function updateQuantity(productId, newQuantity) {
    setCartItems((currentItems) =>
      currentItems.map((item) => {
        if (item.productId !== productId) return item;

        const product = products.find((p) => p.id === productId);
        const maximum = product?.stock ?? 1;

        return {
          ...item,
          quantity: Math.max(1, Math.min(newQuantity, maximum)),
        };
      }),
    );
  }

  function removeItem(productId) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.productId !== productId),
    );
  }

  function clearCart() {
    setCartItems([]);
  }

  if (cartProducts.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-heading">
          <span>YOUR VIJAYORA BAG</span>
          <h1>
            Your bag is <em>waiting.</em>
          </h1>
        </div>

        <section className="cart-empty">
          <div className="cart-empty-symbol">✳</div>
          <h2>Your bag is currently empty.</h2>
          <p>Discover something you'll love from our collection.</p>
          <Link to="/shop" className="cart-shop-button">
            EXPLORE THE SHOP ↗
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-heading">
        <span>YOUR VIJAYORA BAG</span>
        <h1>
          Your picks, <em>your style.</em>
        </h1>
        <p>{totalItems} item(s) in your bag</p>
      </div>

      <section className="cart-layout">
        <div className="cart-items">
          <div className="cart-items-heading">
            <h2>Shopping Bag</h2>
            <button type="button" onClick={clearCart}>
              CLEAR BAG
            </button>
          </div>

          {cartProducts.map((item) => (
            <article className="cart-item" key={item.id}>
              <Link to={`/product/${item.id}`} className="cart-item-image">
                <img src={item.image} alt={item.name} />
              </Link>

              <div className="cart-item-info">
                <span>{item.category}</span>

                <Link to={`/product/${item.id}`}>
                  <h3>{item.name}</h3>
                </Link>

                <strong>₹{item.price.toLocaleString("en-IN")}</strong>

                <div className="cart-item-actions">
                  <div className="cart-quantity">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      disabled={item.quantity >= (item.stock ?? 1)}
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="cart-remove"
                    onClick={() => removeItem(item.id)}
                  >
                    REMOVE
                  </button>
                </div>
              </div>

              <strong className="cart-line-total">
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </strong>
            </article>
          ))}

          <Link to="/shop" className="cart-continue-link">
            ← Continue shopping
          </Link>
        </div>

        <aside className="cart-summary">
          <span>ORDER SUMMARY</span>
          <h2>Order total</h2>

          <div className="cart-summary-row">
            <span>Items ({totalItems})</span>
            <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
          </div>

          <div className="cart-summary-row">
            <span>Delivery</span>
            <span>Calculated at checkout</span>
          </div>

          <div className="cart-summary-total">
            <span>Subtotal</span>
            <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
          </div>

          <Link to="/checkout" className="cart-checkout-button">
            PROCEED TO CHECKOUT ↗
          </Link>

          <p>
            Taxes and delivery charges, if applicable, will be calculated during
            checkout.
          </p>
        </aside>
      </section>
    </main>
  );
}

export default Cart;
