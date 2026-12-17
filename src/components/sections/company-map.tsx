"use client";

import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Map as MapLibreMap } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { BorderBeam } from "@/components/21st/border-beam";
import { DotPattern } from "@/components/21st/dot-pattern";
import { company, googleMapsDirectionsUrl } from "@/data/company";
import { cn } from "@/lib/utils";

/** Fond de carte sombre OpenFreeMap (OpenStreetMap), sans clé ni cookie. */
const STYLE_URL = "https://tiles.openfreemap.org/styles/dark";

/**
 * Carte interactive de l'atelier (MapLibre GL + OpenFreeMap, style sombre).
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
          zoom: reduce ? 14.6 : 11,
          pitch: reduce ? 40 : 0,
          bearing: reduce ? -18 : 0,
          attributionControl: { compact: true },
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
        map.addControl(new maplibre.NavigationControl({ visualizePitch: true }), "bottom-right");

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
          // Routes un peu plus lisibles et axes principaux teintés d'orange.
          for (const layer of map.getStyle().layers) {
            if (layer.type !== "line") continue;
            const id = layer.id;
            if (/motorway|trunk|primary/.test(id) && !/casing/.test(id)) {
              map.setPaintProperty(id, "line-color", "#8a4a1f");
            } else if (/secondary|tertiary|minor|street|road|highway/.test(id) && !/casing/.test(id)) {
              map.setPaintProperty(id, "line-color", "#3b3b40");
            }
          }
          setState("ready");
          if (!reduce) {
            map.flyTo({ center: [lng, lat], zoom: 14.6, pitch: 50, bearing: -18, duration: 3200, essential: false, offset: [0, el.clientWidth < 640 ? 70 : 60] });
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
      data-header-dark
      className={cn(
        "map-shell relative isolate overflow-hidden rounded-[2rem] bg-ink text-stone ring-1 ring-white/10",
        className,
      )}
    >
      {/* Fond de repli et pendant le chargement */}
      <DotPattern
        aria-hidden="true"
        width={18}
        height={18}
        cr={1}
        className="-z-10 text-orange/25 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_80%)]"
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
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_10px_rgb(10_10_10/0.7)]" />

      {/* Carte d'adresse flottante */}
      <div className="absolute inset-x-3 top-3 sm:inset-x-auto sm:top-5 sm:left-5 sm:max-w-sm">
        <div className="relative overflow-hidden rounded-3xl bg-ink/75 p-4 ring-1 sm:p-5 ring-white/10 backdrop-blur-xl">
          <BorderBeam size={90} duration={7} colorFrom="#f58135" colorTo="#ffd2ad" borderWidth={1.5} />
          <p className="eyebrow inline-flex items-center gap-2 text-orange">
            <MapPin className="size-3.5" aria-hidden="true" />
            L&apos;atelier
          </p>
          <p className="mt-2 font-display text-xl leading-tight sm:mt-3 sm:text-2xl">
            {company.address.street}
            <br />
            <span className="text-stone/70">
              {company.address.postalCode} {company.address.city}
            </span>
          </p>
          <a
            href={googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-3 inline-flex sm:mt-4 items-center gap-2 rounded-full bg-orange px-4 py-2 text-sm font-semibold text-anthracite transition-colors hover:bg-orange-soft"
          >
            <Navigation className="size-4" aria-hidden="true" />
            Itinéraire
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            <span className="sr-only"> (ouvre Google Maps dans un nouvel onglet)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
