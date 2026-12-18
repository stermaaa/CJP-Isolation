"use client";

// « Pourquoi CJP Isolation » : six engagements en grille bento, chacun avec une
// petite scène animée. Composants Magic UI (21st.dev) : Animated Beam
// (un seul interlocuteur), Orbiting Circles (entreprise indépendante),
// Animated List (rapport détaillé), Ripple (entreprise du Nord), Word Rotate
// (finitions). Les animations ne démarrent qu'à l'arrivée à l'écran.
import { AppWindow, BrickWall, Check, FileText, Home, User } from "lucide-react";
import Image from "next/image";
import { forwardRef, useEffect, useRef, useState } from "react";
import { AnimatedBeam } from "@/components/21st/animated-beam";
import { AnimatedList } from "@/components/21st/animated-list";
import { OrbitingCircles } from "@/components/21st/orbiting-circles";
import { Ripple } from "@/components/21st/ripple";
import { WordRotate } from "@/components/21st/word-rotate";
import { Logo } from "@/components/brand/logo";
import { company } from "@/data/company";
import { cn } from "@/lib/utils";

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

function Card({
  title,
  text,
  className,
  children,
  visualClassName,
}: {
  title: string;
  text: string;
  className?: string;
  children: React.ReactNode;
  visualClassName?: string;
}) {
  return (
    <li
      className={cn(
        "why-card group relative flex min-h-[18rem] w-[78vw] max-w-[21rem] shrink-0 snap-center md:w-auto md:max-w-none md:min-h-[15rem] lg:min-h-0 flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-border transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(245_129_53/0.45)]",
        className,
      )}
    >
      <div aria-hidden="true" className={cn("relative flex-1 overflow-hidden lg:h-[8.75rem] lg:flex-none", visualClassName)}>
        {children}
      </div>
      <div className="relative z-10 px-6 pb-5">
        <h3 className="font-display text-lg leading-tight text-anthracite">{title}</h3>
        <p className="mt-1 text-[13.5px] leading-snug text-graphite">{text}</p>
      </div>
    </li>
  );
}

const Node = forwardRef<HTMLDivElement, { className?: string; children: React.ReactNode; label?: string; side?: boolean }>(
  function Node({ className, children, label, side }, ref) {
    return (
      <div className={cn("flex items-center gap-1.5", side ? "flex-row-reverse gap-2.5" : "flex-col")}>
        <div
          ref={ref}
          className={cn(
            "z-10 grid size-9 place-items-center rounded-xl bg-white text-anthracite shadow-[0_8px_20px_-10px_rgb(0_0_0/0.35)] ring-1 ring-border",
            className,
          )}
        >
          {children}
        </div>
        {label ? <span className="text-[11px] font-semibold text-graphite">{label}</span> : null}
      </div>
    );
  },
);

