export interface Car {
  id: string;
  name: string;
  brand: string;
  category: "SUV" | "Sedan" | "Hatchback" | "EV";
  fuel: "Petrol" | "Diesel" | "Electric" | "Hybrid";
  transmission: "Manual" | "Automatic";
  priceInr: number;
  priceLabel: string;
  year: number;
  mileage: string;
  available: boolean;
  image: string;
  description: string;
}

export const CARS: Car[] = [
  {
    id: "car-1",
    name: "XUV700 AX7L",
    brand: "Mahindra",
    category: "SUV",
    fuel: "Diesel",
    transmission: "Automatic",
    priceInr: 2450000,
    priceLabel: "₹24.50 Lakh",
    year: 2026,
    mileage: "16.5 km/l",
    available: true,
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
    description: "7-seater flagship SUV with ADAS, panoramic sunroof, and dual HD screens.",
  },
  {
    id: "car-2",
    name: "Nexon.ev Empowered+",
    brand: "Tata",
    category: "EV",
    fuel: "Electric",
    transmission: "Automatic",
    priceInr: 1699000,
    priceLabel: "₹16.99 Lakh",
    year: 2026,
    mileage: "489 km range",
    available: true,
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=900&q=80",
    description: "Long-range electric compact SUV with fast charging and ventilated seats.",
  },
  {
    id: "car-3",
    name: "Virtus GT Plus",
    brand: "Volkswagen",
    category: "Sedan",
    fuel: "Petrol",
    transmission: "Automatic",
    priceInr: 1940000,
    priceLabel: "₹19.40 Lakh",
    year: 2026,
    mileage: "18.6 km/l",
    available: true,
    image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=900&q=80",
    description: "Performance turbo sedan with 1.5L TSI engine and 5-star safety rating.",
  },
  {
    id: "car-4",
    name: "i20 N Line N8",
    brand: "Hyundai",
    category: "Hatchback",
    fuel: "Petrol",
    transmission: "Automatic",
    priceInr: 1252000,
    priceLabel: "₹12.52 Lakh",
    year: 2026,
    mileage: "20.2 km/l",
    available: true,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80",
    description: "Sporty hatchback with tuned exhaust, Bose audio, and DCT gearbox.",
  },
  {
    id: "car-5",
    name: "Innova Hycross ZX(O)",
    brand: "Toyota",
    category: "SUV",
    fuel: "Hybrid",
    transmission: "Automatic",
    priceInr: 3098000,
    priceLabel: "₹30.98 Lakh",
    year: 2026,
    mileage: "23.2 km/l",
    available: true,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
    description: "Strong-hybrid family MPV with ottoman captain seats and high fuel efficiency.",
  },
];

export interface Booking {
  bookingId: string;
  carId: string;
  carName: string;
  customerName: string;
  phone: string;
  preferredDate: string;
  createdAt: string;
}

const globalForBookings = globalThis as unknown as {
  showroomBookings?: Booking[];
};

export const bookings: Booking[] =
  globalForBookings.showroomBookings ?? (globalForBookings.showroomBookings = []);
