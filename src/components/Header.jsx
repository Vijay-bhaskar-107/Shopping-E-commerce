import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

function getCartCount() {
  try {
    const cartItems = JSON.parse(localStorage.getItem("vijayora-cart")) || [];

    return cartItems.reduce(
      (total, item) => total + (Number(item.quantity) || 0),
      0,
    );
  } catch {
    return 0;
  }
}

function Header() {
  const [cartCount, setCartCount] = useState(getCartCount);

  useEffect(() => {
    function updateCartCount() {
      setCartCount(getCartCount());
    }

    window.addEventListener("vijayora-cart-updated", updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("vijayora-cart-updated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand">
          vijayora<span>.</span>
        </Link>

        <nav className="main-nav">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/shop">Shop</NavLink>

          <NavLink to="/categories">Categories</NavLink>

          <NavLink to="/offers">Offers</NavLink>

          <NavLink to="/orders">Orders</NavLink>
        </nav>

        <div className="header-actions">
          <button className="header-icon" type="button" aria-label="Search">
            <span>⌕</span>
          </button>

          <Link
            to="/account"
            className="header-icon"
            aria-label="My account"
            title="My Account"
          >
            <span>♙</span>
          </Link>

          <Link
            to="/cart"
            className="header-cart"
            aria-label={`Shopping bag, ${cartCount} items`}
          >
            <span>Bag</span>
            <span className="cart-count">{cartCount}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
