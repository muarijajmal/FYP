import {
  ClientCart,
  ClientProfile,
  ClientSavedItems,
  Notification,
  Orders,
  SupportTicket,
} from "../models/ClientSchema.js";

// ============ PROFILE CONTROLLERS ============
const getProfile = async (req, res) => {
  try {
    console.log("get profile fro user:", req.user.id);

    const profile = await ClientProfile.findOne({ user: req.user.email });

    console.log("Profile found:", profile ? "YES" : "NO");

    if (!profile) {
      return res
        .status(404)
        .json({ success: false, message: "Profile not found" });
    }
    res.status(200).json({ data: profile });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

const createProfile = async (req, res) => {
  try {
    console.log("Request body:", req.user);
    console.log("req.body:", req.body);
    console.log("req.file:", req.file);
    console.log("req.user:", req.user);
    const existingProfile = await ClientProfile.findOne({
      user: req.user.email,
    });
    if (existingProfile) {
      return res.status(400).json({
        success: false,
        message: "Profile already exists. Use update instead.",
      });
    }

    const profileData = {
      fullName: req.body.fullName,
      address: req.body.address,
      phone: req.body.phone,
      email: req.body.email,
      bio: req.body.bio,
    };
    if (req.file) {
      profileData.profileImage = `/uploads/${req.file.filename}`;
      console.log("Saving image path:", profileData.profileImage);
    }

    const profile = await ClientProfile.create(profileData);

    res.status(201).json({
      success: true,
      message: "Profile created successfully",
      data: profile,
    });
  } catch (error) {
    console.error("Create profile error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    console.log("=== UPDATE PROFILE ===");
    console.log("req.body:", req.body);
    console.log("req.file:", req.file);
    const updateData = {
      fullName: req.body.fullName,
      phone: req.body.phone,
      address: req.body.address,
      bio: req.body.bio,
    };
    if (req.file) {
      updateData.profileImage = `/uploads/${req.file.filename}`;
    }

    const profile = await ClientProfile.findOneAndUpdate(
      { user: req.user.email },
      updateData,
      { new: true, runValidators: true },
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found. Create profile first.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: profile,
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// ============ CART CONTROLLERS ============
const getCart = async (req, res) => {
  try {
    let cart = await ClientCart.findOne();
    if (!cart) {
      cart = new ClientCart({ items: [] });
      await cart.save();
    }
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCart = async (req, res) => {
  try {
    const { items } = req.body;
    let cart = await ClientCart.findOne();

    if (!cart) {
      cart = await ClientCart.create({ items });
    } else {
      cart.items = items;
    }

    res.status(200).json(cart);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const addToCart = async (req, res) => {
  try {
    const newItem = req.body;
    let cart = await ClientCart.findOne();

    if (!cart) {
      cart = await ClientCart.create({ items: [newItem] });
    } else {
      const existingItem = cart.items.find((item) => item.id === newItem.id);
      if (existingItem) {
        existingItem.quantity += newItem.quantity || 1;
      } else {
        cart.items.push(newItem);
      }
    }

    res.status(200).json(cart);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { itemId } = req.params;
    let cart = await ClientCart.findOne();

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter((item) => item.id !== itemId);
    await cart.save();
    res.status(200).json(cart);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};



// ============ ORDERS CONTROLLERS ============

const getOrders = async (req, res) => {
  try {
    // ✅ Fix: req.user.id se clientId lo
    const clientId = req.user?.id;

    if (!clientId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    const orders = await Orders.find({ clientId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    console.error("Get orders error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createOrder = async (req, res) => {
  try {
    console.log("Creating order with data:", req.body);

    // ✅ Fix: clientId auto-add karo
    const clientId = req.user?.id;

    if (!clientId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    // ✅ Fix: Items array sahi se map karo
    const items =
      req.body.items?.map((item) => ({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity),
        image: item.image || "",
      })) || [];

    // ✅ Fix: Date auto-add karo
    const orderData = {
      orderId: req.body.orderId || `ORD-${Date.now()}`,
      clientId: clientId,
      fullName: req.body.fullName,
      phone: req.body.phone,
      email: req.body.email || "",
      address: req.body.address,
      city: req.body.city,
      postalCode: req.body.postalCode,
      deliveryWindow: req.body.deliveryWindow || "anytime",
      isGift: req.body.isGift || false,
      giftMessage: req.body.giftMessage || "",
      paymentMethod: req.body.paymentMethod || "cod",
      subtotal: Number(req.body.subtotal),
      deliveryCharges: Number(req.body.deliveryCharges) || 0,
      total: Number(req.body.total),
      items: items,
      status: "Processing",
      date: new Date().toLocaleDateString(),
    };

    console.log("Processed order data:", orderData);

    const order = await Orders.create(orderData);

    console.log("Order created:", order);

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: order,
    });
  } catch (error) {
    console.error("Create order error:", error);
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const clientId = req.user?.id;

    const order = await Orders.findOneAndUpdate(
      { _id: id, clientId: clientId },
      { status },
      { new: true },
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    console.error("Update order error:", error);
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ============ BOOKINGS CONTROLLERS ============
const getBookings = async (req, res) => {
  try {
    const clientId = req.user.email;

    const bookings = await Booking.find({
      email: clientEmail,
    });
    res.status(200).json({ data: bookings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createBooking = async (req, res) => {
  try {
    const bookingData = {
      date: req.body.date,
      time: req.body.time,
      location: req.body.location,
      email: req.body.email,
      service: req.body.service,
      provider: req.body.provider,
    };

    const booking = await Booking.create(bookingData);

    res.status(201).json({ data: booking });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findByIdAndUpdate(
      { _id: id },
      { clientId: req.user.id },
      { status: "Cancelled" },
      { new: true },
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({ data: booking });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({ data: booking });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ============ SAVED ITEMS CONTROLLERS ============
const getSavedItems = async (req, res) => {
  try {
    let savedItems = await ClientSavedItems.findOne();
    if (!savedItems) {
      savedItems = new ClientSavedItems({
        clientId: req.user?.id || "default",
        items: [],
      });
      await savedItems.save();
    }
    res.status(200).json(savedItems.items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addSavedItem = async (req, res) => {
  try {
    const newItem = req.body;
    let savedItems = await clientSavedItems.findOne();

    if (!savedItems) {
      savedItems = await ClientSavedItems.create({
        clientId: req.user?.id || "default",
        items: [newItem],
      });
    } else {
      // Check if item already exists
      const exists = savedItems.items.some((item) => item.id === newItem.id);
      if (exists) {
        return res.status(400).json({ message: "Item already saved" });
      }
      savedItems.items.push(newItem);
    }

    res.status(201).json({
      success: true,
      items: savedItems.items,
      message: "Item saved successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const removeSavedItem = async (req, res) => {
  try {
    const { id } = req.params;
    let savedItems = await ClientSavedItems.findOne();

    if (!savedItems) {
      return res.status(404).json({ message: "No saved items found" });
    }

    savedItems.items = savedItems.items.filter((item) => item.id != id);
    await savedItems.save();

    res.status(200).json({
      success: true,
      items: savedItems.items,
      message: "Item removed from saved",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ============ NOTIFICATIONS CONTROLLERS ============
const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find();
    res.status(200).json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createNotification = async (req, res) => {
  try {
    const notification = await Notification.create(req.body);

    res.status(201).json(notification);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const markNotificationAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const notification = await Notification.findByIdAndDelete(id);

    if (!notification) {
      return res.status(404).json({ message: "Notification not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Notification marked as read" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const clearAllNotifications = async (req, res) => {
  try {
    await Notification.deleteMany({});
    res
      .status(200)
      .json({ success: true, message: "All notifications cleared" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============ SUPPORT TICKETS CONTROLLERS ============
const getSupportTickets = async (req, res) => {
  try {
    const tickets = await SupportTicket.find();
    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createSupportTicket = async (req, res) => {
  try {
    const ticket = await SupportTicket.create(req.body);

    res.status(201).json(ticket);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateSupportTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const ticket = await SupportTicket.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    res.status(200).json(ticket);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export {
  //profile
  getProfile,
  updateProfile,
  createProfile,

  //cart
  getCart,
  updateCart,
  addToCart,
  removeFromCart,

  //orders
  getOrders,
  createOrder,
  updateOrderStatus,

  //booking
  getBookings,
  createBooking,
  cancelBooking,
  updateBooking,

  //saves items
  getSavedItems,
  addSavedItem,
  removeSavedItem,

  //notifucation
  getNotifications,
  createNotification,
  markNotificationAsRead,
  clearAllNotifications,

  //support
  getSupportTickets,
  createSupportTicket,
  updateSupportTicket,
};
