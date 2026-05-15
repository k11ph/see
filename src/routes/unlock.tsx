import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export const Route = createFileRoute("/unlock")({
  component: UnlockPage,
});

type Step = "day" | "month" | "year";

const MONTHS_AR = [
  "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
  "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر",
];

function UnlockPage() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("day");
  const [day, setDay] = useState<number | null>(null);
  const [month, setMonth] = useState<number | null>(null);
  const [year, setYear] = useState<number | null>(null);
  const [shake, setShake] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const passwordValue =
    day && month && year
      ? `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}/${year}`
      : day && month
      ? `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}`
      : day
      ? `${String(day).padStart(2, "0")}`
      : "";

  const openPicker = () => {
    setOpen(true);
    setStep("day");
    setDay(null);
    setMonth(null);
    setYear(null);
  };

  const onUnlock = () => {
    if (day === 15 && month === 5 && year === 2008) {
      setUnlocked(true);
      setTimeout(() => {
        navigate({ to: "/welcome" });
      }, 1600);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <main
      className="relative min-h-screen overflow-hidden flex items-center justify-center px-5 py-8"
      style={{
        background:
          "radial-gradient(ellipse at 50% 20%, oklch(0.97 0.025 10) 0%, oklch(0.9 0.07 8) 70%, oklch(0.82 0.1 5) 100%)",
      }}
    >
      {/* Floating hearts */}
      {[..."💗💖💕🌸💝💗💕".split("")].map((h, i) => (
        <span
          key={i}
          className="pointer-events-none absolute text-xl select-none"
          style={{
            left: `${(i * 13 + 5) % 95}%`,
            bottom: "-30px",
            animation: `float-up ${8 + (i % 4)}s linear ${i * 1.2}s infinite`,
            opacity: 0.55,
          }}
        >
          {h}
        </span>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, type: "spring", bounce: 0.3 }}
        className="relative w-full max-w-sm flex flex-col items-center"
      >
        {/* Heart card */}
        <HeartCard shake={shake}>
          <div className="flex flex-col items-center gap-3 px-8 pt-16 pb-10 text-center">
            <div
              className="w-16 h-16 rounded-full shadow-lg mb-2 flex items-center justify-center text-white text-2xl font-bold"
              style={{
                background: "linear-gradient(135deg, #ff3b5c, #c81d3a)",
                boxShadow: "0 8px 18px -4px rgba(200,29,58,0.55), inset 0 -2px 6px rgba(0,0,0,0.15)",
                fontFamily: "var(--font-hand)",
              }}
            >
              18
            </div>
            <h2 className="text-3xl font-bold" style={{ fontFamily: "var(--font-hand)", color: "var(--rose-deep)" }}>
              جاهزه 😉
            </h2>
            <p className="text-base text-foreground/80">كل اللي بينا هنا 😍</p>
          </div>
        </HeartCard>

        {/* Password field */}
        <div className="w-full mt-6">
          <label className="block text-right text-sm font-medium mb-2" style={{ color: "var(--rose-deep)" }}>
            Password
          </label>
          <button
            onClick={openPicker}
            className="w-full text-left rounded-2xl bg-white/85 backdrop-blur px-5 py-4 border-2 transition-all"
            style={{
              borderColor: open ? "var(--rose-deep)" : "var(--border)",
              boxShadow: "0 8px 20px -10px oklch(0.55 0.2 5 / 0.35)",
              fontFamily: "var(--font-sans)",
            }}
          >
            <span className={passwordValue ? "text-foreground tracking-widest text-lg" : "text-muted-foreground"}>
              {passwordValue || "password"}
            </span>
          </button>
        </div>

        {/* Unlock button */}
        <motion.button
          onClick={onUnlock}
          whileTap={{ scale: 0.97 }}
          disabled={unlocked}
          className="w-full mt-5 py-4 rounded-2xl text-white font-semibold text-lg shadow-xl disabled:opacity-80"
          style={{
            background: "linear-gradient(135deg, oklch(0.78 0.13 8), var(--rose-deep))",
            boxShadow: "0 14px 28px -10px oklch(0.55 0.2 5 / 0.5)",
          }}
        >
          {unlocked ? "💖 Welcome 💖" : "💕 Unlock 💕"}
        </motion.button>
      </motion.div>

      {/* Calendar overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/30 backdrop-blur-sm px-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: 60, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 60, opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-3xl p-6 shadow-2xl relative overflow-hidden"
              style={{
                background: "linear-gradient(160deg, oklch(0.98 0.02 10), oklch(0.93 0.06 8))",
                border: "1px solid oklch(1 0 0 / 0.6)",
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xl">❤️</span>
                <span className="text-sm font-bold" style={{ color: "var(--rose-deep)", fontFamily: "var(--font-hand)" }}>
                  {step === "day" ? "اختار اليوم" : step === "month" ? "اختار الشهر" : "اختار السنة"}
                </span>
                <span className="text-xl">❤️</span>
              </div>

              {/* Step indicator */}
              <div className="flex gap-1.5 mb-3 justify-center">
                {(["day", "month", "year"] as Step[]).map((s) => (
                  <div
                    key={s}
                    className="h-1.5 rounded-full transition-all"
                    style={{
                      width: step === s ? "32px" : "16px",
                      background: step === s ? "var(--rose-deep)" : "oklch(0.88 0.06 8)",
                    }}
                  />
                ))}
              </div>

              {/* Date preview */}
              <div className="text-center mb-4 tracking-widest text-base font-medium" style={{ color: "var(--rose-deep)" }}>
                {day ? String(day).padStart(2, "0") : "—"} / {month ? String(month).padStart(2, "0") : "—"} / {year ?? "————"}
              </div>

              {step === "day" && (
                <Grid
                  items={Array.from({ length: 31 }, (_, i) => i + 1)}
                  cols={7}
                  selected={day}
                  onPick={(v) => {
                    setDay(v);
                    setTimeout(() => setStep("month"), 250);
                  }}
                />
              )}
              {step === "month" && (
                <Grid
                  items={Array.from({ length: 12 }, (_, i) => i + 1)}
                  cols={4}
                  selected={month}
                  labels={MONTHS_AR}
                  onPick={(v) => {
                    setMonth(v);
                    setTimeout(() => setStep("year"), 250);
                  }}
                />
              )}
              {step === "year" && (
                <Grid
                  items={Array.from({ length: 30 }, (_, i) => 2000 + i)}
                  cols={4}
                  selected={year}
                  onPick={(v) => {
                    setYear(v);
                    setTimeout(() => setOpen(false), 280);
                  }}
                />
              )}

              <div className="flex justify-between mt-5 text-xs">
                <button onClick={() => setOpen(false)} className="font-medium" style={{ color: "var(--rose-deep)" }}>
                  → رجوع
                </button>
                <button
                  onClick={() => {
                    if (step === "day" && day) setStep("month");
                    else if (step === "month" && month) setStep("year");
                    else if (step === "year" && year) setOpen(false);
                  }}
                  className="font-medium"
                  style={{ color: "var(--rose-deep)" }}
                >
                  تمام 💗
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function HeartCard({ children, shake }: { children: React.ReactNode; shake: boolean }) {
  return (
    <motion.div
      animate={shake ? { x: [0, -10, 10, -8, 8, 0] } : {}}
      transition={{ duration: 0.45 }}
      className="relative w-[380px] max-w-[92vw] aspect-[300/270] flex items-center justify-center"
    >
      <svg
        viewBox="0 0 300 270"
        className="absolute inset-0 w-full h-full"
        style={{ filter: "drop-shadow(0 18px 30px oklch(0.55 0.2 5 / 0.35))" }}
      >
        <defs>
          <linearGradient id="heartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.96 0.04 10)" />
            <stop offset="100%" stopColor="oklch(0.85 0.1 8)" />
          </linearGradient>
        </defs>
        <path
          d="M150,250 C40,180 20,100 70,55 C110,20 150,55 150,90 C150,55 190,20 230,55 C280,100 260,180 150,250 Z"
          fill="url(#heartGrad)"
          stroke="oklch(1 0 0 / 0.6)"
          strokeWidth="2"
        />
      </svg>
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

function Grid({
  items,
  cols,
  selected,
  labels,
  onPick,
}: {
  items: number[];
  cols: number;
  selected: number | null;
  labels?: string[];
  onPick: (v: number) => void;
}) {
  return (
    <div className="grid gap-2 max-h-[280px] overflow-y-auto pr-1" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {items.map((v, idx) => {
        const isSel = selected === v;
        return (
          <motion.button
            key={v}
            whileTap={{ scale: 0.9 }}
            onClick={() => onPick(v)}
            className="aspect-square rounded-xl text-sm font-medium transition-all flex items-center justify-center"
            style={{
              background: isSel ? "var(--rose-deep)" : "oklch(1 0 0 / 0.7)",
              color: isSel ? "white" : "var(--foreground)",
              boxShadow: isSel ? "0 6px 14px -4px oklch(0.55 0.2 5 / 0.5)" : "0 2px 6px -2px oklch(0.55 0.2 5 / 0.15)",
              border: "1px solid oklch(1 0 0 / 0.5)",
            }}
          >
            {labels ? labels[idx] : v}
          </motion.button>
        );
      })}
    </div>
  );
}
