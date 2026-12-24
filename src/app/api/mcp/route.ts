import { NextRequest, NextResponse } from "next/server";
import { CARS, bookings } from "@/lib/cars";

const TOOLS = [
  {
    name: "list_cars",
    description: "List cars in the showroom inventory. Optionally filter by category (SUV, Sedan, Hatchback, EV), fuel type (Petrol, Diesel, Electric, Hybrid), or maximum price in INR.",
    inputSchema: {
      type: "object",
      properties: {
        category: { type: "string", enum: ["SUV", "Sedan", "Hatchback", "EV"] },
        fuel: { type: "string", enum: ["Petrol", "Diesel", "Electric", "Hybrid"] },
        maxPriceInr: { type: "number", description: "Maximum price in INR" },
      },
    },
  },
  {
    name: "get_car_details",
    description: "Get full specifications and price for a specific car by ID or name.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Car ID (e.g. car-1) or car name (e.g. Nexon)" },
      },
      required: ["query"],
    },
  },
  {
    name: "book_test_drive",
    description: "Book a test drive for a customer at the showroom.",
    inputSchema: {
      type: "object",
      properties: {
        carId: { type: "string", description: "ID of the car (e.g. car-1)" },
        customerName: { type: "string" },
        phone: { type: "string" },
        preferredDate: { type: "string", description: "YYYY-MM-DD" },
      },
      required: ["carId", "customerName", "phone", "preferredDate"],
    },
  },
];

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, Mcp-Session-Id",
  };
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() });
}

export async function GET() {
  return NextResponse.json(
    {
      name: "car-showroom-mcp",
      version: "1.0.0",
      status: "ok",
      tools: TOOLS.map((t) => t.name),
    },
    { headers: corsHeaders() }
  );
}

export async function POST(req: NextRequest) {
  let body: {
    jsonrpc?: string;
    id?: string | number | null;
    method?: string;
    params?: Record<string, unknown>;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
      { status: 400, headers: corsHeaders() }
    );
  }

  const { id = null, method, params = {} } = body;

  // 1. Initialize handshake
  if (method === "initialize") {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: {
            name: "car-showroom-mcp",
            version: "1.0.0",
          },
        },
      },
      { headers: corsHeaders() }
    );
  }

  // 2. Notification acknowledgment
  if (method === "notifications/initialized") {
    return new NextResponse(null, { status: 202, headers: corsHeaders() });
  }

  // 3. List available tools
  if (method === "tools/list") {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id,
        result: { tools: TOOLS },
      },
      { headers: corsHeaders() }
    );
  }

  // 4. Execute tool call
  if (method === "tools/call") {
    const toolName = params.name as string;
    const args = (params.arguments as Record<string, unknown>) || {};

    if (toolName === "list_cars") {
      let filtered = CARS;
      if (typeof args.category === "string") {
        filtered = filtered.filter(
          (c) => c.category.toLowerCase() === args.category!.toString().toLowerCase()
        );
      }
      if (typeof args.fuel === "string") {
        filtered = filtered.filter(
          (c) => c.fuel.toLowerCase() === args.fuel!.toString().toLowerCase()
        );
      }
      if (typeof args.maxPriceInr === "number") {
        filtered = filtered.filter((c) => c.priceInr <= (args.maxPriceInr as number));
      }

      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id,
          result: {
            content: [
              {
                type: "text",
                text: JSON.stringify(
                  filtered.map((c) => ({
                    id: c.id,
                    name: `${c.brand} ${c.name}`,
                    category: c.category,
                    fuel: c.fuel,
                    price: c.priceLabel,
                    mileage: c.mileage,
                  })),
                  null,
                  2
                ),
              },
            ],
          },
        },
        { headers: corsHeaders() }
      );
    }

    if (toolName === "get_car_details") {
      const q = String(args.query || "").toLowerCase();
      const car = CARS.find(
        (c) =>
          c.id.toLowerCase() === q ||
          c.name.toLowerCase().includes(q) ||
          c.brand.toLowerCase().includes(q)
      );

      if (!car) {
        return NextResponse.json(
          {
            jsonrpc: "2.0",
            id,
            result: {
              isError: true,
              content: [{ type: "text", text: `No car found matching "${args.query}".` }],
            },
          },
          { headers: corsHeaders() }
        );
      }

      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(car, null, 2) }],
          },
        },
        { headers: corsHeaders() }
      );
    }

    if (toolName === "book_test_drive") {
      const car = CARS.find((c) => c.id === String(args.carId));
      if (!car) {
        return NextResponse.json(
          {
            jsonrpc: "2.0",
            id,
            result: {
              isError: true,
              content: [{ type: "text", text: `Car ID "${args.carId}" not found.` }],
            },
          },
          { headers: corsHeaders() }
        );
      }

      const booking = {
        bookingId: `TD-${Date.now().toString().slice(-6)}`,
        carId: car.id,
        carName: `${car.brand} ${car.name}`,
        customerName: String(args.customerName),
        phone: String(args.phone),
        preferredDate: String(args.preferredDate),
        createdAt: new Date().toISOString(),
      };
      bookings.push(booking);

      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id,
          result: {
            content: [
              {
                type: "text",
                text: `Test drive confirmed! Booking ID: ${booking.bookingId} for ${booking.carName} on ${booking.preferredDate} (${booking.customerName}, ${booking.phone}).`,
              },
            ],
          },
        },
        { headers: corsHeaders() }
      );
    }

    return NextResponse.json(
      { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${toolName}` } },
      { status: 400, headers: corsHeaders() }
    );
  }

  return NextResponse.json(
    { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } },
    { status: 400, headers: corsHeaders() }
  );
}
