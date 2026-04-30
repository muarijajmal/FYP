import { FumigationBooking } from "../models/fumigationBookingSchema.js";

const FumigationBookingController = async (req, res) => {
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

    // Check if already booked for same date and time (optional)
    const existingBooking = await FumigationBooking.findOne({
      preferredDate: new Date(preferredDate),
      preferredTime: preferredTime,
      email: email,
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: "You have already booked a service for this date and time",
      });
    }

    // Create new booking
    const newBooking = await FumigationBooking.create({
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
      email: email.toLowerCase(),
      bookingStatus: "Pending",
      bookedAt: new Date(),
    });

    res.status(201).json({
      success: true,
      message: "Booking submitted successfully",
      data: {
        id: newBooking._id,
        serviceType: newBooking.serviceType,
        preferredDate: newBooking.preferredDate,
        preferredTime: newBooking.preferredTime,
        bookingStatus: newBooking.bookingStatus,
      },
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

export { FumigationBookingController };
