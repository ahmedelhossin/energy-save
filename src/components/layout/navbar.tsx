"use client";

import { useState } from "react";
import Link from "next/link";
import { navigation } from "@/data/navigation";
import ThemeToggle from "@/components/theme/theme-toggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-xl"
      style={{
        background: "color-mix(in srgb, var(--background) 86%, transparent)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-extrabold shadow-lg"
            style={{
              background: "var(--hero-gradient)",
              color: "#fff",
              boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
            }}
          >
            E
          </div>

          <div>
            <div className="text-lg font-extrabold">Energy Save</div>
            <div className="text-xs opacity-70">Modern awareness platform</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold transition hover:opacity-75"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/calculator"
            className="hidden rounded-2xl px-4 py-2 text-sm font-bold lg:inline-flex"
            style={{
              background: "var(--hero-gradient)",
              color: "#fff",
            }}
          >
            Try Calculator
          </Link>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl xl:hidden"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--foreground)",
            }}
            aria-label="Toggle menu"
          >
            <span className="text-lg">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {open && (
        <div
          className="border-t px-6 pb-6 pt-4 xl:hidden"
          style={{
            background: "var(--background)",
            borderColor: "var(--border)",
          }}
        >
          <nav className="flex flex-col gap-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  color: "var(--foreground)",
                }}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/calculator"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-2xl px-4 py-3 text-center text-sm font-bold"
              style={{
                background: "var(--hero-gradient)",
                color: "#fff",
              }}
            >
              Try Calculator
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}