import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      const savedOrders =
        JSON.parse(localStorage.getItem("vijayora-orders")) || [];

      setOrders(savedOrders);
    } catch {
      setOrders([]);
    }
  }, []);

  if (orders.length === 0) {
    return (
      <main className="orders-page">
        <div className="orders-heading">
          <span>VIJAYORA · YOUR ACCOUNT</span>
          <h1>
            My <em>orders.</em>
          </h1>
          <p>Keep track of your purchases in one place.</p>
        </div>

        <section className="orders-empty">
          <div className="orders-empty-icon">↗</div>
          <h2>No orders yet.</h2>
          <p>
            Your shopping journey starts here. Explore our collection and find
            something you love.
          </p>
          <Link to="/shop" className="orders-shop-button">
            EXPLORE THE SHOP ↗
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="orders-page">
      <div className="orders-heading">
        <span>VIJAYORA · YOUR ACCOUNT</span>
        <h1>
          My <em>orders.</em>
        </h1>
        <p>
          You have placed {orders.length}{" "}
          {orders.length === 1 ? "order" : "orders"} with Vijayora.
        </p>
      </div>

      <section className="orders-list">
        {orders.map((order) => (
          <article className="order-card" key={order.orderId}>
            <div className="order-card-header">
              <div>
                <span>ORDER REFERENCE</span>
                <h2>{order.orderId}</h2>
              </div>

              <div className="order-status">
                <span className="order-status-dot"></span>
                Order placed
              </div>
            </div>

            <div className="order-information">
              <div>
                <span>Order date</span>
                <strong>{order.orderDate}</strong>
              </div>

              <div>
                <span>Items</span>
                <strong>
                  {order.items.reduce(
                    (total, item) => total + item.quantity,
                    0,
                  )}
                </strong>
              </div>

              <div>
                <span>Payment method</span>
                <strong>
                  {order.paymentMethod === "cod"
                    ? "Cash on Delivery"
                    : "UPI (Demo)"}
                </strong>
              </div>

              <div>
                <span>Order total</span>
                <strong>₹{order.total.toLocaleString("en-IN")}</strong>
              </div>
            </div>

            <div className="order-products">
              <h3>Purchased products</h3>

              {order.items.map((item) => (
                <div
                  className="order-product"
                  key={`${order.orderId}-${item.id}`}
                >
                  <img src={item.image} alt={item.name} />

                  <div className="order-product-details">
                    <strong>{item.name}</strong>
                    <span>{item.category}</span>
                    <span>Quantity: {item.quantity}</span>
                  </div>

                  <strong className="order-product-price">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </strong>
                </div>
              ))}
            </div>

            <div className="order-card-footer">
              <span>
                Delivery to: {order.customer.city}, {order.customer.state}
              </span>

              <span>Order confirmed in demo</span>
            </div>
          </article>
        ))}
      </section>

      <div className="orders-bottom-link">
        <Link to="/shop">CONTINUE SHOPPING ↗</Link>
      </div>
    </main>
  );
}

export default Orders;
