import { devices } from "@/data/devices";

export default function DevicesPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      
      {/* HEADER */}
      <section className="mb-14 max-w-3xl">
        <span
          className="inline-block rounded-full px-4 py-2 text-sm font-semibold"
          style={{
            background:
              "color-mix(in srgb, var(--secondary) 12%, var(--background))",
            border: "1px solid var(--border)",
          }}
        >
          Devices & Usage
        </span>

        <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">
          Understand how devices use energy
        </h1>

        <p className="mt-4 text-lg leading-8 opacity-80">
          Learn how common devices affect electricity consumption and how simple
          habits can improve efficiency and reduce waste.
        </p>
      </section>

      {/* GRID */}
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {devices.map((device, index) => (
          <article
            key={index}
            className="group relative overflow-hidden rounded-[2rem] p-6 transition hover:-translate-y-1"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              boxShadow: "0 14px 40px rgba(0,0,0,0.06)",
            }}
          >
            {/* top gradient line */}
            <div
              className="absolute inset-x-0 top-0 h-1"
              style={{
                background:
                  device.color === "accent"
                    ? "linear-gradient(90deg, var(--accent), transparent)"
                    : device.color === "secondary"
                    ? "linear-gradient(90deg, var(--secondary), transparent)"
                    : "linear-gradient(90deg, var(--primary), transparent)",
              }}
            />

            {/* title */}
            <h2 className="mb-3 text-2xl font-bold">{device.name}</h2>

            {/* description */}
            <p className="mb-5 leading-7 opacity-80">
              {device.description}
            </p>

            {/* tips */}
            <ul className="mb-6 space-y-2 text-sm">
              {device.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span style={{ color: "var(--primary)" }}>✔</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            {/* impact badge */}
            <div className="flex items-center justify-between">
              <span
                className="rounded-full px-4 py-2 text-xs font-bold"
                style={{
                  background:
                    "color-mix(in srgb, var(--primary) 12%, var(--background))",
                  border: "1px solid var(--border)",
                }}
              >
                Impact: {device.impact}
              </span>

              <span
                className="text-sm font-bold transition group-hover:translate-x-1"
                style={{ color: "var(--primary)" }}
              >
                Learn →
              </span>
            </div>
          </article>
        ))}
      </section>

      {/* CTA SECTION */}
      <section className="mt-20">
        <div
          className="rounded-[2rem] p-8 md:p-10"
          style={{
            background: "var(--hero-gradient)",
            color: "#fff",
          }}
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold">
                Start improving your usage today
              </h2>
              <p className="mt-4 text-lg opacity-95">
                You don’t need big changes. Just start with small habits and you
                will see a difference.
              </p>
            </div>

            <div className="flex items-center">
              <a
                href="/tips"
                className="rounded-2xl bg-white px-6 py-3 font-bold"
                style={{ color: "var(--primary)" }}
              >
                Explore Tips →
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}