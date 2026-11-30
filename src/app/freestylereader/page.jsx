"use client"
import React, { useState, useEffect } from "react";
import "./style.css";
import SubscribeForm from "../../components/SubscribeForm";
import { useCart } from "../../context/CartContext";

export default function ProductDetailPage() {

  const {
    cartId,
    addToCart,
    updateCartDetails,
    setIsCartOpen,
    version
  } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [openSection, setOpenSection] = useState("description"); // 'description' or 'specifications'
  const [products, setProducts] = useState(null);
  const [addingToCart, setAddingToCart] = useState(false);

  const handleDecrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  const toggleAccordion = (section) => {
    setOpenSection(openSection === section ? null : section);
  };



  useEffect(() => {
    async function fetchProduct() {
      try {
        const url =
          "/api/product?productKey=freeStyle-libre-2-plus-reader";

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to fetch product");
        }

        const productData = data;

        if (!productData?.masterData?.current) {
          console.error("Product data is missing:", data);
          return;
        }

        setProducts(productData);




        // // Store product ID in sessionStorage
        // const productIdReader = productData.id;
        // console.log("master data:", data.masterData)

        // sessionStorage.setItem("productId reader", productIdReader);

        // console.log("Stored Product ID freestyleReader :", productIdReader);
        // console.log("total product details", data);

        const productIdReader = productData.id;
        const variantIdReader =
          productData.masterData.current.masterVariant.id;

        console.log("Reader Product ID:", productIdReader);
        console.log("Reader Variant ID:", variantIdReader);

        sessionStorage.setItem("readerProductId", productIdReader);
        sessionStorage.setItem("readerVariantId", String(variantIdReader));

        console.log("Total Reader Product Details:", data);

      } catch (error) {
        console.error("API fetch error:", error);
      }
    }

    fetchProduct();
  }, []);



  //   const handleReaderAddtoCart = async () => {
  //     try {
  //       setAddingToCart(true);
  //       console.log("Reader Add to Cart started");

  //       let CurentCartId = cartId || sessionStorage.getItem("cartId")


  //       if (!CurentCartId) {
  //         console.log("no response existing cart create a new cart ...");

  //         const createCartResponse = await fetch("/api/create-cart", {
  //           method: "POST",
  //           headers: {
  //             "Content-Type": "application/json",
  //           },
  //           body: JSON.stringify({
  //             currency: "USD",
  //           }),
  //         });

  //         const createCartData = await createCartResponse.json();
  //         if (!createCartResponse.ok) {
  //           throw new Error(
  //             createCartData.error || "Failed to create cart"
  //           );
  //         }

  //         CurentCartId = createCartData.id;

  //         sessionStorage.setItem("cartId", currentCartId);

  //         console.log("New Cart Created:", currentCartId);
  //       } else {
  //         console.log("Existing Cart Reused:", currentCartId);
  //       }












  //     }catch (error) {
  //     console.log("Reader Add to Cart Error:", error);

  //   } finally {
  //     setAddingToCart(false);
  //   }
  // }




//   const handleReaderAddtoCart = async () => {
//     try {
//       setAddingToCart(true);
//       console.log("Reader Add to Cart started");

//       let currentCartId = cartId || sessionStorage.getItem("cartId");

//       if (!currentCartId) {
//         console.log("No existing cart. Creating a new cart...");

//         const createCartResponse = await fetch("/api/create-cart", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             currency: "USD",
//           }),
//         });

//         const createCartData = await createCartResponse.json();


//         if (!createCartResponse.ok) {
//           throw new Error(
//             createCartData.error || "Failed to create cart"
//           );
//         }

//         console.log("full response :", createCartData);

//         currentCartId = createCartData.id;
//         const currentVersion = createCartData.version;

//         sessionStorage.setItem("versionCart", currentVersion);
//         console.log("currentVersion :", currentVersion);

//         sessionStorage.setItem("cartId", currentCartId);

//         console.log("New Cart Created:", currentCartId);

//       } else {
//         // console.log("Existing Cart Reused:", currentCartId);



