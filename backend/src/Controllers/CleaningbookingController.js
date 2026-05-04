// CleaningbookingController.js
import { CleaningBooking } from "../models/CleaningBookingSchema.js";

// Helper function to calculate total amount
const calculateTotalAmount = (durationId, providerPricePerHour) => {
  const durationPrices = {
    d1: 60, // Maintenance Tier (2-4h) - using average 3h * $20
    d2: 100, // Standard Sync (4-6h) - using average 5h * $20
    d3: 180, // Enterprise Tier (8h+) - 8h * $22.5
  };

  const basePrice = durationPrices[durationId] || 0;
  // You can add provider pricing logic here if needed
  return basePrice;
};

// Helper function to get duration label
const getDurationLabel = (durationId) => {
  const labels = {
    d1: "Maintenance Tier (2-4h)",
    d2: "Standard Sync (4-6h)",
    d3: "Enterprise Tier (8h+)",
  };
  return labels[durationId] || "";
};

// Create new booking
const createBooking = async (req, res) => {
  try {
    const {
      service,
      duration,
      provider,
      colony,
      houseNumber,
      nearbyIdentifier,
      date,
      time,
      phone,
      paymentMethod,
      specialInstructions,
    } = req.body;
    console.log("Received booking data:", req.body);

    // Calculate total amount (you can enhance this logic)
    const totalAmount = calculateTotalAmount(duration, 0);
    const durationLabel = getDurationLabel(duration);

    // Generate unique booking reference
    const bookingRef = `B-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    const booking = await CleaningBooking.create({
      service,
      duration,
      provider,
      colony,
      houseNumber,
      nearbyIdentifier,
      date,
      time,
      phone,
      paymentMethod,
      specialInstructions,
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: {
        bookingRef: booking.bookingRef,
        status: booking.status,
        totalAmount: booking.totalAmount,
      },
    });
  } catch (error) {
    console.error("Create Booking Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create booking",
      error: error.message,
    });
  }
};

// Rest of your controllers remain the same...
const getMyBookings = async (req, res) => {
  try {
    const userId = req.user?.id;
    const bookings = await CleaningBooking.find({ user: userId }).sort({
      createdAt: -1,
    });
    res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
};

const getBookingByRef = async (req, res) => {
  try {
    const { ref } = req.params;
    const booking = await CleaningBooking.findOne({ bookingRef: ref });
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }
    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch booking",
      error: error.message,
    });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await CleaningBooking.findByIdAndUpdate(
      id,
      {
        status: "cancelled",
        updatedAt: new Date(),
      },
      { new: true },
    );
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to cancel booking",
      error: error.message,
    });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    let query = {};
    if (status) query.status = status;
    const bookings = await CleaningBooking.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    const total = await CleaningBooking.countDocuments(query);
    res.status(200).json({
      success: true,
      data: bookings,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      totalItems: total,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const booking = await CleaningBooking.findByIdAndUpdate(
      id,
      { status, updatedAt: new Date() },
      { new: true },
    );
    res.status(200).json({
      success: true,
      message: "Booking status updated",
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update status",
      error: error.message,
    });
  }
};

const getDurations = async (req, res) => {
  try {
    const durations = [
      {
        id: "d1",
        label: "Maintenance Tier (2-4h)",
        price: 60,
        desc: "Standard residential upkeep.",
      },
      {
        id: "d2",
        label: "Standard Sync (4-6h)",
        price: 100,
        desc: "Full apartment sanitization.",
      },
      {
        id: "d3",
        label: "Enterprise Tier (8h+)",
        price: 180,
        desc: "Deep structural remediation.",
      },
    ];
    res.status(200).json({
      success: true,
      data: durations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch durations",
      error: error.message,
    });
  }
};

const getProviders = async (req, res) => {
  try {
    const providers = [
      {
        id: "1",
        name: "Sarah Johnson",
        rating: 4.9,
        price: 35,
        img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100",
      },
      {
        id: "2",
        name: "Michael Chen",
        rating: 4.8,
        price: 30,
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      },
    ];
    res.status(200).json({
      success: true,
      data: providers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch providers",
      error: error.message,
    });
  }
};

export {
  createBooking,
  getMyBookings,
  getBookingByRef,
  cancelBooking,
  getAllBookings,
  updateBookingStatus,
  getDurations,
  getProviders,
};
