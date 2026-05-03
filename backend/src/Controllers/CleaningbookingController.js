import { CleaningBooking } from "../models/CleaningBookingSchema.js";

// Create new booking
const createBooking = async (req, res) => {
  try {
    const {
      service,
      duration,
      provider,
      date,
      time,
      address,
      city,
      phone,
      paymentMethod,
      specialInstructions,
    } = req.body;

    console.log(req.body);

    const booking = await CleaningBooking.create({
      service,
      duration,

      provider,
         
      providerPrice,
      date,
      time,
      address,
      city,
      phone,
      paymentMethod,
      specialInstructions,
      totalAmount,
      user: req.user?.id || null,
      status: "pending",
      paymentStatus: paymentMethod === "cash_protocol" ? "pending" : "pending",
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

// Get user's all bookings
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

// Get single booking by reference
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

// Cancel booking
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

// Admin: Get all bookings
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

// Admin: Update booking status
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

// Get durations list
const getDurations = async (req, res) => {
  try {
    const durations = await CleaningBooking.find({});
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

// Get providers list
const getProviders = async (req, res) => {
  try {
    const providers = await CleaningBooking.find({ isAvailable: true });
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
