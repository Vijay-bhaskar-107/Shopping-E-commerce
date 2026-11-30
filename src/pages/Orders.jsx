import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Orders.css";

function getSavedOrders() {
  try {
    const savedOrders = JSON.parse(localStorage.getItem("vijayora-orders"));

    const orders = Array.isArray(savedOrders) ? savedOrders : [];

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

function Orders() {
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
        {orders.map((order, index) => {
          const items = Array.isArray(order.items) ? order.items : [];
          const customer = order.customer || {};

          const itemCount = items.reduce(
            (total, item) => total + Number(item.quantity || 0),
            0,
          );

          return (
            <article
              className="order-card"
              key={order.orderId || `order-${index}`}
            >
              <div className="order-card-header">
                <div>
                  <span>ORDER REFERENCE</span>
                  <h2>{order.orderId || "Order reference unavailable"}</h2>
                </div>

                <div className="order-status">
                  <span className="order-status-dot"></span>
                  Order placed
                </div>
              </div>

              <div className="order-information">
                <div>
                  <span>Order date</span>
                  <strong>{order.orderDate || "Not available"}</strong>
                </div>

                <div>
                  <span>Items</span>
                  <strong>{itemCount}</strong>
                </div>

                <div>
                  <span>Payment method</span>
                  <strong>
                    {order.paymentMethod === "cod"
                      ? "Cash on Delivery"
                      : order.paymentMethod === "upi"
                        ? "UPI (Demo)"
                        : "Not available"}
                  </strong>
                </div>

                <div>
                  <span>Order total</span>
                  <strong>
                    ₹{Number(order.total || 0).toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>

              <div className="order-products">
                <h3>Purchased products</h3>

                {items.length > 0 ? (
                  items.map((item, itemIndex) => (
                    <div
                      className="order-product"
                      key={`${order.orderId || index}-${item.id || itemIndex}`}
                    >
                      <img
                        src={item.image}
                        alt={item.name || "Purchased product"}
                      />

                      <div className="order-product-details">
                        <strong>{item.name || "Product"}</strong>
                        <span>{item.category || "Category unavailable"}</span>
                        <span>Quantity: {item.quantity || 0}</span>
                      </div>

                      <strong className="order-product-price">
                        ₹
                        {(
                          Number(item.price || 0) * Number(item.quantity || 0)
                        ).toLocaleString("en-IN")}
                      </strong>
                    </div>
                  ))
                ) : (
                  <p>No product details are available for this order.</p>
                )}
              </div>

              <div className="order-card-footer">
                <span>
                  Delivery to:{" "}
                  {[customer.city, customer.state].filter(Boolean).join(", ") ||
                    "Address unavailable"}
                </span>

                <span>Order confirmed in demo</span>
              </div>
            </article>
          );
        })}
      </section>

      <div className="orders-bottom-link">
        <Link to="/shop">CONTINUE SHOPPING ↗</Link>
      </div>
    </main>
  );
}

export default Orders;
