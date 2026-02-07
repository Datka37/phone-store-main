import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    // =========================
    // 1) TOKEN
    // =========================
    const token = searchParams.get("token");

    if (!token) {
      return NextResponse.json({ error: 2, message: "Missing token" });
    }

    if (token !== process.env.API_TOKEN) {
      return NextResponse.json({ error: 3, message: "Invalid token" });
    }

    // =========================
    // 2) INPUT PARAMETERS
    // =========================
    const name = searchParams.get("name");
    const original = searchParams.get("original");
    const discount = searchParams.get("discount");
    const imageUrl = searchParams.get("imageUrl");
    const inch = searchParams.get("inch");
    const capacity = searchParams.get("capacity");
    const rating = searchParams.get("rating");

    // các field optional (có default)
    const smemberDiscount = searchParams.get("smemberDiscount") || "0";
    const sstudentDiscount = searchParams.get("sstudentDiscount") || "0";

    // =========================
    // 3) CHECK MISSING DATA
    // =========================
    if (!name || !original || !discount || !imageUrl || !inch || !capacity || !rating) {
      return NextResponse.json({ error: 1, message: "Missing data" });
    }

    // =========================
    // 4) INSERT DB
    // =========================
    const newProduct = await prisma.product.create({
      data: {
        name,
        original: Number(original),
        discount: Number(discount),
        smemberDiscount: Number(smemberDiscount),
        sstudentDiscount: Number(sstudentDiscount),
        imageUrl,
        inch,
        capacity,
        rating: Number(rating),
      },
    });

    // =========================
    // 5) SUCCESS
    // =========================
    return NextResponse.json({
      error: 0,
      message: "Insert success",
      data: newProduct,
    });
  } catch (err) {
    return NextResponse.json({
      error: 9,
      message: "Database error",
      detail: String(err),
    });
  }
}
