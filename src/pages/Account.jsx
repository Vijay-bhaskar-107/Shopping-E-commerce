import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Account.css";

function Account() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      const savedOrders =
        JSON.parse(localStorage.getItem("vijayora-orders")) || [];

      setOrders(Array.isArray(savedOrders) ? savedOrders : []);
    } catch {
      setOrders([]);
    }
  }, []);

  const latestOrder = orders[0];
  const customer = latestOrder?.customer;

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
              <h2>{customer.name}</h2>
              <p>{customer.email}</p>
            </div>
          </div>

          <div className="account-details">
            <div>
              <span>Mobile number</span>
              <strong>{customer.phone}</strong>
            </div>

            <div>
              <span>Saved delivery address</span>
              <strong>
                {customer.address}, {customer.city}, {customer.state} -{" "}
                {customer.pincode}
              </strong>
            </div>
          </div>

          <div className="account-stats">
            <div>
              <strong>{orders.length}</strong>
              <span>Total orders</span>
            </div>

            <div>
              <strong>
                ₹
                {orders
                  .reduce((total, order) => total + Number(order.total || 0), 0)
                  .toLocaleString("en-IN")}
              </strong>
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
            Your account details will appear here after you place your first
            order.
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
