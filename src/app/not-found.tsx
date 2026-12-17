import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { services } from "@/data/services";

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[80svh] flex-col justify-center pt-32 pb-20">
      <p className="eyebrow text-orange-deep">Erreur 404</p>
      <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[1] font-medium tracking-[-0.035em]">
        Cette page n&apos;existe pas <span className="accent-serif">ou plus.</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-graphite">
        Le site de CJP Isolation fait peau neuve. Vous trouverez sans doute ce que vous cherchez ci-dessous.
      </p>
      <ul className="mt-10 flex flex-wrap gap-3">
        <li>
          <Link href="/" className={buttonVariants({ variant: "dark" })}>
            Accueil
          </Link>
        </li>
        {services.map((s) => (
          <li key={s.slug}>
            <Link href={s.href} className={buttonVariants({ variant: "outline" })}>
              {s.shortTitle}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
