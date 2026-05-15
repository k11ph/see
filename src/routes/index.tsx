import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { Cake } from "@/components/Cake";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const [candleLit, setCandleLit] = useState(true);
  const [blowing, setBlowing] = useState(false);
  const [showJoke, setShowJoke] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.3 },
        colors: ["#ff8fb1", "#ffc1d4", "#ffd6e4", "#ff5c85", "#ffffff"],
      });
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  const onBlowClick = () => {
    if (blowing) return;
    setShowJoke(true);
  };

  const confirmBlow = () => {
    setShowJoke(false);
    setBlowing(true);
    setCandleLit(false);
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 },
      colors: ["#ff8fb1", "#ffc1d4", "#ffd6e4", "#ff5c85"],
    });
    setTimeout(() => navigate({ to: "/unlock" }), 2000);
  };

  return (
    <main
      className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center px-6"
      style={{
        background:
          "radial-gradient(ellipse at 50% 25%, oklch(0.96 0.04 10) 0%, oklch(0.86 0.09 8) 55%, oklch(0.6 0.18 5) 100%)",
      }}
    >
      {/* Falling confetti background */}
      {[...Array(18)].map((_, i) => (
        <span
          key={i}
          className="pointer-events-none absolute w-2 h-3 rounded-sm"
          style={{
            top: `-${Math.random() * 30}%`,
            left: `${(i * 5.5) % 100}%`,
            background: ["#ff5c85", "#ffc1d4", "#ffd6e4", "#ffffff", "#ff8fb1"][i % 5],
            animation: `confetti-fall ${5 + (i % 5)}s linear ${i * 0.4}s infinite`,
            opacity: 0.7,
          }}
        />
      ))}

      {/* Romantic side decorations — soft roses & hearts SVG */}
      {[0, 1, 2, 3].map((i) => (
        <motion.svg
          key={`l-${i}`}
          initial={{ x: -100, opacity: 0, rotate: -20 }}
          animate={{ x: 0, opacity: 0.85, rotate: -8 + i * 4 }}
          transition={{ delay: 2.6 + i * 0.18, type: "spring", bounce: 0.4 }}
          viewBox="0 0 32 32"
          className="absolute w-7 h-7 drop-shadow-lg"
          style={{ top: `${12 + i * 19}%`, left: `${5 + (i % 2) * 2}%` }}
        >
          <path
            d="M16 28 C 4 18, 4 8, 11 6 C 14 5, 16 8, 16 11 C 16 8, 18 5, 21 6 C 28 8, 28 18, 16 28 Z"
            fill="var(--rose-deep)"
            opacity="0.85"
          />
        </motion.svg>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <motion.svg
          key={`r-${i}`}
          initial={{ x: 100, opacity: 0, rotate: 20 }}
          animate={{ x: 0, opacity: 0.85, rotate: 8 - i * 4 }}
          transition={{ delay: 2.7 + i * 0.18, type: "spring", bounce: 0.4 }}
          viewBox="0 0 32 32"
          className="absolute w-7 h-7 drop-shadow-lg"
          style={{ top: `${10 + i * 19}%`, right: `${5 + (i % 2) * 2}%` }}
        >
          <path
            d="M16 28 C 4 18, 4 8, 11 6 C 14 5, 16 8, 16 11 C 16 8, 18 5, 21 6 C 28 8, 28 18, 16 28 Z"
            fill="oklch(0.78 0.15 8)"
            opacity="0.9"
          />
        </motion.svg>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-8">
        <Cake candleLit={candleLit} />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.0, duration: 0.9 }}
          className="text-center"
          style={{
            fontFamily: "var(--font-script)",
            fontSize: "clamp(2.4rem, 9vw, 3.4rem)",
            color: "var(--rose-deep)",
            lineHeight: 1.1,
            textShadow: "0 2px 8px oklch(0.5 0.15 5 / 0.18)",
          }}
        >
          Happy Birthday <br /> Habeba
        </motion.h1>

        <AnimatePresence>
          {candleLit && (
            <motion.button
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: 3.6, duration: 0.6 }}
              whileTap={{ scale: 0.96 }}
              onClick={onBlowClick}
              disabled={blowing}
              className="px-8 py-3.5 rounded-full text-white font-semibold tracking-wide shadow-lg active:shadow-md disabled:opacity-70"
              style={{
                background: "linear-gradient(135deg, var(--rose-deep), oklch(0.6 0.22 10))",
                boxShadow: "0 10px 24px -8px oklch(0.55 0.2 5 / 0.55)",
                fontFamily: "var(--font-sans)",
              }}
            >
              اطفي الشمعة
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Romantic joke modal */}
      <AnimatePresence>
        {showJoke && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-md px-6"
          >
            <motion.div
              initial={{ scale: 0.7, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", bounce: 0.45, duration: 0.6 }}
              className="relative w-full max-w-sm rounded-3xl px-7 py-9 text-center"
              style={{
                background:
                  "linear-gradient(160deg, oklch(0.98 0.025 10) 0%, oklch(0.92 0.07 8) 100%)",
                boxShadow: "0 25px 60px -15px oklch(0.5 0.2 5 / 0.6), inset 0 1px 0 oklch(1 0 0 / 0.7)",
                border: "1px solid oklch(1 0 0 / 0.6)",
              }}
            >
              <div className="text-4xl mb-3">💌</div>
              <p
                className="text-xl leading-relaxed mb-7"
                style={{
                  fontFamily: "var(--font-hand)",
                  color: "var(--rose-deep)",
                  fontWeight: 600,
                }}
                dir="rtl"
              >
                هوفي بجد احنا هنهزر 😂
              </p>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={confirmBlow}
                className="px-10 py-3 rounded-full text-white font-semibold shadow-lg"
                style={{
                  background:
                    "linear-gradient(135deg, var(--rose-deep), oklch(0.6 0.22 10))",
                  boxShadow: "0 10px 22px -8px oklch(0.55 0.2 5 / 0.55)",
                }}
              >
                حاضر 😂
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
