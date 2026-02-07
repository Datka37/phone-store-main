import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { id: "asc" },
    });

    const json = JSON.stringify(products, null, 2);

    return new NextResponse(json, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": 'attachment; filename="products.json"',
      },
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Export failed", error: String(error) },
      { status: 500 }
    );
  }
}
