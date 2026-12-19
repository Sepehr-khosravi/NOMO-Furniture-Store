import { NextRequest, NextResponse } from "next/server";
import { createOtp } from "@/app/lib/auth/otp";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { error: "Invalid request body" },
        { status: 400 }
      );
    }

    const {
      phoneNumber,
      firstName,
      lastName,
    } = body;

    if (
      typeof phoneNumber !== "string" ||
      !/^09\d{9}$/.test(phoneNumber)
    ) {
      return NextResponse.json(
        {
          error:
            "Please enter your phone number using English digits only.",
        },
        { status: 400 }
      );
    }

    if (
      typeof firstName !== "string" ||
      !firstName.trim()
    ) {
      return NextResponse.json(
        { error: "First name is required" },
        { status: 400 }
      );
    }

    if (
      typeof lastName !== "string" ||
      !lastName.trim()
    ) {
      return NextResponse.json(
        { error: "Last name is required" },
        { status: 400 }
      );
    }

    const demoCode = await createOtp(
      phoneNumber,
      "register"
    );

    const userId = `demo-${phoneNumber}`;

    return NextResponse.json(
      {
        success: true,
        message: "Demo verification code generated",
        userId,
        demoCode,
        user: {
          id: userId,
          phoneNumber,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          phoneVerified: false,
          role: "CUSTOMER",
        },
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Invalid JSON body" },
        { status: 400 }
      );
    }

    console.error("POST /api/auth/register:", error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}