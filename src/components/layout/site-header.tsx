"use client";

// Inspiré de deux composants 21st.dev :
//  - « Resizable Navbar » (@manuarora700, Aceternity UI) : au défilement, la barre
//    pleine largeur se resserre en une pilule flottante ;
//  - « Header 1 » (@shaban, Efferd) : flou d'arrière-plan + menu mobile plein écran.
// Réécrit sans bibliothèque d'animation (transitions CSS). Le menu mobile repose
// sur Radix Dialog : piège du focus, fermeture à Échap, défilement bloqué.
import { Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { CtaLink } from "@/components/ui/cta-link";
import { company } from "@/data/company";
import { mainNav, quoteHref } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // Version claire du header tant qu'il survole une zone sombre marquée data-header-dark.
      const dark = document.querySelector("[data-header-dark]");
      setOverDark(!!dark && dark.getBoundingClientRect().bottom > 60);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Ferme le menu mobile à chaque changement de page.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={cn(
          "pointer-events-auto mx-auto flex items-center gap-4 transition-[max-width,background-color,border-color,box-shadow,padding] duration-500 ease-out-expo",
          scrolled
            ? cn(
                "max-w-[78rem] rounded-full border py-2 pr-2 pl-5 shadow-header backdrop-blur-xl lg:pl-6",
                overDark ? "border-stone/10 bg-ink/75" : "border-anthracite/10 bg-paper/85",
              )
            : "max-w-[90rem] rounded-none border border-transparent px-[clamp(0.5rem,3vw,2.75rem)] py-3",
        )}
      >
        <Link href="/" aria-label="CJP Isolation, retour à l'accueil" className="shrink-0">
          <Logo
            variant="horizontal"
            tone={overDark ? "dark" : "light"}
            className={cn("transition-[width] duration-500 ease-out-expo", scrolled ? "w-[7.5rem]" : "w-[8.5rem] lg:w-[10rem]")}
          />
        </Link>

        <nav aria-label="Navigation principale" className="ml-auto hidden xl:block">
          <ul className="flex items-center">
            {mainNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                      overDark
                        ? "text-stone/75 hover:bg-stone/[0.08] hover:text-stone"
                        : "text-anthracite/70 hover:bg-anthracite/[0.05] hover:text-anthracite",
                      active && (overDark ? "bg-stone/10 text-stone" : "bg-anthracite/[0.06] text-anthracite"),
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1.5 xl:ml-2">
          <a
            href={company.phone.href}
            className={cn(
              "hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold tabular-nums transition-colors duration-200 lg:inline-flex",
              overDark ? "text-stone hover:text-orange" : "text-anthracite hover:text-orange-deep",
            )}
          >
            <Phone aria-hidden="true" className="size-4" />
            {company.phone.display}
          </a>
          <CtaLink href={quoteHref} size="sm" className="hidden sm:inline-flex">
            Devis gratuit
          </CtaLink>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              className={cn(
                "inline-flex h-10 items-center gap-2.5 rounded-full px-3.5 text-sm font-semibold xl:hidden",
                overDark ? "text-stone hover:bg-stone/10" : "text-anthracite hover:bg-anthracite/5",
              )}
            >
              Menu
              <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
                <span className="h-0.5 w-full rounded-full bg-current" />
                <span className="h-0.5 w-3/5 self-end rounded-full bg-current" />
              </span>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/40 data-[state=open]:animate-[fade-in_200ms_ease-out]" />
              <Dialog.Content
                className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-ink text-stone data-[state=open]:animate-[menu-in_350ms_cubic-bezier(0.16,1,0.3,1)]"
                aria-describedby={undefined}
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="flex items-center justify-between px-6 py-5">
                  <Logo variant="horizontal" tone="dark" className="w-[8.5rem]" />
                  <Dialog.Close className="inline-flex size-11 items-center justify-center rounded-full bg-stone/10 hover:bg-stone/15">
                    <X className="size-5" aria-hidden="true" />
                    <span className="sr-only">Fermer le menu</span>
                  </Dialog.Close>
                </div>
                <nav aria-label="Navigation mobile" className="flex-1 px-6 pt-6">
                  <ul>
                    {mainNav.map((item, i) => (
                      <li key={item.href} className="border-b border-stone/10">
                        <Link href={item.href} onClick={() => setOpen(false)} className="group flex items-baseline gap-4 py-4">
                          <span className="text-sm text-mist tabular-nums">0{i + 1}</span>
                          <span className="font-display text-4xl transition-colors duration-200 group-hover:text-orange">
                            {item.label}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="grid gap-3 px-6 pt-10 pb-[max(2rem,env(safe-area-inset-bottom))]">
                  <CtaLink href={quoteHref} size="lg" className="justify-between">
                    Demander un devis gratuit
                  </CtaLink>
                  <a href={company.phone.href} className={buttonVariants({ variant: "outline-light", size: "lg" })}>
                    <Phone aria-hidden="true" />
                    Appeler le {company.phone.display}
                  </a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
