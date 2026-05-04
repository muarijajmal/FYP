// Controllers/MaidBookingController.js
import { MaidBooking } from "../models/MaidBookingSchema.js";

// Helper function to get maid details (you can fetch from DB)
const getMaidDetails = async (maidId) => {
  const maids = {
    m1: { name: "Fatima Bi", rating: 4.8, experience: "8y" },
    m2: { name: "Zainab Khan", rating: 4.9, experience: "5y" },
    m3: { name: "Razia Sultana", rating: 4.7, experience: "12y" },
  };
  return maids[maidId] || { name: "", rating: 0, experience: "" };
};

// Helper function to get package details
const getPackageDetails = (tenureId) => {
  const packages = {
    daily: { label: "Standard Daily (4h)", price: 1500, desc: "Single day operational slot." },
    weekly: { label: "Weekly Protocol (6 Days)", price: 8500, desc: "Sustained weekly maintenance." },
    monthly: { label: "Elite Monthly (Elite)", price: 32000, desc: "Institutional 30-day engagement." }
  };
  return packages[tenureId] || { label: "", price: 0, desc: "" };
};

// Helper function to get service label
const getServiceLabel = (serviceType) => {
  const labels = {
    general: "Full Maintenance",
    cooking: "Culinary Professional",
    nanny: "Baby Monitoring",
    expert: "Deep-Sanitization",
    elder: "Elderly Care"
  };
  return labels[serviceType] || serviceType;
};

// Create new maid booking
const createMaidBooking = async (req, res) => {
  try {
    const {
      serviceType,
      tenure,
      maidId,
      colony,
      houseNumber,
      nearbyIdentifier,
      startDate,
      preferredTime,
      phone,
      paymentMethod,
      specialInstructions,
    } = req.body;

    console.log("Received maid booking data:", req.body);

    // Validate required fields
    const requiredFields = [
      "serviceType", "tenure", "maidId", "colony", "houseNumber",
      "nearbyIdentifier", "startDate", "preferredTime", "phone", "paymentMethod"
    ];
    
    const missingFields = requiredFields.filter(field => !req.body[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
        missingFields: missingFields
      });
    }

    // Get maid details
    const maidDetails = await getMaidDetails(maidId);
    const packageDetails = getPackageDetails(tenure);
    const serviceLabel = getServiceLabel(serviceType);

    const bookingData = {
      serviceType,
      serviceTypeLabel: serviceLabel,
      tenure,
      tenureLabel: packageDetails.label,
      tenurePrice: packageDetails.price,
      maidId,
      maidName: maidDetails.name,
      maidRating: maidDetails.rating,
      maidExperience: maidDetails.experience,
      colony,
      houseNumber,
      nearbyIdentifier,
      startDate,
      preferredTime,
      phone,
      paymentMethod,
      specialInstructions: specialInstructions || "",
      totalAmount: packageDetails.price,
      user: req.user?.id || null,
      status: "pending",
      paymentStatus: paymentMethod === "cash_protocol" ? "pending" : "pending",
    };

    console.log("Saving booking data:", bookingData);

    const booking = await MaidBooking.create(bookingData);

    res.status(201).json({
      success: true,
      message: "Maid booking created successfully",
      data: {
        bookingRef: booking.bookingRef,
        status: booking.status,
        totalAmount: booking.totalAmount,
        serviceType: booking.serviceTypeLabel,
        startDate: booking.startDate,
      },
    });
  } catch (error) {
    console.error("Create Maid Booking Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create maid booking",
      error: error.message,
      details: error.errors,
    });
  }
};

// Get user's maid bookings
const getMyMaidBookings = async (req, res) => {
  try {
    const userId = req.user?.id;
    
    const bookings = await MaidBooking.find({ user: userId }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    console.error("Fetch bookings error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
};

// Get single maid booking by reference
const getMaidBookingByRef = async (req, res) => {
  try {
    const { ref } = req.params;
    
    const booking = await MaidBooking.findOne({ bookingRef: ref });
    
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
    console.error("Fetch booking error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch booking",
      error: error.message,
    });
  }
};

// Cancel maid booking
const cancelMaidBooking = async (req, res) => {
  try {
    const { id } = req.params;
    
    const booking = await MaidBooking.findByIdAndUpdate(
      id,
      {
        status: "cancelled",
      },
      { new: true }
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
    console.error("Cancel booking error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to cancel booking",
      error: error.message,
    });
  }
};

// Admin: Get all maid bookings
const getAllMaidBookings = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    
    let query = {};
    if (status) query.status = status;
    
    const bookings = await MaidBooking.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await MaidBooking.countDocuments(query);
    
    res.status(200).json({
      success: true,
      data: bookings,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      totalItems: total,
    });
  } catch (error) {
    console.error("Fetch all bookings error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
};

// Admin: Update booking status
const updateMaidBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const booking = await MaidBooking.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }
    
    res.status(200).json({
      success: true,
      message: "Booking status updated",
      data: booking,
    });
  } catch (error) {
    console.error("Update status error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update status",
      error: error.message,
    });
  }
};

// Get available maid roles/packages (for frontend dropdowns)
const getMaidRoles = async (req, res) => {
  try {
    const roles = [
      { id: "general", label: "Full Maintenance", icon: "CheckCircle" },
      { id: "cooking", label: "Culinary Professional", icon: "Coffee" },
      { id: "nanny", label: "Baby Monitoring", icon: "Baby" },
      { id: "expert", label: "Deep-Sanitization", icon: "Zap" },
      { id: "elder", label: "Elderly Care", icon: "Heart" },
    ];
    res.status(200).json({
      success: true,
      data: roles,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch roles",
      error: error.message,
    });
  }
};

const getMaidPackages = async (req, res) => {
  try {
    const packages = [
      { id: "daily", label: "Standard Daily (4h)", price: 1500, desc: "Single day operational slot." },
      { id: "weekly", label: "Weekly Protocol (6 Days)", price: 8500, desc: "Sustained weekly maintenance." },
      { id: "monthly", label: "Elite Monthly (Elite)", price: 32000, desc: "Institutional 30-day engagement." }
    ];
    res.status(200).json({
      success: true,
      data: packages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch packages",
      error: error.message,
    });
  }
};

const getAvailableMaids = async (req, res) => {
  try {
    const maids = [
      { id: "m1", name: "Fatima Bi", rating: 4.8, experience: "8y", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100" },
      { id: "m2", name: "Zainab Khan", rating: 4.9, experience: "5y", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100" },
      { id: "m3", name: "Razia Sultana", rating: 4.7, experience: "12y", img: "https://images.unsplash.com/photo-1554151228-14d9def656ec?w=100" }
    ];
    res.status(200).json({
      success: true,
      data: maids,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch maids",
      error: error.message,
    });
  }
};

export {
  createMaidBooking,
  getMyMaidBookings,
  getMaidBookingByRef,
  cancelMaidBooking,
  getAllMaidBookings,
  updateMaidBookingStatus,
  getMaidRoles,
  getMaidPackages,
  getAvailableMaids,
};