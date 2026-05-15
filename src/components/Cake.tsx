import { motion } from "motion/react";

interface CakeProps {
  candleLit: boolean;
}

export function Cake({ candleLit }: CakeProps) {
  return (
    <div className="relative w-[260px] h-[300px] mx-auto">
      {/* Plate */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[260px] h-3 rounded-full"
        style={{ background: "linear-gradient(180deg, oklch(0.92 0.04 10), oklch(0.78 0.05 10))", boxShadow: "0 8px 20px -8px oklch(0.5 0.15 5 / 0.4)" }}
      />
      {/* Bottom layer */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, type: "spring", bounce: 0.35 }}
        className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[220px] h-[90px] rounded-[14px] overflow-hidden"
        style={{ background: "linear-gradient(180deg, var(--frosting) 0%, var(--frosting) 25%, var(--cake-base) 25%, var(--cake-mid) 100%)", boxShadow: "inset 0 -8px 16px oklch(0.5 0.15 5 / 0.15), 0 6px 18px -6px oklch(0.5 0.15 5 / 0.3)" }}
      >
        {/* Drip */}
        <svg viewBox="0 0 220 30" className="absolute top-[18px] w-full">
          <path d="M0,8 Q15,22 30,10 T60,12 T90,8 T120,18 T150,10 T180,16 T220,8 L220,0 L0,0 Z" fill="var(--frosting)" />
        </svg>
        {/* Sprinkles */}
        {[...Array(8)].map((_, i) => (
          <span key={i} className="absolute w-1.5 h-0.5 rounded-full" style={{
            top: `${50 + (i % 3) * 14}px`,
            left: `${15 + i * 26}px`,
            background: ["var(--rose-deep)", "oklch(0.7 0.18 50)", "var(--primary)"][i % 3],
            transform: `rotate(${i * 35}deg)`,
          }} />
        ))}
      </motion.div>

      {/* Middle layer */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.0, type: "spring", bounce: 0.35 }}
        className="absolute bottom-[93px] left-1/2 -translate-x-1/2 w-[170px] h-[75px] rounded-[12px] overflow-hidden"
        style={{ background: "linear-gradient(180deg, var(--frosting) 0%, var(--frosting) 22%, oklch(0.86 0.09 8) 22%, oklch(0.78 0.12 5) 100%)", boxShadow: "inset 0 -6px 14px oklch(0.5 0.15 5 / 0.18), 0 6px 14px -6px oklch(0.5 0.15 5 / 0.3)" }}
      >
        <svg viewBox="0 0 170 24" className="absolute top-[14px] w-full">
          <path d="M0,6 Q12,18 24,8 T48,10 T72,6 T96,14 T120,8 T144,12 T170,6 L170,0 L0,0 Z" fill="var(--frosting)" />
        </svg>
      </motion.div>

      {/* Top layer */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.5, type: "spring", bounce: 0.35 }}
        className="absolute bottom-[168px] left-1/2 -translate-x-1/2 w-[120px] h-[60px] rounded-[10px] overflow-hidden"
        style={{ background: "linear-gradient(180deg, var(--frosting) 0%, var(--frosting) 22%, oklch(0.84 0.1 8) 22%, oklch(0.74 0.14 5) 100%)", boxShadow: "inset 0 -6px 12px oklch(0.5 0.15 5 / 0.2), 0 4px 12px -4px oklch(0.5 0.15 5 / 0.3)" }}
      >
        <svg viewBox="0 0 120 20" className="absolute top-[12px] w-full">
          <path d="M0,5 Q10,16 20,7 T40,9 T60,5 T80,13 T100,7 T120,5 L120,0 L0,0 Z" fill="var(--frosting)" />
        </svg>
      </motion.div>

      {/* Candle */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 2.1 }}
        className="absolute bottom-[228px] left-1/2 -translate-x-1/2"
      >
        <div className="relative w-3 h-[34px] rounded-sm mx-auto" style={{ background: "linear-gradient(180deg, oklch(0.92 0.05 10), var(--rose-deep))", boxShadow: "inset -2px 0 3px oklch(0.4 0.15 5 / 0.4)" }} />
        {/* Wick */}
        <div className="absolute top-[-4px] left-1/2 -translate-x-1/2 w-[1.5px] h-2 bg-foreground/70" />
        {/* Flame */}
        {candleLit && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.4, duration: 0.4 }}
            exit={{ opacity: 0, scale: 0, y: -20 }}
            className="absolute top-[-18px] left-1/2 -translate-x-1/2 w-[10px] h-[16px] rounded-full"
            style={{
              background: "radial-gradient(ellipse at 50% 70%, oklch(0.95 0.18 80) 0%, oklch(0.75 0.22 50) 60%, oklch(0.65 0.25 30) 100%)",
              boxShadow: "0 0 18px oklch(0.85 0.2 70 / 0.7), 0 0 36px oklch(0.85 0.2 70 / 0.4)",
              animation: "flame-flicker 0.6s ease-in-out infinite",
            }}
          />
        )}
        {!candleLit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0], y: [-20, -50, -80] }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute top-[-18px] left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-foreground/20 blur-sm"
          />
        )}
      </motion.div>
    </div>
  );
}
