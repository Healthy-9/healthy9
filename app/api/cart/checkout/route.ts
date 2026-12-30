
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import crypto from "crypto";

import { connectDB } from "@/config/db";
import { getSessionUser } from "@/lib/auth";

import Cart from "@/models/Cart";
import Product from "@/models/Product";
import Offer from "@/models/Offers";
import Order from "@/models/Order";
import User from "@/models/User";

import { calculateVariantPrice } from "@/lib/offer-pricing";

// ----------------------------------
// SHIPPING ADDRESS TYPE
// ----------------------------------

interface ShippingAddressInput {
  fullName: string;
  email: string;
  mobile: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  county?: string;
  postcode: string;
  country: string;
}

// ----------------------------------
// VALIDATE SHIPPING ADDRESS
// ----------------------------------

function validateShippingAddress(
  address: unknown
): address is ShippingAddressInput {
  if (
    !address ||
    typeof address !== "object" ||
    Array.isArray(address)
  ) {
    return false;
  }

  const data = address as Record<string, unknown>;

  const requiredFields = [
    "mobile",
    "addressLine1",
    "city",
    "postcode",
  ];

  for (const field of requiredFields) {
    if (
      typeof data[field] !== "string" ||
      !data[field].trim()
    ) {
      return false;
    }
  }

  if (
    data.mobile &&
    typeof data.mobile === "string" &&
    data.mobile.trim().length > 30
  ) {
    return false;
  }

  if (
    typeof data.addressLine1 === "string" &&
    data.addressLine1.trim().length > 200
  ) {
    return false;
  }

  if (
    typeof data.addressLine2 !== "undefined" &&
    typeof data.addressLine2 !== "string"
  ) {
    return false;
  }

  if (
    typeof data.city !== "string" ||
    data.city.trim().length > 100
  ) {
    return false;
  }

  if (
    typeof data.county !== "undefined" &&
    typeof data.county !== "string"
  ) {
    return false;
  }

  if (
    typeof data.postcode !== "string" ||
    data.postcode.trim().length > 20
  ) {
    return false;
  }

  return true;
}

// ----------------------------------
// GENERATE UNIQUE ORDER NUMBER
// ----------------------------------

function generateOrderNumber(): string {
  const randomCode = crypto
    .randomBytes(4)
    .toString("hex")
    .toUpperCase();

  return `H9-${Date.now()}-${randomCode}`;
}

// ----------------------------------
// GET CUSTOMER CHECKOUT DETAILS
// ----------------------------------

export async function GET() {
  try {
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Please login to continue.",
        },
        { status: 401 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(user.userId)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid customer session.",
        },
        { status: 401 }
      );
    }

    await connectDB();

    const customer = await User.findById(user.userId)
      .select("name email mobile")
      .lean();

    if (!customer) {
      return NextResponse.json(
        {
          success: false,
          message: "Customer account not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      customer: {
        name: customer.name || "",
        email: customer.email || "",
        mobile: customer.mobile || "",
      },
    });
  } catch (error) {
    console.error("GET Checkout Details Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load customer details.",
      },
      { status: 500 }
    );
  }
}

// ----------------------------------
// CREATE CHECKOUT ORDER
// ----------------------------------

