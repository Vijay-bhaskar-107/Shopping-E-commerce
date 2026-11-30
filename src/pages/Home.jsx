import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../services/productService";
import "./Home.css";

const categories = [
  {
    name: "Technology",
    description: "Smart finds for modern living",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700",
  },
  {
    name: "Fashion",
    description: "Discover your everyday style",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
  },
  {
    name: "Home & Living",
    description: "Make your space yours",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700",
  },
  {
    name: "Accessories",
    description: "The details that matter",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
  },
];

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchProducts() {
      try {
        const data = await getProducts();

        if (isMounted) {
          setProducts(data.slice(0, 4));
        }
      } catch (error) {
        if (isMounted) {
          setError(error.message || "Unable to load featured products.");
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

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-content">
          <span className="home-eyebrow">THE WORLD OF EVERYDAY DISCOVERY</span>

          <h1>
            Shop Beyond
            <br />
            <span>Ordinary.</span>
          </h1>

          <p>
            Explore a world of technology, fashion, home essentials and more.
            Find something worth discovering.
          </p>

          <Link to="/shop" className="home-hero-button">
            Explore the collection <span>↗</span>
          </Link>

          <div className="hero-highlights">
            <span>Curated collections</span>
            <span>Something for everyone</span>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1100"
            alt="Lifestyle shopping collection"
          />

          <div className="hero-image-caption">
            <span>THE EVERYDAY EDIT</span>
            <span>01 / 04</span>
          </div>

          <div className="hero-sticker">
            <span>DISCOVER</span>
            <strong>More.</strong>
          </div>
        </div>
      </section>

      <section className="home-categories">
        <div className="home-section-heading">
          <div>
            <span className="home-section-label">EXPLORE BY INTEREST</span>
            <h2>
              Find your <em>something.</em>
            </h2>
          </div>

          <Link to="/categories" className="text-link">
            All categories ↗
          </Link>
        </div>

        <div className="home-category-grid">
          {categories.map((category) => (
            <Link
              to={`/shop?category=${encodeURIComponent(category.name)}`}
              className="home-category-card"
              key={category.name}
            >
              <img src={category.image} alt={category.name} />

              <div className="home-category-overlay">
                <span>{category.name}</span>
                <small>{category.description}</small>
              </div>

              <span className="home-category-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-featured">
        <div className="home-section-heading">
          <div>
            <span className="home-section-label">THE VIJAYORA SELECTION</span>
            <h2>
              Popular <em>right now.</em>
            </h2>
          </div>

          <Link to="/shop" className="text-link">
            View all products ↗
          </Link>
        </div>

        {loading ? (
          <p>Loading featured products...</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : products.length > 0 ? (
          <div className="home-product-grid">
            {products.map((product) => (
              <Link
                to={`/product/${product.id}`}
                className="home-product-card"
                key={product.id}
              >
                <div className="home-product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="home-product-badge">{product.badge}</span>
                </div>

                <div className="home-product-info">
                  <span>{product.category}</span>
                  <h3>{product.name}</h3>
                  <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p>No featured products available right now.</p>
        )}
      </section>

      <section className="home-promotion">
        <div>
          <span>YOUR NEXT GREAT FIND IS WAITING</span>
          <h2>
            Make room for
            <br />
            something new.
          </h2>
        </div>

        <Link to="/shop" className="promotion-button">
          Start exploring ↗
        </Link>
      </section>
    </main>
  );
}

export default Home;
