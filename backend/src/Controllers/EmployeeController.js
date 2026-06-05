import { SupportTicket } from "../models/ClientSchema.js";
import {
  EmployeeProfile,
  EmployeeRating,
  Job,
  Payment,
  Review,
  Transaction,
  WalletDetails,
} from "../models/EmployeeSchema.js";

// Get employee profile
const getProfile = async (req, res) => {
  try {
    console.log("Get profile for user:", req.user.id);
    const profile = await EmployeeProfile.findOne({ user: req.user.email });

    console.log("Profile found:", profile ? "YES" : "NO");

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found. Please create your profile first.",
      });
    }
    res.status(200).json({
      success: true,
      data: profile,
    });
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
    // Check if profile already exists
    const existingProfile = await EmployeeProfile.findOne({
      user: req.user.email,
    });
    if (existingProfile) {
      return res.status(400).json({
        success: false,
        message: "Profile already exists. Use update instead.",
      });
    }

    // Parse skills if sent as JSON string
    let skills = req.body.skills;
    if (typeof skills === "string") {
      try {
        skills = JSON.parse(skills);
      } catch (e) {
        skills = [skills];
      }
    }

    const profileData = {
      user: req.user.id,
      fullName: req.body.fullName,
      dob: req.body.dob,
      cnic: req.body.cnic,
      address: req.body.address,
      phone: req.body.phone,
      email: req.body.email,
      emergency: req.body.emergency,
      bio: req.body.bio,
      category: req.body.category,
      experience: req.body.experience,
      area: req.body.area,
      charges: req.body.charges,
      skills: skills || [],
    };
    if (req.file) {
      profileData.profileImage = `/uploads/${req.file.filename}`;
      console.log("Profile image uploaded:", profileData.profileImage);
    }

    const profile = await EmployeeProfile.create(profileData);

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

