import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Lấy token trong RAM (active memory)
const activeTokens: Set<string> =
  (globalThis as any).activeTokens || new Set<string>();

(globalThis as any).activeTokens = activeTokens;

export async function POST(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    // =========================
    // 1) GET INPUT FROM URL
    // =========================
    const token = searchParams.get("token");
    const name = searchParams.get("name");
    const original = searchParams.get("original");
    const discount = searchParams.get("discount");
    const imageUrl = searchParams.get("imageUrl");
    const inch = searchParams.get("inch");
    const capacity = searchParams.get("capacity");
    const rating = searchParams.get("rating");

    // =========================
    // 2) CHECK TOKEN
    // =========================
    if (!token) {
      return NextResponse.json({
        errorCode: 2,
        message: "Missing token",
      });
    }

    if (!activeTokens.has(token)) {
      return NextResponse.json({
        errorCode: 3,
        message: "Invalid token",
      });
    }

    // =========================
    // 3) CHECK MISSING DATA
    // =========================
    if (
      !name ||
      !original ||
      !discount ||
      !imageUrl ||
      !inch ||
      !capacity ||
      !rating
    ) {
      return NextResponse.json({
        errorCode: 1,
        message: "Missing data",
      });
    }

    const originalNum = Number(original);
    const discountNum = Number(discount);
    const ratingNum = Number(rating);

    // Check data rule
    if (name.trim() === "" || originalNum <= 0 || discountNum < 0) {
      return NextResponse.json({
        errorCode: 1,
        message: "Invalid data",
      });
    }

    // =========================
    // 4) INSERT DB
    // =========================
    const newProduct = await prisma.product.create({
      data: {
        name: name.trim(),
        original: originalNum,
        discount: discountNum,
        imageUrl,
        inch,
        capacity,
        rating: ratingNum,

        // 2 field này có default 0 trong schema
        // smemberDiscount, sstudentDiscount => Prisma tự set
      },
    });

    // =========================
    // 5) RETURN RESULT
    // =========================
    return NextResponse.json({
      errorCode: 0,
      message: "Insert product success",
      newId: newProduct.id,
      data: newProduct,
    });
  } catch (err: any) {
    return NextResponse.json({
      errorCode: 9,
      message: "Database/System error",
      detail: err?.message,
    });
  }
}
