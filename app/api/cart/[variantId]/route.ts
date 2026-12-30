
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

import { connectDB } from "@/config/db";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import { getSessionUser } from "@/lib/auth";

interface RouteContext {
  params: Promise<{
    variantId: string;
  }>;
}

// UPDATE QUANTITY
export async function PATCH(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please login." },
        { status: 401 }
      );
    }

    const { variantId } = await params;

    if (!mongoose.Types.ObjectId.isValid(variantId)) {
      return NextResponse.json(
        { success: false, message: "Invalid variant ID." },
        { status: 400 }
      );
    }

    const body: unknown = await request.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid request." },
        { status: 400 }
      );
    }

    const { quantity } = body as Record<string, unknown>;

    if (
      typeof quantity !== "number" ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid quantity." },
        { status: 400 }
      );
    }

    await connectDB();

    const cart = await Cart.findOne({ userId: user.userId });

    if (!cart) {
      return NextResponse.json(
        { success: false, message: "Cart not found." },
        { status: 404 }
      );
    }

    const cartItem = cart.items.find(
      (item) => item.variantId.toString() === variantId
    );

    if (!cartItem) {
      return NextResponse.json(
        { success: false, message: "Cart item not found." },
        { status: 404 }
      );
    }

    const product = await Product.findOne({
      _id: cartItem.productId,
      status: "active",
    });

    const variant = product?.variants.find(
      (item) =>
        item._id.toString() === variantId && item.isActive
    );

    if (!variant) {
      return NextResponse.json(
        { success: false, message: "Product variant is unavailable." },
        { status: 404 }
      );
    }

    if (quantity > variant.stock) {
      return NextResponse.json(
        {
          success: false,
          message: `Only ${variant.stock} units are available.`,
        },
        { status: 400 }
      );
    }

    cartItem.quantity = quantity;

    await cart.save();

    return NextResponse.json({
      success: true,
      message: "Cart quantity updated.",
    });
  } catch (error) {
    console.error("PATCH Cart Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to update cart." },
      { status: 500 }
    );
  }
}

// REMOVE ITEM
export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please login." },
        { status: 401 }
      );
    }

    const { variantId } = await params;

    if (!mongoose.Types.ObjectId.isValid(variantId)) {
      return NextResponse.json(
        { success: false, message: "Invalid variant ID." },
        { status: 400 }
      );
    }

    await connectDB();

    const cart = await Cart.findOne({ userId: user.userId });

    if (!cart) {
      return NextResponse.json(
        { success: false, message: "Cart not found." },
        { status: 404 }
      );
    }

    cart.items = cart.items.filter(
      (item) => item.variantId.toString() !== variantId
    );

    await cart.save();

    return NextResponse.json({
      success: true,
      message: "Product removed from cart.",
    });
  } catch (error) {
    console.error("DELETE Cart Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to remove cart item." },
      { status: 500 }
    );
  }
}
