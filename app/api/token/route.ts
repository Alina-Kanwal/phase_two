import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth-server";
import jwt from "jsonwebtoken";

export async function GET(request: NextRequest) {
  try {
    // Get session from Better Auth
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Not authenticated" },
        { status: 401 }
      );
    }

    // Create JWT token for backend API
    const token = jwt.sign(
      {
        user_id: session.user.id,
        email: session.user.email,
        name: session.user.name,
      },
      process.env.BETTER_AUTH_SECRET!,
      {
        expiresIn: "7d",
        algorithm: "HS256",
      }
    );

    return NextResponse.json({
      token,
      user: session.user,
    });
  } catch (error) {
    console.error("Token generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate token" },
      { status: 500 }
    );
  }
}
