import React, { useState } from "react";
import {
  DollarSign,
  TrendingUp,
  Download,
  Calendar,
  Wallet,
  CreditCard,
  History,
  AlertCircle,
} from "lucide-react";
import "./EmployeePayment.css";

const EmployeePayment = () => {
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const earnings = {
    total: 3900,
    thisMonth: 1200,
    pending: 350,
    available: 3550,
  };

  const transactions = [
    {
      id: 1,
      date: "March 1, 2026",
      description: "Residential Cleaning - Sarah Johnson",
      amount: 120,
      status: "Completed",
    },
    {
      id: 2,
      date: "Feb 28, 2026",
      description: "Office Cleaning - Tech Corp",
      amount: 150,
      status: "Completed",
    },
    {
      id: 3,
      date: "Feb 27, 2026",
      description: "Deep Cleaning - Mike Chen",
      amount: 250,
      status: "Completed",
    },
    {
      id: 4,
      date: "Feb 25, 2026",
      description: "Residential Cleaning - Emma Wilson",
      amount: 120,
      status: "Completed",
    },
    {
      id: 5,
      date: "Feb 24, 2026",
      description: "Office Cleaning - Business Plaza",
      amount: 150,
      status: "Pending",
    },
  ];

  // Placeholder functionality
  const handleWithdrawRequest = () => {
    if (!withdrawAmount || withdrawAmount <= 0) {
      alert("Please enter a valid amount to withdraw.");
    } else if (withdrawAmount > earnings.available) {
      alert(`Amount exceeds available balance of $${earnings.available}`);
    } else {
      alert(`Withdrawal request of $${withdrawAmount} submitted successfully!`);
      setWithdrawAmount("");
    }
  };

  const handleExportTransactions = () => {
    alert(
      "Functionality: Export transactions - This would download transaction history as CSV/PDF.",
    );
  };

  const handleViewStatement = () => {
    alert(
      "Functionality: View statement - This would show detailed earnings statement.",
    );
  };
  const [bankDetails, setBankDetails] = useState({
    name: "",
    bankName: "",
    branchCode: "",
    accountType: "",
    cnic: "",
    expiry: "",
    cardNumber: "",
  });

  const handleChange = (e) => {
    setBankDetails({
      ...bankDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Bank Details Updated Successfully!");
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

        {/* Earnings Summary Cards */}
        <section className="employee_payment_stats">
          <div className="employee_stats_card">
            <div className="employee_stats_card_content">
              <div className="employee_stats_header">
                <span className="employee_stats_label">Total Earnings</span>
                <DollarSign className="employee_stats_icon employee_stats_icon_green" />
              </div>
              <p className="employee_stats_value employee_stats_value_green">
                ${earnings.total}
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
                ${earnings.thisMonth}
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
                ${earnings.pending}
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
                ${earnings.available}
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
                      step="10"
                    />
                  </div>
                  <p className="employee_input_hint">
                    Available balance: <strong>${earnings.available}</strong>
                  </p>
                </div>
                <button
                  onClick={handleWithdrawRequest}
                  className="employee_btn_primary_large"
                >
                  Request Withdrawal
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
                  {transactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td className="employee_table_date">
                        {transaction.date}
                      </td>
                      <td className="employee_table_description">
                        {transaction.description}
                      </td>
                      <td className="employee_table_amount">
                        ${transaction.amount}
                      </td>
                      <td>
                        <span
                          className={`employee_status_badge employee_status_${transaction.status.toLowerCase()}`}
                        >
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {transactions.length === 0 && (
              <div className="employee_empty_state">
                <p>No transactions found</p>
              </div>
            )}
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
              <span className="employee_footer_value">$86.67</span>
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
          <h3>Update Bank Details</h3>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <input
                type="text"
                name="name"
                placeholder="Account Holder Name"
                value={bankDetails.name}
                onChange={handleChange}
              />

              <input
                type="text"
                name="bankName"
                placeholder="Bank Name"
                value={bankDetails.bankName}
                onChange={handleChange}
              />

              <input
                type="text"
                name="branchCode"
                placeholder="Branch Code"
                value={bankDetails.branchCode}
                onChange={handleChange}
              />

              <input
                type="text"
                name="accountType"
                placeholder="Account Type"
                value={bankDetails.accountType}
                onChange={handleChange}
              />

              <input
                type="text"
                name="cnic"
                placeholder="CNIC"
                value={bankDetails.cnic}
                onChange={handleChange}
              />

              <input
                type="date"
                name="expiry"
                value={bankDetails.expiry}
                onChange={handleChange}
              />

              <input
                type="text"
                name="cardNumber"
                placeholder="Card Number"
                value={bankDetails.cardNumber}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="update-btn">
              Update Details
            </button>
          </form>
        </section>
      </main>
    </>
  );
};

export { EmployeePayment };
