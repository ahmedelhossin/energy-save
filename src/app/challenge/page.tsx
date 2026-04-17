export default function ChallengePage() {
  const challenges = [
    "Turn off lights in empty rooms for one week.",
    "Unplug your charger after each use.",
    "Use natural daylight whenever possible.",
    "Reduce AC time by one hour each day.",
    "Remind one family member about saving energy.",
  ];

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      {/* HEADER */}
      <div className="mb-12">
        <span
          className="inline-block rounded-full px-4 py-2 text-sm font-semibold"
          style={{
            background:
              "color-mix(in srgb, var(--primary) 10%, var(--background))",
            border: "1px solid var(--border)",
          }}
        >
          Weekly Habit Builder
        </span>

        <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">
          Weekly Challenge
        </h1>

        <p className="mt-4 max-w-2xl text-lg opacity-80">
          Pick habits and challenge yourself to save more energy this week.
        </p>
      </div>

      {/* CHALLENGES */}
      <div className="grid gap-5">
        {challenges.map((item, index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
            }}
          >
            {/* gradient line */}
            <div
              className="absolute inset-x-0 top-0 h-1"
              style={{ background: "var(--hero-gradient)" }}
            />

            {/* content */}
            <div className="flex items-start gap-4">
              {/* number circle */}
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full font-bold"
                style={{
                  background:
                    "color-mix(in srgb, var(--primary) 12%, var(--background))",
                  border: "1px solid var(--border)",
                }}
              >
                {index + 1}
              </div>

              <p className="leading-7">
                <span className="font-bold">Challenge:</span> {item}
              </p>
            </div>

            {/* hover effect subtle */}
            <div
              className="absolute inset-0 opacity-0 transition group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(circle at top, rgba(255,255,255,0.08), transparent)",
              }}
            />
          </div>
        ))}
      </div>
    </main>
  );
}