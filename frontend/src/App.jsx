import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Orders from "./pages/Orders";
import Cart from "./pages/Cart";
import Settings from "./pages/Settings";
import MyOrders from "./pages/MyOrders";
import PrivateRoute from "./components/PrivateRoute";
import AdminMenu from "./pages/AdminMenu";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function RoleRoute({ children, allowedRoles }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return <Navigate to="/" />;

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/home" />;
  }

  return children;
}

export default function App() {
  return (
    <>
      {/* ✅ ROUTES */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/home"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />

        <Route
          path="/menu"
          element={
            <RoleRoute allowedRoles={["admin"]}>
              <Menu />
            </RoleRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <RoleRoute allowedRoles={["admin", "staff"]}>
              <Orders />
            </RoleRoute>
          }
        />

        <Route
          path="/my-orders"
          element={
            <RoleRoute allowedRoles={["customer"]}>
              <MyOrders />
            </RoleRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <Cart />
            </PrivateRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <PrivateRoute>
              <Settings />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/menu"
          element={
            <PrivateRoute>
              <AdminMenu />
            </PrivateRoute>
          }
        />
      </Routes>

      {/* ✅ TOAST CONTAINER MUST BE OUTSIDE ROUTES */}
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}
