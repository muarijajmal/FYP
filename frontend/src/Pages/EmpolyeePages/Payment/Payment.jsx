import React, { useState } from "react";
import "./Payment.css"

const Payment = () => {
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
        {/* Header */}
        <section className="payment-header">
          <h2>Payment & Earnings</h2>
          <p>Track your earnings and manage your bank details</p>
        </section>

        {/* Summary Section */}
        <section className="payment-summary">
          <div className="summary-card small">
            <div className="summary-item">
              <span>💰</span>
              <div>
                <h4>This Month Earning</h4>
                <p>Rs. 45,000</p>
              </div>
            </div>

            <div className="summary-item">
              <span>⏳</span>
              <div>
                <h4>Hours Committed</h4>
                <p>120 hrs</p>
              </div>
            </div>

            <div className="summary-item">
              <span>✔</span>
              <div>
                <h4>Total Tasks</h4>
                <p>32</p>
              </div>
            </div>

            <div className="summary-item">
              <span>⭐</span>
              <div>
                <h4>Rating</h4>
                <p>4.7</p>
              </div>
            </div>
          </div>

          <div className="summary-card large">
            <h4>Monthly Earnings Overview</h4>
            <div className="fake-chart">
              <div style={{ height: "40%" }}></div>
              <div style={{ height: "70%" }}></div>
              <div style={{ height: "50%" }}></div>
              <div style={{ height: "90%" }}></div>
              <div style={{ height: "60%" }}></div>
            </div>
          </div>
        </section>

        {/* Payment History */}
        <section className="payment-history">
          <h3>Payment History</h3>

          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Period</th>
                <th>Service</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Bank</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>01 Feb 2026</td>
                <td>Jan 2026</td>
                <td>Cleaning</td>
                <td>Rs. 15,000</td>
                <td className="paid">Paid</td>
                <td>HBL</td>
              </tr>
              <tr>
                <td>01 Jan 2026</td>
                <td>Dec 2025</td>
                <td>Maintenance</td>
                <td>Rs. 18,000</td>
                <td className="pending">Pending</td>
                <td>UBL</td>
              </tr>
            </tbody>
          </table>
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

export { Payment };
