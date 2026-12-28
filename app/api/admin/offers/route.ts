
import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/config/db";
// import Offer from "@/models/Offer";
import Offer from "@/models/Offers";
import { getAdminSession } from "@/lib/admin-auth";

// -----------------------------
// GET ALL OFFERS
// -----------------------------

export async function GET(request: NextRequest) {
  try {
    const admin = await getAdminSession();

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized. Admin access required.",
        },
        { status: 401 }
      );
    }

    await connectDB();

    const { searchParams } = new URL(request.url);

    const status = searchParams.get("status");
    const scope = searchParams.get("scope");
    const search = searchParams.get("search");

    const filter: Record<string, unknown> = {};

    if (status && ["active", "inactive"].includes(status)) {
      filter.status = status;
    }

    if (scope && ["global", "selected"].includes(scope)) {
      filter.scope = scope;
    }

    if (search?.trim()) {
      const searchRegex = new RegExp(
        search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i"
      );

      filter.name = searchRegex;
    }

    const offers = await Offer.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      count: offers.length,
      offers,
    });
  } catch (error) {
    console.error("GET Admin Offers Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch offers.",
      },
      { status: 500 }
    );
  }
}

// -----------------------------
// CREATE NEW OFFER
// -----------------------------

export async function POST(request: NextRequest) {
  try {
    const admin = await getAdminSession();

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized. Admin access required.",
        },
        { status: 401 }
      );
    }

    await connectDB();

    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid offer data.",
        },
        { status: 400 }
      );
    }

    const data = body as Record<string, unknown>;

    const name =
      typeof data.name === "string" ? data.name.trim() : "";

    const discountPercent = data.discountPercent;

    const scope = data.scope;
    const status = data.status ?? "inactive";

    if (!name) {
      return NextResponse.json(
        {
          success: false,
          message: "Offer name is required.",
        },
        { status: 400 }
      );
    }

    if (
      typeof discountPercent !== "number" ||
      !Number.isFinite(discountPercent) ||
      discountPercent < 1 ||
      discountPercent > 99
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Discount must be between 1 and 99 percent.",
        },
        { status: 400 }
      );
    }

    if (!["global", "selected"].includes(scope as string)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid offer scope.",
        },
        { status: 400 }
      );
    }

    if (!["active", "inactive"].includes(status as string)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid offer status.",
        },
        { status: 400 }
      );
    }

    const startAt =
      data.startAt === undefined || data.startAt === null || data.startAt === ""
        ? undefined
        : new Date(data.startAt as string);

    const endAt =
      data.endAt === undefined || data.endAt === null || data.endAt === ""
        ? undefined
        : new Date(data.endAt as string);

    if (
      (startAt && Number.isNaN(startAt.getTime())) ||
      (endAt && Number.isNaN(endAt.getTime()))
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid offer dates.",
        },
        { status: 400 }
      );
    }

    if (startAt && endAt && endAt <= startAt) {
      return NextResponse.json(
        {
          success: false,
          message: "End date must be later than start date.",
        },
        { status: 400 }
      );
    }

    // Only one global offer can be active at a time.
    if (scope === "global" && status === "active") {
      const existingGlobalOffer = await Offer.findOne({
        scope: "global",
        status: "active",
      }).select("_id name");

      if (existingGlobalOffer) {
        return NextResponse.json(
          {
            success: false,
            message: `Another global offer is already active: ${existingGlobalOffer.name}. Deactivate it first.`,
          },
          { status: 409 }
        );
      }
    }

   const offer = await Offer.create({
  name,
  discountPercent,
  scope: scope as "global" | "selected",
  status: status as "active" | "inactive",
  startAt,
  endAt,
});

    return NextResponse.json(
      {
        success: true,
        message: "Offer created successfully.",
        offer,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("POST Admin Offer Error:", error);

    if (
      error instanceof Error &&
      error.name === "ValidationError"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: error.message,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create offer.",
      },
      { status: 500 }
    );
  }
}
