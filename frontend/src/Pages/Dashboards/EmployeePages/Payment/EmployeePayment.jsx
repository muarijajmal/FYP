import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";
import {
  DollarSign,
  TrendingUp,
  Download,
  Calendar,
  Wallet,
  CreditCard,
  History,
  AlertCircle,
  CheckCircle,
  X,
} from "lucide-react";
import "./EmployeePayment.css";
import { backend_Url } from "../../../../../Config";

// Zod Schema for Bank Details Validation
const bankDetailsSchema = z.object({
  name: z.string().min(3, "Account holder name is required"),
  bankName: z.string().min(2, "Bank name is required"),
  branchCode: z.string().min(4, "Valid branch code is required"),
  accountType: z.enum(["Savings", "Current", "Business"], {
    errorMap: () => ({ message: "Please select account type" }),
  }),
  cnic: z
    .string()
    .min(13, "CNIC must be at least 13 characters")
    .max(15, "Invalid CNIC format"),
  expiry: z.string().min(1, "Expiry date is required"),
  cardNumber: z
    .string()
    .min(15, "Card number must be at least 15 digits")
    .max(19, "Invalid card number"),
});

// Zod Schema for Withdrawal Validation
const withdrawalSchema = z.object({
  amount: z
    .number()
    .min(10, "Minimum withdrawal amount is $10")
    .max(10000, "Maximum withdrawal amount is $10,000"),
});