//  console.log("Existing Cart Reused:", currentCartId);

//   const currentVersion = version;

//   console.log("Existing Cart Version:", currentVersion);

//   if (currentVersion === null || currentVersion === undefined) {
//     throw new Error("Cart version not found");
//   }







//         //     const currentVersion = Number(
//         //     sessionStorage.getItem("versionCart")
//         // );

//         // console.log("Existing Version Reused:", currentVersion);



//         // Step 2: Get Reader Product ID and Variant ID
//         const readerProductId = sessionStorage.getItem("readerProductId");
//         const readerVariantId = Number(
//           sessionStorage.getItem("readerVariantId")
//         );

//         if (!readerProductId || !readerVariantId) {
//           throw new Error("Reader Product ID or Variant ID not found");
//         }

//         // Step 3: Add Reader product to existing/new cart
//         const addResponse = await fetch(
//           "http://192.168.31.180:8081/api/add-cart",
//           {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//               cartId: currentCartId,
//               productId: readerProductId,
//               variantId: readerVariantId,
//               quantity: quantity,
//               version: currentVersion
//             }),
//           }
//         );

//         const addData = await addResponse.json();

//         console.log("Reader Add Cart Status:", addResponse.status);
//         console.log("Reader Add Cart Response:", addData);
//         const versionNew = addData.version;
//         console.log("version", versionNew)

//         if (!addResponse.ok) {
//           throw new Error(addData.message || "Failed to add Reader to cart");
//         }

//         // Step 4: Get LineItemId and Version
//         const newLineItemId = addData.lineItemId;
//         const newVersion = addData.version;

//         if (!newLineItemId || newVersion === undefined || newVersion === null) {
//           throw new Error("LineItemId or Version missing in response");
//         }

//         // Step 5: Update CartContext
//         updateCartDetails(
//           currentCartId,
//           newLineItemId,
//           newVersion,
//           currentVersion
//         );

//         // Step 6: Add Reader product to frontend cart
//         addToCart({
//           id: readerProductId,
//           name: current.name["en-GB"],
//           price: price,
//           image: "/fsl2-r_result_6.2mmol_12hr_en_jpg.webp",
//         });

//         console.log("Reader added to cart successfully");



//       }

//     } catch (error) {
//       console.log("Reader Add to Cart Error:", error);
//     } finally {
//       setAddingToCart(false);
//     }
//   };





// const handleReaderAddtoCart = async () => {
//   try {
//     setAddingToCart(true);

//     // STEP 1: Get existing cart ID
//     let currentCartId =
//       cartId || sessionStorage.getItem("cartId");

//     // STEP 2: Get existing cart version
//     // let currentVersion = version;


//     // STEP 2: Get latest cart version
// const savedVersion = sessionStorage.getItem("version");

// let currentVersion =
//   savedVersion !== null
//     ? Number(savedVersion)
//     : version;

//     console.log("Cart ID:", currentCartId);
// console.log("Context Version:", version);
// console.log("Session Version:", savedVersion);
// console.log("Final Version:", currentVersion);

//     // STEP 3: If cart does not exist, create new cart
//     if (!currentCartId) {
//       console.log("Creating new cart...");

//       const createResponse = await fetch("/api/create-cart", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           currency: "USD",
//         }),
//       });

//       const createData = await createResponse.json();

//       if (!createResponse.ok) {
//         throw new Error(createData.message || "Cart creation failed");
//       }

//       currentCartId = createData.id;
//       currentVersion = createData.version;

//       console.log("New Cart ID:", currentCartId);
//       console.log("New Cart Version:", currentVersion);
//     } else {
//       console.log("Existing Cart ID:", currentCartId);
//       console.log("Existing Cart Version:", currentVersion);
//     }

//     // STEP 4: Validate cart ID and version
//     if (
//       !currentCartId ||
//       currentVersion === null ||
//       currentVersion === undefined
//     ) {
//       throw new Error("Cart ID or Version missing");
//     }

