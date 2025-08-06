import { NextRequest, NextResponse } from "next/server";
import connectDB from "../lib/mongodb";
import { User } from "@/app/models/User";

export async function PUT(request: NextRequest) {
  await connectDB();

  const body = await request.json();
  const { userId, email } = body;

  try {
    const user = await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          email: email,
        },
      },
      { new: true }
    );

    if (!user) {
      return new NextResponse(JSON.stringify({ error: "User not found" }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new NextResponse(JSON.stringify(user), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new NextResponse(JSON.stringify({
      error: "Failed to update user",
      details: String(error),
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
