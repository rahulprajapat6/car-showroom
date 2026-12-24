"use client";

import { useState, useEffect } from "react";
import type { Car } from "@/lib/cars";

export default function HomePage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [category, setCategory] = useState("All");
  const [selectedCarId, setSelectedCarId] = useState("");
  const [form, setForm] = useState({ customerName: "", phone: "", preferredDate: "" });
  const [statusMsg, setStatusMsg] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/cars?category=${encodeURIComponent(category)}`)
      .then((res) => res.json())
      .then((data) => {
        const list = data.cars || [];
        setCars(list);
        if (!selectedCarId && list.length > 0) {
          setSelectedCarId(list[0].id);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [category]);

  function handleSelectForBooking(carId: string) {
    setSelectedCarId(carId);
    setStatusMsg("");
    document.getElementById("test-drive-section")?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleBook(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedCarId) return;
    setStatusMsg("Booking...");

    const res = await fetch("/api/test-drive", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, carId: selectedCarId }),
    });
    const data = await res.json();

    if (res.ok) {
      setStatusMsg(`${data.message} (ID: ${data.booking.bookingId})`);
      setForm({ customerName: "", phone: "", preferredDate: "" });
    } else {
      setStatusMsg(data.error || "Booking failed.");
    }
  }

  const categories = ["All", "SUV", "Sedan", "Hatchback", "EV"];

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-10 flex flex-col gap-4 border-b border-zinc-800 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            MCP-Enabled Showroom
          </span>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-white">
            AutoVault Showroom
          </h1>
          <p className="mt-2 text-zinc-400">
            Browse cars or connect Claude directly to{" "}
            <code className="rounded bg-zinc-900 px-2 py-0.5 text-amber-300">/api/mcp</code>
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                category === cat
                  ? "bg-amber-400 text-black"
                  : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {loading ? (
        <p className="text-zinc-400">Loading showroom inventory...</p>
      ) : (
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <div
              key={car.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 transition hover:border-amber-400/50"
            >
              <img
                src={car.image}
                alt={`${car.brand} ${car.name}`}
                className="h-48 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-zinc-400">{car.brand}</p>
                    <h2 className="text-lg font-semibold text-white">{car.name}</h2>
                  </div>
                  <span className="rounded bg-zinc-900 px-2 py-1 text-xs text-amber-300">
                    {car.category}
                  </span>
                </div>
                <p className="mt-2 flex-1 text-sm text-zinc-400">{car.description}</p>
                <div className="mt-4 flex items-center justify-between border-t border-zinc-800 pt-4 text-xs text-zinc-300">
                  <span>
                    {car.fuel} • {car.transmission}
                  </span>
                  <span>{car.mileage}</span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-white">{car.priceLabel}</span>
                  <button
                    onClick={() => handleSelectForBooking(car.id)}
                    className="rounded-lg bg-amber-400 px-3 py-1.5 text-sm font-semibold text-black hover:bg-amber-300"
                  >
                    Book Test Drive
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      <section
        id="test-drive-section"
        className="mt-16 rounded-2xl border border-zinc-800 bg-zinc-950 p-6 md:p-8"
      >
        <div className="mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            Schedule a Visit
          </span>
          <h2 className="mt-1 text-2xl font-bold text-white">Book a Test Drive</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Select a vehicle and pick your preferred date.
          </p>
        </div>

        <form onSubmit={handleBook} className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">
              Select Car
            </label>
            <select
              required
              value={selectedCarId}
              onChange={(e) => setSelectedCarId(e.target.value)}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-sm text-white"
            >
              {cars.map((car) => (
                <option key={car.id} value={car.id}>
                  {car.brand} {car.name} — {car.priceLabel}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">
              Full Name
            </label>
            <input
              type="text"
              required
              placeholder="Enter your name"
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-sm text-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">
              Phone Number
            </label>
            <input
              type="tel"
              required
              placeholder="+91 98765 43210"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-sm text-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">
              Preferred Date
            </label>
            <input
              type="date"
              required
              value={form.preferredDate}
              onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-sm text-white"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full rounded-lg bg-amber-400 px-6 py-2.5 text-sm font-semibold text-black hover:bg-amber-300 md:w-auto"
            >
              Confirm Test Drive
            </button>
          </div>
        </form>

        {statusMsg && (
          <p className="mt-4 rounded-lg border border-zinc-800 bg-zinc-900 p-3 text-sm text-amber-300">
            {statusMsg}
          </p>
        )}
      </section>
    </main>
  );
}