//     // STEP 5: Get product ID and variant ID
//     const readerProductId =
//       sessionStorage.getItem("readerProductId");

//     const readerVariantId = Number(
//       sessionStorage.getItem("readerVariantId")
//     );

//     if (!readerProductId || !readerVariantId) {
//       throw new Error("Product ID or Variant ID missing");
//     }

//     // STEP 6: Add product to cart
//     const addResponse = await fetch(
//       "http://192.168.31.180:8081/api/add-cart",
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           cartId: currentCartId,
//           productId: readerProductId,
//           variantId: readerVariantId,
//           quantity: quantity,
//           version: currentVersion,
//         }),
//       }
//     );

//     const addData = await addResponse.json();

//     console.log("Add Cart Response:", addData);

//     if (!addResponse.ok) {
//       throw new Error(
//         addData.message || "Failed to add product"
//       );
//     }

//     // STEP 7: Get updated version
//     const newVersion = addData.version;
//     const newLineItemId = addData.lineItemId;

//     if (
//       newVersion === undefined ||
//       newVersion === null
//     ) {
//       throw new Error("Updated version missing");
//     }

//     // STEP 8: Update CartContext
//     updateCartDetails(
//       currentCartId,
//       newLineItemId,
//       newVersion
//     );

//     // STEP 9: Add product to frontend cart
//     addToCart({
//       id: readerProductId,
//       name: current.name["en-GB"],
//       price: price,
//       image: "/fsl2-r_result_6.2mmol_12hr_en_jpg.webp",
//     });

//     console.log("Product added successfully");

//   } catch (error) {
//     console.error("Add to Cart Error:", error);
//   } finally {
//     setAddingToCart(false);
//   }
// };




