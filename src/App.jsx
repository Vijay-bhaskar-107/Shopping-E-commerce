import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Header from "./components/Header";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Account from "./pages/Account";
import Offers from "./pages/Offers";
import Categories from "./pages/Categories";

import "./App.css";

function ComingSoon({ title }) {
  return (
    <main className="coming-soon">
      <span>VIJAYORA</span>
      <h1>{title}</h1>
      <p>This page is currently under development.</p>
      <Link to="/">Return to homepage ↗</Link>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/shop" element={<Shop />} />

          <Route path="/categories" element={<Categories />} />

          <Route path="/offers" element={<Offers />} />

          <Route path="/account" element={<Account />} />

          {/* Keep old login links working */}
          <Route path="/login" element={<Account />} />

          <Route path="/orders" element={<Orders />} />

          <Route path="/cart" element={<Cart />} />

          <Route path="/checkout" element={<Checkout />} />

          <Route path="/product/:id" element={<ProductDetails />} />

          <Route path="*" element={<ComingSoon title="Page Not Found" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
