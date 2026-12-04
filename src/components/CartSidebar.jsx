
"use client";

import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import "./CartSidebar.css";
import { useRouter } from "next/navigation";

export default function CartSidebar() {

    const {
        cartItems,
        isCartOpen,
        setIsCartOpen,
        removeFromCart,
        updateQuantity,
        totalItems,
        subtotal,
        cartId,
        lineItemId,
        version,
        updateCartDetails
    } = useCart();

    const handleUpdateQuantity = async (item, newQuantity) => {
  try {
    if (newQuantity < 1) return;

    const response = await fetch("/api/update-cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        cartId: cartId,
        lineItemId: item.lineItemId,
        version: version,
        quantity: newQuantity,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Update Cart Failed:", data);
      alert(data.message || "Unable to update quantity");
      return;
    }

    // Backend return panna latest version save pannuvom
    updateCartDetails(cartId, item.lineItemId, data.version);

    // UI quantity-ah update pannuvom
    updateQuantity(item.id, newQuantity);

    console.log("Updated Cart Version:", data.version);
  } catch (error) {
    console.error("Update Quantity Error:", error);
  }
};

    const router = useRouter();

    // Which product is currently being removed
    const [removing, setRemoving] = useState(null);


    // Remove Product API function
    const handleRemoveProduct = async (item) => {

        try {

            setRemoving(item.id);

            // STEP 1: Check required cart details
            if (
                !cartId ||
                !item.lineItemId ||
                version === null ||
                version === undefined
            ) {
                throw new Error("Cart details are missing");
            }


            // Before removing product - Debug
            console.log("===== BEFORE PRODUCT REMOVE =====");

            console.log("Product Name:", item.name);
            console.log("Product ID:", item.id);
            console.log("Line Item ID:", lineItemId);
            console.log("Cart ID:", cartId);
            console.log("Version:", version);

            console.log("=================================");

            console.log("aslam lineItem Id :", lineItemId);


            // STEP 2: Call Remove Product API
            const response = await fetch("/api/remove-product", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    cartId: cartId,
                    lineItemId: item.lineItemId,
                    version: version,
                    quantity: item.quantity,
                }),
            });


            // STEP 3: Read API response
            const responseText = await response.text();

            console.log("Remove Product Status:", response.status);
            console.log("Remove Product Response:", responseText);


            // STEP 4: Convert response into JSON
            let data = {};

            try {
                data = responseText ? JSON.parse(responseText) : {};
            } catch {
                data = { message: responseText };
            }


            // STEP 5: Check API success
            if (!response.ok) {
                throw new Error(
                    data.message || `Remove failed: ${response.status}`
                );
            }


            // STEP 6: Get latest version from backend
            const latestVersion = Number(data.version);

            if (!Number.isFinite(latestVersion)) {
                throw new Error(
                    "Updated version missing in remove response"
                );
            }


            // STEP 7: Update CartContext and sessionStorage
            updateCartDetails(
                cartId,
                // null,
                item.lineItemId,
                latestVersion
            );

            console.log(
                "Latest Version after Remove:",
                latestVersion
            );

            console.log(
                "Latest lineItemId after Remove:",
                lineItemId
            );


            // STEP 8: Remove product from frontend cart
            removeFromCart(item.id);

            console.log("Product removed successfully!");

        } catch (error) {

            console.error("Remove Product Error:", error.message);

        } finally {

            setRemoving(null);

        }
    };


    // Don't display sidebar when closed
    if (!isCartOpen) {
        return null;
    }


    return (
        <>
            {/* Background overlay */}
            <div
                className="cart-overlay"
                onClick={() => setIsCartOpen(false)}
            ></div>


            {/* Cart sidebar */}
            <div className="cart-sidebar">

                {/* Header */}
                <div className="cart-header">

                    <h2>Total item(s) {totalItems}</h2>

                    <button
                        className="cart-close-btn"
                        onClick={() => setIsCartOpen(false)}
                        aria-label="Close cart"
                    >
                        ×
                    </button>

                </div>


                {/* Cart products */}
                <div className="cart-body">

                    {cartItems.length === 0 ? (

                        <p className="empty-cart">
                            Your cart is empty.
                        </p>

                    ) : (

                        cartItems.map((item) => (

                            <div className="cart-product" key={item.id}>

                                {/* Product image */}
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="cart-product-image"
                                />


                                {/* Product details */}
                                <div className="cart-product-details">

                                    <h3>{item.name}</h3>

                                    <p className="cart-product-price">
                                        ${item.price.toFixed(2)}
                                    </p>


                                    {/* Quantity controls */}
                                    <div className="cart-quantity">

                                       <button
  onClick={() =>
    handleUpdateQuantity(item, item.quantity - 1)
  }
  disabled={item.quantity <= 1}
>
  -
</button>

                                        <span>{item.quantity}</span>

                                       <button
  onClick={() =>
    handleUpdateQuantity(item, item.quantity + 1)
  }
>
  +
</button>

                                    </div>

                                </div>


                                {/* Remove product */}
                                <button
                                    className="cart-remove-btn"
                                    onClick={() => handleRemoveProduct(item)}
                                    disabled={removing === item.id}
                                    aria-label={`Remove ${item.name}`}
                                >
                                    {removing === item.id ? "..." : "🗑"}
                                </button>

                            </div>

                        ))

                    )}

                </div>


                {/* Footer */}
                <div className="cart-footer">

                    <div className="cart-subtotal">

                        <strong>Subtotal :</strong>

                        <strong>
                            ${subtotal.toFixed(2)}
                        </strong>

                    </div>


                    <button
                        className="checkout-btn"
                        disabled={cartItems.length === 0}
                    >
                        GO TO CHECKOUT
                    </button>


                    <button
                        className="view-cart-btn"
                        onClick={() => {
                            setIsCartOpen(false);
                            router.push("/cart");
                        }}
                    >
                        View And Edit Cart
                    </button>

                </div>

            </div>
        </>
    );
}
