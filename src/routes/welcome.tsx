import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export const Route = createFileRoute("/welcome")({
  component: WelcomePage,
});

type Phase = "welcome" | "question" | "letter";

const TRACKS = [
  {
    title: "Kol Sana",
    src: "https://res.cloudinary.com/duobcttvq/video/upload/v1778871205/%D9%83%D9%84_uj8ai0.mp4",
  },
  {
    title: "Narein",
    src: "https://res.cloudinary.com/dkxuue9ig/video/upload/v1778871888/ne_stof7c.mp3",
  },
  {
    title: "وانتي معايا",
    src: "https://res.cloudinary.com/dkxuue9ig/video/upload/v1778871888/ne_stof7c.mp3",
  },
];

const LETTER_AR =
  "كل سنه وانتي طيبه كل سنه وانتي قلبي عايز اقولك الكلام اللي جاي بجد بعيدا عن كل اللي حصل وانتي معايا وع بيختلف وبحب وجودك في يومي وحياتي ولو في مشاكل بينا وكل ده فا عادي وان شاء الله كل ده يعدي انا عايزك تفضلي مبسوطه";

function WelcomePage() {
  const [phase, setPhase] = useState<Phase>("welcome");

  useEffect(() => {
    if (phase === "welcome") {
      const t = setTimeout(() => setPhase("question"), 2800);
      return () => clearTimeout(t);
    }
  }, [phase]);

  return (
    <main
      className="relative min-h-screen overflow-hidden flex flex-col items-center px-5 py-8"
      style={{
        background:
          "radial-gradient(ellipse at 50% 0%, oklch(0.55 0.22 10) 0%, oklch(0.4 0.2 8) 55%, oklch(0.25 0.15 10) 100%)",
      }}
    >
      {/* Floating hearts */}
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="pointer-events-none absolute text-lg select-none"
          style={{
            left: `${(i * 11 + 4) % 96}%`,
            bottom: "-30px",
            color: "oklch(0.85 0.18 8)",
            animation: `float-up ${9 + (i % 5)}s linear ${i * 0.9}s infinite`,
            opacity: 0.5,
          }}
        >
          ♥
        </span>
      ))}

      <SpotifyPlayer visible={phase === "letter"} />

      <AnimatePresence mode="wait">
        {phase === "welcome" && <WelcomeScreen key="w" />}
        {phase === "question" && <QuestionScreen key="q" onYes={() => setPhase("letter")} />}
        {phase === "letter" && <LetterScreen key="l" />}
      </AnimatePresence>
    </main>
  );
}

function WelcomeScreen() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.95 }}
      transition={{ duration: 0.8 }}
      className="flex-1 flex items-center justify-center"
    >
      <h1
        className="text-center"
        style={{
          fontFamily: "var(--font-script)",
          fontSize: "clamp(3rem, 14vw, 5rem)",
          color: "oklch(0.97 0.04 10)",
          textShadow: "0 4px 20px oklch(0.4 0.2 5 / 0.7), 0 0 40px oklch(0.85 0.2 8 / 0.5)",
          lineHeight: 1.1,
        }}
      >
        Welcome <br /> Habeba
      </h1>
    </motion.div>
  );
}

function QuestionScreen({ onYes }: { onYes: () => void }) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [dodged, setDodged] = useState(false);

  const dodge = () => {
    const x = (Math.random() - 0.5) * 280;
    const y = (Math.random() - 0.5) * 220;
    setNoPos({ x, y });
    setDodged(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.7 }}
      className="flex-1 flex flex-col items-center justify-center gap-12 w-full"
    >
      <h2
        className="text-center"
        style={{
          fontFamily: "var(--font-script)",
          fontSize: "clamp(2.6rem, 11vw, 4rem)",
          color: "oklch(0.97 0.04 10)",
          textShadow: "0 3px 18px oklch(0.4 0.2 5 / 0.7)",
          lineHeight: 1.2,
        }}
      >
        Do you love me ?
      </h2>

      <div className="relative flex items-center justify-center gap-6 w-full h-32">
        <motion.button
          whileTap={{ scale: 0.94 }}
          whileHover={{ scale: 1.06 }}
          onClick={onYes}
          className="px-10 py-3.5 rounded-full text-white font-bold text-lg shadow-xl"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.78 0.18 8), oklch(0.58 0.22 5))",
            boxShadow: "0 14px 28px -8px oklch(0.4 0.2 5 / 0.7)",
          }}
        >
          Yes 💖
        </motion.button>

        <motion.button
          animate={{ x: noPos.x, y: noPos.y }}
          transition={{ type: "spring", stiffness: 500, damping: 22 }}
          onMouseEnter={dodge}
          onTouchStart={dodge}
          onClick={dodge}
          className={`${dodged ? "absolute" : "relative"} px-10 py-3.5 rounded-full font-bold text-lg shadow-xl`}
          style={{
            background: "oklch(0.96 0.02 10)",
            color: "oklch(0.4 0.2 5)",
            boxShadow: "0 10px 24px -8px oklch(0.4 0.2 5 / 0.6)",
          }}
        >
          No
        </motion.button>
      </div>
    </motion.div>
  );
}

