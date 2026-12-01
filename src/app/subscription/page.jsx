"use client";

import { useEffect, useState } from "react";
import SubscribeForm from "../../components/SubscribeForm";
import "./style.css";
import FAQ from "../../components/faq/Faq";
import { useCart } from "../../context/CartContext";

export default function Subscription() {
    const [subscription, setSubscription] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { addToCart, cartId, version, updateCartDetails } = useCart();
    const [creatingCart, setCreatingCart] = useState(false);


    useEffect(() => {
        const productId = sessionStorage.getItem("productId");

        console.log("Received Product ID:", productId);
    }, []);




    useEffect(() => {
        const fetchSubscription = async () => {
            try {
                const response = await fetch("/api/subscription");

                if (!response.ok) {
                    throw new Error("Failed to fetch subscription page");
                }

                const data = await response.json();

                console.log("Subscription API data:", data);

                setSubscription(data);
            } catch (error) {
                console.error("Subscription fetch error:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchSubscription();
    }, []);





    // const handleSubscribe = async (product, variantId, quantity = 1) => {
    //     try {
    //         setCreatingCart(true);

    //         // STEP 1: Create Cart API
    //         // const response = await fetch("/api/create-cart", {
    //         //     method: "POST",
    //         // });


    //         let currentCartId = cartId || sessionStorage.getItem("cartId");

    //         let currentVersion = Number(sessionStorage.getItem("version") ?? version);

    //         if (!currentCartId) {
    //             const response = await fetch("/api/create-cart", {
    //                 method: "POST",
    //             });

    //             const data = await response.json();
    //             if (!response.ok) {
    //                 throw new Error("Cart creation failed");
    //             }

    //             currentCartId = data["cart Id"];
    //             currentVersion = Number(data.version);
    //             updateCartDetails(currentCartId, null, currentVersion);

    //         }



    //         // Response text read panrom
    //         const responseText = await response.text();
    //         const datas = JSON.parse(responseText);

    //         const responseVersion = datas.version;
    //         sessionStorage.setItem(
    //             "version",
    //             String(responseVersion)
    //         );
    //         console.log("response version :", responseVersion);

    //         console.log("Create Cart Status:", response.status);
    //         console.log("Create Cart Response:", responseText);

    //         // JSON response-ah convert panrom
    //         let data = {};

    //         try {
    //             data = responseText ? JSON.parse(responseText) : {};
    //         } catch {
    //             data = { message: responseText };
    //         }

    //         // API error check
    //         if (!response.ok) {
    //             throw new Error(
    //                 data.message || `Create Cart failed: ${response.status}`
    //             );
    //         }

    //         // STEP 2: Get Cart ID
    //         // const newCartId = data.id;
    //         const newCartId = data["Cart Id"];

    //         if (!newCartId) {
    //             throw new Error("Cart ID not found");
    //         }
    //         console.log("New Cart ID:", newCartId);

    //         // STEP 3: Store Cart ID
    //         sessionStorage.setItem(
    //             "subscriptionId",
    //             String(newCartId)
    //         );

    //         // STEP 4: Get Product ID
    //         const productId = sessionStorage.getItem("productId");

    //         if (!productId) {
    //             throw new Error("Product ID not found in session");
    //         }

    //         //   const getVersion =sessionStorage.getItem("version");
    //         //   if(!getVersion){
    //         //     throw new Error("version not found in session")
    //         //   }else{
    //         //     console.log("version stored ",getVersion);
    //         //   }

    //         // STEP 5: Add Product API
    //         const addResponse = await fetch(
    //             "http://192.168.31.180:8081/api/add-cart",
    //             {
    //                 method: "POST",
    //                 headers: {
    //                     "Content-Type": "application/json",
    //                 },
    //                 body: JSON.stringify({
    //                     cartId: currentCartId,
    //                     productId: productId,
    //                     variantId: variantId,
    //                     quantity: quantity,
    //                     version: currentVersion
    //                 }),
    //             }
    //         );

    //         // STEP 6: Read JSON response
    //         const addData = await addResponse.json();

    //         console.log("Add Cart Status:", addResponse.status);
    //         console.log("Add Cart Response:", addData);
    //         const addCartVersion = addData.version;

    //         console.log("version stored", addCartVersion)

    //         // sessionStorage.removeItem("version");
    //         // sessionStorage.setItem("addtocartVersion",addCartVersion);
    //         // console.log("new version from add to cart",addCartVersion);


    //         // const newVersion

    //         // STEP 7: Check API success
    //         if (!addResponse.ok) {
    //             throw new Error(
    //                 addData.message || `Add Cart failed: ${addResponse.status}`
    //             );
    //         }

    //         // STEP 8: Get LineItemId and Version
    //         const newLineItemId = addData.lineItemId;
    //         const newVersion = Number(addData.version);

    //         if (!newLineItemId || newVersion === undefined || newVersion === null) {
    //             throw new Error("LineItemId or Version missing in response");
    //         }

    //         if (!Number.isFinite(newVersion)) {
    //             throw new Error("Invalid version from Add Cart API");
    //         }
    //         // STEP 9: Update CartContext
    //         updateCartDetails(
    //             currentCartId,
    //             newLineItemId,
    //             newVersion
    //         );

    //         // Store values in sessionStorage
    //         sessionStorage.setItem("LineItemId", newLineItemId);
    //         sessionStorage.setItem("version", String(newVersion));

    //         console.log("Line Item ID:", newLineItemId);
    //         console.log("Version:", newVersion);

    //         // STEP 10: Update frontend CartContext
    //         addToCart({
    //             ...product,
    //             quantity: quantity,
    //         });




















    //         // STEP 10: Update frontend CartContext
    //         addToCart({
    //             ...product,
    //             quantity: quantity,
    //         });

    //         console.log("Successfully Added to Cart!");
    //         console.log("Cart ID:", newCartId);
    //         console.log("Product ID:", productId);

    //     } catch (error) {
    //         console.error("Subscribe Error:", error.message);
    //     } finally {
    //         setCreatingCart(false);
    //     }
    // };


    const handleSubscribe = async (product, variantId, quantity = 1) => {
        try {
            setCreatingCart(true);

            // STEP 1: Get existing cart ID
            let currentCartId =
                cartId || sessionStorage.getItem("cartId");

            // STEP 2: Get latest version
            const savedVersion = sessionStorage.getItem("version");

            let currentVersion =
                savedVersion !== null
                    ? Number(savedVersion)
                    : Number(version);

            console.log("Existing Cart ID:", currentCartId);
            console.log("Existing Version:", currentVersion);

            // STEP 3: Create cart only if cart doesn't exist
            if (!currentCartId) {

                console.log("Creating New Cart...");

                const response = await fetch("/api/create-cart", {
                    method: "POST",
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error("Cart creation failed");
                }

                currentCartId = data["Cart Id"];
                currentVersion = Number(data.version);

                if (!currentCartId || !Number.isFinite(currentVersion)) {
                    throw new Error("Cart ID or version missing");
                }

                updateCartDetails(
                    currentCartId,
                    null,
                    currentVersion
                );
            }

            // STEP 4: Get Product ID
            const productId = sessionStorage.getItem("productId");

            if (!productId) {
                throw new Error("Product ID not found");
            }

            // STEP 5: Add product to existing cart
            const addResponse = await fetch(
                "http://192.168.31.180:8081/api/add-cart",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        cartId: currentCartId,
                        productId: productId,
                        variantId: variantId,
                        quantity: quantity,
                        version: currentVersion,
                    }),
                }
            );

            const addData = await addResponse.json();

            console.log("Add Cart Response:", addData);

            if (!addResponse.ok) {
                throw new Error(
                    addData.message || "Add Cart failed"
                );
            }

            // STEP 6: Get latest version and line item ID
            const newVersion = Number(addData.version);
            const newLineItemId = addData.lineItemId;

            if (
                !newLineItemId ||
                !Number.isFinite(newVersion)
            ) {
                throw new Error("Invalid Add Cart response");
            }

            // STEP 7: Update CartContext and sessionStorage
            updateCartDetails(
                currentCartId,
                newLineItemId,
                newVersion
            );

            console.log("Updated Cart ID:", currentCartId);
            console.log("Updated Version:", newVersion);
            console.log("New Line Item ID:", newLineItemId);

            // STEP 8: Update frontend cart
            // addToCart({
            //     ...product,
            //     quantity: quantity,
            // });

            addToCart({
    ...product,
    lineItemId: newLineItemId,
    quantity: quantity
});

            console.log("Successfully Added to Cart!");

        } catch (error) {
            console.error("Subscribe Error:", error.message);
        } finally {
            setCreatingCart(false);
        }
    };









    // const handleSubscribe = async (product, variantId, quantity = 1) => {
    //     try {
    //         setCreatingCart(true);

    //         // STEP 1: Create Cart API
    //         const response = await fetch("/api/create-cart", {
    //             method: "POST",
    //         });

    //         const data = await response.json();

    //         console.log("Create Cart Response:", data);


    //         // Add Cart response string-ai object-ah convert panrom
    //         const addCartData = JSON.parse(addData);

    //         // Backend response-la irundhu values edukkurom
    //         const newLineItemId = addCartData.lineItemId;
    //         const newVersion = addCartData.version;


    //         // Update CartContext
    //         updateCartDetails(
    //             cartId,
    //             newLineItemId,
    //             newVersion
    //         );

    //         // SessionStorage-la save panrom
    //         sessionStorage.setItem("LineItemId", newLineItemId);
    //         sessionStorage.setItem("version", String(newVersion));

    //         // Console check
    //         console.log("Line Item ID:", newLineItemId);
    //         console.log("Version:", newVersion);



    //         if (!response.ok) {
    //             throw new Error(data.message || "Unable to create cart");
    //         }

    //         // STEP 2: Get Cart ID
    //         const cartId = data.id;

    //         if (!cartId) {
    //             throw new Error("Cart ID not found");
    //         }

    //         // STEP 3: Store Cart ID
    //         sessionStorage.setItem("subscriptionId", String(cartId));

    //         // STEP 4: Get Product ID
    //         const productId = sessionStorage.getItem("productId");

    //         if (!productId) {
    //             throw new Error("Product ID not found in session");
    //         }

    //         // STEP 5: Add Product to Backend Cart
    //         const addResponse = await fetch(
    //             "http://192.168.31.180:8081/api/add-cart",
    //             {
    //                 method: "POST",
    //                 headers: {
    //                     "Content-Type": "application/json",
    //                 },
    //                 body: JSON.stringify({
    //                     cartId: cartId,
    //                     productId: productId,
    //                     variantId: variantId,
    //                     quantity: quantity,
    //                 }),
    //             }
    //         );

    //         // IMPORTANT CHANGE:
    //         // OLD: await addResponse.json()
    //         // NEW: await addResponse.text()
    //         // Because backend returns "Added to cart"

    //         const addData = await addResponse.text();

    //         console.log("Add Cart Response:", addData);

    //         // STEP 6: Check Backend Response
    //         if (!addResponse.ok) {
    //             throw new Error(addData || "Unable to add product");
    //         }

    //         // STEP 7: Add Product to Frontend CartContext
    //         addToCart({
    //             ...product,
    //             quantity: quantity,
    //         });

    //         console.log("Successfully Added to Cart!");

    //         console.log("Cart ID:", cartId);
    //         console.log("Product ID:", productId);
    //         console.log("Variant ID:", variantId);
    //         console.log("Quantity:", quantity);

    //     } catch (error) {

    //         console.error("Subscribe Error:", error.message);

    //     } finally {

    //         setCreatingCart(false);

    //     }
    // };


    // Loading
    if (loading) {
        return (
            <main className="products-section">
                <div className="loading">
                    <div className="loader"></div>
                    <p>Loading subscription page...</p>
                </div>
            </main>
        );
    }

    // Error
    if (error) {
        return (
            <main className="products-section">
                <p>Error: {error}</p>
            </main>
        );
    }

    // No data
    if (!subscription) {
        return (
            <main className="products-section">
                <p>No subscription data found.</p>
            </main>
        );
    }

    return (

        <>

            <div className="mainCard">

                {/* ================= SECTION 1 ================= */}
                <section className="sectionOne">

                    <div className="sectionOne-content">

                        {/* Contentful title */}
                        <h1>
                            {subscription.title}
                        </h1>

                        {/* You can add description from Contentful later */}
                        <p>
                            {subscription.titleParagraph}
                        </p>

                        <a href="#">
                            {subscription.termsApply}
                        </a>

                        <div className="buttonHead">

                            <button className="ButtonOne">
                                Purchase for My Self
                            </button>

                            <button className="ButtonTwo">
                                Purchase for My Gift
                            </button>

                        </div>
                    </div>

                    <div className="sectionOne-image">

                        <img
                            // src="/Subscription_Hero_Desktop.webp"
                            src={subscription.mainbanner}
                            alt="Subscription"
                        />

                    </div>

                </section>


                {/* ================= SECTION 2 ================= */}
                <section className="sectionTwo">

                    <h1 className="sectionTwo-title">{subscription.sectionTwoTitle}

                    </h1>

                    <hr className="yellow-line" />

                    <div className="subscription-cards">

                        {/* CARD 1 */}
                        <div className="subscription-card">



                            <img src={subscription.sectionTwoImage4week} />

                            <div className="card-content">

                                <h2>
                                    {subscription.sectionTwoImage4weekTitle}
                                </h2>

                                <hr />





                                <ul>
                                    {subscription.listFieldOne?.map((feature, index) => (
                                        <li
                                            key={index}
                                            className={index === 0 ? "highlight" : ""}
                                        >
                                            {feature}
                                        </li>
                                    ))}
                                </ul>


                                {/* <button
                                    className="subscribe-btn"
                                    disabled={creatingCart}
                                    onClick={() =>
                                        handleSubscribe({
                                            id: "libre-4-weeks",
                                            name: subscription.sectionTwoImage4weekTitle,
                                            price: 204,
                                            image: subscription.sectionTwoImage4week,
                                        })
                                    }
                                >
                                    {creatingCart ? "Processing..." : subscription.subscribeButton}
                                </button> */}


                                <button
                                    className="subscribe-btn"
                                    disabled={creatingCart}
                                    onClick={() =>
                                        handleSubscribe(
                                            {
                                                id: "libre-4-weeks",
                                                name: subscription.sectionTwoImage4weekTitle,
                                                price: 204,
                                                image: subscription.sectionTwoImage4week,
                                            },
                                            1, // variantId
                                            1  // quantity
                                        )
                                    }
                                >
                                    {creatingCart ? "Processing..." : subscription.subscribeButton}
                                </button>

                            </div>

                        </div>


                        {/* CARD 2 */}
                        <div className="subscription-card">

                            <img
                                src={subscription.sectionTwoImage4week}
                                alt="8 weeks"
                            />

                            <div className="card-content">

                                <h2>
                                    {subscription.sectionTwoImage8weekTitle}
                                </h2>

                                <hr />

                                <ul>
                                    {subscription.listFieldTwo?.map((feature, index) => (
                                        <li
                                            key={index}
                                            className={index === 0 ? "highlight" : ""}
                                        >
                                            {feature}
                                        </li>
                                    ))}
                                </ul>



                                {/* ADD TO CART: 8-week subscription */}
                                {/* <button
                                    className="subscribe-btn"
                                    onClick={() =>
                                        addToCart({
                                            id: "libre-8-weeks",
                                            name: subscription.sectionTwoImage8weekTitle,
                                            price: 204,
                                            image: subscription.sectionTwoImage4week,
                                        })
                                    }
                                >
                                    {subscription.subscribeButton}
                                </button> */}



                                <button
                                    className="subscribe-btn"
                                    disabled={creatingCart}
                                    onClick={() =>
                                        handleSubscribe(
                                            {
                                                id: "libre-8-weeks",
                                                name: subscription.sectionTwoImage8weekTitle,
                                                price: 204,
                                                image: subscription.sectionTwoImage4week,
                                            },
                                            1, // Variant ID - verify with backend
                                            1  // Quantity
                                        )
                                    }
                                >
                                    {creatingCart ? "Processing..." : subscription.subscribeButton}
                                </button>

                                {/* <button
                                    className="subscribe-btn"
                                    disabled={creatingCart}
                                    onClick={() =>
                                        handleSubscribe({
                                            id: "libre-8-weeks",
                                            name: subscription.sectionTwoImage8weekTitle,
                                            price: 204,
                                            image: subscription.sectionTwoImage4week,
                                        })
                                    }
                                >
                                    {creatingCart ? "Processing..." : subscription.subscribeButton}
                                </button> */}
                            </div>

                        </div>

                    </div>

                </section>


                {/* ================= SECTION 3 ================= */}
                <section className="section-three">

                    <div className="section-three-container-one">

                        <div className="section-three-con-image">
                            {/* <h2>image not contentful</h2> */}

                            <img
                                src={subscription.loadingImage}
                                alt="phone-vibration"
                            />

                        </div>

                    </div>

                    <div
                        style={{ marginBottom: "50px" }}
                        className="section-three-container-two"
                    >

                        <h2 style={{ padding: "0px" }}>
                            Never pay shipping, ever.
                            <br />
                            &
                            <br />
                            Every 6th order free!
                        </h2>

                    </div>

                </section>


                {/* ================= SECTION 4 ================= */}
                <section className="sectionFour">

                    <h2
                        style={{
                            textAlign: "center",
                            marginTop: "20px",
                            marginBottom: "0px",
                            fontSize: "40px",
                            fontFamily: "poppins",
                        }}
                    >
                        {subscription.sectionFourTitle}
                    </h2>

                    <hr className="yellow-line" />

                    <p
                        style={{
                            textAlign: "center",
                            fontSize: "25px",
                            marginTop: "0px",
                        }}
                    >
                        {/* Unlock more value with Subscribe and Save */}
                        {subscription.sectionFourSubTitle}
                    </p>

                    <div className="main-section-four">

                        <div className="section-four-head">

                            <div className="section-four-right">
                                {/* <h2>this image still not change</h2> */}

                                <img
                                    style={{
                                        borderRadius: "10px",
                                        padding: "30px",
                                    }}
                                    className="image-right"
                                    src={subscription.loyaltyImageFour}
                                    alt="Subscription benefits"
                                />

                            </div>

                            <div className="section-four-left">

                                <h1
                                    style={{
                                        fontSize: "35px",
                                        marginTop: "60px",
                                    }}
                                >
                                    Need an extra sensor
                                    <br />
                                    before your next
                                    <br />
                                    delivery?
                                </h1>

                                <hr className="yellow-line-two" />

                                <p style={{ fontSize: "25px" }}>
                                    Get a top-up sensor, delivered with free shipping,
                                    <br />
                                    with just a couple of clicks.
                                </p>

                            </div>

                        </div>

                    </div>

                </section>


                {/* ================= SECTION 5 ================= */}
                <section className="sectionFive">

                    <div className="main-section-four">

                        <div className="section-four-head">

                            <div
                                className="section-four-right"
                                style={{ marginTop: "120px" }}
                            >

                                <h1
                                    style={{
                                        fontSize: "35px",
                                        marginTop: "60px",
                                    }}
                                >
                                    Flexible options to suit your needs
                                </h1>

                                <hr className="yellow-line-two" />

                                <p style={{ fontSize: "25px" }}>
                                    Choose between the 4-week or 8-week
                                    <br />
                                    subscription option, whichever works best for
                                    <br />
                                    your needs and lifestyle.
                                </p>

                            </div>

                            <div className="section-four-left">

                                <img
                                    style={{
                                        borderRadius: "10px",
                                        padding: "30px",
                                    }}
                                    className="image-right"
                                    src={subscription.loyaltyImageTwo}
                                    alt="Flexible subscription options"
                                />

                            </div>

                        </div>

                    </div>

                </section>


                {/* ================= FAQ ================= */}
                <section className="sectionSeven">

                    <h2
                        style={{
                            textAlign: "center",
                            marginTop: "20px",
                            marginBottom: "0px",
                            fontSize: "40px",
                            fontFamily: "poppins",
                        }}
                    >
                        Frequently asked question
                    </h2>

                    <hr className="yellow-line" />

                    <div className="sectionSevenHead">
                        <FAQ />
                    </div>

                </section>


                {/* ================= HELPFUL RESOURCES ================= */}
                <section className="section-six">

                    <h2
                        style={{
                            fontSize: "40px",
                            textAlign: "center",
                        }}
                    >
                        Helpful Resources
                    </h2>

                    <hr className="yellow-line" />

                    <div className="section-six-main">

                        <div className="section-six-head">

                            <div
                                className="section-six-one"
                                style={{
                                    width: "33%",
                                    padding: "30px",
                                }}
                            >

                                <img
                                    src={subscription.helpResourceImageOne}
                                    alt="Support"
                                    style={{
                                        width: "500px",
                                        height: "400px",
                                        padding: "40px",
                                    }}
                                />

                                <div style={{ marginLeft: "40px" }}>

                                    <h1 style={{ fontSize: "30px" }}>
                                        Support
                                    </h1>

                                    <p style={{ fontSize: "18px" }}>
                                        We have all the information you need to have
                                        a great experience with the Libre 2 system,
                                        including videos, product manuals and FAQs.
                                    </p>

                                    <a
                                        href="#"
                                        style={{
                                            color: "blue",
                                            fontSize: "20px",
                                        }}
                                    >
                                        Access Support
                                    </a>

                                </div>

                            </div>


                            <div
                                className="section-six-two"
                                style={{
                                    width: "33%",
                                    padding: "30px",
                                }}
                            >

                                <img
                                    src={subscription.helpResourceImageTwo}
                                    alt="Product Support"
                                    style={{
                                        width: "500px",
                                        height: "400px",
                                        padding: "40px",
                                    }}
                                />

                                <h1
                                    style={{
                                        fontSize: "30px",
                                        marginLeft: "40px",
                                    }}
                                >
                                    Product Support
                                </h1>

                                <p
                                    style={{
                                        fontSize: "18px",
                                        marginLeft: "40px",
                                    }}
                                >
                                    Find out all the available options to access
                                    the Libre 2 system.
                                </p>

                                <a href="#"
                                    style={{
                                        color: "blue",
                                        marginLeft: "40px",
                                        fontSize: "20px",
                                        marginTop: "20px",
                                    }}
                                >
                                    Learn The Basics
                                </a>

                            </div>


                            <div className="section-six-three" style={{ width: "33%", padding: "30px", }}>

                                <img src={subscription.helpResourceImageThree} alt="Access Options" style={{ width: "500px", height: "400px", padding: "40px", }}
                                />

                                <h1 style={{ fontSize: "30px", marginLeft: "40px", }}>
                                    Access Options
                                </h1>

                                <p style={{ fontSize: "18px", marginLeft: "40px", marginTop: "10px", }}>
                                    Getting started with the FreeStyle
                                    <br />
                                    Libre 2 system
                                </p>

                                <a href="#" style={{ color: "blue", marginLeft: "40px", fontSize: "20px", }}>
                                    All Access Option
                                </a>

                            </div>

                        </div>

                    </div>

                </section>


                {/* ================= SUBSCRIBE FORM ================= */}
                <section className="section-five">

                    <SubscribeForm />

                </section>

            </div>
        </>
    );
}
