import React, { useState } from "react";
import {
  DollarSign,
  TrendingUp,
  Download,
  Wallet,
  CreditCard,
  History,
  AlertCircle,
  Calendar,
  Clock,
  CheckCircle,
} from "lucide-react";
import "./SellerPayment.css";

const SellerPayment = () => {
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const revenue = {
    total: 0,
    thisMonth: 0,
    pending: 0,
    available: 0,
  };

  const transactions = [
    // {
    //   id: 1,
    //   date: "March 1, 2026",
    //   description: "Order #1234 - Ceramic Vase",
    //   amount: 45,
    //   status: "Completed",
    // },
    // {
    //   id: 2,
    //   date: "Feb 28, 2026",
    //   description: "Order #1233 - Pottery Set",
    //   amount: 89,
    //   status: "Completed",
    // },
    // {
    //   id: 3,
    //   date: "Feb 27, 2026",
    //   description: "Order #1232 - Wall Art",
    //   amount: 125,
    //   status: "Completed",
    // },
    // {
    //   id: 4,
    //   date: "Feb 25, 2026",
    //   description: "Order #1231 - Home Decor Bundle",
    //   amount: 210,
    //   status: "Pending",
    // },
    // {
    //   id: 5,
    //   date: "Feb 24, 2026",
    //   description: "Order #1230 - Handmade Plate",
    //   amount: 35,
    //   status: "Completed",
    // },
  ];

  const earningsStats = [
    {
      label: "Total Revenue",
      value: `PKR${revenue.total}`,
      icon: DollarSign,
      color: "purple",
      subText: "Lifetime earnings",
    },
    {
      label: "This Month",
      value: `PKR${revenue.thisMonth}`,
      icon: TrendingUp,
      color: "blue",
      subText: "February 2026",
    },
    {
      label: "Pending",
      value: `PKR${revenue.pending}`,
      icon: Clock,
      color: "orange",
      subText: "Awaiting clearance",
    },
    {
      label: "Available",
      value: `PKR${revenue.available}`,
      icon: Wallet,
      color: "green",
      subText: "Ready to withdraw",
    },
  ];

  // Placeholder functionality
  const handleWithdrawRequest = () => {
    if (!withdrawAmount || withdrawAmount <= 0) {
      alert("Please enter a valid amount to withdraw.");
    } else if (withdrawAmount > revenue.available) {
      alert(`Amount exceeds available balance of PKR${revenue.available}`);
    } else {
      alert(`Withdrawal request of PKR${withdrawAmount} submitted successfully!`);
      setWithdrawAmount("");
    }
  };

  const handleExportTransactions = () => {
    alert("Export transactions - Download transaction history as CSV/PDF");
  };

  const handleViewStatement = () => {
    alert("View detailed earnings statement");
  };

  return (
    <>
      <div className="seller_payment">
        <main className="seller_payment_main">
          {/* Header */}
          <header className="seller_payment_header">
            <h1 className="seller_payment_title">Payment & Revenue</h1>
            <p className="seller_payment_subtitle">
              Track your earnings and manage withdrawals
            </p>
          </header>

          {/* Earnings Stats */}
          <section className="seller_payment_stats">
            <div className="seller_stats_grid">
              {earningsStats.map((stat) => (
                <div key={stat.label} className="seller_stat_card">
                  <div
                    className={`seller_stat_icon seller_stat_icon_${stat.color}`}
                  >
                    <stat.icon className="seller_stat_icon_svg" />
                  </div>
                  <div className="seller_stat_content">
                    <h3 className="seller_stat_value">{stat.value}</h3>
                    <p className="seller_stat_label">{stat.label}</p>
                    <span className="seller_stat_subtext">{stat.subText}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Withdraw Section */}
          <section className="seller_withdraw_section">
            <div className="seller_card">
              <div className="seller_card_header">
                <CreditCard className="seller_card_icon" />
                <h2 className="seller_card_title">Withdraw Funds</h2>
                <button
                  onClick={handleViewStatement}
                  className="seller_statement_btn"
                >
                  View Statement
                </button>
              </div>
              <div className="seller_card_body">
                <div className="seller_withdraw_form">
                  <div className="seller_input_group">
                    <label className="seller_input_label">
                      Amount to Withdraw
                    </label>
                    <div className="seller_input_wrapper">
                      <span className="seller_input_currency">PKR</span>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={withdrawAmount}
                        onChange={(e) => setWithdrawAmount(e.target.value)}
                        className="seller_input"
                        max={revenue.available}
                        step="10"
                      />
                    </div>
                    <p className="seller_input_hint">
                      Available balance: <strong>${revenue.available}</strong>
                    </p>
                  </div>
                  <button
                    onClick={handleWithdrawRequest}
                    className="seller_withdraw_btn"
                  >
                    <Wallet size={18} />
                    Request Withdrawal
                  </button>
                </div>
                <div className="seller_withdraw_info">
                  <div className="seller_info_badge">
                    <Calendar size={14} />
                    <span>Withdrawals processed within 2-3 business days</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Transaction History */}
          <section className="seller_transactions_section">
            <div className="seller_card">
              <div className="seller_card_header">
                <History className="seller_card_icon" />
                <h2 className="seller_card_title">Transaction History</h2>
                <button
                  onClick={handleExportTransactions}
                  className="seller_export_btn"
                >
                  <Download size={16} />
                  Export
                </button>
              </div>
              <div className="seller_table_wrapper">
                {transactions.length === 0 ? (
                  <div className="seller_empty_state">
                    <div className="seller_empty_icon">
                      <History size={48} />
                    </div>
                    <h3>No Transactions</h3>
                    <p>Your transaction history will appear here</p>
                  </div>
                ) : (
                  <table className="seller_table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((t) => (
                        <tr key={t.id}>
                          <td className="seller_transaction_date">{t.date}</td>
                          <td className="seller_transaction_desc">
                            {t.description}
                          </td>
                          <td className="seller_transaction_amount">
                            ${t.amount}
                          </td>
                          <td>
                            <span
                              className={`seller_status_badge seller_status_${t.status.toLowerCase()}`}
                            >
                              {t.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </section>

          {/* Payment Summary Footer */}
          <section className="seller_payment_footer">
            <div className="seller_footer_card">
              <div className="seller_footer_item">
                <span className="seller_footer_label">
                  Total Orders Processed
                </span>
                <span className="seller_footer_value">0</span>
              </div>
              <div className="seller_footer_item">
                <span className="seller_footer_label">Average Order Value</span>
                <span className="seller_footer_value">PKR0</span>
              </div>
              <div className="seller_footer_item">
                <span className="seller_footer_label">Highest Earning</span>
                <span className="seller_footer_value">PKR 0</span>
              </div>
              <div className="seller_footer_item">
                <span className="seller_footer_label">Next Payout</span>
                <span className="seller_footer_value">March 15, 2026</span>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export { SellerPayment };
