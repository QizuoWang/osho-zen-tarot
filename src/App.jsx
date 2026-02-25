import { useState, useCallback } from "react";
import Sandbox from "./components/Sandbox";
import DrawPile from "./components/DrawPile";
import allCards from "./data/cards.json";
import { shuffle } from "./utils/shuffle";

function getRandomPosition() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const x = vw * 0.2 + Math.random() * vw * 0.5;
  const y = vh * 0.15 + Math.random() * vh * 0.45;
  return { x, y };
}

export default function App() {
  const [deck, setDeck] = useState(() => shuffle(allCards));
  const [activeCards, setActiveCards] = useState([]);
  const [topZ, setTopZ] = useState(1);

  // Deal the top card from the deck into the sandbox
  const dealCard = useCallback(() => {
    setDeck((prev) => {
      if (prev.length === 0) return prev;
      const [card, ...rest] = prev;
      const { x, y } = getRandomPosition();
      setTopZ((z) => {
        setActiveCards((ac) => [
          ...ac,
          { ...card, x, y, rotation: 0, zIndex: z + 1 },
        ]);
        return z + 1;
      });
      return rest;
    });
  }, []);

  // Bring a card to the front of the visual stack
  const bringToFront = useCallback((id) => {
    setTopZ((z) => {
      const newZ = z + 1;
      setActiveCards((ac) =>
        ac.map((c) => (c.id === id ? { ...c, zIndex: newZ } : c))
      );
      return newZ;
    });
  }, []);

  // Update a card's position after drag
  const updatePosition = useCallback((id, x, y) => {
    setActiveCards((ac) =>
      ac.map((c) => (c.id === id ? { ...c, x, y } : c))
    );
  }, []);

  // Toggle rotation (0 ↔ 180)
  const toggleRotation = useCallback((id) => {
    setActiveCards((ac) =>
      ac.map((c) =>
        c.id === id ? { ...c, rotation: c.rotation === 0 ? 180 : 0 } : c
      )
    );
  }, []);

  // Remove a card from the sandbox and return it to the deck
  const removeCard = useCallback((id) => {
    setActiveCards((ac) => {
      const card = ac.find((c) => c.id === id);
      if (card) {
        const { x, y, rotation, zIndex, ...baseCard } = card;
        setDeck((d) => [...d, baseCard]);
      }
      return ac.filter((c) => c.id !== id);
    });
  }, []);

  // Reset everything
  const resetAll = useCallback(() => {
    setActiveCards([]);
    setDeck(shuffle(allCards));
    setTopZ(1);
  }, []);

  return (
    <div className="relative w-screen h-screen bg-zen-bg overflow-hidden select-none">
      {/* Sandbox canvas */}
      <Sandbox
        activeCards={activeCards}
        onBringToFront={bringToFront}
        onUpdatePosition={updatePosition}
        onToggleRotation={toggleRotation}
        onRemoveCard={removeCard}
      />

      {/* Header */}
      <div className="absolute top-0 inset-x-0 z-[9999] pointer-events-none">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3">
          <div className="pointer-events-auto">
            <h1 className="font-serif text-lg sm:text-xl text-zen-accent tracking-wide">
              Osho Zen Tarot
            </h1>
            <p className="text-[0.65rem] text-zen-muted font-light tracking-widest uppercase">
              Sandbox Mode
            </p>
          </div>

          <div className="flex items-center gap-3 pointer-events-auto">
            {activeCards.length > 0 && (
              <span className="text-zen-muted text-xs">
                {activeCards.length} card{activeCards.length !== 1 && "s"} on
                table
              </span>
            )}
            <button
              onClick={resetAll}
              className="text-xs px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 text-zen-muted hover:text-zen-text transition-all duration-200"
            >
              Reset &amp; Shuffle
            </button>
          </div>
        </div>
      </div>

      {/* Draw pile — bottom center */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[9999]">
        <DrawPile remaining={deck.length} onDeal={dealCard} />
      </div>

      {/* Instructions hint (fades after first deal) */}
      {activeCards.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-[100]">
          <div className="text-center space-y-2 animate-pulse">
            <p className="text-zen-muted/60 text-sm font-light">
              Click the deck below to draw cards
            </p>
            <p className="text-zen-muted/40 text-xs">
              Drag to move · Double-click to rotate · Hover for details
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
