"use client";

import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Map as MapLibreMap } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { DotPattern } from "@/components/21st/dot-pattern";
import { company, googleMapsDirectionsUrl } from "@/data/company";
import { cn } from "@/lib/utils";

/** Fond de carte clair OpenFreeMap « Positron » (OpenStreetMap), sans clé ni cookie. */
const STYLE_URL = "https://tiles.openfreemap.org/styles/positron";

/**
 * Carte interactive de l'atelier (MapLibre GL + OpenFreeMap, style clair).
 * Chargée seulement quand elle arrive à l'écran ; la molette ne zoome pas
 * (pas de défilement « capturé »). Si la carte ne peut pas s'afficher
 * (WebGL absent, réseau), un panneau d'adresse prend sa place.
 */
export function CompanyMap({ className }: { className?: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "ready" | "failed">("idle");

  useEffect(() => {
    const box = boxRef.current;
    const el = mapRef.current;
    if (!box || !el) return;
    let map: MapLibreMap | undefined;
    let cancelled = false;

    const init = async () => {
      try {
        const maplibre = (await import("maplibre-gl")).default;
        if (cancelled) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const { lng, lat } = company.geo;
        map = new maplibre.Map({
          container: el,
          style: STYLE_URL,
          center: [lng, lat],
          zoom: reduce ? 11.2 : 8.6,
          pitch: reduce ? 25 : 0,
          bearing: 0,
          attributionControl: false,
          cooperativeGestures: true,
          scrollZoom: false,
          locale: {
            "CooperativeGesturesHandler.WindowsHelpText": "Utilisez Ctrl + molette pour zoomer",
            "CooperativeGesturesHandler.MacHelpText": "Utilisez ⌘ + molette pour zoomer",
            "CooperativeGesturesHandler.MobileHelpText": "Utilisez deux doigts pour déplacer la carte",
            "NavigationControl.ZoomIn": "Zoomer",
            "NavigationControl.ZoomOut": "Dézoomer",
            "NavigationControl.ResetBearing": "Réorienter vers le nord",
          },
        });
        // Petit écran : crédits en haut à gauche et zoom en haut à droite, la pastille
        // d'adresse occupe le bas. Grand écran : tout en bas à droite.
        const small = el.clientWidth < 640;
        map.addControl(new maplibre.NavigationControl({ visualizePitch: true }), small ? "top-right" : "bottom-right");
        map.addControl(new maplibre.AttributionControl({ compact: true }), small ? "top-left" : "bottom-right");

        // Repère : pastille orange au toit du logo, avec onde lumineuse.
        // Conteneur sans style : MapLibre le positionne lui-même (position absolue).
        const holder = document.createElement("div");
        const pin = document.createElement("div");
        holder.appendChild(pin);
        pin.className = "cjp-pin";
        pin.setAttribute("role", "img");
        pin.setAttribute("aria-label", `${company.name}, ${company.address.street}, ${company.address.city}`);
        pin.innerHTML =
          '<span class="cjp-pin-wave"></span><span class="cjp-pin-wave cjp-pin-wave--late"></span><span class="cjp-pin-dot"><svg viewBox="0 0 24 14" aria-hidden="true"><path fill="currentColor" d="M0 9.3 12 0l12 9.3V14L12 4.7 0 14Z"/></svg></span>';
        new maplibre.Marker({ element: holder, anchor: "center" }).setLngLat([lng, lat]).addTo(map);

        map.once("load", () => {
          if (cancelled || !map) return;
          // Axes principaux teintés de pêche, aux couleurs du site.
          for (const layer of map.getStyle().layers) {
            if (layer.type === "line" && /motorway|trunk|primary/.test(layer.id) && !/casing/.test(layer.id)) {
              map.setPaintProperty(layer.id, "line-color", "#f6c9a6");
            }
          }
          setState("ready");
          // Crédits repliés en pastille « i » (ils s'ouvrent au toucher).
          el.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show");
          if (!reduce) {
            // Vue d'ensemble : Denain et les communes voisines, nord en haut.
            map.flyTo({ center: [lng, lat], zoom: el.clientWidth < 640 ? 10.4 : 11.2, pitch: 25, bearing: 0, duration: 2800, essential: false, offset: [0, el.clientWidth < 640 ? -30 : 40] });
          }
        });
        map.on("error", (e) => {
          // Une tuile manquante n'empêche pas l'affichage ; seul l'échec du style est bloquant.
          if (!map?.isStyleLoaded() && String(e.error?.message ?? "").length) setState((s) => (s === "ready" ? s : "failed"));
        });
      } catch {
        if (!cancelled) setState("failed");
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          void init();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(box);

    return () => {
      cancelled = true;
      io.disconnect();
      map?.remove();
    };
  }, []);

  return (
    <div
      ref={boxRef}
      className={cn(
        "map-shell relative isolate overflow-hidden rounded-2xl bg-sand text-anthracite shadow-[0_30px_80px_-40px_rgb(0_0_0/0.35)] ring-1 ring-black/[0.06]",
        className,
      )}
    >
      {/* Fond de repli et pendant le chargement */}
      <DotPattern
        aria-hidden="true"
        width={18}
        height={18}
        cr={1}
        className="-z-10 text-anthracite/15 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_80%)]"
      />
      {/* MapLibre impose position: relative à son conteneur : on l'enveloppe. */}
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-1000",
          state === "ready" ? "opacity-100" : "opacity-0",
          state === "failed" && "hidden",
        )}
      >
        <div ref={mapRef} aria-label={`Carte : ${company.name} à ${company.address.city}`} className="size-full" />
      </div>
      {state !== "ready" && (
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
          <span className="cjp-pin cjp-pin--static">
            <span className="cjp-pin-wave" />
            <span className="cjp-pin-dot">
              <svg viewBox="0 0 24 14">
                <path fill="currentColor" d="M0 9.3 12 0l12 9.3V14L12 4.7 0 14Z" />
              </svg>
            </span>
          </span>
        </div>
      )}
      {/* Vignettage pour fondre la carte dans la page */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_6px_rgb(255_255_255/0.6)]" />

      {/* Carte d'adresse flottante : compacte en bas sur mobile, détaillée en haut sur grand écran */}
      <div className="absolute inset-x-3 bottom-3 sm:inset-x-auto sm:top-5 sm:bottom-auto sm:left-5 sm:max-w-sm">
        <div className="relative flex items-center gap-3 overflow-hidden rounded-2xl bg-white/90 p-3 pl-4 shadow-[0_12px_40px_-16px_rgb(0_0_0/0.3)] ring-1 ring-black/[0.06] backdrop-blur-xl sm:block sm:rounded-xl sm:bg-white/75 sm:p-5">
          <p className="eyebrow hidden items-center gap-2 text-graphite sm:inline-flex">
            <MapPin className="size-3.5" aria-hidden="true" />
            L&apos;atelier
          </p>
          <p className="min-w-0 flex-1 font-display text-base leading-tight sm:mt-3 sm:text-2xl">
            {company.address.street}
            <br />
            <span className="text-anthracite/45">
              {company.address.postalCode} {company.address.city}
            </span>
          </p>
          <a
            href={googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-anthracite px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2a2a2e] sm:mt-4 sm:rounded-lg sm:px-4 sm:py-2"
          >
            <Navigation className="size-4" aria-hidden="true" />
            Itinéraire
            <ArrowUpRight className="hidden size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block" aria-hidden="true" />
            <span className="sr-only"> (ouvre Google Maps dans un nouvel onglet)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
