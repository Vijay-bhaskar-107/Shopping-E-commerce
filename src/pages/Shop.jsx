import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { products, categories } from "../data/products";
import "./Shop.css";

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get("category") || "All";

  const [selectedCategory, setSelectedCategory] = useState(
    categories.includes(initialCategory) ? initialCategory : "All",
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("featured");

  function handleCategoryChange(category) {
    setSelectedCategory(category);

    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  }

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sortOrder === "low-high") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "high-low") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortOrder === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [selectedCategory, searchTerm, sortOrder]);

  return (
    <main className="shop-page">
      <section className="shop-heading">
        <div>
          <span className="shop-eyebrow">THE VIJAYORA MARKETPLACE</span>
          <h1>
            Find your <em>next favourite.</em>
          </h1>
          <p>
            Explore our collection of products across technology, fashion, home
            and more.
          </p>
        </div>

        <div className="shop-heading-note">
          DISCOVER
          <br />
          SOMETHING NEW ↗
        </div>
      </section>

      <section className="shop-content">
        <div className="shop-toolbar">
          <div className="shop-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <label className="shop-sort">
            <span>Sort by</span>
            <select
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </label>
        </div>

        <div className="shop-layout">
          <aside className="shop-sidebar">
            <h2>Categories</h2>

            <div className="shop-category-list">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={
                    selectedCategory === category
                      ? "shop-category active"
                      : "shop-category"
                  }
                  onClick={() => handleCategoryChange(category)}
                >
                  <span>{category}</span>
                  <span>
                    {category === "All"
                      ? products.length
                      : products.filter(
                          (product) => product.category === category,
                        ).length}
                  </span>
                </button>
              ))}
            </div>
          </aside>

          <div className="shop-results">
            <div className="shop-results-heading">
              <div>
                <h2>
                  {selectedCategory === "All"
                    ? "All products"
                    : selectedCategory}
                </h2>
                <p>{filteredProducts.length} products found</p>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="shop-product-grid">
                {filteredProducts.map((product) => (
                  <Link
                    to={`/product/${product.id}`}
                    className="shop-product-card"
                    key={product.id}
                  >
                    <div className="shop-product-image">
                      <img src={product.image} alt={product.name} />
                      <span>{product.badge}</span>
                    </div>

                    <div className="shop-product-info">
                      <small>{product.category}</small>
                      <h3>{product.name}</h3>

                      <div className="shop-product-price">
                        <strong>
                          ₹{product.price.toLocaleString("en-IN")}
                        </strong>
                        <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="shop-empty">
                <span>⌕</span>
                <h3>No products found</h3>
                <p>Try another product name or category.</p>

                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    handleCategoryChange("All");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Shop;
