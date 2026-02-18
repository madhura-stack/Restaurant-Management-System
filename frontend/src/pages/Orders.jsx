import "../styles/Orders.css";
import logo from "../assets/logo.png";
import Navbar from "../components/Navbar";
import axiosInstance from "../api/axiosInstance";
import { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("All");

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    filterOrders(activeTab);
  }, [orders, activeTab]);

  // ✅ Fetch All Orders (Staff/Admin)
  const fetchOrders = async () => {
    try {
      const res = await axiosInstance.get("/orders/all");

      // Backend returns array directly
      setOrders(res.data.orders || []);
    } catch (err) {
      console.log("Fetch orders error:", err);
    }
  };

  // ✅ Filter Orders
  const filterOrders = (status) => {
    if (status === "All") {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(
        orders.filter((order) => order.status === status)
      );
    }
  };

  // ✅ Update Order Status
  const updateStatus = async (id, newStatus) => {
    try {
      await axiosInstance.put(`/orders/${id}/status`, {
        status: newStatus,
      });

      fetchOrders(); // refresh after update
    } catch (err) {
      console.log("Status update error:", err);
    }
  };

  return (
    <>
      <Navbar />

      <div className="orders-wrapper">
        <div className="orders-container">

          {/* Header */}
          <div className="orders-header">
            <img src={logo} alt="SmartBites Logo" className="orders-logo" />
            <h2>Orders</h2>
          </div>

          {/* Tabs */}
          <div className="orders-tabs">
            {["All", "Pending", "Preparing", "Completed"].map((tab) => (
              <button
                key={tab}
                className={activeTab === tab ? "active" : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Orders Table */}
          <div className="orders-table">
            <div className="table-header">
              <span>Order ID</span>
              <span>Items</span>
              <span>Total</span>
              <span>Status</span>
              <span>Action</span>
            </div>

            {filteredOrders.map((order) => (
              <div key={order._id} className="table-row">
                <span>#{order._id.slice(-4)}</span>

                <span>
                  {order.items?.map((item) =>
                    item.menuItem?.name
                  ).join(", ")}
                </span>

                <span>₹{order.totalAmount}</span>

                <span className={`status ${order.status?.toLowerCase()}`}>
                  {order.status}
                </span>

                <span>
                  {order.status === "Pending" && (
                    <>
                      <button
                        className="btn accept"
                        onClick={() =>
                          updateStatus(order._id, "Preparing")
                        }
                      >
                        Accept
                      </button>

                      <button
                        className="btn reject"
                        onClick={() =>
                          updateStatus(order._id, "Cancelled")
                        }
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {order.status === "Preparing" && (
                    <button
                      className="btn complete"
                      onClick={() =>
                        updateStatus(order._id, "Completed")
                      }
                    >
                      Complete
                    </button>
                  )}

                  {order.status === "Completed" && <span>-</span>}
                </span>
              </div>
            ))}

            {filteredOrders.length === 0 && (
              <p style={{ padding: "20px" }}>No orders found.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
