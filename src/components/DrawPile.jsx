import { motion } from "framer-motion";

export default function DrawPile({ remaining, onDeal }) {
  const isEmpty = remaining === 0;

  return (
    <motion.button
      onClick={onDeal}
      disabled={isEmpty}
      className={`
        relative flex flex-col items-center gap-2
        transition-all duration-300 ease-in-out
        ${isEmpty ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
      `}
      whileHover={!isEmpty ? { scale: 1.05 } : {}}
      whileTap={!isEmpty ? { scale: 0.97 } : {}}
    >
      {/* Stacked card-back visuals */}
      <div className="relative w-20 sm:w-24 aspect-[2/3]">
        {/* Bottom cards (stack effect) */}
        {[...Array(Math.min(remaining, 3))].map((_, i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-lg border border-zen-accent/20 bg-zen-surface"
            style={{
              transform: `translate(${i * 2}px, ${i * -2}px)`,
              zIndex: i,
            }}
          >
            {/* Card-back pattern */}
            <div className="w-full h-full rounded-lg overflow-hidden flex items-center justify-center">
              <div className="w-full h-full bg-gradient-to-br from-zen-surface via-zen-accent/10 to-zen-surface flex items-center justify-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-zen-accent/30 flex items-center justify-center">
                  <span className="text-zen-accent/50 font-serif text-lg sm:text-xl">
                    ☯
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Glow ring */}
        {!isEmpty && (
          <div className="absolute inset-0 rounded-lg ring-2 ring-zen-accent/20 animate-pulse" />
        )}
      </div>

      {/* Counter badge */}
      <div className="flex items-center gap-1.5">
        <span className="text-zen-muted text-xs font-light tracking-wide">
          {isEmpty ? "Deck empty" : "Draw"}
        </span>
        {!isEmpty && (
          <span className="bg-zen-accent/20 text-zen-accent text-[0.65rem] font-medium px-1.5 py-0.5 rounded-full">
            {remaining}
          </span>
        )}
      </div>
    </motion.button>
  );
}
