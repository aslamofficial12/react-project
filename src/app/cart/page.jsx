
"use client";
import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import "./style.css";

export default function CartPage({
    onApplyCoupon,
    onCheckout,
    onCalculateShipping
}) {

    const {
        cartItems,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartId,
        version,
        updateCartDetails
    } = useCart();

    // Existing states
    const [coupon, setCoupon] = useState("");
    const [country, setCountry] = useState("Australia");
    const [province, setProvince] = useState("");
    const [postcode, setPostcode] = useState("");
    const [removing, setRemoving] = useState(null);

    // New states for pending cart updates
    const [pendingUpdates, setPendingUpdates] = useState({});
    const [isUpdatingCart, setIsUpdatingCart] = useState(false);

    // Check whether any quantity has changed
    const hasPendingUpdates = Object.keys(pendingUpdates).length > 0;

    // Calculate subtotal
    const subtotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.price) * Number(item.quantity),
        0
    );

    // Calculate total items
    const totalItems = cartItems.reduce(
        (total, item) => total + Number(item.quantity),
        0
    );

    // Price formatting
    const formatPrice = (price) =>
        `$${Number(price).toFixed(2)}`;


    // =========================================
    // STEP 1: HANDLE QUANTITY CHANGE
    // Frontend only - No API call
    // =========================================

    const handleQuantityChange = (item, newQuantity) => {

        if (newQuantity < 1 || isUpdatingCart) return;

        // Update frontend cart quantity
        updateQuantity(item.id, newQuantity);

        // Store pending changes
        setPendingUpdates((prev) => {

            const existing = prev[item.id];

            const originalQuantity = existing
                ? existing.originalQuantity
                : Number(item.quantity);

            // If quantity returns to original value,
            // remove it from pending updates
            if (newQuantity === originalQuantity) {

                const updated = { ...prev };

                delete updated[item.id];

                return updated;
            }

            return {
                ...prev,
                [item.id]: {
                    originalQuantity,
                    quantity: newQuantity,
                    lineItemId: item.lineItemId
                }
            };
        });
    };


    // =========================================
    // STEP 2: UPDATE CART API
    // API call only when Update Cart is clicked
    // =========================================

    const handleUpdateCart = async () => {

        const pendingItems = Object.entries(pendingUpdates);

        if (pendingItems.length === 0) return;

        try {

            if (
                !cartId ||
                version === null ||
                version === undefined
            ) {
                throw new Error("Cart details are missing");
            }

            setIsUpdatingCart(true);

            // Current backend version
            let currentVersion = Number(version);

            // Update products one by one
            for (const [itemId, item] of pendingItems) {

                if (!item.lineItemId) {
                    throw new Error(
                        `LineItem ID missing for product ${itemId}`
                    );
                }

                console.log("===== UPDATE CART REQUEST =====");

                console.log("Cart ID:", cartId);
                console.log("Line Item ID:", item.lineItemId);
                console.log("Current Version:", currentVersion);
                console.log("New Quantity:", item.quantity);

                console.log("===============================");

                // Call Next.js API route
                const response = await fetch("/api/update-cart", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        cartId: cartId,
                        lineItemId: item.lineItemId,
                        version: currentVersion,
                        quantity: item.quantity
                    })
                });

                const responseText = await response.text();

                let data = {};

                try {
                    data = responseText
                        ? JSON.parse(responseText)
                        : {};
                } catch {
                    data = { message: responseText };
                }

                console.log("Update Status:", response.status);
                console.log("Update Response:", data);

                // Check API success
                if (!response.ok) {
                    throw new Error(
                        data.message || "Unable to update cart"
                    );
                }

                // Get latest backend version
                const latestVersion = Number(data.version);

                if (!Number.isFinite(latestVersion)) {
                    throw new Error(
                        "Latest version missing in response"
                    );
                }

                // Update current version for next product
                currentVersion = latestVersion;

                // Save latest version in CartContext
                updateCartDetails(
                    cartId,
                    item.lineItemId,
                    latestVersion
                );

                console.log(
                    "Latest Cart Version:",
                    latestVersion
                );

                // Remove successfully updated product
                // from pending updates
                setPendingUpdates((prev) => {

                    const updated = { ...prev };

                    delete updated[itemId];

                    return updated;
                });
            }

            alert("Cart updated successfully!");

        } catch (error) {

            console.error("Update Cart Error:", error);

            alert(error.message);

        } finally {

            setIsUpdatingCart(false);
        }
    };


    // =========================================
    // STEP 3: REMOVE PRODUCT
    // =========================================

    const handleRemoveProduct = async (item) => {

        // Do not remove while quantity changes are pending
        if (hasPendingUpdates || isUpdatingCart) {
            alert("Please update cart details before removing products.");
            return;
        }

        try {

            setRemoving(item.id);

            // Validate cart details
            if (
                !cartId ||
                !item.lineItemId ||
                version === null ||
                version === undefined
            ) {
                throw new Error("Cart details are missing");
            }

            console.log("===== BEFORE PRODUCT REMOVE =====");

            console.log("Product Name:", item.name);
            console.log("Product ID:", item.id);
            console.log("Item LineItem ID:", item.lineItemId);
            console.log("Cart ID:", cartId);
            console.log("Version:", version);

            console.log("=================================");

            // Call Remove Product API
            const response = await fetch("/api/remove-product", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    cartId: cartId,
                    lineItemId: item.lineItemId,
                    version: version,
                    quantity: item.quantity
                })
            });

            // Read response
            const responseText = await response.text();

            console.log("Remove Status:", response.status);
            console.log("Remove Response:", responseText);

            let data = {};

            try {
                data = responseText
                    ? JSON.parse(responseText)
                    : {};
            } catch {
                data = { message: responseText };
            }

            if (!response.ok) {
                throw new Error(
                    data.message || `Remove failed: ${response.status}`
                );
            }

            // Get latest version
            const latestVersion = Number(data.version);

            if (!Number.isFinite(latestVersion)) {
                throw new Error("Updated version missing in response");
            }

            // Update CartContext
            updateCartDetails(
                cartId,
                null,
                latestVersion
            );

            console.log("Latest Version:", latestVersion);

            // Remove product from frontend
            removeFromCart(item.id);

            console.log("Product removed successfully!");

        } catch (error) {

            console.error("Remove Product Error:", error.message);

            alert(error.message);

        } finally {

            setRemoving(null);
        }
    };


    // =========================================
    // STEP 4: CLEAR CART
    // =========================================

    const handleClearCart = async () => {

        // Prevent clearing while changes are pending
        if (hasPendingUpdates || isUpdatingCart) {
            alert("Please update cart details before clearing the cart.");
            return;
        }

        try {

            if (
                !cartId ||
                version === null ||
                version === undefined
            ) {
                throw new Error("Cart details are missing");
            }

            // Copy current cart products
            const products = [...cartItems];

            // Current backend version
            let currentVersion = Number(version);

            // Sequential remove
            for (const item of products) {

                if (!item.lineItemId) {
                    throw new Error(
                        `LineItem ID missing for ${item.name}`
                    );
                }

                const response = await fetch("/api/remove-product", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        cartId: cartId,
                        lineItemId: item.lineItemId,
                        version: currentVersion,
                        quantity: item.quantity
                    })
                });

                const responseText = await response.text();

                let data = {};

                try {
                    data = responseText
                        ? JSON.parse(responseText)
                        : {};
                } catch {
                    data = { message: responseText };
                }

                if (!response.ok) {
                    throw new Error(
                        data.message || `Remove failed: ${response.status}`
                    );
                }

                const latestVersion = Number(data.version);

                if (!Number.isFinite(latestVersion)) {
                    throw new Error("Latest version missing");
                }

                // Next request uses latest version
                currentVersion = latestVersion;

                // Save latest version
                updateCartDetails(
                    cartId,
                    null,
                    currentVersion
                );

                console.log(
                    "Removed:",
                    item.name,
                    "Latest Version:",
                    currentVersion
                );
            }

            // Clear frontend cart after all API calls succeed
            clearCart();

            console.log("All products removed successfully!");

        } catch (error) {

            console.error("Bulk Remove Error:", error.message);

            alert(error.message);
        }
    };


    // =========================================
    // STEP 5: PROCEED TO CHECKOUT
    // =========================================

    const handleProceedToCheckout = () => {

        // Check pending quantity changes
        if (hasPendingUpdates) {

            alert(
                "Please update cart details before proceeding to checkout."
            );

            return;
        }

        // Prevent checkout during API request
        if (isUpdatingCart) {
            return;
        }

        // Allow checkout
        onCheckout?.();
    };


    // =========================================
    // RETURN JSX
    // =========================================

    return (

        <div className="shopping-cart-page">

            <h1 className="shopping-cart-title">
                Shopping Cart
            </h1>

            <div className="cart-main-layout">

                {/* LEFT SIDE - CART PRODUCTS */}

                <div className="cart-products-section">

                    <div className="cart-table-header">
                        <span>PRODUCT</span>
                        <span>QUANTITY</span>
                        <span>SUBTOTAL</span>
                        <span>REMOVE</span>
                    </div>


                    {/* EMPTY CART */}

                    {cartItems.length === 0 ? (

                        <p className="empty-cart">
                            Your shopping cart is empty.
                        </p>

                    ) : (

                        cartItems.map((item) => (

                            <div
                                className="cart-product-row"
                                key={item.id}
                            >

                                {/* PRODUCT IMAGE AND DETAILS */}

                                <div className="cart-product-info">

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="cart-product-image"
                                    />

                                    <div className="cart-product-details">

                                        <h3>{item.name}</h3>

                                        {item.description && (
                                            <p>{item.description}</p>
                                        )}

                                        <strong>
                                            {formatPrice(item.price)}
                                        </strong>

                                    </div>

                                </div>


                                {/* QUANTITY INCREASE AND DECREASE */}

                                <div className="cart-quantity">

                                    {/* MINUS BUTTON */}

                                    <button
                                        onClick={() =>
                                            handleQuantityChange(
                                                item,
                                                Number(item.quantity) - 1
                                            )
                                        }
                                        disabled={
                                            item.quantity <= 1 ||
                                            isUpdatingCart
                                        }
                                        aria-label="Decrease quantity"
                                    >
                                        -
                                    </button>

                                    {/* CURRENT QUANTITY */}

                                    <span>{item.quantity}</span>

                                    {/* PLUS BUTTON */}

                                    <button
                                        onClick={() =>
                                            handleQuantityChange(
                                                item,
                                                Number(item.quantity) + 1
                                            )
                                        }
                                        disabled={isUpdatingCart}
                                        aria-label="Increase quantity"
                                    >
                                        +
                                    </button>

                                </div>


                                {/* PRODUCT SUBTOTAL */}

                                <div className="cart-item-subtotal">

                                    {formatPrice(
                                        Number(item.price) *
                                        Number(item.quantity)
                                    )}

                                </div>


                                {/* REMOVE PRODUCT BUTTON */}

                                <button
                                    className="cart-remove-btn"
                                    onClick={() =>
                                        handleRemoveProduct(item)
                                    }
                                    disabled={
                                        removing === item.id ||
                                        hasPendingUpdates ||
                                        isUpdatingCart
                                    }
                                    aria-label={`Remove ${item.name}`}
                                >
                                    {removing === item.id
                                        ? "..."
                                        : <span>▣</span>}
                                </button>

                            </div>

                        ))
                    )}


                    {/* CART ACTION BUTTONS */}

                    <div className="cart-action-buttons">

                        {/* CLEAR SHOPPING CART */}

                        <button
                            className="cart-outline-btn"
                            onClick={handleClearCart}
                            disabled={
                                hasPendingUpdates ||
                                isUpdatingCart ||
                                cartItems.length === 0
                            }
                        >
                            Clear Shopping Cart
                        </button>


                        {/* UPDATE CART */}

                        <button
                            className="cart-outline-btn"
                            onClick={handleUpdateCart}
                            disabled={
                                !hasPendingUpdates ||
                                isUpdatingCart
                            }
                        >
                            {isUpdatingCart
                                ? "Updating..."
                                : "Update Cart"}
                        </button>

                    </div>


                    {/* PENDING UPDATE MESSAGE */}

                    {hasPendingUpdates && (

                        <p className="cart-update-message">
                            You have unsaved quantity changes.
                            Please click Update Cart before checkout.
                        </p>

                    )}

                </div>


                {/* RIGHT SIDE - CART SUMMARY */}

                <aside className="cart-summary-section">

                    <h2>Summary</h2>

                    <div className="summary-row">

                        <span>Sub Total</span>

                        <span>{formatPrice(subtotal)}</span>

                    </div>

                    <div className="summary-row">

                        <span>Shipping</span>

                        <span className="summary-muted">
                            Enter post code to calculate
                        </span>

                    </div>

                    <div className="summary-row">

                        <span>GST</span>

                        <span>$0.00</span>

                    </div>

                    <div className="summary-total">

                        <strong>Shopping Cart Total</strong>

                        <strong>{formatPrice(subtotal)}</strong>

                    </div>


                    {/* CHECKOUT BUTTON */}

                    <button
                        className="checkout-btn"
                        onClick={handleProceedToCheckout}
                        disabled={isUpdatingCart}
                    >
                        Proceed to checkout
                    </button>

                    <p className="checkout-note">
                        Congrats! You get free shipping.
                    </p>


                    {/* COUPON SECTION */}

                    <div className="coupon-section">

                        <h3>Apply Discount Code ?</h3>

                        <p>
                            If you have a coupon or discount code
                            enter it below.
                        </p>

                        <div className="coupon-input-group">

                            <input
                                type="text"
                                placeholder="Enter Discount Code"
                                value={coupon}
                                onChange={(e) =>
                                    setCoupon(e.target.value)
                                }
                            />

                            <button
                                onClick={() =>
                                    onApplyCoupon?.(coupon)
                                }
                            >
                                Apply
                            </button>

                        </div>

                    </div>

                </aside>

            </div>


            {/* SHIPPING CALCULATOR */}

            <section className="shipping-calculator">

                <h2>SHIPPING CALCULATOR</h2>

                <p>
                    Enter your post code to calculate.
                </p>


                {/* COUNTRY DROPDOWN */}

                <div className="shipping-field">

                    <label>Country</label>

                    <select
                        value={country}
                        onChange={(e) =>
                            setCountry(e.target.value)
                        }
                    >
                        <option value="Australia">Australia</option>
                        <option value="India">India</option>
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                    </select>

                </div>


                {/* PROVINCE DROPDOWN */}

                <div className="shipping-field">

                    <label>State/Province</label>

                    <select
                        value={province}
                        onChange={(e) =>
                            setProvince(e.target.value)
                        }
                    >

                        <option value="">
                            Please select a region, state or province.
                        </option>

                        <option value="New South Wales">
                            New South Wales
                        </option>

                        <option value="Victoria">
                            Victoria
                        </option>

                        <option value="Queensland">
                            Queensland
                        </option>

                        <option value="Tamil Nadu">
                            Tamil Nadu
                        </option>

                    </select>

                </div>


                {/* POSTCODE INPUT */}

                <div className="shipping-field">

                    <label>Zip/Postal Code</label>

                    <input
                        type="text"
                        placeholder="Post code"
                        value={postcode}
                        onChange={(e) =>
                            setPostcode(e.target.value)
                        }
                    />

                </div>


                {/* SHIPPING CALCULATE BUTTON */}

                <button
                    className="shipping-calculate-btn"
                    onClick={() =>
                        onCalculateShipping?.({
                            country,
                            province,
                            postcode
                        })
                    }
                >
                    Calculate Shipping
                </button>

            </section>

        </div>
    );
}
