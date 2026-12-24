import { NextRequest, NextResponse } from "next/server";
import { CARS, bookings } from "@/lib/cars";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { carId, customerName, phone, preferredDate } = body;

    if (!carId || !customerName || !phone || !preferredDate) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const car = CARS.find((c) => c.id === carId);
    if (!car) {
      return NextResponse.json({ error: "Car not found." }, { status: 404 });
    }

    const booking = {
      bookingId: `TD-${Date.now().toString().slice(-6)}`,
      carId: car.id,
      carName: `${car.brand} ${car.name}`,
      customerName,
      phone,
      preferredDate,
      createdAt: new Date().toISOString(),
    };

    bookings.push(booking);

    return NextResponse.json({
      success: true,
      booking,
      message: `Test drive booked for ${booking.carName} on ${preferredDate}.`,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
}
