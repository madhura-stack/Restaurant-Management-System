const Order = require("../models/Order");
const Cart = require("../models/Cart");

/**
 * PLACE ORDER
 */
exports.placeOrder = async (req, res) => {
  try {
    const userId = req.user.id;

    // 1️⃣ Get user's cart
    const cart = await Cart.findOne({ user: userId }).populate("items.menuItem");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // 2️⃣ Create order from cart
    const newOrder = new Order({
      user: userId,
      items: cart.items,
      totalAmount: cart.totalAmount,
      status: "Pending",
    });

    await newOrder.save();

    // 3️⃣ Clear cart after order
    cart.items = [];
    cart.totalAmount = 0;
    await cart.save();

    res.status(201).json({
      message: "Order placed successfully",
      order: newOrder,
    });

  } catch (error) {
    console.log("Place order error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET LOGGED-IN USER ORDERS
 */
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 });
      

    res.json({
      success: true,
      orders
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * GET ALL ORDERS (ADMIN)
 */
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.menuItem")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * UPDATE ORDER STATUS
 */
exports.updateOrderStatus = async (req, res) => {
  const { status } = req.body;

  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found"
    });
  }

  order.status = status;
  await order.save();

  res.json({
    success: true,
    message: "Order status updated",
    order
  });
};
