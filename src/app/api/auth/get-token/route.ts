import { NextResponse } from "next/server";
import crypto from "crypto";

const activeTokens = (globalThis as any).activeTokens || new Set<string>();
(globalThis as any).activeTokens = activeTokens;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { username, password } = body;

    // tài khoản lấy từ .env
    const adminUser = process.env.ADMIN_USER;
    const adminPass = process.env.ADMIN_PASS;

    if (username !== adminUser || password !== adminPass) {
      return NextResponse.json(
        { errorCode: 1, message: "Invalid username or password" },
        { status: 401 }
      );
    }

    // generate token động
    const generatedToken = crypto.randomUUID();

    // lưu token vào session list (RAM)
    activeTokens.add(generatedToken);

    return NextResponse.json({
      errorCode: 0,
      generatedToken,
    });
  } catch (err: any) {
    return NextResponse.json(
      { errorCode: 9, message: err.message },
      { status: 500 }
    );
  }
}
