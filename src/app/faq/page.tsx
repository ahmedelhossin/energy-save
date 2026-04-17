"use client";

import { useState } from "react";
import { faqs } from "@/data/faqs";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      {/* HEADER */}
      <div className="mb-14 max-w-2xl">
        <span
          className="inline-block rounded-full px-4 py-2 text-sm font-semibold"
          style={{
            background:
              "color-mix(in srgb, var(--primary) 10%, var(--background))",
            border: "1px solid var(--border)",
          }}
        >
          Help & Knowledge
        </span>

        <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">
          Frequently Asked Questions
        </h1>

        <p className="mt-4 text-lg opacity-80">
          Quick answers to common questions about energy saving.
        </p>
      </div>

      {/* FAQ LIST */}
      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <article
              key={index}
              className="group rounded-[2rem] p-5 transition"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
              }}
            >
              {/* QUESTION */}
              <button
                onClick={() =>
                  setOpenIndex(isOpen ? null : index)
                }
                className="flex w-full items-center justify-between text-left"
              >
                <h2 className="text-lg font-bold">
                  {faq.question}
                </h2>

                <span
                  className="text-xl font-bold transition"
                  style={{
                    transform: isOpen
                      ? "rotate(45deg)"
                      : "rotate(0deg)",
                    color: "var(--primary)",
                  }}
                >
                  +
                </span>
              </button>

              {/* ANSWER */}
              <div
                className="overflow-hidden transition-all duration-300"
                style={{
                  maxHeight: isOpen ? "200px" : "0px",
                  opacity: isOpen ? 1 : 0,
                }}
              >
                <p className="mt-4 leading-7 opacity-80">
                  {faq.answer}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}