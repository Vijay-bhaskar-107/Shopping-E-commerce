import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../services/productService";
import "./Categories.css";

const categoryContent = {
  Technology: {
    subtitle: "SMARTER EVERYDAY",
    description:
      "Discover modern technology and thoughtful devices designed to make everyday life better.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=85",
  },
  Fashion: {
    subtitle: "EXPRESS YOURSELF",
    description:
      "Explore everyday styles, statement pieces and essentials that feel like you.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85",
  },
  "Home & Living": {
    subtitle: "MAKE SPACE YOURS",
    description:
      "Bring comfort, character and thoughtful design into the spaces you call home.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
  },
  Accessories: {
    subtitle: "THE FINISHING TOUCH",
    description:
      "Explore practical details and personal essentials that complete your everyday look.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=85",
  },
};

function Categories() {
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
          setError(error.message || "Unable to load categories.");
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

  const categoryItems = useMemo(() => {
    const availableCategories = [
      ...new Set(products.map((product) => product.category)),
    ];

    return availableCategories.map((category) => {
      const categoryProducts = products.filter(
        (product) => product.category === category,
      );

      return {
        name: category,
        image: categoryContent[category]?.image || categoryProducts[0]?.image,
        count: categoryProducts.length,
        description:
          categoryContent[category]?.description ||
          `Explore our ${category} collection.`,
        subtitle: categoryContent[category]?.subtitle || "CURATED COLLECTION",
      };
    });
  }, [products]);

  const featuredCategory = categoryItems[0];
  const supportingCategories = categoryItems.slice(1);

  if (loading) {
    return (
      <main className="categories-page">
        <section className="categories-hero">
          <span className="categories-eyebrow">
            DISCOVER THE VIJAYORA WORLD
          </span>
          <h1>Loading collections...</h1>
          <p>Please wait while we retrieve our categories.</p>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main className="categories-page">
        <section className="categories-hero">
          <span className="categories-eyebrow">
            DISCOVER THE VIJAYORA WORLD
          </span>
          <h1>Unable to load categories.</h1>
          <p>{error}</p>
          <button type="button" onClick={() => window.location.reload()}>
            TRY AGAIN
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="categories-page">
      <section className="categories-hero">
        <span className="categories-eyebrow">DISCOVER THE VIJAYORA WORLD</span>

        <h1>
          Find what <em>moves you.</em>
        </h1>

        <p>
          From everyday essentials to things you didn't know you needed. Explore
          collections made for different sides of life.
        </p>

        <Link to="/shop" className="categories-hero-link">
          EXPLORE ALL PRODUCTS <span>↗</span>
        </Link>

        <div className="categories-hero-note">
          <span>01 — {String(categoryItems.length).padStart(2, "0")}</span>
          <span>COLLECTIONS TO DISCOVER</span>
        </div>
      </section>

      <section className="categories-discovery">
        <div className="categories-section-heading">
          <div>
            <span>EXPLORE YOUR INTERESTS</span>
            <h2>Collections with character.</h2>
          </div>

          <p>Choose a collection and discover something worth keeping.</p>
        </div>

        {featuredCategory ? (
          <div className="categories-editorial-grid">
            <Link
              to={`/shop?category=${encodeURIComponent(featuredCategory.name)}`}
              className="category-featured-card"
            >
              <img
                src={featuredCategory.image}
                alt={`${featuredCategory.name} collection`}
                loading="lazy"
              />

              <div className="category-featured-overlay">
                <span className="category-card-eyebrow">
                  {featuredCategory.subtitle}
                </span>

                <div>
                  <span className="category-featured-label">
                    FEATURED COLLECTION
                  </span>

                  <h3>{featuredCategory.name}</h3>

                  <p>{featuredCategory.description}</p>

                  <span className="category-explore-link">
                    EXPLORE COLLECTION ↗
                  </span>
                </div>
              </div>
            </Link>

            <div className="categories-supporting-grid">
              {supportingCategories.map((category, index) => (
                <Link
                  to={`/shop?category=${encodeURIComponent(category.name)}`}
                  className="category-small-card"
                  key={category.name}
                >
                  <img
                    src={category.image}
                    alt={`${category.name} collection`}
                    loading="lazy"
                  />

                  <div className="category-small-overlay">
                    <span className="category-small-number">
                      {String(index + 2).padStart(2, "0")}
                    </span>

                    <div>
                      <span className="category-card-eyebrow">
                        {category.subtitle}
                      </span>

                      <h3>{category.name}</h3>

                      <span className="category-small-count">
                        {category.count} PRODUCTS
                      </span>
                    </div>

                    <span className="category-small-arrow">↗</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <p>No product categories are currently available.</p>
        )}
      </section>

      <section className="categories-bottom">
        <div className="categories-bottom-copy">
          <span>YOUR NEXT FIND IS WAITING</span>

          <h2>
            Don't just shop. <em>Discover.</em>
          </h2>

          <p>
            Explore the complete Vijayora collection and find pieces that fit
            your everyday.
          </p>
        </div>

        <Link to="/shop">
          DISCOVER THE SHOP <span>↗</span>
        </Link>
      </section>
    </main>
  );
}

export default Categories;
