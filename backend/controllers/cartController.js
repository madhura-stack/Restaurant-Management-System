const Cart = require("../models/Cart");

/**
 * Utility: calculate total amount
 */
const calculateTotalAmount = (items) => {
  return items.reduce((total, item) => {
    return total + item.menuItem.price * item.quantity;
  }, 0);
};

/**
 * ADD ITEM TO CART
 */
const addToCart = async (req, res) => {
  try {
    const { menuItemId, quantity = 1 } = req.body;
    const userId = req.user.id;

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = new Cart({
        user: userId,
        items: [{ menuItem: menuItemId, quantity }],
        totalAmount: 0
      });
    } else {
      const itemIndex = cart.items.findIndex(
        (item) => item.menuItem.toString() === menuItemId
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({ menuItem: menuItemId, quantity });
      }
    }

    // 🔥 Populate prices before calculation
    await cart.populate("items.menuItem");

    cart.totalAmount = calculateTotalAmount(cart.items);
    await cart.save();

    res.status(200).json({
      success: true,
      message: "Item added to cart",
      cart
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * GET USER CART
 */
const getCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.findOne({ user: userId })
      .populate("items.menuItem");

    if (!cart) {
      return res.status(200).json({
        success: true,
        cart: {
          items: [],
          totalAmount: 0
        }
      });
    }

    // 🔥 Always recalculate
    cart.totalAmount = calculateTotalAmount(cart.items);
    await cart.save();

    res.status(200).json({
      success: true,
      cart
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * REMOVE ITEM FROM CART
 */
const removeFromCart = async (req, res) => {
  try {
    const { menuItemId } = req.params;
    const userId = req.user.id;

    const cart = await Cart.findOne({ user: userId })
      .populate("items.menuItem");

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found"
      });
    }

    cart.items = cart.items.filter(
      (item) => item.menuItem._id.toString() !== menuItemId
    );

    cart.totalAmount = calculateTotalAmount(cart.items);
    await cart.save();

    res.status(200).json({
      success: true,
      message: "Item removed from cart",
      cart
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  addToCart,
  getCart,
  removeFromCart
};
