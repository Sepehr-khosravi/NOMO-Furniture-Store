import { NextRequest, NextResponse } from "next/server";
import { verifyOtp } from "@/app/lib/auth/otp";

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
      code,
      purpose,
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
      typeof code !== "string" ||
      !/^\d{6}$/.test(code)
    ) {
      return NextResponse.json(
        {
          error:
            "Please enter the verification code using English digits only.",
        },
        { status: 400 }
      );
    }

    if (
      purpose !== "login" &&
      purpose !== "register"
    ) {
      return NextResponse.json(
        { error: "Invalid verification purpose" },
        { status: 400 }
      );
    }

    const otpResult = await verifyOtp(
      phoneNumber,
      code,
      purpose
    );

    if (!otpResult.success) {
      return NextResponse.json(
        { error: otpResult.reason },
        { status: 401 }
      );
    }

    const user = {
      id: `demo-${phoneNumber}`,
      phoneNumber,
      firstName:
        typeof firstName === "string"
          ? firstName.trim()
          : "کاربر",
      lastName:
        typeof lastName === "string"
          ? lastName.trim()
          : "نمایشی",
      phoneVerified: true,
      role: "CUSTOMER",
    };

    return NextResponse.json(
      {
        success: true,
        message: "Demo verification successful",
        user,
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Invalid JSON body" },
        { status: 400 }
      );
    }

    console.error(
      "POST /api/auth/verify:",
      error
    );

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}