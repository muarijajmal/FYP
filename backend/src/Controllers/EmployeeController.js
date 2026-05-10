import { SupportTicket } from "../models/ClientSchema.js";
import {
  BankDetails,
  EmployeeChat,
  EmployeeProfile,
  EmployeeRating,
  Job,
  Payment,
  Review,
  Transaction,
} from "../models/EmployeeSchema.js";

// Get employee profile
const getProfile = async (req, res) => {
  try {
    let profile = await EmployeeProfile.findOne();
    if (!profile) {
      // Create default profile if not exists
      profile = await EmployeeProfile.create({
        fullName: "Ahmed Ali",
        dob: "15 June 1995",
        cnic: "35202-1234567-8",
        address: "Lahore, Pakistan",
        phone: "+92 300 1234567",
        email: "ahmed@email.com",
        emergency: "+92 311 7654321",
        bio: "Professional Home Cleaner",
        category: "House Cleaning",
        experience: "5 Years",
        area: "Lahore",
        charges: "2500",
        skill: [
          "Deep Cleaning",
          "Kitchen Cleaning",
          "Bathroom Cleaning",
          "Floor Polishing",
          "Window Cleaning",
        ],
      });
    }
    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update employee profile (with image)
const updateProfile = async (req, res) => {
  try {
    let profile = await EmployeeProfile.findOne();

    if (!profile) {
      profile = new EmployeeProfile(req.body);
    }

    // Update text fields
    Object.keys(req.body).forEach((key) => {
      if (key !== "profileImage" && key !== "skill") {
        profile[key] = req.body[key];
      }
    });

    // Update skills if provided
    if (req.body.skill) {
      profile.skill = JSON.parse(req.body.skill);
    }

    // Handle image upload if file exists
    if (req.file) {
      profile.profileImage = `/uploads/${req.file.filename}`;
    }

    await profile.save();

    res.status(200).json({
      success: true,
      profile,
      message: "Profile updated successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Create new employee profile
const createProfile = async (req, res) => {
  try {
    const existingEmployee = await EmployeeProfile.findOne({
      email: req.body.email,
    });
    if (existingEmployee) {
      return res
        .status(400)
        .json({ message: "Employee with this email already exists" });
    }

    const newEmployee = await EmployeeProfile.create(req.body);
    res.status(201).json({
      success: true,
      data: newEmployee,
      message: "Employee profile created successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ============ RATING & REVIEWS CONTROLLERS ============

// Get employee rating
const getRating = async (req, res) => {
  try {
    let rating = await EmployeeRating.findOne();
    if (!rating) {
      rating = await EmployeeRating.create({
        average: 4.9,
        total: 156,
        breakdown: [
          { stars: 5, count: 132, percentage: 85 },
          { stars: 4, count: 18, percentage: 12 },
          { stars: 3, count: 4, percentage: 2 },
          { stars: 2, count: 1, percentage: 1 },
          { stars: 1, count: 1, percentage: 0 },
        ],
      });
    }
    res.status(200).json(rating);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all reviews
const getReviews = async (req, res) => {
  try {
    let reviews = await Review.find();
    if (reviews.length === 0) {
      // Create default reviews
      reviews = await Review.create([
        {
          customer: "Sarah Johnson",
          rating: 5,
          date: "March 1, 2026",
          comment:
            "Excellent service! Very thorough and professional. My home looks amazing!",
          service: "Residential Cleaning",
        },
        {
          customer: "Mike Chen",
          rating: 5,
          date: "Feb 28, 2026",
          comment:
            "Great job on the deep cleaning. Attention to detail was outstanding.",
          service: "Deep Cleaning",
        },
        {
          customer: "Emma Wilson",
          rating: 5,
          date: "Feb 25, 2026",
          comment:
            "Always reliable and does a fantastic job. Highly recommend!",
          service: "Residential Cleaning",
        },
        {
          customer: "Tech Corp",
          rating: 4,
          date: "Feb 22, 2026",
          comment: "Good work overall. Office was clean and well-maintained.",
          service: "Office Cleaning",
        },
        {
          customer: "Lisa Anderson",
          rating: 5,
          date: "Feb 20, 2026",
          comment: "Professional and efficient. Will definitely book again!",
          service: "Residential Cleaning",
        },
      ]);
    }
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new review
const createReview = async (req, res) => {
  try {
    const newReview = await Review.create(req.body);
    res.status(201).json({
      success: true,
      data: newReview,
      message: "Review added successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ============ JOB CONTROLLERS ============

// Get all jobs
const getJobs = async (req, res) => {
  try {
    let jobs = await Job.find();
    if (jobs.length === 0) {
      // Create default active jobs
      const activeJobs = await Job.create([
        {
          title: "Residential Cleaning",
          client: "Sarah Johnson",
          date: "March 2, 2026",
          time: "10:00 AM - 2:00 PM",
          location: "123 Oak Street, New York, NY",
          payment: 120,
          status: "Confirmed",
          description:
            "General house cleaning including kitchen, bathrooms, and living areas.",
        },
        {
          title: "Office Cleaning",
          client: "Tech Corp",
          date: "March 3, 2026",
          time: "6:00 PM - 9:00 PM",
          location: "456 Business Plaza, New York, NY",
          payment: 150,
          status: "Confirmed",
          description: "Evening office cleaning for tech company workspace.",
        },
        {
          title: "Deep Cleaning",
          client: "Mike Chen",
          date: "March 5, 2026",
          time: "9:00 AM - 5:00 PM",
          location: "789 Maple Ave, New York, NY",
          payment: 250,
          status: "Pending",
          description:
            "Comprehensive deep cleaning of entire house including carpets.",
        },
      ]);

      // Create default completed jobs
      const completedJobs = await Job.create([
        {
          title: "Residential Cleaning",
          client: "Emma Wilson",
          date: "March 1, 2026",
          time: "2:00 PM - 5:00 PM",
          location: "321 Pine Street, New York, NY",
          payment: 120,
          status: "Completed",
          rating: 5,
        },
        {
          title: "Office Cleaning",
          client: "Business Plaza",
          date: "Feb 28, 2026",
          time: "7:00 PM - 10:00 PM",
          location: "654 Corporate Drive, New York, NY",
          payment: 150,
          status: "Completed",
          rating: 5,
        },
        {
          title: "Deep Cleaning",
          client: "Lisa Anderson",
          date: "Feb 25, 2026",
          time: "10:00 AM - 6:00 PM",
          location: "987 Cedar Lane, New York, NY",
          payment: 250,
          status: "Completed",
          rating: 4,
        },
      ]);

      jobs = [...activeJobs, ...completedJobs];
    }
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get active jobs
const getActiveJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: { $in: ["Pending", "Confirmed"] } });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get completed jobs
const getCompletedJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: "Completed" });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new job
const createJob = async (req, res) => {
  try {
    const newJob = await Job.create(req.body);
    res.status(201).json({
      success: true,
      data: newJob,
      message: "Job created successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update job status
const updateJobStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const job = await Job.findByIdAndUpdate(id, { status }, { new: true });

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json({
      success: true,
      data: job,
      message: "Job status updated successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Mark job as complete
const completeJob = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating } = req.body;

    const job = await Job.findByIdAndUpdate(
      id,
      { status: "Completed", rating },
      { new: true },
    );

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json({
      success: true,
      data: job,
      message: "Job marked as completed",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get single job details
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============ PAYMENT CONTROLLERS ============

// Get payment/earnings
const getPayment = async (req, res) => {
  try {
    let payment = await Payment.findOne();
    if (!payment) {
      payment = await Payment.create({
        total: 3900,
        thisMonth: 1200,
        pending: 350,
        available: 3550,
      });
    }
    res.status(200).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get transactions
const getTransactions = async (req, res) => {
  try {
    let transactions = await Transaction.find();
    if (transactions.length === 0) {
      transactions = await Transaction.create([
        {
          date: "March 1, 2026",
          description: "Residential Cleaning - Sarah Johnson",
          amount: 120,
          status: "Completed",
        },
        {
          date: "Feb 28, 2026",
          description: "Office Cleaning - Tech Corp",
          amount: 150,
          status: "Completed",
        },
        {
          date: "Feb 27, 2026",
          description: "Deep Cleaning - Mike Chen",
          amount: 250,
          status: "Completed",
        },
        {
          date: "Feb 25, 2026",
          description: "Residential Cleaning - Emma Wilson",
          amount: 120,
          status: "Completed",
        },
        {
          date: "Feb 24, 2026",
          description: "Office Cleaning - Business Plaza",
          amount: 150,
          status: "Pending",
        },
      ]);
    }
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create transaction
const createTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.create(req.body);
    res.status(201).json({
      success: true,
      data: transaction,
      message: "Transaction created successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Request withdrawal
const requestWithdrawal = async (req, res) => {
  try {
    const { amount } = req.body;
    const payment = await Payment.findOne();

    if (!payment) {
      return res.status(404).json({ message: "Payment record not found" });
    }

    if (amount > payment.available) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    // Create withdrawal transaction
    const withdrawal = await Transaction.create({
      date: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
      description: "Withdrawal Request",
      amount: -amount,
      status: "Pending",
    });

    res.status(200).json({
      success: true,
      data: withdrawal,
      message: `Withdrawal request of $${amount} submitted successfully`,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ============ BANK DETAILS CONTROLLERS ============

// Get bank details
const getBankDetails = async (req, res) => {
  try {
    const bankDetails = await BankDetails.findOne();
    if (!bankDetails) {
      return res.status(404).json({ message: "Bank details not found" });
    }
    res.status(200).json(bankDetails);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update bank details
const updateBankDetails = async (req, res) => {
  try {
    let bankDetails = await BankDetails.findOne();

    if (!bankDetails) {
      bankDetails = await BankDetails.create(req.body);
    } else {
      Object.assign(bankDetails, req.body);
      await bankDetails.save();
    }

    res.status(200).json({
      success: true,
      data: bankDetails,
      message: "Bank details updated successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ============ SUPPORT TICKET CONTROLLERS ============

// Get support tickets
const getSupportTickets = async (req, res) => {
  try {
    const tickets = await SupportTicket.find();
    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create support ticket
const createSupportTicket = async (req, res) => {
  try {
    const ticket = await SupportTicket.create(req.body);
    res.status(201).json({
      success: true,
      data: ticket,
      message: "Support ticket submitted successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update support ticket
const updateSupportTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const ticket = await SupportTicket.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    res.status(200).json({
      success: true,
      data: ticket,
      message: "Ticket updated successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ============ CHAT CONTROLLERS ============

// Get chat messages
const getChatMessages = async (req, res) => {
  try {
    let chat = await EmployeeChat.findOne();
    if (!chat) {
      chat = await EmployeeChat.create({
        messages: [
          {
            id: 1,
            text: "Hello Ahmed, please update your availability status.",
            sender: "admin",
            time: "09:30 AM",
            timestamp: new Date(),
          },
          {
            id: 2,
            text: "Yes sir, I have updated it.",
            sender: "employee",
            time: "09:32 AM",
            timestamp: new Date(),
          },
        ],
      });
    }
    res.status(200).json(chat.messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Send message
const sendMessage = async (req, res) => {
  try {
    const { text, sender, time } = req.body;

    let chat = await EmployeeChat.findOne();

    if (!chat) {
      chat = new EmployeeChat({ messages: [] });
    }

    const newMessage = {
      id: Date.now(),
      text,
      sender,
      time,
      timestamp: new Date(),
    };

    chat.messages.push(newMessage);
    await chat.save();

    res.status(201).json(newMessage);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Clear chat
const clearChat = async (req, res) => {
  try {
    let chat = await EmployeeChat.findOne();
    if (!chat) {
      chat = new EmployeeChat({ messages: [] });
    }

    chat.messages = [];
    await chat.save();

    res.status(200).json({ message: "Chat cleared successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============ DASHBOARD STATS ============

// Get dashboard stats
const getDashboardStats = async (req, res) => {
  try {
    const profile = await EmployeeProfile.findOne();
    const jobs = await Job.find();
    const payments = await Payment.findOne();
    const reviews = await Review.find();

    const activeJobs = jobs.filter((job) => job.status !== "Completed").length;
    const completedJobs = jobs.filter(
      (job) => job.status === "Completed",
    ).length;

    const stats = {
      profile,
      activeJobs,
      completedJobs,
      totalEarnings: payments?.total || 0,
      averageRating: 4.8,
      totalReviews: reviews.length,
    };

    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  //profile
  getProfile,
  updateProfile,
  createProfile,
  //rating and reviews
  getRating,
  getReviews,
  createReview,
  //jobs
  getJobs,
  getActiveJobs,
  getCompletedJobs,
  createJob,
  updateJobStatus,
  completeJob,
  getJobById,
  //payment
  getPayment,
  getTransactions,
  createTransaction,
  requestWithdrawal,
  //bank details
  getBankDetails,
  updateBankDetails,
  //support
  getSupportTickets,
  createSupportTicket,
  updateSupportTicket,
  //chat
  getChatMessages,
  sendMessage,
  clearChat,
  //stats
  getDashboardStats,
};
