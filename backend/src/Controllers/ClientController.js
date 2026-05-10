import {
  Chat,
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
    const profile = await ClientProfile.findOne();
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const profile = await ClientProfile.findOneAndUpdate({}, req.body, {
      new: true,
      runValidators: true,
    });
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.status(200).json(profile);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const createProfile = async (req, res) => {
  try {
    const newProfile = await ClientProfile.create(req.body);
    res.status(201).json(newProfile);
  } catch (error) {
    res.status(400).json({ message: error.message });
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
    const orders = await Orders.find();
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createOrder = async (req, res) => {
  try {
    const order = await Orders.create(req.body);
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Orders.findByIdAndUpdate(id, { status }, { new: true });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ============ BOOKINGS CONTROLLERS ============
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body);

    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findByIdAndUpdate(
      id,
      { status: "Cancelled" },
      { new: true },
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(booking);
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

    res.status(200).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getChatMessages = async (req, res) => {
  try {
    let chat = await Chat.findOne();

    if (!chat) {
      chat = new Chat({ messages: [] });
      await chat.save();
    }

    res.status(200).json(chat.messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const sendMessage = async (req, res) => {
  try {
    const { text, sender, time } = req.body;

    let chat = await Chat.findOne();

    if (!chat) {
      chat = await Chat.create({ messages: [] });
    }

    const newMessage = {
      text,
      sender,
      time,
      timestamp: new Date(),
    };

    chat.messages.push(newMessage);

    res.status(201).json(newMessage);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const clearChat = async (req, res) => {
  try {
    let chat = await Chat.findOne();

    if (!chat) {
      chat = await Chat.create({ messages: [] });
    }

    chat.messages = [];

    res.status(200).json({ message: "Chat cleared successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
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

  //chat
  getChatMessages,
  sendMessage,
  clearChat,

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
