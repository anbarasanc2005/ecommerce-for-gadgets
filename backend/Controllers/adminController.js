const User = require("../Models/user");
const Order = require("../Models/Order");
const Product = require("../Models/Product");
const Notification = require("../Models/Notification");

// @desc    Get dashboard statistics
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ status: "active" });
    const blockedUsers = await User.countDocuments({ status: "suspended" });

    const totalProducts = await Product.countDocuments();
    const outOfStock = await Product.countDocuments({ stock: 0 });
    const lowStock = await Product.countDocuments({ stock: { $lt: 5, $gt: 0 } });

    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ status: "Pending" });
    const completedOrders = await Order.countDocuments({ status: "Delivered" });
    const cancelledOrders = await Order.countDocuments({ status: "Cancelled" });

    const orders = await Order.find({});
    const totalRevenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);

    // Today's revenue
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todaysOrders = await Order.find({ createdAt: { $gte: today } });
    const todayRevenue = todaysOrders.reduce((acc, order) => acc + order.totalPrice, 0);

    // Monthly revenue aggregation
    const monthlyRevenue = await Order.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          revenue: { $sum: "$totalPrice" }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Top Selling Products aggregation
    const topProducts = await Order.aggregate([
      { $unwind: "$orderItems" },
      {
        $group: {
          _id: "$orderItems.product",
          totalSold: { $sum: "$orderItems.quantity" }
        }
      },
      { $sort: { totalSold: -1 } },
      { $limit: 5 }
    ]);

    // Populate top products
    const populatedTopProducts = await Product.populate(topProducts, { path: "_id", select: "name image price" });

    // Latest Customers
    const latestCustomers = await User.find({}).sort({ createdAt: -1 }).limit(5).select("-password");

    // Recent Orders
    const recentOrders = await Order.find({}).sort({ createdAt: -1 }).limit(5).populate("user", "firstName lastName");

    // Notifications
    const notifications = await Notification.find({}).sort({ createdAt: -1 }).limit(10).populate("user", "firstName lastName profileImage");

    res.json({
      users: { total: totalUsers, active: activeUsers, blocked: blockedUsers, latest: latestCustomers },
      products: { total: totalProducts, outOfStock, lowStock, top: populatedTopProducts },
      orders: { total: totalOrders, pending: pendingOrders, completed: completedOrders, cancelled: cancelledOrders, recent: recentOrders },
      revenue: { total: totalRevenue, today: todayRevenue, monthly: monthlyRevenue },
      notifications
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDashboardStats };
