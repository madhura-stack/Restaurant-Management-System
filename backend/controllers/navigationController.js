/**
 * GET NAVIGATION LINKS BASED ON ROLE
 */
exports.getNavigation = async (req, res) => {
  try {
    const role = req.user.role;

    let navigation = [];

    if (role === "admin") {
      navigation = [
        { name: "Home", path: "/home" },
        { name: "Menu", path: "/menu" },
        { name: "Orders", path: "/orders" },
        { name: "Users", path: "/users" },
        { name: "Settings", path: "/settings" }
      ];
    }

    if (role === "staff") {
      navigation = [
        { name: "Home", path: "/home" },
        { name: "Orders", path: "/orders" },
        { name: "Settings", path: "/settings" }
      ];
    }

    if (role === "user") {
      navigation = [
        { name: "Home", path: "/home" },
        { name: "Menu", path: "/menu" },
        { name: "Cart", path: "/cart" },
        { name: "My Orders", path: "/orders/my" },
        { name: "Settings", path: "/settings" }
      ];
    }

    res.json({
      success: true,
      navigation
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