const EmployeePayment = () => {
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [earnings, setEarnings] = useState({
    total: 0,
    thisMonth: 0,
    pending: 0,
    available: 0,
  });
  const [transactions, setTransactions] = useState([]);
  const [bankDetails, setBankDetails] = useState({
    name: "",
    bankName: "",
    branchCode: "",
    accountType: "Savings",
    cnic: "",
    expiry: "",
    cardNumber: "",
  });
  const [loading, setLoading] = useState(false);
  const [withdrawLoading, setWithdrawLoading] = useState(false);
  const [bankLoading, setBankLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isEditingBank, setIsEditingBank] = useState(false);

  // React Hook Form for Bank Details
  const {
    register: registerBank,
    handleSubmit: handleBankSubmit,
    setValue: setBankValue,
    reset: resetBank,
    formState: { errors: bankErrors },
  } = useForm({
    resolver: zodResolver(bankDetailsSchema),
    defaultValues: bankDetails,
  });

  // Fetch payment data on component mount
  useEffect(() => {
    fetchPaymentData();
    fetchTransactions();
    fetchBankDetails();
  }, []);

  // Fetch payment/earnings data
  const fetchPaymentData = async () => {
    try {
      const response = await axios.get(`${backend_Url}/api/employee/payment
`);
      if (response.data) {
        setEarnings(response.data);
      }
    } catch (error) {
      console.error("Error fetching payment data:", error);
      setErrorMessage("Failed to load payment data");
      setTimeout(() => setErrorMessage(""), 3000);
    }
  };

  // Fetch transactions
  const fetchTransactions = async () => {
    try {
      const response = await axios.get(
        `${backend_Url}/api/employee/transaction
`,
      );
      if (response.data) {
        setTransactions(response.data);
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  };

  // Fetch bank details
  const fetchBankDetails = async () => {
    try {
      const response = await axios.get(
        `${backend_Url}/api/employee/bankdetails`,
      );
      if (response.data) {
        setBankDetails(response.data);
        // Set form values
        Object.keys(response.data).forEach((key) => {
          setBankValue(key, response.data[key]);
        });
        setIsEditingBank(false);
      }
    } catch (error) {
      console.error("Error fetching bank details:", error);
      setIsEditingBank(true); // Show form if no bank details exist
    }
  };

  // Handle withdrawal request
  const handleWithdrawRequest = async () => {
    // Validate amount
    if (!withdrawAmount || withdrawAmount <= 0) {
      setErrorMessage("Please enter a valid amount to withdraw.");
      setTimeout(() => setErrorMessage(""), 3000);
      return;
    }

    if (withdrawAmount > earnings.available) {
      setErrorMessage(
        `Amount exceeds available balance of $${earnings.available}`,
      );
      setTimeout(() => setErrorMessage(""), 3000);
      return;
    }

    if (withdrawAmount < 10) {
      setErrorMessage("Minimum withdrawal amount is $10");
      setTimeout(() => setErrorMessage(""), 3000);
      return;
    }

    setWithdrawLoading(true);
    setErrorMessage("");

    try {
      const response = await axios.post(
       `${backend_Url}/api/employee/withdreawl`,
        {
          amount: parseFloat(withdrawAmount),
        },
      );

      if (response.data.success) {
        setSuccessMessage(response.data.message);
        setWithdrawAmount("");
        fetchPaymentData(); // Refresh earnings
        fetchTransactions(); // Refresh transactions

        setTimeout(() => {
          setSuccessMessage("");
        }, 5000);
      }
    } catch (error) {
      console.error("Error requesting withdrawal:", error);
      setErrorMessage(
        error.response?.data?.message || "Failed to process withdrawal",
      );
      setTimeout(() => setErrorMessage(""), 5000);
    } finally {
      setWithdrawLoading(false);
    }
  };

  // Handle bank details update
  const onBankSubmit = async (data) => {
    setBankLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {



      const response = await axios.post(
       `${backend_Url}/api/employee/bankdetails`,
        data,
      );

      if (response.data.success) {
        setBankDetails(data);
        setSuccessMessage("Bank details updated successfully!");
        setIsEditingBank(false);

        setTimeout(() => {
          setSuccessMessage("");
        }, 3000);
      }
    } catch (error) {
      console.error("Error updating bank details:", error);
      setErrorMessage(
        error.response?.data?.message || "Failed to update bank details",
      );
      setTimeout(() => setErrorMessage(""), 5000);
    } finally {
      setBankLoading(false);
    }
  };

  // Handle export transactions
  const handleExportTransactions = async () => {
    try {
      const response = await axios.get(
        `${backend_Url}/api/employee/transaction`,
        {
          responseType: "blob",
        },
      );

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `transactions_${new Date().toISOString().split("T")[0]}.csv`,
      );
      document.body.appendChild(link);
      link.click();
      link.remove();

      setSuccessMessage("Transactions exported successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      console.error("Error exporting transactions:", error);
      setErrorMessage("Failed to export transactions");
      setTimeout(() => setErrorMessage(""), 3000);
    }
  };

  // Handle view statement
  const handleViewStatement = () => {
    window.open(
      "http://localhost:5000/api/employee/payment/statement",
      "_blank",
    );
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  // Get status badge class
  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "employee_status_completed";
      case "pending":
        return "employee_status_pending";
      case "failed":
        return "employee_status_failed";
      default:
        return "";
    }
  };

  return (
    <>
      <main className="employee-payment">
        <header className="employee_payment_header">
          <h1 className="employee_payment_title">Payment & Earnings</h1>
          <p className="employee_payment_subtitle">
            Track your earnings and manage withdrawals
          </p>
        </header>

        {/* Success Message */}
        {successMessage && (
          <div className="employee_success_alert">
            <CheckCircle size={18} />
            <span>{successMessage}</span>
            <button
              onClick={() => setSuccessMessage("")}
              className="close_alert"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Error Message */}
        {errorMessage && (
          <div className="employee_error_alert">
            <AlertCircle size={18} />
            <span>{errorMessage}</span>
            <button onClick={() => setErrorMessage("")} className="close_alert">
              <X size={16} />
            </button>
          </div>
        )}

        {/* Earnings Summary Cards */}
        <section className="employee_payment_stats">
          <div className="employee_stats_card">
            <div className="employee_stats_card_content">
              <div className="employee_stats_header">
                <span className="employee_stats_label">Total Earnings</span>
                <DollarSign className="employee_stats_icon employee_stats_icon_green" />
              </div>
              <p className="employee_stats_value employee_stats_value_green">
                {formatCurrency(earnings.total)}
              </p>
            </div>
          </div>

          <div className="employee_stats_card">
            <div className="employee_stats_card_content">
              <div className="employee_stats_header">
                <span className="employee_stats_label">This Month</span>
                <TrendingUp className="employee_stats_icon employee_stats_icon_blue" />
              </div>
              <p className="employee_stats_value employee_stats_value_blue">
                {formatCurrency(earnings.thisMonth)}
              </p>
            </div>
          </div>

          <div className="employee_stats_card">
            <div className="employee_stats_card_content">
              <div className="employee_stats_header">
                <span className="employee_stats_label">Pending</span>
                <AlertCircle className="employee_stats_icon employee_stats_icon_orange" />
              </div>
              <p className="employee_stats_value employee_stats_value_orange">
                {formatCurrency(earnings.pending)}
              </p>
            </div>
          </div>

          <div className="employee_stats_card">
            <div className="employee_stats_card_content">
              <div className="employee_stats_header">
                <span className="employee_stats_label">Available</span>
                <Wallet className="employee_stats_icon employee_stats_icon_purple" />
              </div>
              <p className="employee_stats_value employee_stats_value_purple">
                {formatCurrency(earnings.available)}
              </p>
            </div>
          </div>
        </section>

        {/* Withdraw Section */}
        <section className="employee_payment_withdraw">
          <div className="employee_card">
            <div className="employee_card_header">
              <div className="employee_card_header_left">
                <CreditCard className="employee_card_icon" />
                <h2 className="employee_card_title">Withdraw Funds</h2>
              </div>
              <button
                onClick={handleViewStatement}
                className="employee_btn_outline_small"
                disabled={loading}
              >
                View Statement
              </button>
            </div>
            <div className="employee_card_body">
              <div className="employee_withdraw_form">
                <div className="employee_input_group">
                  <label className="employee_input_label">
                    Amount to Withdraw
                  </label>
                  <div className="employee_input_wrapper">
                    <span className="employee_input_currency">$</span>
                    <input
                      type="number"
                      placeholder="0.00"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      className="employee_input"
                      max={earnings.available}
                      min="10"
                      step="10"
                      disabled={withdrawLoading}
                    />
                  </div>
                  <p className="employee_input_hint">
                    Available balance:{" "}
                    <strong>{formatCurrency(earnings.available)}</strong>
                    <br />
                    <small>Minimum withdrawal: $10 | Maximum: $10,000</small>
                  </p>
                </div>
                <button
                  onClick={handleWithdrawRequest}
                  className="employee_btn_primary_large"
                  disabled={withdrawLoading}
                >
                  {withdrawLoading ? "Processing..." : "Request Withdrawal"}
                </button>
              </div>
              <div className="employee_withdraw_info">
                <div className="employee_info_badge">
                  <Calendar size={14} />
                  <span>Withdrawals processed within 3-5 business days</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Transaction History */}
        <section className="employee_payment_history">
          <div className="employee_card">
            <div className="employee_card_header">
              <div className="employee_card_header_left">
                <History className="employee_card_icon" />
                <h2 className="employee_card_title">Transaction History</h2>
                <span className="employee_transaction_count">
                  {transactions.length} transactions
                </span>
              </div>
              <button
                onClick={handleExportTransactions}
                className="employee_btn_outline"
                disabled={transactions.length === 0}
              >
                <Download size={16} />
                Export
              </button>
            </div>
            <div className="employee_table_wrapper">
              <table className="employee_table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="employee_empty_cell">
                        <div className="employee_empty_state">
                          <History size={48} />
                          <p>No transactions found</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    transactions.map((transaction) => (
                      <tr key={transaction._id || transaction.id}>
                        <td className="employee_table_date">
                          {transaction.date}
                        </td>
                        <td className="employee_table_description">
                          {transaction.description}
                        </td>
                        <td
                          className={`employee_table_amount ${transaction.amount < 0 ? "negative" : "positive"}`}
                        >
                          {transaction.amount < 0 ? "-" : ""}
                          {formatCurrency(Math.abs(transaction.amount))}
                        </td>
                        <td>
                          <span
                            className={`employee_status_badge ${getStatusClass(transaction.status)}`}
                          >
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Quick Stats Footer */}
        <section className="employee_payment_footer_stats">
          <div className="employee_footer_card">
            <div className="employee_footer_stat">
              <span className="employee_footer_label">
                Total Jobs Completed
              </span>
              <span className="employee_footer_value">45</span>
            </div>
            <div className="employee_footer_stat">
              <span className="employee_footer_label">Average per Job</span>
              <span className="employee_footer_value">
                {earnings.total > 0 && earnings.total / 45 > 0
                  ? formatCurrency(earnings.total / 45)
                  : "$86.67"}
              </span>
            </div>
            <div className="employee_footer_stat">
              <span className="employee_footer_label">Highest Earning</span>
              <span className="employee_footer_value">$250</span>
            </div>
            <div className="employee_footer_stat">
              <span className="employee_footer_label">Next Payout</span>
              <span className="employee_footer_value">March 15, 2026</span>
            </div>
          </div>
        </section>

        {/* Bank Update Form */}
        <section className="bank-form-section">
          <div className="bank-form-header">
            <h3>Bank Details</h3>
            {!isEditingBank && bankDetails.name && (
              <button
                onClick={() => setIsEditingBank(true)}
                className="edit-bank-btn"
              >
                Edit Details
              </button>
            )}
          </div>

          {isEditingBank ? (
            <form onSubmit={handleBankSubmit(onBankSubmit)}>
              <div className="form-grid">
                <div className="form-field">
                  <input
                    type="text"
                    {...registerBank("name")}
                    placeholder="Account Holder Name"
                    className={bankErrors.name ? "error-input" : ""}
                  />
                  {bankErrors.name && (
                    <span className="error-msg">{bankErrors.name.message}</span>
                  )}
                </div>

                <div className="form-field">
                  <input
                    type="text"
                    {...registerBank("bankName")}
                    placeholder="Bank Name"
                    className={bankErrors.bankName ? "error-input" : ""}
                  />
                  {bankErrors.bankName && (
                    <span className="error-msg">
                      {bankErrors.bankName.message}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <input
                    type="text"
                    {...registerBank("branchCode")}
                    placeholder="Branch Code"
                    className={bankErrors.branchCode ? "error-input" : ""}
                  />
                  {bankErrors.branchCode && (
                    <span className="error-msg">
                      {bankErrors.branchCode.message}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <select
                    {...registerBank("accountType")}
                    className={bankErrors.accountType ? "error-input" : ""}
                  >
                    <option value="Savings">Savings Account</option>
                    <option value="Current">Current Account</option>
                    <option value="Business">Business Account</option>
                  </select>
                  {bankErrors.accountType && (
                    <span className="error-msg">
                      {bankErrors.accountType.message}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <input
                    type="text"
                    {...registerBank("cnic")}
                    placeholder="CNIC"
                    className={bankErrors.cnic ? "error-input" : ""}
                  />
                  {bankErrors.cnic && (
                    <span className="error-msg">{bankErrors.cnic.message}</span>
                  )}
                </div>

                <div className="form-field">
                  <input
                    type="month"
                    {...registerBank("expiry")}
                    className={bankErrors.expiry ? "error-input" : ""}
                  />
                  {bankErrors.expiry && (
                    <span className="error-msg">
                      {bankErrors.expiry.message}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <input
                    type="text"
                    {...registerBank("cardNumber")}
                    placeholder="Card Number"
                    className={bankErrors.cardNumber ? "error-input" : ""}
                  />
                  {bankErrors.cardNumber && (
                    <span className="error-msg">
                      {bankErrors.cardNumber.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="update-btn"
                  disabled={bankLoading}
                >
                  {bankLoading ? "Saving..." : "Save Details"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingBank(false)}
                  className="cancel-btn"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="bank-details-view">
              {bankDetails.name ? (
                <div className="bank-info-grid">
                  <div className="bank-info-item">
                    <label>Account Holder:</label>
                    <span>{bankDetails.name}</span>
                  </div>
                  <div className="bank-info-item">
                    <label>Bank Name:</label>
                    <span>{bankDetails.bankName}</span>
                  </div>
                  <div className="bank-info-item">
                    <label>Branch Code:</label>
                    <span>{bankDetails.branchCode}</span>
                  </div>
                  <div className="bank-info-item">
                    <label>Account Type:</label>
                    <span>{bankDetails.accountType}</span>
                  </div>
                  <div className="bank-info-item">
                    <label>Card Number:</label>
                    <span>
                      **** **** **** {bankDetails.cardNumber?.slice(-4)}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="no-bank-details">
                  No bank details found. Please add your bank information.
                </p>
              )}
            </div>
          )}
        </section>
      </main>
    </>
  );
};

export { EmployeePayment };
