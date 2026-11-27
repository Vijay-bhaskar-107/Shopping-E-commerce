import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "../data/products";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  if (!product) {
    return (
      <main className="product-not-found">
        <span>VIJAYORA</span>
        <h1>Product not found.</h1>
        <p>The product you're looking for may no longer be available.</p>
        <Link to="/shop">Return to Shop ↗</Link>
      </main>
    );
  }

  const images = product.images?.length ? product.images : [product.image];

  const stock = product.stock ?? 0;
  const discount =
    product.oldPrice > product.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100,
        )
      : 0;

  function handleAddToBag() {
    try {
      const savedCart = JSON.parse(localStorage.getItem("vijayora-cart")) || [];

      const existingItem = savedCart.find(
        (item) => item.productId === product.id,
      );

      if (existingItem) {
        existingItem.quantity = Math.min(
          existingItem.quantity + quantity,
          stock,
        );
      } else {
        savedCart.push({
          productId: product.id,
          quantity,
        });
      }

      localStorage.setItem("vijayora-cart", JSON.stringify(savedCart));
      window.dispatchEvent(new Event("vijayora-cart-updated"));
      setMessage("Added to your bag successfully.");
    } catch (error) {
      setMessage("Unable to update your bag. Please try again.");
    }
  }

  return (
    <main className="product-details-page">
      <div className="product-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <section className="product-details-layout">
        <div className="product-gallery">
          <div className="product-main-image">
            <img src={images[0]} alt={product.name} />
            {product.badge && (
              <span className="product-detail-badge">{product.badge}</span>
            )}
          </div>

          {images.length > 1 && (
            <div className="product-thumbnail-list">
              {images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${product.name} view ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="product-information">
          <span className="product-category">{product.category}</span>

          <h1>{product.name}</h1>

          <p className="product-description">
            {product.description || "Discover this product from Vijayora."}
          </p>

          <div className="product-detail-price">
            <strong>₹{product.price.toLocaleString("en-IN")}</strong>

            {product.oldPrice > product.price && (
              <>
                <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
                <span>{discount}% OFF</span>
              </>
            )}
          </div>

          <div className="product-stock">
            <span className={stock > 0 ? "in-stock" : "out-of-stock"}>
              {stock > 0 ? `In stock (${stock} available)` : "Out of stock"}
            </span>
          </div>

          {product.features?.length > 0 && (
            <div className="product-features">
              <h2>Product highlights</h2>
              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="product-purchase">
            <div className="quantity-control">
              <button
                type="button"
                onClick={() =>
                  setQuantity((current) => Math.max(1, current - 1))
                }
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((current) => Math.min(stock, current + 1))
                }
                disabled={quantity >= stock}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="add-to-bag-button"
              onClick={handleAddToBag}
              disabled={stock === 0}
            >
              {stock > 0 ? "ADD TO BAG ↗" : "OUT OF STOCK"}
            </button>
          </div>

          {message && (
            <p className="product-cart-message" role="status">
              {message}
            </p>
          )}

          <div className="product-delivery-note">
            <span>✳</span>
            <p>Discover more products and styles at Vijayora.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
