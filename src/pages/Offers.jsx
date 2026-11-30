import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../services/productService";
import "./Offers.css";

function Offers() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchProducts() {
      try {
        const data = await getProducts();

        if (isMounted) {
          setProducts(data);
        }
      } catch (error) {
        if (isMounted) {
          setError(error.message || "Unable to load offers.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  const offerProducts = products
    .filter((product) => Number(product.oldPrice) > Number(product.price))
    .sort(
      (a, b) =>
        (b.oldPrice - b.price) / b.oldPrice -
        (a.oldPrice - a.price) / a.oldPrice,
    );

  return (
    <main className="offers-page">
      <section className="offers-hero">
        <span>THE VIJAYORA · SPECIAL PRICES</span>
        <h1>
          A little more <em>for less.</em>
        </h1>
        <p>
          Discover selected pieces at special prices. Your favourites, now with
          a little extra value.
        </p>
        <Link to="/shop" className="offers-hero-link">
          EXPLORE THE FULL COLLECTION ↗
        </Link>
      </section>

      <section className="offers-content">
        <div className="offers-heading">
          <div>
            <span>SELECTED FOR YOU</span>
            <h2>Offers worth exploring.</h2>
          </div>

          <p>
            {loading
              ? "Loading offers..."
              : `${offerProducts.length} offers available`}
          </p>
        </div>

        {loading ? (
          <div className="offers-empty">
            <h3>Loading offers...</h3>
            <p>Please wait while we retrieve the latest offers.</p>
          </div>
        ) : error ? (
          <div className="offers-empty">
            <h3>Unable to load offers.</h3>
            <p>{error}</p>
            <button type="button" onClick={() => window.location.reload()}>
              TRY AGAIN
            </button>
          </div>
        ) : offerProducts.length > 0 ? (
          <div className="offers-grid">
            {offerProducts.map((product) => {
              const discount = Math.round(
                ((product.oldPrice - product.price) / product.oldPrice) * 100,
              );

              return (
                <article className="offer-card" key={product.id}>
                  <Link to={`/product/${product.id}`} className="offer-image">
                    <img src={product.image} alt={product.name} />
                    <span className="offer-discount">{discount}% OFF</span>
                  </Link>

                  <div className="offer-card-info">
                    <span className="offer-category">{product.category}</span>

                    <Link
                      to={`/product/${product.id}`}
                      className="offer-product-name"
                    >
                      {product.name}
                    </Link>

                    <div className="offer-prices">
                      <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                      <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
                    </div>

                    <p className="offer-saving">
                      You save ₹
                      {(product.oldPrice - product.price).toLocaleString(
                        "en-IN",
                      )}
                    </p>

                    <Link
                      to={`/product/${product.id}`}
                      className="offer-shop-link"
                    >
                      SHOP THIS PRODUCT ↗
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="offers-empty">
            <h3>No active offers right now.</h3>
            <p>Explore our full collection while you wait.</p>
            <Link to="/shop">EXPLORE SHOP ↗</Link>
          </div>
        )}
      </section>

      <section className="offers-bottom">
        <div>
          <span>MORE TO DISCOVER</span>
          <h2>
            Good finds. <em>Every day.</em>
          </h2>
        </div>
        <Link to="/categories">EXPLORE CATEGORIES ↗</Link>
      </section>
    </main>
  );
}

export default Offers;
