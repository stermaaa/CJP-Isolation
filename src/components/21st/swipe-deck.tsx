"use client";

// Adapté du composant 21st.dev « Swipe Deck » (@ddoemonn, id 23568 :
// https://21st.dev/@ddoemonn/components/swipe-deck). Pile de cartes que l'on
// fait glisser au doigt (ou à la souris, ou aux flèches du clavier) ; la carte
// du dessus part sur le côté puis revient sous la pile, en boucle.
// Réglages repris de l'original : 3 cartes visibles, décalage de 10 px et
// réduction de 4,5 % par niveau, rotation ±8°, seuil 92 px ou vitesse 520.
import { animate, motion, useMotionValue, useTransform, type PanInfo } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export type DeckCard = { key: string; content: React.ReactNode; className?: string };

const VISIBLE = 3;

export function SwipeDeck({ cards, label }: { cards: DeckCard[]; label: string }) {
  const [order, setOrder] = useState(() => cards.map((_, i) => i));
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0, 200], [-8, 0, 8]);
  const opacity = useTransform(x, [-340, -150, 0, 150, 340], [0, 1, 1, 1, 0]);
  const [busy, setBusy] = useState(false);

  const throwCard = async (dir: 1 | -1) => {
    if (busy) return;
    setBusy(true);
    await animate(x, dir * 560, { duration: 0.3, ease: [0.4, 0, 1, 1] });
    setOrder((o) => [...o.slice(1), o[0]]);
    x.set(0);
    setBusy(false);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 92 || Math.abs(info.velocity.x) > 520) {
      void throwCard(info.offset.x > 0 ? 1 : -1);
    } else {
      void animate(x, 0, { type: "spring", stiffness: 500, damping: 32 });
    }
  };

  const current = order[0];

  return (
    <div
      role="group"
      aria-roledescription="pile de cartes"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") void throwCard(1);
        if (e.key === "ArrowLeft") void throwCard(-1);
      }}
      className="outline-none"
    >
      <div className="relative mx-auto h-[19rem] max-w-sm">
        {order
          .slice(0, VISIBLE)
          .map((idx, depth) => {
            const card = cards[idx];
            const top = depth === 0;
            return (
              <motion.div
                key={card.key}
                aria-hidden={!top}
                className={cn(
                  "absolute inset-0 flex flex-col overflow-hidden rounded-3xl p-6 ring-1 ring-black/[0.06] shadow-[0_24px_50px_-28px_rgb(0_0_0/0.45)] select-none",
                  top ? "cursor-grab touch-pan-y active:cursor-grabbing" : "pointer-events-none",
                  card.className ?? "bg-white",
                )}
                style={{ zIndex: VISIBLE - depth, ...(top ? { x, rotate, opacity } : {}) }}
                initial={false}
                animate={{ y: depth * 10, scale: 1 - depth * 0.045 }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                drag={top ? "x" : false}
                dragSnapToOrigin={false}
                dragElastic={0.9}
                onDragEnd={top ? onDragEnd : undefined}
              >
                {card.content}
              </motion.div>
            );
          })
          .reverse()}
      </div>
      <div className="mx-auto mt-8 flex max-w-sm items-center justify-between">
        <div aria-hidden="true" className="flex gap-1.5">
          {cards.map((c, i) => (
            <span key={c.key} className={cn("h-1.5 rounded-full transition-all duration-300", i === current ? "w-6 bg-anthracite" : "w-1.5 bg-concrete")} />
          ))}
        </div>
        <p aria-live="polite" className="text-sm text-graphite tabular-nums">
          {current + 1} / {cards.length} · <span className="text-mist">glissez</span>
        </p>
      </div>
    </div>
  );
}
