import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import "./AdminSettings.css"

const SettingsGeneralSchema = z.object({
  siteName: z.string().min(2, "Site name must be at least 2 characters"),
  tagline: z.string().min(5, "Tagline must be at least 5 characters"),
  contactEmail: z.string().email("Enter a valid contact email"),
  contactPhone: z.string().min(7, "Enter a valid phone number"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  currency: z.string().min(1, "Currency is required"),
  timezone: z.string().min(1, "Timezone is required"),
});

// ── Settings — Payments ──────────────────────────────────────────────────────
const SettingsPaymentSchema = z.object({
  serviceFeeRate: z
    .string()
    .regex(/^\d+(\.\d+)?$/, "Enter a valid percentage")
    .refine((v) => +v > 0 && +v <= 100, "Rate must be between 0 and 100"),
  minWithdrawal: z
    .string()
    .regex(/^\d+$/, "Must be a whole number")
    .refine((v) => +v >= 100, "Minimum withdrawal must be at least PKR 100"),
  payoutDelay: z
    .string()
    .regex(/^\d+$/, "Must be a whole number")
    .refine(
      (v) => +v >= 1 && +v <= 90,
      "Payout delay must be between 1 and 90 days",
    ),
});

const AdminSettings = () => {
  const settingsTabs = [
    "General",
    "Payments",
    "Notifications",
    "SEO",
    "Security",
    "Admin Accounts",
  ];

  const [activeTab, setActiveTab] = useState("General");
  const [saved, setSaved] = useState(false);

  // ── General form ─────────────────────────────────────────────────
  const generalForm = useForm({
    resolver: zodResolver(SettingsGeneralSchema),
    defaultValues: {
      siteName: "ServicePro Pakistan",
      tagline: "Pakistan's #1 Domestic Services Platform",
      contactEmail: "admin@servicepro.pk",
      contactPhone: "051-1234567",
      address: "Office 12, DHA, Lahore, Pakistan",
      currency: "PKR",
      timezone: "Asia/Karachi",
    },
  });

  // ── Payments form ─────────────────────────────────────────────────
  const paymentForm = useForm({
    resolver: zodResolver(SettingsPaymentSchema),
    defaultValues: {
      serviceFeeRate: "8",
      minWithdrawal: "1000",
      payoutDelay: "7",
    },
  });

  // ── Non-validated toggles ─────────────────────────────────────────
  const [maintenance, setMaintenance] = useState(false);

  const [payment, setPayment] = useState({
    easypaisa: true,
    jazzcash: true,
    bankTransfer: true,
    creditCard: false,
  });

  const [notifSettings, setNotifSettings] = useState({
    emailOnNewUser: true,
    emailOnNewJob: false,
    emailOnPayment: true,
    smsOnBooking: true,
    smsOnPayment: false,
    pushNotifications: true,
  });

  const [seo, setSeo] = useState({
    metaTitle: "ServicePro — Hire Maids, Cooks & More in Pakistan",
    metaDescription:
      "Find trusted domestic workers in Pakistan. Hire maids, cooks, drivers, and more through ServicePro.",
    googleAnalytics: "UA-XXXXXXXX-X",
    facebookPixel: "",
  });

  const [security, setSecurity] = useState({
    requireEmailVerification: true,
    requirePhoneVerification: false,
    autoBlockSuspicious: true,
    sessionTimeout: "30",
    maxLoginAttempts: "5",
    twoFactorAdmin: false,
  });

  const [admins, setAdmins] = useState([
    {
      id: 1,
      name: "Super Admin",
      email: "superadmin@servicepro.pk",
      role: "Super Admin",
      status: "active",
      lastLogin: "May 8, 2024",
    },
    {
      id: 2,
      name: "Content Manager",
      email: "content@servicepro.pk",
      role: "Content Admin",
      status: "active",
      lastLogin: "May 7, 2024",
    },
    {
      id: 3,
      name: "Finance Admin",
      email: "finance@servicepro.pk",
      role: "Finance Admin",
      status: "active",
      lastLogin: "May 6, 2024",
    },
  ]);

  // ── Save handler — validates the active tab's form only ───────────
  const handleSave = () => {
    if (activeTab === "General") {
      generalForm.handleSubmit((data) => {
        // TODO: Backend — PUT /api/admin/settings { general: data }
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      })();
    } else if (activeTab === "Payments") {
      paymentForm.handleSubmit((data) => {
        // TODO: Backend — PUT /api/admin/settings { payments: data }
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      })();
    } else {
      // TODO: Backend — PUT /api/admin/settings (other tabs)
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  const gErr = generalForm.formState.errors;
  const pErr = paymentForm.formState.errors;
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Settings</div>
          <div className="page-subtitle">
            Configure platform settings and preferences
          </div>
        </div>
        <button className="btn btn-primary" onClick={handleSave}>
          {saved ? "✅ Saved!" : "Save Changes"}
        </button>
      </div>

      <div style={{ display: "flex", gap: 20 }}>
        <div className="settings-sidebar card">
          {settingsTabs.map((tab) => (
            <button
              key={tab}
              className={`settings-tab-btn ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {
                {
                  General: "⚙️",
                  Payments: "💳",
                  Notifications: "🔔",
                  SEO: "🔍",
                  Security: "🔒",
                  "Admin Accounts": "👤",
                }[tab]
              }{" "}
              {tab}
            </button>
          ))}
        </div>

        <div className="settings-content card">
          {/* ── GENERAL ─────────────────────────────────────────── */}
          {activeTab === "General" && (
            <div>
              <div className="settings-section-title">General Settings</div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                }}
              >
                <div className="form-group">
                  <label className="form-label">Site Name *</label>
                  <input
                    className={`form-control${gErr.siteName ? " input-error" : ""}`}
                    {...generalForm.register("siteName")}
                  />
                  {gErr.siteName && (
                    <span className="field-error">{gErr.siteName.message}</span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Tagline *</label>
                  <input
                    className={`form-control${gErr.tagline ? " input-error" : ""}`}
                    {...generalForm.register("tagline")}
                  />
                  {gErr.tagline && (
                    <span className="field-error">{gErr.tagline.message}</span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Contact Email *</label>
                  <input
                    type="email"
                    className={`form-control${gErr.contactEmail ? " input-error" : ""}`}
                    {...generalForm.register("contactEmail")}
                  />
                  {gErr.contactEmail && (
                    <span className="field-error">
                      {gErr.contactEmail.message}
                    </span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Contact Phone *</label>
                  <input
                    className={`form-control${gErr.contactPhone ? " input-error" : ""}`}
                    {...generalForm.register("contactPhone")}
                  />
                  {gErr.contactPhone && (
                    <span className="field-error">
                      {gErr.contactPhone.message}
                    </span>
                  )}
                </div>
                <div className="form-group" style={{ gridColumn: "1 / 3" }}>
                  <label className="form-label">Address *</label>
                  <input
                    className={`form-control${gErr.address ? " input-error" : ""}`}
                    {...generalForm.register("address")}
                  />
                  {gErr.address && (
                    <span className="field-error">{gErr.address.message}</span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Default Currency</label>
                  <select
                    className="form-control"
                    {...generalForm.register("currency")}
                  >
                    <option>PKR</option>
                    <option>USD</option>
                    <option>GBP</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Timezone</label>
                  <select
                    className="form-control"
                    {...generalForm.register("timezone")}
                  >
                    <option>Asia/Karachi</option>
                    <option>UTC</option>
                  </select>
                </div>
              </div>
              <div className="settings-toggle-row">
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>
                    Maintenance Mode
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                    Put the site in maintenance mode. Only admins can access.
                  </div>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={maintenance}
                    onChange={(e) => setMaintenance(e.target.checked)}
                  />
                  <span className="toggle-slider" />
                </label>
              </div>
            </div>
          )}

          {/* ── PAYMENTS ─────────────────────────────────────────── */}
          {activeTab === "Payments" && (
            <div>
              <div className="settings-section-title">Payment Settings</div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                  marginBottom: 20,
                }}
              >
                <div className="form-group">
                  <label className="form-label">Service Fee Rate (%) *</label>
                  <input
                    type="number"
                    className={`form-control${pErr.serviceFeeRate ? " input-error" : ""}`}
                    {...paymentForm.register("serviceFeeRate")}
                  />
                  {pErr.serviceFeeRate && (
                    <span className="field-error">
                      {pErr.serviceFeeRate.message}
                    </span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">
                    Minimum Withdrawal (PKR) *
                  </label>
                  <input
                    type="number"
                    className={`form-control${pErr.minWithdrawal ? " input-error" : ""}`}
                    {...paymentForm.register("minWithdrawal")}
                  />
                  {pErr.minWithdrawal && (
                    <span className="field-error">
                      {pErr.minWithdrawal.message}
                    </span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Payout Delay (days) *</label>
                  <input
                    type="number"
                    className={`form-control${pErr.payoutDelay ? " input-error" : ""}`}
                    {...paymentForm.register("payoutDelay")}
                  />
                  {pErr.payoutDelay && (
                    <span className="field-error">
                      {pErr.payoutDelay.message}
                    </span>
                  )}
                </div>
              </div>
              <div
                className="settings-section-title"
                style={{ fontSize: 13, marginBottom: 12 }}
              >
                Payment Methods
              </div>
              {[
                {
                  key: "easypaisa",
                  label: "EasyPaisa",
                  desc: "Accept EasyPaisa payments",
                },
                {
                  key: "jazzcash",
                  label: "JazzCash",
                  desc: "Accept JazzCash payments",
                },
                {
                  key: "bankTransfer",
                  label: "Bank Transfer",
                  desc: "Accept direct bank transfers",
                },
                {
                  key: "creditCard",
                  label: "Credit/Debit Card",
                  desc: "Accept card payments (requires Stripe integration)",
                },
              ].map((pm) => (
                <div key={pm.key} className="settings-toggle-row">
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>
                      {pm.label}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                      {pm.desc}
                    </div>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={payment[pm.key]}
                      onChange={(e) =>
                        setPayment({ ...payment, [pm.key]: e.target.checked })
                      }
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
              ))}
            </div>
          )}

          {/* ── NOTIFICATIONS ───────────────────────────────────── */}
          {activeTab === "Notifications" && (
            <div>
              <div className="settings-section-title">
                Notification Settings
              </div>
              {[
                {
                  key: "emailOnNewUser",
                  label: "Email on New Registration",
                  desc: "Send email to admin when a new user registers",
                },
                {
                  key: "emailOnNewJob",
                  label: "Email on New Job Post",
                  desc: "Send email to admin when a job is posted",
                },
                {
                  key: "emailOnPayment",
                  label: "Email on Payment",
                  desc: "Send email to admin when a payment is made",
                },
                {
                  key: "smsOnBooking",
                  label: "SMS on Booking",
                  desc: "Send SMS to admin on new service booking",
                },
                {
                  key: "smsOnPayment",
                  label: "SMS on Payment",
                  desc: "Send SMS to admin on payment completion",
                },
                {
                  key: "pushNotifications",
                  label: "Push Notifications",
                  desc: "Enable browser push notifications for admin",
                },
              ].map((n) => (
                <div key={n.key} className="settings-toggle-row">
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>
                      {n.label}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                      {n.desc}
                    </div>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notifSettings[n.key]}
                      onChange={(e) =>
                        setNotifSettings({
                          ...notifSettings,
                          [n.key]: e.target.checked,
                        })
                      }
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
              ))}
            </div>
          )}

          {/* ── SEO ──────────────────────────────────────────────── */}
          {activeTab === "SEO" && (
            <div>
              <div className="settings-section-title">SEO Settings</div>
              <div className="form-group">
                <label className="form-label">Meta Title</label>
                <input
                  className="form-control"
                  value={seo.metaTitle}
                  onChange={(e) =>
                    setSeo({ ...seo, metaTitle: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label className="form-label">Meta Description</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={seo.metaDescription}
                  onChange={(e) =>
                    setSeo({ ...seo, metaDescription: e.target.value })
                  }
                  style={{ resize: "vertical" }}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Google Analytics ID</label>
                <input
                  className="form-control"
                  value={seo.googleAnalytics}
                  onChange={(e) =>
                    setSeo({ ...seo, googleAnalytics: e.target.value })
                  }
                  placeholder="UA-XXXXXXXX-X"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Facebook Pixel ID</label>
                <input
                  className="form-control"
                  value={seo.facebookPixel}
                  onChange={(e) =>
                    setSeo({ ...seo, facebookPixel: e.target.value })
                  }
                  placeholder="Enter pixel ID"
                />
              </div>
            </div>
          )}

          {/* ── SECURITY ─────────────────────────────────────────── */}
          {activeTab === "Security" && (
            <div>
              <div className="settings-section-title">Security Settings</div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                  marginBottom: 20,
                }}
              >
                <div className="form-group">
                  <label className="form-label">
                    Session Timeout (minutes)
                  </label>
                  <input
                    className="form-control"
                    type="number"
                    value={security.sessionTimeout}
                    onChange={(e) =>
                      setSecurity({
                        ...security,
                        sessionTimeout: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Max Login Attempts</label>
                  <input
                    className="form-control"
                    type="number"
                    value={security.maxLoginAttempts}
                    onChange={(e) =>
                      setSecurity({
                        ...security,
                        maxLoginAttempts: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
              {[
                {
                  key: "requireEmailVerification",
                  label: "Require Email Verification",
                  desc: "Users must verify email before accessing account",
                },
                {
                  key: "requirePhoneVerification",
                  label: "Require Phone Verification",
                  desc: "Users must verify phone number via SMS OTP",
                },
                {
                  key: "autoBlockSuspicious",
                  label: "Auto-Block Suspicious Activity",
                  desc: "Automatically block accounts with suspicious login activity",
                },
                {
                  key: "twoFactorAdmin",
                  label: "2FA for Admin Accounts",
                  desc: "Require two-factor authentication for all admin logins",
                },
              ].map((s) => (
                <div key={s.key} className="settings-toggle-row">
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>
                      {s.label}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                      {s.desc}
                    </div>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={security[s.key]}
                      onChange={(e) =>
                        setSecurity({ ...security, [s.key]: e.target.checked })
                      }
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
              ))}
            </div>
          )}

          {/* ── ADMIN ACCOUNTS ───────────────────────────────────── */}
          {activeTab === "Admin Accounts" && (
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 16,
                }}
              >
                <div
                  className="settings-section-title"
                  style={{ marginBottom: 0 }}
                >
                  Admin Accounts
                </div>
                {/* TODO: Backend — POST /api/admin/admins */}
                <button className="btn btn-primary btn-sm">+ Add Admin</button>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Last Login</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {admins.map((a) => (
                    <tr key={a.id}>
                      <td style={{ fontWeight: 600 }}>{a.name}</td>
                      <td>{a.email}</td>
                      <td>
                        <span className="badge badge-purple">{a.role}</span>
                      </td>
                      <td>{a.lastLogin}</td>
                      <td>
                        <span className="badge badge-success">{a.status}</span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button className="icon-btn edit">✏️</button>
                          {a.id !== 1 && (
                            <button
                              className="icon-btn delete"
                              onClick={() =>
                                setAdmins(admins.filter((ad) => ad.id !== a.id))
                              }
                            >
                              🗑
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export { AdminSettings };
