"use client";

import { useState } from "react";

const deviceList = [
  { name: "Light Bulb", watt: 10 },
  { name: "Fan", watt: 75 },
  { name: "Air Conditioner", watt: 1500 },
  { name: "Refrigerator", watt: 200 },
  { name: "Laptop", watt: 65 },
  { name: "TV", watt: 120 },
];

export default function CalculatorPage() {
  const [selected, setSelected] = useState(deviceList[0]);
  const [hours, setHours] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const h = Number(hours);

    if (!h || h <= 0) return;

    const energy = (selected.watt * h) / 1000;
    setResult(Number(energy.toFixed(2)));
  };

  const getLevel = () => {
    if (!result) return null;

    if (result < 1) return { text: "Low usage ✅", color: "green" };
    if (result < 3) return { text: "Moderate ⚠️", color: "orange" };
    return { text: "High usage ❌", color: "red" };
  };

  const level = getLevel();

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold">Energy Calculator</h1>
        <p className="mt-3 opacity-80">
          Calculate how much electricity your device uses per day.
        </p>
      </div>

      <div
        className="rounded-[2rem] p-8"
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
        }}
      >
        {/* device select */}
        <div className="mb-6">
          <label className="mb-2 block font-semibold">
            Select Device
          </label>

          <select
            value={selected.name}
            onChange={(e) =>
              setSelected(
                deviceList.find((d) => d.name === e.target.value)!
              )
            }
            className="w-full rounded-xl border p-3"
          >
            {deviceList.map((device) => (
              <option key={device.name}>{device.name}</option>
            ))}
          </select>
        </div>

        {/* hours */}
        <div className="mb-6">
          <label className="mb-2 block font-semibold">
            Hours per day
          </label>

          <input
            type="number"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            placeholder="e.g. 5"
            className="w-full rounded-xl border p-3"
          />
        </div>

        {/* button */}
        <button
          onClick={calculate}
          className="w-full rounded-xl py-3 font-bold"
          style={{
            background: "var(--hero-gradient)",
            color: "#fff",
          }}
        >
          Calculate
        </button>

        {/* result */}
        {result !== null && (
          <div
            className="mt-8 rounded-2xl p-6 text-center"
            style={{
              background:
                "color-mix(in srgb, var(--primary) 12%, var(--background))",
              border: "1px solid var(--border)",
            }}
          >
            <h2 className="text-3xl font-extrabold">
              {result} kWh / day
            </h2>

            {level && (
              <p className="mt-3 text-lg font-semibold">
                {level.text}
              </p>
            )}

            <p className="mt-4 text-sm opacity-80">
              Tip: Reduce usage time or switch to more efficient devices.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}