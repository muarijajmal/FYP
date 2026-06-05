// ============ PROFILE CONTROLLERS ============

import {
  Product,
  ProductReview,
  SellerOrder,
  SellerPayment,
  SellerProfile,
  SellerStats,
  SellerSupport,
  SellerTransaction,
} from "../models/SellerSchema.js";

// Get seller profile
const getProfile = async (req, res) => {
  try {
    console.log("get profile fro user:", req.user.id);

    let profile = await SellerProfile.findOne({ user: req.user.email });
    if (!profile) {
      return res.status(404).json({ message: "Seller profile not found" });
    }
    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create seller profile
const createProfile = async (req, res) => {
  try {
    console.log("Request body:", req.user);
    console.log("req.body:", req.body);

    console.log("req.user:", req.user);
    const existingSeller = await SellerProfile.findOne({
      email: req.body.email,
    });
    if (existingSeller) {
      return res
        .status(400)
        .json({ message: "Seller with this email already exists" });
    }

    const newSeller = await SellerProfile.create(req.body);

    // Create initial payment record
    await SellerPayment.create({
      sellerId: newSeller._id,
      totalRevenue: 0,
      thisMonthRevenue: 0,
      pendingAmount: 0,
      availableAmount: 0,
      totalCommission: 0,
      totalOrders: 0,
    });

    // Create initial stats
    await SellerStats.create({
      sellerId: newSeller._id,
      totalProducts: 0,
      activeProducts: 0,
      totalOrders: 0,
      totalSales: 0,
      totalRevenue: 0,
      averageRating: 0,
      totalReviews: 0,
    });

    res.status(201).json({
      success: true,
      data: newSeller,
      message: "Seller profile created successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update seller profile
const updateProfile = async (req, res) => {
  try {
    console.log("=== UPDATE PROFILE ===");
    console.log("req.body:", req.body);
    console.log("req.file:", req.file);
    let profile = await SellerProfile.findOne();

    if (!profile) {
      return res.status(404).json({ message: "Seller profile not found" });
    }

    // Update text fields
    Object.keys(req.body).forEach((key) => {
      if (key !== "storeLogo") {
        profile[key] = req.body[key];
      }
    });

    // Handle logo upload if file exists
    if (req.file) {
      profile.storeLogo = `/uploads/seller/${req.file.filename}`;
    }

    await profile.save();

    res.status(200).json({
      success: true,
      data: profile,
      message: "Profile updated successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get seller stats
const getSellerStats = async (req, res) => {
  try {
    let stats = await SellerStats.findOne();
    if (!stats) {
      const profile = await SellerProfile.findOne();
      if (profile) {
        stats = await SellerStats.create({
          sellerId: profile._id,
          totalProducts: 0,
          activeProducts: 0,
          totalOrders: 0,
          totalSales: 0,
          totalRevenue: 0,
          averageRating: 0,
          totalReviews: 0,
        });
      } else {
        return res.status(404).json({ message: "Seller stats not found" });
      }
    }
    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============ PRODUCT CONTROLLERS ============

// Get all products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single product
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create product with commission calculation
const createProduct = async (req, res) => {
  try {
    const profile = await SellerProfile.findOne();
    if (!profile) {
      return res.status(404).json({ message: "Seller profile not found" });
    }

    const productData = {
      ...req.body,
      sellerId: profile._id,
      commission: (req.body.price * profile.commissionRate) / 100,
    };

    const product = await Product.create(productData);

    // Update seller stats
    await updateSellerStats(profile._id);

    res.status(201).json({
      success: true,
      data: product,
      message: "Product created successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update product
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const profile = await SellerProfile.findOne();

    const product = await Product.findByIdAndUpdate(
      id,
      {
        ...req.body,
        commission: req.body.price
          ? (req.body.price * (profile?.commissionRate || 10)) / 100
          : undefined,
      },
      { new: true, runValidators: true },
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Update seller stats
    await updateSellerStats(product.sellerId);

    res.status(200).json({
      success: true,
      data: product,
      message: "Product updated successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete product
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Update seller stats
    await updateSellerStats(product.sellerId);

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Helper function to update seller stats
const updateSellerStats = async (sellerId) => {
  const products = await Product.find({ sellerId });
  const activeProducts = products.filter((p) => p.status === "Active").length;
  const totalProducts = products.length;

  await SellerStats.findOneAndUpdate(
    { sellerId },
    {
      totalProducts,
      activeProducts,
    },
    { upsert: true },
  );
};

// ============ ORDER CONTROLLERS ============

// Get all orders
const getOrders = async (req, res) => {
  try {
    const orders = await SellerOrder.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create order (when customer buys product)
const createOrder = async (req, res) => {
  try {
    const { productId, quantity, customer, customerEmail, customerAddress } =
      req.body;

    // Get product details
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    const amount = product.price * quantity;
    const commission = (amount * 10) / 100; // 10% platform commission
    const sellerEarnings = amount - commission;

    // Generate order ID
    const orderId = `ORD-${Date.now()}`;
    const currentDate = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    // Create order
    const order = await SellerOrder.create({
      orderId,
      sellerId: product.sellerId,
      customer,
      customerEmail,
      customerAddress,
      productId,
      productName: product.name,
      quantity,
      amount,
      commission,
      sellerEarnings,
      status: "Pending",
      date: currentDate,
      paymentStatus: "Completed",
    });

    // Update product stock and sales
    product.stock -= quantity;
    product.sales += quantity;
    if (product.stock === 0) {
      product.status = "Out of Stock";
    }
    await product.save();

    // Update seller payment
    const payment = await SellerPayment.findOne({ sellerId: product.sellerId });
    if (payment) {
      payment.totalRevenue += sellerEarnings;
      payment.thisMonthRevenue += sellerEarnings;
      payment.availableAmount += sellerEarnings;
      payment.totalCommission += commission;
      payment.totalOrders += 1;
      await payment.save();
    }

    // Create transaction record
    await SellerTransaction.create({
      sellerId: product.sellerId,
      orderId: orderId,
      description: `Sale: ${product.name} x${quantity}`,
      amount: sellerEarnings,
      commission,
      type: "Sale",
      status: "Completed",
      date: currentDate,
    });

    // Update seller stats
    await updateOrderStats(product.sellerId, sellerEarnings);

    res.status(201).json({
      success: true,
      data: order,
      message: "Order created successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update order status
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await SellerOrder.findByIdAndUpdate(
      id,
      { status },
      { new: true },
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({
      success: true,
      data: order,
      message: "Order status updated successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Helper function to update order stats
const updateOrderStats = async (sellerId, revenue) => {
  const stats = await SellerStats.findOne({ sellerId });
  if (stats) {
    stats.totalOrders += 1;
    stats.totalRevenue += revenue;
    await stats.save();
  }
};

// ============ PAYMENT CONTROLLERS ============

// Get payment/revenue
const getPayment = async (req, res) => {
  try {
    let payment = await SellerPayment.findOne();
    if (!payment) {
      const profile = await SellerProfile.findOne();
      if (profile) {
        payment = await SellerPayment.create({
          sellerId: profile._id,
          totalRevenue: 12450,
          thisMonthRevenue: 3200,
          pendingAmount: 850,
          availableAmount: 11600,
          totalCommission: 1245,
          totalOrders: 248,
        });
      } else {
        return res.status(404).json({ message: "Payment record not found" });
      }
    }
    res.status(200).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get transactions
const getTransactions = async (req, res) => {
  try {
    let transactions = await SellerTransaction.find().sort({ createdAt: -1 });
    if (transactions.length === 0) {
      // Create sample transactions
      const profile = await SellerProfile.findOne();
      if (profile) {
        transactions = await SellerTransaction.create([
          {
            sellerId: profile._id,
            orderId: "#1234",
            description: "Order #1234 - Ceramic Vase",
            amount: 45,
            commission: 4.5,
            type: "Sale",
            status: "Completed",
            date: "March 1, 2026",
          },
          {
            sellerId: profile._id,
            orderId: "#1233",
            description: "Order #1233 - Pottery Set",
            amount: 89,
            commission: 8.9,
            type: "Sale",
            status: "Completed",
            date: "Feb 28, 2026",
          },
          {
            sellerId: profile._id,
            orderId: "#1232",
            description: "Order #1232 - Wall Art",
            amount: 125,
            commission: 12.5,
            type: "Sale",
            status: "Completed",
            date: "Feb 27, 2026",
          },
          {
            sellerId: profile._id,
            orderId: "#1231",
            description: "Order #1231 - Home Decor",
            amount: 210,
            commission: 21,
            type: "Sale",
            status: "Pending",
            date: "Feb 25, 2026",
          },
        ]);
      }
    }
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Request withdrawal
const requestWithdrawal = async (req, res) => {
  try {
    const { amount } = req.body;
    const payment = await SellerPayment.findOne();

    if (!payment) {
      return res.status(404).json({ message: "Payment record not found" });
    }

    if (amount > payment.availableAmount) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    payment.availableAmount -= amount;
    payment.pendingAmount += amount;
    await payment.save();

    // Create withdrawal transaction
    const currentDate = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    await SellerTransaction.create({
      sellerId: payment.sellerId,
      orderId: `WDL-${Date.now()}`,
      description: "Withdrawal Request",
      amount: -amount,
      commission: 0,
      type: "Withdrawal",
      status: "Pending",
      date: currentDate,
    });

    res.status(200).json({
      success: true,
      message: `Withdrawal request of $${amount} submitted successfully`,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ============ REVIEW CONTROLLERS ============

// Get all reviews
const getReviews = async (req, res) => {
  try {
    const reviews = await ProductReview.find().sort({ createdAt: -1 });
    if (reviews.length === 0) {
      const profile = await SellerProfile.findOne();
      if (profile) {
        // Sample reviews
        await ProductReview.create([
          {
            productId: "sample",
            sellerId: profile._id,
            customer: "Emily Johnson",
            rating: 5,
            comment: "Beautiful ceramic vase!",
            date: "March 1, 2026",
          },
          {
            productId: "sample",
            sellerId: profile._id,
            customer: "Mike Brown",
            rating: 5,
            comment: "Love this pottery set",
            date: "Feb 28, 2026",
          },
          {
            productId: "sample",
            sellerId: profile._id,
            customer: "Sarah Wilson",
            rating: 4,
            comment: "Great product",
            date: "Feb 25, 2026",
          },
        ]);
      }
    }
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create review
const createReview = async (req, res) => {
  try {
    const review = await ProductReview.create(req.body);
    res.status(201).json({
      success: true,
      data: review,
      message: "Review added successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ============ SUPPORT TICKET CONTROLLERS ============

// Get support tickets
const getSupportTickets = async (req, res) => {
  try {
    const tickets = await SellerSupport.find().sort({ createdAt: -1 });
    if (tickets.length === 0) {
      const profile = await SellerProfile.findOne();
      if (profile) {
        await SellerSupport.create([
          {
            sellerId: profile._id,
            ticketId: "#TKT-1234",
            category: "payment",
            subject: "Payment delay issue",
            message: "My payment is delayed",
            status: "In Progress",
            date: "Mar 1, 2026",
          },
          {
            sellerId: profile._id,
            ticketId: "#TKT-1235",
            category: "general",
            subject: "Product listing question",
            message: "How to list products?",
            status: "Resolved",
            date: "Feb 28, 2026",
          },
        ]);
      }
    }
    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create support ticket
const createSupportTicket = async (req, res) => {
  try {
    const ticketId = `TKT-${Date.now()}`;
    const currentDate = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const ticket = await SellerSupport.create({
      ...req.body,
      ticketId,
      date: currentDate,
      status: "Pending",
    });

    res.status(201).json({
      success: true,
      data: ticket,
      message: "Support ticket submitted successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ============ DASHBOARD CONTROLLERS ============

// Get dashboard data
const getDashboardData = async (req, res) => {
  try {
    const profile = await SellerProfile.findOne();
    if (!profile) {
      return res.status(404).json({ message: "Seller profile not found" });
    }

    const products = await Product.find({ sellerId: profile._id });
    const orders = await SellerOrder.find({ sellerId: profile._id });
    const payment = await SellerPayment.findOne({ sellerId: profile._id });
    const stats = await SellerStats.findOne({ sellerId: profile._id });

    // Calculate dashboard stats
    const totalSales = orders.reduce((sum, order) => sum + order.amount, 0);
    const totalRevenue = orders.reduce(
      (sum, order) => sum + order.sellerEarnings,
      0,
    );
    const activeProducts = products.filter((p) => p.status === "Active").length;

    const dashboardData = {
      profile,
      stats: {
        totalSales: `$${totalSales.toLocaleString()}`,
        totalOrders: orders.length,
        totalRevenue: `$${totalRevenue.toLocaleString()}`,
        activeProducts,
        totalProducts: products.length,
        availableBalance: payment?.availableAmount || 0,
        totalCommission: payment?.totalCommission || 0,
      },
      recentProducts: products.slice(0, 5),
      recentOrders: orders.slice(0, 5),
    };

    res.status(200).json(dashboardData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  // Profile
  getProfile,
  createProfile,
  updateProfile,
  getSellerStats,
  // Products
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  // Orders
  getOrders,
  createOrder,
  updateOrderStatus,
  // Payment
  getPayment,
  getTransactions,
  requestWithdrawal,
  // Reviews
  getReviews,
  createReview,
  // Support
  getSupportTickets,
  createSupportTicket,
  // Dashboard
  getDashboardData,
};
