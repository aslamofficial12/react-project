
"use client";

import { useState, useEffect } from "react";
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

  // Customer details
  const [customer, setCustomer] = useState(null);

  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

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

  // ===================================
  // Step 1: Get Customer Data
  // ===================================

  useEffect(() => {

    const responseData = localStorage.getItem("responseData");

    if (responseData) {

      try {

        const parsedData = JSON.parse(responseData);

        // Get customer object
        const customerData = parsedData.customer || parsedData;

        setCustomer(customerData);

        setFormData({
          firstName: customerData.firstName || "",
          lastName: customerData.lastName || "",
          email: customerData.email || "",
        });

        console.log("Customer Data:", customerData);

      } catch (error) {

        console.error("Response parsing error:", error);

      }

    }

  }, []);

  // ===================================
  // Step 2: Get Customer Address IDs
  // ===================================

  const addresses = customer?.addresses || [];

  const billingAddressIds = customer?.billingAddressIds || [];

  const shippingAddressIds = customer?.shippingAddressIds || [];

  console.log("Customer Address IDs:", addresses.map(
    (address) => address.id
  ));

  console.log("Billing Address IDs:", billingAddressIds);

  console.log("Shipping Address IDs:", shippingAddressIds);

  // ===================================
  // Step 3: Match Billing Address ID
  // ===================================

  const billingAddress = addresses.filter((address) =>

    billingAddressIds.includes(address.id)

  );

  console.log("Matched Billing Address:", billingAddress);

  // ===================================
  // Step 4: Match Shipping Address ID
  // ===================================

  const shippingAddress = addresses.filter((address) =>

    shippingAddressIds.includes(address.id)

  );

  console.log("Matched Shipping Address:", shippingAddress);

  // ===================================
  // Step 5: Check Billing & Shipping Same ID
  // ===================================

  const isSameAddress = billingAddressIds.some((id) =>

    shippingAddressIds.includes(id)

  );

  console.log("Billing and Shipping Same:", isSameAddress);

  // ===================================
  // Step 6: Check All Address IDs
  // ===================================

  const addressCheck = addresses.map((address) => ({

    id: address.id,

    isBilling: billingAddressIds.includes(address.id),

    isShipping: shippingAddressIds.includes(address.id),

  }));

  console.log("Address ID Check:", addressCheck);

  // ===================================
  // Step 7: Your Details Handlers
  // ===================================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

  };

  const handleSave = () => {

    const updatedCustomer = {
      ...customer,
      ...formData,
    };

    setCustomer(updatedCustomer);

    localStorage.setItem(
      "responseData",
      JSON.stringify(updatedCustomer)
    );

    console.log("Updated Customer:", updatedCustomer);

    setIsEditing(false);

  };

  const handleCancel = () => {

    setFormData({
      firstName: customer.firstName || "",
      lastName: customer.lastName || "",
      email: customer.email || "",
    });

    setIsEditing(false);

  };

  // ===================================
  // Step 8: Contact Preferences
  // ===================================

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

  // ===================================
  // Step 9: Address Component
  // ===================================

  const AddressDetails = ({ address }) => {

    if (!address) {

      return (
        <p className="detail-value">
          No address available.
        </p>
      );

    }

    return (

      <div className="address-details">

        <p>
          {address.firstName || ""} {address.lastName || ""}
        </p>

        <p>
          {address.streetNumber || ""} {address.streetName || ""}
        </p>

        <p>
          {address.additionalStreetInfo || ""}
        </p>

        <p>
          {address.city || ""} {address.postalCode || ""}
        </p>

        <p>
          {address.country || ""}
        </p>

        {address.phone && (
          <p>Phone: {address.phone}</p>
        )}

          {address.phone && (
          <p>Phone: {address.phone}</p>
        )}

        {address.pOBox && (
          <p>PO Box: {address.pOBox}</p>
        )}

        <p>Address ID: {address.id}</p>

      </div>

    );

  };

  // ===================================
  // Step 10: Loading
  // ===================================

  if (!customer) {

    return <p>Loading customer details...</p>;

  }

  // ===================================
  // Step 11: UI
  // ===================================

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
                    value={formData.firstName}
                    onChange={handleChange}
                  />

                ) : (

                  <p className="detail-value">
                    {customer.firstName}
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
                    {customer.lastName}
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
                    value={formData.email}
                    onChange={handleChange}
                  />

                ) : (

                  <p className="detail-value">
                    {customer.email}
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
                  onClick={() => setIsEditingPreferences(true)}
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
                      checked={preferenceFormData.emailNotifications}
                      onChange={handlePreferenceChange}
                    />

                    Email Notifications

                  </label>

                  <label>

                    <input
                      type="checkbox"
                      name="smsNotifications"
                      checked={preferenceFormData.smsNotifications}
                      onChange={handlePreferenceChange}
                    />

                    SMS Notifications

                  </label>

                  <label>

                    <input
                      type="checkbox"
                      name="promotionalUpdates"
                      checked={preferenceFormData.promotionalUpdates}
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
                    ? "Enabled" : "Disabled"}
                </p>

                <p>
                  SMS Notifications:{" "}
                  {contactPreferences.smsNotifications
                    ? "Enabled" : "Disabled"}
                </p>

                <p>
                  Promotional Updates:{" "}
                  {contactPreferences.promotionalUpdates
                    ? "Enabled" : "Disabled"}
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

            {billingAddress.length > 0 ? (

              billingAddress.map((address) => (

                <AddressDetails
                  key={address.id}
                  address={address}
                />

              ))

            ) : (

              <p className="detail-value">
                No matching billing address available.
              </p>

            )}

          </div>

          {/* Shipping Address */}

          <div className="account-card">

            <div className="card-heading">

              <h2>Shipping Address</h2>

              <button type="button">
                Manage Addresses
              </button>

            </div>

            {shippingAddress.length > 0 ? (

              shippingAddress.map((address) => (

                <AddressDetails
                  key={address.id}
                  address={address}
                />

              ))

            ) : (

              <p className="detail-value">
                No matching shipping address available.
              </p>

            )}

          </div>

          {/* Same Address Check */}

          <div className="account-card">

            <h2>Address Matching Status</h2>

            <p className="detail-value">

              {isSameAddress
                ? "Billing and Shipping addresses have the same ID."
                : "Billing and Shipping addresses have different IDs."}

            </p>

          </div>

        </section>

      </div>

    </main>

  );

}
