import "../styles/Home.css";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import { getMenu } from "../api/menuApi";
import { addToCart } from "../api/cartApi";

export default function Home() {
  const [menu, setMenu] = useState([]);
  const [filteredMenu, setFilteredMenu] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const res = await getMenu();
      setMenu(res.data.data);
      setFilteredMenu(res.data.data);
    } catch (err) {
      console.log("Menu fetch error:", err);
    }
  };

  // 🔥 CATEGORY FILTER
  const handleCategory = (category) => {
    setActiveCategory(category);

    let updatedMenu = [...menu];

    if (category === "Veg" || category === "Non-Veg") {
      updatedMenu = updatedMenu.filter(
        (item) =>
          item.category?.toLowerCase() === category.toLowerCase()
      );
    }

    if (category === "Recent") {
      updatedMenu = updatedMenu.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    }

    setFilteredMenu(updatedMenu);
  };

  // 🔥 SEARCH FILTER
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    const filtered = menu.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredMenu(filtered);
  };

  // ✅ Add to cart
  const handleAddToCart = async (menuItemId) => {
    try {
      await addToCart({
        menuItemId: menuItemId,
        quantity: 1,
      });

      alert("Item added to cart!");
    } catch (err) {
      console.log("Add to cart error:", err);
      alert("Failed to add to cart");
    }
  };

  return (
    <>
      <Navbar />

      <div className="home-wrapper">
        <div className="home-card">

          {/* HEADER */}
          <div className="home-header">
            <div className="home-header-left">
              <img src={logo} alt="SmartBites" />
              <h3>Welcome back!</h3>
            </div>

            <Link to="/cart" className="cart-icon">
              🛒
            </Link>
          </div>

          {/* 🔥 SEARCH */}
          <div className="search-box">
            <input
              type="text"
              placeholder="Search for delicious dishes..."
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>

          {/* 🔥 CATEGORY BUTTONS */}
          <div className="category-filters">
            <button
              className={activeCategory === "Veg" ? "active" : ""}
              onClick={() => handleCategory("Veg")}
            >
              Veg
            </button>

            <button
              className={activeCategory === "Non-Veg" ? "active" : ""}
              onClick={() => handleCategory("Non-Veg")}
            >
              Non-Veg
            </button>

            <button
              className={activeCategory === "Recent" ? "active" : ""}
              onClick={() => handleCategory("Recent")}
            >
              Recent
            </button>

            <button
              onClick={() => {
                setActiveCategory("All");
                setFilteredMenu(menu);
              }}
            >
              All
            </button>
          </div>

          {/* MENU ITEMS */}
          <section>
            <div className="section-title">
              <h4>Available Dishes</h4>
            </div>

            {filteredMenu.length === 0 && <p>No items found</p>}

            {filteredMenu.map((item) => (
              <div className="food-card" key={item._id}>
                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="food-info">
                  <h5>{item.name}</h5>
                  <p>{item.category}</p>
                  <span>₹ {item.price}</span>
                </div>

                <button
                  className="order-btn"
                  disabled={!item.isAvailable}
                  onClick={() => handleAddToCart(item._id)}
                >
                  {item.isAvailable ? "Order" : "Out of Stock"}
                </button>
              </div>
            ))}
          </section>

        </div>

        <Link to="/cart" className="mobile-cart-btn">
          🛒 View Cart
        </Link>
      </div>
    </>
  );
}