function LetterScreen() {
  const words = LETTER_AR.split(" ");
  const totalDelay = words.length * 0.18;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-md flex flex-col items-center pt-2 pb-32"
    >
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-6"
        style={{
          fontFamily: "var(--font-script)",
          fontSize: "clamp(2rem, 8vw, 2.8rem)",
          color: "oklch(0.97 0.04 10)",
          textShadow: "0 3px 14px oklch(0.4 0.2 5 / 0.6)",
          lineHeight: 1.1,
        }}
      >
        happy birthday <br /> Habeba
      </motion.h1>

      {/* Letter card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="relative w-full rounded-3xl p-7 text-center"
        style={{
          background:
            "linear-gradient(160deg, oklch(0.45 0.2 8 / 0.55), oklch(0.3 0.18 10 / 0.7))",
          backdropFilter: "blur(8px)",
          border: "1px solid oklch(1 0 0 / 0.15)",
          boxShadow: "0 25px 60px -20px oklch(0.2 0.15 5 / 0.8)",
        }}
      >
        <div className="text-3xl mb-3">😍</div>
        <p
          dir="rtl"
          className="leading-loose text-base"
          style={{
            color: "oklch(0.98 0.02 10)",
            fontFamily: "var(--font-sans)",
            fontWeight: 500,
          }}
        >
          {words.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.18, duration: 0.3 }}
              className="inline-block ml-1"
            >
              {w}
            </motion.span>
          ))}
        </p>

        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.6 + totalDelay, duration: 0.7, type: "spring", bounce: 0.4 }}
          className="mt-7"
          style={{
            fontFamily: "var(--font-script)",
            fontSize: "clamp(2.2rem, 9vw, 3rem)",
            color: "oklch(0.95 0.08 10)",
            textShadow: "0 2px 14px oklch(0.4 0.2 5 / 0.7)",
          }}
        >
          I Lovee you
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

function SpotifyPlayer({ visible }: { visible: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const track = TRACKS[idx];

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.load();
    if (playing) {
      a.play().catch(() => setPlaying(false));
    }
  }, [idx]);

  // Auto-play on mount
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.play().then(() => setPlaying(true)).catch(() => {});
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const next = () => setIdx((i) => (i + 1) % TRACKS.length);
  const prev = () => setIdx((i) => (i - 1 + TRACKS.length) % TRACKS.length);

  const fmt = (s: number) => {
    if (!isFinite(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  };

  const pct = duration ? (progress / duration) * 100 : 0;

  return (
    <>
      <audio
        ref={audioRef}
        src={track.src}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={next}
      />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 30, pointerEvents: visible ? "auto" : "none" }}
        transition={{ delay: visible ? 1.2 : 0, duration: 0.8 }}
        className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[92%] max-w-md rounded-2xl px-4 py-3 z-40"
        style={{
          background: "linear-gradient(180deg, oklch(0.28 0.13 10 / 0.95), oklch(0.18 0.1 8 / 0.95))",
          backdropFilter: "blur(14px)",
          border: "1px solid oklch(1 0 0 / 0.1)",
          boxShadow: "0 20px 40px -12px oklch(0.1 0.1 5 / 0.7)",
        }}
      >
        {/* Top progress bar with timestamps */}
        <div className="flex items-center gap-2 mb-2.5">
          <span className="text-[10px] tabular-nums" style={{ color: "oklch(0.9 0.04 10)" }}>
            {fmt(progress)}
          </span>
          <div className="flex-1 h-[3px] rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${pct}%`,
                background:
                  "linear-gradient(90deg, oklch(0.92 0.12 10), oklch(0.78 0.2 8))",
              }}
            />
          </div>
          <span className="text-[10px] tabular-nums" style={{ color: "oklch(0.9 0.04 10)" }}>
            {fmt(duration)}
          </span>
        </div>

        {/* Row: icon + info + controls */}
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-xl shrink-0"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.78 0.2 8), oklch(0.55 0.22 5))",
              boxShadow: "0 4px 12px -2px oklch(0.4 0.2 5 / 0.6)",
            }}
          >
            <span style={{ color: "oklch(0.35 0.18 5)" }}>♥</span>
          </div>
          <div className="flex-1 min-w-0">
            <div
              className="text-base font-bold truncate leading-tight"
              style={{ color: "oklch(0.98 0.02 10)", fontFamily: "var(--font-sans)" }}
              dir="auto"
            >
              {track.title}
            </div>
            <div
              className="text-xs truncate mt-0.5"
              style={{ color: "oklch(0.78 0.06 10)" }}
            >
              For Habeba 💕
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={prev}
              className="w-8 h-8 rounded-full flex items-center justify-center text-white/90 hover:bg-white/10 text-sm"
              aria-label="Previous"
            >
              ⏮
            </button>
            <button
              onClick={toggle}
              className="w-11 h-11 rounded-full flex items-center justify-center text-lg font-bold shadow-lg"
              style={{
                background: "oklch(0.98 0.01 10)",
                color: "oklch(0.3 0.2 5)",
                boxShadow: "0 4px 14px -2px oklch(0.4 0.2 5 / 0.6)",
              }}
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? "❚❚" : "▶"}
            </button>
            <button
              onClick={next}
              className="w-8 h-8 rounded-full flex items-center justify-center text-white/90 hover:bg-white/10 text-sm"
              aria-label="Next"
            >
              ⏭
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
}