
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";

import { connectDB } from "@/config/db";
import User from "@/models/User";

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();

    const email = String(body.email || "")
      .trim()
      .toLowerCase();

    const password = String(body.password || "");

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email and password are required.",
        },
        { status: 400 }
      );
    }

    // Find only admin account
    const admin = await User.findOne({
      email,
      role: "admin",
    }).select("+password");

    // Generic error
    if (!admin || !admin.password) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password.",
        },
        { status: 401 }
      );
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(
      password,
      admin.password
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password.",
        },
        { status: 401 }
      );
    }

    // JWT secret
    const secret = process.env.SESSION_SECRET;

    if (!secret || secret.length < 32) {
      throw new Error(
        "SESSION_SECRET is missing or too short."
      );
    }

    const secretKey = new TextEncoder().encode(secret);

    // Create admin JWT
    const token = await new SignJWT({
      email: admin.email,
      name: admin.name,
      role: "admin",
    })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject(admin._id.toString())
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(secretKey);

    // Create response
    const response = NextResponse.json({
      success: true,
      message: "Admin login successful.",
      admin: {
        id: admin._id.toString(),
        name: admin.name,
        email: admin.email,
      },
    });

    // Separate admin session cookie
    response.cookies.set(
      "healthy9_admin_session",
      token,
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      }
    );

    return response;

  } catch (error) {
    console.error("Admin login API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Admin login failed. Please try again.",
      },
      { status: 500 }
    );
  }
}
