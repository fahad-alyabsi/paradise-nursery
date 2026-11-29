
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AboutUs from "./components/AboutUs";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";

function Home() {
  return (
    <div className="home-page">
      <div className="home-content">
        <h1>Paradise Nursery</h1>

        <p>
          Where Green Meets Serenity.
          Discover beautiful plants for your home.
        </p>

        <a href="/plants" className="get-started">
          Get Started
        </a>
      </div>

      <AboutUs />
    </div>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
      </Routes>
    </>
  );
}

export default App;
