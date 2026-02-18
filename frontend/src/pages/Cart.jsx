import { useEffect, useState } from "react";
import "../styles/Cart.css";
import Navbar from "../components/Navbar";
import { getCart } from "../api/cartApi";
import axiosInstance from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await getCart();
      setCart(res.data.cart);
    } catch (err) {
      console.log("Fetch cart error:", err);
    }
  };

  const handlePlaceOrder = async () => {
    try {
      if (!cart || cart.items.length === 0) {
        alert("Cart is empty");
        return;
      }

      // ✅ Send items and total to backend
      await axiosInstance.post("/orders", {
        items: cart.items,
        totalAmount: cart.totalAmount,
      });

      alert("Order placed successfully!");

      navigate("/my-orders");
    } catch (err) {
      console.log("Place order error:", err.response?.data || err.message);
      alert("Failed to place order");
    }
  };

  return (
  <>
    <Navbar />

    <div className="cart-page">
      <div className="cart-card">
        <h2 className="cart-title">Your Cart</h2>

        {!cart?.items?.length && <p className="empty-text">Your cart is empty</p>}

        {cart?.items?.map((item) => (
          <div key={item._id} className="cart-item">
            <div className="cart-item-left">
              <h4>{item.menuItem?.name}</h4>
              <p>Qty: {item.quantity}</p>
            </div>

            <div className="cart-item-right">
              ₹ {item.menuItem?.price * item.quantity}
            </div>
          </div>
        ))}

        {cart?.items?.length > 0 && (
          <>
            <div className="cart-total">
              <h3>Total</h3>
              <h3>₹ {cart?.totalAmount}</h3>
            </div>

            <button className="place-order-btn" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </>
        )}
      </div>
    </div>
  </>
);
}