export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      {/* HEADER */}
      <div className="mb-12 max-w-3xl">
        <span
          className="inline-block rounded-full px-4 py-2 text-sm font-semibold"
          style={{
            background:
              "color-mix(in srgb, var(--secondary) 12%, var(--background))",
            border: "1px solid var(--border)",
          }}
        >
          About the Project
        </span>

        <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">
          Energy Save Platform
        </h1>

        <p className="mt-4 text-lg opacity-80">
          A modern educational experience designed to make energy awareness
          simple, practical, and impactful.
        </p>
      </div>

      {/* MAIN CARD */}
      <div
        className="relative overflow-hidden rounded-[2rem] p-10 transition"
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
        }}
      >
        {/* gradient glow */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(circle at top right, var(--primary), transparent)",
          }}
        />

        <div className="relative z-10 space-y-6 text-lg leading-8">
          <p className="opacity-90">
            <span className="font-semibold">Energy Save</span> is a modern
            educational website built to spread awareness about saving
            electricity in simple and practical ways.
          </p>

          <p className="opacity-85">
            The goal of the project is to help students, families, and schools
            understand how small daily habits can make a real difference in
            reducing energy consumption.
          </p>

          <p className="opacity-85">
            This project is built using modern technologies like{" "}
            <span className="font-semibold">Next.js</span>, with a highly
            organized structure, dark/light mode support, and a clean visual
            identity based on white, cyan, gold, and purple.
          </p>
        </div>

        {/* bottom accent */}
        <div
          className="absolute inset-x-0 bottom-0 h-1"
          style={{ background: "var(--hero-gradient)" }}
        />
      </div>

      {/* EXTRA SECTION (simple but strong) */}
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Purpose",
            text: "Build awareness and encourage better daily habits.",
          },
          {
            title: "Approach",
            text: "Simple explanations with practical real-life examples.",
          },
          {
            title: "Vision",
            text: "A smarter generation that understands energy impact.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="rounded-[1.5rem] p-6 transition hover:-translate-y-1"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
            <p className="text-sm opacity-80">{item.text}</p>
          </div>
        ))}
      </div>
    </main>
  );
}