export async function POST(request: NextRequest) {
  try {
    // 1. Customer authentication
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Please login before checkout.",
        },
        { status: 401 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(user.userId)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid customer session.",
        },
        { status: 401 }
      );
    }

    await connectDB();

    // 2. Fetch customer details from database
    const customer = await User.findById(user.userId)
      .select("name email")
      .lean();

    if (!customer) {
      return NextResponse.json(
        {
          success: false,
          message: "Customer account not found.",
        },
        { status: 404 }
      );
    }

    if (
      !customer.name?.trim() ||
      !customer.email?.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete your account name and email first.",
        },
        { status: 400 }
      );
    }

    // 3. Read request body
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request body.",
        },
        { status: 400 }
      );
    }

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid checkout data.",
        },
        { status: 400 }
      );
    }

    const shippingAddress = (
      body as Record<string, unknown>
    ).shippingAddress;

    // 4. Validate delivery details
    if (!validateShippingAddress(shippingAddress)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide valid delivery details.",
        },
        { status: 400 }
      );
    }

    if (
      typeof shippingAddress.country !== "undefined" &&
      typeof shippingAddress.country !== "string"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid delivery country.",
        },
        { status: 400 }
      );
    }

    // 5. Create order address snapshot
    // Name and email always come from database.
    // Mobile and address come from checkout form.

    const address: ShippingAddressInput = {
      fullName: customer.name.trim(),
      email: customer.email.trim().toLowerCase(),

      mobile: shippingAddress.mobile.trim(),

      addressLine1: shippingAddress.addressLine1.trim(),

      addressLine2:
        shippingAddress.addressLine2?.trim() || "",

      city: shippingAddress.city.trim(),

      county: shippingAddress.county?.trim() || "",

      postcode: shippingAddress.postcode
        .trim()
        .toUpperCase(),

      country: "United Kingdom",
    };

    // 6. Fetch customer's cart
    const cart = await Cart.findOne({
      userId: user.userId,
    }).lean();

    if (!cart || !cart.items || cart.items.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Your cart is empty.",
        },
        { status: 400 }
      );
    }

    // 7. Fetch active offers
    const offers = await Offer.find({
      status: "active",
      scope: { $in: ["global", "selected"] },
    }).lean();

    const now = new Date();

    // 8. Prepare order items and totals
    const orderItems = [];

    let subtotal = 0;
    let discount = 0;

    for (const cartItem of cart.items) {
      if (
        !Number.isInteger(cartItem.quantity) ||
        cartItem.quantity < 1
      ) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid cart quantity.",
          },
          { status: 400 }
        );
      }

      // Fetch active product
      const product = await Product.findOne({
        _id: cartItem.productId,
        status: "active",
      });

      if (!product) {
        return NextResponse.json(
          {
            success: false,
            message:
              "A product in your cart is no longer available.",
          },
          { status: 400 }
        );
      }

      // Find active variant
      const variant = product.variants.find(
        (item) =>
          item._id.toString() ===
            cartItem.variantId.toString() &&
          item.isActive
      );

      if (!variant) {
        return NextResponse.json(
          {
            success: false,
            message: `The selected variant of ${product.name} is unavailable.`,
          },
          { status: 400 }
        );
      }

      // Validate current stock
      if (variant.stock < cartItem.quantity) {
        return NextResponse.json(
          {
            success: false,
            message: `Only ${variant.stock} units of ${product.name} (${variant.name}) are available.`,
          },
          { status: 400 }
        );
      }

      // Calculate latest price on server
      const pricing = calculateVariantPrice(
        variant,
        offers,
        now
      );

      const lineSubtotal =
        pricing.originalPrice * cartItem.quantity;

      const lineDiscount =
        pricing.discountAmount * cartItem.quantity;

      const lineTotal =
        pricing.sellingPrice * cartItem.quantity;

      subtotal += lineSubtotal;
      discount += lineDiscount;

      orderItems.push({
        productId: product._id,
        variantId: variant._id,

        productName: product.name,
        productSlug: product.slug,
        variantName: variant.name,
        sku: variant.sku,
        image: product.images?.[0] || "",

        quantity: cartItem.quantity,

        originalPrice: pricing.originalPrice,
        sellingPrice: pricing.sellingPrice,
        discountPercent: pricing.discountPercent,
        discountAmount: pricing.discountAmount,

        lineTotal,
      });
    }

    // 9. Free shipping
    const shippingCharge = 0;

    // All amounts are in pence
    const totalAmount =
      subtotal - discount + shippingCharge;

    if (
      !Number.isInteger(totalAmount) ||
      totalAmount < 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid order total.",
        },
        { status: 400 }
      );
    }

    // 10. Create pending order
    const order = await Order.create({
      orderNumber: generateOrderNumber(),

      userId: user.userId,

      items: orderItems,

      shippingAddress: address,

      subtotal,
      discount,
      shippingCharge,
      totalAmount,

      currency: "GBP",

      paymentMethod: "online",
      paymentStatus: "pending",
      orderStatus: "pending",
    });

    // 11. Return order details
    return NextResponse.json(
      {
        success: true,
        message:
          "Order created successfully. Complete your payment to confirm it.",

        order: {
          orderId: order._id.toString(),
          orderNumber: order.orderNumber,

          subtotal: order.subtotal,
          discount: order.discount,
          shippingCharge: order.shippingCharge,
          totalAmount: order.totalAmount,

          currency: order.currency,
          paymentStatus: order.paymentStatus,
          orderStatus: order.orderStatus,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Checkout API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to create your order. Please try again.",
      },
      { status: 500 }
    );
  }
}