/** Un seul interlocuteur : trois métiers convergent vers CJP, puis vers vous. */
function BeamScene({ play }: { play: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const c = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  const you = useRef<HTMLDivElement>(null);
  const beam = { containerRef: box, pathColor: "#a1a1aa", pathOpacity: 0.25, gradientStartColor: "#f58135", gradientStopColor: "#ffb27a" };
  return (
    <div ref={box} className="relative flex h-full min-h-44 items-center justify-between px-8 py-4 sm:px-14 lg:min-h-0">
      <div className="flex flex-col items-end gap-1.5">
        <Node ref={a} side label="Murs"><BrickWall className="size-5" strokeWidth={1.6} /></Node>
        <Node ref={b} side label="Toiture"><Home className="size-5" strokeWidth={1.6} /></Node>
        <Node ref={c} side label="Fenêtres"><AppWindow className="size-5" strokeWidth={1.6} /></Node>
      </div>
      <Node ref={hub} className="size-14 rounded-2xl">
        <Logo variant="mark" className="w-10" />
      </Node>
      <Node ref={you} label="Vous"><User className="size-5" strokeWidth={1.6} /></Node>
      {/* Rayons animés seulement quand la carte est à l'écran (sinon la page se redessine en continu). */}
      {play ? (
        <>
          <AnimatedBeam {...beam} fromRef={a} toRef={hub} curvature={-40} duration={3.5} />
          <AnimatedBeam {...beam} fromRef={b} toRef={hub} duration={3.5} delay={0.4} />
          <AnimatedBeam {...beam} fromRef={c} toRef={hub} curvature={40} duration={3.5} delay={0.8} />
          <AnimatedBeam {...beam} fromRef={hub} toRef={you} duration={3.5} delay={1.2} />
        </>
      ) : null}
    </div>
  );
}

/** Devis : les lignes s'écrivent, puis le tampon « Prix fixe » tombe. */
// Tarifs volontairement fictifs, signalés comme tels sur le document.
const quoteRows = [
  { label: "Dépose de l'existant", price: "120 €" },
  { label: "Fenêtre PVC 2 vantaux", price: "640 €" },
  { label: "Pose et finitions", price: "240 €" },
];

function QuoteScene() {
  return (
    <div className="grid h-full min-h-44 place-items-center p-4 lg:min-h-0 lg:p-2 lg:pt-3">
      <div className="quote-doc relative w-56 rounded-xl bg-white px-3.5 pt-2.5 pb-2 lg:origin-center lg:scale-[0.92] shadow-[0_18px_40px_-18px_rgb(0_0_0/0.35)] ring-1 ring-border">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[11px] font-bold text-anthracite">
            <FileText className="size-3.5 text-orange-deep" strokeWidth={2} /> Devis
          </span>
          <span className="rounded bg-sand px-1.5 py-px text-[9px] font-semibold tracking-wide text-graphite uppercase">Tarifs fictifs</span>
        </div>
        <ul className="mt-1.5 space-y-0.5">
          {quoteRows.map((r, i) => (
            <li key={r.label} className="quote-row flex justify-between gap-2 text-[10.5px] text-graphite" style={{ animationDelay: `${0.15 + i * 0.3}s` }}>
              <span className="truncate">{r.label}</span>
              <span className="font-semibold text-anthracite tabular-nums">{r.price}</span>
            </li>
          ))}
        </ul>
        <div className="quote-row mt-1.5 flex items-baseline justify-between border-t border-dashed border-border pt-1.5" style={{ animationDelay: "1.1s" }}>
          <span className="text-[10.5px] font-semibold text-anthracite">Total TTC</span>
          <span className="font-display text-base text-anthracite tabular-nums">1 000 €</span>
        </div>
        <span className="quote-stamp absolute -top-1.5 -left-6 rotate-[-8deg] rounded-md border-2 border-orange-deep bg-white px-2 py-0.5 text-[11px] font-extrabold tracking-wide text-orange-deep uppercase">
          Prix fixe
        </span>
      </div>
    </div>
  );
}

/** Indépendante : les matériaux tournent autour de votre choix. */
function OrbitScene() {
  const chip = "rounded-md bg-white px-2 py-1 text-[11px] font-semibold whitespace-nowrap text-anthracite shadow-sm ring-1 ring-border";
  return (
    <div className="relative flex h-full min-h-44 items-center justify-center lg:min-h-0">
      <span className="z-10 rounded-lg bg-anthracite px-3 py-1.5 text-xs font-bold text-white">Votre choix</span>
      <OrbitingCircles radius={54} duration={24} iconSize={48}>
        <span className={chip}>PVC</span>
        <span className={chip}>Bois</span>
        <span className={chip}>Alu</span>
        <span className={chip}>Enduit</span>
        <span className={chip}>Bardage</span>
      </OrbitingCircles>
    </div>
  );
}

/** Rapport : les étapes du chantier se cochent une à une (exemple). */
function ReportScene({ play }: { play: boolean }) {
  const [round, setRound] = useState(0);
  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setRound((r) => r + 1), 7000);
    return () => clearInterval(t);
  }, [play]);
  const steps = ["Pose de l'isolant", "Enduit de finition", "Fenêtres posées", "Chantier nettoyé"];
  return (
    <div className="h-full min-h-44 overflow-hidden px-6 pt-5 lg:min-h-0 [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]">
      {play ? (
        <AnimatedList key={round} delay={900} className="gap-2">
          {steps.map((s) => (
            <div key={s} className="flex w-full items-center gap-2.5 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-anthracite shadow-sm ring-1 ring-border">
              <span className="grid size-5 place-items-center rounded-md bg-[#fff1e6] text-orange-deep">
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              {s}
            </div>
          ))}
        </AnimatedList>
      ) : null}
    </div>
  );
}

