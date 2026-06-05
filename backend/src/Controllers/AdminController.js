import { AdminJob, AdminService } from "../models/AdminSchema.js";

const createService = async (req, res) => {
  try {
    console.log("Request body:", req.user);
    if (req.user.role === "admin") {
      const { name, category, price, status, description } = req.body;

      console.log("📥 Creating service:", { name, category, price });

      // Check if service already exists
      const existingService = await AdminService.findOne({ name });
      if (existingService) {
        return res.status(400).json({
          success: false,
          message: "Service already exists with this name",
        });
      }

      const service = await AdminService.create({
        name,
        category,
        price,
        status: status || "active",
        description: description || null,
      });

      res.status(201).json({
        success: true,
        message: "Service created successfully",
        data: service,
      });
    } else {
      console.log("you are not authorized");
    }
  } catch (error) {
    console.error("Create service error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const getAllServices = async (req, res) => {
  try {
    const {
      name,
      category,
      price,
      status,
      description,
      page = 1,
      limit = 10,
    } = req.query;

    let query = {};

    if (category && category !== "All") {
      query.category = category;
    }
    if (status && status !== "All") {
      query.status = status;
    }
    // if (search) {
    //   query.name = { $regex: search, $options: "i" };
    // }

    const skip = (page - 1) * limit;

    const services = await AdminService.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await AdminService.countDocuments(query);

    res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: services,
    });
  } catch (error) {
    console.error("Get all services error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, price, status, description } = req.body;

    const service = await AdminService.findById(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    // Update fields
    if (name) service.name = name;
    if (category) service.category = category;
    if (price) service.price = price;
    if (status) service.status = status;
    if (description !== undefined) service.description = description;

    await service.save();

    res.status(200).json({
      success: true,
      message: "Service updated successfully",
      data: service,
    });
  } catch (error) {
    console.error("Update service error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await AdminService.findByIdAndDelete(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Service deleted successfully",
    });
  } catch (error) {
    console.error("Delete service error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

//==========================job controllers================

const createJob = async (req, res) => {
  try {
    const userId = req.user?.id;
    const userRole = req.user?.role;

    console.log("📝 Creating job for user:", userId);

    // Only admin or employer can post jobs
    if (userRole !== "admin" && userRole !== "employer") {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to post jobs",
      });
    }

    const { title, employer, city, salary, type, category, status } = req.body;

    // Validate required fields
    if (!title || !employer || !city || !salary) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    const newJob = await AdminJob.create({
      title,
      employer,
      city,
      salary,
      type: type || "Full-time",
      category: category || "Cleaning",
      status: status || "pending",
      postedBy: userId,
      applicants: 0,
    });

    console.log("✅ Job created:", newJob._id);

    res.status(201).json({
      success: true,
      message: "Job posted successfully",
      data: newJob,
    });
  } catch (error) {
    console.error("  Error in createJob:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ============ GET ALL JOBS (with filters) ============
const getAllJobs = async (req, res) => {
  try {
    const { category, status, search, page = 1, limit = 20 } = req.query;

    let query = {};

    // Filter by category
    if (category && category !== "All") {
      query.category = category;
    }

    // Filter by status
    if (status && status !== "All") {
      query.status = status;
    }

    // Search by title or employer
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { employer: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const jobs = await AdminJob.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await AdminJob.countDocuments(query);

    console.log(`📋 Found ${jobs.length} jobs`);

    res.status(200).json({
      success: true,
      count: jobs.length,
      total: total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
      data: jobs,
    });
  } catch (error) {
    console.error("  Error in getAllJobs:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    const userRole = req.user?.role;

    const allowedUpdates = [
      "title",
      "employer",
      "city",
      "salary",
      "type",
      "category",
      "status",
    ];

    const updates = {};
    for (let key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const jobs = await AdminJob.findById(id);

    if (!jobs) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    // Check authorization (admin or job owner)
    if (userRole !== "admin" && jobs.postedBy.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this job",
      });
    }

    const updatedJob = await AdminJob.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      data: updatedJob,
    });
  } catch (error) {
    console.error("  Error in updateJob:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    const userRole = req.user?.role;

    const job = await AdminJob.findById(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    // Check authorization (admin or job owner)
    if (userRole !== "admin" && job.postedBy.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this job",
      });
    }

    await AdminJob.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    console.error("  Error in deleteJob:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export {
  createService,
  getAllServices,
  updateService,
  deleteService,
  createJob,
  getAllJobs,
  updateJob,
  deleteJob,
};
