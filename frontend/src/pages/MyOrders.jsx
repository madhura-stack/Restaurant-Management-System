import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import Navbar from "../components/Navbar";
import "../styles/MyOrders.css";
export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMyOrders();
  }, []);

  const fetchMyOrders = async () => {
    try {
      const res = await axiosInstance.get("/orders/my");
      console.log("Orders response:", res.data);
      setOrders(Array.isArray(res.data.orders) ? res.data.orders : []);
    } catch (err) {
      console.error("Fetch my orders error:", err);
      setError("Failed to load orders. Please try again later.");
    } finally {
      setLoading(false);
    }
  };
  return (
  <>
    <Navbar />

    <div className="orders-page">
      <div className="orders-card">
        <h2 className="orders-title">My Orders</h2>

        {loading && <p className="center-text">Loading orders...</p>}
        {error && <p className="error-text">{error}</p>}

        {!loading && !error && (
          orders.length === 0 ? (
            <p className="center-text">No orders yet.</p>
          ) : (
            orders.map((order) => (
              <div key={order._id} className="single-order">
                <div className="order-row">
                  <span>Order ID</span>
                  <span>{order._id.slice(-6)}</span>
                </div>

                <div className="order-row">
                  <span>Total</span>
                  <span>₹ {order.totalAmount}</span>
                </div>

                <div className="order-row">
                  <span>Status</span>
                  <span className={`status ${order.status?.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))
          )
        )}
      </div>
    </div>
  </>
);
}
  