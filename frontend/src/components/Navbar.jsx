import { Link, NavLink, useNavigate } from "react-router-dom";
import "../components/Navbar.css";
import logo from "../assets/logo.png";

export default function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role;

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar">
      {/* Logo / Brand */}
      <div className="navbar-left">
        <Link to="/home" className="navbar-logo">
          SmartBites
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="navbar-right">

        {/* CUSTOMER NAV */}
        {role === "customer" && (
          <>
            <NavLink to="/home" className="nav-link">
              Home
            </NavLink>

            <NavLink to="/cart" className="nav-link cart-link">
              🛒 Cart
            </NavLink>

            <NavLink to="/my-orders" className="nav-link">
              My Orders
            </NavLink>
          </>
        )}

        {/* STAFF NAV */}
        {role === "staff" && (
          <NavLink to="/orders" className="nav-link">
            Orders
          </NavLink>
        )}

        {/* ADMIN NAV */}
        {role === "admin" && (
          <>
            <NavLink to="/menu" className="nav-link">
              Menu
            </NavLink>

            <NavLink to="/orders" className="nav-link">
              Orders
            </NavLink>
          </>
        )}

        {/* COMMON */}
        {user && (
          <>
            <NavLink to="/settings" className="nav-link">
              Settings
            </NavLink>

            <button onClick={handleLogout} className="nav-link logout-btn">
              Logout
            </button>
          </>
        )}

      </div>
    </nav>
  );
}
