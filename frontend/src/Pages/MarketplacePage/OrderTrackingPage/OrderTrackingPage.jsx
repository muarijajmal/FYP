import React from "react";
import { useParams, Link } from "react-router";
import { ArrowLeft, Package, Phone, MapPin, Truck } from "lucide-react";

import "./OrderTrackingPage.css";
import { OrderTimeline } from "../../../Components/MarketplaceComponents/OrderTimeline/OrderTimeline";

const OrderTrackingPage = () => {
  const { orderId } = useParams();

  const orderDetails = {
    orderId: orderId || "12345",
    orderDate: "March 5, 2026",
    estimatedDelivery: "March 10, 2026",
    status: "shipped",
    customerName: "Ahmad Khan",
    phone: "0300-1234567",
    address: "House #123, Street 5, Model Town, Lahore",
    items: [
      {
        id: 1,
        name: "Handmade Ceramic Vase",
        image:
          "https://images.unsplash.com/photo-1656626277991-0fd06ae52d5c?w=100",
        quantity: 1,
        price: 4500,
      },
      {
        id: 2,
        name: "Organic Honey Jar Set",
        image:
          "https://images.unsplash.com/photo-1645549826194-1956802d83c2?w=100",
        quantity: 2,
        price: 2800,
      },
    ],
    subtotal: 10100,
    delivery: 200,
    total: 10300,
    paymentMethod: "Cash on Delivery",
  };

  const statusDates = {
    placed: "Mar 5, 10:30 AM",
    confirmed: "Mar 5, 11:15 AM",
    packed: "Mar 6, 09:00 AM",
    shipped: "Mar 7, 02:30 PM",
    outForDelivery: undefined,
    delivered: undefined,
  };

  const downloadInvoice = () => {
    const invoiceContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Invoice #${orderDetails.orderId}</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; color: #333; }
    .header { border-bottom: 3px solid #2563eb; padding-bottom: 20px; margin-bottom: 30px; }
    .header h1 { color: #2563eb; margin: 0; font-size: 32px; }
    .header p { margin: 5px 0; color: #666; }
    .info-section { display: flex; justify-content: space-between; margin-bottom: 30px; }
    .info-box { flex: 1; }
    .info-box h3 { color: #2563eb; margin-bottom: 10px; font-size: 16px; }
    .info-box p { margin: 5px 0; font-size: 14px; }
    .items-table { width: 100%; border-collapse: collapse; margin: 30px 0; }
    .items-table th { background: #2563eb; color: white; padding: 12px; text-align: left; }
    .items-table td { padding: 12px; border-bottom: 1px solid #e5e7eb; }
    .items-table tr:hover { background: #f9fafb; }
    .totals { float: right; width: 300px; margin-top: 20px; }
    .totals div { display: flex; justify-content: space-between; padding: 8px 0; }
    .totals .total-row { border-top: 2px solid #2563eb; font-weight: bold; font-size: 18px; color: #2563eb; }
    .footer { text-align: center; margin-top: 50px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #666; font-size: 12px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>INVOICE</h1>
    <p><strong>CleanHub Marketplace</strong></p>
    <p>Invoice #${orderDetails.orderId}</p>
    <p>Date: ${orderDetails.orderDate}</p>
  </div>

  <div class="info-section">
    <div class="info-box">
      <h3>Bill To:</h3>
      <p><strong>${orderDetails.customerName}</strong></p>
      <p>${orderDetails.phone}</p>
      <p>${orderDetails.address}</p>
    </div>
    <div class="info-box">
      <h3>Payment Method:</h3>
      <p>${orderDetails.paymentMethod}</p>
      <h3 style="margin-top: 15px;">Order Status:</h3>
      <p>${orderDetails.status.charAt(0).toUpperCase() + orderDetails.status.slice(1)}</p>
    </div>
  </div>

  <table class="items-table">
    <thead>
      <tr>
        <th>Item</th>
        <th>Quantity</th>
        <th>Price</th>
        <th>Total</th>
      </tr>
    </thead>
    <tbody>
      ${orderDetails.items
        .map(
          (item) => `
        <tr>
          <td><strong>${item.name}</strong></td>
          <td>${item.quantity}</td>
          <td>PKR ${item.price.toLocaleString()}</td>
          <td>PKR ${(item.price * item.quantity).toLocaleString()}</td>
        </tr>
      `,
        )
        .join("")}
    </tbody>
  </table>

  <div class="totals">
    <div>
      <span>Subtotal:</span>
      <span>PKR ${orderDetails.subtotal.toLocaleString()}</span>
    </div>
    <div>
      <span>Delivery Charges:</span>
      <span>PKR ${orderDetails.delivery}</span>
    </div>
    <div class="total-row">
      <span>Total Amount:</span>
      <span>PKR ${orderDetails.total.toLocaleString()}</span>
    </div>
  </div>

  <div class="footer">
    <p>Thank you for shopping with CleanHub Marketplace!</p>
    <p>For support, contact us at support@cleanhub.com | +92-300-1234567</p>
    <p>&copy; 2026 CleanHub. All rights reserved.</p>
  </div>
</body>
</html>
    `.trim();

    const blob = new Blob([invoiceContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Invoice-${orderDetails.orderId}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    alert(
      "Invoice downloaded successfully! You can open it in your browser and print it.",
    );
  };
  return (
    <>
      <div className="tracking-page">
        {/* Header */}
        <section className="tracking-header">
          <div className="tracking-header-container">
            <Link to="/markethomepage" className="back-link">
              <ArrowLeft className="back-icon" />
              Back to Marketplace
            </Link>
          </div>
        </section>

        <section className="tracking-content">
          <div className="tracking-content-container">
            {/* Order Header */}
            <div className="order-header">
              <div className="order-header-content">
                <div>
                  <h1 className="order-header-title">
                    Order #{orderDetails.orderId}
                  </h1>
                  <p className="order-header-date">
                    Placed on {orderDetails.orderDate}
                  </p>
                </div>
                <div className="order-header-status">
                  <span className="order-status-badge">
                    {orderDetails.status.charAt(0).toUpperCase() +
                      orderDetails.status.slice(1)}
                  </span>
                  <p className="order-header-delivery">
                    Estimated Delivery: {orderDetails.estimatedDelivery}
                  </p>
                </div>
              </div>
            </div>

            <div className="tracking-grid">
              {/* Order Timeline */}
              <div className="tracking-timeline">
                <OrderTimeline
                  currentStatus={orderDetails.status}
                  statusDates={statusDates}
                />

                {/* Order Items */}
                <div className="order-items-card">
                  <h2 className="order-items-title">
                    <Package className="order-items-icon" />
                    Order Items
                  </h2>

                  <div className="order-items-list">
                    {orderDetails.items.map((item) => (
                      <div key={item.id} className="order-item">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="order-item-image"
                        />
                        <div className="order-item-details">
                          <h3 className="order-item-name">{item.name}</h3>
                          <p className="order-item-quantity">
                            Quantity: {item.quantity}
                          </p>
                        </div>
                        <div className="order-item-price">
                          <p className="order-item-total">
                            PKR {(item.price * item.quantity).toLocaleString()}
                          </p>
                          <p className="order-item-each">
                            PKR {item.price.toLocaleString()} each
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Total */}
                  <div className="order-total">
                    <div className="order-total-row">
                      <span>Subtotal</span>
                      <span className="order-total-value">
                        PKR {orderDetails.subtotal.toLocaleString()}
                      </span>
                    </div>
                    <div className="order-total-row">
                      <span>Delivery Charges</span>
                      <span className="order-total-value">
                        PKR {orderDetails.delivery}
                      </span>
                    </div>
                    <div className="order-total-final">
                      <span className="order-total-label">Total Amount</span>
                      <span className="order-total-amount">
                        PKR {orderDetails.total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Information */}
              <div className="tracking-sidebar">
                {/* Delivery Address */}
                <div className="info-card">
                  <h3 className="info-card-title">
                    <MapPin className="info-card-icon" />
                    Delivery Address
                  </h3>
                  <div className="info-card-content">
                    <p className="info-card-name">
                      {orderDetails.customerName}
                    </p>
                    <p className="info-card-phone">
                      <Phone className="info-card-small-icon" />
                      {orderDetails.phone}
                    </p>
                    <p className="info-card-address">
                      <MapPin className="info-card-small-icon" />
                      {orderDetails.address}
                    </p>
                  </div>
                </div>

                {/* Payment Information */}
                <div className="info-card">
                  <h3 className="info-card-title">Payment Method</h3>
                  <div className="payment-method-card">
                    <p className="payment-method-name">
                      {orderDetails.paymentMethod}
                    </p>
                    <p className="payment-method-note">
                      Please keep exact change ready
                    </p>
                  </div>
                </div>

                {/* Need Help */}
                <div className="help-card">
                  <h3 className="help-card-title">Need Help?</h3>
                  <p className="help-card-text">
                    Have questions about your order? Our customer support team
                    is here to help.
                  </p>
                  <button className="help-card-button">
                    <Phone className="help-card-icon" />
                    <Link to="/contact">Contact Support</Link>
                  </button>
                </div>

                {/* Quick Actions */}
                <div className="actions-card">
                  <h3 className="actions-card-title">Quick Actions</h3>
                  <div className="actions-card-buttons">
                    <Link to="/markethomepage" className="actions-continue-btn">
                      Continue Shopping
                    </Link>
                    <button
                      onClick={downloadInvoice}
                      className="actions-invoice-btn"
                    >
                      Download Invoice
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export { OrderTrackingPage };