// Update employee profile (with image)
const updateProfile = async (req, res) => {
  try {
    const updateData = {
      fullName: req.body.fullName,
      dob: req.body.dob,
      cnic: req.body.cnic,
      address: req.body.address,
      phone: req.body.phone,
      email: req.body.email,
      emergency: req.body.emergency,
      bio: req.body.bio,
      category: req.body.category,
      experience: req.body.experience,
      area: req.body.area,
      charges: req.body.charges,
    };

    // Parse skills if sent as JSON string
    if (updateData.skills && typeof updateData.skills === "string") {
      try {
        updateData.skills = JSON.parse(updateData.skills);
      } catch (e) {
        updateData.skills = [updateData.skills];
      }
    }

    // Handle image upload
    if (req.file) {
      updateData.profileImage = `/uploads/${req.file.filename}`;
    }

    const profile = await EmployeeProfile.findOneAndReplace(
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

// ============ RATING & REVIEWS CONTROLLERS ============

const getEmployeeRating = async (req, res) => {
  try {
    // ✅ STEP 1: Logged in user ki ID lo
    // KYUN? Har employee ki apni rating hoti hai
    const userId = req.user.id;

    // ✅ STEP 2: Profile dhundho
    const profile = await EmployeeProfile.findOne({ user: userId });
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    // ✅ STEP 3: Is employee ke reviews dhundho
    // KYUN? Reviews employeeId se link hain
    const reviews = await Review.find({ employeeId: profile._id }).sort({
      createdAt: -1,
    }); // Newest first

    // ✅ STEP 4: Rating calculate karo
    // KYUN? Real reviews se average nikalna hai
    const totalReviews = reviews.length;
    const averageRating =
      totalReviews > 0
        ? (
            reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
          ).toFixed(1)
        : 0;

    // ✅ STEP 5: Breakdown calculate karo (5-star, 4-star, etc.)
    // KYUN? Rating bar graph dikhana hai
    const breakdown = [5, 4, 3, 2, 1].map((stars) => {
      const count = reviews.filter((r) => r.rating === stars).length;
      return {
        stars,
        count,
        percentage:
          totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0,
      };
    });

    // ✅ STEP 6: Response bhejo
    res.status(200).json({
      success: true,
      data: {
        average: Number(averageRating),
        total: totalReviews,
        breakdown,
        reviews,
      },
    });
  } catch (error) {
    console.error("Get rating error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// ============ JOB CONTROLLERS ============

// Get all jobs
const getMyJobs = async (req, res) => {
  try {
    // ✅ STEP 1: Get logged in user ID
    // KYUN? Har employee ke apne jobs hain
    const userId = req.user.id;

    // ✅ STEP 2: Find profile
    const profile = await EmployeeProfile.findOne({ user: userId });
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    // ✅ STEP 3: Query parameter se filter
    // KYUN? Frontend active/completed tab ke hisaab se filter karega
    const { status } = req.query;

    let filter = { employee: profile._id };

    if (status === "active") {
      // Active = Pending + Confirmed
      filter.status = { $in: ["Pending", "Confirmed"] };
    } else if (status === "completed") {
      filter.status = "Completed";
    }
    // Agar no status → sab jobs bhejo

    // ✅ STEP 4: Fetch jobs from database
    const jobs = await Job.find(filter).sort({ date: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error("Get my jobs error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// Update job status
const updateMyJobStatus = async (req, res) => {
  try {
    const userId = req.user.id;
    const { jobId } = req.params;
    const { status } = req.body;

    // ✅ Check if job belongs to this employee
    const profile = await EmployeeProfile.findOne({ user: userId });
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    const job = await Job.findOneAndUpdate(
      { _id: jobId, employee: profile._id }, // ✅ Sirf apni job update kar sakta
      { status },
      { new: true },
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    // ✅ If completed, update profile stats
    if (status === "Completed") {
      await EmployeeProfile.findByIdAndUpdate(profile._id, {
        $inc: {
          completedJobs: 1,
          totalEarnings: job.payment || 0,
        },
      });
    }

    res.status(200).json({
      success: true,
      message: `Job marked as ${status}`,
      data: job,
    });
  } catch (error) {
    console.error("Update job status error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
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

const getWalletDetails = async (req, res) => {
  try {
    // ✅ Har employee ka apna wallet
    const profile = await EmployeeProfile.findOne({ user: req.user.id });
    if (!profile) {
      return res
        .status(404)
        .json({ success: false, message: "Profile not found" });
    }

    const wallet = await WalletDetails.findOne({ employeeId: profile._id });

    if (!wallet) {
      return res.status(404).json({
        success: false,
        message: "Wallet details not found",
      });
    }

    res.status(200).json({ success: true, data: wallet });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// =============================================
// CREATE/UPDATE WALLET DETAILS
// =============================================
const updateWalletDetails = async (req, res) => {
  try {
    const profile = await EmployeeProfile.findOne({ user: req.user.id });
    if (!profile) {
      return res
        .status(404)
        .json({ success: false, message: "Profile not found" });
    }

    const { walletType, accountName, phoneNumber, cnic } = req.body;

    // ✅ Find existing or create new
    let wallet = await WalletDetails.findOne({ employeeId: profile._id });

    if (wallet) {
      // Update existing
      wallet.walletType = walletType || wallet.walletType;
      wallet.accountName = accountName || wallet.accountName;
      wallet.phoneNumber = phoneNumber || wallet.phoneNumber;
      wallet.cnic = cnic || wallet.cnic;
      await wallet.save();
    } else {
      // Create new
      wallet = await WalletDetails.create({
        employeeId: profile._id,
        walletType,
        accountName,
        phoneNumber,
        cnic,
      });
    }

    res.status(200).json({
      success: true,
      message: "Wallet details saved successfully",
      data: wallet,
    });
  } catch (error) {
    console.error("Update wallet error:", error);
    res.status(500).json({ success: false, message: "Server error" });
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

// ============ DASHBOARD STATS ============

// Get dashboard stats
const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log("Dashboard for user:", userId);

    // Find profile
    const profile = await EmployeeProfile.findOne({ user: userId });
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    // Find all jobs for this employee
    const allJobs = await Job.find({ employee: profile._id }).sort({
      date: -1,
    });

    // ✅ TODAY'S SCHEDULE - Aaj ki date ki jobs
    const today = new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    const todaySchedule = allJobs.filter((job) => job.date === today);

    // ✅ UPCOMING JOBS - Future jobs (Pending/Confirmed)
    const upcomingJobs = allJobs
      .filter((job) => job.status === "Pending" || job.status === "Confirmed")
      .slice(0, 5);

    // ✅ STATS
    const completedJobs = allJobs.filter((job) => job.status === "Completed");
    const activeJobs = allJobs.filter(
      (job) => job.status === "Pending" || job.status === "Confirmed",
    );
    const totalEarnings = completedJobs.reduce(
      (sum, job) => sum + (job.payment || 0),
      0,
    );
    const hoursWorked = completedJobs.length * 3;

    // ✅ PERFORMANCE METRICS
    const performanceMetrics = [
      {
        label: "Customer Satisfaction",
        value: Math.round((profile.rating / 5) * 100) || 0,
        color: "green",
      },
      { label: "On-Time Performance", value: 96, color: "blue" },
      { label: "Quality Score", value: 94, color: "purple" },
    ];

    // ✅ RECENT ACTIVITY
    const recentJobs = allJobs.slice(0, 5);
    const recentActivity = recentJobs.map((job) => ({
      title: job.status === "Completed" ? "Job completed" : "New job assigned",
      description: `${job.title} for ${job.client}`,
      time: job.status === "Completed" ? job.date : job.createdAt,
      color: job.status === "Completed" ? "green" : "blue",
    }));

    res.status(200).json({
      success: true,
      data: {
        profile,
        stats: {
          activeJobs: activeJobs.length,
          completedJobs: completedJobs.length,
          totalEarnings,
          rating: profile.rating || 0,
          totalReviews: profile.totalReviews || 0,
          hoursWorked,
        },
        todaySchedule,
        upcomingJobs,
        performanceMetrics,
        recentActivity,
      },
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

const getAllMaid = async (req , res) => {
  try {
    const maids = await EmployeeProfile.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: maids.length,
      data: maids,
    });
  } catch (error) {
    console.error("Error getting users:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
export {
  //profile
  getProfile,
  updateProfile,
  createProfile,
  //rating and reviews
  getEmployeeRating,
  //jobs
  getMyJobs,
  updateMyJobStatus,
  completeJob,

  //payment
  getPayment,
  getTransactions,
  createTransaction,
  requestWithdrawal,
  //bank details
  getWalletDetails,
  updateWalletDetails,
  //support
  getSupportTickets,
  createSupportTicket,
  updateSupportTicket,

  //stats
  getDashboardStats,

  //all maids
  getAllMaid,
};
