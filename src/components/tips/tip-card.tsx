type TipCardProps = {
  title: string;
  description: string;
  category: string;
  level: string;
  impact: string;
};

export default function TipCard({
  title,
  description,
  category,
  level,
  impact,
}: TipCardProps) {
  return (
    <article
      className="group relative overflow-hidden rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1"
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        boxShadow: "0 14px 40px rgba(0,0,0,0.06)",
      }}
    >
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{
          background:
            category === "Lighting"
              ? "linear-gradient(90deg, var(--accent), transparent)"
              : category === "Cooling"
              ? "linear-gradient(90deg, var(--secondary), transparent)"
              : category === "Devices"
              ? "linear-gradient(90deg, var(--primary), transparent)"
              : "var(--hero-gradient)",
        }}
      />

      <div className="mb-5 flex items-start justify-between gap-4">
        <span
          className="rounded-full px-3 py-1 text-xs font-bold"
          style={{
            background:
              "color-mix(in srgb, var(--secondary) 14%, var(--background))",
            border: "1px solid var(--border)",
          }}
        >
          {category}
        </span>

        <div className="flex gap-2">
          <span
            className="rounded-full px-3 py-1 text-[11px] font-bold"
            style={{
              background:
                "color-mix(in srgb, var(--primary) 10%, var(--background))",
              border: "1px solid var(--border)",
            }}
          >
            {level}
          </span>

          <span
            className="rounded-full px-3 py-1 text-[11px] font-bold"
            style={{
              background:
                "color-mix(in srgb, var(--accent) 16%, var(--background))",
              border: "1px solid var(--border)",
            }}
          >
            {impact} Impact
          </span>
        </div>
      </div>

      <h2 className="mb-4 text-2xl font-bold leading-snug">{title}</h2>
      <p className="mb-6 leading-7 opacity-80">{description}</p>

      <div className="flex items-center justify-between">
        <div
          className="rounded-2xl px-4 py-2 text-sm font-semibold"
          style={{
            background:
              "color-mix(in srgb, var(--background) 70%, var(--primary) 6%)",
            border: "1px solid var(--border)",
          }}
        >
          Daily action
        </div>

        <span
          className="text-sm font-bold transition group-hover:translate-x-1"
          style={{ color: "var(--primary)" }}
        >
          Learn more →
        </span>
      </div>
    </article>
  );
}