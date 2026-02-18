import { useEffect, useState } from "react";
import "../styles/Menu.css";
import logo from "../assets/logo.png";
import Navbar from "../components/Navbar";
import { getMenu } from "../api/menuApi";
import axios from "axios";

export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [filteredMenu, setFilteredMenu] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔥 NEW STATES FOR ADD ITEM
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Veg");
  const [image, setImage] = useState(null);

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await getMenu();
      setMenu(res.data.data);
      setFilteredMenu(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load menu");
    }

    setLoading(false);
  };

  // 🔹 CATEGORY FILTER
  const handleCategory = (category) => {
    setActiveCategory(category);

    if (category === "All") {
      setFilteredMenu(menu);
    } else {
      const filtered = menu.filter(
        (item) => item.category?.toLowerCase() === category.toLowerCase()
      );
      setFilteredMenu(filtered);
    }
  };

  // 🔹 TOGGLE AVAILABILITY
  const handleToggleAvailability = async (id, currentStatus) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/menu/${id}`,
        { isAvailable: !currentStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchMenu();
      alert("Item updated successfully");
    } catch (err) {
      console.log(err);
      alert("Failed to update item");
    }
  };

  // 🔥 ADD NEW ITEM
  // 🔥 ADD NEW ITEM
const handleAddItem = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("image", image);

    await axios.post(
      "http://localhost:5000/api/menu",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          // ❌ DO NOT set Content-Type manually
        },
      }
    );

    alert("Item added successfully");

    setName("");
    setPrice("");
    setCategory("Veg");
    setImage(null);

    fetchMenu();
  } catch (err) {
    console.log("UPLOAD ERROR:", err.response?.data || err.message);
    alert("Failed to add item");
  }
};

  return (
    <>
      <Navbar />

      <div className="menu-wrapper">
        <div className="menu-container">

          <div className="menu-header">
            <img src={logo} alt="SmartBites Logo" className="menu-logo" />
            <h1>Menu Management</h1>
          </div>

          {/* 🔥 ADD ITEM FORM */}
          <form className="add-menu-form" onSubmit={handleAddItem}>
            <input
              type="text"
              placeholder="Item Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Veg">Veg</option>
              <option value="Non-Veg">Non-Veg</option>
            </select>

            <input
              type="file"
              onChange={(e) => setImage(e.target.files[0])}
              required
            />

            <button type="submit">Add Item</button>
          </form>

          {/* CATEGORY FILTER */}
          <div className="menu-tabs">
            <button
              className={activeCategory === "All" ? "active" : ""}
              onClick={() => handleCategory("All")}
            >
              All
            </button>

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
          </div>

          {loading && <p>Loading menu...</p>}
          {error && <p className="error">{error}</p>}

          <div className="menu-table">
            <div className="menu-row header">
              <span>Item Name</span>
              <span>Price</span>
              <span>Status</span>
              <span>Edit</span>
            </div>

            {filteredMenu.map((item) => (
              <div key={item._id} className="menu-row">
                <span>{item.name}</span>
                <span>₹{item.price}</span>

                <span className={item.isAvailable ? "available" : "out"}>
                  {item.isAvailable ? "Available" : "Out of Stock"}
                </span>

                <button
                  onClick={() =>
                    handleToggleAvailability(item._id, item.isAvailable)
                  }
                >
                  Toggle
                </button>
              </div>
            ))}

            {!loading && filteredMenu.length === 0 && (
              <p>No menu items found.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
