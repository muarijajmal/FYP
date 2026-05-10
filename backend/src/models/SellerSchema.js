import mongoose from "mongoose";

// Seller Profile Schema
const sellerProfileSchema = new mongoose.Schema(
  {
    storeName: {
      type: String,
      required: [true, "Store name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
    },
    businessAddress: {
      type: String,
    },
    description: {
      type: String,
      required: [true, "Store description is required"],

      category: {
        type: String,
        required: [true, "Category is required"],
        enum: [
          "Home Decor",
          "Food & Treats",
          "Art & Crafts",
          "Beauty & Wellness",
          "Accessories",
          "Electronics",
          "Clothing",
          "Books",
        ],
      },
      taxId: {
        type: String,
        default: null,
      },
      storeLogo: {
        type: String,
        default: null,
      },
      isVerified: {
        type: Boolean,
        default: true,
      },
      commissionRate: {
        type: Number,
        default: 10, // 10% platform commission
      },
    },
  },
  {
    timestamps: true,
  },
);

// Product Schema with commission
const productSchema = new mongoose.Schema(
  {
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SellerProfile",
      required: true,
    },
    name: {
      type: String,
      required: [true, "Product name is required"],
      minlength: [2, "Product name must be at least 2 characters"],
      maxlength: [100, "Product name is too long"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Home Decor",
        "Food",
        "Art",
        "Beauty",
        "Electronics",
        "Clothing",
        "Books",
      ],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0.01, "Price must be greater than 0"],
    },
    originalPrice: {
      type: Number,
      default: null,
    },
    stock: {
      type: Number,
      required: [true, "Stock is required"],
      min: [0, "Stock cannot be negative"],
      default: 0,
    },
    status: {
      type: String,
      enum: ["Active", "Out of Stock", "Draft"],
      default: "Draft",
    },
    sales: {
      type: Number,
      default: 0,
    },
    description: {
      type: String,
      maxlength: [1000, "Description is too long"],
    },
    images: [
      {
        type: String,
      },
    ],
    commission: {
      type: Number,
      default: 0, // Calculated commission on sale
    },
  },
  {
    timestamps: true,
  },
);

// Order Schema for seller
const sellerOrderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
      unique: true,
    },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SellerProfile",
      required: true,
    },
    customer: {
      type: String,
      required: true,
    },
    customerEmail: {
      type: String,
      required: true,
    },
    customerAddress: {
      type: String,
      required: true,
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    productName: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    amount: {
      type: Number,
      required: true,
    },
    commission: {
      type: Number,
      required: true, // Platform commission amount
    },
    sellerEarnings: {
      type: Number,
      required: true, // Amount seller receives after commission
    },
    status: {
      type: String,
      enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",
    },
    date: {
      type: String,
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Completed", "Failed"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  },
);

// Payment/Revenue Schema
const sellerPaymentSchema = new mongoose.Schema(
  {
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SellerProfile",
      required: true,
      unique: true,
    },
    totalRevenue: {
      type: Number,
      default: 0,
    },
    thisMonthRevenue: {
      type: Number,
      default: 0,
    },
    pendingAmount: {
      type: Number,
      default: 0,
    },
    availableAmount: {
      type: Number,
      default: 0,
    },
    totalCommission: {
      type: Number,
      default: 0, // Total commission paid to platform
    },
    totalOrders: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

// Transaction Schema
const sellerTransactionSchema = new mongoose.Schema(
  {
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SellerProfile",
      required: true,
    },
    orderId: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    commission: {
      type: Number,
      default: 0,
    },
    type: {
      type: String,
      enum: ["Sale", "Withdrawal", "Refund", "Commission"],
      default: "Sale",
    },
    status: {
      type: String,
      enum: ["Completed", "Pending", "Failed"],
      default: "Pending",
    },
    date: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Review Schema for products
const productReviewSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SellerProfile",
      required: true,
    },
    customer: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Support Ticket Schema
const sellerSupportSchema = new mongoose.Schema(
  {
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SellerProfile",
      required: true,
    },
    ticketId: {
      type: String,
      required: true,
      unique: true,
    },
    category: {
      type: String,
      enum: ["general", "account", "payment", "technical"],
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved", "Closed"],
      default: "Pending",
    },
    adminResponse: {
      type: String,
      default: null,
    },
    date: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Dashboard Stats Schema
const sellerStatsSchema = new mongoose.Schema(
  {
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SellerProfile",
      required: true,
      unique: true,
    },
    totalProducts: {
      type: Number,
      default: 0,
    },
    activeProducts: {
      type: Number,
      default: 0,
    },
    totalOrders: {
      type: Number,
      default: 0,
    },
    totalSales: {
      type: Number,
      default: 0,
    },
    totalRevenue: {
      type: Number,
      default: 0,
    },
    averageRating: {
      type: Number,
      default: 0,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

// Create all models
const SellerProfile = mongoose.model("SellerProfile", sellerProfileSchema);
const Product = mongoose.model("Product", productSchema);
const SellerOrder = mongoose.model("SellerOrder", sellerOrderSchema);
const SellerPayment = mongoose.model("SellerPayment", sellerPaymentSchema);
const SellerTransaction = mongoose.model(
  "SellerTransaction",
  sellerTransactionSchema,
);
const ProductReview = mongoose.model("ProductReview", productReviewSchema);
const SellerSupport = mongoose.model("SellerSupport", sellerSupportSchema);
const SellerStats = mongoose.model("SellerStats", sellerStatsSchema);

export {
  SellerProfile,
  Product,
  SellerOrder,
  SellerPayment,
  SellerTransaction,
  ProductReview,
  SellerSupport,
  SellerStats,
};
