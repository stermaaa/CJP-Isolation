"use client";

// Adapté du composant 21st.dev « Hero scroll animation » (@uilayout.contact,
// id 2838 : https://21st.dev/@uilayout.contact/components/hero-scroll-animation).
// Sur téléphone uniquement : le hero reste épinglé et se replie (réduction +
// légère rotation, voile sombre) pendant que la section suivante arrive
// par-dessus en se redressant. Uniquement des transformations (fluide au pouce).
// Sur grand écran, ou si l'on réduit les animations : simple enchaînement.
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

export function HeroScrollStack({ hero, next }: { hero: React.ReactNode; next: React.ReactNode }) {
  const nextRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // 0 quand la section suivante pointe en bas de l'écran, 1 quand elle atteint le haut.
  const { scrollYProgress } = useScroll({ target: nextRef, offset: ["start end", "start start"] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const heroRotate = useTransform(scrollYProgress, [0, 1], [0, -5]);
  const heroVeil = useTransform(scrollYProgress, [0, 1], [0, 0.55]);
  const nextScale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const nextRotate = useTransform(scrollYProgress, [0, 1], [5, 0]);
  const nextRadius = useTransform(scrollYProgress, [0, 1], [32, 0]);

  const on = mobile && !reduce;

  return (
    <div className={on ? "relative bg-anthracite" : undefined}>
      <motion.div
        className={on ? "sticky top-0 origin-bottom overflow-hidden" : undefined}
        style={on ? { scale: heroScale, rotate: heroRotate } : undefined}
      >
        {hero}
        {on ? <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-anthracite" style={{ opacity: heroVeil }} /> : null}
      </motion.div>
      <motion.div
        ref={nextRef}
        className={on ? "relative z-10 origin-top overflow-hidden bg-paper shadow-[0_-30px_60px_-30px_rgb(0_0_0/0.5)]" : undefined}
        style={on ? { scale: nextScale, rotate: nextRotate, borderTopLeftRadius: nextRadius, borderTopRightRadius: nextRadius } : undefined}
      >
        {next}
      </motion.div>
    </div>
  );
}
