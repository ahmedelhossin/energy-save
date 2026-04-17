"use client";

import { useState } from "react";
import { quizQuestions } from "@/data/quiz";

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const current = quizQuestions[step];

  const handleAnswer = (answer: string) => {
    setSelected(answer);
    setShowAnswer(true);

    if (answer === current.answer) {
      setScore(score + 1);
    }
  };

  const next = () => {
    setSelected(null);
    setShowAnswer(false);
    setStep(step + 1);
  };

  const progress = ((step + 1) / quizQuestions.length) * 100;

  if (step >= quizQuestions.length) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16 text-center">
        <h1 className="text-4xl font-extrabold">Your Score</h1>

        <p className="mt-6 text-3xl font-bold">
          {score} / {quizQuestions.length}
        </p>

        <p className="mt-4 opacity-80">
          {score >= 4
            ? "🔥 Excellent! You understand energy saving well."
            : score >= 2
            ? "👍 Good, but you can improve."
            : "⚠️ Try learning more about energy saving."}
        </p>

        <button
          onClick={() => window.location.reload()}
          className="mt-8 rounded-xl px-6 py-3 font-bold"
          style={{ background: "var(--hero-gradient)", color: "#fff" }}
        >
          Restart
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      {/* PROGRESS BAR */}
      <div className="mb-8 h-2 w-full rounded-full bg-gray-200">
        <div
          className="h-2 rounded-full transition-all duration-500"
          style={{
            width: `${progress}%`,
            background: "var(--hero-gradient)",
          }}
        />
      </div>

      {/* QUESTION */}
      <div
        className="rounded-[2rem] p-8 transition-all duration-500"
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
        }}
      >
        <h2 className="mb-6 text-2xl font-bold">
          {current.question}
        </h2>

        {/* MCQ */}
        {current.type === "mcq" && (
          <div className="grid gap-3">
            {current.options!.map((opt) => {
              const isCorrect = opt === current.answer;
              const isSelected = selected === opt;

              return (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  disabled={showAnswer}
                  className="rounded-xl border p-4 text-left transition"
                  style={{
                    background: isSelected
                      ? isCorrect
                        ? "#22c55e"
                        : "#ef4444"
                      : "var(--background)",
                    color: isSelected ? "#fff" : "var(--foreground)",
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {/* TRUE FALSE */}
        {current.type === "truefalse" && (
          <div className="flex gap-4">
            {["true", "false"].map((opt) => {
              const isCorrect = opt === current.answer;
              const isSelected = selected === opt;

              return (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  disabled={showAnswer}
                  className="flex-1 rounded-xl p-4 font-bold transition"
                  style={{
                    background: isSelected
                      ? isCorrect
                        ? "#22c55e"
                        : "#ef4444"
                      : "var(--card)",
                    color: isSelected ? "#fff" : "var(--foreground)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {opt.toUpperCase()}
                </button>
              );
            })}
          </div>
        )}

        {/* NEXT */}
        {showAnswer && (
          <button
            onClick={next}
            className="mt-6 w-full rounded-xl py-3 font-bold"
            style={{
              background: "var(--hero-gradient)",
              color: "#fff",
            }}
          >
            Next →
          </button>
        )}
      </div>
    </main>
  );
}