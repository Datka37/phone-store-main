import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// activeTokens lưu trong RAM
const activeTokens = (globalThis as any).activeTokens || new Set<string>();
(globalThis as any).activeTokens = activeTokens;

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    // 1) CHECK TOKEN
    const token = searchParams.get("token");
    if (!token || !activeTokens.has(token)) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    // 2) FILTER PARAMS
    const name = searchParams.get("name");
    const capacity = searchParams.get("capacity");
    const inch = searchParams.get("inch");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");

    // 3) BUILD WHERE
    const where: any = {};

    if (name) {
      where.name = { contains: name, mode: "insensitive" };
    }

    if (capacity) where.capacity = capacity;
    if (inch) where.inch = inch;

    // filter theo original (giá gốc)
    if (minPrice || maxPrice) {
      where.original = {};
      if (minPrice) where.original.gte = Number(minPrice);
      if (maxPrice) where.original.lte = Number(maxPrice);
    }

    // 4) QUERY
    const products = await prisma.product.findMany({
      where,
      orderBy: { id: "desc" },
    });

    // 5) RETURN
    return NextResponse.json({
      errorCode: 0,
      total: products.length,
      data: products,
    });
  } catch (err: any) {
    return NextResponse.json(
      { errorCode: 9, message: err.message },
      { status: 500 }
    );
  }
}
