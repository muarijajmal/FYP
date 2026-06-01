// backend/Controllers/FumigationBookingController.js

import { FumigationBooking } from "../models/fumigationBookingSchema.js";
// ============ GET ALL BOOKINGS (for logged in client) ============

const getMyFumigationBookings = async (req, res) => {
  try {
    const clientId = req.user?.id;
    const clientEmail = req.user?.email;

    const profile = await FumigationBooking.findOne({ clientId }).select(
      "clientEmail",
    );

    console.log("Profile found:", profile ? "YES" : "NO");

    let bookings;
    if (clientEmail) {
      bookings = await FumigationBooking.find({ clientEmail }).sort({
        bookedAt: -1,
      });
    } else {
      bookings = await FumigationBooking.find({ clientEmail }).sort({
        bookedAt: -1,
      });
    }
    console.log("Bookings retrieved:", bookings);

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    console.error("❌ Error in getMyFumigationBookings:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ============ CREATE BOOKING ============
const createFumigationBooking = async (req, res) => {
  try {
    const {
      serviceType,
      propertyType,
      propertySize,
      numberOfRooms,
      address,
      preferredDate,
      preferredTime,
      specialInstructions,
      fullName,
      phoneNumber,
      email,
    } = req.body;

    console.log("📥 Fumigation Booking Received:", req.body);

    // Get client ID from token (if authenticated)
    const clientId = req.user?.id;
    // Check if already booked for same date and time
    const existingBooking = await FumigationBooking.findOne({
      clientId: clientId,
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: "You have already booked a service for this date and time",
      });
    }

    // Create new booking
    const newBooking = await FumigationBooking.create({
      clientId: clientId,
      serviceType,
      propertyType,
      propertySize,
      numberOfRooms,
      address,
      preferredDate: new Date(preferredDate),
      preferredTime,
      specialInstructions: specialInstructions || null,
      fullName,
      phoneNumber,
      email,
      bookingStatus: "Pending",
      paymentStatus: "Pending",
      bookedAt: new Date(),
    });

    res.status(201).json({
      success: true,
      message: "Booking submitted successfully",
      data: newBooking,
    });
  } catch (error) {
    console.error("❌ Error in createBooking:", error);

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Duplicate booking. You have already booked this slot",
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ============ GET SINGLE BOOKING BY ID ============
const getFumigationBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const clientId = req.user?.id;
    const clientEmail = req.user?.email;

    const booking = await FumigationBooking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // Check if booking belongs to this client

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    console.error("❌ Error in getFumigationBookingById:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ============ UPDATE BOOKING (Client can update their booking) ============
const updateFumigationBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const clientId = req.user?.id;
    const clientEmail = req.user?.email;

    const allowedUpdates = [
      "serviceType",
      "propertyType",
      "propertySize",
      "numberOfRooms",
      "address",
      "preferredDate",
      "preferredTime",
      "specialInstructions",
      "fullName",
      "phoneNumber",
    ];

    // Filter only allowed fields
    const updates = {};
    for (let key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        if (key === "preferredDate") {
          updates[key] = new Date(req.body[key]);
        } else {
          updates[key] = req.body[key];
        }
      }
    }

    // Find booking and check ownership
    const booking = await FumigationBooking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // Check if booking belongs to this client
    if (
      booking.clientId?.toString() !== clientId &&
      booking.email !== clientEmail
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this booking",
      });
    }

    // Don't allow update if booking is already Completed or Cancelled
    if (
      booking.bookingStatus === "Completed" ||
      booking.bookingStatus === "Cancelled"
    ) {
      return res.status(400).json({
        success: false,
        message: `Cannot update a ${booking.bookingStatus} booking`,
      });
    }

    const updatedBooking = await FumigationBooking.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true },
    );

    res.status(200).json({
      success: true,
      message: "Booking updated successfully",
      data: updatedBooking,
    });
  } catch (error) {
    console.error("❌ Error in updateFumigationBooking:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ============ CANCEL BOOKING (Client can cancel their booking) ============
const cancelFumigationBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const clientId = req.user?.id;
    const clientEmail = req.user?.email;

    const booking = await FumigationBooking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // Check if booking belongs to this client
    if (
      booking.clientId?.toString() !== clientId &&
      booking.email !== clientEmail
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to cancel this booking",
      });
    }

    // Don't allow cancel if already Completed or Cancelled
    if (booking.bookingStatus === "Completed") {
      return res.status(400).json({
        success: false,
        message: "Cannot cancel a completed booking",
      });
    }

    if (booking.bookingStatus === "Cancelled") {
      return res.status(400).json({
        success: false,
        message: "Booking is already cancelled",
      });
    }

    const cancelledBooking = await FumigationBooking.findByIdAndUpdate(
      id,
      {
        bookingStatus: "Cancelled",
        cancelledAt: new Date(),
      },
      { new: true },
    );

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: cancelledBooking,
    });
  } catch (error) {
    console.error("❌ Error in cancelFumigationBooking:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ============ DELETE BOOKING (Permanent delete - Admin only) ============
const deleteFumigationBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const userRole = req.user?.role;

    // Only admin can permanently delete
    if (userRole !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can delete bookings permanently",
      });
    }

    const booking = await FumigationBooking.findByIdAndDelete(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Booking deleted permanently",
    });
  } catch (error) {
    console.error("❌ Error in deleteFumigationBooking:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export {
  createFumigationBooking,
  getMyFumigationBookings,
  getFumigationBookingById,
  updateFumigationBooking,
  cancelFumigationBooking,
  deleteFumigationBooking,
};
