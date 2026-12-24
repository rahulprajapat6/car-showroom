import { NextRequest, NextResponse } from "next/server";
import { CARS } from "@/lib/cars";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const fuel = searchParams.get("fuel");

  let result = CARS;
  if (category && category !== "All") {
    result = result.filter((c) => c.category.toLowerCase() === category.toLowerCase());
  }
  if (fuel && fuel !== "All") {
    result = result.filter((c) => c.fuel.toLowerCase() === fuel.toLowerCase());
  }

  return NextResponse.json({ cars: result });
}