const handleReaderAddtoCart = async () => {
  try {
    setAddingToCart(true);

    // STEP 1: Get existing Cart ID
    let currentCartId =
      cartId || sessionStorage.getItem("cartId");

    // STEP 2: Get latest Version
    const savedVersion = sessionStorage.getItem("version");

    let currentVersion =
      savedVersion !== null
        ? Number(savedVersion)
        : version;

    console.log("Existing Cart ID:", currentCartId);
    console.log("Saved Version:", savedVersion);
    console.log("Context Version:", version);

    // STEP 3: Create new cart only if cart doesn't exist
    if (!currentCartId) {
      console.log("Creating new cart...");

      const createResponse = await fetch("/api/create-cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currency: "USD",
        }),
      });

      const createData = await createResponse.json();

      if (!createResponse.ok) {
        throw new Error(
          createData.message || "Cart creation failed"
        );
      }

      // API response key is "Cart Id"
      currentCartId = createData["Cart Id"];
      currentVersion = Number(createData.version);

      if (!currentCartId || !Number.isFinite(currentVersion)) {
        throw new Error("Cart ID or Version missing in create response");
      }

      // Save newly created cart details
      updateCartDetails(currentCartId, null, currentVersion);

      console.log("New Cart ID:", currentCartId);
      console.log("New Cart Version:", currentVersion);
    }

    // STEP 4: Validate latest version
    if (
      !currentCartId ||
      !Number.isFinite(currentVersion)
    ) {
      throw new Error("Cart ID or valid Version missing");
    }

    console.log("Version Sending to API:", currentVersion);

    // STEP 5: Get Reader Product ID and Variant ID
    const readerProductId =
      sessionStorage.getItem("readerProductId");

    const readerVariantId = Number(
      sessionStorage.getItem("readerVariantId")
    );

    if (!readerProductId || !Number.isFinite(readerVariantId)) {
      throw new Error("Reader Product ID or Variant ID missing");
    }

    // STEP 6: Add Reader product to existing cart
    const addResponse = await fetch(
      "http://192.168.31.180:8081/api/add-cart",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cartId: currentCartId,
          productId: readerProductId,
          variantId: readerVariantId,
          quantity: quantity,
          version: currentVersion,
        }),
      }
    );

    const addData = await addResponse.json();

    console.log("Add Cart Status:", addResponse.status);
    console.log("Add Cart Response:", addData);

    if (!addResponse.ok) {
      throw new Error(
        addData.message || "Failed to add Reader product"
      );
    }

    // STEP 7: Get latest version from backend response
    const newVersion = Number(addData.version);
    const newLineItemId = addData.lineItemId;

    if (!Number.isFinite(newVersion)) {
      throw new Error("Updated version missing in response");
    }

    // STEP 8: Update CartContext and sessionStorage
    updateCartDetails(
      currentCartId,
      newLineItemId,
      newVersion
    );

    console.log("Updated Cart Version:", newVersion);

    // STEP 9: Update frontend cart
    addToCart({
      id: readerProductId,
      name: current.name["en-GB"],
      price: price,
      image: "/fsl2-r_result_6.2mmol_12hr_en_jpg.webp",
      
    });

    console.log("Reader product added successfully");

  } catch (error) {
    console.error("Reader Add to Cart Error:", error);
  } finally {
    setAddingToCart(false);
  }
};












  const current = products?.masterData?.current;

  if (!current) {
    return <p>Loading product details...</p>;
  }

  const prices = current.masterVariant?.prices;

  if (!prices || prices.length === 0) {
    return <p>Price not available</p>;
  }

  const priceData = prices[0].value;

  const price =
    priceData.centAmount /
    Math.pow(10, priceData.fractionDigits);









  return (

    <>


      <div className="pdp-container">




        {/* Breadcrumb Navigation */}
        <nav className="pdp-breadcrumb">
          <a href="/" className="home-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
          </a>
          <span className="separator">&gt;</span>

          <span className="current-page">{current.name["en-GB"] || "loading"} welcome</span>
        </nav>

        {/* Main Product Showcase Section */}
        <div className="pdp-main-grid">

          <div className="pdp-image-col">
            <div className="pdp-image-wrapper">
              <img
                src="/fsl2-r_result_6.2mmol_12hr_en_jpg.webp"
                alt="FreeStyle Libre 2 Reader"
                className="pdp-main-img"
              />
            </div>
          </div>

          {/* Right Column: Details and Purchase */}
          <div className="pdp-details-col">
            <h1 className="pdp-title">{current.name["en-GB"]}</h1>
            <div className="pdp-price">${price.toFixed(2)}</div>

            <div className="pdp-purchase-row">
              <div className="quantity-selector">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={handleDecrease}
                >
                  −
                </button>
                <input
                  type="text"
                  className="qty-input"
                  value={quantity}
                  readOnly
                />
                <button
                  type="button"
                  className="qty-btn"
                  onClick={handleIncrease}
                >
                  +
                </button>
              </div>
              {/* <button type="button" className="add-to-cart-btn">
                Add to Cart
              </button> */}


              <button
                type="button"
                className="add-to-cart-btn"
                onClick={handleReaderAddtoCart}
                disabled={addingToCart}
              >
                {addingToCart ? "Adding..." : "Add to Cart"}
              </button>
            </div>

            <p className="pdp-note-text">
              <strong>Note:</strong> The Libre 2 reader works with both Libre 2
              sensors, and Libre 2 Plus sensors.
            </p>

            <p className="pdp-description-text">
              The Libre 2 reader displays the glucose data collected by the Libre
              2 or Libre 2 Plus sensor. An easy 1-second scan shows the current
              glucose reading, the latest 8 hours of glucose data and a trend
              arrow showing if glucose levels are going up, down or changing
              slowly.
            </p>

            <p className="pdp-description-text">
              Get glucose readings sent straight to your phone with the FreeStyle
              LibreLink<sup>12</sup> app. No more scanning. To get readings sent
              straight to your phone, you must start each sensor with the
              FreeStyle LibreLink<sup>12</sup> app. To ensure you have a
              compatible phone, check our{" "}
              <a href="#compatibility" className="pdp-link">
                compatibility guide
              </a>
              .
            </p>

            <h3 className="pdp-subheading">
              FreeStyle LibreLink<sup>12</sup>
            </h3>

            {/* Accordions */}
            <div className="pdp-accordion-group">
              {/* Description Tab */}
              <div className="accordion-item">
                <button
                  type="button"
                  className={`accordion-header ${openSection === "description" ? "active" : ""
                    }`}
                  onClick={() => toggleAccordion("description")}
                >
                  <span>Description</span>
                  <span className="accordion-toggle-icon">
                    {openSection === "description" ? "−" : "+"}
                  </span>
                </button>

                {openSection === "description" && (
                  <div className="accordion-content">
                    <p>
                      The FreeStyle Libre 2 Flash Glucose Monitoring System is
                      indicated for measuring interstitial fluid glucose levels
                      in people (age 4 and older) with insulin-requiring diabetes
                      mellitus. The indication for children (age 4 - 17) is
                      limited to those who are supervised by a caregiver who is
                      at least 18 years of age.
                    </p>
                  </div>
                )}
              </div>

              {/* Specifications Tab */}
              <div className="accordion-item">
                <button
                  type="button"
                  className={`accordion-header ${openSection === "specifications" ? "active" : ""
                    }`}
                  onClick={() => toggleAccordion("specifications")}
                >
                  <span>Specifications</span>
                  <span className="accordion-toggle-icon">
                    {openSection === "specifications" ? "−" : "+"}
                  </span>
                </button>

                {openSection === "specifications" && (
                  <div className="accordion-content no-padding">
                    <table className="specifications-table">
                      <tbody>
                        <tr>
                          <td className="spec-label">Product Cms block</td>
                          <td className="spec-value">Please select block</td>
                        </tr>
                        <tr>
                          <td className="spec-label">Specifications</td>
                          <td className="spec-value"></td>
                        </tr>
                        <tr>
                          <td className="spec-label">Product List Description</td>
                          <td className="spec-value note-color">
                            Note: The FreeStyle Libre 2 reader works with both
                            FreeStyle Libre 2 sensors, and FreeStyle Libre 2 Plus
                            sensors.
                          </td>
                        </tr>
                        <tr>
                          <td className="spec-label">
                            Product Indication Statements
                          </td>
                          <td className="spec-value note-color">
                            The FreeStyle Libre 2 Flash Glucose Monitoring System
                            is indicated for measuring interstitial fluid glucose
                            levels in people (age 4 and older) with
                            insulin-requiring diabetes mellitus. The indication for
                            children (age 4 - 17) is limited to those who are
                            supervised by a caregiver who is at least 18 years of
                            age.
                          </td>
                        </tr>
                        <tr>
                          <td className="spec-label">Is Redirect</td>
                          <td className="spec-value">No</td>
                        </tr>
                        <tr>
                          <td className="spec-label">Is Mobile App</td>
                          <td className="spec-value">No</td>
                        </tr>
                        <tr>
                          <td className="spec-label">
                            Hide Redirect Button On Pdp
                          </td>
                          <td className="spec-value">No</td>
                        </tr>
                        <tr>
                          <td className="spec-label">Is Custom Bundle Layout</td>
                          <td className="spec-value">Yes</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Yellow Video Banner Section */}
        <section className="yellow-promo-section">
          <h2 className="promo-title">
            Now available - The Libre 2 Plus sensor
          </h2>
          <div className="promo-accent-line"></div>
          <p className="promo-description">
            The Libre 2 Plus is everything you love about the Libre 2 sensor and
            more. More wear time, better accuracy,<sup>76</sup> and for the first
            time in Australia, integration with authorised, compatible insulin
            pumps. Meet the latest innovation to the Libre 2 system.
          </p>

          <div className="promo-video-card">
            <img
              src="/Meet_FSL2P_Video_Thumb_3.webp"
              alt="Libre 2 Plus Sensor Video Preview"
              className="promo-thumb-img"
            />
          </div>

          <button type="button" className="promo-btn-dark">
            Libre 2 Plus
          </button>
        </section>
      </div>
      <SubscribeForm />

    </>
  );
}