import { useRef } from "react";
import { AnimatePresence } from "framer-motion";
import Card from "./Card";

export default function Sandbox({
  activeCards,
  onBringToFront,
  onUpdatePosition,
  onToggleRotation,
  onRemoveCard,
}) {
  const constraintsRef = useRef(null);

  return (
    <div
      ref={constraintsRef}
      className="absolute inset-0 w-full h-full overflow-hidden no-scrollbar"
    >
      <AnimatePresence>
        {activeCards.map((ac) => (
          <Card
            key={ac.id}
            card={ac}
            zIndex={ac.zIndex}
            rotation={ac.rotation}
            dragConstraints={constraintsRef}
            onBringToFront={() => onBringToFront(ac.id)}
            onUpdatePosition={(x, y) => onUpdatePosition(ac.id, x, y)}
            onToggleRotation={() => onToggleRotation(ac.id)}
            onRemove={() => onRemoveCard(ac.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
