import { tips } from "@/data/tips";
import TipCard from "@/components/tips/tip-card";

const categories = [
  "All",
  "Home",
  "School",
  "Lighting",
  "Cooling",
  "Devices",
  "Awareness",
];

export default function TipsPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <section className="mb-14">
        <div className="max-w-3xl">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              background:
                "color-mix(in srgb, var(--primary) 10%, var(--background))",
              border: "1px solid var(--border)",
            }}
          >
            Smart habits for daily life
          </span>

          <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">
            Energy Saving Tips
          </h1>

          <p className="mt-4 text-lg leading-8 opacity-80">
            Explore practical and student-friendly tips to reduce electricity
            waste at home, at school, and while using everyday devices.
          </p>
        </div>
      </section>

      

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {tips.map((tip, index) => (
  <TipCard key={index} {...tip} />
))}
      </section>

      <section className="mt-20">
        <div
          className="rounded-[2rem] p-8 md:p-10"
          style={{
            background: "var(--hero-gradient)",
            color: "#fff",
            boxShadow: "0 20px 70px rgba(0,0,0,0.12)",
          }}
        >
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold md:text-4xl">
                Small habits can create a big difference
              </h2>
              <p className="mt-4 text-lg leading-8 opacity-95">
                Energy saving does not always require big changes. A few simple
                actions repeated every day can build strong awareness and reduce
                unnecessary waste over time.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl bg-white/12 p-5 backdrop-blur-sm">
                <div className="text-sm opacity-85">Best starting point</div>
                <div className="mt-2 text-2xl font-extrabold">
                  Lights & chargers
                </div>
              </div>

              <div className="rounded-3xl bg-white/12 p-5 backdrop-blur-sm">
                <div className="text-sm opacity-85">Most useful habit</div>
                <div className="mt-2 text-2xl font-extrabold">
                  Turn off what you do not use
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}