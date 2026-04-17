import Link from "next/link";

const stats = [
  { value: "24/7", label: "Awareness for better habits" },
  { value: "10+", label: "Practical saving tips" },
  { value: "5", label: "Core learning sections" },
  { value: "100%", label: "Student-friendly design" },
];

const features = [
  {
    title: "Smart Energy Tips",
    desc: "Simple and practical advice for students, homes, and schools.",
  },
  {
    title: "Interactive Tools",
    desc: "Use calculators and quizzes to learn in a fun, modern way.",
  },
  {
    title: "Clean Visual System",
    desc: "A premium UI with gradients, dark mode, and organized sections.",
  },
];

const sections = [
  {
    title: "For Home",
    desc: "Learn how to reduce electricity waste in daily life with easy habits.",
    href: "/tips",
  },
  {
    title: "For Devices",
    desc: "Explore how lights, AC, fridges, and chargers affect energy use.",
    href: "/devices",
  },
  {
    title: "For Students",
    desc: "Discover how students can spread awareness in school and at home.",
    href: "/challenge",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <section className="relative isolate px-6 pb-20 pt-16 md:pb-28 md:pt-24">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: "var(--background)",
          }}
        />

        <div
          className="absolute left-1/2 top-0 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--primary) 30%, transparent) 0%, transparent 70%)",
          }}
        />

        <div
          className="absolute right-0 top-24 -z-10 h-72 w-72 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--secondary) 28%, transparent) 0%, transparent 70%)",
          }}
        />

        <div
          className="absolute bottom-0 left-0 -z-10 h-72 w-72 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--accent) 30%, transparent) 0%, transparent 70%)",
          }}
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span
              className="mb-5 inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold"
              style={{
                background:
                  "color-mix(in srgb, var(--secondary) 12%, var(--background))",
                border: "1px solid var(--border)",
                color: "var(--foreground)",
              }}
            >
              Next.js • Premium UI • Light & Dark Mode
            </span>

            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
              Build a smarter future by
              <span
                className="block"
                style={{
                  background: "var(--hero-gradient)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                saving energy every day
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 opacity-80 md:text-xl">
              Energy Save is a modern educational website that helps students,
              families, and schools understand how simple daily choices can
              reduce electricity waste and support a cleaner environment.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/tips"
                className="rounded-2xl px-6 py-3 text-base font-bold transition hover:scale-[1.02]"
                style={{
                  background: "var(--hero-gradient)",
                  color: "#fff",
                  boxShadow: "0 14px 40px rgba(0,0,0,0.12)",
                }}
              >
                Explore Tips
              </Link>

              <Link
                href="/calculator"
                className="rounded-2xl border px-6 py-3 text-base font-bold transition hover:scale-[1.02]"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--card)",
                  color: "var(--card-foreground)",
                }}
              >
                Open Calculator
              </Link>
            </div>

            <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4 md:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl p-4"
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div className="text-2xl font-extrabold">{stat.value}</div>
                  <div className="mt-1 text-sm opacity-75">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div
              className="rounded-[2rem] p-6 md:p-8"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                boxShadow: "0 20px 70px rgba(0,0,0,0.10)",
              }}
            >
              <div
                className="rounded-[1.5rem] p-6 md:p-8"
                style={{
                  background: "var(--hero-gradient)",
                  color: "#fff",
                }}
              >
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium opacity-85">
                      Energy Awareness Dashboard
                    </p>
                    <h2 className="mt-2 text-2xl font-bold">
                      Better habits start small
                    </h2>
                  </div>
                  <div className="rounded-2xl bg-white/15 px-4 py-2 text-sm font-semibold">
                    Live Concept
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-white/12 p-4 backdrop-blur-sm">
                    <div className="text-sm opacity-85">Daily Saving Goal</div>
                    <div className="mt-2 text-3xl font-extrabold">+35%</div>
                    <div className="mt-1 text-sm opacity-85">
                      Improve awareness through simple actions
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/12 p-4 backdrop-blur-sm">
                    <div className="text-sm opacity-85">Student Impact</div>
                    <div className="mt-2 text-3xl font-extrabold">High</div>
                    <div className="mt-1 text-sm opacity-85">
                      Easy content designed for learning
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {["Lighting", "Cooling", "Devices"].map((item, index) => (
                  <div
                    key={item}
                    className="rounded-2xl p-4"
                    style={{
                      background:
                        index === 0
                          ? "color-mix(in srgb, var(--secondary) 14%, var(--background))"
                          : index === 1
                          ? "color-mix(in srgb, var(--primary) 12%, var(--background))"
                          : "color-mix(in srgb, var(--accent) 18%, var(--background))",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <div className="text-sm font-semibold opacity-75">
                      Focus Area
                    </div>
                    <div className="mt-2 text-lg font-bold">{item}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 md:py-12">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className="rounded-[1.75rem] p-6 transition hover:-translate-y-1"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                boxShadow: "0 8px 28px rgba(0,0,0,0.06)",
              }}
            >
              <div
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-bold"
                style={{
                  background:
                    index === 0
                      ? "color-mix(in srgb, var(--secondary) 20%, white)"
                      : index === 1
                      ? "color-mix(in srgb, var(--primary) 18%, white)"
                      : "color-mix(in srgb, var(--accent) 24%, white)",
                  color: "var(--foreground)",
                }}
              >
                {index + 1}
              </div>
              <h3 className="mb-3 text-xl font-bold">{feature.title}</h3>
              <p className="leading-7 opacity-80">{feature.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 max-w-2xl">
          <span
            className="inline-block rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              background:
                "color-mix(in srgb, var(--primary) 10%, var(--background))",
              border: "1px solid var(--border)",
            }}
          >
            Main Sections
          </span>
          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            Explore the website in a clear and powerful way
          </h2>
          <p className="mt-4 text-lg opacity-80">
            Each section is designed to make the project feel complete,
            educational, and interactive.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {sections.map((item, index) => (
            <article
              key={item.title}
              className="group rounded-[2rem] p-7 transition hover:-translate-y-1"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                boxShadow: "0 16px 40px rgba(0,0,0,0.06)",
              }}
            >
              <div
                className="mb-6 h-2 w-24 rounded-full"
                style={{
                  background:
                    index === 0
                      ? "linear-gradient(90deg, var(--secondary), transparent)"
                      : index === 1
                      ? "linear-gradient(90deg, var(--primary), transparent)"
                      : "linear-gradient(90deg, var(--accent), transparent)",
                }}
              />
              <h3 className="text-2xl font-bold">{item.title}</h3>
              <p className="mt-4 leading-7 opacity-80">{item.desc}</p>
              <Link
                href={item.href}
                className="mt-6 inline-flex items-center text-sm font-bold"
                style={{ color: "var(--primary)" }}
              >
                View section →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div
          className="overflow-hidden rounded-[2rem] p-8 md:p-12"
          style={{
            background: "var(--hero-gradient)",
            color: "#fff",
            boxShadow: "0 22px 80px rgba(0,0,0,0.12)",
          }}
        >
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold md:text-4xl">
                Ready to take the project to the highest level?
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 opacity-95">
                Continue exploring the site, open the interactive calculator,
                read the tips, and build a complete energy awareness experience
                with modern design and strong organization.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 lg:justify-end">
              <Link
                href="/quiz"
                className="rounded-2xl bg-white px-6 py-3 text-base font-bold"
                style={{ color: "var(--primary)" }}
              >
                Start Quiz
              </Link>
              <Link
                href="/about"
                className="rounded-2xl border px-6 py-3 text-base font-bold"
                style={{
                  borderColor: "rgba(255,255,255,0.35)",
                  background: "rgba(255,255,255,0.12)",
                  color: "#fff",
                }}
              >
                About Project
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}