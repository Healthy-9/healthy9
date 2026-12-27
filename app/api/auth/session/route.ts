
import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
// import connectDB from "@/config/db";
import { connectDB } from "@/config/db";
import User from "@/models/User";

const secret = new TextEncoder().encode(process.env.SESSION_SECRET);

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    // Check Admin Session
    const adminToken = request.cookies.get("healthy9_admin_session")?.value;

    if (adminToken) {
      try {
        const { payload } = await jwtVerify(adminToken, secret);

        if (payload.role === "admin" && payload.email) {
          const admin = await User.findOne({
            email: payload.email,
            role: "admin",
          }).select("_id");

          if (admin) {
            return NextResponse.json({
              authenticated: true,
              role: "admin",
            });
          }
        }
      } catch {
        // Invalid or expired admin token
      }
    }

    // Check Customer Session
    const customerToken = request.cookies.get("healthy9_session")?.value;

    if (customerToken) {
      try {
        const { payload } = await jwtVerify(customerToken, secret);

        if (payload.email) {
          const customer = await User.findOne({
            email: payload.email,
            role: "customer",
          }).select("_id");

          if (customer) {
            return NextResponse.json({
              authenticated: true,
              role: "customer",
            });
          }
        }
      } catch {
        // Invalid or expired customer token
      }
    }

    return NextResponse.json({
      authenticated: false,
      role: "guest",
    });
  } catch (error) {
    console.error("Session check failed:", error);

    return NextResponse.json(
      { authenticated: false, role: "guest" },
      { status: 500 }
    );
  }
}
