import { motion } from "framer-motion";
import { useState, useCallback, useRef } from "react";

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
  const [wasDragging, setWasDragging] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const clickTimer = useRef(null);

  const handleDragStart = useCallback(() => {
    setIsDragging(true);
    setWasDragging(true);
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

  const handleClick = useCallback(
    (e) => {
      e.stopPropagation();
      if (wasDragging) {
        setWasDragging(false);
        return;
      }
      // Clear any previous pending click so only the last one survives
      if (clickTimer.current) {
        clearTimeout(clickTimer.current);
        clickTimer.current = null;
      }
      // Delay single-click action so double-click can cancel it
      clickTimer.current = setTimeout(() => {
        clickTimer.current = null;
        onToggleRotation();
      }, 250);
    },
    [onToggleRotation, wasDragging]
  );

  const handleDoubleClick = useCallback(
    (e) => {
      e.stopPropagation();
      // Cancel pending single-click rotation
      if (clickTimer.current) {
        clearTimeout(clickTimer.current);
        clickTimer.current = null;
      }
      setIsZoomed((z) => !z);
    },
    []
  );

  const suitLabelMap = {
    master: "✦",
    major: `${card.number}`,
    water: `水 ${card.number}`,
    fire: `火 ${card.number}`,
    clouds: `云 ${card.number}`,
    rainbows: `彩虹 ${card.number}`,
  };

  const suitLabel = suitLabelMap[card.suit] || `${card.suit} ${card.number}`;

  return (
    <motion.div
      className="absolute cursor-grab active:cursor-grabbing select-none touch-none"
      initial={{ x: card.x, y: card.y }}
      animate={{
        rotate: rotation,
        scale: isDragging ? 1.06 : isZoomed ? 2 : 1,
      }}
      style={{
        zIndex,
        x: card.x,
        y: card.y,
      }}
      drag
      dragConstraints={dragConstraints}
      dragElastic={0.05}
      dragMomentum={false}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      whileDrag={{
        boxShadow: "0 25px 50px rgba(0,0,0,0.45)",
      }}
    >
      {/* Card body */}
      <div
        className={`
          relative w-36 aspect-[2/3] rounded-lg overflow-hidden
          border border-white/10 bg-zen-surface
          transition-shadow duration-300 ease-in-out
          ${isDragging ? "shadow-2xl" : "shadow-md shadow-black/30"}
        `}
      >
        {/* Card image or placeholder */}
        {!imgError ? (
          <img
            src={card.imagePath}
            alt={card.nameZh}
            className="w-full h-full object-cover pointer-events-none antialiased"
            style={{ imageRendering: "crisp-edges" }}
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
              {card.nameZh}
            </div>
            {card.suit !== "master" && (
              <div className="text-zen-muted text-[0.65rem]">{suitLabel}</div>
            )}
            <div className="absolute inset-0 border-2 border-zen-accent/20 rounded-lg pointer-events-none" />
          </div>
        )}

        {/* Remove button */}
        <button
          className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/50 hover:bg-red-600/80 text-white/70 hover:text-white text-[0.6rem] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          title="返回牌堆"
        >
          ✕
        </button>
      </div>


    </motion.div>
  );
}
