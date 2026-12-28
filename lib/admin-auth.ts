
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

import { connectDB } from "@/config/db";
import User from "@/models/User";

export interface AdminSession {
  userId: string;
  email: string;
  name: string;
}

export async function getAdminSession(): Promise<AdminSession | null> {
  try {
    const cookieStore = await cookies();

    const token = cookieStore.get(
      "healthy9_admin_session"
    )?.value;

    if (!token) {
      return null;
    }

    const secret = process.env.SESSION_SECRET;

    if (!secret || secret.length < 32) {
      throw new Error("SESSION_SECRET is missing or invalid.");
    }

    const secretKey = new TextEncoder().encode(secret);

    const { payload } = await jwtVerify(token, secretKey, {
      algorithms: ["HS256"],
    });

    if (
      typeof payload.sub !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.name !== "string" ||
      payload.role !== "admin"
    ) {
      return null;
    }

    await connectDB();

    const admin = await User.findOne({
      _id: payload.sub,
      email: payload.email,
      role: "admin",
    }).select("_id email name");

    if (!admin) {
      return null;
    }

    return {
      userId: admin._id.toString(),
      email: admin.email,
      name: admin.name,
    };
  } catch {
    return null;
  }
}
