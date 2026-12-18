"use client";

// Inspiré de deux composants 21st.dev :
//  - « Resizable Navbar » (@manuarora700, Aceternity UI) : au défilement, la barre
//    pleine largeur se resserre en une pilule flottante ;
//  - « Header 1 » (@shaban, Efferd) : flou d'arrière-plan + menu mobile plein écran.
//  - « Navbar with sliding indicator » / « Mega menu » : une pastille glisse
//    sous le lien survolé, et « Nos métiers » ouvre un panneau avec photos.
// Réécrit sans bibliothèque d'animation (transitions CSS). Menus : Radix
// NavigationMenu (clavier, Échap, ARIA) et Radix Dialog pour le mobile.
import { ArrowUpRight, ChevronDown, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog, NavigationMenu } from "radix-ui";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { CtaLink } from "@/components/ui/cta-link";
import { company } from "@/data/company";
import { mainNav, quoteHref } from "@/data/navigation";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Une seule lecture par image (requestAnimationFrame), jamais à chaque événement.
    const dark = document.querySelector<HTMLElement>("[data-header-dark]");
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 40);
      // Version claire du header tant qu'il survole une zone sombre marquée data-header-dark.
      setOverDark(!!dark && dark.getBoundingClientRect().bottom > 60);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  // Ferme le menu mobile à chaque changement de page.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <>
    <div aria-hidden="true" className="top-blur" data-on={scrolled && !overDark ? "" : undefined} />
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={cn(
          "pointer-events-auto mx-auto flex items-center gap-4 transition-[max-width,background-color,border-color,box-shadow,padding] duration-500 ease-out-expo",
          // Pilule de verre flottante dès le haut de page (inspirée de « Navbar 1 »,
          // HextaUI, sur 21st.dev), qui se resserre et s'opacifie au défilement.
          "rounded-2xl border py-2 pr-2 pl-5 md:backdrop-blur-xl lg:pl-6",
          scrolled ? "max-w-[82rem] shadow-header" : "max-w-[86rem]",
          overDark
            ? scrolled
              ? "border-stone/10 bg-ink/75"
              : "border-stone/10 bg-ink/25"
            : scrolled
              ? "border-anthracite/10 bg-paper/95 md:bg-paper/85"
              : "border-anthracite/10 bg-paper/90 md:bg-paper/60",
        )}
      >
        <Link href="/" aria-label="CJP Isolation, retour à l'accueil" className="shrink-0">
          <Logo
            variant="horizontal"
            tone={overDark ? "dark" : "light"}
            className={cn("transition-[width] duration-500 ease-out-expo", scrolled ? "w-[7.5rem]" : "w-[8rem] lg:w-[8.5rem]")}
          />
        </Link>

        <DesktopNav pathname={pathname} overDark={overDark} />

        <div className="ml-auto flex items-center gap-1.5 xl:ml-2">
          <a
            href={company.phone.href}
            className={cn(
              "hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold tabular-nums transition-colors duration-200 lg:inline-flex",
              overDark ? "text-stone hover:text-orange" : "text-anthracite hover:text-graphite",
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
                "inline-flex h-10 items-center gap-2.5 rounded-lg px-3.5 text-sm font-semibold xl:hidden",
                overDark ? "text-stone hover:bg-stone/10" : "text-anthracite hover:bg-anthracite/5",
              )}
            >
              Menu
              <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
                <span className="h-0.5 w-full rounded-lg bg-current" />
                <span className="h-0.5 w-3/5 self-end rounded-lg bg-current" />
              </span>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/30 backdrop-blur-sm data-[state=open]:animate-[fade-in_200ms_ease-out]" />
              <Dialog.Content
                className="mnav fixed inset-x-2 top-2 bottom-2 z-[70] flex flex-col overflow-y-auto rounded-3xl bg-paper text-anthracite shadow-float ring-1 ring-black/5 data-[state=open]:animate-[menu-in_450ms_cubic-bezier(0.16,1,0.3,1)]"
                aria-describedby={undefined}
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="flex items-center justify-between px-5 pt-4 pb-2">
                  <Logo variant="horizontal" tone="light" className="w-[7.5rem]" />
                  <Dialog.Close className="inline-flex size-11 items-center justify-center rounded-xl bg-white ring-1 ring-border active:scale-95">
                    <X className="size-5" aria-hidden="true" />
                    <span className="sr-only">Fermer le menu</span>
                  </Dialog.Close>
                </div>
                <nav aria-label="Navigation mobile" className="min-w-0 flex-1 px-3 pt-4">
                  <p className="px-2 text-xs font-semibold text-mist">Nos métiers</p>
                  <ul className="mt-2 grid grid-cols-1 gap-2">
                    {services.map((s, i) => (
                      <li key={s.href} className="mnav-item min-w-0" style={{ "--d": i } as React.CSSProperties}>
                        <Link
                          href={s.href}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex w-full min-w-0 items-center gap-3 rounded-2xl bg-white p-2 pr-4 ring-1 ring-border transition active:scale-[0.98]",
                            pathname === s.href && "ring-2 ring-anthracite",
                          )}
                        >
                          <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-sand">
                            <Image src={s.image.src} alt="" fill sizes="56px" className="object-cover" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-display text-lg leading-tight">{s.shortTitle}</span>
                            <span className="mt-0.5 block truncate text-sm text-graphite">{s.tagline}</span>
                          </span>
                          <ArrowUpRight className="size-4 shrink-0 text-orange" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 grid grid-cols-2 gap-2">
                    {otherNav.map((item, i) => (
                      <li key={item.href} className="mnav-item" style={{ "--d": i + 3 } as React.CSSProperties}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={pathname === item.href ? "page" : undefined}
                          className={cn(
                            "flex h-12 items-center justify-between rounded-xl px-4 font-semibold transition active:scale-[0.97]",
                            pathname === item.href ? "bg-anthracite text-white" : "bg-sand/80 text-anthracite",
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="mnav-item grid gap-2 px-3 pt-6 pb-[max(0.75rem,env(safe-area-inset-bottom))]" style={{ "--d": 8 } as React.CSSProperties}>
                  <CtaLink href={quoteHref} size="lg" className="justify-between">
                    Demander un devis gratuit
                  </CtaLink>
                  <a href={company.phone.href} className={buttonVariants({ variant: "outline", size: "lg" })}>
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
    </>
  );
}

const otherNav = mainNav.filter((n) => !services.some((s) => s.href === n.href));

/** Navigation bureau : pastille glissante au survol + panneau « Nos métiers ». */
function DesktopNav({ pathname, overDark }: { pathname: string; overDark: boolean }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  const follow = (e: React.PointerEvent<HTMLElement> | React.FocusEvent<HTMLElement>) => {
    const list = listRef.current;
    if (!list) return;
    const item = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const box = list.getBoundingClientRect();
    setPill({ left: item.left - box.left, width: item.width });
  };

  const servicesActive = services.some((s) => pathname === s.href);
  const linkCls = (active: boolean) =>
    cn(
      "relative z-10 flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200",
      overDark ? "text-stone/75 hover:text-stone data-[state=open]:text-stone" : "text-anthracite/70 hover:text-anthracite data-[state=open]:text-anthracite",
      active && (overDark ? "text-stone" : "text-anthracite"),
    );

  return (
    <NavigationMenu.Root aria-label="Navigation principale" className="relative ml-auto hidden xl:block" delayDuration={80}>
      <NavigationMenu.List ref={listRef} className="relative flex items-center" onPointerLeave={() => setPill(null)}>
        {/* Pastille qui glisse sous le lien survolé */}
        <li
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 rounded-lg transition-[left,width,opacity] duration-500 ease-out-expo",
            overDark ? "bg-stone/10" : "bg-anthracite/[0.06]",
            pill ? "opacity-100" : "opacity-0",
          )}
          style={{ left: pill?.left ?? 0, width: pill?.width ?? 0 }}
        />
        <NavigationMenu.Item>
          <NavigationMenu.Trigger onPointerEnter={follow} onFocus={follow} className={cn(linkCls(servicesActive), "group")}>
            Nos métiers
            <ChevronDown aria-hidden="true" className="size-3.5 transition-transform duration-300 group-data-[state=open]:rotate-180" />
            {servicesActive ? <ActiveDot /> : null}
          </NavigationMenu.Trigger>
          <NavigationMenu.Content className="absolute top-full left-1/2 mt-3 w-[min(56rem,calc(100vw-2rem))] -translate-x-1/2 data-[state=open]:animate-[menu-in_400ms_cubic-bezier(0.16,1,0.3,1)]">
            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-anthracite/10 bg-paper p-2 shadow-header">
              {services.map((s) => (
                <NavigationMenu.Link key={s.href} asChild active={pathname === s.href}>
                  <Link href={s.href} className="group/card block rounded-xl p-2 transition-colors hover:bg-stone focus-visible:bg-stone">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-ink">
                      <Image
                        src={s.image.src}
                        alt=""
                        fill
                        sizes="18rem"
                        className="object-cover transition-[scale] duration-700 ease-out-expo group-hover/card:scale-[1.06]"
                        style={{ objectPosition: s.image.position }}
                      />
                      <span className="absolute top-3 right-3 grid size-9 place-items-center rounded-lg bg-paper text-anthracite transition-[rotate,background-color] duration-500 ease-out-expo group-hover/card:rotate-45 group-hover/card:bg-anthracite group-hover/card:text-white">
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </span>
                    </span>
                    <span className="mt-3 block px-1 font-display text-2xl text-anthracite">{s.shortTitle}</span>
                    <span className="mt-1 block px-1 pb-1 text-sm leading-snug text-graphite">{s.tagline}</span>
                  </Link>
                </NavigationMenu.Link>
              ))}
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        {otherNav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <NavigationMenu.Item key={item.href}>
              <NavigationMenu.Link asChild active={active}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onPointerEnter={follow}
                  onFocus={follow}
                  className={linkCls(active)}
                >
                  {item.label}
                  {active ? <ActiveDot /> : null}
                </Link>
              </NavigationMenu.Link>
            </NavigationMenu.Item>
          );
        })}
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}

function ActiveDot() {
  return <span aria-hidden="true" className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-orange" />;
}
