import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Tips", href: "/tips" },
  { label: "Devices", href: "/devices" },
  { label: "Calculator", href: "/calculator" },
];

const supportLinks = [
  { label: "Quiz", href: "/quiz" },
  { label: "Challenge", href: "/challenge" },
  { label: "FAQ", href: "/faq" },
];

export default function Footer() {
  return (
    <footer
      className="mt-20 border-t"
      style={{
        background: "var(--card)",
        borderColor: "var(--border)",
        color: "var(--card-foreground)",
      }}
    >
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-extrabold"
                style={{
                  background: "var(--hero-gradient)",
                  color: "#fff",
                }}
              >
                E
              </div>

              <div>
                <h3 className="text-xl font-extrabold">Energy Save</h3>
                <p className="text-sm opacity-70">Professional Next.js project</p>
              </div>
            </div>

            <p className="mt-5 max-w-2xl text-sm leading-7 opacity-80">
              Energy Save is a modern website designed to raise awareness about
              energy saving through smart habits, interactive tools, and a clean
              premium interface for students, homes, and schools.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span
                className="rounded-full px-4 py-2 text-xs font-semibold"
                style={{
                  background:
                    "color-mix(in srgb, var(--secondary) 14%, var(--background))",
                  border: "1px solid var(--border)",
                }}
              >
                White
              </span>
              <span
                className="rounded-full px-4 py-2 text-xs font-semibold"
                style={{
                  background:
                    "color-mix(in srgb, var(--secondary) 22%, var(--background))",
                  border: "1px solid var(--border)",
                }}
              >
                Cyan
              </span>
              <span
                className="rounded-full px-4 py-2 text-xs font-semibold"
                style={{
                  background:
                    "color-mix(in srgb, var(--accent) 22%, var(--background))",
                  border: "1px solid var(--border)",
                }}
              >
                Gold
              </span>
              <span
                className="rounded-full px-4 py-2 text-xs font-semibold"
                style={{
                  background:
                    "color-mix(in srgb, var(--primary) 16%, var(--background))",
                  border: "1px solid var(--border)",
                }}
              >
                Purple
              </span>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-extrabold uppercase tracking-wide opacity-75">
              Quick Links
            </h4>
            <div className="space-y-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm font-medium opacity-85 transition hover:opacity-100"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-extrabold uppercase tracking-wide opacity-75">
              More
            </h4>
            <div className="space-y-3">
              {supportLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm font-medium opacity-85 transition hover:opacity-100"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div
          className="mt-10 flex flex-col gap-4 border-t pt-6 text-sm md:flex-row md:items-center md:justify-between"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="opacity-70">
            © 2026 Energy Save. Built with Next.js, Tailwind, and premium design.
          </p>

          <div className="flex flex-wrap items-center gap-4 opacity-75">
            <span>Clean UI</span>
            <span>Dark Mode</span>
            <span>Organized Structure</span>
          </div>
        </div>
      </div>
    </footer>
  );
}