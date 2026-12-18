
"use client";

import { useState } from "react";
import "./myaccount.css";

export default function MyAccountPage() {
  const sidebarItems = [
    "Account Preferences",
    "Account Security",
    "Your Orders",
    "Store Credit",
    "Contact Preferences",
    "My Quotes",
    "My Subscription Profiles",
    "Gifted Subscription",
    "Your Addresses",
    "Logout",
  ];

  // Your Details
  const [isEditing, setIsEditing] = useState(false);

  const [userDetails, setUserDetails] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
  });

  const [formData, setFormData] = useState(userDetails);

  const username = localStorage.getItem("username");
  const email = localStorage.getItem("email");
  console.log("email name is :",email);
  console.log("username is :",username);

  // Contact Preferences
  const [isEditingPreferences, setIsEditingPreferences] =
    useState(false);

  const [contactPreferences, setContactPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    promotionalUpdates: true,
  });

  const [preferenceFormData, setPreferenceFormData] =
    useState(contactPreferences);

  // Your Details handlers
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    setUserDetails(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(userDetails);
    setIsEditing(false);
  };

  // Contact Preferences handlers
  const handlePreferenceChange = (e) => {
    const { name, checked } = e.target;

    setPreferenceFormData((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handlePreferenceSave = () => {
    setContactPreferences(preferenceFormData);
    setIsEditingPreferences(false);
  };

  const handlePreferenceCancel = () => {
    setPreferenceFormData(contactPreferences);
    setIsEditingPreferences(false);
  };

  return (
    <main className="my-account">
      <div className="account-container">

        {/* Sidebar */}
        <aside className="account-sidebar">
          <h2>My Account</h2>

          <nav>
            {sidebarItems.map((item) => (
              <button
                key={item}
                className={
                  item === "Account Preferences"
                    ? "sidebar-link active"
                    : "sidebar-link"
                }
                type="button"
              >
                {item}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <section className="account-content">

          <h1>Account Preferences</h1>

          {/* Your Details */}
          <div className="account-card">
            <div className="card-heading">
              <h2>Your Details</h2>

              {!isEditing && (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                >
                  Edit
                </button>
              )}
            </div>

            <div className="details-grid">

              <div>
                <p className="detail-label">First Name</p>

                {isEditing ? (
                  <input
                    className="account-input"
                    name="firstName"
                    value={username}
                    onChange={handleChange}
                  />
                ) : (
                  <p className="detail-value">
                    {username}
                  </p>
                )}
              </div>

              <div>
                <p className="detail-label">Last Name</p>

                {isEditing ? (
                  <input
                    className="account-input"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                ) : (
                  <p className="detail-value">
                    {userDetails.lastName}
                  </p>
                )}
              </div>

              <div>
                <p className="detail-label">Email Address</p>

                {isEditing ? (
                  <input
                    className="account-input"
                    type="email"
                    name="email"
                    value={email}
                    onChange={handleChange}
                  />
                ) : (
                  <p className="detail-value">
                    {email}
                  </p>
                )}
              </div>

              <div>
                <p className="detail-label">Password</p>
                <p className="detail-value">********</p>

                <button
                  className="text-button"
                  type="button"
                >
                  Change Password
                </button>
              </div>

            </div>

            {isEditing && (
              <div className="edit-actions">
                <button
                  className="save-button"
                  type="button"
                  onClick={handleSave}
                >
                  Save Changes
                </button>

                <button
                  className="cancel-button"
                  type="button"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          {/* Contact Preferences */}
          <div className="account-card">

            <div className="card-heading">
              <h2>Contact Preferences</h2>

              {!isEditingPreferences && (
                <button
                  type="button"
                  onClick={() =>
                    setIsEditingPreferences(true)
                  }
                >
                  Edit
                </button>
              )}
            </div>

            {isEditingPreferences ? (
              <>
                <div className="preference-options">

                  <label>
                    <input
                      type="checkbox"
                      name="emailNotifications"
                      checked={
                        preferenceFormData.emailNotifications
                      }
                      onChange={handlePreferenceChange}
                    />
                    Email Notifications
                  </label>

                  <label>
                    <input
                      type="checkbox"
                      name="smsNotifications"
                      checked={
                        preferenceFormData.smsNotifications
                      }
                      onChange={handlePreferenceChange}
                    />
                    SMS Notifications
                  </label>

                  <label>
                    <input
                      type="checkbox"
                      name="promotionalUpdates"
                      checked={
                        preferenceFormData.promotionalUpdates
                      }
                      onChange={handlePreferenceChange}
                    />
                    Promotional Updates
                  </label>

                </div>

                <div className="edit-actions">
                  <button
                    className="save-button"
                    type="button"
                    onClick={handlePreferenceSave}
                  >
                    Save Changes
                  </button>

                  <button
                    className="cancel-button"
                    type="button"
                    onClick={handlePreferenceCancel}
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <div className="preference-options">

                <p>
                  Email Notifications:{" "}
                  {contactPreferences.emailNotifications
                    ? "Enabled"
                    : "Disabled"}
                </p>

                <p>
                  SMS Notifications:{" "}
                  {contactPreferences.smsNotifications
                    ? "Enabled"
                    : "Disabled"}
                </p>

                <p>
                  Promotional Updates:{" "}
                  {contactPreferences.promotionalUpdates
                    ? "Enabled"
                    : "Disabled"}
                </p>

              </div>
            )}
          </div>

          {/* Billing Address */}
          <div className="account-card">
            <div className="card-heading">
              <h2>Billing Address</h2>

              <button type="button">
                Manage Addresses
              </button>
            </div>

            <p className="detail-value">
              No billing address available.
            </p>
          </div>

          {/* Shipping Address */}
          <div className="account-card">
            <div className="card-heading">
              <h2>Shipping Address</h2>

              <button type="button">
                Manage Addresses
              </button>
            </div>

            <p className="detail-value">
              No shipping address available.
            </p>
          </div>

        </section>
      </div>
    </main>
  );
}
