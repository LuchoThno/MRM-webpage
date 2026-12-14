import {
  Activity,
  Anchor,
  Cable,
  FileText,
  Fish,
  Map,
  Package,
  Radar,
  ScanSearch,
  ShipWheel,
  Ship,
  Sparkles,
  Users,
  Waves,
  Waypoints,
  Wrench,
  type LucideIcon
} from "lucide-react";
import type { RegionCode } from "./map-regions";

export const siteUrl = "https://www.magallanesrovmarine.cl";

/** Section anchors shared by both languages. */
export const navigationAnchors = [
  { key: "home", href: "/#inicio" },
  { key: "company", href: "/#empresa" },
  { key: "services", href: "/#servicios" },
  { key: "logistics", href: "/#logistica" },
  { key: "quote", href: "/#contacto" }
] as const;

export const contactInfo = {
  email: "contacto@magallanesrovmarine.cl",
  mailtoHref: "mailto:contacto@magallanesrovmarine.cl"
} as const;

/**
 * Converts latitude/longitude to a position (in %) over public/cl.svg.
 * The Simplemaps file uses a Mercator projection in a 1000x1000 box; the
 * constants come from the calibration points embedded in the SVG itself.
 */
export function projectToMap(lat: number, lng: number) {
  const x = 18.2023714 * lng + 1793.5717463;
  const mercatorY = Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
  const y = -1042.4527539 * mercatorY - 278.1368947;
  return { left: `${(x / 10).toFixed(2)}%`, top: `${(y / 10).toFixed(2)}%` };
}

export type OperationPort = { name: string; lat: number; lng: number };

export type OperationZone = {
  id: "mejillones" | "valparaiso" | "biobio" | "los-lagos" | "magallanes";
  /** Region outline highlighted on the map (see src/data/map-regions.ts). */
  regionCode?: RegionCode;
  /** Where the zone pin and its label sit on the map. */
  pin: { lat: number; lng: number };
  labelSide: "left" | "right";
  isBase?: boolean;
  ports: OperationPort[];
};

/** Operation zones and ports, north to south. Edit here to add or remove ports. */
export const operationZones: OperationZone[] = [
  {
    id: "mejillones",
    regionCode: "CLAN",
    pin: { lat: -23.1, lng: -70.45 },
    labelSide: "right",
    ports: [
      { name: "Puerto Angamos", lat: -23.068, lng: -70.405 },
      { name: "Complejo Portuario Mejillones", lat: -23.045, lng: -70.385 },
      { name: "Terminal GNL Mejillones", lat: -23.055, lng: -70.395 },
      { name: "Terminal Graneles del Norte", lat: -23.085, lng: -70.42 }
    ]
  },
  {
    id: "valparaiso",
    regionCode: "CLVS",
    pin: { lat: -33.05, lng: -71.62 },
    labelSide: "right",
    ports: [
      { name: "Quintero", lat: -32.78, lng: -71.53 },
      { name: "Ventanas", lat: -32.745, lng: -71.49 },
      { name: "Valparaíso", lat: -33.035, lng: -71.625 },
      { name: "San Antonio", lat: -33.59, lng: -71.62 }
    ]
  },
  {
    id: "biobio",
    regionCode: "CLBI",
    pin: { lat: -36.72, lng: -73.11 },
    labelSide: "left",
    ports: [
      { name: "Talcahuano", lat: -36.715, lng: -73.105 },
      { name: "San Vicente", lat: -36.735, lng: -73.14 },
      { name: "Lirquén", lat: -36.71, lng: -72.975 },
      { name: "Penco", lat: -36.735, lng: -72.995 },
      { name: "Coronel", lat: -37.025, lng: -73.16 }
    ]
  },
  {
    id: "los-lagos",
    regionCode: "CLLL",
    pin: { lat: -41.48, lng: -72.94 },
    labelSide: "right",
    ports: [{ name: "Puerto Montt", lat: -41.48, lng: -72.94 }]
  },
  {
    id: "magallanes",
    pin: { lat: -53.16, lng: -70.91 },
    labelSide: "left",
    isBase: true,
    ports: [{ name: "Punta Arenas", lat: -53.16, lng: -70.91 }]
  }
];

export const subseaSlugs = [
  "rov-inspection",
  "hull-inspection",
  "hull-cleaning",
  "cavitation-cleaning",
  "subsea-survey",
  "usbl-positioning",
  "pipeline-inspection",
  "outfall-inspection",
  "environmental-monitoring",
  "aquaculture",
  "pre-infa",
  "technical-reports"
] as const;

/** Logistics services for vessels and cruise ships calling at Magallanes ports. */
export const logisticsSlugs = [
  "cruise-support",
  "crew-logistics",
  "ship-supply",
  "afloat-technical-support"
] as const;

export const serviceSlugs = [...subseaSlugs, ...logisticsSlugs] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];
export type LogisticsSlug = (typeof logisticsSlugs)[number];

export function isLogisticsSlug(slug: string): slug is LogisticsSlug {
  return (logisticsSlugs as readonly string[]).includes(slug);
}

export const serviceMedia: Record<ServiceSlug, { icon: LucideIcon; image: string }> = {
  "rov-inspection": { icon: Radar, image: "/assets/piloto_operando_rov.jpg" },
  "hull-inspection": { icon: ShipWheel, image: "/assets/casco/inspeccion-bulbo-proa.jpg" },
  "hull-cleaning": { icon: Sparkles, image: "/assets/casco/helice-con-fouling.jpg" },
  "cavitation-cleaning": { icon: Waves, image: "/assets/casco/pala-helice-algas.jpg" },
  "subsea-survey": { icon: Map, image: "/assets/diagrama_inspeccion_tensores.jpg" },
  "usbl-positioning": { icon: Waypoints, image: "/assets/usbl_seatrac_subsea.jpg" },
  "pipeline-inspection": { icon: Cable, image: "/assets/inspeccion_oleoducto_submarino.jpg" },
  "outfall-inspection": { icon: Anchor, image: "/assets/inspeccion_cadena_submarina.jpg" },
  "environmental-monitoring": { icon: Activity, image: "/assets/equipo_multiparametrico_terreno.jpg" },
  aquaculture: { icon: Fish, image: "/assets/inspeccion_malla_cultivo.jpg" },
  "pre-infa": { icon: ScanSearch, image: "/assets/tecnico_boya_costa.jpg" },
  "technical-reports": { icon: FileText, image: "/assets/casco/corrosion-bulbo.jpg" },
  "cruise-support": { icon: Ship, image: "/assets/logistica/cruise.jpg" },
  "crew-logistics": { icon: Users, image: "/assets/logistica/crew.jpg" },
  "ship-supply": { icon: Package, image: "/assets/logistica/supply.jpg" },
  "afloat-technical-support": { icon: Wrench, image: "/assets/logistica/tech.jpg" }
};

export function getServiceIcon(slug: ServiceSlug) {
  return serviceMedia[slug].icon;
}

export const technologySlugs = ["kirke", "skyring", "patagonia-m8"] as const;

export type TechnologySlug = (typeof technologySlugs)[number];

export const technologySpecs: Record<TechnologySlug, { title: string; depth: string; speed: string }> = {
  kirke: { title: "Kirke", depth: "250 m", speed: "3.2 kn" },
  skyring: { title: "Skyring", depth: "200 m", speed: "2.8 kn" },
  "patagonia-m8": { title: "Patagonia M8", depth: "150 m", speed: "3.0 kn" }
};

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "YouTube", href: "https://www.youtube.com" }
];
