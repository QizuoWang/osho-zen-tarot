import { motion } from "framer-motion";
import { useState, useCallback } from "react";

// Suit badge colors
const suitColors = {
  master: "bg-amber-500/80",
  major: "bg-purple-500/80",
  water: "bg-blue-500/80",
  fire: "bg-red-500/80",
  clouds: "bg-gray-400/80",
  rainbows: "bg-emerald-500/80",
};

export default function Card({
  card,
  zIndex,
  rotation,
  onBringToFront,
  onUpdatePosition,
  onToggleRotation,
  onRemove,
  dragConstraints,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleDragStart = useCallback(() => {
    setIsDragging(true);
    onBringToFront();
  }, [onBringToFront]);

  const handleDragEnd = useCallback(
    (_event, info) => {
      setIsDragging(false);
      onUpdatePosition(info.point.x, info.point.y);
    },
    [onUpdatePosition]
  );

  const handlePointerDown = useCallback(
    (e) => {
      e.stopPropagation();
      onBringToFront();
    },
    [onBringToFront]
  );

  const handleDoubleClick = useCallback(
    (e) => {
      e.stopPropagation();
      onToggleRotation();
    },
    [onToggleRotation]
  );

  const suitLabel =
    card.suit === "master"
      ? "✦"
      : card.suit === "major"
      ? `${card.number}`
      : `${card.suit} ${card.number}`;

  return (
    <motion.div
      className="absolute cursor-grab active:cursor-grabbing select-none touch-none"
      style={{ zIndex, top: 0, left: 0 }}
      drag
      dragConstraints={dragConstraints}
      dragElastic={0.05}
      dragMomentum={false}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onPointerDown={handlePointerDown}
      onDoubleClick={handleDoubleClick}
      animate={{
        rotate: rotation,
        scale: isDragging ? 1.06 : 1,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      whileDrag={{
        boxShadow: "0 25px 50px rgba(0,0,0,0.45)",
      }}
      onHoverStart={() => setShowInfo(true)}
      onHoverEnd={() => setShowInfo(false)}
    >
      {/* Card body */}
      <div
        className={`
          relative w-28 sm:w-32 md:w-36 aspect-[2/3] rounded-lg overflow-hidden
          border border-white/10 bg-zen-surface
          transition-shadow duration-300 ease-in-out
          ${isDragging ? "shadow-2xl" : "shadow-md shadow-black/30"}
        `}
      >
        {/* Card image or placeholder */}
        {!imgError ? (
          <img
            src={card.imagePath}
            alt={card.name}
            className="w-full h-full object-cover pointer-events-none"
            draggable={false}
            onError={() => setImgError(true)}
          />
        ) : (
          /* Styled placeholder when image not found */
          <div className="w-full h-full flex flex-col items-center justify-center p-3 bg-gradient-to-br from-zen-surface to-zen-bg">
            <div
              className={`text-[0.6rem] uppercase tracking-widest px-2 py-0.5 rounded-full mb-2 text-white/90 ${
                suitColors[card.suit] || "bg-white/20"
              }`}
            >
              {card.suit}
            </div>
            <div className="font-serif text-sm sm:text-base text-center text-zen-accent leading-tight mb-1">
              {card.name}
            </div>
            {card.suit !== "master" && (
              <div className="text-zen-muted text-[0.65rem]">{suitLabel}</div>
            )}
            <div className="absolute inset-0 border-2 border-zen-accent/20 rounded-lg pointer-events-none" />
          </div>
        )}

        {/* Bottom label overlay (only on real images) */}
        {!imgError && (
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent px-2 py-1.5">
            <p className="font-serif text-[0.7rem] sm:text-xs text-white/90 text-center truncate leading-tight">
              {card.name}
            </p>
          </div>
        )}

        {/* Remove button */}
        <button
          className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/50 hover:bg-red-600/80 text-white/70 hover:text-white text-[0.6rem] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10"
          style={{ opacity: showInfo ? 1 : undefined }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          title="Return to deck"
        >
          ✕
        </button>
      </div>

      {/* Hover tooltip */}
      {showInfo && !isDragging && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-48 bg-zen-surface/95 backdrop-blur border border-white/10 rounded-md px-3 py-2 pointer-events-none z-50"
        >
          <p className="font-serif text-xs text-zen-accent">{card.name}</p>
          <p className="text-[0.6rem] text-zen-muted leading-snug mt-0.5">
            {card.description}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
