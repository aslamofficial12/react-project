import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    // 1. Frontend request body-ah receive pannuvom
    const body = await request.json();

    const { cartId, lineItemId, version, quantity } = body;

    // 2. Backend update-cart API-ah call pannuvom
    const response = await fetch(
      "http://192.168.31.180:8081/api/update-cart",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cartId,
          lineItemId,
          version,
          quantity,
        }),
        cache: "no-store",
      }
    );

    // 3. Backend response-ah text-ah read pannuvom
    const responseText = await response.text();

    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      result = { message: responseText };
    }

    // 4. Backend error irundha same status-ah return pannuvom
    if (!response.ok) {
      return NextResponse.json(result, {
        status: response.status,
      });
    }

    // 5. Success response-ah frontend-ku return pannuvom
    return NextResponse.json(result);
  } catch (error) {
    console.error("Update Cart Error:", error);

    return NextResponse.json(
      { message: "Failed to update cart" },
      { status: 500 }
    );
  }
}