/** Finitions : un nuancier qui défile, le nom de la finition change. */
function SwatchScene() {
  const swatches = ["#efe9df", "#d9cbb5", "#b9a58a", "#8c6e4f", "#a14b2a", "#5b5b5f", "#e8e4dc"];
  return (
    <div className="flex h-full min-h-44 flex-col items-center justify-center gap-3 p-4 lg:min-h-0">
      <div className="flex h-16 items-end gap-1.5">
        {swatches.map((c, i) => (
          <span key={c} className="swatch w-6 rounded-md ring-1 ring-black/5" style={{ background: c, animationDelay: `${i * 0.35}s` }} />
        ))}
      </div>
      <WordRotate
        words={["Enduit avec nuancier", "Bardage bois", "Fibrociment", "Plaquette de parement", "Brique"]}
        duration={2200}
        className="text-sm font-bold text-anthracite"
      />
    </div>
  );
}

/** Nord : onde autour de Denain. */
function RippleScene() {
  return (
    <div className="relative h-full min-h-44 lg:min-h-0 [--foreground:#f58135]">
      {/* Fond : carte du Nord centrée sur Denain (rendu statique OpenFreeMap, données OpenStreetMap). */}
      <Image
        src="/images/map/nord-denain.jpg"
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 80vw"
        className="object-cover opacity-80 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]"
      />
      <span className="absolute top-2 right-3 text-[9px] text-mist">© OpenStreetMap</span>
      <Ripple mainCircleSize={70} numCircles={6} mainCircleOpacity={0.28} className="[mask-image:radial-gradient(circle,#000_30%,transparent_75%)]" />
      <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5">
        <span className="size-4 rounded-full bg-orange shadow-[0_0_0_4px_#fff,0_6px_16px_rgb(245_129_53/0.6)]" />
        <span className="rounded-md bg-white/90 px-2 py-0.5 text-xs font-bold text-anthracite shadow-sm">{company.address.city}</span>
      </div>
    </div>
  );
}

export function WhyBento() {
  const [ref, inView] = useInView<HTMLUListElement>();
  const [active, setActive] = useState(0);
  // Mobile : carrousel, la carte la plus proche du centre est mise en avant.
  const onScroll = (e: React.UIEvent<HTMLUListElement>) => {
    const el = e.currentTarget;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let dist = Infinity;
    Array.from(el.children).forEach((c, i) => {
      const li = c as HTMLElement;
      const d = Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    if (best !== active) setActive(best);
  };
  return (
    <>
    <ul ref={ref} onScroll={onScroll} data-i={active} data-play={inView ? "" : undefined} className="why-bento -mx-[clamp(1.25rem,4vw,3.5rem)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[11vw] py-3 md:py-0 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4">
      <Card
        className="lg:col-span-2"
        title="Un seul interlocuteur"
        text="Murs, toiture, façade et menuiseries : une même entreprise coordonne tout."
      >
        <BeamScene play={inView} />
      </Card>
      <Card title="Un devis gratuit et forfaitaire" text="Un prix fixe et clair, établi selon votre maison et votre budget.">
        <QuoteScene />
      </Card>
      <Card title="Une entreprise indépendante" text="Aucune marque imposée : la solution est choisie avec vous.">
        <OrbitScene />
      </Card>
      <Card title="Un rapport détaillé des travaux" text="Vous savez précisément ce qui est prévu sur votre maison.">
        <ReportScene play={inView} />
      </Card>
      <Card title="Une finition à votre goût" text="Enduit, bardage, fibrociment, brique ou plaquette de parement.">
        <SwatchScene />
      </Card>
      <Card
        className="lg:col-span-2"
        title="Une entreprise du Nord"
        text={`Installés à ${company.address.city}, nous intervenons dans tout le département du Nord (59).`}
      >
        <RippleScene />
      </Card>
    </ul>
    <div aria-hidden="true" className="mt-5 flex items-center justify-between md:hidden">
      <div className="flex gap-1.5">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={cn("h-1.5 rounded-full transition-all duration-500 ease-out-expo", i === active ? "w-7 bg-orange" : "w-1.5 bg-concrete")} />
        ))}
      </div>
      <span className="text-sm text-mist tabular-nums">{String(active + 1).padStart(2, "0")} / 06</span>
    </div>
    </>
  );
}
