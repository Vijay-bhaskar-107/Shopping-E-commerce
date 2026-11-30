import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Account.css";

function getSavedOrders() {
  try {
    const savedOrders = JSON.parse(localStorage.getItem("vijayora-orders"));

    const orders = Array.isArray(savedOrders) ? savedOrders : [];

    // Recover an older order that may only exist in last-order.
    const lastOrder = JSON.parse(localStorage.getItem("vijayora-last-order"));

    if (
      lastOrder &&
      !orders.some((order) => order.orderId === lastOrder.orderId)
    ) {
      orders.unshift(lastOrder);
      localStorage.setItem("vijayora-orders", JSON.stringify(orders));
    }

    return orders;
  } catch {
    return [];
  }
}

function Account() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    function loadOrders() {
      setOrders(getSavedOrders());
    }

    loadOrders();

    window.addEventListener("storage", loadOrders);
    window.addEventListener("vijayora-orders-updated", loadOrders);

    return () => {
      window.removeEventListener("storage", loadOrders);
      window.removeEventListener("vijayora-orders-updated", loadOrders);
    };
  }, []);

  const latestOrder = orders[0];
  const customer = latestOrder?.customer;

  const totalOrderValue = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0,
  );

  return (
    <main className="account-page">
      <div className="account-heading">
        <span>VIJAYORA · YOUR ACCOUNT</span>
        <h1>
          My <em>account.</em>
        </h1>
        <p>Manage your shopping activity in one place.</p>
      </div>

      {customer ? (
        <section className="account-profile">
          <div className="account-profile-top">
            <div className="account-avatar">
              {customer.name?.charAt(0).toUpperCase() || "V"}
            </div>

            <div>
              <span>WELCOME BACK</span>
              <h2>{customer.name || "Vijayora Customer"}</h2>
              <p>{customer.email || "Email not available"}</p>
            </div>
          </div>

          <div className="account-details">
            <div>
              <span>Mobile number</span>
              <strong>{customer.phone || "Not available"}</strong>
            </div>

            <div>
              <span>Saved delivery address</span>
              <strong>
                {[
                  customer.address,
                  customer.city,
                  customer.state,
                  customer.pincode,
                ]
                  .filter(Boolean)
                  .join(", ") || "No address available"}
              </strong>
            </div>
          </div>

          <div className="account-stats">
            <div>
              <strong>{orders.length}</strong>
              <span>Total orders</span>
            </div>

            <div>
              <strong>₹{totalOrderValue.toLocaleString("en-IN")}</strong>
              <span>Total order value</span>
            </div>
          </div>

          <div className="account-actions">
            <Link to="/orders" className="account-primary-button">
              VIEW MY ORDERS ↗
            </Link>

            <Link to="/shop" className="account-secondary-button">
              CONTINUE SHOPPING
            </Link>
          </div>
        </section>
      ) : (
        <section className="account-empty">
          <div className="account-avatar">V</div>
          <h2>Welcome to Vijayora.</h2>
          <p>
            Your account details and purchase history will appear here after you
            place your first order.
          </p>

          <Link to="/shop" className="account-primary-button">
            START SHOPPING ↗
          </Link>
        </section>
      )}

      <div className="account-orders-link">
        <div>
          <h3>Order history</h3>
          <p>View your previous purchases and order details.</p>
        </div>

        <Link to="/orders">GO TO MY ORDERS ↗</Link>
      </div>
    </main>
  );
}

export default Account;
