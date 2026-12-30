
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

import { connectDB } from "@/config/db";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import Offer from "@/models/Offers";
import { getSessionUser } from "@/lib/auth";
import { calculateVariantPrice } from "@/lib/offer-pricing";

export async function GET() {
  try {
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please login to view your cart." },
        { status: 401 }
      );
    }

    await connectDB();

    const cart = await Cart.findOne({ userId: user.userId }).lean();

    if (!cart || cart.items.length === 0) {
      return NextResponse.json({
        success: true,
        items: [],
        summary: {
          subtotal: 0,
          discount: 0,
          total: 0,
          totalQuantity: 0,
        },
      });
    }

    const offers = await Offer.find({
      status: "active",
      scope: { $in: ["global", "selected"] },
    }).lean();

    const now = new Date();
    const items = [];

    let subtotal = 0;
    let discount = 0;
    let total = 0;
    let totalQuantity = 0;

    for (const cartItem of cart.items) {
      const product = await Product.findOne({
        _id: cartItem.productId,
        status: "active",
      }).lean();

      if (!product) continue;

      const variant = product.variants.find(
        (item) =>
          item._id.toString() === cartItem.variantId.toString() &&
          item.isActive
      );

      if (!variant) continue;

      const pricing = calculateVariantPrice(variant, offers, now);

      const lineSubtotal = pricing.originalPrice * cartItem.quantity;
      const lineDiscount = pricing.discountAmount * cartItem.quantity;
      const lineTotal = pricing.sellingPrice * cartItem.quantity;

      subtotal += lineSubtotal;
      discount += lineDiscount;
      total += lineTotal;
      totalQuantity += cartItem.quantity;

      items.push({
        productId: product._id.toString(),
        variantId: variant._id.toString(),
        name: product.name,
        slug: product.slug,
        image: product.images?.[0] || "",
        variantName: variant.name,
        sku: variant.sku,
        quantity: cartItem.quantity,
        stock: variant.stock,
        originalPrice: pricing.originalPrice,
        discountPercent: pricing.discountPercent,
        discountAmount: pricing.discountAmount,
        sellingPrice: pricing.sellingPrice,
        appliedOffer: pricing.appliedOffer,
        lineSubtotal,
        lineDiscount,
        lineTotal,
      });
    }

    return NextResponse.json({
      success: true,
      items,
      summary: {
        subtotal,
        discount,
        total,
        totalQuantity,
      },
    });
  } catch (error) {
    console.error("GET Cart Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch cart." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please login to add items to your cart." },
        { status: 401 }
      );
    }

    const body: unknown = await request.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid request data." },
        { status: 400 }
      );
    }

    const { productId, variantId, quantity = 1 } =
      body as Record<string, unknown>;

    if (
      typeof productId !== "string" ||
      !mongoose.Types.ObjectId.isValid(productId) ||
      typeof variantId !== "string" ||
      !mongoose.Types.ObjectId.isValid(variantId) ||
      typeof quantity !== "number" ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid product, variant or quantity." },
        { status: 400 }
      );
    }

    await connectDB();

    const product = await Product.findOne({
      _id: productId,
      status: "active",
    });

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product is unavailable." },
        { status: 404 }
      );
    }

    const variant = product.variants.find(
      (item) =>
        item._id.toString() === variantId && item.isActive
    );

    if (!variant) {
      return NextResponse.json(
        { success: false, message: "Product variant is unavailable." },
        { status: 404 }
      );
    }

    const cart = await Cart.findOneAndUpdate(
      { userId: user.userId },
      { $setOnInsert: { userId: user.userId, items: [] } },
      { new: true, upsert: true }
    );

    const existingItem = cart.items.find(
      (item) =>
        item.productId.toString() === productId &&
        item.variantId.toString() === variantId
    );

    const newQuantity = existingItem
      ? existingItem.quantity + quantity
      : quantity;

    if (variant.stock < newQuantity) {
      return NextResponse.json(
        {
          success: false,
          message: `Only ${variant.stock} units are available.`,
        },
        { status: 400 }
      );
    }

    if (existingItem) {
      existingItem.quantity = newQuantity;
    } else {
      cart.items.push({
        productId: new mongoose.Types.ObjectId(productId),
        variantId: new mongoose.Types.ObjectId(variantId),
        quantity,
      });
    }

    await cart.save();

    return NextResponse.json({
      success: true,
      message: "Product added to cart.",
      cartCount: cart.items.reduce(
        (sum, item) => sum + item.quantity,
        0
      ),
    });
  } catch (error) {
    console.error("POST Cart Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to add product to cart." },
      { status: 500 }
    );
  }
}
