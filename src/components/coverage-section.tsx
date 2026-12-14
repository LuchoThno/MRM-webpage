"use client";

import Image from "next/image";
import { useState } from "react";

import { regionPaths } from "@/data/map-regions";
import { operationZones, projectToMap, type OperationZone } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries";

type ZoneId = OperationZone["id"];

const totalPorts = operationZones.reduce((sum, zone) => sum + zone.ports.length, 0);

export function CoverageSection({ dict }: { dict: Dictionary["coverage"] }) {
  const [activeId, setActiveId] = useState<ZoneId>("biobio");

  const portCount = (count: number) => `${count} ${count === 1 ? dict.portSingular : dict.portPlural}`;

  return (
    <div className="relative z-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--blue-soft)]">{dict.eyebrow}</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-5xl">{dict.title}</h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-slate-300/78 md:text-lg">{dict.description}</p>

        <p className="mt-8 text-xs uppercase tracking-[0.28em] text-slate-400">
          <span className="text-[var(--gold-soft)]">{operationZones.length}</span> {dict.zonesWord}
          <span className="mx-2 text-slate-600">·</span>
          <span className="text-[var(--gold-soft)]">{totalPorts}</span> {dict.portPlural}
        </p>

        <ul className="mt-4 divide-y divide-white/[0.06] border-y border-white/[0.06]" aria-label={dict.zonesLabel}>
          {operationZones.map((zone) => {
            const isActive = zone.id === activeId;
            const text = dict.zones[zone.id];
            return (
              <li key={zone.id}>
                <button
                  type="button"
                  onClick={() => setActiveId(zone.id)}
                  onFocus={() => setActiveId(zone.id)}
                  aria-expanded={isActive}
                  className={`relative w-full py-3.5 pl-5 pr-2 text-left transition-colors ${
                    isActive ? "bg-white/[0.03]" : "hover:bg-white/[0.02]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-2 left-0 w-0.5 rounded-full transition-colors ${
                      isActive ? "bg-[var(--gold)]" : "bg-transparent"
                    }`}
                  />
                  <span className="flex items-baseline justify-between gap-4">
                    <span className={`text-base font-medium transition-colors ${isActive ? "text-white" : "text-slate-300"}`}>
                      {text.name}
                      {zone.isBase ? (
                        <span className="ml-2 align-middle text-[0.6rem] uppercase tracking-[0.22em] text-[var(--gold-soft)]">
                          {dict.baseLabel}
                        </span>
                      ) : null}
                    </span>
                    <span className="shrink-0 text-xs text-slate-500">{portCount(zone.ports.length)}</span>
                  </span>
                  <span
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                      isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <span className="overflow-hidden">
                      <span className="block pt-1 text-xs text-slate-500">{text.region}</span>
                      <span className="block pt-1.5 text-sm leading-6 text-slate-300/85">
                        {zone.ports.map((port) => port.name).join(" · ")}
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="glass-panel rounded-[2rem] p-3 sm:p-4">
        <div className="relative h-[440px] overflow-hidden rounded-[1.6rem] border border-white/10 bg-[radial-gradient(ellipse_at_50%_40%,#0f2c52,#061223_70%)] sm:h-[540px]">
          <div className="absolute inset-0 flex items-center justify-center p-2 sm:p-4">
            <div className="relative aspect-square h-full max-h-full">
              <Image
                src="/cl.svg"
                alt={dict.mapAlt}
                fill
                sizes="(max-width: 1024px) 90vw, 540px"
                className="object-contain opacity-80 saturate-[0.6]"
              />
              <svg viewBox="0 0 1000 1000" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
                {operationZones.map((zone) =>
                  zone.regionCode ? (
                    <path
                      key={zone.id}
                      d={regionPaths[zone.regionCode]}
                      className="transition-[fill-opacity,stroke-opacity] duration-300"
                      fill="#f0b323"
                      fillOpacity={zone.id === activeId ? 0.85 : 0.22}
                      stroke="#f7d27a"
                      strokeOpacity={zone.id === activeId ? 1 : 0.3}
                      strokeWidth={0.8}
                    />
                  ) : null
                )}
              </svg>

              {operationZones.map((zone) => {
                const isActive = zone.id === activeId;
                const position = projectToMap(zone.pin.lat, zone.pin.lng);
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveId(zone.id)}
                    onMouseEnter={() => setActiveId(zone.id)}
                    aria-label={`${dict.zones[zone.id].name}, ${dict.zones[zone.id].region}`}
                    aria-pressed={isActive}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 p-2 ${isActive ? "z-20" : "z-10"}`}
                    style={position}
                  >
                    {isActive ? (
                      <span className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-[rgba(240,179,35,0.25)] motion-reduce:animate-none" />
                    ) : null}
                    <span
                      className={`relative block rounded-full border transition-all ${
                        zone.isBase ? "border-white bg-white" : "border-white/70 bg-[var(--gold)]"
                      } ${isActive ? "h-3.5 w-3.5 shadow-[0_0_20px_rgba(240,179,35,0.6)]" : "h-2.5 w-2.5"}`}
                    />
                    <span
                      className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.2em] transition-colors sm:text-[0.68rem] ${
                        zone.labelSide === "left" ? "right-full" : "left-full"
                      } ${
                        isActive
                          ? "border-[rgba(240,179,35,0.45)] bg-[#071524]/95 text-white"
                          : "border-transparent text-slate-400 group-hover:text-white"
                      }`}
                    >
                      {dict.zones[zone.id].name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
