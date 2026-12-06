"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  Search,
  Map as MapIcon,
  BookOpen,
  BookOpenCheck,
  Users,
  Archive,
  Gauge,
  ExternalLink,
  ShieldQuestion,
  MapPin,
  Home,
  X,
  Flag,
  Link2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Eye,
  EyeOff,
  Boxes,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { useLang } from "./language-context";
import { AtlasCanvas, type AtlasLayers } from "./atlas-canvas";
import {
  searchAtlas,
  getEvidenceChain,
  type AtlasSearchHit,
} from "@/lib/atlas";
import { ATLAS_HOUSES } from "@/data/atlas/houses";
import { ATLAS_OWNERS, SHEET_GEOREFS } from "@/data/atlas/model";
import { ATLAS_SOURCES, NEGATIVE_RESULTS, HERITAGE_UNITS } from "@/data/atlas/sources";
import { PARISH, PARISH_BOOKS, HOUSE_VITALS, type HouseVital } from "@/data/atlas/parish";
import { FULL_BOOKS, FULL_DEATH_DEMO, FULL_DECADES, FULL_HIGHLIGHTS, FULL_HOUSES, FULL_MARRIAGE_STATS, FULL_MONTHLY, FULL_NAMES, FULL_SURNAMES_DEATH, FULL_SURNAMES_FATHER, FULL_TOTALS, FULL_UNCERTAINTY, FULL_YEARS } from "@/data/atlas/parish-full-1797";
import { FULL_RECORDS } from "@/data/atlas/parish-full-records";
import {
  BAPTISM_LINE_YEARS,
  BAPTISM_LINE_TOTALS,
  CROSS_YEAR_THREADS,
  PEZDIRC_PER_YEAR,
  PEZDIRC_TOTAL,
  X_OPEN_REMAINDERS,
  MARRIAGE_EARLY_LINE_YEARS,
  MARRIAGE_EARLY_TOTALS,
  MARRIAGE_EARLY_THREADS,
  MARRIAGE_EARLY_X_OPEN,
  PEZDIRC_MARRIAGE_PER_YEAR,
  PEZDIRC_MARRIAGE_TOTAL,
} from "@/data/atlas/parish-synthesis";
import {
  FORENSIC_VERDICTS,
  H65_STATS,
  H69_ERAS,
  H69_TOTAL,
  MATHIAS_H65_SPAN,
  MATHIAS_H65_TOTAL,
  MILIC_FAMILY_TOTAL,
  MILIC_H69_OVERLAP,
  MILIC_PER_BOOK,
  PRIEST_CROSS,
} from "@/data/atlas/parish-forensics";
import {
  MARRIAGE_1885_BLOCKS,
  MARRIAGE_1885_GRIBLJE,
  MARRIAGE_1885_HOUSES,
  MARRIAGE_1885_TOTAL,
  MARRIAGE_1885_ZAP_SKIPPED,
  MARRIAGE_1885_XOPEN,
  PEZDIRC_1885,
  LEDERER_1885,
  BRINEC_1885,
  MARRIAGE_1885_MEJA,
  P84_CORRECTION,
  MARRIAGE_1885_OUT_OF_ORDER,
  PRIEST_1885,
  OLDEST_PAIR_1885,
  YOUNGEST_BRIDE_1885,
  MARRIAGE_1884_BLOCKS,
  MARRIAGE_1884_GRIBLJE,
  MARRIAGE_1884_HOUSES,
  MARRIAGE_1884_TOTAL,
  MARRIAGE_1884_XOPEN,
  MARRIAGE_1884_MEJA,
  MARRIAGE_1884_NUMBERING,
  PEZDIRC_1884_NIT,
  MILEK_1884_NIT,
  PRIEST_1884,
  OLDEST_PAIR_1884,
  MARRIAGE_1884_VILLAGE_DUELS,
  MARRIAGE_1883_BLOCKS,
  MARRIAGE_1883_GRIBLJE,
  MARRIAGE_1883_HOUSES,
  MARRIAGE_1883_TOTAL,
  MARRIAGE_1883_XOPEN,
  MARRIAGE_1883_MEJA,
  MARRIAGE_1883_NUMBERING,
  PEZDIRC_1883_NIT,
  MILEK_1883_KANDIDAT,
  PRIEST_1883,
  HROVALJ_1883_SIBLINGS,
  MARRIAGE_1883_VILLAGE_DUELS,
  MARRIAGE_1882_BLOCKS,
  MARRIAGE_1882_GRIBLJE,
  MARRIAGE_1882_HOUSES,
  MARRIAGE_1882_TOTAL,
  MARRIAGE_1882_XOPEN,
  MARRIAGE_1882_MEJA,
  MARRIAGE_1882_NUMBERING,
  PEZDIRC_1882_NIT,
  H1_1882_REKORD,
  PRIEST_1882,
  BRINC_1882_NIT,
  MARRIAGE_1882_VILLAGE_DUELS,
  MARRIAGE_1881_BLOCKS,
  MARRIAGE_1881_GRIBLJE,
  MARRIAGE_1881_HOUSES,
  MARRIAGE_1881_TOTAL,
  MARRIAGE_1881_ZAP_SKIPPED,
  MARRIAGE_1881_XOPEN,
  MARRIAGE_1881_MEJA,
  MARRIAGE_1881_NUMBERING,
  PEZDIRC_1881_NIT,
  H52_1881_DVIG,
  TAPIC_SILAR_1881_KRIŽ,
  PRIEST_1881,
  FOLIACIJA_1881,
  BRINC_1881_NIT,
  MARRIAGE_1881_VILLAGE_DUELS,
  MARRIAGE_1879_BLOCKS,
  MARRIAGE_1879_GRIBLJE,
  MARRIAGE_1879_TOTAL,
  MARRIAGE_1879_MEJA,
  MARRIAGE_1879_NUMBERING,
  FOLIACIJA_1879_REŠITEV,
  H50_1879_PT_LUKNJA,
  H16_1879_DVOJNA,
  KRIZAN_1879_NIT,
  PEZDIRC_1879_CONTINUUM,
  DOVGAN_1879_PODALJŠITEV,
  MILEK_1879_KRIZ,
  MARRIAGE_1880_BLOCKS,
  MARRIAGE_1880_GRIBLJE,
  MARRIAGE_1880_HOUSES,
  MARRIAGE_1880_TOTAL,
  MARRIAGE_1880_MEJA,
  MARRIAGE_1880_NUMBERING,
  H53_1880_DVIG,
  KRIZAN_1880_NIT,
  BRINC_1880_NIT,
  GRIBLJAN_1880_IZVOR,
  FOLIACIJA_1880_XOPEN,
  PRIEST_1880,
  MARRIAGE_1880_DUELS,
  MARRIAGE_1879_KOREKCIJA,
  MARGINA_1879_STEVILCENJE,
  FINIS_1878_S25,
  MARRIAGE_1879_KONTEKST,
  MARRIAGE_1878_BLOCKS,
  MARRIAGE_1878_GRIBLJE,
  MARRIAGE_1878_TOTAL,
  MARRIAGE_1878_MEJA,
  MARRIAGE_1878_NUMBERING,
  FOLIACIJA_1878,
  GLAVA_1878_NI,
  HRIZAN_1878_TROJNA,
  MILEK_1878_H65,
  PEZDIRC_1878_KONTEKST,
  DOVGAN_1878_PODALJŠITEV,
  MARRIAGE_1878_KONTEKST,
  MARRIAGE_1877_BLOCKS,
  MARRIAGE_1877_GRIBLJE,
  MARRIAGE_1877_TOTAL,
  MARRIAGE_1877_MEJA,
  MARRIAGE_1877_NUMBERING,
  FOLIACIJA_1877,
  GLAVA_1877_INLINE,
  MOH_1877_TROJCEK,
  H51_1877_PT_LUKNJA,
  FIRSTYEAR_1877_DVIG,
  BRINC_1877_OPOMBA,
  PEZDIRC_1877_KONTEKST,
  DOVGAN_1877_PODALJŠITEV,
  MARRIAGE_1877_DUELS,
  MARRIAGE_1877_KONTEKST,
  MARRIAGE_1876_BLOCKS,
  MARRIAGE_1876_GRIBLJE,
  MARRIAGE_1876_TOTAL,
  MARRIAGE_1876_MEJA,
  MARRIAGE_1876_NUMBERING,
  FOLIACIJA_1876,
  MEJNA_10_VARIANTA_1876,
  FIRSTYEAR_1876_REKORD,
  PEZDIRC_1876_REKORD,
  H35_1876_PARALELA,
  DOVGAN_1876_ZACETEK,
  MARRIAGE_1876_DUELS,
  MARRIAGE_1876_KONTEKST,
  MARRIAGE_1873_BLOCKS,
  MARRIAGE_1873_GRIBLJE,
  MARRIAGE_1873_TOTAL,
  MARRIAGE_1873_MEJA,
  KNIŽNO_ODPIRANJE_1873,
  FIRSTYEAR_1873_DVIGI,
  DOVGAN_1873_ZAČETEK,
  PEZDIRC_1873_ODPIRANJE,
  MARRIAGE_1873_NITI,
  DATUMI_1873,
  MARRIAGE_1873_METODA,
  MARRIAGE_1874_BLOCKS,
  MARRIAGE_1874_GRIBLJE,
  MARRIAGE_1874_TOTAL,
  MARRIAGE_1874_MEJA,
  MARRIAGE_1874_NUMBERING,
  FOLIACIJA_1874,
  MNOZICNI_DANI_1874,
  FIRSTYEAR_1874_REKORDI,
  H43_1874_PARALELA,
  HRIZAN_MILEK_1874,
  DOVGAN_1874_PODALJŠITEV,
  STAROSTI_1874,
  MARRIAGE_1874_METODA,
  MARRIAGE_1874_DUELS,
  MARRIAGE_1874_KONTEKST,
  MARRIAGE_1875_BLOCKS,
  MARRIAGE_1875_GRIBLJE,
  MARRIAGE_1875_TOTAL,
  MARRIAGE_1875_MEJA,
  MARRIAGE_1875_NUMBERING,
  FOLIACIJA_1875,
  MNOZICNI_DAN_1875,
  DOVGAN_1875_PODALJŠITEV,
  H42_1874_PARALELA,
  PEZDIRC_1875_KONTEKST,
  MLADOLETNICA_1875,
  MARRIAGE_1875_DUELS,
  MARRIAGE_1875_KONTEKST,
  PREDHODNIK_1873_BLOCKS,
  PREDHODNIK_1873_HOUSES,
  PREDHODNIK_1873_TOTAL,
  PREDHODNIK_1873_BLOCKI,
  PREDHODNIK_1873_SEAM,
  PREDHODNIK_1873_RESTART,
  PREDHODNIK_1873_NITI,
  PREDHODNIK_1873_KORPUS,
  PREDHODNIK_1828_ODPIRANJE,
  PREDHODNIK_1828_NESTEVILCENE,
  PREDHODNIK_1828_NITI,
  PREDHODNIK_1828_KORPUS,
  PREDHODNIK_1828_TOTAL,
  PREDHODNIK_1829_BLOCKS,
  PREDHODNIK_1829_HOUSES,
  PREDHODNIK_1829_TOTAL,
  PREDHODNIK_1829_BLOCKI,
  PREDHODNIK_1829_STRUNA,
  PREDHODNIK_1829_KRAJI,
  PREDHODNIK_1829_NITI,
  PREDHODNIK_1829_RESTART1830,
  PREDHODNIK_1829_KORPUS,
  PREDHODNIK_1830_TOTAL,
  PREDHODNIK_1830_BLOCKI,
  PREDHODNIK_1830_HOUSES,
  PREDHODNIK_1830_STRUNA,
  PREDHODNIK_1830_VPISI,
  PREDHODNIK_1830_KORPUS,
  PREDHODNIK_1831_TOTAL,
  PREDHODNIK_1831_BLOCKI,
  PREDHODNIK_1831_HOUSES,
  PREDHODNIK_1831_STRUNA,
  PREDHODNIK_1831_NITI,
  PREDHODNIK_1831_KRAJI,
  PREDHODNIK_257_KORPUS,
  PREDHODNIK_1831K_TOTAL,
  PREDHODNIK_1831K_STRUNA,
  PREDHODNIK_1832_TOTAL,
  PREDHODNIK_1832_STRUNA,
  PREDHODNIK_1833_TOTAL,
  PREDHODNIK_1833_RESTART,
  PREDHODNIK_258_NITI,
  PREDHODNIK_258_KRAJI,
  PREDHODNIK_258_KORPUS,
PREDHODNIK_1833N_STRUNA,
  PREDHODNIK_259_NITI,
  PREDHODNIK_259_KRAJI,
  PREDHODNIK_1833N_BLOCKS,
  PREDHODNIK_183536_BLOCKS,
  PREDHODNIK_1836_37_BLOCKS,
  PREDHODNIK_1838_BLOCKS,
  PREDHODNIK_1837_BLOCKS,
  PREDHODNIK_264_BLOKI,
  PREDHODNIK_264_STRUKTURA,
  PREDHODNIK_261_NITI,
  PREDHODNIK_261_KRAJI,
  PREDHODNIK_260_NITI,
  PREDHODNIK_260_KRAJI,
  PREDHODNIK_1828_STEVILCENIH,
  PREDHODNIK_1828_NESTEVILCENIH,
  PREDHODNIK_1828_BLOCKI,
  PREDHODNIK_1828_HOUSES,
} from "@/data/atlas/parish-marriage-early";
import {
  HOUSE_STORIES,
  HOUSE_STORY_BOOKS,
  HOUSE_STORY_SIX,
  HOUSE_STORY_TIERS,
  HOUSE_STORY_TOTALS,
  HOUSE_STORY_NOTABLES,
} from "@/data/atlas/parish-house-stories";
import { LANDUSE_ZONES, LANDUSE_ENTITIES, HAMLETS } from "@/data/atlas/landuse";
import { getCoverage, getArchiveInventory, parishStats, getHouseStory } from "@/lib/atlas";
import type { GeoFix } from "@/lib/geo";

const Canvas = dynamic(() => import("./atlas-canvas").then((m) => m.AtlasCanvas), {
  ssr: false,
  loading: () => (
    <div className="h-[380px] w-full animate-pulse rounded-xl border bg-secondary/50 sm:h-[460px] lg:h-[520px]" />
  ),
});

type Tab = "map" | "3d" | "houses" | "owners" | "parish" | "landuse" | "sources" | "coverage";

const STATUS_STYLE: Record<string, string> = {
  VERIFIED: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-100",
  DOCUMENTED: "bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-100",
  REVIEW: "bg-orange-100 text-orange-900 dark:bg-orange-900/60 dark:text-orange-100",
  RECONSTRUCTED: "bg-rose-100 text-rose-900 dark:bg-rose-900/60 dark:text-rose-100",
  APPROXIMATE: "bg-yellow-100 text-yellow-900 dark:bg-yellow-900/60 dark:text-yellow-100",
  TO_COLLECT: "bg-stone-100 text-stone-900 dark:bg-stone-800 dark:text-stone-100",
  NOT_FOUND: "bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300",
  NOT_PUBLIC: "bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300",
};

const HOUSES = ATLAS_HOUSES.filter((h) => h.no !== "—");
const PARCELS = ATLAS_HOUSES.filter((h) => h.no === "—");
/* P1066: omembe hišnih številk v polnih prepisih matrik 1797–1885 */
const FULL_HOUSE_MAP = new Map(FULL_HOUSES.map((h) => [h.houseNo, h]));
const COVERAGE = getCoverage();
/* issue #4: inventar 12 enot N83 — izračunan, ne ročno napisan */
const INVENTORY = getArchiveInventory();

const VillageViewer = dynamic(
  () => import("./village-viewer").then((m) => m.VillageViewer),
  {
    ssr: false,
    loading: () => (
      <div className="h-[420px] w-full animate-pulse rounded-xl border bg-secondary/50 sm:h-[520px]" />
    ),
  },
);

export function MuseumAtlas({
  userFix,
  onOpenMuseum,
}: {
  userFix: GeoFix | null;
  onOpenMuseum: (slug: string) => void;
}) {
  const { lang, t } = useLang();
  const [tab, setTab] = useState<Tab>("map");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<AtlasSearchHit[]>([]);
  const hits = query.trim().length < 2 ? [] : results;
  const [selected, setSelected] = useState<AtlasSearchHit | null>(null);
  const [layers, setLayers] = useState<AtlasLayers>({
    osm: true,
    a01: true,
    a02: true,
    a03: false,
    a04: false,
    a05: false,
    buildings: true,
    landuse: false,
    heritage: false,
    museum: false,
    vintage: false,
  });
  const [opacity, setOpacity] = useState(0.55);
  const [page, setPage] = useState(0);
  const [houseFilter, setHouseFilter] = useState("");
  const [focus, setFocus] = useState<{ lat: number; lng: number; zoom?: number } | null>(null);

  const PAGE = 24;

  /* iskanje (debounce) — prazni zadetki izpeljani, ne v efektu */
  useEffect(() => {
    if (query.trim().length < 2) return;
    const id = setTimeout(() => setResults(searchAtlas(query)), 180);
    return () => clearTimeout(id);
  }, [query]);

  /* globa povezava ?atlas=<id> — po hydraciji (asinhrono, izven telesa efekta) */
  useEffect(() => {
    const read = () => {
      const id = new URLSearchParams(window.location.search).get("atlas");
      if (!id) return;
      const all = searchAtlas(id.replace(/[-– ]/g, " "));
      const house = id.startsWith("hiša-") ? ATLAS_HOUSES.find((h) => h.id === id) : undefined;
      const hit =
        all.find((h) => h.id === id) ??
        (house
          ? {
              type: "house" as const,
              id,
              titleSi: `Hiša št. ${house.no} — ${house.owner}`,
              titleEn: `House no. ${house.no} — ${house.owner}`,
              detail: house.parcelRefs ? `PT str. ${house.sourcePage} · ${house.parcelRefs}` : `PT str. ${house.sourcePage}`,
              status: house.status,
            }
          : id.startsWith("hiša-")
            ? {
                type: "house" as const,
                id,
                titleSi: `Hiša št. ${id.replace("hiša-", "")}`,
                titleEn: `House no. ${id.replace("hiša-", "")}`,
                status: "REVIEW",
              }
            : all[0]);
      if (hit) {
        setSelected(hit);
        setTab((prev) => (prev === "map" ? prev : "map"));
      }
    };
    const t = setTimeout(read, 350);
    return () => clearTimeout(t);
  }, []);

  const clearSearch = useCallback(() => {
    setQuery("");
    setResults([]);
  }, []);

  const select = useCallback(
    (id: string, kind: string) => {
      const found = searchAtlas(id.replace(/[-–]/g, " "))[0] ?? null;
      /* raba tal (issue #7): klik na cono → hišni pogled cone */
      if (kind === "landuse") {
        const zone = LANDUSE_ZONES.find((z) => z.id === id);
        if (zone) {
          setSelected({
            type: "house",
            id: zone.id,
            titleSi: zone.labelSi,
            titleEn: zone.labelEn,
            detail: lang === "si" ? zone.noteSi : zone.noteEn,
            status: zone.status,
          });
          const [[n, w], [s, e]] = zone.bounds;
          setFocus({ lat: (n + s) / 2, lng: (w + e) / 2, zoom: 15 });
          return;
        }
      }
      const obj =
        found ??
        (kind === "building"
          ? {
              type: "house" as const,
              id,
              titleSi: "Objekt ~1825 (vektorizacija)",
              titleEn: "Building ~1825 (vectorised)",
              status: "RECONSTRUCTED",
            }
          : null);
      if (obj) {
        setSelected(obj);
        const b = SHEET_GEOREFS[1].bounds;
        setFocus({ lat: (b[0][0] + b[1][0]) / 2, lng: (b[0][1] + b[1][1]) / 2, zoom: 15 });
      }
    },
    [lang],
  );

  const evidence = useMemo(
    () => (selected && selected.type === "house" ? getEvidenceChain(selected.id) : null),
    [selected],
  );

  const filteredHouses = useMemo(() => {
    const q = houseFilter.trim().toLowerCase();
    if (!q) return HOUSES;
    return HOUSES.filter(
      (h) =>
        h.no.toLowerCase().includes(q) ||
        h.owner.toLowerCase().includes(q) ||
        (h.ownerModernGuess ?? "").toLowerCase().includes(q),
    );
  }, [houseFilter]);

  const paged = filteredHouses.slice(page * PAGE, (page + 1) * PAGE);
  const pages = Math.max(1, Math.ceil(filteredHouses.length / PAGE));

  const church = HERITAGE_UNITS.find((h) => h.esd === 2122);

  const openSourceTab = () => setTab("sources");

  return (
    <section
      id="atlas"
      className="scroll-mt-20 border-t border-border/60 bg-gradient-to-b from-secondary/30 to-transparent"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {/* glava */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Archive className="h-7 w-7 text-primary" aria-hidden />
              <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
                {t("ATLAS 1825", "ATLAS 1825")}
              </h2>
              <Badge variant="outline" className="border-primary/40 text-primary">
                k.o. št. 83
              </Badge>
            </div>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              {t(
                "Zgodovinska katastrska slika vasi Griblje (Grüble) iz franciscejskega katastra: 5/5 listov z georeferenco — A01/A02 z VALIDIRANO afino (GEOTRUTH na cerkvi EŠD 2122, ±40–100 m) + A03/A04/A05 s P46 neatline afinami (P50: meje = uradne meje celic eZKN 1:2880, ±40–50 m; prej GRID_APPROX ±200–400 m), register hiš 1–98 z lastniki, arhivski viri z dokazno verigo in primerjava 1825 ↔ danes.",
                "The historical cadastral picture of the village of Griblje (Grüble) from the Franciscan cadastre: 5/5 sheets georeferenced — A01/A02 with a VALIDATED affine (GEOTRUTH on the EŠD 2122 church, ±40–100 m) + A03/A04/A05 with the P46 neatline affines (P50: bounds = the official boundaries of the eZKN 1:2880 cells, ±40–50 m; previously GRID_APPROX ±200–400 m), a register of houses 1–98 with owners, archival sources with an evidence chain, and an 1825 ↔ today comparison.",
              )}
            </p>
          </div>
          <div className="text-sm text-muted-foreground">
            <div className="font-medium">{t("Vir", "Source")}</div>
            <div>Arhiv RS · SI AS 176/N/N83</div>
            <div>{t("Franciscejski kataster, 1824–1830", "Franciscan cadastre, 1824–1830")}</div>
          </div>
        </div>

        {/* pokritost */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" role="status">
          {[
            { v: COVERAGE.housesTotal, si: "hiš 1825", en: "houses of 1825" },
            { v: COVERAGE.ownersTotal, si: "lastnikov", en: "owners" },
            { v: COVERAGE.archivalUnits, si: "arhivskih enot", en: "archival units" },
            { v: COVERAGE.archivalPages, si: "strani fonda", en: "pages in fond" },
            { v: `${COVERAGE.sheetsGeoreferenced}+${COVERAGE.sheetsGridApprox}`, si: "listi georef. / približno", en: "sheets georef. / approx." },
            { v: COVERAGE.buildingsVectorized, si: "objektov vektoriziranih", en: "objects vectorised" },
          ].map((s, i) => (
            <div key={i} className="rounded-lg border bg-card/60 p-3 text-center">
              <div className="font-serif text-2xl font-bold text-primary">{s.v}</div>
              <div className="text-xs text-muted-foreground">{t(s.si, s.en)}</div>
            </div>
          ))}
        </div>

        {/* iskanje */}
        <div className="relative mb-6">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(
                "Išči po hišni št., lastniku, parceli, viru, EŠD, muzejski št. …",
                "Search by house no., owner, parcel, source, EŠD, museum no. …",
              )}
              className="pl-9 pr-10"
              aria-label={t("Iskanje po Atlasu", "Atlas search")}
            />
            {query && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={t("Počisti iskanje", "Clear search")}
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          {hits.length > 0 && (
            <div className="absolute z-30 mt-1 max-h-80 w-full overflow-y-auto rounded-lg border bg-popover shadow-lg">
              {hits.map((h) => (
                <button
                  key={`${h.type}-${h.id}`}
                  onClick={() => {
                    setSelected(h);
                    setQuery(h.id);
                    if (h.type === "location" || h.type === "house" || h.type === "heritage") setTab("map");
                  }}
                  className="flex w-full items-start gap-2 border-b px-3 py-2 text-left text-sm last:border-0 hover:bg-accent"
                >
                  <span className="mt-0.5 shrink-0 text-muted-foreground">
                    {h.type === "house" ? <Home className="h-4 w-4" /> : h.type === "owner" ? <Users className="h-4 w-4" /> : h.type === "source" ? <Archive className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{lang === "si" ? h.titleSi : h.titleEn}</span>
                    {h.detail && <span className="block truncate text-xs text-muted-foreground">{h.detail}</span>}
                  </span>
                  {h.status && (
                    <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${STATUS_STYLE[h.status] ?? ""}`}>
                      {h.status}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* zavihki */}
        <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label={t("Razdelki Atlasa", "Atlas sections")}>
          {(
            [
              ["map", <MapIcon key="i" className="h-4 w-4" />, "Zemljevid", "Map"],
              ["3d", <Boxes key="i3d" className="h-4 w-4" />, "3D vas", "3D village"],
              ["houses", <Home key="i" className="h-4 w-4" />, "Register hiš", "House register"],
              ["owners", <Users key="i" className="h-4 w-4" />, "Lastniki", "Owners"],
              ["parish", <BookOpen key="i" className="h-4 w-4" />, "Matrike 1669–1947", "Parish registers"],
              ["landuse", <Layers key="i" className="h-4 w-4" />, "Raba tal", "Land use"],
              ["sources", <Archive key="i" className="h-4 w-4" />, "Viri in dokazi", "Sources & evidence"],
              ["coverage", <Gauge key="i" className="h-4 w-4" />, "Pokritost", "Coverage"],
            ] as [Tab, React.ReactNode, string, string][]
          ).map(([id, icon, si, en]) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                tab === id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-primary/40 hover:bg-accent"
              }`}
            >
              {icon}
              {t(si, en)}
            </button>
          ))}
        </div>

        {/* ZEMLJEVID */}
        {tab === "map" && (
          <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
            <div className="min-w-0">
              <Canvas
                layers={layers}
                opacity={opacity}
                userFix={userFix}
                onSelect={select}
                focus={focus}
              />
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-lg border bg-card/60 px-4 py-3">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-primary" aria-hidden />
                  <span className="text-sm font-medium">{t("Sloji", "Layers")}</span>
                </div>
                {(
                  [
                    ["a01", t("List A01", "Sheet A01")],
                    ["a02", t("List A02", "Sheet A02")],
                    ["a03", t("List A03 (±50 m)", "Sheet A03 (±50 m)")],
                    ["a04", t("List A04 (±40 m)", "Sheet A04 (±40 m)")],
                    ["a05", t("List A05 (±40 m)", "Sheet A05 (±40 m)")],
                    ["buildings", t("Objekti ~1825", "Buildings ~1825")],
                    ["landuse", t("Raba tal ~1825", "Land use ~1825")],
                    ["heritage", t("EŠD register", "EŠD register")],
                    ["vintage", t("Sepia (danes)", "Sepia (today)")],
                  ] as [keyof AtlasLayers, string][]
                ).map(([key, label]) => (
                  <div key={key} className="flex items-center gap-2">
                    <Switch
                      id={`atlas-layer-${key}`}
                      checked={layers[key]}
                      onCheckedChange={(v) => setLayers((p) => ({ ...p, [key]: v }))}
                    />
                    <Label htmlFor={`atlas-layer-${key}`} className="text-xs">
                      {label}
                    </Label>
                  </div>
                ))}
                <div className="flex min-w-40 flex-1 items-center gap-3">
                  <span className="text-xs text-muted-foreground">{t("Prosojnost", "Opacity")}</span>
                  <Slider
                    value={[Math.round(opacity * 100)]}
                    min={0}
                    max={100}
                    step={5}
                    onValueChange={([v]) => setOpacity(v / 100)}
                    className="flex-1"
                    aria-label={t("Prosojnost katastrskih listov", "Opacity of cadastral sheets")}
                  />
                  <span className="w-9 text-right text-xs tabular-nums text-muted-foreground">
                    {Math.round(opacity * 100)}%
                  </span>
                </div>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {t(
                  "Listi A01 in A02: Arhiv Republike Slovenije, SI AS 176/N/N83, javno dostopno prek VAČ. Georeferenca: cerkev sv. Vida (±50–80 m), vas (±75–120 m) — status REVIEW. Objekti ~1825 so vektorizacija lista A02 (RECONSTRUCTED), ne izvirne meje parcel. Listi A03–A05 (P51, privzeto izklopljeni): slikovna prekrivka po P50 neatline georeferenci (±40–50 m); Leaflet ne podpira rotiranih prekrivk — odmik vogalov osne postavitve ≤ 19,3/20,0/20,0 m (dva vogala točna), del negotovosti lista; ob prekrivki črtkani neatline okvir s statusom.",
                  "Sheets A01 and A02: Archives of the Republic of Slovenia, SI AS 176/N/N83, publicly accessible via VAČ. Georeference: St. Vitus church (±50–80 m), village (±75–120 m) — REVIEW status. Buildings ~1825 are a vectorisation of sheet A02 (RECONSTRUCTED), not original parcel boundaries. Sheets A03–A05 (P51, default off): image overlay per the P50 neatline georeference (±40–50 m); Leaflet does not support rotated overlays — the corner deviation of the axis-aligned placement is ≤ 19.3/20.0/20.0 m (two corners exact), part of the sheet's uncertainty; a dashed neatline frame with the status accompanies each overlay.",
                )}
              </p>
            </div>

            {/* desni stolpec: izbrani objekt / dokazi */}
            <div className="min-w-0">
              {selected ? (
                <div className="rounded-xl border bg-card/70 p-4">
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs uppercase tracking-wide text-muted-foreground">
                        {t("Izbrani objekt", "Selected object")}
                      </div>
                      <h3 className="font-serif text-lg font-semibold leading-snug">
                        {lang === "si" ? selected.titleSi : selected.titleEn}
                      </h3>
                    </div>
                    <button
                      onClick={() => setSelected(null)}
                      className="shrink-0 rounded-md p-1 text-muted-foreground hover:bg-accent"
                      aria-label={t("Zapri podrobnost", "Close details")}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  {selected.status && (
                    <span className={`mb-3 inline-block rounded px-2 py-0.5 text-xs font-semibold ${STATUS_STYLE[selected.status] ?? ""}`}>
                      {selected.status}
                    </span>
                  )}

                  {evidence ? (
                    <div className="space-y-4">
                      <div className="text-sm">
                        <div className="mb-1 flex items-center gap-1.5 font-medium">
                          <BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden />
                          {t("Trditev", "Claim")}
                        </div>
                        <p className="text-muted-foreground">{lang === "si" ? evidence.claim.textSi : evidence.claim.textEn}</p>
                      </div>
                      <div>
                        <div className="mb-2 flex items-center gap-1.5 text-sm font-medium">
                          <ShieldQuestion className="h-3.5 w-3.5 text-primary" aria-hidden />
                          {t("Dokazni viri", "Evidence sources")}
                        </div>
                        <ul className="space-y-2">
                          {evidence.evidence.map((ev, i) => (
                            <li key={i} className="rounded-lg border bg-background/60 p-2.5 text-xs">
                              <div className="font-medium">
                                {ev.source.code} — {lang === "si" ? ev.source.titleSi : ev.source.titleEn}
                              </div>
                              <div className="mt-0.5 text-muted-foreground">
                                {ev.locatorSi} · {ev.kind}
                              </div>
                              {ev.source.vacUrl && (
                                <a
                                  href={ev.source.vacUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="mt-1 inline-flex items-center gap-1 text-primary hover:underline"
                                >
                                  {t("Odpri v arhivu VAČ", "Open in the VAČ archive")}
                                  <ExternalLink className="h-3 w-3" aria-hidden />
                                </a>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-lg border bg-secondary/40 p-3 text-xs">
                        <div className="mb-1 font-medium">{t("Povezave", "Relations")}</div>
                        <dl className="space-y-1 text-muted-foreground">
                          <div className="flex gap-2">
                            <dt className="w-20 shrink-0">{t("Lastnik", "Owner")}</dt>
                            <dd>{evidence.relations.owner?.name ?? "—"}</dd>
                          </div>
                          <div className="flex gap-2">
                            <dt className="w-20 shrink-0">{t("Parcele", "Parcels")}</dt>
                            <dd>{evidence.relations.parcels ?? "—"}</dd>
                          </div>
                          <div className="flex gap-2">
                            <dt className="w-20 shrink-0">{t("Geometrija", "Geometry")}</dt>
                            <dd>
                              {evidence.relations.geometry.status} — {evidence.relations.geometry.noteSi}
                            </dd>
                          </div>
                        </dl>
                      </div>
                      {evidence.relations.museum && (
                        <Button
                          onClick={() => {
                            const slug = evidence.relations.museum === "MVG-002"
                              ? "sveti-vid"
                              : evidence.relations.museum === "MVG-010"
                                ? "niko-zupanic"
                                : "griblje-vas";
                            onOpenMuseum(slug);
                          }}
                          variant="outline"
                          className="w-full"
                        >
                          <ExternalLink className="mr-2 h-4 w-4" aria-hidden />
                          {t(`Odpri muzejski zapis ${evidence.relations.museum}`, `Open museum record ${evidence.relations.museum}`)}
                        </Button>
                      )}
                    </div>
                  ) : selected.type === "source" ? (
                    <SourceCard source={ATLAS_SOURCES.find((s) => s.id === selected.id)!} compact />
                  ) : (
                    <div className="text-sm text-muted-foreground">
                      {t(
                        "Objekt iz vektorizacije lista — lokacija je rekonstrukt (RECONSTRUCTED). Dokumentirana pozicija: lista A02, točna izvorna pozicija na arhivskem listu.",
                        "A vectorised object — the location is a reconstruction (RECONSTRUCTED). Documented position: sheet A02, exact original position on the archival sheet.",
                      )}
                      <Button onClick={openSourceTab} variant="outline" className="mt-3 w-full">
                        <Archive className="mr-2 h-4 w-4" aria-hidden />
                        {t("Poglej vire", "View sources")}
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl border bg-card/70 p-4 text-sm text-muted-foreground">
                  <div className="mb-2 font-medium text-foreground">
                    {t("Dokazni vmesnik", "Evidence explorer")}
                  </div>
                  {t(
                    "Klikni objekt na zemljevidu ali rezultat iskanja in pokazala se bo celotna dokazna veriga: vir → trditev → dokaz → povezave.",
                    "Click an object on the map or a search result and the full evidence chain will be shown: source → claim → evidence → relations.",
                  )}
                  <ul className="mt-3 space-y-1.5 text-xs">
                    <li className="flex items-center gap-2">
                      <span className="inline-block h-2.5 w-2.5 rounded-full border border-[#9a5b2e] bg-[#c47a3d]/60" />
                      {t("objekt ~1825 (vektorizacija)", "building ~1825 (vectorised)")}
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#9a5b2e]" />
                      {t("cerkev sv. Vida (VERIFIED, EŠD 2122)", "St. Vitus church (VERIFIED, EŠD 2122)")}
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="inline-block h-2.5 w-2.5 rounded-full border border-dashed border-[#9a5b2e]" />
                      {t("območje vasi (APPROXIMATE)", "village area (APPROXIMATE)")}
                    </li>
                    {church && (
                      <li className="flex items-center gap-2">
                        <Flag className="h-3 w-3 text-primary" aria-hidden />
                        {t("EŠD register dediščine (sodoben)", "EŠD heritage register (modern)")}
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* REGISTER HIŠ */}
        {tab === "3d" && (
          <div>
            <h3 className="font-display text-lg font-semibold">
              {t("3D rekonstrukcija vasi — iz katastra v prostor", "3D village reconstruction — from cadastre into space")}
            </h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {t(
                "156 stavb k.o. Grüble, vektorsko prepisanih z lista A02 Franciscejskega katastra, je izrisanih kot prostorske hiše z dvokapnico — na rabi tal ~1825 in ob Kolpi. P12: prizor je oživel z drevesi (gozdne cone + razpršena) in dimom iz dimnikov (interpretacija, jasno označena). Zavrtite, približajte, preklopite letnico — ali stopite vanjo z AR kamero na vašem stojišču (gumb spodaj desno).",
                "156 buildings of c.m. Grüble, vectorised from sheet A02 of the Franciscean cadastre, are drawn as spatial houses with gable roofs — on the ~1825 land use and by the Kolpa. P12: the scene now lives — trees (forest zones + scattered) and chimney smoke (interpretation, clearly labelled). Rotate, zoom, switch the year — or step inside with the AR camera at your standing point (button below right).",
              )}
            </p>
            <div className="mt-4">
              <VillageViewer />
            </div>
          </div>
        )}

        {tab === "houses" && (
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <div className="relative w-full max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                <Input
                  value={houseFilter}
                  onChange={(e) => {
                    setHouseFilter(e.target.value);
                    setPage(0);
                  }}
                  placeholder={t("Filtriraj hiše (številka/lastnik)", "Filter houses (number/owner)")}
                  className="pl-9"
                />
              </div>
              <span className="text-sm text-muted-foreground">
                {filteredHouses.length} {t("hiš", "houses")} · {PARCELS.length} {t("parcelnih vrstic", "parcel rows")}
              </span>
            </div>
            <div className="overflow-hidden rounded-xl border">
              <table className="w-full text-sm">
                <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2">{t("Hiša 1825", "House 1825")}</th>
                    <th className="px-3 py-2">{t("Lastnik (prepis, REVIEW)", "Owner (transcription, REVIEW)")}</th>
                    <th className="hidden px-3 py-2 lg:table-cell">{t("Matrike 1797–1885 (K/P/M)", "Registers 1797–1885 (B/M/D)")}</th>
                    <th className="hidden px-3 py-2 sm:table-cell">{t("Parcelni sklici", "Parcel refs")}</th>
                    <th className="hidden px-3 py-2 md:table-cell">{t("Vir", "Source")}</th>
                    <th className="px-3 py-2 text-right">{t("Status", "Status")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {paged.map((h) => (
                    <tr key={h.id} className="hover:bg-accent/40">
                      <td className="px-3 py-2 font-medium">{h.no}</td>
                      <td className="px-3 py-2">
                        {h.owner}
                        {h.ownerModernGuess && (
                          <span className="ml-1 text-xs text-muted-foreground">({h.ownerModernGuess})</span>
                        )}
                        {h.paleo && (
                          <span
                            title={h.paleo}
                            className="ml-1.5 cursor-help rounded bg-primary/15 px-1 py-0.5 align-middle font-mono text-[9px] font-bold text-primary"
                          >
                            P3
                          </span>
                        )}
                      </td>
                      <td className="hidden px-3 py-2 text-xs tabular-nums text-muted-foreground lg:table-cell">
                        {(() => {
                          const f = FULL_HOUSE_MAP.get(h.no);
                          return f ? (
                            <button
                              onClick={() => {
                                try {
                                  sessionStorage.setItem("p1067-house", h.no);
                                } catch {
                                  /* shramba ni na voljo */
                                }
                                setTab("parish");
                              }}
                              className="rounded px-1 font-medium text-primary hover:bg-accent hover:underline"
                              title={t("Odpri vpise te številke v zavihku Matrike", "Open records for this number in the Parish tab")}
                            >
                              {f.baptisms}/{f.marriages}/{f.deaths} ({f.total})
                            </button>
                          ) : (
                            "—"
                          );
                        })()}
                      </td>
                      <td className="hidden px-3 py-2 text-xs text-muted-foreground sm:table-cell">{h.parcelRefs ?? "—"}</td>
                      <td className="hidden px-3 py-2 text-xs text-muted-foreground md:table-cell">N083PT str. {h.sourcePage}</td>
                      <td className="px-3 py-2 text-right">
                        <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${STATUS_STYLE[h.status]}`}>
                          {h.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {pages > 1 && (
              <div className="mt-3 flex items-center justify-center gap-3">
                <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}>
                  <ChevronLeft className="h-4 w-4" aria-hidden />
                  {t("Nazaj", "Back")}
                </Button>
                <span className="text-sm text-muted-foreground">
                  {page + 1} / {pages}
                </span>
                <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.min(pages - 1, p + 1))} disabled={page >= pages - 1}>
                  {t("Naprej", "Next")}
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </Button>
              </div>
            )}
            <p className="mt-3 text-xs text-muted-foreground">
              {t(
                "Vsi vnosi so pomožen prepis nemškega rokopisa (Kurrent) iz Protokola stavbnih parcel (N083PT, str. 3–7) in čakajo paleografski pregled. Prepis posamezne hiše na arhivskem listu (natančna geometrija) je status TO_COLLECT.",
                "All entries are a machine-assisted transcription of the German Kurrent manuscript from the building-parcel protocol (N083PT, pp. 3–7) awaiting palaeographic review. Mapping an individual house onto the archival sheet (precise geometry) has TO_COLLECT status.",
              )}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {t(
                "Stolpec »Matrike 1797–1885 (K/P/M)« šteje omembe iste hišne številke v polnih prepisih matrik (krsti/poroke/mrliči). Številčenje se med viri ne ujema povsem: register hiš 1825 ima vrzel 41–60, matrike pa segajo 1–82; zato enaka številka sama po sobi ne pomeni iste stavbe ali rodbine. Podrobnosti: zavihek Matrike.",
                "The column “Registers 1797–1885 (B/M/D)” counts mentions of the same house number in the full parish transcripts (baptisms/marriages/deaths). Numbering does not fully agree between sources: the 1825 house register has a gap at 41–60, while the registers run 1–82; the same number alone therefore does not mean the same building or family. Details: the Parish registers tab.",
              )}
            </p>
          </div>
        )}

        {/* LASTNIKI */}
        {tab === "owners" && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ATLAS_OWNERS.map((o) => (
              <div key={o.id} className="rounded-xl border bg-card/60 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-medium">{o.nameAsWritten}</div>
                  <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${STATUS_STYLE[o.status]}`}>
                    {o.status}
                  </span>
                </div>
                {o.modernGuess && <div className="text-xs text-muted-foreground">≈ {o.modernGuess}</div>}
                <div className="mt-2 text-xs">
                  <span className="text-muted-foreground">{t("Hiše:", "Houses:")}</span>{" "}
                  <span className="font-medium">{o.houseRefs.join(", ")}</span>
                </div>
                {o.puaRef && (
                  <div className="mt-1 text-xs text-muted-foreground">
                    {t("potrjeno v", "confirmed in")} PUA ({o.puaRef})
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* MATRIKE (issue #6) */}
        {tab === "parish" && <ParishTab />}

        {/* RABA TAL (issue #7) */}
        {tab === "landuse" && <LandUseTab />}

        {/* VIRI */}
        {tab === "sources" && (
          <div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ATLAS_SOURCES.map((s) => (
                <SourceCard key={s.id} source={s} />
              ))}
            </div>
            <div className="mt-6 rounded-xl border bg-card/60 p-4">
              <h3 className="mb-3 flex items-center gap-2 font-serif text-lg font-semibold">
                <Eye className="h-4 w-4 text-primary" aria-hidden />
                {t("Georeferenca listov", "Sheet georeference")}
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {SHEET_GEOREFS.map((g) => (
                  <div key={g.id} className="rounded-lg border bg-background/60 p-3 text-xs">
                    <div className="font-medium">
                      {t("List", "Sheet")} {g.sheet} · {g.pixels.width}×{g.pixels.height} px · ~{g.scaleMPerPixel} m/px
                    </div>
                    <div className="mt-1 text-muted-foreground">{lang === "si" ? g.methodSi : g.methodEn}</div>
                    <div className="mt-1 text-muted-foreground">
                      {lang === "si" ? g.accuracySi : g.accuracyEn}
                    </div>
                    <div className="mt-1 text-muted-foreground">
                      {t("Kontrolne točke", "Control points")}: {g.controlPoints.map((c) => c.fromSi).join(" · ")}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* POKRITOST */}
        {tab === "coverage" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border bg-card/60 p-5">
              <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold">
                <Gauge className="h-4 w-4 text-primary" aria-hidden />
                {t("Pokritost podatkov", "Data coverage")}
              </h3>
              <dl className="space-y-2 text-sm">
                {[
                  [t("Identificirane hiše ~1825", "Identified houses ~1825"), `${COVERAGE.housesTotal}`],
                  [t("… z lastnikom", "… with an owner"), `${COVERAGE.housesWithOwner}`],
                  [t("… z natančno geometrijo", "… with precise geometry"), `${COVERAGE.housesWithGeometry} (${t("156 stavb ima geometrijo, a brez dokazane hišne št.", "156 buildings have geometry, without proven house numbers")})`],
                  [t("Lastniki (različni)", "Distinct owners"), `${COVERAGE.ownersTotal}`],
                  [t("… navzkrižno potrjeni (PT+PUA)", "… cross-checked (PT+PUA)"), `${COVERAGE.ownersCrossChecked}`],
                  [t("Vrstic s parcelnimi sklici", "Rows with parcel references"), `${COVERAGE.parcelsReferenced}`],
                  [t("Katastrski listi: validirana georeferenca / okvirna umestitev", "Cadastral sheets: validated georeference / approximate placement"), `${COVERAGE.sheetsGeoreferenced} / ${COVERAGE.sheetsGridApprox} (od ${COVERAGE.sheetsTotal})`],
                  [t("Vektoriziranih objektov", "Vectorised objects"), `${COVERAGE.buildingsVectorized} (RECONSTRUCTED)`],
                ].map(([k, v], i) => (
                  <div key={i} className="flex items-center justify-between border-b pb-2 last:border-0">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="font-semibold tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4">
                <div className="mb-2 text-sm font-medium">{t("Legenda statusov", "Status legend")}</div>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(COVERAGE.statusesSi).map(([s, si]) => (
                    <span key={s} title={si} className={`rounded px-2 py-0.5 text-[10px] font-semibold ${STATUS_STYLE[s] ?? ""}`}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-xl border bg-card/60 p-5 lg:col-span-2">
              <h3 className="mb-1 flex items-center gap-2 font-serif text-lg font-semibold">
                <Archive className="h-4 w-4 text-primary" aria-hidden />
                {t("Inventar arhivskih enot N83 (issue #4)", "Inventory of the N83 archival units (issue #4)")}
              </h3>
              <p className="mb-4 max-w-3xl text-xs leading-relaxed text-muted-foreground">
                {t(INVENTORY.noteSi, INVENTORY.noteEn)}
              </p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-xs">
                  <thead>
                    <tr className="border-b text-muted-foreground">
                      <th className="py-2 pr-3 font-medium">{t("Enota", "Unit")}</th>
                      <th className="py-2 pr-3 font-medium">{t("Strani (vir)", "Pages (source)")}</th>
                      <th className="py-2 pr-3 font-medium">{t("Prebrane", "Read")}</th>
                      <th className="py-2 pr-3 font-medium">{t("Odprte", "Open")}</th>
                      <th className="py-2 pr-3 font-medium">{t("Strukturirane entitete", "Structured entities")}</th>
                      <th className="py-2 pr-3 font-medium">{t("Navzkrižno", "Cross-chk")}</th>
                      <th className="py-2 pr-3 font-medium">{t("Prostorsko", "Spatial")}</th>
                      <th className="py-2 font-medium">{t("Odprto — razlog", "Open — reason")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {INVENTORY.units.map((u) => (
                      <tr key={u.code} className="border-b last:border-0 align-top">
                        <td className="py-2 pr-3">
                          <span className="font-mono text-primary">{u.code}</span>
                          <div className="text-[10px] text-muted-foreground">
                            {u.kind === "graphic-sheet" ? t("grafični list", "graphic sheet") : t("spisovna enota", "written series")}
                            {u.georefStatus === "GRID_APPROX" ? " · " + t("umesčen približno", "placed approximately") : ""}
                          </div>
                        </td>
                        <td className="py-2 pr-3 tabular-nums">{u.pagesDeclared ?? "—"}</td>
                        <td className="py-2 pr-3 tabular-nums">{u.pagesRead ?? "—"}</td>
                        <td className="py-2 pr-3 tabular-nums">
                          {u.pagesOpen != null && u.pagesOpen > 0 ? (
                            <span title={u.pagesOpenRangesSi ?? ""}>{u.pagesOpen}</span>
                          ) : (
                            <span className="text-emerald-700 dark:text-emerald-400">0</span>
                          )}
                        </td>
                        <td className="py-2 pr-3">
                          <span className="tabular-nums font-semibold">{u.structuredEntities}</span>
                          <div className="text-[10px] text-muted-foreground">{lang === "si" ? u.structuredModelSi : u.structuredModelEn}</div>
                        </td>
                        <td className="py-2 pr-3 tabular-nums">{u.crossChecked}</td>
                        <td className="py-2 pr-3 tabular-nums">{u.spatiallyLinked}</td>
                        <td className="py-2 text-muted-foreground">{lang === "si" ? u.openSi : u.openEn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                {t(
                  `Skupaj: ${INVENTORY.totals.units} enot (${INVENTORY.totals.graphicSheets} grafičnih + ${INVENTORY.totals.writtenSeries} spisovnih), ${INVENTORY.totals.pagesRead}/${INVENTORY.totals.pagesDeclared} strani prebranih, ${INVENTORY.totals.pagesOpen} izrecno odprtih. PS kontrolna vsota: ${INVENTORY.psChecksum.buildingSites} stavbnih mest + ${INVENTORY.psChecksum.landParcels} parcel = ${INVENTORY.psChecksum.total}. Prostorsko povezanih entitet: ${INVENTORY.totals.spatiallyLinked} — povezava hiša↔stavba zahteva dokaz, ne ista številka.`,
                  `Totals: ${INVENTORY.totals.units} units (${INVENTORY.totals.graphicSheets} graphic + ${INVENTORY.totals.writtenSeries} written), ${INVENTORY.totals.pagesRead}/${INVENTORY.totals.pagesDeclared} pages read, ${INVENTORY.totals.pagesOpen} explicitly open. PS checksum: ${INVENTORY.psChecksum.buildingSites} building sites + ${INVENTORY.psChecksum.landParcels} parcels = ${INVENTORY.psChecksum.total}. Spatially linked entities: ${INVENTORY.totals.spatiallyLinked} — a house↔building link requires evidence, not a shared number.`,
                )}
              </p>
            </div>
            <div className="rounded-xl border bg-card/60 p-5">
              <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold">
                <EyeOff className="h-4 w-4 text-primary" aria-hidden />
                {t("Negativni rezultati (provenienca)", "Negative results (provenance)")}
              </h3>
              <ul className="space-y-3 text-sm">
                {NEGATIVE_RESULTS.map((n) => (
                  <li key={n.id} className="rounded-lg border bg-background/60 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-medium">{lang === "si" ? n.whatSi : n.whatEn}</div>
                      <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${STATUS_STYLE[n.status] ?? ""}`}>
                        {n.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{lang === "si" ? n.detailSi : n.detailEn}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function SourceCard({
  source,
  compact,
}: {
  source: (typeof ATLAS_SOURCES)[number];
  compact?: boolean;
}) {
  const { lang, t } = useLang();
  return (
    <div className={`rounded-xl border bg-card/60 ${compact ? "p-3" : "p-4"}`}>
      {source.thumb && (
         
        <img
          src={source.thumb}
          alt={lang === "si" ? source.titleSi : source.titleEn}
          className={`mb-3 w-full rounded-lg border object-cover ${compact ? "max-h-32" : "h-36"}`}
          loading="lazy"
        />
      )}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 font-medium leading-snug">
          <span className="text-xs font-mono text-primary">{source.code}</span>
          <div>{lang === "si" ? source.titleSi : source.titleEn}</div>
        </div>
        {source.georefStatus === "GEOREFERENCED" && (
          <span className="shrink-0 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-100" title={t("validirana georeferenca (kontrolne točke)", "validated georeference (control points)")}>
            georef ±
          </span>
        )}
        {source.georefStatus === "GRID_APPROX" && (
          <span className="shrink-0 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900 dark:bg-amber-900/60 dark:text-amber-100" title={t("okvirna umestitev po sekcijski mreži (±200–400 m), ni afina", "approximate placement by the section grid (±200–400 m), not an affine")}>
            približno ±
          </span>
        )}
      </div>
      <div className="mt-1 text-xs text-muted-foreground">
        {source.archive} · {source.pages ? `${source.pages} ${t("strani", "pages")}` : t("list", "sheet")}
        {source.yearFrom ? ` · ${source.yearFrom}${source.yearTo && source.yearTo !== source.yearFrom ? `–${source.yearTo}` : ""}` : ""}
      </div>
      {(source.noteSi || compact) && (
        <p className="mt-2 text-xs text-muted-foreground">
          {compact ? (lang === "si" ? source.noteSi ?? "" : source.noteEn ?? "") : (lang === "si" ? source.noteSi ?? "" : source.noteEn ?? "")}
        </p>
      )}
      <div className="mt-2 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{source.licenceSi}</span>
        {source.vacUrl && (
          <a
            href={source.vacUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-primary hover:underline"
          >
            {t("VAČ", "VAČ")}
            <ExternalLink className="h-3 w-3" aria-hidden />
          </a>
        )}
      </div>
    </div>
  );
}

/* ——— MATRIKE 1669–1947 (issue #6): brskalnik knjig + hišne zgodbe ——— */

/* P236: SINTEZA KRSTNE PREDZGODOVINE 04104 — časovnica 15 let (1871–1885 = 15/15!) */
function BaptismLineSynthesis() {
  const { t } = useLang();
  const [openYear, setOpenYear] = useState<number | null>(1871);
  const maxEntries = Math.max(...BAPTISM_LINE_YEARS.map((y) => y.entries));
  const maxPez = Math.max(...PEZDIRC_PER_YEAR.map((y) => y.count));

  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <Layers className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Krstna predzgodovina 04104: sinteza 15 let (1871–1885)",
          "The baptism prehistory 04104: a 15-year synthesis (1871–1885)",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `Knjiga »${BAPTISM_LINE_TOTALS.label}« (nalepek 1:1!) je s fazami P221–P235 dokumentirana od naslovnice do konca: ${BAPTISM_LINE_TOTALS.entries} vpisov, od tega ${BAPTISM_LINE_TOTALS.griblje} v Gribljih; meje let = ${BAPTISM_LINE_TOTALS.boundaryConfirmations}. potrditev invariante; restart-z1 v vseh 15 letih. Klikni stolpec za podrobnosti leta.`,
          `The book »${BAPTISM_LINE_TOTALS.label}« (a 1:1 sticker!) was fully documented by phases P221–P235, from the title page to the end: ${BAPTISM_LINE_TOTALS.entries} entries, ${BAPTISM_LINE_TOTALS.griblje} of them in Griblje; the year boundaries = the ${BAPTISM_LINE_TOTALS.boundaryConfirmations} invariant confirmations; a z1-restart in all 15 years. Click a column for the year's details.`,
        )}
      </p>

      {/* časovnica — 15 stolpcev */}
      <div className="mt-4 overflow-x-auto pb-1">
        <div
          className="flex min-w-[640px] items-end gap-1.5 sm:min-w-0"
          role="listbox"
          aria-label={t("Časovnica vpisov po letih", "Entries timeline by year")}
        >
          {[...BAPTISM_LINE_YEARS].reverse().map((y) => {
            const open = openYear === y.year;
            const h = Math.round((y.entries / maxEntries) * 100);
            const hg = Math.round((y.griblje / maxEntries) * 100);
            return (
              <button
                key={y.year}
                role="option"
                aria-selected={open}
                onClick={() => setOpenYear(open ? null : y.year)}
                className={`group flex flex-1 flex-col items-center gap-1 rounded-lg border px-1 py-2 transition ${
                  open ? "border-primary bg-accent" : "border-transparent hover:border-primary/30 hover:bg-accent/50"
                }`}
              >
                <span className="text-[11px] font-semibold tabular-nums text-foreground">{y.entries}</span>
                <span className="flex w-5 flex-col justify-end" style={{ height: 88 }} aria-hidden>
                  <span
                    className="w-full rounded-t-sm border border-primary/50 bg-primary/25"
                    style={{ height: `${h}%`, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}
                  >
                    <span className="w-full rounded-t-sm bg-primary/70" style={{ height: `${(hg / h) * 100}%` }} />
                  </span>
                </span>
                <span className="text-[11px] font-medium tabular-nums">{y.year}</span>
                <span className="text-[9px] text-muted-foreground">{y.phase}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-1 text-[10px] text-muted-foreground">
          {t(
            `polni stolpec = vpisi v knjigi · temnejši del = Griblje (${BAPTISM_LINE_YEARS.map((y) => y.griblje).join(" · ")})`,
            `full column = entries in the book · darker part = Griblje (${BAPTISM_LINE_YEARS.map((y) => y.griblje).join(" · ")})`,
          )}
        </p>
      </div>

      {/* podrobnosti izbranega leta */}
      {openYear != null &&
        (() => {
          const y = BAPTISM_LINE_YEARS.find((x) => x.year === openYear);
          if (!y) return null;
          return (
            <div key={y.year} className="mt-3 rounded-lg border bg-background/60 p-4">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-lg font-semibold tabular-nums">{y.year}</span>
                <Badge variant="outline" className="font-mono text-[10px]">{y.phase} · {y.progress}</Badge>
                <span className="text-sm text-muted-foreground">
                  {t(`${y.entries} vpisov · ${y.griblje} Griblje / ${y.houses} hiš`, `${y.entries} entries · ${y.griblje} Griblje / ${y.houses} houses`)}
                </span>
              </div>
              <dl className="mt-3 grid gap-x-6 gap-y-1.5 text-xs sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-muted-foreground">{t("okvir skenov", "scan window")}</dt>
                  <dd>{y.scans} ({y.scanCount}) · {y.foliation}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-muted-foreground">{t("meja z naslednjim letom", "boundary with the next year")}</dt>
                  <dd>{y.boundaryNext}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-muted-foreground">{t("restart-z1", "z1-restart")}</dt>
                  <dd>{y.restart}</dd>
                </div>
              </dl>
              <ul className="mt-3 space-y-1 text-xs">
                {y.highlights.map((hl) => (
                  <li key={hl} className="rounded border bg-card/60 px-2.5 py-1.5">{hl}</li>
                ))}
              </ul>
            </div>
          );
        })()}

      {/* PEZDIRC-continuum — mini grafikon */}
      <div className="mt-5 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("PEZDIRC-continuum", "The PEZDIRC continuum")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{PEZDIRC_TOTAL} {t("vrstic / 15 let", "rows / 15 years")}
          </span>
        </h4>
        <div className="mt-2 flex items-end gap-1" aria-hidden>
          {[...PEZDIRC_PER_YEAR].reverse().map((p) => (
            <span key={p.year} className="flex flex-1 flex-col items-center gap-0.5">
              <span className="text-[9px] tabular-nums text-muted-foreground">{p.count}</span>
              <span
                className="w-full rounded-t-sm bg-primary/60"
                style={{ height: Math.max(4, Math.round((p.count / maxPez) * 56)) }}
              />
              <span className="text-[9px] tabular-nums text-muted-foreground">&rsquo;{String(p.year).slice(2)}</span>
            </span>
          ))}
        </div>
      </div>

      {/* križnoletne niti */}
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {CROSS_YEAR_THREADS.map((th) => (
          <div key={th.id} className="min-w-0 rounded-lg border bg-background/60 p-4">
            <h4 className="text-sm font-semibold">{t(th.nameSi, th.nameEn)}</h4>
            <p className="mt-1.5 text-xs text-muted-foreground [overflow-wrap:anywhere]">{t(th.summarySi, th.summaryEn)}</p>
            <p className="mt-2 text-xs [overflow-wrap:anywhere]">{t(th.detailSi, th.detailEn)}</p>
            {th.xOpen && (
              <p className="mt-2 rounded border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-[11px] text-amber-900 dark:text-amber-100 [overflow-wrap:anywhere]">
                X-open: {t(th.xOpen, th.xOpen)}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* X-open preostanki */}
      <div className="mt-5">
        <h4 className="text-sm font-semibold">{t("X-open preostanki (P235-LEAD)", "X-open remainders (the P235-LEAD)")}</h4>
        <div className="mt-2 grid gap-2 md:grid-cols-3">
          {X_OPEN_REMAINDERS.map((x) => (
            <div key={x.id} className="rounded-lg border border-dashed p-3">
              <div className="text-xs font-semibold">{t(x.titleSi, x.titleEn)}</div>
              <p className="mt-1 text-[11px] text-muted-foreground">{t(x.bodySi, x.bodyEn)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ——— P252: SINTEZA POROČNE PREDZGODOVINE 04455 — časovnica 13 let (1873–1885 = 13/13 KOMPLETNA!) ——— */
function MarriageLineSynthesis() {
  const { t } = useLang();
  const [openYear, setOpenYear] = useState<number | null>(1873);
  const maxEntries = Math.max(...MARRIAGE_EARLY_LINE_YEARS.map((y) => y.entries));
  const maxPez = Math.max(...PEZDIRC_MARRIAGE_PER_YEAR.map((y) => y.count));

  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <Layers className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Poročna predzgodovina 04455: sinteza 13 let (1873–1885)",
          "The marriage prehistory 04455: a 13-year synthesis (1873–1885)",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `Knjiga »${MARRIAGE_EARLY_TOTALS.label}« (naslovnica 1:1!) je s fazami P238–P251 dokumentirana od vezala do konca predzgodovine: ${MARRIAGE_EARLY_TOTALS.entries} vpisov, od tega ${MARRIAGE_EARLY_TOTALS.griblje} blokov Griblje; 1873 = SAMO m18–m21 (m1–m17 v PREDHODNIKU knjige — knjižno odpiranje 1:1!); meje = ${MARRIAGE_EARLY_TOTALS.boundaryVariants} variant (vsako leto svoj slog!); foliacija 'Pag. = sken−1' 29/29. Klikni stolpec za podrobnosti leta.`,
          `The book »${MARRIAGE_EARLY_TOTALS.label}« (a 1:1 title page!) was fully documented by phases P238–P251, from the binding to the end of the prehistory: ${MARRIAGE_EARLY_TOTALS.entries} entries, ${MARRIAGE_EARLY_TOTALS.griblje} Griblje blocks of them; 1873 = ONLY m18–m21 (m1–m17 in the book's PREDECESSOR — the book opening 1:1!); the boundaries = ${MARRIAGE_EARLY_TOTALS.boundaryVariants} variants (every year its own style!); the foliation 'Pag. = scan − 1' 29/29. Click a column for the year's details.`,
        )}
      </p>

      {/* časovnica — 13 stolpcev */}
      <div className="mt-4 overflow-x-auto pb-1">
        <div
          className="flex min-w-[560px] items-end gap-1.5 sm:min-w-0"
          role="listbox"
          aria-label={t("Časovnica vpisov po letih", "Entries timeline by year")}
        >
          {[...MARRIAGE_EARLY_LINE_YEARS].reverse().map((y) => {
            const open = openYear === y.year;
            const h = Math.round((y.entries / maxEntries) * 100);
            const hg = Math.round((y.griblje / maxEntries) * 100);
            return (
              <button
                key={y.year}
                role="option"
                aria-selected={open}
                onClick={() => setOpenYear(open ? null : y.year)}
                className={`group flex flex-1 flex-col items-center gap-1 rounded-lg border px-1 py-2 transition ${
                  open ? "border-primary bg-accent" : "border-transparent hover:border-primary/30 hover:bg-accent/50"
                }`}
              >
                <span className="text-[11px] font-semibold tabular-nums text-foreground">{y.entries}</span>
                <span className="flex w-5 flex-col justify-end" style={{ height: 88 }} aria-hidden>
                  <span
                    className="w-full rounded-t-sm border border-primary/50 bg-primary/25"
                    style={{ height: `${h}%`, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}
                  >
                    <span className="w-full rounded-t-sm bg-primary/70" style={{ height: `${(hg / h) * 100}%` }} />
                  </span>
                </span>
                <span className="text-[11px] font-medium tabular-nums">{y.year}</span>
                <span className="text-[9px] text-muted-foreground">{y.phase}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-1 text-[10px] text-muted-foreground">
          {t(
            `polni stolpec = vpisi v knjigi · temnejši del = Griblje (${MARRIAGE_EARLY_LINE_YEARS.map((y) => y.griblje).join(" · ")})`,
            `full column = entries in the book · darker part = Griblje (${MARRIAGE_EARLY_LINE_YEARS.map((y) => y.griblje).join(" · ")})`,
          )}
        </p>
      </div>

      {/* podrobnosti izbranega leta */}
      {openYear != null &&
        (() => {
          const y = MARRIAGE_EARLY_LINE_YEARS.find((x) => x.year === openYear);
          if (!y) return null;
          return (
            <div key={y.year} className="mt-3 rounded-lg border bg-background/60 p-4">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-lg font-semibold tabular-nums">{y.year}</span>
                <Badge variant="outline" className="font-mono text-[10px]">{y.phase} · {y.progress}</Badge>
                <span className="text-sm text-muted-foreground">
                  {t(`${y.entries} vpisov · ${y.griblje} blokov Griblje / ${y.houses} hiš`, `${y.entries} entries · ${y.griblje} Griblje blocks / ${y.houses} houses`)}
                </span>
              </div>
              <dl className="mt-3 grid gap-x-6 gap-y-1.5 text-xs sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-muted-foreground">{t("okvir skenov", "scan window")}</dt>
                  <dd>{y.scans} ({y.scanCount}) · {y.foliation}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-muted-foreground">{t("meja s prejšnjim letom", "boundary with the previous year")}</dt>
                  <dd>{y.boundaryNext}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-muted-foreground">{t("slog meje/restarta", "boundary/restart style")}</dt>
                  <dd>{y.boundaryVariant}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-muted-foreground">{t("restart-vpis-1", "restart entry 1")}</dt>
                  <dd>{y.restart}</dd>
                </div>
              </dl>
              <ul className="mt-3 space-y-1 text-xs">
                {y.highlights.map((hl) => (
                  <li key={hl} className="rounded border bg-card/60 px-2.5 py-1.5">{hl}</li>
                ))}
              </ul>
            </div>
          );
        })()}

      {/* PEZDIRC/PEGDIRE-continuum — mini grafikon */}
      <div className="mt-5 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("PEZDIRC/PEGDIRE-continuum", "The PEZDIRC/PEGDIRE continuum")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{PEZDIRC_MARRIAGE_TOTAL} {t("vrstic / 13/13 let", "rows / 13/13 years")}
          </span>
        </h4>
        <div className="mt-2 flex items-end gap-1" aria-hidden>
          {[...PEZDIRC_MARRIAGE_PER_YEAR].reverse().map((p) => (
            <span key={p.year} className="flex flex-1 flex-col items-center gap-0.5">
              <span className="text-[9px] tabular-nums text-muted-foreground">{p.count}</span>
              <span
                className="w-full rounded-t-sm bg-primary/60"
                style={{ height: Math.max(4, Math.round((p.count / maxPez) * 56)) }}
              />
              <span className="text-[9px] tabular-nums text-muted-foreground">&rsquo;{String(p.year).slice(2)}</span>
            </span>
          ))}
        </div>
      </div>

      {/* križnoletne niti */}
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {MARRIAGE_EARLY_THREADS.map((th) => (
          <div key={th.id} className="min-w-0 rounded-lg border bg-background/60 p-4">
            <h4 className="text-sm font-semibold">{t(th.nameSi, th.nameEn)}</h4>
            <p className="mt-1.5 text-xs text-muted-foreground [overflow-wrap:anywhere]">{t(th.summarySi, th.summaryEn)}</p>
            <p className="mt-2 text-xs [overflow-wrap:anywhere]">{t(th.detailSi, th.detailEn)}</p>
            {th.xOpen && (
              <p className="mt-2 rounded border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-[11px] text-amber-900 dark:text-amber-100 [overflow-wrap:anywhere]">
                X-open: {t(th.xOpen, th.xOpen)}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* X-open preostanki */}
      <div className="mt-5">
        <h4 className="text-sm font-semibold">{t("X-open preostanki (P251-LEAD)", "X-open remainders (the P251-LEAD)")}</h4>
        <div className="mt-2 grid gap-2 md:grid-cols-3">
          {MARRIAGE_EARLY_X_OPEN.map((x) => (
            <div key={x.id} className="rounded-lg border border-dashed p-3">
              <div className="text-xs font-semibold">{t(x.titleSi, x.titleEn)}</div>
              <p className="mt-1 text-[11px] text-muted-foreground">{t(x.bodySi, x.bodyEn)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ——— P253: PREDHODNIK-KNJIGE-04455 = 01738 (Poročna 1828–1873) — leto 1873 m1–m17 + ŠIV-MED-KNJIGAMA! ——— */
function MarriagePredhodnik1873() {
  const { t } = useLang();
  const entries: { m: number; d: string }[] = [
    { m: 1, d: "29. 1." }, { m: 2, d: "3. 2." }, { m: 3, d: "[~8. 4.]" }, { m: 4, d: "9. 2." },
    { m: 5, d: "[~10. 2.]" }, { m: 6, d: "[~12. 2.]" }, { m: 7, d: "19. 2." }, { m: 8, d: "19. 2." },
    { m: 9, d: "19. 2." }, { m: 10, d: "19. 2." }, { m: 11, d: "[~18. 2.]" }, { m: 12, d: "[~19. 2.]" },
    { m: 13, d: "[~19. 2.]" }, { m: 14, d: "[~1. 3.]" }, { m: 15, d: "27. 4." }, { m: 16, d: "27. 4." },
    { m: 17, d: "25. 5." },
  ];
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <Link2 className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Predhodnik knjige 04455: 01738 (1828–1873) — leto 1873 m1–m17",
          "The predecessor of the book 04455: 01738 (1828–1873) — the year 1873 m1–m17",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `Zadnja možnost matrične linije (P252-lead-①!): leto 1873 je v 04455 začeto pri m18 (11. 6. 1873, 'Pag. 1') — vpisi m1–m17 (29. 1.–25. 5. 1873) so v PREDHODNIKU 01738. Skupaj ${PREDHODNIK_1873_TOTAL} vpisov / ${PREDHODNIK_1873_BLOCKI} blokov Griblje; korpus 2023 (+11).`,
          `The last matricular-line possibility (the P252 lead!): the year 1873 starts in 04455 at m18 (Jun 11, 1873, 'Pag. 1') — the entries m1–m17 (Jan 29–May 25, 1873) are in the PREDECESSOR 01738. Together ${PREDHODNIK_1873_TOTAL} entries / ${PREDHODNIK_1873_BLOCKI} Griblje blocks; the corpus 2023 (+11).`,
        )}
      </p>

      {/* ŠIV — emerald */}
      <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
          {t("★★★★★ ŠIV-MED-KNJIGAMA (s146): ", "★★★★★ THE BOOK SEAM (s146): ")}
          {t(PREDHODNIK_1873_SEAM.si, PREDHODNIK_1873_SEAM.en)}
        </p>
      </div>

      {/* RESTART + niti — two cards */}
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border bg-accent/40 p-4">
          <p className="text-sm">{t(PREDHODNIK_1873_RESTART.si, PREDHODNIK_1873_RESTART.en)}</p>
        </div>
        <div className="rounded-lg border bg-accent/40 p-4">
          <p className="text-sm">{t(PREDHODNIK_1873_NITI.si, PREDHODNIK_1873_NITI.en)}</p>
        </div>
      </div>

      {/* m1–m17 timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <div className="flex min-w-[620px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vpisi m1–m17 predhodnika", "The predecessor entries m1–m17")}>
          {entries.map((e) => {
            const blk = PREDHODNIK_1873_BLOCKS.find((b) => b.whatSi.includes(`m${e.m} `) || b.whatSi.includes(`m${e.m} (`) || b.whatSi.startsWith(`poroka m${e.m} `));
            const isSeam = e.m === 17;
            return (
              <div key={e.m} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground">{e.d}</span>
                <span className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold ${isSeam ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : blk ? "border-primary/50 bg-primary/10 text-primary" : "border-dashed border-muted-foreground/40 text-muted-foreground"}`}>m{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {blk ? `h${blk.houseNo}` : "—"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <p className="mt-2 text-xs text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
        {t(
          `Hiše (file-order): ${PREDHODNIK_1873_HOUSES.join(", ")} — h28 ×2 (m2+m4!). Polni dvojni: m6 h16×h10 (Kolbezen × Muc). m17 = zadnji vpis 01738 → ŠIV z m18.`,
          `Houses (file order): ${PREDHODNIK_1873_HOUSES.join(", ")} — h28 ×2 (m2+m4!). The full double: m6 h16×h10. m17 = the last entry of 01738 → the seam with m18.`,
        )}
      </p>
    </div>
  );
}


/* ——— P255: NOTRANJOST-01738 — ZAČETEK: leto 1828 (korpus 1857→1828!) ——— */
function Notranjost01738Zacetek() {
  const { t } = useLang();
  const entries: { m: string; d: string; h?: string }[] = [
    { m: "1", d: "20. 1." }, { m: "2", d: "6. 2." }, { m: "3", d: "6. 2." },
    { m: "4", d: "6. 2." }, { m: "5", d: "6. 2." }, { m: "6", d: "6. 2.", h: "6" },
    { m: "7", d: "6. 2." }, { m: "8", d: "6. 2." }, { m: "9", d: "13. 2." },
    { m: "10", d: "13. 2." }, { m: "11", d: "[~10.]" }, { m: "12", d: "17." },
    { m: "13", d: "[~Mai 4|5]", h: "61·22" },
    { m: "№?", d: "[~23.]", h: "—" },
    { m: "№?", d: "21. 9.", h: "—" },
    { m: "№?", d: "26. 11.", h: "—" },
  ];
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <Boxes className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Notranjost knjige 01738: leto 1828 — začetek (m1–m13 + 3 neštevilčene)",
          "The interior of the book 01738: the year 1828 — the beginning (m1–m13 + 3 unnumbered)",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground [overflow-wrap:anywhere]">
        {t(
          `Prvo leto predhodnika 01738 (s1–s3): s1 = naslovnica 'Trauungs-Buch' 1828, m1 = 20. Jänner (RESTART-knjige-z-1!), nato množični dan 6. 2. ×7. Skupaj ${PREDHODNIK_1828_TOTAL} vrstic (${PREDHODNIK_1828_STEVILCENIH} številčenih + ${PREDHODNIK_1828_NESTEVILCENIH} neštevilčenih) / ${PREDHODNIK_1828_BLOCKI} blokov Griblje [${PREDHODNIK_1828_HOUSES.join(", ")}].`,
          `The first year of the predecessor 01738 (s1–s3): s1 = the title page 'Trauungs-Buch' 1828, m1 = Jan 20 (the book's RESTART at 1!), then the mass day Feb 6 ×7. Together ${PREDHODNIK_1828_TOTAL} rows (${PREDHODNIK_1828_STEVILCENIH} numbered + ${PREDHODNIK_1828_NESTEVILCENIH} unnumbered) / ${PREDHODNIK_1828_BLOCKI} Griblje blocks [${PREDHODNIK_1828_HOUSES.join(", ")}].`,
        )}
      </p>

      {/* KORPUS-NADALJUJE-V-PAST — emerald */}
      <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
          {t("★★★★★ KORPUS-NADALJUJE-V-PAST (1857→1828!): ", "★★★★★ THE CORPUS REACHES DEEPER (1857→1828!): ")}
          {t(
            `3 dvigi firstYear: h6 1860→1828 (32!) · h22 1869→1828 (41 = ABSOLUTNI REKORD dviga!) · h61 1862→1828 (34!) — h6/h22/h61 vstopajo v šest-knjižni klub (9→12!) — h6 = 36 blokov 1828–1924 = ${PREDHODNIK_1828_KORPUS.najdaljsiRazpon} = najdaljši razpon korpusa! Korpus ${PREDHODNIK_1828_KORPUS.vitalsTotal} vitalov / 01738 = ${PREDHODNIK_1828_KORPUS.byBook01738} blokov.`,
            `3 firstYear lifts: h6 1860→1828 (32!) · h22 1869→1828 (41 = THE ABSOLUTE LIFT RECORD!) · h61 1862→1828 (34!) — h6/h22/h61 join the six-book club (9→12!) — h6 = 36 blocks 1828–1924 = ${PREDHODNIK_1828_KORPUS.najdaljsiRazpon} = the longest span of the corpus! The corpus ${PREDHODNIK_1828_KORPUS.vitalsTotal} vitals / 01738 = ${PREDHODNIK_1828_KORPUS.byBook01738} blocks.`,
          )}
        </p>
      </div>

      {/* ODPIRANJE + NEŠTEVILČENE — two cards */}
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-lg border bg-accent/40 p-4">
          <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_1828_ODPIRANJE.si, PREDHODNIK_1828_ODPIRANJE.en)}</p>
        </div>
        <div className="min-w-0 rounded-lg border bg-accent/40 p-4">
          <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_1828_NESTEVILCENE.si, PREDHODNIK_1828_NESTEVILCENE.en)}</p>
        </div>
      </div>

      {/* m1–m13 + neštevilčene timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <div className="flex min-w-[680px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice leta 1828", "The rows of 1828")}>
          {entries.map((e, i) => {
            const numbered = e.m !== "№?";
            const isDouble = e.h === "61·22";
            return (
              <div key={`${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground">{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${!numbered ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : e.h ? "border-primary/50 bg-primary/10 text-primary" : "border-dashed border-muted-foreground/40 text-muted-foreground"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h && e.h !== "—" ? `h${e.h}` : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* NITI */}
      <div className="mt-4 rounded-lg border bg-accent/40 p-4">
        <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_1828_NITI.si, PREDHODNIK_1828_NITI.en)}</p>
      </div>
      <p className="mt-2 text-xs text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
        {t(
          "Polni dvojni: m13 h61 (Tillar) × h22 — cf. ŠIV-m18 h13×h62 (1873, 47 let kasneje!). 3 neštevilčene vrstice (rjava črnila / svinčnik ✓). P256+: notranjost nadaljuje z 1829 (s4–s139).",
          "The full double: m13 h61 (Tillar) × h22 — cf. the SEAM-m18 h13×h62 (1873, 47 years later!). 3 unnumbered rows (brown ink / pencil ✓). P256+: the interior continues with 1829 (s4–s139).",
        )}
      </p>
    </div>
  );
}


/* ——— P256: NOTRANJOST-01738 — NADALJEVANJE: leto 1829 (m1–m20 + RESTART-1830!) ——— */
function Notranjost01738Leto1829() {
  const { t } = useLang();
  const entries: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "1", d: "18. 1.", h: "1·1" },
    { m: "2", d: "den 4. 2.", h: "32" },
    { m: "3", d: "den 4. 2.", h: "22" },
    { m: "4", d: "den 4. 2.", h: "11" },
    { m: "5", d: "den 4. 2.", h: "[26]" },
    { m: "6", d: "[~17.]", h: "13", x: true },
    { m: "7", d: "[~17.]", h: "2", x: true },
    { m: "8", d: "[~18.]", x: true },
    { m: "9", d: "[~19.]", h: "9", x: true },
    { m: "10", d: "[~11.]", h: "5" },
    { m: "11", d: "[~11.]", h: "24" },
    { m: "12", d: "[~18.]", h: "10?" },
    { m: "13", d: "22. 2." },
    { m: "14", d: "26. 2.", h: "19" },
    { m: "15", d: "26. 2. ejusd", h: "8" },
    { m: "16", d: "[~1. 3.]", h: "2", x: true },
    { m: "17", d: "[~1. 3.]", h: "7", x: true },
    { m: "18", d: "1. 3.", h: "62·22" },
    { m: "19", d: "5. 7.", h: "3" },
    { m: "20", d: "25. 11.", h: "5" },
    { m: "1830", d: "12. 1. 1830", h: "RESTART!" },
  ];
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpenCheck className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Notranjost knjige 01738: leto 1829 (m1–m20 + meja-1830)",
          "The interior of the book 01738: the year 1829 (m1–m20 + the 1830 boundary)",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground [overflow-wrap:anywhere]">
        {t(
          `Nadaljevanje predhodnika 01738 (s4–s6, Pag. 5/7/9 — foliacija Pag = 2·sken − 3!): ${PREDHODNIK_1829_TOTAL} vrstic leta 1829 na 3 straneh — m1 = 18. Jänner (letnica nad vrstico!), množični dan 'den 4. Febr' ×4 (m2–m5!), spodnje vrstice s4 [~X-OPEN], FEbruar–März s5, na koncu pa 1. März (m18, duel 1:1!) / 5. Juli (m19) / 25. November (m20). RESTART-1830 na s6-r4 (12. Jänner 1830!), druga polovica 1830 PRAZNA (Jul–Dec: 0 vpisov!), s7 = že 1831. ${PREDHODNIK_1829_BLOCKI} blokov Griblje [${PREDHODNIK_1829_HOUSES.join(", ")}].`,
          `The continuation of the predecessor 01738 (s4–s6, pages 5/7/9 — the foliation Pag = 2·scan − 3!): ${PREDHODNIK_1829_TOTAL} rows of 1829 across 3 pages — m1 = Jan 18, the mass day 'den 4. Feb' ×4, then Mar 1 (m18, duel 1:1!) / Jul 5 / Nov 25. The RESTART of 1830 at s6-r4 (Jan 12, 1830!), the second half of 1830 EMPTY, s7 = already 1831. ${PREDHODNIK_1829_BLOCKI} Griblje blocks [${PREDHODNIK_1829_HOUSES.join(", ")}].`,
        )}
      </p>

      {/* 6 blokov 5 dvigov — emerald */}
      <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
          {t("★★★★★ 6 BLOKOV — 5 DVOGOV firstYear: ", "★★★★★ 6 BLOCKS — 5 firstYear LIFTS: ")}
          {t(
            `h62 1864→1829 (+35 = največji dvig P256!) · h32 1863→1829 (+34, [~DUEL 32|33]) · h5/h20 1859→1829 (+30) · h19 1858→1829 (+29) — h5/h19/h32/h62 vstopajo v šest-knjižni klub (12→16!) in bothEra-poročna 13→17! ★★★ KRIŽAN-h62-ŽENIN-1829 + HRIŽAN-h62-NEVESTA-1873-ŠIV = ISTA hiša 44 let! P256 preoblikuje vrh: h62 95 let (2.!), h20 93 (izenači h22!), h5 90 — za h6 96. Korpus ${PREDHODNIK_1829_KORPUS.vitalsTotal} vitalov / 01738 = ${PREDHODNIK_1829_KORPUS.byBook01738} blokov.`,
            `h62 1864→1829 (+35 = the largest lift of P256!) · h32 (+34, [~DUEL]) · h5/h20 (+30) · h19 (+29) — h5/h19/h32/h62 join the six-book club (12→16!) and the marriage both-era 13→17! ★★★ The KRIŽAN groom of 1829 + the HRIŽAN bride of 1873-SEAM = the same house 44 years! P256 reshapes the top: h62 95 (2nd!), h20 93 (ties h22!), h5 90 — after h6 96. The corpus ${PREDHODNIK_1829_KORPUS.vitalsTotal} vitals / 01738 = ${PREDHODNIK_1829_KORPUS.byBook01738} blocks.`,
          )}
        </p>
      </div>

      {/* STRUNA + KRAJI — two cards */}
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-lg border bg-accent/40 p-4">
          <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_1829_STRUNA.si, PREDHODNIK_1829_STRUNA.en)}</p>
        </div>
        <div className="min-w-0 rounded-lg border bg-accent/40 p-4">
          <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_1829_KRAJI.si, PREDHODNIK_1829_KRAJI.en)}</p>
        </div>
      </div>

      {/* m1–m20 + 1830 timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice leta 1829", "The rows of 1829")}>
          {entries.map((e, i) => {
            const isRestart = e.m === "1830";
            const isDouble = e.h === "62·22" || e.h === "1·1";
            const weak = e.x;
            return (
              <div key={`${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isRestart ? "border-primary bg-primary/20 text-primary" : isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : weak ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : e.h ? "border-primary/50 bg-primary/10 text-primary" : "border-dashed border-muted-foreground/40 text-muted-foreground"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? `h${e.h}` : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* NITI + RESTART1830 */}
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-lg border bg-accent/40 p-4">
          <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_1829_NITI.si, PREDHODNIK_1829_NITI.en)}</p>
        </div>
        <div className="min-w-0 rounded-lg border border-primary/40 bg-primary/5 p-4">
          <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_1829_RESTART1830.si, PREDHODNIK_1829_RESTART1830.en)}</p>
        </div>
      </div>
      <p className="mt-2 text-xs text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
        {t(
          "Trije polni dvojni: m2 [Dehlič?]×[Malešič?] h32×h20 (kand. krvno sorodstvo!) · m10 Müller×[Šimek?] h5×h19 (mati Tillar!) · m18 KRIŽAN×[Miller?] h62×h22 (2-letni zapored Millerjevih nevest!). P257+: notranjost 1830/1831 (s6-r4–r11 + s7-1831: Grüble 3/50/56/65/1!).",
          "Three full doubles: m2 h32×h20 (a kinship candidate!) · m10 Müller h5×h19 (the mother Tillar!) · m18 KRIŽAN h62×h22 (two consecutive years of Miller brides!). P257+: the interior of 1830/1831.",
        )}
      </p>
    </div>
  );
}


/* ——— P254: HIŠNE ZGODBE GLOBJE — mreže hiš čez 6 knjig (sinteza!) ——— */
function Notranjost01738Leto1830_1831() {
  const { t } = useLang();
  const e1830: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "1", d: "12. 1.", h: "7", x: true },
    { m: "2", d: "17. 2.", h: "8", x: true },
    { m: "3", d: "17. 2.", h: "17", x: true },
    { m: "4", d: "17. 2.", h: "22★" },
    { m: "5", d: "17. 2.", h: "[11|14]", x: true },
    { m: "6", d: "18. 3.", h: "140", x: true },
    { m: "7", d: "[~21.] 6.", h: "10·B20" },
    { m: "8", d: "30. 6.", h: "7", x: true },
    { m: "·", d: "Jul–Dec", h: "PRAZNO" },
  ];
  const e1831: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "1", d: "26. 1.", h: "3·33" },
    { m: "2", d: "1. 2.", h: "50·54" },
    { m: "3", d: "9. 2.", h: "56" },
    { m: "4", d: "9. 2. d°", h: "17", x: true },
    { m: "5", d: "9. 2. d°", h: "24", x: true },
    { m: "6", d: "9. 2. d°", h: "4", x: true },
    { m: "7", d: "9. 2. d°", h: "26·27★" },
    { m: "8", d: "9. 2. d°", h: "3", x: true },
    { m: "9", d: "9. 2. d°", h: "5", x: true },
    { m: "10", d: "9. 2. d°", h: "65★" },
    { m: "11", d: "9. 2. d°", h: "22", x: true },
    { m: "12", d: "9. 2. d°", h: "[13]", x: true },
    { m: "13", d: "9. 2. d°", h: "1·11" },
  ];
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpenCheck className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Notranjost knjige 01738: leti 1830/1831 (8 + 13 vpisov — 13 porok v 15 dneh!)",
          "The interior of the book 01738: the years 1830/1831 (8 + 13 entries — 13 weddings in 15 days!)",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground [overflow-wrap:anywhere]">
        {t(
          `Leto 1830 (s6-r4–r11, Pag. 9 — RESTART 12. Jänner!): ${PREDHODNIK_1830_TOTAL} vpisov — množični dan 17. Febr ×4 (vzorec 3. leto!), METLIKA-140 (Möttling), [~21.|26.] Juni-DUEL, 30. Juni; druga polovica PRAZNA (Jul–Dec!) — edini korpusni vpis: m4 Anna MILEK, Griblje 22 (3. zaporedno leto nevest iz h22: 1828+1829+1830!). Leto 1831 (s7, Pag. 11): ${PREDHODNIK_1831_TOTAL} vpisov v 15 dneh (26. 1.–9. 2.!) — 10 GRIBLJE hiš (ženini 3/50/56/26/65/1 + neveste 33/54/27/11) + ANOMALIJA-m7 (MARIA Pödiz — žensko ime v ženinskem stolpcu!).`,
          `The year 1830 (s6-r4–r11, Pag. 9 — the RESTART of Jan 12!): ${PREDHODNIK_1830_TOTAL} entries — the mass day Feb 17 ×4, Metlika-140, the [~21.|26.] Jun duel; the second half EMPTY — the only corpus entry: m4 Anna MILEK of Griblje 22 (the third consecutive year of h22 brides!). The year 1831 (s7, Pag. 11): ${PREDHODNIK_1831_TOTAL} entries in 15 days — 10 GRIBLJE houses (the grooms 3/50/56/26/65/1 + the brides 33/54/27/11) + the m7 ANOMALY (MARIA in the groom's column!).`,
        )}
      </p>

      {/* 11 blokov 10 dvigov — emerald */}
      <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
          {t("★★★★★ 11 BLOKOV — 10 DVOGOV firstYear (1×1830 + 10×1831): ", "★★★★★ 11 BLOCKS — 10 firstYear LIFTS (1830+1831): ")}
          {t(
            `h54 1868→1831 (+37 = 2. največji dvig vseh časov za h22-41-P255!) · h56 +36 · h27 +33 · h11 +32 · h1 +30 · h26 +28[~] · h33 +28[~] · h3 +27 · h50 +27 · h65 +26 (h65 BILA prva hiša korpusa 1857!) — h22 brez dviga, a 3. ZAPOREDNO leto (1828+1829+1830!). ★★★★★ Šest-knjižni klub 16→23 (+7: h1/h11/h26/h27/h33/h56/h65 — največji skok!) + bothEra-poročna 17→26 (+9) + h50-span 1831–1924 = 93 let (3. mesto!). Korpus ${PREDHODNIK_257_KORPUS.vitalsTotal} vitalov / 01738 = ${PREDHODNIK_257_KORPUS.byBook01738} blokov.`,
            `h54 1868→1831 (+37 = the 2nd-largest lift ever after h22-41!) · h56 +36 · h27 +33 · h11 +32 · h1 +30 · h26 +28[~] · h33 +28[~] · h3 +27 · h50 +27 · h65 +26 (h65 WAS the first house of the corpus 1857!) — h22 without a lift but a THIRD consecutive year! ★★★★★ The six-book club 16→23 (the largest jump!) + the marriage both-era 17→26 + the h50 span 1831–1924 = 93 years (3rd!). The corpus ${PREDHODNIK_257_KORPUS.vitalsTotal} vitals / 01738 = ${PREDHODNIK_257_KORPUS.byBook01738} blocks.`,
          )}
        </p>
      </div>

      {/* ★★★★★ PEZDIRC-NIT — primary card */}
      <div className="mt-4 rounded-lg border border-primary/50 bg-primary/10 p-4">
        <p className="text-sm font-medium [overflow-wrap:anywhere]">
          {t(
            "★★★★★★ NIT PEZDIRC-h50 (42 LET!): Georg PESDIRZ-h50-1831 (w2 črko-za-črko 'Pesdirz'! duel-oče 1:1 'Marco Pesdirz'!) s starši Marco Pesdirz × Dorothea [Chernigl?] × Anna [Leporz?] (h54!) — ↔ Marcus PEGDIRE-h50-1873 (P251-m20, oče neveste Marie Pegdire!) = ISTA DRUŽINA 42 LET (1831–1873, ista hiša 50 + ista imena Marco/Marcus!) + m3 nevesta [Pedierz?] + m13 nevesta [Podierz?] + m7 [Pödiz?]-ANOMALIJA — 4 vrstice Pesdirc-družine v 1831!",
            "★★★★★★ THE PEZDIRC THREAD h50 (42 YEARS!): Georg PESDIRZ-h50-1831 (letter-by-letter 'Pesdirz'!) with parents Marco Pesdirz × Dorothea — ↔ Marcus PEGDIRE-h50-1873 (P251-m20!) = THE SAME FAMILY 42 YEARS (1831–1873, the same house 50 + the same name Marco/Marcus!) + the m3/m13 brides [Pedierz?]/[Podierz?] — 4 rows of the family in 1831!",
          )}
        </p>
      </div>

      {/* 1830 timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("Leto 1830 (m1–m8 + prazna polovica)", "The year 1830 (m1–m8 + the empty half)")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice leta 1830", "The rows of 1830")}>
          {e1830.map((e, i) => {
            const isEmpty = e.m === "·";
            const isMilek = e.h === "22★";
            const weak = e.x;
            return (
              <div key={`a${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isEmpty ? "border-dashed border-muted-foreground/50 bg-muted/40 text-muted-foreground" : isMilek ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : weak ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-primary/50 bg-primary/10 text-primary"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (e.h === "22★" ? "h22-Milek!" : e.h === "10·B20" ? "V10 · B20" : e.h === "PRAZNO" ? "0" : `h${e.h}`) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 1831 timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("Leto 1831 (m1–m13 — 13 porok v 15 dneh!)", "The year 1831 (m1–m13 — 13 weddings in 15 days!)")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice leta 1831", "The rows of 1831")}>
          {e1831.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            const anomaly = e.m === "7";
            const weak = e.x;
            return (
              <div key={`b${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${anomaly ? "border-amber-500 bg-amber-500/20 text-amber-700 dark:text-amber-300" : isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : weak ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : e.h ? "border-primary/50 bg-primary/10 text-primary" : "border-dashed border-muted-foreground/40 text-muted-foreground"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? `h${e.h}${anomaly ? "-ANOM." : ""}` : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* STRUNA-1830 + NITI-1831 + KRAJI-1831 */}
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-lg border bg-accent/40 p-4">
          <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_1830_STRUNA.si, PREDHODNIK_1830_STRUNA.en)}</p>
        </div>
        <div className="min-w-0 rounded-lg border border-primary/40 bg-primary/5 p-4">
          <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_1831_NITI.si, PREDHODNIK_1831_NITI.en)}</p>
        </div>
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-lg border bg-accent/40 p-4">
          <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_1830_VPISI.si, PREDHODNIK_1830_VPISI.en)}</p>
        </div>
        <div className="min-w-0 rounded-lg border bg-accent/40 p-4">
          <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_1831_KRAJI.si, PREDHODNIK_1831_KRAJI.en)}</p>
        </div>
      </div>
      <p className="mt-2 text-xs text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
        {t(
          "★★★★★ KRIŽAN ×2 v m1 (ženin Peter h3 + mati neveste Dorothea Križan!) · MILEK h65: Nicol-1831 (oče Janez) ↔ 1874-P250 = 43 let! · STARE-m5 + MUZ-oče-m12 + KAMBIC-m12 + KLEPEC-[Klepz?]-m3. [~X-OPEN]: Pesdirz|Podierz|Peterž · Ianigl|Muniz|Kranigh · m12-hiša [13|15|18|20]. P258+: meja-1831/32 (s8) — ali se notranjost nadaljuje v 1832?",
          "★★★★★ KRIŽAN twice in m1 (the groom Peter h3 + the bride's mother Dorothea!) · the MILEK h65 43-year thread · STARE + MUZ-the-father + KAMBIC + KLEPEC-cand. [~X-OPEN]: Pesdirz|Podierz|Peterž · Ianigl|Muniz|Kranigh · the m12 house 4-variants. P258+: the 1831/32 boundary (s8).",
        )}
      </p>
    </div>
  );
}

function Notranjost01738Leto1832() {
  const { t } = useLang();
  const e1831k: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "14", d: "9. 2. d°", h: "47", x: true },
    { m: "15", d: "14. 2.", h: "17", x: true },
    { m: "16", d: "14. 2. d°", h: "35", x: true },
    { m: "17", d: "6. 6.", h: "26", x: true },
    { m: "18", d: "[~24.] 7.", h: "9", x: true },
    { m: "19", d: "24. 8.", h: "46·8★" },
    { m: "20", d: "24. 8. d°", h: "48·2★" },
    { m: "21", d: "[~1.] 11.", h: "BARON", x: true },
    { m: "22", d: "6. 11. d°", h: "24", x: true },
    { m: "23", d: "20. 11.", h: "9", x: true },
    { m: "24", d: "23. 11. d°", h: "36", x: true },
  ];
  const e1832: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "1", d: "18. 1.", h: "49", x: true },
    { m: "2", d: "18. 1. d°", h: "ANOM.", x: true },
    { m: "3", d: "18. 1. d°", h: "30", x: true },
    { m: "4", d: "25. 1. d°", h: "22", x: true },
    { m: "5", d: "29. 1. d°", h: "[18|48]", x: true },
    { m: "6", d: "15. 2.", h: "11", x: true },
    { m: "7", d: "15. 2. d°", h: "27", x: true },
    { m: "8", d: "15. 2. d°", h: "22·35★" },
    { m: "9", d: "15. 2. d°", h: "5", x: true },
    { m: "10", d: "22. 2. d°", h: "7", x: true },
    { m: "11", d: "29. 2. d°", h: "19", x: true },
    { m: "12", d: "29. 2. d°", h: "15", x: true },
    { m: "13", d: "29. 2. d°", h: "19", x: true },
    { m: "14", d: "29. 2. d°", h: "25", x: true },
    { m: "15", d: "29. 2. d°", h: "16", x: true },
    { m: "16", d: "29. 2. d°", h: "2·42★" },
    { m: "17", d: "29. 2. d°", h: "36·35★" },
    { m: "18", d: "29. 2. d°", h: "23", x: true },
    { m: "19", d: "29. 2. d°", h: "CRO", x: true },
    { m: "20", d: "5. 3.", h: "21", x: true },
    { m: "21", d: "28. 5.", h: "[10|0]", x: true },
    { m: "22", d: "20. 6.", h: "66★" },
    { m: "23", d: "28. 11.", h: "56·61★" },
  ];
  const e1833: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "1", d: "[~3.|5.] 2.", h: "6", x: true },
    { m: "2", d: "6. 2. d°", h: "3", x: true },
    { m: "3", d: "6. 2. d°", h: "11", x: true },
    { m: "4", d: "6. 2. d°", h: "6", x: true },
    { m: "5", d: "6. 2. d°", h: "25", x: true },
    { m: "6", d: "6. 2. d°", h: "50·49★★" },
  ];
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpenCheck className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Notranjost knjige 01738: meja-1831/32/33 (11 + 23 + 6 vpisov — 40, največja faza!)",
          "The interior of the book 01738: the 1831/32/33 boundary (11 + 23 + 6 entries — 40, the largest phase!)",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground [overflow-wrap:anywhere]">
        {t(
          `1831-KONEC (s8, Pag. 13 — leto se nadaljuje ČEZ mejo strani!): ${PREDHODNIK_1831K_TOTAL} vpisov m14–m24 — m14 = 9. Febr d° (12. poroka istega dne!), KLOBUČAR-bratje 24. 8. ×2, BARON-vrstica (k. k. upokojenec!), 24 vpisov leta 1831 skupaj. 1832 (s9+s10, Pag. 15/17 — RESTART 18. Jänner!): ${PREDHODNIK_1832_TOTAL} vpisov — ★ 9 porok na PRESTOPNI DAN 29. 2. 1832 (največji množični dan korpusa!) + ANOMALIJA-m2 (MARIA Vipavc — žensko ime v ženinskem stolpcu, 2. za P257-m7!). 1833 (s10-spodaj): ${PREDHODNIK_1833_TOTAL} vpisov — RESTART z letnico ROKOPISNO nad datumom ([~3.|5.] Febr, 4. restart notranjosti!).`,
          `The 1831-END (s8, Pag. 13 — the year CONTINUES ACROSS the page boundary!): ${PREDHODNIK_1831K_TOTAL} entries m14–m24 — the KLOBUČAR brothers + THE BARON ROW (a retired imperial official!). 1832 (s9+s10, the RESTART of Jan 18!): ${PREDHODNIK_1832_TOTAL} entries — ★ 9 WEDDINGS ON THE LEAP DAY Feb 29 1832 (the largest mass day of the corpus!) + the m2 ANOMALY (MARIA Vipavc in the groom's column!). 1833: ${PREDHODNIK_1833_TOTAL} entries — the RESTART with the year HANDWRITTEN above the date (the 4th restart!).`,
        )}
      </p>

      {/* 16 blokov 10 dvigov — emerald */}
      <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300 [overflow-wrap:anywhere]">
          {t("★★★★★ 16 BLOKOV — 10 DVOGOV firstYear: ", "★★★★★ 16 BLOCKS — 10 firstYear LIFTS: ")}
          {t(
            `h8 1871→1831 (+40 = 2. največji dvig vseh časov za h22-41-P255!) · h46 +36 · h66 +36 (3. mesto TROJNO s h56!) · h35 +35 · h47 +31 · h42 +29[~] · h2 +27 · h48 +26 · h36 +25 · h49 +25 — ★★★★★ Šest-knjižni klub 23→31 (+8: h2/h8/h35/h36/h42/h46/h47/h48 — 2. največji skok!) + bothEra-poročna 26→34 + h35-×2 DVE DRUŽINI v 14 dneh + h66/h49 = 5 knjig BREZ 04455 (poročni vrzeli!). Korpus ${PREDHODNIK_258_KORPUS.vitalsTotal} vitalov / 01738 = ${PREDHODNIK_258_KORPUS.byBook01738} blokov / leta 1828–1833+1873!`,
            `h8 1871→1831 (+40 = the 2nd-largest lift ever after h22-41!) · h46 +36 · h66 +36 (the triple 3rd place!) · h35 +35 · h47 +31 · h42 +29[~] · h2 +27 · h48 +26 · h36 +25 · h49 +25 — ★★★★★ The six-book club 23→31 (+8 — the 2nd-largest jump!) + the marriage both-era 26→34 + h35 TWICE two families in 14 days + h66/h49 five books WITHOUT 04455 (marriage gaps!). The corpus ${PREDHODNIK_258_KORPUS.vitalsTotal} vitals / 01738 = ${PREDHODNIK_258_KORPUS.byBook01738} blocks / the years 1828–1833+1873!`,
          )}
        </p>
      </div>

      {/* ★★★★★★ PEZDIRC-h50 — primary card */}
      <div className="mt-4 rounded-lg border border-primary/50 bg-primary/10 p-4">
        <p className="text-sm font-medium [overflow-wrap:anywhere]">
          {t(
            "★★★★★★ NIT PEZDIRC-h50 NADGRADNJA (3 VRSTICE — 42 LET!): 1831 Georg PESDIRZ-h50 (P257) + 1833 Johann PESDIRZ-h50 (★ TRIPLE črko-za-črko 'P-e-s-d-i-r-z' — row+duel+region! [~Petroviz zavrnjen]) = ★ DVA SINA ISTEGA OČETA MARCA (oba 21 let!) + priča AND. PEZDIRC-1831 (m14 — 5. vrstica družine: ženin + 2 nevesti + ANOMALIJA + PRIČA!) + 1873 Marcus PEGDIRE-h50 (P251!) — ISTA DRUŽINA 1831–1873! · MILEK-h22 DOMNEVA POTRJENA: 1830 Anna + 1832 Johann MILEK (oče Johann, duel-'k'!) = brat in sestra — h22 4 bloki v 5 letih (1828/29/30/32!) · KRIŽAN-KONGLOMERAT: 1831-h3 + 1832-h36 + 1832-h66 (★ KRIŽAN×KRIŽAN!) + 1873-h63 = 4 hiše + HRIŽAN-h62-ŠIV!",
            "★★★★★★ THE PEZDIRC h50 UPGRADE (3 ROWS — 42 YEARS!): the 1831 Georg + the 1833 Johann PESDIRZ (★ TRIPLE letter-by-letter 'P-e-s-d-i-r-z'!) = ★ TWO SONS OF THE SAME FATHER MARCO (both 21!) + the witness AND. PEZDIRC-1831 (the 5th row of the family!) + the 1873 Marcus PEGDIRE — THE SAME FAMILY 1831–1873! · THE MILEK h22 HYPOTHESIS CONFIRMED: the 1830 Anna + the 1832 Johann (both children of Johann!) = brother and sister — h22 4 blocks in 5 years! · THE KRIŽAN CONGLOMERATE: 1831-h3 + 1832-h36 + 1832-h66 (★ A KRIŽAN MARRIES A KRIŽAN!) + 1873-h63 = 4 houses + the h62 seam!",
          )}
        </p>
      </div>

      {/* 1831-konec timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("1831-konec (m14–m24 — čez mejo strani!)", "The 1831-end (m14–m24 — across the page boundary!)")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice 1831-konca", "The rows of the 1831-end")}>
          {e1831k.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            const isBaron = e.h === "BARON";
            return (
              <div key={`c${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : isBaron ? "border-violet-500 bg-violet-500/20 text-violet-700 dark:text-violet-300" : e.x ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-primary/50 bg-primary/10 text-primary"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isBaron ? "Aloys-BARON!" : isDouble ? e.h.replace("·", "×h").replace("★", "!") : `h${e.h}`) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 1832 timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("Leto 1832 (m1–m23 — 9 porok na prestopni dan!)", "The year 1832 (m1–m23 — 9 weddings on the leap day!)")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice leta 1832", "The rows of 1832")}>
          {e1832.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            const isAnom = e.h === "ANOM.";
            const isCro = e.h === "CRO";
            return (
              <div key={`d${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isAnom ? "border-amber-500 bg-amber-500/20 text-amber-700 dark:text-amber-300" : isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : isCro ? "border-violet-500 bg-violet-500/20 text-violet-700 dark:text-violet-300" : e.x ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : e.h ? "border-primary/50 bg-primary/10 text-primary" : "border-dashed border-muted-foreground/40 text-muted-foreground"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isAnom ? "MARIA-VIPAVC!" : isCro ? "Saloka-CRO!" : isDouble ? e.h.replace("·", "×h").replace("★", "!") : `h${e.h}`) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 1833 timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("Leto 1833-začetek (m1–m6 — restart s strani P259!)", "The 1833-start (m1–m6 — the restart continues on P259!)")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice leta 1833", "The rows of 1833")}>
          {e1833.map((e, i) => {
            const isPesdirz = (e.h || "").includes("50");
            return (
              <div key={`f${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isPesdirz ? "border-primary bg-primary/20 text-primary" : e.x ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-primary/50 bg-primary/10 text-primary"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isPesdirz ? "PESDIRZ×Himiz!" : `h${e.h}`) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* STRUNE + NITI + KRAJI */}
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-lg border bg-accent/40 p-4">
          <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_1831K_STRUNA.si, PREDHODNIK_1831K_STRUNA.en)}</p>
        </div>
        <div className="min-w-0 rounded-lg border bg-accent/40 p-4">
          <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_1832_STRUNA.si, PREDHODNIK_1832_STRUNA.en)}</p>
        </div>
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-lg border border-primary/40 bg-primary/5 p-4">
          <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_258_NITI.si, PREDHODNIK_258_NITI.en)}</p>
        </div>
        <div className="min-w-0 rounded-lg border bg-accent/40 p-4">
          <p className="text-sm [overflow-wrap:anywhere]">{t(PREDHODNIK_258_KRAJI.si, PREDHODNIK_258_KRAJI.en)}</p>
        </div>
      </div>
      <p className="mt-2 text-xs text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
        {t(
          "★★★★★ RESTART-1833 (s10-spodaj): letnica '1833' ROKOPISNO nad datumom prve vrstice ([~3.|5.] Febr-DUEL 2:2!) — 4. restart notranjosti (1830/1831/1833 + 1873!). [~X-OPEN]: Mercina-3-variant · [~24.|2.]-Juli · [~1.|13.]-Nov-BARON · MARIA/Marino-m2/m3 · Griblje|Smrečje-h42 · Kreuz|Kraplje · Himiz|Simig-Šimič. P259+: 1833-nadaljevanje (s11 = Pag. 19!)",
          "★★★★★ THE 1833-RESTART: the year '1833' HANDWRITTEN above the first date — the 4th restart of the interior! [~X-OPEN]: the garble battery. P259+: the 1833 continuation (s11 = Pag. 19!)",
        )}
      </p>
    </div>
  );
}

function Notranjost01738Leto1833_1834() {
  const { t } = useLang();
  const e1833n: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "7", d: "6. 2.", h: "13·14", x: true },
    { m: "8", d: "6. 2. d°", h: "53·24★" },
    { m: "9", d: "6. 2. d°", h: "31·14", x: true },
    { m: "10", d: "6. 2. d°", h: "2·22", x: true },
    { m: "11", d: "6. 2. d°", h: "10·35", x: true },
    { m: "12", d: "6. 2. d°", h: "[~]·3", x: true },
    { m: "13", d: "6. 2.", h: "13·10", x: true },
    { m: "14", d: "6. 2. d°", h: "5·9", x: true },
    { m: "15", d: "13. 2.", h: "32·29", x: true },
    { m: "16", d: "13. 2. d°", h: "18·20", x: true },
    { m: "17", d: "13. 2. d°", h: "20·26", x: true },
    { m: "18", d: "13. 2. d°", h: "26·16", x: true },
    { m: "19", d: "13. 2.", h: "21·20", x: true },
    { m: "20", d: "19. 2.", h: "13·10", x: true },
    { m: "21", d: "19. 2. d°", h: "18·10", x: true },
    { m: "22", d: "21. 4.", h: "GROS", x: true },
    { m: "23", d: "5. 5.", h: "34·18", x: true },
    { m: "24", d: "19. 10.", h: "60★·21" },
    { m: "25", d: "27. 11.", h: "28★·22" },
  ];
  const e1834: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "1", d: "22. 1.", h: "5·3", x: true },
    { m: "2", d: "22. 1. d°", h: "11·2", x: true },
    { m: "3", d: "29. 1.", h: "28·30", x: true },
    { m: "4", d: "29. 1. d°", h: "11·27", x: true },
    { m: "5", d: "29. 1. d°", h: "15·6", x: true },
    { m: "6", d: "29. 1. d°", h: "23·11", x: true },
    { m: "7", d: "5. 2.", h: "2·8", x: true },
    { m: "8", d: "5. 2.", h: "32·23", x: true },
    { m: "9", d: "5. 2.", h: "17·22", x: true },
    { m: "10", d: "5. 2. d°", h: "18·19", x: true },
    { m: "11", d: "5. 2. d°", h: "24·32", x: true },
    { m: "12", d: "5. 2. d°", h: "68·51★" },
    { m: "13", d: "5. 2. d°", h: "8·11", x: true },
    { m: "14", d: "9. 2.", h: "6·13", x: true },
    { m: "15", d: "10. 2.", h: "26·10", x: true },
    { m: "16", d: "10. 2. d°", h: "13·34", x: true },
    { m: "17", d: "10. 2. d°", h: "13·29", x: true },
  ];
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpenCheck className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Notranjost knjige 01738: 1833-konec + 1834-začetek (19 + 17 vpisov — 13 porok na 6. 2. 1833 = rekord!)",
          "The interior of the book 01738: the 1833-end + the 1834-start (19 + 17 entries — 13 weddings on Feb 6 1833 = the record!)",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground [overflow-wrap:anywhere]">
        {t(
          "1833-NADALJEVANJE (s11+s12 = Pag. 19/21 — foliacija 2·sken−3 potrjena ×6!): kaskada 6. Febr se nadaljuje — skupaj ★ 13 POROK NA 6. 2. 1833 (novi rekord korpusa, prej 9 na prestopni dan 29. 2. 1832!) + 13. 2. ×5 + leto 1833 = 25 vpisov (največje leto notranjosti!). ★ ROBNO ŠTEVILČENJE se začne z rob=1 (27. 11. 1833) in teče ZVEZNO ČEZ MEJO LETA do rob=18 (10. 2. 1834)! Datumski duel s13 (rob 9–14: [~5.|9.]?) je RAZREŠEN z 4×-povečanim stolpcem datumov: VSE PETICE — 5. Febr 1834 ×7 = 2. množični dan 1834! 1834-RESTART (s12: 22. Jän — duel [22.|27.] RAZREŠEN '22.' — 5. restart!) + 29. Jän ×4 + KOKANIČ-brata + VDOVA-Klobučar-2. poroka v 9 mesecih — nadaljevanje na s14 (P260!). Metoda P259: agent-vizija (Read-tool) pri VLM-kvoti 0 — 8 povečav (zoom A–I) + ravnila seq13 + datumski stolpec 4×.",
          "The 1833-CONTINUATION (s11+s12 = Pag. 19/21 — the foliation 2·scan−3 confirmed ×6!): the Feb-6 cascade continues — ★ 13 WEDDINGS ON FEB 6 1833 altogether (the new corpus record, before 9 on the leap day Feb 29 1832!) + Feb 13 ×5 + the year 1833 = 25 entries (the largest interior year!). ★ THE MARGIN NUMBERING starts with margin=1 (Nov 27 1833) and runs CONTINUOUSLY ACROSS THE YEAR BOUNDARY to margin=18 (Feb 10 1834)! The s13 date duel (margins 9–14: 5-or-9?) is RESOLVED by a 4×-enlarged date column: ALL FIVES — Feb 5 1834 ×7 = the 2nd mass day of 1834! The 1834-RESTART (s12: Jan 22 — the duel [22.|27.] RESOLVED '22.' — the 5th restart!) + Jan 29 ×4 + the KOKANIČ brothers + the WIDOW-Klobučar's 2nd marriage within 9 months — continues on s14 (P260!). The P259 method: agent vision (the Read tool) at VLM-quota-0 — 8 zoom batches (A–I) + seq13 rulers + the 4× date column.",
        )}
      </p>

      {/* 6 blokov 6 dvigov — emerald */}
      <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300 [overflow-wrap:anywhere]">
          {t("★★★★★ 6 NOVIH BLOKOV — 6 DVOGOV firstYear: ", "★★★★★ 6 NEW BLOCKS — 6 firstYear LIFTS: ")}
          {t(
            `h51 1867→1834 (+33 = NAJVEČJI dvig P259!) · h28 1865→1833 (+32 — napoved-'dvig-32'-iz-prereconcile-IZPOLNJENA!) · h53 1863→1833 (+30!) · h68 1861→1834 (+27!) · h24 1859→1833 (+26!) · h60 1857→1833 (+24!) — ★★★★★ Šest-knjižni klub 31→34 (+3: h24/h53/h60; h68/h51 pet-knjižna brez 04105!) + bothEra-poročna 34→39 + 5 hiš dobi 01738 prvič! Korpus ${PREDHODNIK_1833N_BLOCKS.vitalsTotal} vitalov / 01738 = ${PREDHODNIK_1833N_BLOCKS.byBook01738} blokov / leta 1828–1834+1873!`,
            `h51 1867→1834 (+33 = THE-LARGEST-P259-LIFT!) · h28 1865→1833 (+32 — the-prereconcile-forecast-FULFILLED!) · h53 1863→1833 (+30!) · h68 1861→1834 (+27!) · h24 1859→1833 (+26!) · h60 1857→1833 (+24!) — ★★★★★ The six-book club 31→34 (+3!) + the marriage both-era 34→39 + 5 houses gain 01738 for the first time! The corpus ${PREDHODNIK_1833N_BLOCKS.vitalsTotal} vitals / 01738 = ${PREDHODNIK_1833N_BLOCKS.byBook01738} blocks / the years 1828–1834+1873!`,
          )}
        </p>
      </div>

      {/* ★★★★★★ ŠIMIČ + KRIŽAN-grozd — primary card */}
      <div className="mt-4 rounded-lg border border-primary/50 bg-primary/10 p-4">
        <p className="text-sm font-medium [overflow-wrap:anywhere]">
          {t(
            "★★★★★★ ŠIMIČ-NIT 1:1 POTRJENA: m24-1833 ženin Georg SCHIMIG (59 let — duel 'S-h-i-m-i-g' jasno; hint '39' napačen!) + mati Maria SHMIG (isto garble!) — P258-kandidata h56 '[~Simig]' + h49 '[~Himiz]' dobita 1:1 referenco! · KRIŽAN-GROZD m25-1833: mata ženina Catharina KRISCHAN + mata neveste Maria KRISCHAN + priči Georg × Nicolaus KRISCHAN = 4× KRIŽAN V ENI VRSTICI → KONGLOMERAT 5. GRIBLJE-HIŠA (h3+h36+h66+h63+h28!) + HRIŽAN-h62 = 6 hiš istega korena! · BRING-nit: m8-nevesta Maria BRING-h24 ↔ m25-ženin Georg BRING-h28 (2 BRING-vpisa v 1 letu!) · PESDIRZ-isto-dnevna nit: 6. 2. 1833 = 4 GRIBLJE-HIŠE (h50×h49 Pag. 17 + h53×h24 Pag. 19!) · VDOVA-DVOJNA-POROKA: Barbara Movin geb. KLEBUTSCHAR = ISTA oseba kot m23-nevesta-maj-1833 — vdovela in se ponovno poročila v 9 mesecih (10. 2. 1834, h13×h34!) — REDKA nit!",
            "★★★★★★ THE ŠIMIČ THREAD CONFIRMED 1:1: the m24-1833 groom Georg SCHIMIG (59 — the duel 'S-h-i-m-i-g' clear; the hint '39' wrong!) + mother Maria SHMIG (the same garble!) — the P258 candidates h56/h49 now have a 1:1 reference! · THE KRIŽAN CLUSTER m25: 4× KRISCHAN IN ONE ROW (both mothers + both witnesses!) → the CONGLOMERATE's 5th GRIBLJE-HOUSE (h3+h36+h66+h63+h28!) + Hrižan-h62 = 6 houses of the root! · THE BRING THREAD: the m8-bride Maria BRING-h24 ↔ the m25-groom Georg BRING-h28! · THE PESDIRZ SAME-DAY THREAD: Feb 6 1833 = 4 GRIBLJE HOUSES! · THE WIDOW DOUBLE MARRIAGE: Barbara Movin geb. KLEBUTSCHAR = the SAME person as the m23-May-1833 bride — widowed and remarried within 9 months — a RARE thread!",
          )}
        </p>
      </div>

      {/* e1833n timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("1833-konec (m7–m25 — skupaj 13 porok na 6. 2. 1833 = REKORD! + rob 1)", "The 1833-end (m7–m25 — 13 weddings on Feb 6 1833 altogether = the record! + margin 1)")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice e1833n", "The rows of e1833n")}>
          {e1833n.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            const isViolet = e.h === "BARON" || e.h === "CRO" || e.h === "GROS";
            return (
              <div key={`g-${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : isViolet ? "border-violet-500 bg-violet-500/20 text-violet-700 dark:text-violet-300" : e.x ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-primary/50 bg-primary/10 text-primary"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isDouble ? e.h.replace("·", "×h").replace("★", "!") : e.h) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {/* e1834 timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("Leto 1834 (m1–m17 — restart 22. Jän [duel-RAZREŠEN] + 5. Febr ×7 [duel-RAZREŠEN 4×-dcol])", "The year 1834 (m1–m17 — the restart Jan 22 [duel-RESOLVED] + Feb 5 ×7 [duel-RESOLVED 4×-dcol])")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice e1834", "The rows of e1834")}>
          {e1834.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            const isViolet = e.h === "BARON" || e.h === "CRO" || e.h === "GROS";
            return (
              <div key={`h-${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : isViolet ? "border-violet-500 bg-violet-500/20 text-violet-700 dark:text-violet-300" : e.x ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-primary/50 bg-primary/10 text-primary"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isDouble ? e.h.replace("·", "×h").replace("★", "!") : e.h) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* KRAJI — secondary card */}
      <div className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4">
        <p className="text-sm font-medium text-amber-700 dark:text-amber-300 [overflow-wrap:anywhere]">
          {t(
            "★★★ KRAJI-P259: GROSUPLJE (m22-1833, obe hiši '1' — NAJBOLJ ODDALJENA VAS korpusa, ~Ljubljanska [~X-OPEN]!) + ŠKRILJE (2. omemba!) + MLAKE (2.!) + BORŠT ×2 (KOKANIČ-brata, isti oče Nicolaus!) + KRAFING ×4 + SEMELJ ×4 + DOBRAVLJE ×4 + GRADAG ×2 + 25 garble-vasi [~X-OPEN]. Duhovnika: 'Georg [~Kraphoniz?] Parochus' (župnik — 4 podpisa) + 'Joseph [~Kepanyhigh?] Capell.' (kaplan — velika pompa)!",
            "★★★ THE-P259-VILLAGES: GROSUPLJE (m22-1833, both houses '1' — THE MOST DISTANT village of the corpus! [~X-OPEN]) + ŠKRILJE (the 2nd mention!) + MLAKE (2nd!) + BORŠT ×2 (the KOKANIČ brothers, same father!) + KRAFING ×4 + SEMELJ ×4 + DOBRAVLJE ×4 + GRADAG ×2 + 25 garble-villages [~X-OPEN]. The priests: 'Georg [~Kraphoniz?] Parochus' (the parish priest — 4 signatures) + 'Joseph [~Kepanyhigh?] Capell.' (the chaplain — the big flourish)!",
          )}
        </p>
      </div>
      <p className="mt-2 text-xs text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
        {t(
          "★★★★★ Datumska dueli: [~19.|12.]-Febr-m20 · [~19.|10.|26.]-Oct-m24 · [~22.|27.]-Jän-1834 · [~5.|8.]-Febr-rob8 (post-1834-začne-12.2. — koledar-ne-odloča!). P260+: 1834-nadaljevanje (s14 = Pag. 25!).",
          "★★★★★ The date duels: [~19.|12.]-Feb-m20 · [~19.|10.|26.]-Oct-m24 · [~22.|27.]-Jan-1834 · [~5.|8.]-Feb-rob8 (Lent-1834-starts-12.2.-calendar-neutral!). P260+: the 1834 continuation (s14 = Pag. 25!).",
        )}
      </p>
    </div>
  );
}

function Notranjost01738Leto1835_1836() {
  const { t } = useLang();
  const e1834n: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "19", d: "16. 4. 1834", x: true },
    { m: "20", d: "30. 7. 1834", x: true },
    { m: "R", d: "26. 11. 1834", x: true },
    { m: "2", d: "11. 2. 1835", x: true },
    { m: "3", d: "11. 2. d°", x: true },
    { m: "4", d: "12. 2.", x: true },
    { m: "5", d: "12. 2. d°", x: true },
    { m: "6", d: "13. 2.", x: true },
    { m: "7", d: "14. 2.", x: true },
    { m: "8", d: "15. 2.", x: true },
    { m: "9", d: "17. 2.", x: true },
    { m: "10", d: "18. 2. 1835", x: true },
  ];
  const e1835: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "11", d: "25. 2.", x: true },
    { m: "12", d: "25. 2. d°", x: true },
    { m: "13", d: "25. 2. d°", x: true },
    { m: "14", d: "1. 3.", h: "4★" },
    { m: "15", d: "28. 7.", h: "6★" },
    { m: "16", d: "20. 8.", x: true },
    { m: "17", d: "13. 10.", x: true },
    { m: "18", d: "21. 10.", x: true },
    { m: "19", d: "18. 11. 1835", x: true },
    { m: "1", d: "27. 2. 1836", x: true },
    { m: "2", d: "27. 2. d°", x: true },
    { m: "3", d: "27. 2. d°", x: true },
  ];
  const e1836: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "4", d: "27. 2.", x: true },
    { m: "5", d: "27. 2. d°", x: true },
    { m: "6", d: "10. dt°", h: "9·63★" },
    { m: "7", d: "10. dt°", h: "63·9★" },
    { m: "8", d: "10. dt°", x: true },
    { m: "9", d: "10. dt°", x: true },
    { m: "10", d: "10. dt°", x: true },
    { m: "11", d: "10. dt°", x: true },
    { m: "12", d: "10. dt°", x: true },
    { m: "13", d: "18. dt°", x: true },
  ];
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpenCheck className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Notranjost knjige 01738: 1834-konec + 1835 + 1836-restart (3 + 18 + 13 vpisov — h4 DVIG 39 = nov absolutni rekord korpusa!)",
          "The interior of the book 01738: the 1834-end + 1835 + the 1836-restart (3 + 18 + 13 entries — the h4 LIFT 39 = the new absolute corpus record!)",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground [overflow-wrap:anywhere]">
        {t(
          "★★★ ŠTEVILČENJE = SERIJE PONOVNIH ZAČETKOV: (A) rob 19/20 (16. 4. + 30. 7. 1834) NADALJUJE P259-serijo (rob 1 = 27. 11. 1833!) + (B) RESTART 1 = 26. NOVEMBER 1834 → 18. 11. 1835 = PASTORALNO LETNO Nov→Nov + (C) 1. VELIKA GLAVA '1836' PRED vrstico 1 (s15 — z okraskom! 27. Februar, NE januar! prehod na koledarsko leto — vzorec 04455-1882!) = prva velika glava v notranjosti 01738! Foliacija 'Pag = 2·sken−3' ×3 (25/26 + 27/28 + 29/30) = serija 13/13 notranjosti. m1-'27ten Februar' KOREKCIJA (prej '27. Januar' — zoom!). Metoda: agent-vizija pri kvoti 0 — 3 polne strani + 40+ kropov + letterform-forenzika.",
          "★★★ THE NUMBERING = A SERIES OF RESTARTS: (A) margins 19/20 (Apr 16 + Jul 30 1834) CONTINUE the P259-series (margin 1 = Nov 27 1833!) + (B) RESTART 1 = NOVEMBER 26 1834 → Nov 18 1835 = the PASTORAL YEAR Nov→Nov + (C) the 1st LARGE HEADING '1836' BEFORE row 1 (s15 — with an ornament! Feb 27, NOT January! the transition to the calendar year — the 04455-1882 pattern!) = the first large heading in the 01738 interior! The foliation 'Pag = 2·scan−3' ×3 (25/26 + 27/28 + 29/30) = the series 13/13 of the interior. The m1-'27ten Februar' CORRECTION (before '27. Januar' — zoom!). The method: agent vision at quota 0 — 3 full pages + 40+ crops + letterform forensics.",
        )}
      </p>

      {/* 4 bloki 4 dvigi — emerald */}
      <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300 [overflow-wrap:anywhere]">
          {t("★★★★★ 4 NOVI BLOKI — 4 DVOGI (h4-39 = NOV ABSOLUTNI REKORD!): ", "★★★★★ 4 NEW BLOCKS — 4 LIFTS (the h4-39 = THE NEW ABSOLUTE RECORD!): ")}
          {t(
            `h4 1874→1835 (+39 = NOV-ABSOLUTNI-REKORD-DVIGA-ČEZ-VSE-POROČNE-KNJIGE!-prej-h43-34-P250!-+ korpus-firstYear-1870→1835-span-36→71!) · h9 ~49 (kand. 1885→1836!-korpus-firstYear-1862→1836!) · h63 42 (KRIŽAN-NIT: 1836→04455-1878–1880!) · h6 2.-01738-blok (h6-1828 — najdaljši razpon 96 let ostaje!) — ★★★★★ Šest-knjižni klub 34→36 (+2: h4/h9 — oba 5→6 knjig!) + DUEL 63-vs-68 RAZREŠEN (letterform '3' ploska vez VS '8' dvojna lok — referenca '28' isto leto isto stran!). Korpus ${PREDHODNIK_183536_BLOCKS.vitalsTotal} vitalov / 01738 = ${PREDHODNIK_183536_BLOCKS.byBook01738} blokov / leta 1828–1836+1873!`,
            `h4 1874→1835 (+39 = THE-NEW-ABSOLUTE-LIFT-RECORD-ACROSS-ALL-MARRIAGE-BOOKS!-the-previous-h43-34-P250!-+ the-corpus-firstYear-1870→1835-span-36→71!) · h9 ~49 (cand. 1885→1836!) · h63 42 (THE-KRIŽAN-THREAD: 1836→04455-1878–1880!) · h6 the-2nd-01738-block (h6-1828 — the-longest-96-year-span stands!) — ★★★★★ The six-book club 34→36 (+2: h4/h9!) + THE-63-vs-68-DUEL-RESOLVED (the-letterform-'3'-flat-loop VS '8'-double-arch — the-'28'-age-reference-the-same-year-the-same-page!). The corpus ${PREDHODNIK_183536_BLOCKS.vitalsTotal} vitals / 01738 = ${PREDHODNIK_183536_BLOCKS.byBook01738} blocks / the years 1828–1836+1873!`,
          )}
        </p>
      </div>

      {/* ★★★★★★ SIBLING-SWAP — primary card */}
      <div className="mt-4 rounded-lg border border-primary/50 bg-primary/10 p-4">
        <p className="text-sm font-medium [overflow-wrap:anywhere]">
          {t(
            "★★★★★★ SIBLING-SWAP m6+m7: Peter ZAHOFZHIG (19, h9) × Maria KRIŽAN (19, h63) + Matthias KRIŽAN (28, h63) × Anna ZAHOFZHIG (20, h9) — brat+sestra × brat+sestra, ISTI DAN ('10. dt°'), ISTI PRIČI (Georg Krishan + Dorothea-[~Kolshan?] ×2!) = 1. TA VRSTA V 01738 (vzorec MOH×BRODARIČ-1877-P247 — 41 let prej!) → KRIŽAN-NIT 42 LET (1836 → 04455-1878 Anna HRIŽAN-P246 + 1879 Dorothea-P244 + 1880 Križan-Miklavčič-P243 — konglomerat 5 hiš + HRIŽAN-h62 = 6!) · ZAHOFZHIG-NIT ×4 čez 2 hiši in 2 knjigi (m15-h6-1835 ↔ m6/m7-h9-1836 ↔ 04455-m18-h13-1873 'JABOVŠIČ'!).",
            "★★★★★★ THE-SIBLING-SWAP-m6+m7: Peter ZAHOFZHIG (19, h9) × Maria KRIŽAN (19, h63) + Matthias KRIŽAN (28, h63) × Anna ZAHOFZHIG (20, h9) — brother+sister × brother+sister, THE SAME DAY ('10. dt°'), THE SAME WITNESSES (Georg Krishan + Dorothea-[~Kolshan?] ×2!) = the 1st OF THIS KIND IN 01738 (the MOH×BRODARIČ-1877-P247 pattern — 41 years earlier!) → THE-KRIŽAN-THREAD-42-YEARS (1836 → 04455-1878/1879/1880 — the conglomerate 5 houses + Hrižan-h62 = 6!) · THE-ZAHOFZHIG-THREAD ×4 across 2 houses and 2 books!",
          )}
        </p>
      </div>

      {/* e1834n timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("1834-konec (rob 19–20 nadaljevanje + RESTART 1 = 26. 11. 1834 + februar 1835)", "The 1834-end (margins 19–20 continuation + RESTART 1 = Nov 26 1834 + February 1835)")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice e1834n", "The rows of e1834n")}>
          {e1834n.map((e, i) => (
            <div key={`i-${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
              <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
              <span className="flex h-9 min-w-9 items-center justify-center rounded-full border border-dashed border-amber-500/60 bg-amber-500/10 px-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300">{e.m}</span>
              <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.h || ""}</span>
            </div>
          ))}
        </div>
      </div>
      {/* e1835 timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("Leto 1835 (margine 11–19 + VELIKA GLAVA '1836' + m1–m3 = 27. 2. ×3)", "The year 1835 (margins 11–19 + the LARGE HEADING '1836' + m1–m3 = Feb 27 ×3)")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice e1835", "The rows of e1835")}>
          {e1835.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            return (
              <div key={`j-${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : e.h ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : e.x ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-primary/50 bg-primary/10 text-primary"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isDouble ? e.h.replace("·", "×h").replace("★", "!") : e.h.replace("★", "!")) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {/* e1836 timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("Leto 1836 (m4–m13 — 27. 2. ×2 + '10. dt°' ×7 [duel!] + '18. dt°')", "The year 1836 (m4–m13 — Feb 27 ×2 + '10. dt°' ×7 [the duel!] + '18. dt°')")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice e1836", "The rows of e1836")}>
          {e1836.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            return (
              <div key={`k-${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : e.x ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-primary/50 bg-primary/10 text-primary"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isDouble ? e.h.replace("·", "×h").replace("★", "!") : e.h) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* KRAJI — secondary card */}
      <div className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4">
        <p className="text-sm font-medium text-amber-700 dark:text-amber-300 [overflow-wrap:anywhere]">
          {t(
            "★★★ KRAJI-P260: 'Gnarfstuß 1' (m14-ženin-TOLLER — garble [~X-OPEN]!) + 'Dragoffe 2' (m15-ženin-KLEMERG + s16-m4 — Gradac-vs-Dragatuš DUEL [X-OPEN]!) + 'Gerhüpe/Gerhviše' dedovščina-P259 (hiše 1/22/24!) + ANGEL ×3 se nadaljuje (s14-mati + s15-m18-Otok-2 + s16-m12-Gradac-11? — cf. P259-Dobravlje!) + KAMBIG ×2 (s14-r6 + s15-m13-Krasinec-30 — cf. 04455-h41-1881!).",
            "★★★ THE-P260-VILLAGES: 'Gnarfstuß 1' (the-m14-groom-TOLLER — garble [~X-OPEN]!) + 'Dragoffe 2' (the-m15-groom-KLEMERG + s16-m4 — the-Gradac-vs-Dragatuš DUEL [X-OPEN]!) + 'Gerhüpe/Gerhviše' the-P259-inheritance (houses 1/22/24!) + ANGEL ×3 continues + KAMBIG ×2 (cf. 04455-h41-1881!).",
          )}
        </p>
      </div>
      <p className="mt-2 text-xs text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
        {t(
          "★★★★★ X-OPEN ostanki: datum '10. dt°' ×7 (März|April|30.-Kurrent!) · m6-pripis '2' pod diagonalo (h9) · m13/m16-priimki-garble. P261+: s17+ = Pag. 31+ (1836-nadaljevanje) + duel-rešitev.",
          "★★★★★ The X-OPEN remains: the '10. dt°' date ×7 (Mar|Apr|30-the-cursive!) · the-m6-note '2' under the diagonal (h9) · garble-surnames. P261+: s17+ = Pag. 31+ (the 1836 continuation) + the duel-resolution.",
        )}
      </p>
    </div>
  );
}


function Notranjost01738Leto1836_1837() {
  const { t } = useLang();
  const e1836n: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "14", d: "13. 4. 1836", h: "20·39" },
    { m: "15", d: "16. 5. 1836", h: "61·7" },
    { m: "16", d: "8. 6. 1836", x: true },
    { m: "17", d: "26. 10. 1836", x: true },
  ];
  const eRestart: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "1", d: "1. 11. 1836", x: true },
    { m: "2", d: "1. im d°", h: "41·26" },
    { m: "3", d: "23. 1. 1837", h: "20·63" },
    { m: "4", d: "1. 2. 1837", x: true },
    { m: "5", d: "1. 6.? d°", x: true },
  ];
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpenCheck className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Notranjost knjige 01738: 1836-nadaljevanje + RESTART 1. november 1836 (4 + 5 vpisov — 8 blokov / 3 dvigi / PEZDIRC ×6!)",
          "The interior of the book 01738: the 1836-continuation + the RESTART of Nov 1 1836 (4 + 5 entries — 8 blocks / 3 lifts / PEZDIRC ×6!)",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground [overflow-wrap:anywhere]">
        {t(
          "★★★ RESTART (C) = 1. NOVEMBER 1836 ('1 im November 1836' — PASTORALNO LETNO Nov→Nov — 3. zaporedna restart-struktura: (A) 26. 11. 1834 P259/260 + (B) 27. 2. 1836 VELIKA GLAVA P260 + (C) 1. 11. 1836 P261!) — restart-m2 '1 im d°' = ISTI DAN (2 poroke 1. 11. 1836!) — serija teče v 1837 (m3 23. 1. 1837 + m4 1. 2. 1837 + m5 1. 6.? [duel Jun↔Jän!]). Foliacija 'Pag = 2·sken−3' (s17 = 31/32) = serija 14/14 notranjosti. Metoda: agent-vizija pri kvoti 0 — cela stran + margin-stolpec + 6 rezin + 35+ kropov + letterform-forenzika (B-loop vs Š-hook!).",
          "★★★ RESTART (C) = NOVEMBER 1 1836 ('1 im November 1836' — the PASTORAL YEAR Nov→Nov — the 3rd consecutive restart-structure!) — the restart-m2 '1 im d°' = THE SAME DAY (2 marriages Nov 1 1836!) — the series continues into 1837. The foliation 'Pag = 2·scan−3' (s17 = 31/32) = the series 14/14 of the interior. The method: agent vision at quota 0 — the full page + the margin column + 6 slices + 35+ crops + letterform forensics (the B-loop VS the Š-hook!).",
        )}
      </p>

      {/* 8 blokov 3 dvigi — emerald */}
      <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300 [overflow-wrap:anywhere]">
          {t("★★★★★★ 8 NOVIH BLOKOV — 3 DVIGI — 4 POLNA DVOJNA (ŠEST-KNJIŽNI KLUB 36→39!): ", "★★★★★★ 8 NEW BLOCKS — 3 LIFTS — 4 FULL DOUBLES (the six-book club 36→39!): ")}
          {t(
            `h39 1859→1836 (+23 — m14-nevesta-Anna-ŠHRING!-BRING×ŠHRING-endogamija!) · h41 1866→1836 (+30 — m2-ženin-Georg-PEZDIRIZ!-PEZDIRC-nit!) · h7 1867→1836 (+31 — m15-nevesta-Anna-STRAAAF!-nevestin-oče PRAZEN-pomišljaj!) · brez dviga: h20 +2 (m14-1836 + m3-1837!) · h61 (m15) · h26 (m2) · h63 (m3-1837-KRIŽAN!) — 4 POLNA DVOJNA: h20×h39 + h61×h7 + h41×h26 + h20×h63! — ★★★★★ Šest-knjižni klub 36→39 (+3: h7/h39/h41 — vsi 5→6 knjig!). Korpus ${PREDHODNIK_1836_37_BLOCKS.vitalsTotal} vitalov / 01738 = ${PREDHODNIK_1836_37_BLOCKS.byBook01738} blokov / leta 1828–1837+1873!`,
            `h39 1859→1836 (+23 — the-m14-bride-Anna-ŠHRING!-the-BRING×ŠHRING-endogamy!) · h41 1866→1836 (+30 — the-m2-groom-Georg-PEZDIRIZ!-the-PEZDIRC-thread!) · h7 1867→1836 (+31 — the-m15-bride-Anna-STRAAAF!-the-bride's-father-EMPTY!) · no-lift: h20 +2 · h61 · h26 · h63-1837-KRIŽAN! — 4 FULL DOUBLES: h20×h39 + h61×h7 + h41×h26 + h20×h63! — ★★★★★ The six-book club 36→39 (+3: h7/h39/h41 — all 5→6 books!). The corpus ${PREDHODNIK_1836_37_BLOCKS.vitalsTotal} vitals / 01738 = ${PREDHODNIK_1836_37_BLOCKS.byBook01738} blocks / the years 1828–1837+1873!`,
          )}
        </p>
      </div>

      {/* PEZDIRC ×6 — primary card */}
      <div className="mt-4 rounded-lg border border-primary/50 bg-primary/10 p-4">
        <p className="text-sm font-medium [overflow-wrap:anywhere]">
          {t(
            "★★★★★★ PEZDIRC ×6 NA S17: 2 ženina Georg ×2 (38, h41, 1836 + 32, Grafsing, 1837 = 2 GEORGA V 6 MESECIH — različna očeta Stanislaus/Johann — brata!) + očeta Stanislaus-PEZDIG + Johann-PEZDIRZ + priča Mathias-PEZDIRIZ + Mathias-PEZDING = 4 grafije v 1 skenu (Pezdiriz/Pezdig/Pezdirz/Pezding!) ↔ 04455-PEGDIRC ×49 v 13 letih (P252!) + ★★★★★ KRIŽAN-NIT 1837: m3-nevesta-Anna-KRIŠAN h63 (h63 = 3. 01738-blok — m1-1873 + m7-1836 + m3-1837! ↔ 04455-1878/1879/1880!) = NIT 43 LET + BRING ×4 + BRODARIČ 1837 (m4-Dorothea — vzorec P247 40 let prej!) + NOTIZEN-soglasja ×4 ('willigung' + m3-datirana 11. 11. 1836 — cf. P233-1880 'Gaveldzettel' 44 let prej!).",
            "★★★★★★ THE-PEZDIRC-×6 ON S17: 2 grooms Georg ×2 (38, h41, 1836 + 32, Grafsing, 1837 = TWO GEORGS IN 6 MONTHS — the different fathers Stanislaus/Johann — brothers!) + 2 fathers + 2 witness-Mathiases = 4 spellings in 1 scan (Pezdiriz/Pezdig/Pezdirz/Pezding!) ↔ 04455-PEGDIRC ×49 in 13 years (P252!) + ★★★★★ THE-KRIŽAN-THREAD-1837: the-m3-bride-Anna-h63 (the 3rd 01738-block! ↔ 04455-1878/1879/1880!) = the THREAD 43 YEARS + BRING ×4 + BRODARIČ 1837 (the-P247-pattern-40-years-earlier!) + the CONSENT-NOTICES ×4 ('willigung' + the-m3-dated Nov 11 1836 — cf. P233-1880 44 years earlier!).",
          )}
        </p>
      </div>

      {/* e1836n timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("1836-nadaljevanje (margine 14–17: April/Mai/Juni/Oktobar)", "The 1836-continuation (margins 14–17: Apr/May/Jun/Oct)")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice e1836n-P261", "The rows of e1836n-P261")}>
          {e1836n.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            return (
              <div key={`a-${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : e.x ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-primary/50 bg-primary/10 text-primary"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isDouble ? e.h.replace("·", "×h") : e.h) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {/* restart timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("RESTART 1. november 1836 (margine 1–5 — m2 ISTI DAN + 1837: Jän/Feb/Jun?)", "THE RESTART Nov 1 1836 (margins 1–5 — m2 the SAME DAY + 1837: Jan/Feb/Jun?)")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice restart-P261", "The rows of the restart-P261")}>
          {eRestart.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            return (
              <div key={`b-${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : e.x ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-primary/50 bg-primary/10 text-primary"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isDouble ? e.h.replace("·", "×h") : e.h) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* KRAJI — amber card */}
      <div className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4">
        <p className="text-sm font-medium text-amber-700 dark:text-amber-300 [overflow-wrap:anywhere]">
          {t(
            "★★★ KRAJI-P261: GRADAG 15 (= GRADAC! m17 — cf. P260-'Dragatz'-duel REŠITEV-kontekst!) + OLOK 24 × OLOK 19 (m1 — ISTA VAS 2 HIŠI [X-OPEN]!) + OLLUN 18 (m17) + GROFSING/GRAFSING (m16-32 + m4) + ŠČRUPP (m16) + POŠTOML 2 (m4) + POŠDRAL 28-Mala (m5) + DÖLENGE 46 (m5) [~vsi X-OPEN-garbles!].",
            "★★★ THE-P261-VILLAGES: GRADAG 15 (= Gradac! m17 — the-P260-'Dragatz'-duel-solution-context!) + OLOK 24 × OLOK 19 (m1 — THE SAME VILLAGE 2 HOUSES [X-OPEN]!) + OLLUN 18 (m17) + GROFSING/GRAFSING (m16-32 + m4) + ŠČRUPP (m16) + POŠTOML 2 (m4) + POŠDRAL 28-Mala (m5) + DÖLENGE 46 (m5) [~all-X-OPEN-garbles!].",
          )}
        </p>
      </div>
      <p className="mt-2 text-xs text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
        {t(
          "★★★★★ X-OPEN ostanki: m5-datum '1 Jun? d°' (Jun↔Jän-duel!) · m15-starost 25-vs-28 · m16/m17-duhovnika ('Hemsj in'/'Aemsj in') · m14-bride-2.-vrstica ('?urghad iz Güblad') · m3-'gabsamnn Kahofnigh' · m1-ženi-š-opis ('šluymunnižad' — schulmeister?) · vasi-garbles. Duhovniki 3: župnik Georg-[~Kraphovi(g/ž)?]-Parochus (P259-refined!) + Coop.-Gregor-Dolinšh[ek?]ff (m14/m1/m3/m4-Idem!) + 'Hemsj in'. P262+: s18+ = Pag. 33+ (1837-nadaljevanje — rezerva-md5 že na disku!).",
          "★★★★★ The X-OPEN remains: the-m5-date '1 Jun? d°' (the-Jun↔Jän-duel!) · the-m15-age 25-vs-28 · the-m16/m17-priests · the-m14-bride-2nd-line · the-m3-'gabsamnn Kahofnigh' · the-m1-groom-descriptor · the-village-garbles. The priests 3: the-parish-priest-Georg-[~Kraphovi(g/zh)?]-Parochus (the-P259-refined!) + the-Coop.-Gregor-Dolinšh[ek?]ff + 'Hemsj in'. P262+: s18+ = Pag. 33+ (the-1837-continuation — the-reserve-md5 already-on-disk!).",
        )}
      </p>
    </div>
  );
}

function Notranjost01738Leto1837_1838() {
  const { t } = useLang();
  const eProkl1: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "6", d: "1. Nov. 1837 prokl.", x: true },
    { m: "7", d: "1. Nov. 1837 prokl.", x: true },
    { m: "8", d: "1. Nov. 1837 prokl.", h: "63·31" },
    { m: "9", d: "1. Nov. 1837 prokl.", x: true },
  ];
  const eProkl2: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "10", d: "6. Nov. 1837 prokl.", h: "17" },
    { m: "11", d: "6. Nov. 1837 prokl.", x: true },
    { m: "12", d: "6. Nov. 1837 prokl.", x: true },
  ];
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpenCheck className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Notranjost knjige 01738: 1837-nadaljevanje (m6–m12) → poroke 1. februar 1838 (7 vpisov — 4 bloki / 2 dvigi / KRIŠAN ×4!)",
          "The interior of the book 01738: the 1837-continuation (m6–m12) → the marriages of Feb 1 1838 (7 entries — 4 blocks / 2 lifts / KRIŠAN ×4!)",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground [overflow-wrap:anywhere]">
        {t(
          "★★★ STRUKTURNO ODKRITJE: glavni datum ×7 vse '1. Februar' d° = POROKE 1. FEBRUAR 1838 (header '1837' = pastoralno leto 1837/38 Nov→Nov!) — zgornje mali annotacije = PROKLAMACIJE: m6–m9 '1-Nov' 1837 (×4) + m10–m12 '6-Nov' 1837 (×3) — RESTART (D) = 4. zaporedna restart-struktura (A) 26. 11. 1834 + (B) 27. 2. 1836 + (C) 1. 11. 1836 + (D) 1. 2. 1838! MNOŽIČNI DAN ×7 — vseh 7 porok na 1 dan! Foliacija 'Pag = 2·sken−3' (s18 = 33/34) = serija 15/15 notranjosti. Metoda: agent-vizija pri kvoti 0 — cela stran + margin + 6 rezin + 14 vrstičnih kropov + 42 celičnih zoomov + 7 datum-mega + 14 odločilnih mega ≈ 83 izrezkov!",
          "★★★ THE STRUCTURAL DISCOVERY: the main date ×7 all 'Feb 1' d° = THE MARRIAGES OF FEB 1 1838 (the header '1837' = the pastoral year 1837/38 Nov→Nov!) — the small annotations above = THE PROCLAMATIONS: m6–m9 'Nov-1' 1837 (×4) + m10–m12 'Nov-6' 1837 (×3) — THE RESTART (D) = the 4th consecutive restart-structure (A) Nov 26 1834 + (B) Feb 27 1836 + (C) Nov 1 1836 + (D) Feb 1 1838! THE MASS DAY ×7 — all 7 marriages on 1 day! The foliation 'Pag = 2·scan−3' (s18 = 33/34) = the series 15/15 of the interior. The method: agent vision at quota 0 — the full page + the margin + 6 slices + 14 row-crops + 42 cell-zooms + 7 date-megas + 14 decisive-megas ≈ 83 crops!",
        )}
      </p>

      {/* 4 bloki 2 dvigi — emerald */}
      <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300 [overflow-wrap:anywhere]">
          {t("★★★★★★ 4 NOVI BLOKI — 2 DVIGI — 1 POLNI DVOJNI (ŠEST-KNJIŽNI KLUB 39→41!): ", "★★★★★★ 4 NEW BLOCKS — 2 LIFTS — 1 FULL DOUBLE (the six-book club 39→41!): ")}
          {t(
            `h17 1875→1838 (+37 — m10-nevesta-Maria-KRAL!-2.-NAJVEČJI-DVIG-NOTRANJOSTI-po-h22-41-P255!-NOVA-01738-hiša!) · h31 1857→1838 (+19 — m8-nevesta-Anna-TILAH!-NOVA-01738-hiša!) · brez dviga: h36 (m6-nevesta-Anna-KRISCHAN-firstYear-1832-P258!) · h63 (m8-ženin-Johann-KRISCHAN-4.-01738-blok!) — POLNI DVOJNI m8 h63×h31 ALL-GRABLJE! — ★★★★★ Šest-knjižni klub 39→41 (+2: h17/h31 — vsi 5→6 knjig!). Korpus ${PREDHODNIK_1838_BLOCKS.vitalsTotal} vitalov / 01738 = ${PREDHODNIK_1838_BLOCKS.byBook01738} blokov / leta 1828–1838+1873 (11 let notranjosti!)`,
            `h17 1875→1838 (+37 — the-m10-bride-Maria-KRAL!-THE-2ND-LARGEST-INTERIOR-LIFT!-the-NEW-01738-house!) · h31 1857→1838 (+19 — the-m8-bride-Anna-TILAH!-the-NEW-01738-house!) · no-lift: h36 (m6-bride-Anna-KRISCHAN!) · h63 (m8-groom-Johann-KRISCHAN-the-4th-01738-block!) — THE FULL DOUBLE m8 h63×h31 ALL-GRABLJE! — ★★★★★ The six-book club 39→41 (+2: h17/h31 — both 5→6 books!). The corpus ${PREDHODNIK_1838_BLOCKS.vitalsTotal} vitals / 01738 = ${PREDHODNIK_1838_BLOCKS.byBook01738} blocks / the years 1828–1838+1873 (11 years of the interior!)`,
          )}
        </p>
      </div>

      {/* KRIŠAN ×4 — primary card */}
      <div className="mt-4 rounded-lg border border-primary/50 bg-primary/10 p-4">
        <p className="text-sm font-medium [overflow-wrap:anywhere]">
          {t(
            "★★★★★★ KRIŠAN-NIT ×4 NA S18: m6-ženin-Georg-KRISCHAN × m6-nevesta-Anna-KRISCHAN h36 (IST PRIIMEK × IST PRIIMEK = ENDOGAMIJA!) + m8-ženin-Johann-KRISCHAN h63 (20 l = NAJMLAJŠI 01738-ženin!) + m8-oče-Georg-KRISCHAN + m12-mat-Maria-KRISCHAN — ↔ KRIŽAN-konglomerat 5 hiš + HRIŽAN-h62 = 6 hiš istega korena (cf. h36-P258-Nicol-KRIŽAN-1832 + h63-P260-SIBLING-SWAP-1836 + h63-P261-m3-Anna-KRIŠAN-1837!) + ★★★★★ NOVI PRIMEKI ×9 (TILAH + BILIZHIGH + KAJSHA ×2-očeta-Joseph/Stephan + NAGEL + VIPSAUZ + PAPIGH + KRAL + SIMONIGH + HALZIGH — 9 novih priimkov v 1 skenu!) + URKUNDEN 1837 ×7 pred porokami (m12 '3.-Feb-1837' LEVŠJI od proklamacije — SMISELNO dispens prej!) + DUHOVNIKI 3 podpisnikov (Dolinšek-Coop. m6 IDEM-P261!).",
            "★★★★★★ THE-KRIŠAN-THREAD ×4 ON S18: the-m6-groom-Georg-KRISCHAN × the-m6-bride-Anna-KRISCHAN h36 (THE-SAME-SURNAME × THE-SAME-SURNAME = ENDOGAMY!) + the-m8-groom-Johann-KRISCHAN h63 (20 = THE-YOUNGEST-01738-groom!) + the-m8-father-Georg + the-m12-mother-Maria — ↔ the-KRIŽAN-conglomerate 5 houses + Hrižan-h62 = 6 houses-of-one-root + ★★★★★ THE-NEW-SURNAMES ×9 (9 new surnames in 1 scan!) + the-URKUNDEN-1837 ×7 before the marriages (the-m12-'Feb-3-1837'-EARLIER-than-the-proclamation — the-SMART-dispense-first!) + the-PRIESTS 3 signers (Dolinšek-Coop. m6 IDEM-P261!).",
          )}
        </p>
      </div>

      {/* prokl1 timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("Proklamacije 1. novembar 1837 (margine 6–9 — vse poroke 1. 2. 1838 d°)", "The proclamations of Nov 1 1837 (margins 6–9 — all marriages Feb 1 1838 d°)")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice prokl1-P262", "The rows of prokl1-P262")}>
          {eProkl1.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            return (
              <div key={`c-${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : e.x ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-primary/50 bg-primary/10 text-primary"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isDouble ? e.h.replace("·", "×h") : e.h) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {/* prokl2 timeline */}
      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("Proklamacije 6. novembar 1837 (margine 10–12 — vse poroke 1. 2. 1838 d°)", "The proclamations of Nov 6 1837 (margins 10–12 — all marriages Feb 1 1838 d°)")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice prokl2-P262", "The rows of prokl2-P262")}>
          {eProkl2.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            return (
              <div key={`d-${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : e.x ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-primary/50 bg-primary/10 text-primary"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isDouble ? e.h.replace("·", "×h") : e.h) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* KRAJI — amber card */}
      <div className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4">
        <p className="text-sm font-medium text-amber-700 dark:text-amber-300 [overflow-wrap:anywhere]">
          {t(
            "★★★ NOVE VASI ×7 P262 [~ALL-X-OPEN!]: '(Kris)ching 35' (m6-ženin) + HARVINJHA 11+5 (m7-ženin+nevesta — ISTA VAS 2 HIŠI!) + '(PREČRTAN) 31' (m9-ženin — PREČRTANA VAS forenzika!) + GERZHICH 33 (m10-ženin) + VRANOVICH 14+6 (m9 + m12 nevesti — ISTA VAS 2 HIŠI 1:1!) + KREASING 22 (m11-nevesta) + RUMPHANZ (m12-annot) + POZNAME: OLOK 2 (m11 — 3. OLOK-hiša!) + GRADAG 20 (m12 = GRADAC 2. vpis!) + GRABLJE ×4 hiše (h36/h63/h31/h17!).",
            "★★★ THE-NEW-VILLAGES ×7 P262 [~ALL-X-OPEN!]: '(Kris)ching-35' (m6) + HARVINJHA-11+5 (m7 — THE SAME VILLAGE 2 HOUSES!) + '(STRUCK-OUT)-31' (m9 — the struck-out-village forensics!) + GERZHICH-33 (m10) + VRANOVICH-14+6 (m9 + m12 — THE SAME VILLAGE 2 HOUSES 1:1!) + KREASING-22 (m11) + RUMPHANZ (m12) + the-known: OLOK-2 (m11 — the 3rd OLOK-house!) + GRADAG-20 (m12 = GRADAC the 2nd entry!) + GRABLJE ×4 houses (h36/h63/h31/h17!).",
          )}
        </p>
      </div>
      <p className="mt-2 text-xs text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
        {t(
          "★★★★★ X-OPEN ostanki: m6-dvovrstični datum ('1-Nov' gor + '1.-Februar' glavni!) · annotacije 'Raja/Zunglau' ×6 (gospodarja-kategorija?) · m8-priči 'Kruhar?' + 'Jahnepsigh?' · m7-mat 'Fampader/Štampahar' duel · m6-vas '(Kris)ching' + m10-vas 'Gerzhich' garbles · 'Sumat'-annotacija ×3 (m10/m11/m12!). Duhovniki 3 podpisnikov: Gregor-Dolinšek-Coop. (m6 — 1:1 IDEM P261!) + podpis 'Ivan'-valva (m7–m9) + podpis 'Georg-?' + '(K)erpay-ič' (m10–m12). P263+: s19+ = Pag. 35+ (1838-nadaljevanje m13+ — rezerva še ni na disku!).",
          "★★★★★ The X-OPEN remains: the-m6-double-line-date ('Nov-1' above + 'Feb-1' the main!) · the 'Raja/Zunglau' annotations ×6 (a landowner-category?) · the-m8-witnesses garbles · the-m7-mother 'Fampader/Štampahar' duel · the m6/m10 village garbles · the 'Sumat'-annotation ×3! The priests 3 signers: Gregor-Dolinšek-Coop. (m6 — 1:1 IDEM P261!) + the 'Ivan'-signature (m7–m9) + the 'Georg-?' + '(K)erpay-ič' (m10–m12). P263+: s19+ = Pag. 35+ (the-1838-continuation m13+ — the reserve not-yet-on-disk!).",
        )}
      </p>
    </div>
  );
}

function Notranjost01738Leto1837() {
  const { t } = useLang();
  const rows: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "12", d: "12. Jun. 1837", h: "DUP", x: true },
    { m: "14", d: "8. Maj 1837", h: "60·29" },
    { m: "15", d: "20. Jul. 1837", x: true },
    { m: "16", d: "4. Avg. 1837", x: true },
    { m: "17", d: "31. Avg. 1837", x: true },
    { m: "18", d: "11. Sep. 1837", h: "11·11" },
    { m: "1", d: "1. Feb. 1838|9", x: true },
    { m: "2", d: "4. Feb. 1838|9", x: true },
  ];
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpenCheck className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Notranjost knjige 01738: leto 1837 (m12–m18) + letni restart 1–2 (8 vpisov — 4 bloki / 1 dvig / h11 × h11!)",
          "The interior of the book 01738: the year 1837 (m12–m18) + the annual restart 1–2 (8 entries — 4 blocks / 1 lift / h11 × h11!)",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground [overflow-wrap:anywhere]">
        {t(
          "s19 = Pag. 35/36 (foliacija 'Pag = 2·sken−3' — serija 16/16 notranjosti!). Številčenje: 12 (DUP s s18 m12!) → 14 (13 manjka!) → 15–18 (zadnji 1837 = 11. september) → RESTART na 1 (1. februar) in 2 (4. februar) — letnica v celici 1838|1839 [X-OPEN: glif 8↔9, kronologija podpira 1839!]. Metoda: agent-vizija pri kvoti 0 — 14 izrezov (robovi + datumski stolpec ×3 + pasovi po 2 vrstici ×7 + letnici ×14 + desna stran ×3).",
          "s19 = Pag. 35/36 (the foliation 'Pag = 2·scan−3' — the 16/16 series of the interior!). The numbering: 12 (a DUP with s18 m12!) → 14 (13 missing!) → 15–18 (the last 1837 = Sep 11) → the RESTART at 1 (Feb 1) and 2 (Feb 4) — the year in the cell 1838|1839 [X-OPEN: the glyph 8↔9, the chronology favours 1839!]. The method: agent vision at quota 0 — 14 crops (margins + the date column ×3 + 2-row bands ×7 + the years ×14 + the right page ×3).",
        )}
      </p>

      <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300 [overflow-wrap:anywhere]">
          {t("★★★★★ 4 NOVI BLOKI — 1 DVIG — 2 POLNA DVOJNA (ŠEST-KNJIŽNI KLUB 41→42!): ", "★★★★★ 4 NEW BLOCKS — 1 LIFT — 2 FULL DOUBLES (the six-book club 41→42!): ")}
          {t(
            `h29 1859→1837 (+22 — m14-nevesta-Anna-MILEK-45-l-GRÜBLE-29!-NOVA-01738-hiša-5→6-knjig!) · brez dviga: h60 (m14-ženin-Georg-SIMIG/ŠIMIČ-62-l-=-isti-mož-kot-1833-59-l!-+3-v-4-letih = kronološka-kontrola-1:1!) · h11 ×2 (m18-ženin-Georg-Gerdofzhig + nevesta-Maria — OBA-GRÜBLE-11 = POLNI DVOJNI h11 × h11!) — POLNA DVOJNA: h60×h29 + h11×h11. Korpus ${PREDHODNIK_1837_BLOCKS.vitalsTotal} vitalov / 01738 = ${PREDHODNIK_1837_BLOCKS.byBook01738} blokov / leta 1828–1838+1873`,
            `h29 1859→1837 (+22 — the-m14-bride-Anna-MILEK-45-GRÜBLE-29!-the-NEW-01738-house-5→6-books!) · no-lift: h60 (m14-groom-Georg-SIMIG/ŠIMIČ-62-=-the-SAME-MAN-as-1833-59!-+3-in-4-years = the chronology check 1:1!) · h11 ×2 (m18-groom-Georg-Gerdofzhig + bride-Maria — BOTH-GRÜBLE-11 = the FULL DOUBLE h11 × h11!) — THE FULL DOUBLES: h60×h29 + h11×h11. The corpus ${PREDHODNIK_1837_BLOCKS.vitalsTotal} vitals / 01738 = ${PREDHODNIK_1837_BLOCKS.byBook01738} blocks / the years 1828–1838+1873`,
          )}
        </p>
      </div>

      <div className="mt-4 rounded-lg border border-primary/50 bg-primary/10 p-4">
        <p className="text-sm font-medium [overflow-wrap:anywhere]">
          {t(
            "★★★★★ ŠIMIČ kronološka kontrola 1:1 (1833 Georg SCHIMIG 59 l → 1837 Georg SIMIG 62 l — isti mož, +3 leta!) + MILEK-nit h29 1837→1874 = 37 let (P250 m16 h29!) + BRODARIČ-m15 (↔ P261 m4 1837 + P247 1877 MOH×BRODARIČ!) + JURJEFZHIG ×3 + PAPIČ/POPIČ ×3 + KLEPEC ×2 + ★★★ URKUNDEN: 6/8 'ohne Aufgebot' + Trauungsschein Molling 31. 8. 1837 (m17 — METLIKA!) + k.k. Trauungsschein Nr 21 dd. 1. 8. 1837 (m18 — vojaški!) + duhovniki 3 (Gregor Dolinšek Coop. + Georg [~Kraphovi(g/ž)] Pfarrer + [~Kampfi?]).",
            "★★★★★ The ŠIMIČ chronology check 1:1 (1833 Georg SCHIMIG 59 → 1837 Georg SIMIG 62 — the same man, +3 years!) + the MILEK thread h29 1837→1874 = 37 years (P250 m16 h29!) + the BRODARIČ-m15 (↔ P261 m4 1837 + P247 1877!) + JURJEFZHIG ×3 + PAPIČ/POPIČ ×3 + KLEPEC ×2 + ★★★ the URKUNDEN: 6/8 'ohne Aufgebot' + a Trauungsschein Molling Aug 31 1837 (m17 — METLIKA!) + a k.k. Trauungsschein No 21 dd. Aug 1 1837 (m18 — military!) + 3 priests (Gregor Dolinšek Coop. + Georg [~Kraphovi(g/ž)] Pfarrer + [~Kampfi?]).",
          )}
        </p>
      </div>

      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("Vrstice s19: 1837 (12–18) + restart 1838|1839 (1–2) — polna dvojna zelena", "The s19 rows: 1837 (12–18) + the restart 1838|1839 (1–2) — full doubles in green")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice s19-P263", "The rows of s19-P263")}>
          {rows.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            return (
              <div key={`p263-${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : e.x ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-primary/50 bg-primary/10 text-primary"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isDouble ? e.h.replace("·", " × h") : e.h) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4">
        <p className="text-sm font-medium text-amber-700 dark:text-amber-300 [overflow-wrap:anywhere]">
          {t(
            "★★★ KRAJI P263: GRÜBLE/GRIBLJE h60 + h29 + h11 ×2 (+ pripisi 'zu Grüblau dorf') · KRAFING h4/h7/h3/h22 · GRADAZ (GRADAC) h9/h15 · MOLLING (METLIKA) h59 + Trauungsschein · X-OPEN vasi: 'Krapisse?' 6 · 'Tribuche?' 46 · 'Dobrauj?' 10 · 'Gerzihje?' 3 · '(R)Haun?' 18 · 'Germ?' 27 · MLADOLETNA nevesta m1 (17 l, 'ohne Aufgebot').",
            "★★★ THE P263 VILLAGES: GRÜBLE/GRIBLJE h60 + h29 + h11 ×2 (+ the 'zu Grüblau dorf' notes) · KRAFING h4/h7/h3/h22 · GRADAZ (GRADAC) h9/h15 · MOLLING (METLIKA) h59 + the Trauungsschein · X-OPEN villages: 'Krapisse?' 6 · 'Tribuche?' 46 · 'Dobrauj?' 10 · 'Gerzihje?' 3 · '(R)Haun?' 18 · 'Germ?' 27 · an underage bride m1 (17, 'ohne Aufgebot').",
          )}
        </p>
      </div>
      <p className="mt-2 text-xs text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
        {t(
          "★★★★★ X-OPEN ostanki: letnica restarta 1838|1839 (glif 8↔9!) · 5 vasnih garbles · m12 'Krapisse 6' + m15 'Tribuche 46' + m18 nevesta 'Maria [~Kraz/Kral]' · P262 s18-letni-model (facts 1837 vs integracija 1838) ostaja odprt do človeške paleografske potrditve (issue #12). P264+: s20+ = Pag. 37+ (nadaljevanje m3+ — s20–s23 rezerve so že na disku!).",
          "★★★★★ The X-OPEN remains: the restart year 1838|1839 (the glyph 8↔9!) · 5 village garbles · the m12 'Krapisse 6' + the m15 'Tribuche 46' + the m18 bride 'Maria [~Kraz/Kral]' · the P262 s18 year-model (the facts 1837 vs the integration 1838) stays open until human palaeographic confirmation (issue #12). P264+: s20+ = Pag. 37+ (the m3+ continuation — the s20–s23 reserves are already on disk!).",
        )}
      </p>
    </div>
  );
}

function Notranjost01738Leto1838() {
  const { t } = useLang();
  const rows: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "3", d: "4. Feb. 1838", x: true },
    { m: "4", d: "11. Feb. 1838", x: true },
    { m: "5", d: "18. Feb. 1838", h: "4·4" },
    { m: "6", d: "25. Feb. 1838", h: "67·64" },
    { m: "1", d: "1. Nov. 1838", x: true },
    { m: "2", d: "2. Nov. 1838", h: "24" },
  ];
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpenCheck className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Notranjost knjige 01738: leto 1838 (s20 = Pag. 37/38) — 6 vpisov, 3 bloki, 2 dviga, polni dvojni Grüble × Grüble",
          "The interior of the book 01738: the year 1838 (s20 = Pag. 37/38) — 6 entries, 3 blocks, 2 lifts, a full double Grüble × Grüble",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground [overflow-wrap:anywhere]">
        {t(
          `★★★★★ STRUKTURNO: model pastoralnega leta nov→nov je POTRJEN (P262 hipoteza). Številčenje: 3–6 = 4./11./18./25. februar 1838 → RESTART 1–2 = 1./2. NOVEMBER 1838 = pastoralno leto 1839. »Letni restart« je torej novembrski — februar 1838 je le prvi vpis v letu (med 11. sep. 1837 in 1. feb. 1838 ni bilo porok: 5 mesecev praznine). S tem je REŠEN P263 X-OPEN ①: letnica na restart-vrsticah s19 je 1838 → hipoteza 1839 ZAVRŽENA. Foliacija 'Pag = 2·sken − 3' (s20 = 37/38) = serija 17/17 notranjosti. Metoda: agent-vizija pri kvoti 0 — 20 izrezov.`,
          `★★★★★ STRUCTURAL: the pastoral-year model Nov→Nov is CONFIRMED (the P262 hypothesis). The numbering: 3–6 = Feb 4/11/18/25 1838 → RESTART 1–2 = NOV 1/2 1838 = the pastoral year 1839. The »annual restart« is therefore November-based — Feb 1838 is merely the first entry of that year (no marriages between Sep 11 1837 and Feb 1 1838: a 5-month gap). This RESOLVES the P263 X-OPEN ①: the year on the s19 restart rows is 1838 → the 1839 hypothesis REJECTED. The foliation 'Pag = 2·scan−3' (s20 = 37/38) = the 17/17 series of the interior. The method: agent vision at quota 0 — 20 crops.`,
        )}
      </p>

      <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300 [overflow-wrap:anywhere]">
          {t("★★★★★ 3 GRIBLJE BLOKI — 2 DVIGA — 1 POLNI DVOJNI GRÜBLE × GRÜBLE: ", "★★★★★ 3 GRIBLJE BLOCKS — 2 LIFTS — 1 FULL DOUBLE GRÜBLE × GRÜBLE: ")}
          {t(
            `h67 (m6 — ženin Marcus [~Spring] 30 l, Grüble 67 · PRVI 01738-blok · dvig 1861→1838 ZA 23 LET, knjige 3→4) · h64 (m6 — nevesta Dorothea [~Thimig] 25 l, Grüble 64 · PRVI 01738-blok · dvig 1857→1838 ZA 19 LET · ŠEST-KNJIŽNI KLUB 42→43!) · h24 (m2, 2. nov. 1838 — ženin Marcus DRNIG 27 l, Grüble 24 · 2. 01738-blok · brez dviga, firstYear 1833 ostaja). Korpus ${PREDHODNIK_264_BLOKI.si.includes("h67") ? "2088" : "—"} vitalov / 01738 = 76 blokov / 48 hiš / leta 1828–1838 + 1873.`,
            `h67 (m6 — groom Marcus [~Spring] 30, Grüble 67 · the FIRST 01738 block · lift 1861→1838 BY 23 YEARS, books 3→4) · h64 (m6 — bride Dorothea [~Thimig] 25, Grüble 64 · the FIRST 01738 block · lift 1857→1838 BY 19 YEARS · the SIX-BOOK CLUB 42→43!) · h24 (m2, Nov 2 1838 — groom Marcus DRNIG 27, Grüble 24 · the 2nd 01738 block · no lift, firstYear 1833 remains). The corpus 2088 vitals / 01738 = 76 blocks / 48 houses / the years 1828–1838 + 1873.`,
          )}
        </p>
      </div>

      <div className="mt-4 rounded-lg border border-primary/50 bg-primary/10 p-4">
        <p className="text-sm font-medium [overflow-wrap:anywhere]">
          {t(
            "★★★★★ KRAL-nit ×3 se ZAKLEPA (m6 mati ženina Anna KRAL ↔ P262 m10 nevesta Maria KRAL ↔ P263 m18 »Maria [~Kraz/Kral]« — tri neodvisne omembe 1837–1838!) + ★★★★ JUREJEFZHIG ×4 (m6 mati neveste Katherina) + ★★★ KLEPEC ×3 (m4 mati Maria) + ★★★ KRIŽAN/KRISBAN (m5 ženin Johann + oče — Otok 4, izven Gribelj) + ★★★ DRNIG ×3 v eni vrstici (nova družina na h24) + ★★ DOLINŠEK (m2 — 4. zaporedna faza) + ★★ URKUNDEN: k.k. Consens vojaški »5. 8br 838« = 5. oktober 1838 (m1, k.k. 3te Jäger Compagnie) + Verbindungsschein 17. november 1838 (m2) + 2× »ohne Aufgebot«.",
            "★★★★★ The KRAL thread ×3 CLOSES (m6 the groom's mother Anna KRAL ↔ P262 m10 bride Maria KRAL ↔ P263 m18 »Maria [~Kraz/Kral]«!) + ★★★★ JUREJEFZHIG ×4 + ★★★ KLEPEC ×3 + ★★★ KRIŽAN/KRISBAN (m5 — Otok 4, outside Griblje) + ★★★ DRNIG ×3 in one row + ★★ DOLINŠEK (m2 — the 4th consecutive phase) + ★★ the URKUNDEN: a military k.k. Consens »5. 8br 838« = Oct 5 1838 (m1, k.k. 3te Jäger Compagnie) + a Verbindungsschein Nov 17 1838 (m2) + 2× »ohne Aufgebot«.",
          )}
        </p>
      </div>

      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("Vrstice s20: št. 3–6 (feb 1838) → restart 1–2 (nov 1838) — polna dvojna zelena", "The s20 rows: No 3–6 (Feb 1838) → the restart 1–2 (Nov 1838) — full doubles in green")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice s20-P264", "The rows of s20-P264")}>
          {rows.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            return (
              <div key={`p264-${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : e.x ? "border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-primary/50 bg-primary/10 text-primary"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isDouble ? `h${e.h.replace("·", " × h")}` : `h${e.h}`) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4">
        <p className="text-sm font-medium text-amber-700 dark:text-amber-300 [overflow-wrap:anywhere]">
          {t(
            "★★★ KRAJI P264: GRÜBLE h67 + h64 + h24 (vsi trije bloki!) · KRAFING ×4 (hiše 43/9/29 — najpogostejša vas skena, kanonično [X-OPEN]) · GRADAZ 17 (Gradac) · OTOK h4 × h4 (polni dvojni izven Gribelj!) · X-OPEN vasi: [~Jerlsche/Gerlsche] 17 · [~Dorscht] 20 · [~Fehirsche] 4 · X-OPEN priimki: [~Jelloschig/Sanofschighe] · [~Stichel Pille] · [~Hanefshingl] · [~Spring] · [~Thimig] · [~Butkov] · m5-nevesta 14|19.",
            "★★★ THE P264 VILLAGES: GRÜBLE h67 + h64 + h24 (all three blocks!) · KRAFING ×4 (houses 43/9/29) · GRADAZ 17 (Gradac) · OTOK h4 × h4 (a full double outside Griblje!) · X-OPEN villages: [~Jerlsche/Gerlsche] 17 · [~Dorscht] 20 · [~Fehirsche] 4 · X-OPEN surnames: [~Jelloschig/Sanofschighe] · [~Stichel Pille] · [~Hanefshingl] · [~Spring] · [~Thimig] · [~Butkov] · the m5 bride 14|19.",
          )}
        </p>
      </div>
      <p className="mt-2 text-xs text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
        {t(
          `X-OPEN ostanki: dnevna pripadnost št. 1/2 na s19 (št. 1 = 4. feb., št. 2 = 1. feb. — vrstni red ni kronološki) · pomen pripisa »in gulden« (×5 od 6 vrstic) · m4/m5/m6 nepodpisani duhovniki · P262 s18-letni model (P264 ga podpira: vsa leta 1837–1838 so v istem pastoralnem letu 1838). P265+: s21 = Pag. 39/40 (nadaljevanje pastoralnega leta 1839 — rezerve s21–s23 so že na disku).`,
          `X-OPEN remains: the day assignment of No 1/2 on s19 · the meaning of the »in gulden« note (×5 of 6 rows) · the unsigned priests of m4/m5/m6 · the P262 s18 year-model (P264 supports it: all of 1837–1838 sit in the same pastoral year 1838). P265+: s21 = Pag. 39/40 (the continuation of the pastoral year 1839 — the s21–s23 reserves are already on disk).`,
        )}
      </p>
    </div>
  );
}

function Notranjost01738Leto1839S22() {
  const { t } = useLang();
  const rows: { m: string; h?: string; x?: boolean }[] = [
    { m: "12", x: true },
    { m: "13", x: true },
    { m: "14", x: true },
    { m: "15", x: true },
    { m: "16", h: "55·67" },
    { m: "17", x: true },
    { m: "18", x: true },
    { m: "19", h: "67" },
    { m: "20", x: true },
  ];
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpenCheck className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Notranjost knjige 01738: leto 1839 (s22 = Pag. 41/42) — 9 vpisov 6. februarja 1839, Griblje samo 2 hiši, dvig 21 let",
          "The interior of the book 01738: the year 1839 (s22 = Pag. 41/42) — 9 entries on Feb 6 1839, Griblje in only 2 houses, a lift of 21 years",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground [overflow-wrap:anywhere]">
        {t(
          `★★★★★ VSI vpisi št. 12–20 so z istega dne: 6. FEBRUAR 1839 — to je DRUGI množični dan zapored (P265 je imel 8 porok 30. januarja 1839). ★★★ 6. februar se ponavlja: P259 je na 6. 2. 1833 zabeležil 13 parov, P266 na 6. 2. 1839 devet — isti dan v mesecu, šest let razlike. ★★ Griblje so na tej strani samo dve hiši, a zato toliko bolj zanimivi: h55 in h67. ★ Folacija Pag = 2·sken − 3; serija notranjosti je s tem skenom ZAKLJUČENA (19/19).`,
          `★★★★★ ALL entries No 12–20 are from one single day: FEB 6 1839 — the SECOND mass day in a row (P265 had 8 weddings on Jan 30 1839). ★★★ Feb 6 recurs: P259 recorded 13 couples on Feb 6 1833, P266 nine on Feb 6 1839 — same day of the month, six years apart. ★★ Griblje appears in only two houses on this page: h55 and h67. ★ Foliation Pag = 2·scan − 3; the interior series closes with this scan (19/19).`,
        )}
      </p>

      <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300 [overflow-wrap:anywhere]">
          {t("★★★★★ 3 GRIBLJE BLOKI — 1 POLNI DVOJNI — h67 DVAKRAT V ENEM DNEVU: ", "★★★★★ 3 GRIBLJE BLOCKS — 1 FULL DOUBLE — h67 TWICE IN ONE DAY: ")}
          {t(
            `h55 (št. 16 — ženin Peter [~Schimig/Šimič] 21 l, Grible 55 × nevesta Maria [~Poshek] 15 l, Grible 67 = POLNI DVOJNI! PRVI 01738-blok h55: dvig 1860→1839 ZA 21 LET, knjige 4→5, span 64→85) · h67 (št. 16 nevesta Maria 15 + št. 19 ženin Georg [~Poshed] 28, Grible 67 — ista hiša, dve poroki istega dne; tretji 01738-blok h67, firstYear 1838 ostaja). Starši neveste št. 16 in ženina št. 19 so ISTI (Georg [~Poshed] × Dorothea [~Friz]) — [X-OPEN]: brat in sestra iz h67, poročena istega dne?`,
            `h55 (No 16 — groom Peter [~Schimig] 21, Grible 55 × bride Maria [~Poshek] 15, Grible 67 = FULL DOUBLE! The FIRST 01738 block of h55: a lift 1860→1839 BY 21 YEARS, books 4→5, span 64→85) · h67 (No 16 bride Maria 15 + No 19 groom Georg [~Poshed] 28, Grible 67 — same house, two weddings the same day; the third 01738 block of h67, firstYear 1838 stays). The parents of the No 16 bride and the No 19 groom are THE SAME (Georg [~Poshed] × Dorothea [~Friz]) — [X-OPEN]: a brother and sister from h67 married the same day?`,
          )}
        </p>
      </div>

      <div className="mt-4 rounded-lg border border-primary/50 bg-primary/10 p-4">
        <p className="text-sm font-medium [overflow-wrap:anywhere]">
          {t(
            "★★★ SCHIMIG/ŠIMIČ ×3 čez dve strani: P265 št. 4 ženin Peter h29 + št. 5 nevesta Barbara h39 + P266 št. 16 ženin Peter h55 — najmočnejša gribeljska družina leta 1839. ★★ POSHED/POSHEK: nevestin oče št. 16 in ženin št. 19 sta oba Georg [~Poshed] iz h67. ★★ KRAL ×2 (št. 18 Johann 26 in št. 20 Georg 18, oba Koplje 9) — nadaljevanje niti iz P264. ★ JUREJEFZHIG se vrača (št. 17 nevesta Katherina 23, št. 15 mati Margareth).",
            "★★★ SCHIMIG ×3 across two pages: P265 No 4 groom Peter h29 + No 5 bride Barbara h39 + P266 No 16 groom Peter h55 — the strongest Griblje family of 1839. ★★ POSHED/POSHEK: the No 16 bride's father and the No 19 groom are both Georg [~Poshed] of h67. ★★ KRAL ×2 (No 18 Johann 26 and No 20 Georg 18, both Koplje 9) — the thread from P264 continues. ★ JUREJEFZHIG returns (No 17 bride Katherina 23, No 15 mother Margareth).",
          )}
        </p>
      </div>

      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("Vrstice s22: št. 12–20 — vse 6. februar 1839; gribeljske hiše označene", "The s22 rows: No 12–20 — all Feb 6 1839; Griblje houses marked")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice s22-P266", "The rows of s22-P266")}>
          {rows.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            return (
              <div key={`p266-${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>6. feb. 1839</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : e.h ? "border-primary/50 bg-primary/15 text-primary" : "border-border bg-muted/40 text-muted-foreground"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isDouble ? `h${e.h.replace("·", " × h")}` : `h${e.h}`) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
function Notranjost01738Leto1839() {
  const { t } = useLang();
  const rows: { m: string; d: string; h?: string; x?: boolean }[] = [
    { m: "3", d: "29. Jan. 1839", x: true },
    { m: "4", d: "30. Jan. 1839", h: "29·8" },
    { m: "5", d: "30. Jan. 1839", h: "8·39" },
    { m: "6", d: "30. Jan. 1839", h: "27" },
    { m: "8", d: "30. Jan. 1839", h: "52·29" },
    { m: "9", d: "30. Jan. 1839", h: "40·22" },
    { m: "10", d: "30. Jan. 1839", x: true },
    { m: "11", d: "30. Jan. 1839", x: true },
  ];
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpenCheck className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Notranjost knjige 01738: leto 1839 (s21 = Pag. 39/40) — 9 vpisov, 4 polni dvojni, 2 nova bloka, dvig 28 let",
          "The interior of the book 01738: the year 1839 (s21 = Pag. 39/40) — 9 entries, 4 full doubles, 2 new blocks, a lift of 28 years",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground [overflow-wrap:anywhere]">
        {t(
          `★★★★★ STRUKTURNO: pastoralno leto nov→nov PREŽIVI koledarsko mejo. Številčenje iz s20 (1–2 = 1./2. november 1838) teče naprej: 3 = 29. JÄNNER 1839, 4–11 = 30. JÄNNER 1839 — brez restarta 1. januarja. To je drugi neodvisni dokaz modela iz P264. ★★★ 30. januar 1839 = MNOŽIČNI DAN: 8 porok v enem dnevu (št. 4–11); le št. 3 je 29. januar. (Prvo pregledno branje je datume bralo kot »4.–11. februar« — pri 3,4× povečavi je mesec nedvoumno Jäner, pri 6× dnevni žig 30.tn; popravljeno.)`,
          `★★★★★ STRUCTURAL: the pastoral year Nov→Nov SURVIVES the calendar boundary. The numbering from s20 (1–2 = Nov 1/2 1838) continues: 3 = JAN 29 1839, 4–11 = JAN 30 1839 — with no restart on January 1. That is the second independent proof of the P264 model. ★★★ Jan 30 1839 = THE MASS DAY: 8 weddings in one day (No 4–11); only No 3 is January 29. (The first overview reading took the dates as »Feb 4–11« — at 3.4× the month is unambiguously Jäner, at 6× the day mark 30.tn; corrected.)`,
        )}
      </p>

      <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300 [overflow-wrap:anywhere]">
          {t("★★★★★ 9 GRIBLJE BLOKOV — 4 POLNI DVOJNI — 2 NOVA 01738-BLOKA: ", "★★★★★ 9 GRIBLJE BLOCKS — 4 FULL DOUBLES — 2 NEW 01738-BLOCKS: ")}
          {t(
            `h52 (št. 8 — ženin Johann [~Pödiz] 22 l, Grüble 52 · PRVI 01738-blok · dvig 1857→1839 ZA 18 LET, knjige 4→5) · h40 (št. 9 — ženin Nicolaus KOZALA 27 l, Grüble 40 · PRVI 01738-blok · dvig 1867→1839 ZA 28 LET — največji posamični dvig po P259 h51! · knjige 5→6 = ŠEST-KNJIŽNI KLUB 43→44) · polni dvojni: h29 × h8 (št. 4) · h8 × h39 (št. 5) · h52 × h29 (št. 8) · h40 × h22 (št. 9). h8 se v enem dnevu pojavi DVAKRAT — kot nevestina (št. 4, Anna 21) in kot ženinova hiša (št. 5, Michael 18) — različni osebi, ista hiša. Hkrati h29 dvakrat: ženin Peter (št. 4) in nevesta Katherina Milich (št. 8).`,
            `h52 (No 8 — groom Johann [~Pödiz] 22, Grüble 52 · the FIRST 01738 block · lift 1857→1839 BY 18 YEARS, books 4→5) · h40 (No 9 — groom Nicolaus KOZALA 27, Grüble 40 · the FIRST 01738 block · lift 1867→1839 BY 28 YEARS — the biggest single lift after P259 h51! · books 5→6 = the SIX-BOOK CLUB 43→44) · full doubles: h29 × h8 (No 4) · h8 × h39 (No 5) · h52 × h29 (No 8) · h40 × h22 (No 9). h8 appears TWICE in one day — as the bride's house (No 4, Anna 21) and as the groom's house (No 5, Michael 18). h29 also twice: groom Peter (No 4) and bride Katherina Milich (No 8).`,
          )}
        </p>
      </div>

      <div className="mt-4 rounded-lg border border-primary/50 bg-primary/10 p-4">
        <p className="text-sm font-medium [overflow-wrap:anywhere]">
          {t(
            "★★★★★ MILICH ×2 z DVEMA OČETOMA v istem dnevu: Katherina Milich h29 (oče Stanislaus Milich, ¼ güldner) in Katherina Milich h22 (oče Johann Milich, pulte güldner) = DVE ločeni miliški družini, ne ena. ★★★ SCHIMIG/ŠIMIČ ×3 (ženin Peter h29 + nevesta Barbara h39, oče Mathias + oče ženina Matheus) · ★★★ TOLHOFZHIG ×4 (nevesta Anna h8 + oče Mathias + mati ženina h27 Katherina + priča Peter) · ★★★ JUREJEFZHIG ×3 (mati h40 Anna + oče neveste št. 11 + ženin št. 7) · ★★ MALEFZHIG ×2. Novi priimki te strani: KOZALA, PÖDIZ, NAGY, TOMZ. Matere ×4 označene »Häuslerin« (zakonska žena bajtarja), očetje »¼ güldner« ali »pulte güldner«.",
            "★★★★★ MILICH ×2 with TWO DIFFERENT FATHERS on the same day: Katherina Milich h29 (father Stanislaus, ¼ güldner) and Katherina Milich h22 (father Johann, pulte güldner) = TWO separate families, not one. ★★★ SCHIMIG ×3 (groom Peter h29 + bride Barbara h39, father Mathias + the groom's father Matheus) · ★★★ TOLHOFZHIG ×4 · ★★★ JUREJEFZHIG ×3 · ★★ MALEFZHIG ×2. The new surnames of this page: KOZALA, PÖDIZ, NAGY, TOMZ. Mothers ×4 marked »Häuslerin« (a cottager's wife), fathers »¼ güldner« or »pulte güldner«.",
          )}
        </p>
      </div>

      <div className="mt-4 overflow-x-auto pb-1">
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{t("Vrstice s21: št. 3 (29. jan) → 4–11 (30. jan 1839) — polna dvojna zelena, gribeljske hiše označene", "The s21 rows: No 3 (Jan 29) → 4–11 (Jan 30 1839) — full doubles in green, Griblje houses labelled")}</p>
        <div className="flex min-w-[880px] items-end gap-1 sm:min-w-0" role="listbox" aria-label={t("Vrstice s21-P265", "The rows of s21-P265")}>
          {rows.map((e, i) => {
            const isDouble = (e.h || "").includes("·");
            return (
              <div key={`p265-${e.m}-${i}`} role="option" aria-selected={false} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-transparent px-1 py-2">
                <span className="text-[10px] font-medium text-muted-foreground" style={{ overflowWrap: "anywhere" }}>{e.d}</span>
                <span className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-1 text-[11px] font-semibold ${isDouble ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : e.h ? "border-primary/50 bg-primary/10" : "border-muted-foreground/30 text-muted-foreground"}`}>{e.m}</span>
                <span className="text-[10px] text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                  {e.h ? (isDouble ? `h${e.h.replace("·", " × h")}` : `h${e.h}`) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4">
        <p className="text-sm font-medium text-amber-700 dark:text-amber-300 [overflow-wrap:anywhere]">
          {t(
            "★★★ KRAJI P265: GRÜBLE 7 hiš v 9 blokih (8, 22, 27, 29, 39, 40, 52) — vsi gribeljski bloki so Grüble · PRIMOSTEK ×4 (h10/h11/h14 — najpogostejša vas izven Gribelj) · GRADAZ ×2 (št. 3) · PRILOJZE 27, GERN 28, SEMEL 21 [X-OPEN kanonično]. URKUNDEN: »Mit obrigkeitlicher Einwilligung … dto 12. Jänner 1839« (št. 10) in »dto 22. Jänner 839« (št. 11); 6× okrnjen »laut Aufgebot«, št. 9 prazna. Duhovnik [~Kempf/Krampf?] podpisuje celo stran, na vrhu [~Georg Krafovig?] Pfarrer.",
            "★★★ THE P265 VILLAGES: GRÜBLE 7 houses in 9 blocks (8, 22, 27, 29, 39, 40, 52) — every Griblje block is Grüble · PRIMOSTEK ×4 · GRADAZ ×2 · PRILOJZE 27, GERN 28, SEMEL 21 [X-OPEN canonical]. URKUNDEN: »dto 12. Jänner 1839« and »dto 22. Jänner 839«; 6× abridged »laut Aufgebot«, No 9 blank. The priest [~Kempf/Krampf?] signs the whole page; at the top [~Georg Krafovig?] Pfarrer.",
          )}
        </p>
      </div>
      <p className="mt-2 text-xs text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
        {t(
          `X-OPEN ostanki: priimki [~Leupitz] · [~Gagel] · [~Schimig] (Šimič?) · [~Tolhofzhig] (×4) · [~Schofzhig] · [~Dragosch] · [~Malefzhig] · [~Shegina] · [~Jurejefzhig] (×3) · [~Toma/Tomz] · [~Pödiz] · [~Harephinig?] · [~Hasliz] · [~Nagy] · KOREKCIJA: obstoječi konsolidat p263-facts-s19s23.json za s21 navaja hiše h17/h35/h28/h15/h5–h9 in datume avg.–sep. — to NE ustreza dejanski strani (januar 1839, hiše 8/22/27/29/39/40/52); s21–s23 je treba brati na novo.`,
          `X-OPEN remains: surnames [~Leupitz] · [~Gagel] · [~Schimig] · [~Tolhofzhig] · [~Schofzhig] · [~Dragosch] · [~Malefzhig] · [~Shegina] · [~Jurejefzhig] · [~Toma/Tomz] · [~Pödiz] · [~Harephinig?] · [~Hasliz] · [~Nagy] · CORRECTION: the existing p263-facts-s19s23.json lists h17/h35/h28/h15/h5–h9 and Aug–Sep dates for s21 — that does NOT match the real page (January 1839, houses 8/22/27/29/39/40/52); s21–s23 must be re-read.`,
        )}
      </p>
    </div>
  );
}

function HouseStoriesP254() {
  const { t } = useLang();
  const tierMax = Math.max(...HOUSE_STORY_TIERS.map((x) => x.houses));
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <Home className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Hišne zgodbe globlje (P254): mreže hiš čez 6 knjig",
          "The deep house stories (P254): the house networks across 6 books",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `SINTEZA (brez novih branj!): vseh ${HOUSE_STORY_TOTALS.blocks} vitalnih blokov korpusa agregiranih po hišah — ${HOUSE_STORY_TOTALS.houses} hišnih oznak = ${HOUSE_STORY_TOTALS.griblje} Griblje (1–78) + ${HOUSE_STORY_TOTALS.drugaVas} druga-vas (79–98) + ${HOUSE_STORY_TOTALS.neznano} neznan. ★★★ ${HOUSE_STORY_TOTALS.sixBook} hiš ima blok v VSEH 6 knjigah = polni življenjski cikel (krst + poroka + smrt × obe eri).`,
          `A SYNTHESIS (no new readings!): all ${HOUSE_STORY_TOTALS.blocks} vital blocks of the corpus aggregated by house — ${HOUSE_STORY_TOTALS.houses} house labels = ${HOUSE_STORY_TOTALS.griblje} Griblje + ${HOUSE_STORY_TOTALS.drugaVas} other-village + ${HOUSE_STORY_TOTALS.neznano} unknown. ★★★ ${HOUSE_STORY_TOTALS.sixBook} houses have a block in ALL 6 books = the full life cycle.`,
        )}
      </p>

      {/* 9 šest-knjižnih hiš */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("16 šest-knjižnih hiš — polni življenjski cikel (P256!)", "The 16 six-book houses — the full life cycle (P256!)")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            {t("blok v VSEH 6 knjigah!", "a block in ALL 6 books!")}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 md:grid-cols-3">
          {HOUSE_STORY_SIX.map((s) => (
            <div key={s.houseNo} className="rounded-lg border p-3">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-serif text-base font-semibold">h{s.houseNo}</span>
                <span className="text-[10px] text-muted-foreground">
                  {s.blocks} {t("blokov", "blocks")} · {s.years}
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                {t(s.storySi, s.storyEn)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* tier bars */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("Pokritje po številu knjig (100 hiš)", "The coverage by the number of books (100 houses)")}
        </h4>
        <div className="mt-3 space-y-1.5" role="list" aria-label={t("Razporeditev pokritja", "The coverage distribution")}>
          {HOUSE_STORY_TIERS.map((tier) => (
            <div key={tier.books} role="listitem" className="flex items-center gap-2">
              <span className={`w-14 shrink-0 text-right text-xs font-semibold ${tier.books === 6 ? "text-primary" : "text-muted-foreground"}`}>
                {tier.books} {t("knjig", "books")}
              </span>
              <div className="h-5 flex-1 overflow-hidden rounded bg-secondary">
                <div
                  className={`h-full ${tier.books === 6 ? "bg-primary" : "bg-primary/40"}`}
                  style={{ width: `${Math.max(2, Math.round((tier.houses / tierMax) * 100))}%` }}
                />
              </div>
              <span className="w-8 shrink-0 text-xs tabular-nums text-muted-foreground">{tier.houses}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
          {t(
            `Obe-eri pokritje: krstna 69 hiš · mrliška 75 · poročna ${HOUSE_STORY_TOTALS.bothEraPorocna} (P256: h5/h19/h32/h62 poročita v OBEH — 1829 + 04455!). 46 pet-knjižnih hiš manjka samo 01738; izjema = h25 brez 04106 (smrtna vrzel!).`,
            `The both-era coverage: baptism 69 houses · death 75 · marriage ${HOUSE_STORY_TOTALS.bothEraPorocna} (P255: h6/h22/h61 marry in BOTH marriage books — 1828 + 04455!). 50 five-book houses miss only 01738; the exception = h25 without 04106 (a death gap!).`,
          )}
        </p>
        <p className="mt-2 text-xs text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
          {t("Najglasnejše hiše: ", "The loudest houses: ")}
          {[...HOUSE_STORIES]
            .sort((a, b) => b.blocks - a.blocks)
            .slice(0, 6)
            .map((h, i) => `${i + 1}. h${h.houseNo} (${h.blocks})`)
            .join(" · ")}
        </p>
      </div>

      {/* osamelci */}
      <div className="mt-4">
        <h4 className="text-sm font-semibold">{t("Osamelci, rekordi in vrzeli — 7 zgodb", "Outliers, records and gaps — 7 stories")}</h4>
        <div className="mt-2 grid gap-2 md:grid-cols-2">
          {HOUSE_STORY_NOTABLES.map((n) => (
            <div key={n.id} className="rounded-lg border border-dashed p-3">
              <div className="text-xs font-semibold">{t(n.titleSi, n.titleEn)}</div>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                {t(n.bodySi, n.bodyEn)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* knjige */}
      <div className="mt-4 overflow-x-auto pb-1">
        <h4 className="text-sm font-semibold">{t("6 knjig mreže", "The 6 books of the network")}</h4>
        <div className="mt-2 flex min-w-[640px] gap-2 sm:min-w-0" role="list">
          {HOUSE_STORY_BOOKS.map((b) => (
            <div key={b.sig} role="listitem" className="flex-1 rounded-lg border bg-background/60 p-3">
              <span className="font-mono text-xs text-primary">{b.sig}</span>
              <div className="mt-0.5 text-xs font-medium">{t(b.roleSi, b.roleEn)}</div>
              <div className="text-[10px] text-muted-foreground">{b.years}</div>
              <div className="mt-1 text-[10px] tabular-nums text-muted-foreground">
                {b.blocks} {t("blokov", "blocks")} · {b.houses} {t("hiš", "houses")}
              </div>
              <div className="mt-1 text-[10px] leading-snug text-muted-foreground" style={{ overflowWrap: "anywhere" }}>
                ★ {b.recordSi}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MarriageEarly1885() {
  const { t } = useLang();
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpen className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Poročna predzgodovina 04455 (P238): leto 1885 = 1/13",
          "The marriage prehistory 04455 (P238): the year 1885 = 1/13",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `NOVA LINIJA (1873–1885, descending kot krstna 04104): skeni s56–s61 == Pag. 55–60 (pravilo Pag = sken−1 razširjeno na 55–66!), ${MARRIAGE_1885_TOTAL} vpisov leta 1885 — pisar je PRESKOČIL vpis 3 (zap-stolpec: 2, 4, 5, 6). Restart leta na s56 (vpis 1 = 25. januar), meja 1885/86 na s61 (vpis 22 = 22. november + restart 1886 na isti strani). Griblje: ${MARRIAGE_1885_GRIBLJE} porok (h58 × h34 · h60 · h32 · h71 · h29? · h26 · h13 × h23/28) + ${MARRIAGE_1885_XOPEN.length} X-open vas-dueli (h29/h15/h9).`,
          `A NEW LINE (1873–1885, descending like the baptism 04104): scans s56–s61 == Pag. 55–60 (the Pag = scan−1 rule extended to 55–66!), ${MARRIAGE_1885_TOTAL} entries of 1885 — the scribe SKIPPED entry 3 (the number column: 2, 4, 5, 6). The year restarts on s56 (entry 1 = Jan 25), the 1885/86 boundary on s61 (entry 22 = Nov 22 + the 1886 restart on the same page). Griblje: ${MARRIAGE_1885_GRIBLJE} marriages (h58 × h34 · h60 · h32 · h71 · h29? · h26 · h13 × h23/28) + ${MARRIAGE_1885_XOPEN.length} X-open village duels (h29/h15/h9).`,
        )}
      </p>

      {/* Griblje poroke 1885 — vrstni red blokov */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("Griblje poroke 1885 — vrstni red blokov", "The Griblje marriages 1885 — the block order")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{MARRIAGE_1885_GRIBLJE}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-7">
          {MARRIAGE_1885_BLOCKS.map((h) => (
            <div key={h.houseNo + h.scan} className="rounded border bg-card/60 px-2 py-1.5 text-center">
              <div className="text-xs font-semibold tabular-nums">h{h.houseNo}</div>
              <div className="text-[9px] text-muted-foreground">s{h.scan} · Pag. {h.page}</div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">{MARRIAGE_1885_HOUSES.join(" → ")}</p>
        <p className="mt-2 text-[11px] text-muted-foreground">
          {t(
            `PEZDIRC ×${PEZDIRC_1885} (vpis 11 ženin 1:1 — continuum 04104 ×131 → 04455!) · BRINC/BRINEC ×${BRINEC_1885} blokov (mati roj. Brunc [~] + Georg Brinec h26 usnjar — P237-mreža širša!) · Lederer/usnjar ×${LEDERER_1885} (usnjarska veja vpisov 16–22).`,
            `PEZDIRC ×${PEZDIRC_1885} (entry 11 the groom 1:1 — the continuum 04104 ×131 → 04455!) · BRINC/BRINEC ×${BRINEC_1885} blocks (the mother née Brunc [~] + Georg Brinec h26 tanner — the P237 network wider!) · Lederer/tanner ×${LEDERER_1885} (the tanners' branch of entries 16–22).`,
          )}
        </p>
      </div>

      {/* anomalije */}
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-amber-900 dark:text-amber-100">
          <h4 className="text-sm font-semibold">
            {t("Vpis 3 PRESKOČEN (zap 2, 4, 5, 6)", "Entry 3 SKIPPED (the number column 2, 4, 5, 6)")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${MARRIAGE_1885_TOTAL} številčenih vpisov — pisar je skočil od 2 na 4 (številka ${MARRIAGE_1885_ZAP_SKIPPED} ostala prazna) (s57, ultra-zoom zap-stolpec 1:1); datum izven vrsti: vpis 7 = 7. februar vpisan PO vpisih 5–6 (8. februar). Najstarejši par: ${OLDEST_PAIR_1885}; najmlajša nevesta: ${YOUNGEST_BRIDE_1885} let; duhovnik: ${PRIEST_1885}.`,
              `${MARRIAGE_1885_TOTAL} numbered entries — the scribe jumped from 2 to 4 (the number ${MARRIAGE_1885_ZAP_SKIPPED} left empty) (s57, the ultra-zoom number column 1:1); out of order: entry 7 = Feb 7 written AFTER entries 5–6 (Feb 8). The oldest pair: ${OLDEST_PAIR_1885}; the youngest bride: ${YOUNGEST_BRIDE_1885} y.; the priest: ${PRIEST_1885}.`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">{t(MARRIAGE_1885_MEJA.restartSi, MARRIAGE_1885_MEJA.restartEn)} {t(MARRIAGE_1885_MEJA.tailSi, MARRIAGE_1885_MEJA.tailEn)} — {t(MARRIAGE_1885_OUT_OF_ORDER, MARRIAGE_1885_OUT_OF_ORDER)}.</p>
        </div>
        <div className="rounded-lg border border-dashed p-4">
          <h4 className="text-sm font-semibold">
            {t("X-open vas-dueli (pošteno ostajajo)", "X-open village duels (honestly remain)")}
          </h4>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {t(
              `${MARRIAGE_1885_XOPEN.join(" · ")} — vpisi 11/12/13: »½-Gütl-Gern/Glob«-zapisi vs GRIBLJE (stan ≠ hiša!); hiša neveste vpisa 22: 23-vs-28-duel; veliko leto na s61: »1 8 8 6« vs krop-»1883«-misread (sidro P84: vpis 1 = 24. 1. 1886 1:1). ${P84_CORRECTION}.`,
              `${MARRIAGE_1885_XOPEN.join(" · ")} — entries 11/12/13: the »½-Gütl-Gern/Glob« readings vs GRIBLJE (a status ≠ a house!); the bride's house of entry 22: the 23-vs-28 duel; the big year on s61: »1 8 8 6« vs the crop-»1883«-misread (the P84 anchor: entry 1 = Jan 24, 1886 1:1). ${P84_CORRECTION}.`,
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

function MarriageEarly1881() {
  const { t } = useLang();
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpen className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Poročna predzgodovina 04455 (P242): leto 1881 = 5/13",
          "The marriage prehistory 04455 (P242): the year 1881 = 5/13",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `5/13 poročne predzgodovine (1873–1885): skeni s39–s44, ${MARRIAGE_1881_TOTAL} vpisov leta 1881 — z 1 PRESKOKOM (vpis-12: s41(11)→s42(13)!-[X-OPEN-DUEL: ali-s42=12–15-preskok-16!] — 5.-številčenjska-anomalija-linije-cf.-1885-vpis-3!). Restart leta: letnica-'1881'-v-datumskem-stolpcu-NAD-vrstico-1 (NOVA-5.-mejna-varianta — skromna!). P241-meja ('1881-se-zaključi-na-s44') IZPOLNJENA 1:1.`,
          `5/13 of the marriage prehistory (1873–1885): scans s39–s44, ${MARRIAGE_1881_TOTAL} entries of 1881 — with 1 SKIP (entry-12: s41(11)→s42(13)!-[X-OPEN-DUEL: or-s42=12–15-skip-16!] — the-5th-numbering-anomaly-of-the-line-cf.-the-1885-entry-3!). The year restart: the-'1881'-year-in-the-date-column-ABOVE-row-1 (a NEW 5th boundary variant — modest!). The P241-boundary ('1881-ends-on-s44') FULFILLED 1:1.`,
        )}
      </p>

      {/* Griblje poroke 1881 — vrstni red blokov */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("Griblje poroke 1881 — vrstni red blokov", "The Griblje marriages 1881 — the block order")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{MARRIAGE_1881_GRIBLJE}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-4">
          {MARRIAGE_1881_BLOCKS.map((h) => (
            <div key={h.houseNo + h.scan + h.whatSi.slice(40, 80)} className="rounded border bg-card/60 px-2 py-1.5 text-center min-w-0 [overflow-wrap:anywhere]">
              <div className="text-xs font-semibold tabular-nums">h{h.houseNo}</div>
              <div className="text-[9px] text-muted-foreground">s{h.scan} · Pag. {h.page}</div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">{MARRIAGE_1881_HOUSES.join(" → ")}</p>
        <p className="mt-2 text-[11px] text-muted-foreground">
          {t(
            `${PEZDIRC_1881_NIT} ${BRINC_1881_NIT}.`,
            `${PEZDIRC_1881_NIT} ${BRINC_1881_NIT}.`,
          )}
        </p>
      </div>

      {/* anomalije */}
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg border border-emerald-600/40 bg-emerald-600/10 p-4 text-emerald-900 dark:text-emerald-100">
          <h4 className="text-sm font-semibold">
            {t("h52 = firstYear dvignjen 1882 → 1881!", "h52 = the firstYear raised 1882 → 1881!")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `Vpis 17 (24. oktober 1881): ženin Mathias KAMBIČ, GRIBLJE 41 × Anna PETRIČ, GRIBLJE 52 (uz-B-'jasno-5-nad-2'-1:1!) — POLNI ×2! ${H52_1881_DVIG}`,
              `Entry 17 (Oct 24, 1881): the groom Mathias KAMBIČ, GRIBLJE 41 × Anna PETRIČ, GRIBLJE 52 (the-uz-B-'clearly-5-above-2'-1:1!) — FULL ×2! ${H52_1881_DVIG}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1881_MEJA.restartSi, MARRIAGE_1881_MEJA.restartEn)} · {t(MARRIAGE_1881_MEJA.boundarySi, MARRIAGE_1881_MEJA.boundaryEn)} · {t(MARRIAGE_1881_NUMBERING, MARRIAGE_1881_NUMBERING)} · {t(PRIEST_1881, PRIEST_1881)} · {t(FOLIACIJA_1881, FOLIACIJA_1881)}
          </p>
        </div>
        <div className="rounded-lg border border-amber-600/40 bg-amber-600/10 p-4 text-amber-900 dark:text-amber-100">
          <h4 className="text-sm font-semibold">
            {t("Tapič ↔ Šilar križ v enem vpisu!", "The Tapič ↔ Šilar cross in one entry!")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `Vpis 23: ženin Marcus TAPIČ, Gersiče 33 × Katharina ŠILAR, GRIBLJE 16 — starši neveste Mathias Šilar × Anna geb. TAPIČ (nevestina mati ≈ ženinova sorodnica!) + priči Martin × Markus TAPIČ. ${TAPIC_SILAR_1881_KRIŽ}`,
              `Entry 23: the groom Marcus TAPIČ, Gersiče 33 × Katharina ŠILAR, GRIBLJE 16 — the bride's parents Mathias Šilar × Anna née TAPIČ (the bride's mother ≈ the groom's relation!) + the witnesses Martin × Markus TAPIČ. ${TAPIC_SILAR_1881_KRIŽ}`,
            )}
          </p>
        </div>
        <div className="rounded-lg border border-dashed p-4">
          <h4 className="text-sm font-semibold">
            {t("X-open dueli (pošteno ostajajo)", "The X-open duels (honestly remain)")}
          </h4>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {t(
              `${MARRIAGE_1881_XOPEN.join(" · ")} — PRESKOK-12: vpis-12-manjka (s41-konec-11→s42-zacetek-13!) ali-preskok-16-če-s42=12–15-[X-OPEN-DUEL]! Vas/hišni dueli: ${MARRIAGE_1881_VILLAGE_DUELS.join(" · ")}.`,
              `${MARRIAGE_1881_XOPEN.join(" · ")} — the-SKIP-12: entry-12-missing (s41-end-11→s42-start-13!) or-skip-16-if-s42=12–15-[X-OPEN-DUEL]! Village/house duels: ${MARRIAGE_1881_VILLAGE_DUELS.join(" · ")}.`,
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

function MarriageEarly1879() {
  const { t } = useLang();
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpen className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Poročna predzgodovina 04455 (P244): leto 1879 = 7/13",
          "The marriage prehistory 04455 (P244): the year 1879 = 7/13",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `7/13 poročne predzgodovine (1873–1885): skeni s26–s35, ${MARRIAGE_1879_TOTAL} vpisov leta 1879 — BREZ preskokov (5. leto!). P245-KOREKCIJA: RESTART-1879 = s26-TOP (velika letnica v datumu vpisa 1 = 1. Jänner — Wilhelm Fritz LOKA 1 × Anna Blasnik CERNO 38! številčenje v LEVI MARGINI!) + GLAVA-'1879'-PONOVLJENA-NA-VSAKEM-RAZPRTEM-LISTU (s27–s34!) = NOVA-8.-MEJNA-VARIANTA — PONOVITEV, ne restart-marker (P244-napaka popravljena!) — ${MARRIAGE_1879_GRIBLJE} Griblje blokov.`,
          `7/13 of the marriage prehistory (1873–1885): scans s26–s35, ${MARRIAGE_1879_TOTAL} entries of 1879 — WITHOUT skips (the 5th year!). P245-CORRECTION: RESTART-1879 = s26-TOP (the big year as the prefix of entry 1's date = Jan 1 — Wilhelm Fritz LOKA 1 × Anna Blasnik CERNO 38! numbering IN THE LEFT MARGIN!) + the-'1879'-HEADING-REPEATED-ON-EVERY-SPREAD (s27–s34!) = a NEW-8th-BOUNDARY-VARIANT — a REPETITION, not a restart-marker (the P244 error corrected!) — ${MARRIAGE_1879_GRIBLJE} Griblje blocks.`,
        )}
      </p>

      {/* Griblje poroke 1879 — vrstni red blokov */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("Griblje poroke 1879 — vrstni red blokov", "The Griblje marriages 1879 — the block order")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{MARRIAGE_1879_GRIBLJE}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-5">
          {MARRIAGE_1879_BLOCKS.map((h) => (
            <div key={h.houseNo + h.scan + h.whatSi.slice(40, 80)} className="rounded border bg-card/60 px-2 py-1.5 text-center min-w-0 [overflow-wrap:anywhere]">
              <div className="text-xs font-semibold tabular-nums">h{h.houseNo}</div>
              <div className="text-[9px] text-muted-foreground">s{h.scan} · Pag. {h.page}</div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">
          {t(
            `${MARRIAGE_1879_NUMBERING}`,
            `${MARRIAGE_1879_NUMBERING}`,
          )}
        </p>
      </div>

      {/* anomalije */}
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg border border-emerald-600/40 bg-emerald-600/10 p-4 text-emerald-900 dark:text-emerald-100">
          <h4 className="text-sm font-semibold">
            {t("h50 = PT-luknja hiša — 1. poročni dokaz v predzgovorini! · h16 = ×2 bloka v 1 letu (2.× linije)!", "h50 = the PT-hole house — the 1st marriage proof in the prehistory! · h16 = ×2 blocks in 1 year (the 2nd of the line)!")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `Vpis 7 (P245-KOREKCIJA, prej 5): ženin Mathias PEZDIRC, GRIBLJE 50 × Maria Škuncelj, GRIBLJE 44 (5. februar — pass-3-1:1-krop!) — ${H50_1879_PT_LUKNJA} · ${H16_1879_DVOJNA}`,
              `Entry 7 (P245-CORRECTION, formerly 5): the groom Mathias PEZDIRC, GRIBLJE 50 × Maria Škuncelj, GRIBLJE 44 (Feb 5 — the-pass-3-1:1-crop!) — ${H50_1879_PT_LUKNJA} · ${H16_1879_DVOJNA}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1879_MEJA.restartSi, MARRIAGE_1879_MEJA.restartEn)}
          </p>
        </div>
        <div className="rounded-lg border border-amber-600/40 bg-amber-600/10 p-4 text-amber-900 dark:text-amber-100">
          <h4 className="text-sm font-semibold">
            {t("h63 KRIŽAN 2. leto zapored + PEZDIRC ×2 ženinov + DOVGAN 7 let + MILEH-križ-kandidat", "The h63 KRIŽAN 2nd consecutive year + PEZDIRC ×2 grooms + DOVGAN 7 years + the MILEH-cross-candidate")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `Vpis 21: Georg Pegdirec [~Pezdirc!], GRIBLJE 42 × Dorothea Hrizan [~Križan!], GRIBLJE 63 (ultra-zoom-1:1!) — ${KRIZAN_1879_NIT} · ${PEZDIRC_1879_CONTINUUM} · ${DOVGAN_1879_PODALJŠITEV} · ${MILEK_1879_KRIZ}`,
              `Entry 21: Georg Pegdirec [~Pezdirc!], GRIBLJE 42 × Dorothea Hrizan [~Križan!], GRIBLJE 63 (ultra-zoom-1:1!) — ${KRIZAN_1879_NIT} · ${PEZDIRC_1879_CONTINUUM} · ${DOVGAN_1879_PODALJŠITEV} · ${MILEK_1879_KRIZ}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1879_MEJA.tailSi, MARRIAGE_1879_MEJA.tailEn)} · {t(MARRIAGE_1879_MEJA.boundarySi, MARRIAGE_1879_MEJA.boundaryEn)}
          </p>
        </div>
        <div className="rounded-lg border border-sky-600/40 bg-sky-600/10 p-4 text-sky-900 dark:text-sky-100">
          <h4 className="text-sm font-semibold">
            {t("FOLIACIJA-REŠITEV: Pag = sken−1 5/5 v 1879 → P243-s38-DUEL zaprt!", "FOLIATION-RESOLUTION: Pag = scan−1 5/5 in 1879 → the P243-s38-DUEL closed!")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${FOLIACIJA_1879_REŠITEV} — s26-'Pag. 25' + s27-'Pag. 26' + s30-'Pag. 29' + s34-'Pag. 33' + s35-'Pag. 34' (vsi ultra-zoom-1:1!-s26-P245-KOREKCIJA-nova!) — s38-branje-'Pag. 34.' = MISREAD-'Pag. 37' (0-vs-7-Kurrent-cf.-P162b!)`,
              `${FOLIACIJA_1879_REŠITEV} — s26-'Pag. 25' + s27-'Pag. 26' + s30-'Pag. 29' + s34-'Pag. 33' + s35-'Pag. 34' (all ultra-zoom-1:1!-s26-new-via-the-P245-correction!) — the-s38-'Pag. 34.'-reading = a MISREAD-'Pag. 37' (0-vs-7-Kurrent-cf.-P162b!)`,
            )}
          </p>
        </div>
        <div className="rounded-lg border border-amber-600/40 bg-amber-600/10 p-4 text-amber-900 dark:text-amber-100">
          <h4 className="text-sm font-semibold">
            {t("★★★ P245-KOREKCIJA: P244-napaka razkrita in popravljena — RESTART-1879 = s26 (ne s27!)", "★★★ THE P245-CORRECTION: the P244 error revealed and fixed — RESTART-1879 = s26 (not s27!)")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${MARRIAGE_1879_KOREKCIJA.razkritje} — ${MARRIAGE_1879_KOREKCIJA.vzrokNapake}`,
              `${MARRIAGE_1879_KOREKCIJA.razkritje} — ${MARRIAGE_1879_KOREKCIJA.vzrokNapake}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(
              `Dokazi: ${MARRIAGE_1879_KOREKCIJA.dokazi.join(" · ")} — NESPREMENJENO: ${MARRIAGE_1879_KOREKCIJA.nespremenjeno.join(" · ")}.`,
              `Evidence: ${MARRIAGE_1879_KOREKCIJA.dokazi.join(" · ")} — UNCHANGED: ${MARRIAGE_1879_KOREKCIJA.nespremenjeno.join(" · ")}.`,
            )}
          </p>
        </div>
        <div className="rounded-lg border border-sky-600/40 bg-sky-600/10 p-4 text-sky-900 dark:text-sky-100">
          <h4 className="text-sm font-semibold">
            {t("Številčenje v LEVI margini (nov element formata!) + finis pro anno 1878 + kontekst v1–v5", "The numbering IN THE LEFT MARGIN (a new format element!) + finis pro anno 1878 + the context entries 1–5")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${MARGINA_1879_STEVILCENJE} · ${FINIS_1878_S25}`,
              `${MARGINA_1879_STEVILCENJE} · ${FINIS_1878_S25}`,
            )}
          </p>
          <ul className="mt-2 space-y-1 text-[11px] text-muted-foreground">
            {MARRIAGE_1879_KONTEKST.map((k) => (
              <li key={k.slice(0, 24)} className="[overflow-wrap:anywhere]">• {k}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function MarriageEarly1873() {
  const { t } = useLang();
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpen className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Poročna predzgodovina 04455 (P251): leto 1873 = 13/13 KONČNO — PREDZGOVINA ZAKLJUČENA!",
          "The marriage prehistory 04455 (P251): the year 1873 = 13/13 FINALLY — THE-PREHISTORY-COMPLETE!",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `13/13 poročne predzgodovine (1873–1885): skena s1–s2 (+ s1-vezalo!-s3-križna-meja!), ${MARRIAGE_1873_TOTAL} vpisov 1873 (m18–m21; m1–m17 v predhodniku!) — BREZ preskokov. KONČNA-potrditev-KNIŽNEGA-ODPIRANJA (prva-marginala-18!) + ${MARRIAGE_1873_GRIBLJE} BLOKI (2-POLNA-DVOJNA = 50%-REKORD!) + 4-DVIGI (h22-25-LET!-h62-20-LET!-h13-9!-h50-6!) + DOVGAN-13-LET (1873–1885!) + PEZDIRC-13/13-LET-VSEH!`,
          `13/13 of the marriage prehistory (1873–1885): scans s1–s2 (+ s1-the-cover!-s3-cross-boundary!), ${MARRIAGE_1873_TOTAL} entries of 1873 (m18–m21; m1–m17 in a predecessor!) — WITHOUT skips. THE-FINAL-CONFIRMATION-of-the-BOOK-OPENING (the-first-margin-18!) + ${MARRIAGE_1873_GRIBLJE} BLOCKS (2-FULL-DOUBLES = the-50%-RECORD!) + 4-FIRSTYEAR-LIFTS (h22-25-Y!-h62-20-Y!-h13-9!-h50-6!) + DOVGAN-13-YEARS (1873–1885!) + PEZDIRC-13/13-YEARS-ALL!`,
        )}
      </p>

      {/* Griblje poroke 1873 — vrstni red blokov */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("Griblje poroke 1873 — 2 bloka = 4 hiše (×2 POLNA DVOJNA!)", "The Griblje marriages 1873 — 2 blocks = 4 houses (×2 FULL-DOUBLES!)")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{MARRIAGE_1873_GRIBLJE}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-4">
          {MARRIAGE_1873_BLOCKS.map((h) => (
            <div key={h.houseNo + h.scan + h.whatSi.slice(40, 80)} className="rounded border bg-card/60 px-2 py-1.5 text-center min-w-0 [overflow-wrap:anywhere]">
              <div className="text-xs font-semibold tabular-nums">h{h.houseNo}</div>
              <div className="text-[9px] text-muted-foreground">s{h.scan} · Pag. {h.page}</div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">
          {t("m18: h13 × h62 (POLNI DVOJNI!) · m20: h22 × h50 (POLNI DVOJNI!) — m19 (Klagenfurt × Gradac) + m21 (Vetrhvišče [~X-OPEN]) = NI bloka", "m18: h13 × h62 (FULL-DOUBLE!) · m20: h22 × h50 (FULL-DOUBLE!) — m19 (Klagenfurt × Gradac) + m21 (Vetrhvišče [~X-OPEN]) = NOT a block")}
        </p>
      </div>

      {/* anomalije */}
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg border border-emerald-600/40 bg-emerald-600/10 p-4 text-emerald-900 dark:text-emerald-100">
          <h4 className="text-sm font-semibold">
            {t("★★★★★ ZAKLJUČEK-PREDZGOVINE: 4-DVIGI (h22-25-LET-2.-NAJVEČJI!-h62-20-LET!-h13-9!-h50-6!) + 2-POLNA-DVOJNA-50%-REKORD", "★★★★★ THE-PREHISTORY-FINALE: 4-FIRSTYEAR-LIFTS (h22-25-Y-the-2nd-BIGGEST!-h62-20-Y!-h13-9!-h50-6!) + 2-FULL-DOUBLES-the-50%-RECORD")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(FIRSTYEAR_1873_DVIGI.si, FIRSTYEAR_1873_DVIGI.en)}
          </p>
        </div>
        <div className="rounded-lg border border-amber-600/40 bg-amber-600/10 p-4 text-amber-900 dark:text-amber-100">
          <h4 className="text-sm font-semibold">
            {t("★★★★★ PEZDIRC-13/13-LET-VSEH (Maria-PEGDIRE-h50!) + MILEK-×2 + HRIŽAN-×3 + ŠIMEC-×3 + KUNIČ-križ-×3", "★★★★★ PEZDIRC-13/13-YEARS-ALL (Maria-PEGDIRE-h50!) + MILEK-×2 + HRIŽAN-×3 + ŠIMEC-×3 + KUNIČ-cross-×3")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(PEZDIRC_1873_ODPIRANJE.si, PEZDIRC_1873_ODPIRANJE.en)}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1873_NITI.si, MARRIAGE_1873_NITI.en)}
          </p>
        </div>
        <div className="rounded-lg border border-sky-600/40 bg-sky-600/10 p-4 text-sky-900 dark:text-sky-100">
          <h4 className="text-sm font-semibold">
            {t("★★★ KONČNA-POTRDITEV-KNIŽNEGA-ODPIRANJA (marginala-18!-m1–m17-v-predhodniku!) + FOLIACIJA-29/29 + DOVGAN-13-LET + MEJA-13.-VARIANTA-RE", "★★★ THE-FINAL-CONFIRMATION-of-the-BOOK-OPENING (the-margin-18!-m1–m17-in-a-predecessor!) + FOLIACIJA-29/29 + DOVGAN-13-YEARS + the-13th-VARIANT-RE")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(`${KNIŽNO_ODPIRANJE_1873.si} · ${DOVGAN_1873_ZAČETEK.si}`, `${KNIŽNO_ODPIRANJE_1873.en} · ${DOVGAN_1873_ZAČETEK.en}`)}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1873_MEJA.si, MARRIAGE_1873_MEJA.en)}
          </p>
        </div>
        <div className="rounded-lg border border-rose-600/40 bg-rose-600/10 p-4 text-rose-900 dark:text-rose-100">
          <h4 className="text-sm font-semibold">
            {t("★★★ X-OPEN-1873: m19-uradnik-KLAGENFURT-'von…Leining' (1.-TA-VRSTA!) + 'Daniel-TERŽEK'-duel (cf.-P250-'FERCHER'!) + m21-'VETRHVIŠČE'-vas + istoimenski-par + m1-'[19~18]'-duel", "★★★ X-OPEN-1873: m19-the-KLAGENFURT-official-'von…Leining' (the-1st-OF-ITS-KIND!) + 'Daniel-TERŽEK'-duel (cf.-P250-'FERCHER'!) + m21-'VETRHVIŠČE'-village + the-same-surname-couple + m1-'[19~18]'-duel")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(DATUMI_1873.si, DATUMI_1873.en)}
          </p>
        </div>
        <div className="rounded-lg border bg-background/60 p-4">
          <h4 className="text-sm font-semibold">
            {t("Metoda P251 (md5-2×-neodvisen-1:1!-očesi-NAJPREJ!-solo-×12!-letterform-forenzika-'2'-referenca!-kronologija!)", "The P251 method (md5-2×-independent-1:1!-the-eyes-FIRST!-solo-×12!-letterform-forensics-the-'2'-reference!-chronology!)")}
          </h4>
          <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">
            {t(MARRIAGE_1873_METODA, MARRIAGE_1873_METODA)}
          </p>
        </div>
      </div>
    </div>
  );
}

function MarriageEarly1874() {
  const { t } = useLang();
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpen className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Poročna predzgodovina 04455 (P250): leto 1874 = 12/13",
          "The marriage prehistory 04455 (P250): the year 1874 = 12/13",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `12/13 poročne predzgodovine (1873–1885): skeni s1–s7 (+ s1-vezalo!), ${MARRIAGE_1874_TOTAL} vpisov leta 1874 — BREZ preskokov (9. leto!). RESTART-1874 = s2-DNO (12. mejna varianta!-P249-napoved-FALSIFICIRANA!) + KNIJIŽNO-ODPIRANJE-Pag.-1-=-m18-'1873-Juni-11' (1873-m1–m17-NISO-v-tej-knjigi!) + ${MARRIAGE_1874_GRIBLJE} BLOKOV-NOV-REKORD (prej-6-P248!) + 10-DVIGOV (h43-34-let-NOV-ABSOLUTNI-REKORD!) + 3-MNOŽIČNI-DANI (8.-Februar-×5 + 11.-Februar-×5 + 14.-Juni-×2!) + P249-KOREKCIJA-m28-'28.-Avgust'!`,
          `12/13 of the marriage prehistory (1873–1885): scans s1–s7 (+ s1-the-cover!), ${MARRIAGE_1874_TOTAL} entries of 1874 — WITHOUT skips (the 9th year!). THE-RESTART = s2-BOTTOM (the-12th-boundary-variant!-the-P249-forecast-FALSIFIED!) + the-BOOK-OPENING-Pag.-1-=-m18-'Jun-11-1873' (the-1873-entries-m1–m17-NOT-in-this-book!) + ${MARRIAGE_1874_GRIBLJE} BLOCKS-NEW-RECORD (previously-6-P248!) + 10-FIRSTYEAR-LIFTS (h43-34-years-NEW-ABSOLUTE-RECORD!) + 3-MASS-WEDDING-DAYS + the-P249-CORRECTION-m28-'Aug-28'!`,
        )}
      </p>

      {/* Griblje poroke 1874 — vrstni red blokov */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("Griblje poroke 1874 — vrstni red blokov (REKORD ×11!)", "The Griblje marriages 1874 — the block order (the RECORD ×11!)")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{MARRIAGE_1874_GRIBLJE}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-11">
          {MARRIAGE_1874_BLOCKS.map((h) => (
            <div key={h.houseNo + h.scan + h.whatSi.slice(40, 80)} className="rounded border bg-card/60 px-2 py-1.5 text-center min-w-0 [overflow-wrap:anywhere]">
              <div className="text-xs font-semibold tabular-nums">h{h.houseNo}</div>
              <div className="text-[9px] text-muted-foreground">s{h.scan} · Pag. {h.page}</div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">
          {t(MARRIAGE_1874_NUMBERING, MARRIAGE_1874_NUMBERING)}
        </p>
      </div>

      {/* anomalije */}
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg border border-emerald-600/40 bg-emerald-600/10 p-4 text-emerald-900 dark:text-emerald-100">
          <h4 className="text-sm font-semibold">
            {t("★★★★★ 11-BLOKOV-NOV-REKORD + 10-DVIGOV (h43-34-let-NOV-ABSOLUTNI-REKORD!) + MNOŽIČNI-DANI-×3", "★★★★★ 11-BLOCKS-THE-NEW-RECORD + 10-FIRSTYEAR-LIFTS (h43-34-years-THE-NEW-ABSOLUTE-RECORD!) + the-MASS-DAYS-×3")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${FIRSTYEAR_1874_REKORDI} · ${MNOZICNI_DANI_1874}`,
              `${FIRSTYEAR_1874_REKORDI} · ${MNOZICNI_DANI_1874}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1874_MEJA.restartSi, MARRIAGE_1874_MEJA.restartEn)}
          </p>
        </div>
        <div className="rounded-lg border border-amber-600/40 bg-amber-600/10 p-4 text-amber-900 dark:text-amber-100">
          <h4 className="text-sm font-semibold">
            {t("★★★ H43-BRULA-PARALELA (Marina-1874 == Katharina-1878!) + h42-PROMOCIJA-NAPAVED-IZPOLNJENA (Maria-Pegdirc!) + HRIŽAN-×4 + MILEK-×3", "★★★ THE-H43-BRULA-PARALLEL (Marina-1874 == Katharina-1878!) + the-h42-PROMOTION-FORECAST-FULFILLED (Maria-Pegdirc!) + HRIŽAN-×4 + MILEK-×3")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${H43_1874_PARALELA} · ${HRIZAN_MILEK_1874}`,
              `${H43_1874_PARALELA} · ${HRIZAN_MILEK_1874}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1874_MEJA.tailSi, MARRIAGE_1874_MEJA.tailEn)}
          </p>
        </div>
        <div className="rounded-lg border border-sky-600/40 bg-sky-600/10 p-4 text-sky-900 dark:text-sky-100">
          <h4 className="text-sm font-semibold">
            {t("★★★ KNIŽNO-ODPIRANJE-m18/1873 (s1-vezalo!-1873-m1–m17-NISO-v-tej-knjigi!) + FOLIACIJA-5/5 (28/28!) + DOVGAN-12-LET + STAROSTI (52-l-rekord!-63-l-×2!-mladoletnici!)", "★★★ THE-BOOK-OPENING-m18/1873 (s1-the-cover!-the-1873-entries-m1–m17-NOT-in-this-book!) + FOLIACIJA-5/5 (28/28!) + DOVGAN-12-YEARS + the-AGES (the-52-y-record!-63-y-×2!-the-minors!)")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${MARRIAGE_1874_MEJA.knjiznoSi} · ${FOLIACIJA_1874} · ${DOVGAN_1874_PODALJŠITEV}`,
              `${MARRIAGE_1874_MEJA.knjiznoEn} · ${FOLIACIJA_1874} · ${DOVGAN_1874_PODALJŠITEV}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1874_MEJA.tailSi, MARRIAGE_1874_MEJA.tailEn)}
          </p>
        </div>
        <div className="rounded-lg border border-rose-600/40 bg-rose-600/10 p-4 text-rose-900 dark:text-rose-100">
          <h4 className="text-sm font-semibold">
            {t("★★★ DATUM-DUELI-REŠENI (m12-'Jänner'→'Februar'-KROP!-m28-P249-KOREKCIJA-'28.-Avgust'!) + P-forenzika-m22-'Pribež' + KONTEKST-1874+1873", "★★★ THE-DATE-DUELS-RESOLVED (m12-'Jänner'→'February'-KROP!-m28-the-P249-CORRECTION-'Aug-28'!) + the-P-forensics-m22-'Pribež' + the-CONTEXT-1874+1873")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(MARRIAGE_1874_DUELS.join(" · "), MARRIAGE_1874_DUELS.join(" · "))}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1874_KONTEKST.join(" · "), MARRIAGE_1874_KONTEKST.join(" · "))}
          </p>
        </div>
        <div className="rounded-lg border bg-background/60 p-4">
          <h4 className="text-sm font-semibold">
            {t("Metoda P250 (md5-7/7!-s7-križ-1:1-identičen-P249!-očesi-NAJPREJ!-mikro-forenzika-8×!-pasma-artefakti!)", "The P250 method (md5-7/7!-the-s7-cross-1:1-identical-to-P249!-the-eyes-FIRST!-the-micro-forensics-8×!-the-band-artifacts!)")}
          </h4>
          <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">
            {t(MARRIAGE_1874_METODA, MARRIAGE_1874_METODA)}
          </p>
        </div>
      </div>
    </div>
  );
}

function MarriageEarly1875() {
  const { t } = useLang();
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpen className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Poročna predzgodovina 04455 (P249): leto 1875 = 11/13",
          "The marriage prehistory 04455 (P249): the year 1875 = 11/13",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `11/13 poročne predzgodovine (1873–1885): skeni s8–s10 (+ s7-tail-1874-kontekst), ${MARRIAGE_1875_TOTAL} vpisov leta 1875 (17-rednih + 1-violet-NAKNADNI) — BREZ preskokov (8. leto!). RESTART-1875 = s8-TOP (margina-'21'-FIZIČNO-ANOMALIJA!-aritmetika-'1'!) + P248-NAPAVED-preskok-8-FALSIFICIRANA (DUP-8-kolizija!) + MNOŽIČNI-DAN-4.-Februar-×10-REKORD + FINIS-1874-s7-4.-instance-SODA-vzorec + DOVGAN-11-let — ${MARRIAGE_1875_GRIBLJE} Griblje blok (h8-nevesta!) + h42-tail-PARALELA-P250-napoved!`,
          `11/13 of the marriage prehistory (1873–1885): scans s8–s10 (+ s7-the-1874-tail-context), ${MARRIAGE_1875_TOTAL} entries of 1875 (17-regular + 1-violet-LATE) — WITHOUT skips (the 8th year!). THE-RESTART = s8-TOP (the margin-'21'-PHYSICAL-ANOMALY!-arithmetic-'1'!) + the-P248-skip-of-8-FORECAST-FALSIFIED (the-DUP-8-collision!) + the-MASS-WEDDING-DAY-Feb-4-×10-RECORD + FINIS-1874-s7-the-4th-instance-EVEN-YEAR-pattern + DOVGAN-11-years — ${MARRIAGE_1875_GRIBLJE} Griblje block (h8-bride!) + the-h42-tail-PARALLEL-P250-forecast!`,
        )}
      </p>

      {/* Griblje poroke 1875 — vrstni red blokov */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("Griblje poroke 1875 — vrstni red blokov", "The Griblje marriages 1875 — the block order")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{MARRIAGE_1875_GRIBLJE}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-6">
          {MARRIAGE_1875_BLOCKS.map((h) => (
            <div key={h.houseNo + h.scan + h.whatSi.slice(40, 80)} className="rounded border bg-card/60 px-2 py-1.5 text-center min-w-0 [overflow-wrap:anywhere]">
              <div className="text-xs font-semibold tabular-nums">h{h.houseNo}</div>
              <div className="text-[9px] text-muted-foreground">s{h.scan} · Pag. {h.page}</div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">
          {t(
            `${MARRIAGE_1875_NUMBERING}`,
            `${MARRIAGE_1875_NUMBERING}`,
          )}
        </p>
      </div>

      {/* anomalije */}
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg border border-emerald-600/40 bg-emerald-600/10 p-4 text-emerald-900 dark:text-emerald-100">
          <h4 className="text-sm font-semibold">
            {t("★★★ Blok h8 (Maria-Jatnopir!) + MNOŽIČNI-POROČNI-DAN-4.-Februar-×10-REKORD + DOVGAN-KONTINUUM-11-LET", "★★★ The-h8-block (Maria-Jatnopir!) + the-MASS-WEDDING-DAY-Feb-4-×10-RECORD + the-DOVGAN-CONTINUUM-11-YEARS")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${MNOZICNI_DAN_1875} · ${DOVGAN_1875_PODALJŠITEV}`,
              `${MNOZICNI_DAN_1875} · ${DOVGAN_1875_PODALJŠITEV}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1875_MEJA.restartSi, MARRIAGE_1875_MEJA.restartEn)}
          </p>
        </div>
        <div className="rounded-lg border border-amber-600/40 bg-amber-600/10 p-4 text-amber-900 dark:text-amber-100">
          <h4 className="text-sm font-semibold">
            {t("★★★ h42-TAIL-PARALELA (Maria-Pegdirc-1874 == Georg-Pegdirc-1879!) → NAPAVED-P250-PROMOCIJA + PEZDIRC-×3-kontekst + MLADOLETNICA-v16", "★★★ THE-h42-TAIL-PARALLEL (Maria-Pegdirc-1874 == Georg-Pegdirc-1879!) → the-P250-FORECAST-PROMOTION + PEZDIRC-×3-context + the-minor-v16")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${H42_1874_PARALELA} · ${PEZDIRC_1875_KONTEKST} · ${MLADOLETNICA_1875}`,
              `${H42_1874_PARALELA} · ${PEZDIRC_1875_KONTEKST} · ${MLADOLETNICA_1875}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1875_MEJA.tailSi, MARRIAGE_1875_MEJA.tailEn)}
          </p>
        </div>
        <div className="rounded-lg border border-sky-600/40 bg-sky-600/10 p-4 text-sky-900 dark:text-sky-100">
          <h4 className="text-sm font-semibold">
            {t("★★★ FOLIACIJA-4/4 (23/23!) + DUP-8-kolizija (preskok-8-FALSIFICIRANA!) + datum-dueli-rešeni ('21'-anomalija!-'4'-mikro!-'42'-mikro!)", "★★★ FOLIACIJA-4/4 (23/23!) + the-DUP-8-collision (the-skip-of-8-FALSIFIED!) + the-date-duels-resolved (the-'21'-anomaly!-'4'-mikro!-'42'-mikro!)")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${FOLIACIJA_1875} · ${MARRIAGE_1875_MEJA.boundarySi}`,
              `${FOLIACIJA_1875} · ${MARRIAGE_1875_MEJA.boundaryEn}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1875_DUELS.join(" · "), MARRIAGE_1875_DUELS.join(" · "))}
          </p>
        </div>
        <div className="rounded-lg border bg-background/60 p-4">
          <h4 className="text-sm font-semibold">
            {t("Kontekst izven Griblje 1875 + tail-1874 (NI bloki — pošteno)", "Context outside Griblje 1875 + the-1874-tail (NOT blocks — fairly)")}
          </h4>
          <ul className="mt-2 space-y-1 text-[11px] text-muted-foreground">
            {MARRIAGE_1875_KONTEKST.map((k) => (
              <li key={k.slice(0, 40)} className="min-w-0 [overflow-wrap:anywhere]">• {k}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function MarriageEarly1876() {
  const { t } = useLang();
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpen className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Poročna predzgodovina 04455 (P248): leto 1876 = 10/13",
          "The marriage prehistory 04455 (P248): the year 1876 = 10/13",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `10/13 poročne predzgodovine (1873–1885): skeni s11–s14, ${MARRIAGE_1876_TOTAL} vpisov leta 1876 — BREZ preskokov (7. leto!). RESTART-1876 = s11-VRSTA-2 (marginalna-'1'-FIZIČNO!-tail-violet-8-NAKNADNI-VPIS-kaplan-Perschek-NAD-nim!) + 10.-MEJNA-VARIANTA + finis-1876-s14-3.-instance-1:1 — ${MARRIAGE_1876_GRIBLJE} Griblje blokov = 6-firstYear-DVIGOV-V-1-LETU-REKORD (h44-ZA-23-LET!) + PEZDIRC-×9-v-1-letu!`,
          `10/13 of the marriage prehistory (1873–1885): scans s11–s14, ${MARRIAGE_1876_TOTAL} entries of 1876 — WITHOUT skips (the 7th year!). RESTART-1876 = s11-ROW-2 (the margin-'1'-PHYSICALLY!-the-violet-8-LATE-ENTRY-of-chaplain-Perschek-ABOVE!) + the-10th-BOUNDARY-VARIANT + finis-1876-s14-3rd-instance-1:1 — ${MARRIAGE_1876_GRIBLJE} Griblje blocks = 6-firstYear-DVIGS-IN-1-YEAR-RECORD (h44-BY-23-YEARS!) + PEZDIRC-×9-in-1-year!`,
        )}
      </p>

      {/* Griblje poroke 1876 — vrstni red blokov */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("Griblje poroke 1876 — vrstni red blokov", "The Griblje marriages 1876 — the block order")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{MARRIAGE_1876_GRIBLJE}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-6">
          {MARRIAGE_1876_BLOCKS.map((h) => (
            <div key={h.houseNo + h.scan + h.whatSi.slice(40, 80)} className="rounded border bg-card/60 px-2 py-1.5 text-center min-w-0 [overflow-wrap:anywhere]">
              <div className="text-xs font-semibold tabular-nums">h{h.houseNo}</div>
              <div className="text-[9px] text-muted-foreground">s{h.scan} · Pag. {h.page}</div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">
          {t(
            `${MARRIAGE_1876_NUMBERING}`,
            `${MARRIAGE_1876_NUMBERING}`,
          )}
        </p>
      </div>

      {/* anomalije */}
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg border border-emerald-600/40 bg-emerald-600/10 p-4 text-emerald-900 dark:text-emerald-100">
          <h4 className="text-sm font-semibold">
            {t("★★★★★ 6-firstYear-DVIGOV-v-1-letu-REKORD (h44-ZA-23-LET-NOV-absolutni-rekord!) + PEZDIRC-×9-v-1-letu ('Leinmannstochter'-×2!)", "★★★★★ 6-firstYear-DVIGS-in-1-year-RECORD (h44-BY-23-YEARS-the-new-absolute-record!) + PEZDIRC-×9-in-1-year ('Leinmannstochter'-×2!)")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${FIRSTYEAR_1876_REKORD} · ${PEZDIRC_1876_REKORD}`,
              `${FIRSTYEAR_1876_REKORD} · ${PEZDIRC_1876_REKORD}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1876_MEJA.restartSi, MARRIAGE_1876_MEJA.restartEn)}
          </p>
        </div>
        <div className="rounded-lg border border-amber-600/40 bg-amber-600/10 p-4 text-amber-900 dark:text-amber-100">
          <h4 className="text-sm font-semibold">
            {t("★★★ TAIL-1875 = NAKNADNI-violet-vpis-8 (kaplan-Perschek!-napoved-preskoka-8!) + h35-PARALELA-P229-z79 + DOVGAN-10-let!", "★★★ THE-1875-TAIL = the-LATE-violet-entry-8 (chaplain-Perschek!-the-skip-of-8-forecast!) + the-h35-PARALLEL-P229-z79 + DOVGAN-10-years!")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${MARRIAGE_1876_MEJA.tailSi} · ${H35_1876_PARALELA} · ${DOVGAN_1876_ZACETEK}`,
              `${MARRIAGE_1876_MEJA.tailEn} · ${H35_1876_PARALELA} · ${DOVGAN_1876_ZACETEK}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1876_MEJA.boundarySi, MARRIAGE_1876_MEJA.boundaryEn)}
          </p>
        </div>
        <div className="rounded-lg border border-sky-600/40 bg-sky-600/10 p-4 text-sky-900 dark:text-sky-100">
          <h4 className="text-sm font-semibold">
            {t("★★★ 10.-MEJNA-VARIANTA + FOLIACIJA-4/4 (19/19!) + datum-dueli-rešeni (februar-'f'-forenzika!-oktober-'O'!-margina-'8'!)", "★★★ the-10th-BOUNDARY-VARIANT + FOLIACIJA-4/4 (19/19!) + the-date-duels-resolved (February-'f'-forensics!-October-'O'!-margin-'8'!)")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${MEJNA_10_VARIANTA_1876} · ${FOLIACIJA_1876}`,
              `${MEJNA_10_VARIANTA_1876} · ${FOLIACIJA_1876}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1876_DUELS.join(" · "), MARRIAGE_1876_DUELS.join(" · "))}
          </p>
        </div>
        <div className="rounded-lg border bg-background/60 p-4">
          <h4 className="text-sm font-semibold">
            {t("Kontekst izven Griblje 1876 (NI bloki — pošteno)", "Context outside Griblje 1876 (NOT blocks — fairly)")}
          </h4>
          <ul className="mt-2 space-y-1 text-[11px] text-muted-foreground">
            {MARRIAGE_1876_KONTEKST.map((k) => (
              <li key={k.slice(0, 40)} className="min-w-0 [overflow-wrap:anywhere]">• {k}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function MarriageEarly1877() {
  const { t } = useLang();
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpen className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Poročna predzgodovina 04455 (P247): leto 1877 = 9/13",
          "The marriage prehistory 04455 (P247): the year 1877 = 9/13",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `9/13 poročne predzgodovine (1873–1885): skeni s15–s18, ${MARRIAGE_1877_TOTAL} vpisov leta 1877 — BREZ preskokov + RE-NUMBERING-s18-+1-×4-prečrtanih (14→15-15→16-16→17-17→18!-dup-'14'-razlog!). RESTART-1877 = s15-TOP (marginalna-'1'-FIZIČNO-1:1!-vpis 1 = '1877 Jänner 14' INLINE — Georg Levstih[~] × Cäcilie Grubanič[~] GRIBLJE 10 — NEVESTA-BLOK!) + GLAVA-'1877'-NI-PONOVLJENA (=1878!-9.-MEJNA-VARIANTA-POTRJENA-V-2.-LETU!) + finis-1876-s14 = 3.-instance — ${MARRIAGE_1877_GRIBLJE} Griblje blokov (h51 ×2!).`,
          `9/13 of the marriage prehistory (1873–1885): scans s15–s18, ${MARRIAGE_1877_TOTAL} entries of 1877 — WITHOUT skips + RE-NUMBERING-s18-+1-×4-crossed-out (14→15-15→16-16→17-17→18!-the-duplicate-'14'-reason!). RESTART-1877 = s15-TOP (the margin-'1'-PHYSICALLY-1:1!-entry 1 = '1877 Jänner 14' INLINE — Georg Levstih[~] × Cäcilie Grubanič[~] GRIBLJE 10 — BRIDE-BLOCK!) + the-'1877'-heading-NOT-REPEATED (=1878!-the-9th-BOUNDARY-VARIANT-CONFIRMED-IN-THE-2nd-YEAR!) + finis-1876-on-s14 = the-3rd-instance — ${MARRIAGE_1877_GRIBLJE} Griblje blocks (h51 ×2!).`,
        )}
      </p>

      {/* Griblje poroke 1877 — vrstni red blokov */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("Griblje poroke 1877 — vrstni red blokov", "The Griblje marriages 1877 — the block order")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{MARRIAGE_1877_GRIBLJE}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-5">
          {MARRIAGE_1877_BLOCKS.map((h) => (
            <div key={h.houseNo + h.scan + h.whatSi.slice(40, 80)} className="rounded border bg-card/60 px-2 py-1.5 text-center min-w-0 [overflow-wrap:anywhere]">
              <div className="text-xs font-semibold tabular-nums">h{h.houseNo}</div>
              <div className="text-[9px] text-muted-foreground">s{h.scan} · Pag. {h.page}</div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">
          {t(
            `${MARRIAGE_1877_NUMBERING}`,
            `${MARRIAGE_1877_NUMBERING}`,
          )}
        </p>
      </div>

      {/* anomalije */}
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg border border-emerald-600/40 bg-emerald-600/10 p-4 text-emerald-900 dark:text-emerald-100">
          <h4 className="text-sm font-semibold">
            {t("★★★★★ MOH-TROJČEK-v-1-mesecu (h51!-3 sorojenci v 3 tednih!) + MOH×BRODARIČ-dvojni-sorodstveni-zakon (v5×v7!-1.× čez dve družini!) + h51 = 1.-04455-blok-kadarkoli (PT-luknja-hiša!)", "★★★★★ the-MOH-TRIPLET-in-1-month (h51!-3 siblings in 3 weeks!) + the-MOH×BRODARIČ-double-kin-marriage (v5×v7!-the-1st-cross-family!) + h51 = the-1st-04455-block-ever (PT-gap-house!)")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${MOH_1877_TROJCEK} · ${H51_1877_PT_LUKNJA}`,
              `${MOH_1877_TROJCEK} · ${H51_1877_PT_LUKNJA}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1877_MEJA.restartSi, MARRIAGE_1877_MEJA.restartEn)}
          </p>
        </div>
        <div className="rounded-lg border border-amber-600/40 bg-amber-600/10 p-4 text-amber-900 dark:text-amber-100">
          <h4 className="text-sm font-semibold">
            {t("firstYear-DVIG-×3 (h10-h69-ZA-10-LET!-h8-ZA-4!) + PEZDIRC-9.-leto + DOVGAN-continuum-9-let + BRINC-opomba-v16!", "firstYear-DVIG-×3 (h10-h69-BY-10-YEARS!-h8-BY-4!) + PEZDIRC-the-9th-year + the-DOVGAN-continuum-9-years + the-BRINC-annotation-v16!")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${FIRSTYEAR_1877_DVIG} · ${PEZDIRC_1877_KONTEKST} · ${DOVGAN_1877_PODALJŠITEV} · ${BRINC_1877_OPOMBA}`,
              `${FIRSTYEAR_1877_DVIG} · ${PEZDIRC_1877_KONTEKST} · ${DOVGAN_1877_PODALJŠITEV} · ${BRINC_1877_OPOMBA}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1877_MEJA.tailSi, MARRIAGE_1877_MEJA.tailEn)} · {t(MARRIAGE_1877_MEJA.boundarySi, MARRIAGE_1877_MEJA.boundaryEn)}
          </p>
        </div>
        <div className="rounded-lg border border-sky-600/40 bg-sky-600/10 p-4 text-sky-900 dark:text-sky-100">
          <h4 className="text-sm font-semibold">
            {t("FOLIACIJA: Pag = sken−1 4/4 v 1877 (skupaj 15/15!) + GLAVA-INLINE-potrjena-2.-leto + RE-NUMBERING-s18-+1-×4!", "FOLIATION: Pag = scan−1 4/4 in 1877 (15/15 together!) + the-INLINE-heading-confirmed-for-the-2nd-year + RE-NUMBERING-s18-+1-×4!")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${FOLIACIJA_1877} — ${GLAVA_1877_INLINE}`,
              `${FOLIACIJA_1877} — ${GLAVA_1877_INLINE}`,
            )}
          </p>
        </div>
        <div className="rounded-lg border border-sky-600/40 bg-sky-600/10 p-4 text-sky-900 dark:text-sky-100">
          <h4 className="text-sm font-semibold">
            {t("Datum-dueli 1877 + kontekst izven Griblje (v9-ISTA-priimka-×2-[~X]!-v13-'des Pfarrers'-unehelich-kandidat!-v14-Križan!)", "The date-duels 1877 + the out-of-Griblje context (v9-the-SAME-surname-×2-[~X]!-v13-'des Pfarrers'-illegitimate-candidate!-v14-Križan!)")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${MARRIAGE_1877_DUELS.join(" · ")}`,
              `${MARRIAGE_1877_DUELS.join(" · ")}`,
            )}
          </p>
          <ul className="mt-2 space-y-1 text-[11px] text-muted-foreground">
            {MARRIAGE_1877_KONTEKST.map((k) => (
              <li key={k.slice(0, 24)} className="[overflow-wrap:anywhere]">• {k}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function MarriageEarly1878() {
  const { t } = useLang();
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpen className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Poročna predzgodovina 04455 (P246): leto 1878 = 8/13",
          "The marriage prehistory 04455 (P246): the year 1878 = 8/13",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `8/13 poročne predzgodovine (1873–1885): skeni s19–s24, ${MARRIAGE_1878_TOTAL} vpisov leta 1878 — BREZ preskokov (6. leto!). RESTART-1878 = s19-TOP (marginalna-'1'-FIZIČNO-1:1!-vpis 1 = Jänner '1878 Jänner 16[~24]-DUEL' — Johann Šelah Gremelj[~] 20 '½ Gübler' × Anna Jureješič Primez 11 — DISPENS-super-mixta-ac-prima!) + GLAVA-'1878'-NI-PONOVLJENA-NA-LISTIH (KONTRAST-1879!-letnica samo INLINE v datumu 1. vpisa vsakega lista = 9.-MEJNA-VARIANTA!) — ${MARRIAGE_1878_GRIBLJE} Griblje blokov.`,
          `8/13 of the marriage prehistory (1873–1885): scans s19–s24, ${MARRIAGE_1878_TOTAL} entries of 1878 — WITHOUT skips (the 6th year!). RESTART-1878 = s19-TOP (the margin-'1'-PHYSICALLY-1:1!-entry 1 = January '1878 Jänner 16[~24]-DUEL' — Johann Šelah Gremelj[~] 20 '½ Gübler' × Anna Jureješič Primez 11 — DISPENS-super-mixta-ac-prima!) + the-'1878'-HEADING-NOT-REPEATED-on-the-leaves (IN-CONTRAST-TO-1879!-the-year only INLINE in each leaf's 1st entry = the-9th-BOUNDARY-VARIANT!) — ${MARRIAGE_1878_GRIBLJE} Griblje blocks.`,
        )}
      </p>

      {/* Griblje poroke 1878 — vrstni red blokov */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("Griblje poroke 1878 — vrstni red blokov", "The Griblje marriages 1878 — the block order")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{MARRIAGE_1878_GRIBLJE}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-5">
          {MARRIAGE_1878_BLOCKS.map((h) => (
            <div key={h.houseNo + h.scan + h.whatSi.slice(40, 80)} className="rounded border bg-card/60 px-2 py-1.5 text-center min-w-0 [overflow-wrap:anywhere]">
              <div className="text-xs font-semibold tabular-nums">h{h.houseNo}</div>
              <div className="text-[9px] text-muted-foreground">s{h.scan} · Pag. {h.page}</div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">
          {t(
            `${MARRIAGE_1878_NUMBERING}`,
            `${MARRIAGE_1878_NUMBERING}`,
          )}
        </p>
      </div>

      {/* anomalije */}
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg border border-emerald-600/40 bg-emerald-600/10 p-4 text-emerald-900 dark:text-emerald-100">
          <h4 className="text-sm font-semibold">
            {t("HRIŽAN ×3 bloki v 1 letu (h63+h35+h36!) + ×3 INTRA-dvojni bloki (h47×h43 + h18×h65 + h1×h35!) + MILEK-h65 + ŠIMEC-h18 1. poročna dokaza!", "HRIŽAN ×3 blocks in 1 year (h63+h35+h36!) + ×3 INTRA-double blocks (h47×h43 + h18×h65 + h1×h35!) + MILEK-h65 + ŠIMEC-h18 the-1st-marriage-proofs!")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${HRIZAN_1878_TROJNA} · ${MILEK_1878_H65}`,
              `${HRIZAN_1878_TROJNA} · ${MILEK_1878_H65}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1878_MEJA.restartSi, MARRIAGE_1878_MEJA.restartEn)}
          </p>
        </div>
        <div className="rounded-lg border border-amber-600/40 bg-amber-600/10 p-4 text-amber-900 dark:text-amber-100">
          <h4 className="text-sm font-semibold">
            {t("PEZDIRC ×2 garble v 8. letu + DOVGAN-continuum 8 let + hišna-sinhronizacija 9/10!", "PEZDIRC ×2 garbles in the 8th year + the DOVGAN-continuum 8 years + the house-synchronization 9/10!")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${PEZDIRC_1878_KONTEKST} · ${DOVGAN_1878_PODALJŠITEV}`,
              `${PEZDIRC_1878_KONTEKST} · ${DOVGAN_1878_PODALJŠITEV}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1878_MEJA.tailSi, MARRIAGE_1878_MEJA.tailEn)} · {t(MARRIAGE_1878_MEJA.boundarySi, MARRIAGE_1878_MEJA.boundaryEn)}
          </p>
        </div>
        <div className="rounded-lg border border-sky-600/40 bg-sky-600/10 p-4 text-sky-900 dark:text-sky-100">
          <h4 className="text-sm font-semibold">
            {t("FOLIACIJA: Pag = sken−1 6/6 v 1878 (skupaj 11/11 z 1879!) + GLAVA-'1878'-NI-ponovljena (9.-mejna-varianta!)", "FOLIATION: Pag = scan−1 6/6 in 1878 (11/11 together with 1879!) + the-'1878'-heading-NOT-repeated (the-9th-boundary-variant!)")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `${FOLIACIJA_1878} — ${GLAVA_1878_NI}`,
              `${FOLIACIJA_1878} — ${GLAVA_1878_NI}`,
            )}
          </p>
        </div>
        <div className="rounded-lg border border-sky-600/40 bg-sky-600/10 p-4 text-sky-900 dark:text-sky-100">
          <h4 className="text-sm font-semibold">
            {t("Številčenje v LEVI margini potrjeno 2. leto (23 vpisov fizično!) + kontekst izven Griblje", "The numbering IN THE LEFT MARGIN confirmed for the 2nd year (23 entries physically!) + the out-of-Griblje context")}
          </h4>
          <ul className="mt-2 space-y-1 text-[11px] text-muted-foreground">
            {MARRIAGE_1878_KONTEKST.map((k) => (
              <li key={k.slice(0, 24)} className="[overflow-wrap:anywhere]">• {k}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function MarriageEarly1880() {
  const { t } = useLang();
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpen className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Poročna predzgodovina 04455 (P243): leto 1880 = 6/13",
          "The marriage prehistory 04455 (P243): the year 1880 = 6/13",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `6/13 poročne predzgodovine (1873–1885): skeni s35–s38, ${MARRIAGE_1880_TOTAL} vpisov leta 1880 — BREZ preskokov (kontrast 1881!). RESTART-1880 = s35-DNO (številčenje 31-32-33 → 1-2!) = NOVA-7.-MEJNA-VARIANTA (restart-na-dnu + letnica-v-datumskem-stolpcu-vrste-3-na-s36!) — ${MARRIAGE_1880_GRIBLJE} Griblje bloka.`,
          `6/13 of the marriage prehistory (1873–1885): scans s35–s38, ${MARRIAGE_1880_TOTAL} entries of 1880 — WITHOUT skips (contrast to 1881!). RESTART-1880 = s35-BOTTOM (numbering 31-32-33 → 1-2!) = a NEW-7th-BOUNDARY-VARIANT (restart-at-bottom + year-in-the-date-column-row-3-on-s36!) — ${MARRIAGE_1880_GRIBLJE} Griblje blocks.`,
        )}
      </p>

      {/* Griblje poroke 1880 — vrstni red blokov */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("Griblje poroke 1880 — vrstni red blokov", "The Griblje marriages 1880 — the block order")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{MARRIAGE_1880_GRIBLJE}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-4">
          {MARRIAGE_1880_BLOCKS.map((h) => (
            <div key={h.houseNo + h.scan + h.whatSi.slice(40, 80)} className="rounded border bg-card/60 px-2 py-1.5 text-center min-w-0 [overflow-wrap:anywhere]">
              <div className="text-xs font-semibold tabular-nums">h{h.houseNo}</div>
              <div className="text-[9px] text-muted-foreground">s{h.scan} · Pag. {h.page}</div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">{MARRIAGE_1880_HOUSES.join(" → ")}</p>
        <p className="mt-2 text-[11px] text-muted-foreground">
          {t(
            `${KRIZAN_1880_NIT} ${BRINC_1880_NIT}.`,
            `${KRIZAN_1880_NIT} ${BRINC_1880_NIT}.`,
          )}
        </p>
      </div>

      {/* anomalije */}
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg border border-emerald-600/40 bg-emerald-600/10 p-4 text-emerald-900 dark:text-emerald-100">
          <h4 className="text-sm font-semibold">
            {t("h53 = firstYear dvignjen 1890 → 1880 (za 10 let)!", "h53 = the firstYear raised 1890 → 1880 (by 10 years)!")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `Vpis 20 = TAIL (21. november 1880): ženin Peter PERDIRC [~Pegdirc-DUEL!], GRIBLJE 53 (ultra-zoom-1:1!) — poročna OUTRUNA krstno (04105-1887!) na h53 ZA 7 LET! 'Gaveldzettel der Gemeinde Griblje vom 21. November 1880' na robu (1. ta vrsta dokumenta v predzgovorini!) — ${H53_1880_DVIG}`,
              `Entry 20 = TAIL (Nov 21, 1880): the groom Peter PERDIRC [~Pegdirc-DUEL!], GRIBLJE 53 (ultra-zoom-1:1!) — the marriage book OUTRUNS the baptism book (04105-1887!) at h53 BY 7 YEARS! 'Gaveldzettel der Gemeinde Griblje vom 21. November 1880' in the margin (1st document of this kind in the prehistory!) — ${H53_1880_DVIG}`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1880_MEJA.restartSi, MARRIAGE_1880_MEJA.restartEn)} · {t(MARRIAGE_1880_MEJA.tailSi, MARRIAGE_1880_MEJA.tailEn)} · {t(MARRIAGE_1880_MEJA.boundarySi, MARRIAGE_1880_MEJA.boundaryEn)}
          </p>
        </div>
        <div className="rounded-lg border border-amber-600/40 bg-amber-600/10 p-4 text-amber-900 dark:text-amber-100">
          <h4 className="text-sm font-semibold">
            {t("h63 Križan-continuum + GRIBLJAN-izvor-pripise ×2", "The h63 Križan-continuum + the GRIBLJAN-origin-notes ×2")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `Vpis 14: ženin Križan Miklavčič, GRIBLJE 63 × Magdalena PEGDIREC [~Pezdirc!] — h63-KRIŽAN-nit cf. mrliška 1884 (nit-4-leta!) + PEZDIRC-continuum. ${GRIBLJAN_1880_IZVOR}`,
              `Entry 14: the groom Križan Miklavčič, GRIBLJE 63 × Magdalena PEGDIREC [~Pezdirc!] — the h63-KRIŽAN-thread cf. the death book 1884 (the-4-year-thread!) + the PEZDIRC-continuum. ${GRIBLJAN_1880_IZVOR}`,
            )}
          </p>
        </div>
        <div className="rounded-lg border border-dashed p-4">
          <h4 className="text-sm font-semibold">
            {t("X-open dueli + foliacija (pošteno ostajajo)", "The X-open duels + the foliation (honestly remain)")}
          </h4>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {t(
              `${MARRIAGE_1880_DUELS.join(" · ")}. ${FOLIACIJA_1880_XOPEN} — duhovnik: ${PRIEST_1880}.`,
              `${MARRIAGE_1880_DUELS.join(" · ")}. ${FOLIACIJA_1880_XOPEN} — the priest: ${PRIEST_1880}.`,
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

function MarriageEarly1882() {
  const { t } = useLang();
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpen className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Poročna predzgodovina 04455 (P241): leto 1882 = 4/13",
          "The marriage prehistory 04455 (P241): the year 1882 = 4/13",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `4/13 poročne predzgodovine (1873–1885): skeni s45–s50, ${MARRIAGE_1882_TOTAL} vpisov leta 1882 — BREZ preskokov (4. leto zapored!-kontrast-1885-vpis-3!). Restart leta: VELIKA-glava-'1882'-PRED-vrstico-1 (NOVA-4.-mejna-varianta — ni v glavi strani!). P240-napoved (h36-predistopna-nit) IZPOLNJENA 1:1.`,
          `4/13 of the marriage prehistory (1873–1885): scans s45–s50, ${MARRIAGE_1882_TOTAL} entries of 1882 — NO skips (the 4th year in a row!-in-contrast-to-the-1885-entry-3!). The year restart: the-BIG-'1882'-heading-BEFORE-row-1 (a NEW 4th boundary variant — not in the page head!). The P240-forecast (the-h36-pre-stop-thread) FULFILLED 1:1.`,
        )}
      </p>

      {/* Griblje poroke 1882 — vrstni red blokov */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("Griblje poroke 1882 — vrstni red blokov", "The Griblje marriages 1882 — the block order")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{MARRIAGE_1882_GRIBLJE}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-4">
          {MARRIAGE_1882_BLOCKS.map((h) => (
            <div key={h.houseNo + h.scan} className="rounded border bg-card/60 px-2 py-1.5 text-center">
              <div className="text-xs font-semibold tabular-nums">h{h.houseNo}</div>
              <div className="text-[9px] text-muted-foreground">s{h.scan} · Pag. {h.page}</div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">{MARRIAGE_1882_HOUSES.join(" → ")}</p>
        <p className="mt-2 text-[11px] text-muted-foreground">
          {t(
            `${PEZDIRC_1882_NIT} ${BRINC_1882_NIT}.`,
            `${PEZDIRC_1882_NIT} ${BRINC_1882_NIT}.`,
          )}
        </p>
      </div>

      {/* anomalije */}
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg border border-emerald-600/40 bg-emerald-600/10 p-4 text-emerald-900 dark:text-emerald-100">
          <h4 className="text-sm font-semibold">
            {t("h1 = najnižja hiša s poročnim blokom kadarkoli!", "h1 = the lowest house with a marriage block ever!")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `Vpis 23 (12. november 1882): ženin Nicolaus LESIRO [~Lesko-DUEL], GRIBLJE 1 × Katharina ŠKRCE [~] GRIBLJE 10 — POLNI ×2! ${H1_1882_REKORD}.`,
              `Entry 23 (Nov 12, 1882): the groom Nicolaus LESIRO [~Lesko-DUEL], GRIBLJE 1 × Katharina ŠKRCE [~] GRIBLJE 10 — FULL ×2! ${H1_1882_REKORD}.`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1882_MEJA.restartSi, MARRIAGE_1882_MEJA.restartEn)} · {t(MARRIAGE_1882_MEJA.boundarySi, MARRIAGE_1882_MEJA.boundaryEn)} · {t(MARRIAGE_1882_NUMBERING, MARRIAGE_1882_NUMBERING)} · {t(PRIEST_1882, PRIEST_1882)}
          </p>
        </div>
        <div className="rounded-lg border border-dashed p-4">
          <h4 className="text-sm font-semibold">
            {t("X-open dueli (pošteno ostajajo)", "The X-open duels (honestly remain)")}
          </h4>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {t(
              `${MARRIAGE_1882_XOPEN.join(" · ")} — v14: 3-vasni-duel »Gradac 5 / Griblje 2 / Lette 40«! Vas-dueli: ${MARRIAGE_1882_VILLAGE_DUELS.join(" · ")}. Foliacija: s45-'93/94'-[~X-OPEN] — ne-ujema-s-'pag-=-sken−1'!`,
              `${MARRIAGE_1882_XOPEN.join(" · ")} — v14: the-3-village-duel »Gradac 5 / Griblje 2 / Lette 40«! Village duels: ${MARRIAGE_1882_VILLAGE_DUELS.join(" · ")}. The foliation: s45-'93/94'-[~X-OPEN] — does-not-match-'pag-=-sken−1'!`,
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

function MarriageEarly1883() {
  const { t } = useLang();
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpen className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Poročna predzgodovina 04455 (P240): leto 1883 = 3/13",
          "The marriage prehistory 04455 (P240): the year 1883 = 3/13",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `3/13 poročne predzgodovine (1873–1885): skeni s50–s52, ${MARRIAGE_1883_TOTAL} vpisov leta 1883 — BREZ preskokov (3. leto zapored!). Restart leta na s50-DNO (vpis 1 = 21. januar, ženin Jovan CRNIČ; števke »1 8 8 3.« razporejene črez stolpce!), meja 1882/83 = s50-sredina (tail-1882 = vpisi 24–26!), meja 1883/84 = s52→s53 (P239 1:1). Številčenje: s50 = restart-1 · s51 = 2–7 (nodat-ultra-zoom: »prva je 2., ne 1.!«) · s52 = 8–12. Griblje: ${MARRIAGE_1883_GRIBLJE} poroki (h13 · h2!) + ${MARRIAGE_1883_XOPEN.length} X-open kandidat.`,
          `3/13 of the marriage prehistory (1873–1885): scans s50–s52, ${MARRIAGE_1883_TOTAL} entries of 1883 — NO skips (the 3rd year in a row!). The year restarts at the s50-BOTTOM (entry 1 = Jan 21, groom Jovan CRNIČ; the digits »1 8 8 3.« spread across the columns!), the 1882/83 boundary = s50-middle (the 1882 tail = entries 24–26!), the 1883/84 boundary = s52→s53 (P239 1:1). The numbering: s50 = restart-1 · s51 = 2–7 (the nodat-ultra-zoom: »the first is 2., not 1.!«) · s52 = 8–12. Griblje: ${MARRIAGE_1883_GRIBLJE} marriages (h13 · h2!) + ${MARRIAGE_1883_XOPEN.length} X-open candidate.`,
        )}
      </p>

      {/* Griblje poroke 1883 — vrstni red blokov */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("Griblje poroke 1883 — vrstni red blokov", "The Griblje marriages 1883 — the block order")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{MARRIAGE_1883_GRIBLJE}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {MARRIAGE_1883_BLOCKS.map((h) => (
            <div key={h.houseNo + h.scan} className="rounded border bg-card/60 px-2 py-1.5 text-center">
              <div className="text-xs font-semibold tabular-nums">h{h.houseNo}</div>
              <div className="text-[9px] text-muted-foreground">s{h.scan} · Pag. {h.page}</div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">{MARRIAGE_1883_HOUSES.join(" → ")}</p>
        <p className="mt-2 text-[11px] text-muted-foreground">
          {t(
            `${PEZDIRC_1883_NIT} ${MILEK_1883_KANDIDAT}.`,
            `${PEZDIRC_1883_NIT} ${MILEK_1883_KANDIDAT}.`,
          )}
        </p>
      </div>

      {/* anomalije */}
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg border border-emerald-600/40 bg-emerald-600/10 p-4 text-emerald-900 dark:text-emerald-100">
          <h4 className="text-sm font-semibold">
            {t("h2 = 1. poročni 04455-blok kadarkoli!", "h2 = the 1st marriage 04455-block ever!")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `Vpis 6 (4. februar 1883): ženin Peter HLEBEC, GRIBLJE 2 — »nesumnjivo bralno zvest« (ultra-zoom 1:1!). h2 = najnižja aktivna hiša; prej je imela SAMO mrliški vpis (04894-1919, P148) — poročna knjiga je bila 36 let prehitevana, sedaj prehiteva! + h13 (vpis 5, RADOVIČ — roj. v Segečelu, župn. Vinica, pripis = rojstni kraj, NE hiša!). ${HROVALJ_1883_SIBLINGS}.`,
              `Entry 6 (Feb 4, 1883): the groom Peter HLEBEC, GRIBLJE 2 — »indisputably letter-faithful« (the ultra-zoom 1:1!). h2 = the lowest active house; previously it had ONLY a death entry (04894-1919, P148) — the marriage book was outrun for 36 years, now it overtakes! + h13 (entry 5, RADOVIČ — born in Segečelo, the parish of Vinica, the annotation = the birthplace, NOT the house!). ${HROVALJ_1883_SIBLINGS}.`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1883_MEJA.restartSi, MARRIAGE_1883_MEJA.restartEn)} · {t(MARRIAGE_1883_MEJA.boundarySi, MARRIAGE_1883_MEJA.boundaryEn)} · {t(MARRIAGE_1883_MEJA.tailSi, MARRIAGE_1883_MEJA.tailEn)}
          </p>
        </div>
        <div className="rounded-lg border border-dashed p-4">
          <h4 className="text-sm font-semibold">
            {t("X-open kandidat + vas-dueli (pošteno ostajajo)", "The X-open candidate + village duels (honestly remain)")}
          </h4>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {t(
              `${MARRIAGE_1883_XOPEN.join(" · ")} — v3: ženin Georg Vituh? (»Granc 25«-duel-»Nemški Rif« — ni Griblje!). Vas-dueli: ${MARRIAGE_1883_VILLAGE_DUELS.join(" · ")}. ${MARRIAGE_1883_NUMBERING}. Duhovnik: ${PRIEST_1883}.`,
              `${MARRIAGE_1883_XOPEN.join(" · ")} — v3: the groom Georg Vituh? (»Granc 25«-duel-»Nemški Rif« — not Griblje!). Village duels: ${MARRIAGE_1883_VILLAGE_DUELS.join(" · ")}. ${MARRIAGE_1883_NUMBERING}. The priest: ${PRIEST_1883}.`,
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

function MarriageEarly1884() {
  const { t } = useLang();
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpen className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Poročna predzgodovina 04455 (P239): leto 1884 = 2/13",
          "The marriage prehistory 04455 (P239): the year 1884 = 2/13",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `2/13 poročne predzgodovine (1873–1885): skeni s52–s56, ${MARRIAGE_1884_TOTAL} vpisov leta 1884 — BREZ preskokov (kontrast 1885-vpis-3!). Restart leta na s53 (vpis 1 = 6. februar, ženin Martin PEZDIRC!), meja 1883/84 = s52→s53 (s52 = tail-1883), meja 1884/85 = s56-tail-vpisi-15–18 (P238 1:1). Številčenje strani razrešeno: s53 = 1–5 · s54 = 6–10 · s55 = 11–14 (ultra-zoom: »11.« = dve navpični črti, NE »12.«!) · s56 = 15–18. Griblje: ${MARRIAGE_1884_GRIBLJE} porok (h54 × h44 · h47 × h34 · h36) + ${MARRIAGE_1884_XOPEN.length} X-open kandidata.`,
          `2/13 of the marriage prehistory (1873–1885): scans s52–s56, ${MARRIAGE_1884_TOTAL} entries of 1884 — NO skips (in contrast to the 1885-entry-3!). The year restarts on s53 (entry 1 = Feb 6, groom Martin PEZDIRC!), the 1883/84 boundary = s52→s53 (s52 = the 1883 tail), the 1884/85 boundary = the s56-tail-entries-15–18 (P238 1:1). The page numbering resolved: s53 = 1–5 · s54 = 6–10 · s55 = 11–14 (the ultra-zoom: »11.« = two vertical strokes, NOT »12.«!) · s56 = 15–18. Griblje: ${MARRIAGE_1884_GRIBLJE} marriages (h54 × h44 · h47 × h34 · h36) + ${MARRIAGE_1884_XOPEN.length} X-open candidates.`,
        )}
      </p>

      {/* Griblje poroke 1884 — vrstni red blokov */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("Griblje poroke 1884 — vrstni red blokov", "The Griblje marriages 1884 — the block order")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{MARRIAGE_1884_GRIBLJE}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {MARRIAGE_1884_BLOCKS.map((h) => (
            <div key={h.houseNo + h.scan} className="rounded border bg-card/60 px-2 py-1.5 text-center">
              <div className="text-xs font-semibold tabular-nums">h{h.houseNo}</div>
              <div className="text-[9px] text-muted-foreground">s{h.scan} · Pag. {h.page}</div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] font-mono text-muted-foreground">{MARRIAGE_1884_HOUSES.join(" → ")}</p>
        <p className="mt-2 text-[11px] text-muted-foreground">
          {t(
            `${PEZDIRC_1884_NIT}. ${MILEK_1884_NIT}`,
            `${PEZDIRC_1884_NIT}. ${MILEK_1884_NIT}`,
          )}
        </p>
      </div>

      {/* anomalije */}
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-amber-900 dark:text-amber-100">
          <h4 className="text-sm font-semibold">
            {t("Dvojni h34-SILAH-križ (sestrski poroki!)", "The double h34-SILAH cross (sister weddings!)")}
          </h4>
          <p className="mt-1.5 text-xs">
            {t(
              `Vpis 16 (22. junij 1884): nevesta Maria SILAH h34, starši Johann Silah × Anna roj. Dehlin — ISTI starši kot nevesta vpisa 1/1885 (Barbara SILAH h34 × Nikolaus Pozek h58) = SESTRSKI poroki na h34 v dveh zaporednih letih. ${OLDEST_PAIR_1884}; duhovnik: ${PRIEST_1884}.`,
              `Entry 16 (Jun 22, 1884): the bride Maria SILAH h34, parents Johann Silah × Anna née Dehlin — THE SAME parents as the bride of entry 1/1885 (Barbara SILAH h34 × Nikolaus Pozek h58) = SISTER weddings at h34 in two consecutive years. ${OLDEST_PAIR_1884}; the priest: ${PRIEST_1884}.`,
            )}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {t(MARRIAGE_1884_MEJA.restartSi, MARRIAGE_1884_MEJA.restartEn)} · {t(MARRIAGE_1884_MEJA.boundarySi, MARRIAGE_1884_MEJA.boundaryEn)} · {t(MARRIAGE_1884_MEJA.tailSi, MARRIAGE_1884_MEJA.tailEn)}
          </p>
        </div>
        <div className="rounded-lg border border-dashed p-4">
          <h4 className="text-sm font-semibold">
            {t("X-open kandidati + vas-dueli (pošteno ostajajo)", "X-open candidates + village duels (honestly remain)")}
          </h4>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {t(
              `${MARRIAGE_1884_XOPEN.join(" · ")} — v7: nevesta Anna Hrizan? (hiša »Griblje 2«-duel-Vrtok-5!); v10: nevesta Katharina dekla »Griblner dyfla« (Griblje-brej-hišne!). Vas-dueli: ${MARRIAGE_1884_VILLAGE_DUELS.join(" · ")}. ${MARRIAGE_1884_NUMBERING}.`,
              `${MARRIAGE_1884_XOPEN.join(" · ")} — v7: the bride Anna Hrizan? (the house »Griblje 2«-duel-Vrtok-5!); v10: the bride Katharina a maid »Griblner dyfla« (Griblje-without-a-house!). Village duels: ${MARRIAGE_1884_VILLAGE_DUELS.join(" · ")}. ${MARRIAGE_1884_NUMBERING}.`,
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

function ParishForensics() {
  const { t } = useLang();
  const maxMilic = Math.max(...MILIC_PER_BOOK.map((b) => b.mentions));
  const statusStyle: Record<string, string> = {
    "POTRJENO": "border-emerald-600/40 bg-emerald-600/10 text-emerald-900 dark:text-emerald-100",
    "RAZREŠENO-DELNO": "border-primary/40 bg-primary/10 text-primary",
    "X-OPEN-OSTAJA": "border-amber-500/40 bg-amber-500/10 text-amber-900 dark:text-amber-100",
  };
  const statusLabel: Record<string, [string, string]> = {
    "POTRJENO": ["potrjeno", "confirmed"],
    "RAZREŠENO-DELNO": ["razrešeno (delno)", "partially resolved"],
    "X-OPEN-OSTAJA": ["X-open ostaja", "X-open remains"],
  };
  const bookName: Record<string, string> = {
    "04104": t("krstna predzgodovina 1871–1885", "the baptism prehistory 1871–1885"),
    "04105": t("krstna 1886–1919", "baptisms 1886–1919"),
    "04106": t("mrliška predzgodovina 1857–1885", "the death prehistory 1857–1885"),
    "04894": t("mrliška 1886–1924", "deaths 1886–1924"),
    "04455": t("poročna 1886–1922", "marriages 1886–1922"),
  };

  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <Users className="h-4 w-4 text-primary" aria-hidden />
        {t(
          "Forenzika niti (P237): križ čez vseh 5 knjig",
          "The threads forensics (P237): a cross across all 5 books",
        )}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          `Odprti X-open vprašanja sinteze so sedaj MERJENI čez celotni korpus (${HOUSE_VITALS.length} blokov): priimek MILIČ/MILEK/MIHELČ se pojavlja v ${MILIC_FAMILY_TOTAL} blokov čez vseh 5 knjig; veriga očeta Mathias/Matija na hiši 65 traja ${MATHIAS_H65_SPAN.first}–${MATHIAS_H65_SPAN.last} (${MATHIAS_H65_TOTAL} dokazov); hiša 69 ima ${H69_TOTAL} dokazov in je vodeniška hiša. Sodbe: ${FORENSIC_VERDICTS.map((v) => t(statusLabel[v.status][0], statusLabel[v.status][1])).join(" · ")}.`,
          `The open X-open questions of the synthesis are now MEASURED across the whole corpus (${HOUSE_VITALS.length} blocks): the surname MILIČ/MILEK/MIHELČ appears in ${MILIC_FAMILY_TOTAL} blocks across all 5 books; the father Mathias/Matija chain at house 65 spans ${MATHIAS_H65_SPAN.first}–${MATHIAS_H65_SPAN.last} (${MATHIAS_H65_TOTAL} proofs); house 69 has ${H69_TOTAL} proofs and is the miller's house. Verdicts: ${FORENSIC_VERDICTS.map((v) => t(statusLabel[v.status][0], statusLabel[v.status][1])).join(" · ")}.`,
        )}
      </p>

      {/* MILIČ-križ po knjigah — mini stolpci */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("MILIČ↔MILEK-križ po knjigah", "The MILIČ↔MILEK cross by book")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            ×{MILIC_FAMILY_TOTAL}
          </span>
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-5">
          {MILIC_PER_BOOK.map((b) => (
            <div key={b.signature} className="flex flex-col items-center gap-1">
              <span className="text-xs font-semibold tabular-nums">×{b.mentions}</span>
              <span
                className="w-full rounded-t-sm bg-primary/60"
                style={{ height: Math.max(4, Math.round((b.mentions / maxMilic) * 48)) }}
                aria-hidden
              />
              <span className="text-[10px] font-mono tabular-nums">{b.signature}</span>
              <span className="text-center text-[9px] leading-tight text-muted-foreground">{bookName[b.signature]}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          {t(
            `Kurent-garble MILIČ/MILEK/MIHELČ = isti priimek (h65-veja 1:1): ${MATHIAS_H65_TOTAL} dokazov očeta Mathias/Matija (${MATHIAS_H65_SPAN.first}–${MATHIAS_H65_SPAN.last}); hiša 65 = ${H65_STATS.total} blokov, od tega ${H65_STATS.family} družine (mrliška 1907: »h65 = MILEK-hiša!«).`,
            `The Kurrent garble MILIČ/MILEK/MIHELČ = one surname (the h65 branch 1:1): ${MATHIAS_H65_TOTAL} proofs of the father Mathias/Matija (${MATHIAS_H65_SPAN.first}–${MATHIAS_H65_SPAN.last}); house 65 = ${H65_STATS.total} blocks, ${H65_STATS.family} of the family (the 1907 death register: »h65 = the MILEK house!«).`,
          )}
        </p>
      </div>

      {/* h69 zgodba — obdobja */}
      <div className="mt-4 rounded-lg border bg-background/60 p-4">
        <h4 className="text-sm font-semibold">
          {t("h69 — vodeniška hiša (mlin)", "h69 — the miller's house (a mill)")}
          <span className="ml-2 rounded-full border px-2 py-0.5 text-[10px] font-medium text-primary">
            {H69_TOTAL} {t("dokazov", "proofs")}
          </span>
        </h4>
        <ol className="mt-2 space-y-1.5 text-xs">
          {H69_ERAS.map((e) => (
            <li key={e.id} className="rounded border bg-card/60 px-2.5 py-1.5">
              <span className="font-semibold">
                {t(e.labelSi, e.labelEn)} · {t(e.spanSi, e.spanEn)}{" "}
              </span>
              <span className="text-muted-foreground">— {t(e.familiesSi, e.familiesEn)}</span>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-[11px] text-muted-foreground">
          {t(
            `»Vodenica« ×2 (1886 + 1924) + presek z Milek-družino ×${MILIC_H69_OVERLAP} (botra Katarina Milek 1898 — mreža h65↔h69).`,
            `»Miller's wife« ×2 (1886 + 1924) + the Milek-family overlap ×${MILIC_H69_OVERLAP} (godmother Katarina Milek 1898 — the h65↔h69 network).`,
          )}
        </p>
      </div>

      {/* sodbe */}
      <div className="mt-4 grid gap-3">
        {FORENSIC_VERDICTS.map((v) => (
          <div key={v.id} className={`rounded-lg border p-4 ${statusStyle[v.status]}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-semibold">{t(v.titleSi, v.titleEn)}</h4>
              <Badge variant="outline" className="shrink-0 bg-background/60 font-mono text-[10px]">
                {t(statusLabel[v.status][0], statusLabel[v.status][1])}
              </Badge>
            </div>
            <p className="mt-1.5 text-xs">{t(v.bodySi, v.bodyEn)}</p>
            {v.xOpenSi && (
              <p className="mt-2 rounded border border-dashed bg-background/60 px-2 py-1 text-[11px] text-muted-foreground">
                X-open: {t(v.xOpenSi, v.xOpenEn ?? v.xOpenSi)}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* duhovniški križ — rezultat */}
      <p className="mt-3 text-[11px] text-muted-foreground">
        {t(
          `Duhovniški križ (Weisel/Wenzel/Wessely): 04104 = ${PRIEST_CROSS["04104"]} (samo 1871) · 04105 = ${PRIEST_CROSS["04105"]} · 04106 = ${PRIEST_CROSS["04106"]} · 04894 = ${PRIEST_CROSS["04894"]} · 04455 = ${PRIEST_CROSS["04455"]} — brez neodvisnega dokaza, X-open pošteno ostaja.`,
          `The priests' cross (Weisel/Wenzel/Wessely): 04104 = ${PRIEST_CROSS["04104"]} (1871 only) · 04105 = ${PRIEST_CROSS["04105"]} · 04106 = ${PRIEST_CROSS["04106"]} · 04894 = ${PRIEST_CROSS["04894"]} · 04455 = ${PRIEST_CROSS["04455"]} — no independent proof, the X-open honestly remains.`,
        )}
      </p>
    </div>
  );
}

/** P1051: polni prepisi 1797–1885 — agregati (samo omembe hiš; brez rodoslovnih sklepov). */
function FullTranscripts1797() {
  const { lang, t } = useLang();
  const [q, setQ] = useState("");
  const [sq, setSq] = useState("");
  const [houseSort, setHouseSort] = useState<"no" | "total" | "first">("no");
  const [housesAllSeriesOnly, setHousesAllSeriesOnly] = useState(false);
  const houses = useMemo(() => {
    const filtered = FULL_HOUSES.filter(
      (h) => (q.trim() === "" || h.houseNo.includes(q.trim())) && (!housesAllSeriesOnly || h.series === 3),
    );
    if (houseSort === "total") return [...filtered].sort((a, b) => b.total - a.total || Number(a.houseNo) - Number(b.houseNo));
    if (houseSort === "first") return [...filtered].sort((a, b) => (a.firstYear ?? 9999) - (b.firstYear ?? 9999) || Number(a.houseNo) - Number(b.houseNo));
    return filtered;
  }, [q, houseSort, housesAllSeriesOnly]);
  const [surnameAll, setSurnameAll] = useState(false);
  const [nameAll, setNameAll] = useState(false);
  const surnamesDeath = useMemo(
    () => {
      const filtered = FULL_SURNAMES_DEATH.filter((s) => s.surname.toLowerCase().includes(sq.trim().toLowerCase()));
      return surnameAll ? filtered : filtered.slice(0, 30);
    },
    [sq, surnameAll],
  );
  const surnamesFather = useMemo(
    () => {
      const filtered = FULL_SURNAMES_FATHER.filter((s) => s.surname.toLowerCase().includes(sq.trim().toLowerCase()));
      return surnameAll ? filtered : filtered.slice(0, 30);
    },
    [sq, surnameAll],
  );
  // P1159: začetni izbor iz deljene povezave (#full-records-browser?...)
  const hashQ = (() => {
    try {
      const h = window.location.hash;
      return h.startsWith("#full-records-browser?") ? new URLSearchParams(h.slice("#full-records-browser?".length)) : null;
    } catch {
      return null;
    }
  })();
  const hashSeries = hashQ?.get("s");
  const [series, setSeries] = useState<"all" | "b" | "m" | "d">(
    hashSeries === "b" || hashSeries === "m" || hashSeries === "d" ? hashSeries : "all",
  );
  const [rq, setRq] = useState(hashQ?.get("q") ?? "");
  const [houseFilter, setHouseFilter] = useState<string | null>(() => {
    // P1067: klik na štetje v tabeli hiš 1825 odpre Matrike s to hišo
    try {
      const hq = hashQ?.get("h");
      if (hq && FULL_HOUSES.some((h) => h.houseNo === hq)) return hq;
      const v = sessionStorage.getItem("p1067-house");
      if (v) sessionStorage.removeItem("p1067-house");
      return v && FULL_HOUSES.some((h) => h.houseNo === v) ? v : null;
    } catch {
      return null;
    }
  });
  const [yearFilter, setYearFilter] = useState<number | null>(() => {
    const y = Number(hashQ?.get("y"));
    return y >= 1797 && y <= 1885 ? y : null;
  });
  const [bookFilter, setBookFilter] = useState<string>(hashQ?.get("book") ?? "all");
  const [uncertainOnly, setUncertainOnly] = useState(hashQ?.get("u") === "1");
  const [noHouseOnly, setNoHouseOnly] = useState(hashQ?.get("nh") === "1");
  const [sortDir, setSortDir] = useState<"asc" | "desc">(hashQ?.get("sort") === "desc" ? "desc" : "asc");
  const [twinOnly, setTwinOnly] = useState(hashQ?.get("tw") === "1");
  const [decadeFilter, setDecadeFilter] = useState<number | null>(() => {
    const d = Number(hashQ?.get("dec"));
    return d >= 1790 && d <= 1880 ? d : null;
  });
  const [monthFilter, setMonthFilter] = useState<string>(hashQ?.get("mo") ?? "all");
  const [ageFilter, setAgeFilter] = useState<string>(hashQ?.get("ag") ?? "all");
  const [sexFilter, setSexFilter] = useState<string>(hashQ?.get("sx") ?? "all");
  const [bothVillageOnly, setBothVillageOnly] = useState(hashQ?.get("bo") === "1");
  const [groomOnly, setGroomOnly] = useState(hashQ?.get("gh") === "1");
  const [brideOnly, setBrideOnly] = useState(hashQ?.get("bh") === "1");
  const [linkCopied, setLinkCopied] = useState(false);
  useEffect(() => {
    // P1159: ob prihodu prek deljene povezave se pomakni na brskalnik
    let shared = false;
    try {
      shared = window.location.hash.startsWith("#full-records-browser?");
    } catch {
      shared = false;
    }
    // P1067: ob prihodu iz tabele hiš se pomakni na brskalnik vpisov
    if (shared || houseFilter !== null) {
      const id = window.setTimeout(() => {
        document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 350);
      return () => window.clearTimeout(id);
    }
  }, []);
  const records = useMemo(() => {
    const needle = rq.trim().toLowerCase();
    return FULL_RECORDS.filter(
      (r) =>
        (series === "all" || r.s === series) &&
        (bookFilter === "all" || r.book === bookFilter || (bookFilter === "m-reg" && r.s === "m")) &&
        (!uncertainOnly || r.u) &&
        (!noHouseOnly || r.hs.length === 0) &&
        (!twinOnly || r.tw) &&
        (decadeFilter === null || Math.floor(r.y / 10) * 10 === decadeFilter) &&
        (monthFilter === "all" || (monthFilter === "unknown" ? r.mo === null : r.mo === Number(monthFilter))) &&
        (ageFilter === "all" || r.ag === ageFilter) &&
        (sexFilter === "all" || (sexFilter === "unknown" ? r.s === "d" && r.sx === null : r.sx === sexFilter)) &&
        (!bothVillageOnly || r.bo) &&
        (!groomOnly || r.gh) &&
        (!brideOnly || r.bh) &&
        (yearFilter === null || r.y === yearFilter) &&
        (houseFilter === null || r.hs.includes(houseFilter)) &&
        (needle === "" || `${r.title} ${r.detail} ${r.date} ${r.book} h. ${r.house}`.toLowerCase().includes(needle)),
    );
  }, [series, rq, houseFilter, yearFilter, bookFilter, uncertainOnly, noHouseOnly, twinOnly, decadeFilter, monthFilter, ageFilter, sexFilter, bothVillageOnly, groomOnly, brideOnly]);
  const [recLimit, setRecLimit] = useState(() => {
    const n = Number(hashQ?.get("n"));
    return n > 0 ? n : 100;
  });
  const orderedRecords = sortDir === "asc" ? records : [...records].reverse();
  const shownRecords = orderedRecords.slice(0, recLimit);
  const recCounts = {
    b: records.filter((r) => r.s === "b").length,
    m: records.filter((r) => r.s === "m").length,
    d: records.filter((r) => r.s === "d").length,
  };
  const recYearSpan = records.length
    ? `${Math.min(...records.map((r) => r.y))}–${Math.max(...records.map((r) => r.y))}`
    : "—";
  const recShare = records.length
    ? ((records.length / FULL_RECORDS.length) * 100).toFixed(1).replace(".", lang === "si" ? "," : ".")
    : lang === "si"
      ? "0,0"
      : "0.0";
  const maxDec = Math.max(...FULL_DECADES.map((d) => Math.max(d.baptism, d.marriage, d.death)));
  return (
    <div className="rounded-xl border bg-card/60 p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
        <BookOpen className="h-4 w-4 text-primary" aria-hidden />
        {t("Polni prepis matrik Gribelj 1797–1885", "Full parish transcripts of Griblje, 1797–1885")}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          "Zaključen dobesedni prepis vseh gribljevskih vpisov: krsti 1797–1885 in mrliči 1797–1885 ter poroke 1828–1873. Negotova branja so v virih označena z [~]. Tabela šteje zgolj omembe hišnih številk — ista številka skozi čas sama po sebi ne dokazuje iste rodbine.",
          "Completed verbatim transcription of all Griblje entries: baptisms and deaths 1797–1885 and marriages 1828–1873. Uncertain readings are marked [~] in the sources. The table counts house-number mentions only — the same number over time does not by itself prove the same family.",
        )}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(
          [
            [t("Krsti", "Baptisms"), FULL_TOTALS.baptisms, "b"],
            [t("Poroke", "Marriages"), FULL_TOTALS.marriages, "m"],
            [t("Mrliči", "Deaths"), FULL_TOTALS.deaths, "d"],
            [t("Hišnih številk", "House numbers"), FULL_TOTALS.houses, "houses"],
          ] as const
        ).map(([label, n, action]) => (
          <button
            key={label}
            onClick={() => {
              if (action === "houses") {
                document.getElementById("full-houses-table")?.scrollIntoView({ behavior: "smooth", block: "start" });
                return;
              }
              setSeries(action);
              setRq("");
              setHouseFilter(null);
              setYearFilter(null);
              setDecadeFilter(null);
              setMonthFilter("all");
              setAgeFilter("all");
              setSexFilter("all");
              setBookFilter("all");
              setUncertainOnly(false);
              setNoHouseOnly(false);
              setTwinOnly(false);
              setBothVillageOnly(false);
              setRecLimit(100);
              document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="rounded-lg border bg-background/60 p-3 text-center hover:bg-accent"
            title={
              action === "houses"
                ? t("Prikaži tabelo hiš", "Show the houses table")
                : t("Prikaži vpise te serije v brskalniku", "Show this series in the browser")
            }
          >
            <div className="text-2xl font-semibold tabular-nums">{n}</div>
            <div className="text-xs text-muted-foreground">{label}</div>
            <div className="text-[11px] tabular-nums text-muted-foreground">
              {action === "houses"
                ? `${FULL_TOTALS.housesAllSeries} ${t("v vseh treh serijah", "in all three series")}`
                : `${((n / FULL_RECORDS.length) * 100).toFixed(1).replace(".", lang === "si" ? "," : ".")} % ${t("vseh vpisov", "of all records")}`}
            </div>
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
        {FULL_BOOKS.map((b) => (
          <button
            key={b.signature}
            onClick={() => {
              setBookFilter(b.signature);
              setSeries(b.type === "baptism" ? "b" : "d");
              setYearFilter(null);
              setHouseFilter(null);
              setRecLimit(100);
              document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="rounded-full border px-2.5 py-1 hover:bg-accent"
            title={t("Prikaži vpise te knjige v brskalniku", "Show this book's records in the browser")}
          >
            {b.signature}: {b.entries} (
            {((b.entries / (b.type === "baptism" ? FULL_TOTALS.baptisms : FULL_TOTALS.deaths)) * 100).toFixed(1).replace(".", lang === "si" ? "," : ".")} %; {b.from}–{b.to})
          </button>
        ))}
        <button
          onClick={() => {
            setSeries("m");
            setBookFilter("all");
            setRq("");
            setHouseFilter(null);
            setYearFilter(null);
            setDecadeFilter(null);
            setMonthFilter("all");
            setAgeFilter("all");
            setSexFilter("all");
            setUncertainOnly(false);
            setNoHouseOnly(false);
            setTwinOnly(false);
            setBothVillageOnly(false);
            setRecLimit(100);
            document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="rounded-full border px-2.5 py-1 hover:bg-accent"
          title={t("Prikaži vse poroke v brskalniku (register brez signatur knjig)", "Show all marriages in the browser (register without book signatures)")}
        >
          {t("poročni register", "marriage register")}: {FULL_TOTALS.marriages} (1828–1873)
        </button>
        <button
          onClick={() => {
            setHousesAllSeriesOnly(true);
            document.getElementById("full-houses-table")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="rounded-full border px-2.5 py-1 hover:bg-accent"
          title={t("Prikaži samo hiše v vseh treh serijah", "Show only houses present in all three series")}
        >
          {t("hiš v vseh treh serijah", "houses in all three series")}: {FULL_TOTALS.housesAllSeries}
        </button>
      </div>

      <nav id="full-subsections-nav" aria-label={t("Pododseki matrik", "Parish register subsections")} className="mt-4 flex flex-wrap gap-1.5 text-xs scroll-mt-24">
        {(
          [
            [t("Desetletja", "Decades"), "full-decades"],
            [t("Sezonskost", "Seasonality"), "full-months"],
            [t("Poroke", "Marriages"), "full-marriages"],
            [t("Demografija", "Demographics"), "full-demography"],
            [t("Hiše", "Houses"), "full-houses-table"],
            [t("Priimki", "Surnames"), "full-surnames"],
            [t("Negotovosti", "Uncertainties"), "full-uncertainty"],
            [t("Imena", "Names"), "full-names"],
            [t("Zanimivosti", "Highlights"), "full-highlights"],
            [t("Brskalnik vpisov", "Record browser"), "full-records-browser"],
          ] as const
        ).map(([label, id]) => (
          <button
            key={id}
            onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
            className="rounded-full border px-2.5 py-1 text-muted-foreground hover:bg-accent hover:text-primary"
          >
            {label}
          </button>
        ))}
      </nav>

      <h4 id="full-decades" className="mt-5 scroll-mt-24 font-medium">{t("Vpisi po desetletjih", "Entries by decade")}</h4>
      <p className="mt-1 text-xs text-muted-foreground">
        {t(
          "Klik na desetletje prikaže vse njegove vpise (številka pod desetletjem je njihova vsota), klik na obarvani stolpec pa vpise izbrane serije v tem desetletju; ob stolpcu je delež serije med vsemi vpisi desetletja.",
          "Clicking a decade shows all its records (the number below the decade is their sum), while clicking a coloured bar shows the selected series within that decade; next to each bar is the series' share of all entries in the decade.",
        )}
      </p>
      <div className="mt-2 space-y-1.5 text-xs">
        {FULL_DECADES.map((d) => (
          <div key={d.decade} className="grid grid-cols-[3.5rem_1fr] items-center gap-2">
            <button
              onClick={() => {
                setDecadeFilter(d.decade);
                setYearFilter(null);
                setRecLimit(100);
                document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="rounded px-1 text-left tabular-nums text-muted-foreground hover:bg-accent hover:text-primary"
              title={t("Prikaži vpise desetletja v brskalniku", "Show this decade's records in the browser")}
            >
              <span>{d.decade}.</span>
              <span className="block text-[10px]">{d.baptism + d.marriage + d.death}</span>
            </button>
            <div className="space-y-0.5">
              {(
                [
                  ["baptism", "b", d.baptism, "bg-emerald-600/70"],
                  ["marriage", "m", d.marriage, "bg-amber-600/70"],
                  ["death", "d", d.death, "bg-rose-700/60"],
                ] as const
              ).map(([k, sk, n, cls]) => (
                <button
                  key={k}
                  onClick={() => {
                    setSeries(sk);
                    setDecadeFilter(d.decade);
                    setYearFilter(null);
                    setRecLimit(100);
                    document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="flex w-full items-center gap-2 rounded px-0.5 hover:bg-accent"
                  title={t("Prikaži vpise te serije in desetletja v brskalniku", "Show this series and decade in the browser")}
                >
                  <div className={`h-2 rounded ${cls}`} style={{ width: `${Math.max(1, (n / maxDec) * 100)}%` }} />
                  <span className="tabular-nums text-muted-foreground">
                    {n} · {d.baptism + d.marriage + d.death ? ((n / (d.baptism + d.marriage + d.death)) * 100).toFixed(1).replace(".", lang === "si" ? "," : ".") : "0"} %
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-4 text-xs text-muted-foreground">
        <span><span className="mr-1 inline-block h-2 w-2 rounded bg-emerald-600/70" />{t("krsti", "baptisms")}</span>
        <span><span className="mr-1 inline-block h-2 w-2 rounded bg-amber-600/70" />{t("poroke", "marriages")}</span>
        <span><span className="mr-1 inline-block h-2 w-2 rounded bg-rose-700/60" />{t("mrliči", "deaths")}</span>
      </div>

      <h4 id="full-years" className="mt-5 scroll-mt-24 font-medium">{t("Letni potek 1797–1885", "Year by year, 1797–1885")}</h4>
      <p className="mt-1 text-xs text-muted-foreground">
        {t(
          "Vsaka trojica stolpcev je eno leto (zeleno krsti, oranžno poroke, roza mrliči; ista lestvica); klik na leto prikaže njegove vpise v brskalniku spodaj. Poročni register zajema le leta 1828–1873, zato zunaj tega obdobja poročnega stolpca ni. Največ mrličev je vpisanih v letih 1849 (53), 1873 (40) in 1853 (38); v 27 od 89 let je vpisanih mrličev več kot krstov. Gre za opis prepisov — brez sklepa o vzrokih posameznih vrhov.",
          "Each trio of bars is one year (green baptisms, orange marriages, pink deaths; same scale); clicking a year shows its records in the browser below. The marriage register covers only 1828–1873, so there is no marriage bar outside that period. The most deaths were recorded in 1849 (53), 1873 (40) and 1853 (38); in 27 of 89 years deaths outnumber baptisms. This describes the transcripts — no conclusion is drawn about the causes of individual peaks.",
        )}
      </p>
      <div className="mt-2 flex h-28 items-end gap-px overflow-hidden" role="img" aria-label={t("Letno število krstov, porok in mrličev 1797–1885", "Yearly baptisms, marriages and deaths 1797–1885")}>
        {FULL_YEARS.map((r) => (
          <button
            key={r.y}
            onClick={() => {
              setYearFilter(r.y);
              setRecLimit(100);
              document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className={`flex flex-1 items-end gap-px rounded-t hover:bg-accent ${yearFilter === r.y ? "bg-primary/15" : ""}`}
            title={`${r.y}: ${r.baptism} / ${r.marriage} / ${r.death} — ${t("prikaži vpise", "show records")}`}
            aria-label={`${r.y}: ${r.baptism} / ${r.marriage} / ${r.death}`}
          >
            <div className="w-1/3 rounded-t bg-emerald-600/70" style={{ height: `${Math.max(2, (r.baptism / 53) * 100)}%` }} />
            <div className="w-1/3 rounded-t bg-amber-600/70" style={{ height: `${r.marriage ? Math.max(2, (r.marriage / 53) * 100) : 0}%` }} />
            <div className="w-1/3 rounded-t bg-rose-700/60" style={{ height: `${Math.max(2, (r.death / 53) * 100)}%` }} />
          </button>
        ))}
      </div>
      <div className="mt-1.5 flex gap-4 text-xs text-muted-foreground">
        <span><span className="mr-1 inline-block h-2 w-2 rounded bg-emerald-600/70" />{t("krsti", "baptisms")}</span>
        <span><span className="mr-1 inline-block h-2 w-2 rounded bg-amber-600/70" />{t("poroke (1828–1873)", "marriages (1828–1873)")}</span>
        <span><span className="mr-1 inline-block h-2 w-2 rounded bg-rose-700/60" />{t("mrliči", "deaths")}</span>
      </div>
      <div className="flex justify-between text-[10px] tabular-nums text-muted-foreground">
        <span>1797</span>
        <span>1825</span>
        <span>1850</span>
        <span>1875</span>
        <span>1885</span>
      </div>

      <h4 id="full-months" className="mt-5 scroll-mt-24 font-medium">{t("Vpisi po mesecih (sezonskost)", "Entries by month (seasonality)")}</h4>
      <p className="mt-1 text-xs text-muted-foreground">
        {t(
          `Mesec je bran iz zapisa datuma; ${FULL_MONTHLY.baptism.unknown + FULL_MONTHLY.marriage.unknown + FULL_MONTHLY.death.unknown} vpisov z dvoumnim ali manjkajočim mesecem ni razvrščenih. Poroke se kopičijo februarja (pustni čas), krsti jeseni, mrliči pa poleti — kot zapisano opažanje iz vira. Klik na mesec prikaže vse serije tega meseca (številka pod mesecem je njuna vsota), klik na stolpec pa izbrano serijo; ob stolpcu je delež serije med vsemi vpisi meseca.`,
          `The month is read from the date as written; ${FULL_MONTHLY.baptism.unknown + FULL_MONTHLY.marriage.unknown + FULL_MONTHLY.death.unknown} entries with an ambiguous or missing month are unclassified. Marriages cluster in February (carnival season), baptisms in autumn and deaths in summer — an observation from the source as written. Clicking a month shows all series for that month (the number below the month is their sum); clicking a bar shows the selected series; next to each bar is the series' share of all entries in the month.`,
        )}
      </p>
      <div className="mt-2 space-y-1 text-xs">
        {(
          [
            ["jan", "Jan"], ["feb", "Feb"], ["mar", "Mar"], ["apr", "Apr"],
            ["maj", "May"], ["jun", "Jun"], ["jul", "Jul"], ["avg", "Aug"],
            ["sep", "Sep"], ["okt", "Oct"], ["nov", "Nov"], ["dec", "Dec"],
          ] as const
        ).map(([si, en], i) => (
          <div key={si} className="grid grid-cols-[2.5rem_1fr] items-center gap-2">
            <button
              onClick={() => {
                setSeries("all");
                setMonthFilter(String(i + 1));
                setYearFilter(null);
                setDecadeFilter(null);
                setRecLimit(100);
                document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="rounded px-0.5 text-left text-muted-foreground hover:bg-accent hover:text-primary"
              title={t("Prikaži vse vpise tega meseca", "Show all records in this month")}
            >
              <span>{lang === "si" ? si : en}</span>
              <span className="block text-[10px] tabular-nums">
                {FULL_MONTHLY.baptism.months[i] + FULL_MONTHLY.marriage.months[i] + FULL_MONTHLY.death.months[i]}
              </span>
            </button>
            <div className="space-y-0.5">
              {(
                [
                  ["b", FULL_MONTHLY.baptism.months[i], "bg-emerald-600/70"],
                  ["m", FULL_MONTHLY.marriage.months[i], "bg-amber-600/70"],
                  ["d", FULL_MONTHLY.death.months[i], "bg-rose-700/60"],
                ] as const
              ).map(([sk, n, cls]) => (
                <button
                  key={sk}
                  onClick={() => {
                    setSeries(sk);
                    setMonthFilter(String(i + 1));
                    setYearFilter(null);
                    setDecadeFilter(null);
                    setRecLimit(100);
                    document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="flex w-full items-center gap-2 rounded px-0.5 text-left hover:bg-accent"
                  title={t("Prikaži vpise tega meseca v brskalniku", "Show this month's records in the browser")}
                >
                  <div className={`h-2 rounded ${cls}`} style={{ width: `${Math.max(1, (n / 176) * 100)}%` }} />
                  <span className="tabular-nums text-muted-foreground">
                    {n} · {FULL_MONTHLY.baptism.months[i] + FULL_MONTHLY.marriage.months[i] + FULL_MONTHLY.death.months[i] ? ((n / (FULL_MONTHLY.baptism.months[i] + FULL_MONTHLY.marriage.months[i] + FULL_MONTHLY.death.months[i])) * 100).toFixed(1).replace(".", lang === "si" ? "," : ".") : "0"} %
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h4 id="full-marriages" className="mt-5 scroll-mt-24 font-medium">{t("Poroke 1828–1873: izvor zakoncev", "Marriages 1828–1873: origin of the spouses")}</h4>
      <p className="mt-1 text-xs text-muted-foreground">
        {t(
          "Šteje se vpisana gribljevska hišna številka zakonca; kraj brez številke ali iz drugega kraja tu ni štet kot gribljevski. Register sam označuje poroko kot znotraj Gribelj, kadar sta oba iz vasi.",
          "A spouse counts as from Griblje when a Griblje house number is recorded; a place without a number or another village does not count here. The register itself marks a marriage as within Griblje when both spouses are from the village.",
        )}
      </p>
      <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          [t("Oboje iz Gribelj", "Both from Griblje"), FULL_MARRIAGE_STATS.bothVillage, "both"],
          [t("Ženin z gribljevsko hišo", "Groom with Griblje house"), FULL_MARRIAGE_STATS.groomWithHouse, "groom"],
          [t("Nevesta z gribljevsko hišo", "Bride with Griblje house"), FULL_MARRIAGE_STATS.brideWithHouse, "bride"],
          [t("Brez gribljevske hiše obeh", "Neither with Griblje house"), FULL_MARRIAGE_STATS.neitherWithHouse, "neither"],
        ].map(([label, n, act]) => {
          const inner = (
            <>
              <div className="text-2xl font-semibold tabular-nums">{n}</div>
              <div className="text-xs text-muted-foreground">{label}</div>
              <div className="text-[11px] tabular-nums text-muted-foreground">
                {((Number(n) / FULL_MARRIAGE_STATS.total) * 100).toFixed(1).replace(".", lang === "si" ? "," : ".")} %
              </div>
            </>
          );
          return act ? (
            <button
              key={label}
              onClick={() => {
                setSeries("m");
                setBothVillageOnly(act === "both");
                setNoHouseOnly(act === "neither");
                setGroomOnly(act === "groom");
                setBrideOnly(act === "bride");
                setRecLimit(100);
                document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="rounded-lg border bg-background/60 p-3 text-center hover:bg-accent"
              title={t("Prikaži te poroke v brskalniku", "Show these marriages in the browser")}
            >
              {inner}
            </button>
          ) : (
            <div key={label} className="rounded-lg border bg-background/60 p-3 text-center">
              {inner}
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
        {FULL_MARRIAGE_STATS.decades.map((d) => (
          <button
            key={d.decade}
            onClick={() => {
              setSeries("m");
              setDecadeFilter(d.decade);
              setYearFilter(null);
              setBothVillageOnly(true);
              setNoHouseOnly(false);
              setRecLimit(100);
              document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="rounded-full border px-2.5 py-1 tabular-nums hover:bg-accent"
            title={t("Prikaži poroke desetletja z obema iz Gribelj", "Show this decade's marriages with both spouses from Griblje")}
          >
            {d.decade}.: {d.both}/{d.total} {t("oboje", "both")} ({d.total ? Math.round((d.both / d.total) * 100) : 0} %)
          </button>
        ))}
      </div>

      <h4 id="full-demography" className="mt-5 scroll-mt-24 font-medium">{t("Mrliči: starost in spol", "Deaths: age and sex")}</h4>
      <p className="mt-1 text-xs text-muted-foreground">
        {t(
          `Starost je razvrščena iz zapisa v vpišu (meseci/dni = manj kot 1 leto); pri ${FULL_DEATH_DEMO.ageUnknown} vpisih starost ni berljiva in je šteta posebej. Gre za opis prepisov, ne za demografsko rekonstrukcijo prebivalstva.`,
          `Age is grouped from the entry's own record (months/days = under 1 year); for ${FULL_DEATH_DEMO.ageUnknown} entries the age is illegible and counted separately. This describes the transcripts, not a demographic reconstruction of the population.`,
        )}
      </p>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border bg-background/60 p-3">
          <div className="text-xs font-medium text-muted-foreground">{t("Starostne skupine (vsa leta)", "Age groups (all years)")}</div>
          <div className="mt-2 space-y-1 text-xs">
            {FULL_DEATH_DEMO.ageGroups.map((g) => (
              <button
                key={g.group}
                onClick={() => {
                  setSeries("d");
                  setAgeFilter(g.group);
                  setRecLimit(100);
                  document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="grid w-full grid-cols-[4.5rem_1fr_5.2rem] items-center gap-2 rounded px-0.5 text-left hover:bg-accent"
                title={t("Prikaži te zapise v brskalniku", "Show these records in the browser")}
              >
                <span className="tabular-nums text-muted-foreground">
                  {g.group === "neznano" ? t("neznano", "unknown") : `${g.group} ${t("let", "yrs")}`}
                </span>
                <div className="h-2 rounded bg-rose-700/60" style={{ width: `${Math.max(1, (g.count / 304) * 100)}%` }} />
                <span className="text-right tabular-nums">
                  {g.count} · {((g.count / FULL_TOTALS.deaths) * 100).toFixed(1).replace(".", lang === "si" ? "," : ".")} %
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-lg border bg-background/60 p-3">
          <div className="text-xs font-medium text-muted-foreground">{t("Spol po desetletjih", "Sex by decade")}</div>
          <table className="mt-2 w-full text-xs">
            <thead className="text-left text-muted-foreground">
              <tr>
                <th className="py-0.5">{t("Desetletje", "Decade")}</th>
                <th className="py-0.5 text-right">{t("moški", "male")}</th>
                <th className="py-0.5 text-right">{t("ženske", "female")}</th>
                <th className="py-0.5 text-right">{t("neznano", "unknown")}</th>
                <th className="py-0.5 text-right">{t("Skupaj", "Total")}</th>
              </tr>
            </thead>
            <tbody>
              {FULL_DEATH_DEMO.decades.map((d) => (
                <tr key={d.decade} className="border-t">
                  <td className="py-0.5 tabular-nums">
                    <button
                      onClick={() => {
                        setSeries("d");
                        setDecadeFilter(d.decade);
                        setYearFilter(null);
                        setSexFilter("all");
                        setRecLimit(100);
                        document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className="rounded px-0.5 hover:bg-accent hover:text-primary"
                      title={t("Prikaži mrliče desetletja v brskalniku", "Show this decade's deaths in the browser")}
                    >
                      {d.decade}.
                    </button>
                  </td>
                  {(
                    [
                      ["m", d.male],
                      ["f", d.female],
                      ["unknown", d.unknown],
                    ] as const
                  ).map(([sx, n]) => (
                    <td key={sx} className="py-0.5 text-right tabular-nums">
                      <button
                        onClick={() => {
                          setSeries("d");
                          setDecadeFilter(d.decade);
                          setYearFilter(null);
                          setSexFilter(sx);
                          setRecLimit(100);
                          document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                        }}
                        className="rounded px-0.5 hover:bg-accent hover:text-primary"
                        title={t("Prikaži te zapise v brskalniku", "Show these records in the browser")}
                      >
                        {sx === "unknown" ? n || "—" : n}
                      </button>
                    </td>
                  ))}
                  <td className="py-0.5 text-right font-medium tabular-nums">
                    <button
                      onClick={() => {
                        setSeries("d");
                        setDecadeFilter(d.decade);
                        setYearFilter(null);
                        setSexFilter("all");
                        setRecLimit(100);
                        document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className="rounded px-0.5 hover:bg-accent hover:text-primary"
                      title={t("Prikaži mrliče desetletja v brskalniku", "Show this decade's deaths in the browser")}
                    >
                      {d.male + d.female + d.unknown}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t font-semibold">
                <td className="py-0.5">{t("Skupaj", "Total")}</td>
                {(
                  [
                    ["m", FULL_DEATH_DEMO.decades.reduce((a, d) => a + d.male, 0)],
                    ["f", FULL_DEATH_DEMO.decades.reduce((a, d) => a + d.female, 0)],
                    ["unknown", FULL_DEATH_DEMO.decades.reduce((a, d) => a + d.unknown, 0)],
                  ] as const
                ).map(([sx, n]) => (
                  <td key={sx} className="py-0.5 text-right tabular-nums">
                    <button
                      onClick={() => {
                        setSeries("d");
                        setDecadeFilter(null);
                        setYearFilter(null);
                        setSexFilter(sx);
                        setRecLimit(100);
                        document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className="rounded px-0.5 hover:bg-accent hover:text-primary"
                      title={t("Prikaži te zapise v brskalniku", "Show these records in the browser")}
                    >
                      {n}
                    </button>
                  </td>
                ))}
                <td className="py-0.5 text-right tabular-nums">
                  <button
                    onClick={() => {
                      setSeries("d");
                      setDecadeFilter(null);
                      setYearFilter(null);
                      setSexFilter("all");
                      setRecLimit(100);
                      document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="rounded px-0.5 hover:bg-accent hover:text-primary"
                    title={t("Prikaži vse mrliče v brskalniku", "Show all deaths in the browser")}
                  >
                    {FULL_DEATH_DEMO.decades.reduce((a, d) => a + d.male + d.female + d.unknown, 0)}
                  </button>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div id="full-houses-table" className="mt-5 flex flex-wrap items-center gap-2 scroll-mt-24">
        <h4 className="font-medium">{t("Hiše skozi tri serije", "Houses across the three series")}</h4>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("Išči hišno številko …", "Search house number …")}
          className="ml-auto w-48 rounded-md border bg-background px-3 py-1.5 text-sm"
          aria-label={t("Išči hišno številko", "Search house number")}
        />
        <select
          value={houseSort}
          onChange={(e) => setHouseSort(e.target.value as "no" | "total" | "first")}
          className="rounded-md border bg-background px-3 py-1.5 text-sm"
          aria-label={t("Sortiranje hiš", "House sorting")}
        >
          <option value="no">{t("po hišni številki", "by house number")}</option>
          <option value="total">{t("po številu omemb", "by number of mentions")}</option>
          <option value="first">{t("po prvem letu omembe", "by first mention year")}</option>
        </select>
        <label className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={housesAllSeriesOnly}
            onChange={(e) => setHousesAllSeriesOnly(e.target.checked)}
            className="h-4 w-4 accent-primary"
          />
          {t(`samo v vseh treh serijah (${FULL_TOTALS.housesAllSeries})`, `only in all three series (${FULL_TOTALS.housesAllSeries})`)}
        </label>
      </div>
      <div className="mt-2 max-h-96 overflow-auto rounded-lg border">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-card text-left text-xs text-muted-foreground">
            <tr>
              <th className="px-3 py-2">{t("Hiša", "House")}</th>
              <th className="px-3 py-2 text-right">{t("Krsti", "Baptisms")}</th>
              <th className="px-3 py-2 text-right">{t("Poroke", "Marriages")}</th>
              <th className="px-3 py-2 text-right">{t("Mrliči", "Deaths")}</th>
              <th className="px-3 py-2 text-right">{t("Skupaj", "Total")}</th>
              <th className="px-3 py-2 text-right">{t("Obdobje omemb", "Mention span")}</th>
              <th className="px-3 py-2" />
            </tr>
          </thead>
          <tbody>
            {houses.map((h) => (
              <tr key={h.houseNo} className="border-t">
                <td className="px-3 py-1.5 font-medium tabular-nums">{h.houseNo}</td>
                <td className="px-3 py-1.5 text-right tabular-nums">{h.baptisms || "—"}</td>
                <td className="px-3 py-1.5 text-right tabular-nums">{h.marriages || "—"}</td>
                <td className="px-3 py-1.5 text-right tabular-nums">{h.deaths || "—"}</td>
                <td className="px-3 py-1.5 text-right font-semibold tabular-nums">{h.total}</td>
                <td className="px-3 py-1.5 text-right tabular-nums text-muted-foreground">
                  {h.firstYear}–{h.lastYear}
                </td>
                <td className="px-3 py-1.5 text-right">
                  <button
                    onClick={() => {
                      setHouseFilter(h.houseNo);
                      setRecLimit(100);
                      document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="rounded-full border border-primary/40 px-2.5 py-0.5 text-xs text-primary hover:bg-accent"
                  >
                    {t("vpisi", "records")}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {houses.length === 0 && (
          <p className="p-3 text-sm text-muted-foreground">{t("Ni zadetkov.", "No matches.")}</p>
        )}
      </div>
      <p className="mt-1 text-xs text-muted-foreground" aria-live="polite">
        {t(
          `Prikazanih ${houses.length} od ${FULL_HOUSES.length} hiš · vsote prikazanih — krsti ${houses.reduce((a, h) => a + h.baptisms, 0)}, poroke ${houses.reduce((a, h) => a + h.marriages, 0)}, mrliči ${houses.reduce((a, h) => a + h.deaths, 0)}, skupaj ${houses.reduce((a, h) => a + h.total, 0)} omemb.`,
          `Showing ${houses.length} of ${FULL_HOUSES.length} houses · sums of those shown — baptisms ${houses.reduce((a, h) => a + h.baptisms, 0)}, marriages ${houses.reduce((a, h) => a + h.marriages, 0)}, deaths ${houses.reduce((a, h) => a + h.deaths, 0)}, total ${houses.reduce((a, h) => a + h.total, 0)} mentions.`,
        )}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <h4 id="full-surnames" className="scroll-mt-24 font-medium">{t("Kazalo priimkov (kot so zapisani)", "Surname index (as written)")}</h4>
        <input
          value={sq}
          onChange={(e) => setSq(e.target.value)}
          placeholder={t("Išči priimek …", "Search surname …")}
          className="ml-auto w-48 rounded-md border bg-background px-3 py-1.5 text-sm"
          aria-label={t("Išči priimek", "Search surname")}
        />
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {t(
          "Oblike niso združene (npr. Šimec/Šimic, Krišan/Križan, Pesdirz/Pedvirz/Pezdirc štejejo ločeno) — iz štetja ne sledi sklep o istovetnosti oseb ali družin. Privzeto je prikazanih prvih 30 zadetkov; s spodnjim gumbom prikažete vse oblike.",
          "Forms are not merged (e.g. Šimec/Šimic, Krišan/Križan, Pesdirz/Pedvirz/Pezdirc count separately) — counts imply no identity of persons or families. The first 30 matches are shown by default; use the button below to show all forms.",
        )}
      </p>
      <button
        onClick={() => setSurnameAll((v) => !v)}
        className="mt-2 rounded-full border border-primary/40 px-3 py-1 text-xs font-medium text-primary hover:bg-accent"
        aria-expanded={surnameAll}
      >
        {surnameAll
          ? t("Prikaži prvih 30 priimkov", "Show the first 30 surnames")
          : t(
              `Prikaži vse priimke (${FULL_TOTALS.deathSurnameForms} + ${FULL_TOTALS.fatherSurnameForms} oblik)`,
              `Show all surnames (${FULL_TOTALS.deathSurnameForms} + ${FULL_TOTALS.fatherSurnameForms} forms)`,
            )}
      </button>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        {(
          [
            [t(`Priimki pokojnih (${FULL_TOTALS.deathSurnameEntries} vpisov, ${FULL_TOTALS.deathSurnameForms} oblik)`, `Surnames of the deceased (${FULL_TOTALS.deathSurnameEntries} entries, ${FULL_TOTALS.deathSurnameForms} forms)`), surnamesDeath, FULL_TOTALS.deathSurnameForms, FULL_TOTALS.deathSurnameEntries],
            [t(`Priimki očetov pri krstih (${FULL_TOTALS.fatherSurnameEntries} vpisov, ${FULL_TOTALS.fatherSurnameForms} oblik)`, `Fathers' surnames at baptisms (${FULL_TOTALS.fatherSurnameEntries} entries, ${FULL_TOTALS.fatherSurnameForms} forms)`), surnamesFather, FULL_TOTALS.fatherSurnameForms, FULL_TOTALS.fatherSurnameEntries],
          ] as const
        ).map(([title, list, forms, entries]) => (
          <div key={title} className="min-w-0 rounded-lg border bg-background/60 p-3">
            <div className="text-xs font-medium text-muted-foreground">{title}</div>
            <div className="mt-0.5 text-[11px] tabular-nums text-muted-foreground" aria-live="polite">
              {t(`prikazanih ${list.length} od ${forms} oblik`, `showing ${list.length} of ${forms} forms`)}
            </div>
            <ul className="mt-2 space-y-1 text-sm">
              {list.map((s) => (
                <li key={s.surname}>
                  <button
                    onClick={() => {
                      setRq(s.surname);
                      setHouseFilter(null);
                      setYearFilter(null);
                      setRecLimit(100);
                      document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="flex w-full items-baseline justify-between gap-2 rounded px-1 text-left hover:bg-accent"
                    title={t("Prikaži zapise s tem priimkom v brskalniku", "Show records with this surname in the browser")}
                  >
                    <span className="[overflow-wrap:anywhere]">{s.surname}</span>
                    <span className="shrink-0 tabular-nums text-muted-foreground">
                      {s.count}× ({((s.count / entries) * 100).toFixed(1).replace(".", lang === "si" ? "," : ".")} %) · {s.from}–{s.to}
                    </span>
                  </button>
                </li>
              ))}
              {list.length === 0 && <li className="text-muted-foreground">{t("Ni zadetkov.", "No matches.")}</li>}
            </ul>
          </div>
        ))}
      </div>

      <h4 id="full-uncertainty" className="mt-5 scroll-mt-24 font-medium">{t("Negotova branja [~] — preglednost prepisa", "Uncertain readings [~] — transcription transparency")}</h4>
      <p className="mt-1 text-xs text-muted-foreground">
        {t(
          "Oznaka [~] pomeni, da je rokopis na tem mestu neenoznačno berljiv; prepis takih mest ne ugiba, ampak negotovost obdrži. Datumi in hišne številke so skoraj povsem zanesljivi — negotovost je večinoma pri kurzivno pisanih imenih in vzrokih smrti. Pri vsakem polju sta navedena število vpisov s tem negotovim poljem in njegov delež vseh vpisov serije; vpis ima lahko več negotovih polj hkrati.",
          "The mark [~] means the handwriting is ambiguous at that point; the transcription does not guess but keeps the uncertainty. Dates and house numbers are almost fully reliable — uncertainty lies mostly in cursive names and causes of death. Each field shows the number of entries with that uncertain field and its share of all entries in the series; an entry may have several uncertain fields at once.",
        )}
      </p>
      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        {(
          [
            ["baptism", "b", t("Krsti", "Baptisms")],
            ["marriage", "m", t("Poroke", "Marriages")],
            ["death", "d", t("Mrliči", "Deaths")],
          ] as const
        ).map(([k, sk, label]) => (
          <div key={k} className="min-w-0 rounded-lg border bg-background/60 p-3">
            <div className="text-xs font-medium text-muted-foreground">
              {label}: {FULL_UNCERTAINTY[k].withUncertain}/{FULL_UNCERTAINTY[k].total}{" "}
              {t("z vsaj enim [~]", "with at least one [~]")} (
              {((FULL_UNCERTAINTY[k].withUncertain / FULL_UNCERTAINTY[k].total) * 100).toFixed(1).replace(".", lang === "si" ? "," : ".")} %)
            </div>
            <button
              onClick={() => {
                setSeries(sk);
                setUncertainOnly(true);
                setHouseFilter(null);
                setYearFilter(null);
                setBookFilter("all");
                setRq("");
                setRecLimit(100);
                document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="mt-1.5 rounded-full border border-primary/40 px-2.5 py-0.5 text-xs text-primary hover:bg-accent"
            >
              {t("prikaži v brskalniku", "show in browser")}
            </button>
            <ul className="mt-2 space-y-1 text-xs">
              {FULL_UNCERTAINTY[k].fields.map((f) => (
                <li key={f.field} className="flex items-baseline justify-between gap-2">
                  <span className="[overflow-wrap:anywhere]">
                    {{
                      datum: t("datum", "date"),
                      otrok: t("otrok", "child"),
                      hisa: t("hiša", "house"),
                      oce: t("oče", "father"),
                      mati: t("mati", "mother"),
                      botri: t("botri", "godparents"),
                      zenin: t("ženin", "groom"),
                      nevesta: t("nevesta", "bride"),
                      pokojni: t("pokojni", "deceased"),
                      spol: t("spol", "sex"),
                      starost: t("starost", "age"),
                      vzrok_opomba: t("vzrok / opomba", "cause / note"),
                    }[f.field] ?? f.field}
                  </span>
                  <span className="shrink-0 tabular-nums">
                    {f.count} · {((f.count / FULL_UNCERTAINTY[k].total) * 100).toFixed(1).replace(".", lang === "si" ? "," : ".")} %
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h4 id="full-names" className="mt-5 scroll-mt-24 font-medium">{t("Krstna imena otrok (kot so zapisana)", "Children's baptismal names (as written)")}</h4>
      <p className="mt-1 text-xs text-muted-foreground">
        {t(
          `${FULL_NAMES.counted} od ${FULL_TOTALS.baptisms} krstov ima berljivo krstno ime (${FULL_NAMES.distinct} različnih oblik; ${FULL_NAMES.unnamed} vpisov je brez imena, npr. mrtvorojeni ali krst v sili). Oblike niso združene — Catharina in Katharina, Johann in Joannes štejejo ločeno.`,
          `${FULL_NAMES.counted} of ${FULL_TOTALS.baptisms} baptisms have a legible given name (${FULL_NAMES.distinct} distinct forms; ${FULL_NAMES.unnamed} entries have no name, e.g. stillborn or emergency baptisms). Forms are not merged — Catharina and Katharina, Johann and Joannes count separately.`,
        )}
      </p>
      <button
        onClick={() => setNameAll((v) => !v)}
        className="mt-2 rounded-full border border-primary/40 px-3 py-1 text-xs font-medium text-primary hover:bg-accent"
        aria-expanded={nameAll}
      >
        {nameAll
          ? t("Prikaži prvih 24 imen", "Show the first 24 names")
          : t(`Prikaži vsa imena (${FULL_NAMES.distinct} oblik)`, `Show all names (${FULL_NAMES.distinct} forms)`)}
      </button>
      <span className="ml-2 text-[11px] tabular-nums text-muted-foreground" aria-live="polite">
        {t(
          `prikazanih ${nameAll ? FULL_NAMES.names.length : Math.min(24, FULL_NAMES.names.length)} od ${FULL_NAMES.distinct} oblik`,
          `showing ${nameAll ? FULL_NAMES.names.length : Math.min(24, FULL_NAMES.names.length)} of ${FULL_NAMES.distinct} forms`,
        )}
      </span>
      <div className="mt-2 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2 lg:grid-cols-3">
        {(nameAll ? FULL_NAMES.names : FULL_NAMES.names.slice(0, 24)).map((n) => (
          <button
            key={n.name}
            onClick={() => {
              setRq(n.name);
              setHouseFilter(null);
              setYearFilter(null);
              setRecLimit(100);
              document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="flex items-baseline justify-between gap-2 rounded px-1 text-left hover:bg-accent"
            title={t("Prikaži zapise s tem imenom v brskalniku", "Show records with this name in the browser")}
          >
            <span>{n.name}</span>
            <span className="shrink-0 tabular-nums text-muted-foreground">
              {n.count}× ({((n.count / FULL_NAMES.counted) * 100).toFixed(1).replace(".", lang === "si" ? "," : ".")} %) · {n.from}–{n.to}
            </span>
          </button>
        ))}
      </div>

      <h4 id="full-highlights" className="mt-5 scroll-mt-24 font-medium">{t("Zanimivosti iz matrik (kot je zapisano)", "Notable entries (as written)")}</h4>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <div className="min-w-0 rounded-lg border bg-background/60 p-3">
          <div className="text-xs font-medium text-muted-foreground">{t("Najvišje zapisane starosti ob smrti", "Highest recorded ages at death")}</div>
          <ul className="mt-2 space-y-1 text-sm">
            {FULL_HIGHLIGHTS.oldest.map((o) => (
              <li key={`${o.name}-${o.year}`}>
                <button
                  onClick={() => {
                    setSeries("d");
                    setRq(o.name);
                    setYearFilter(o.year);
                    setHouseFilter(o.house);
                    setBookFilter("all");
                    setUncertainOnly(false);
                    setNoHouseOnly(false);
                    setRecLimit(100);
                    document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="flex w-full items-baseline justify-between gap-2 rounded px-1 text-left hover:bg-accent"
                  title={t("Prikaži ta zapis v brskalniku", "Show this record in the browser")}
                >
                  <span className="[overflow-wrap:anywhere]">{o.name}</span>
                  <span className="shrink-0 tabular-nums text-muted-foreground">
                    {o.age} {t("let", "yrs")} · {o.year} · h. {o.house}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 rounded-lg border bg-background/60 p-3">
          <div className="text-xs font-medium text-muted-foreground">{t("Omembe bolezni in posebni zapisi", "Disease mentions and special entries")}</div>
          <ul className="mt-2 space-y-1.5 text-sm">
            <li>
              „Cholera“ {t("v vzroku/opombi", "in cause/note")}:{" "}
              {FULL_HIGHLIGHTS.cholera.map((c) => (
                <button
                  key={c.y}
                  onClick={() => {
                    setSeries("d");
                    setRq("Cholera");
                    setYearFilter(c.y);
                    setHouseFilter(null);
                    setBookFilter("all");
                    setUncertainOnly(false);
                    setNoHouseOnly(false);
                    setRecLimit(100);
                    document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="mr-1 rounded px-0.5 text-primary hover:bg-accent hover:underline"
                  title={t("Prikaži te zapise v brskalniku", "Show these records in the browser")}
                >
                  {c.y} ({c.count})
                </button>
              ))}
              <button
                onClick={() => {
                  setSeries("d");
                  setRq("Cholera");
                  setYearFilter(null);
                  setHouseFilter(null);
                  setBookFilter("all");
                  setUncertainOnly(false);
                  setNoHouseOnly(false);
                  setRecLimit(100);
                  document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="mr-1 rounded px-0.5 font-medium text-primary hover:bg-accent hover:underline"
                title={t("Prikaži vse omembe", "Show all mentions")}
              >
                {t("skupaj", "total")} {FULL_HIGHLIGHTS.cholera.reduce((a, c) => a + c.count, 0)}
              </button>
            </li>
            <li>
              „Blattern“ {t("v vzroku/opombi", "in cause/note")}:{" "}
              {FULL_HIGHLIGHTS.blattern.map((c) => (
                <button
                  key={c.y}
                  onClick={() => {
                    setSeries("d");
                    setRq("Blattern");
                    setYearFilter(c.y);
                    setHouseFilter(null);
                    setBookFilter("all");
                    setUncertainOnly(false);
                    setNoHouseOnly(false);
                    setRecLimit(100);
                    document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="mr-1 rounded px-0.5 text-primary hover:bg-accent hover:underline"
                  title={t("Prikaži te zapise v brskalniku", "Show these records in the browser")}
                >
                  {c.y} ({c.count})
                </button>
              ))}
              <button
                onClick={() => {
                  setSeries("d");
                  setRq("Blattern");
                  setYearFilter(null);
                  setHouseFilter(null);
                  setBookFilter("all");
                  setUncertainOnly(false);
                  setNoHouseOnly(false);
                  setRecLimit(100);
                  document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="mr-1 rounded px-0.5 font-medium text-primary hover:bg-accent hover:underline"
                title={t("Prikaži vse omembe", "Show all mentions")}
              >
                {t("skupaj", "total")} {FULL_HIGHLIGHTS.blattern.reduce((a, c) => a + c.count, 0)}
              </button>
            </li>
            {FULL_HIGHLIGHTS.multipleDeaths.map((m) => (
              <li key={m.date}>
                <button
                  onClick={() => {
                    setSeries("d");
                    setRq(m.date);
                    setYearFilter(Number(m.date.split(" ").pop()));
                    setHouseFilter(m.house);
                    setBookFilter("all");
                    setUncertainOnly(false);
                    setNoHouseOnly(false);
                    setRecLimit(100);
                    document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="rounded px-1 text-left hover:bg-accent"
                  title={t("Prikaži ta zapis v brskalniku", "Show this record in the browser")}
                >
                  {m.date}: {t("tri imena v enem virskem zapisu", "three names in one source entry")} — {m.names.join(", ")} (h. {m.house}, {m.book} {m.img})
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => {
                  setSeries("b");
                  setTwinOnly(true);
                  setRq("");
                  setYearFilter(null);
                  setHouseFilter(null);
                  setBookFilter("all");
                  setUncertainOnly(false);
                  setNoHouseOnly(false);
                  setRecLimit(100);
                  document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="rounded px-1 text-left text-primary hover:bg-accent hover:underline"
                title={t("Prikaži te zapise v brskalniku", "Show these records in the browser")}
              >
                {t(
                  `Isti dan sta bila istemu paru staršev krščena dva otroka v ${FULL_HIGHLIGHTS.twinBaptismGroups} primerih (kot zapisano; brez sklepa o dvojčkih v današnjem pomenu).`,
                  `Two children of the same parents were baptised on the same day in ${FULL_HIGHLIGHTS.twinBaptismGroups} cases (as written; no conclusion about twins in the modern sense).`,
                )}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div id="full-records-browser" className="mt-5 flex flex-wrap items-center gap-2 scroll-mt-24">
        <h4 className="font-medium">{t("Brskalnik vpisov", "Record browser")}</h4>
        {rq.trim() !== "" && (
          <button
            onClick={() => { setRq(""); setRecLimit(100); }}
            className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
            aria-label={t("Počisti besedilno iskanje", "Clear text search")}
          >
            {t("iskanje", "search")} »{rq.trim()}« ×
          </button>
        )}
        {houseFilter !== null && (
          <button
            onClick={() => { setHouseFilter(null); setRecLimit(100); }}
            className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
            aria-label={t("Počisti filter hiše", "Clear house filter")}
          >
            {t("hiša", "house")} {houseFilter} ×
          </button>
        )}
        {yearFilter !== null && (
          <button
            onClick={() => { setYearFilter(null); setRecLimit(100); }}
            className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
            aria-label={t("Počisti filter leta", "Clear year filter")}
          >
            {t("leto", "year")} {yearFilter} ×
          </button>
        )}
        {decadeFilter !== null && (
          <button
            onClick={() => { setDecadeFilter(null); setRecLimit(100); }}
            className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
            aria-label={t("Počisti filter desetletja", "Clear decade filter")}
          >
            {t("desetletje", "decade")} {decadeFilter}. ×
          </button>
        )}
        {bookFilter !== "all" && (
          <button
            onClick={() => { setBookFilter("all"); setRecLimit(100); }}
            className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
            aria-label={t("Počisti filter knjige", "Clear book filter")}
          >
            {t("knjiga", "book")} {bookFilter === "m-reg" ? t("poroke", "marriages") : bookFilter} ×
          </button>
        )}
        {monthFilter !== "all" && (
          <button
            onClick={() => { setMonthFilter("all"); setRecLimit(100); }}
            className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
            aria-label={t("Počisti filter meseca", "Clear month filter")}
          >
            {t("mesec", "month")}{" "}
            {monthFilter === "unknown"
              ? t("neznan", "unknown")
              : ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "avg", "sep", "okt", "nov", "dec"][Number(monthFilter) - 1]}{" "}
            ×
          </button>
        )}
        {ageFilter !== "all" && (
          <button
            onClick={() => { setAgeFilter("all"); setRecLimit(100); }}
            className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
            aria-label={t("Počisti filter starosti", "Clear age filter")}
          >
            {t("starost", "age")} {ageFilter === "neznano" ? t("neznana", "unknown") : ageFilter} ×
          </button>
        )}
        {sexFilter !== "all" && (
          <button
            onClick={() => { setSexFilter("all"); setRecLimit(100); }}
            className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
            aria-label={t("Počisti filter spola", "Clear sex filter")}
          >
            {t("spol", "sex")}{" "}
            {sexFilter === "f" ? t("ženske", "female") : sexFilter === "m" ? t("moški", "male") : t("neznan", "unknown")} ×
          </button>
        )}
        {uncertainOnly && (
          <button
            onClick={() => { setUncertainOnly(false); setRecLimit(100); }}
            className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
            aria-label={t("Počisti filter negotovih branj", "Clear uncertain-readings filter")}
          >
            [~] ×
          </button>
        )}
        {noHouseOnly && (
          <button
            onClick={() => { setNoHouseOnly(false); setRecLimit(100); }}
            className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
            aria-label={t("Počisti filter brez hišne številke", "Clear no-house-number filter")}
          >
            {t("brez hišne številke", "no house number")} ×
          </button>
        )}
        {twinOnly && (
          <button
            onClick={() => { setTwinOnly(false); setRecLimit(100); }}
            className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
            aria-label={t("Počisti filter dvojnih krstov", "Clear double-baptisms filter")}
          >
            {t("dvojni krsti", "double baptisms")} ×
          </button>
        )}
        {groomOnly && (
          <button
            onClick={() => { setGroomOnly(false); setRecLimit(100); }}
            className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
            aria-label={t("Počisti filter ženina z gribljevsko hišo", "Clear groom-with-Griblje-house filter")}
          >
            {t("ženin z gribljevsko hišo", "groom with Griblje house")} ×
          </button>
        )}
        {brideOnly && (
          <button
            onClick={() => { setBrideOnly(false); setRecLimit(100); }}
            className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
            aria-label={t("Počisti filter neveste z gribljevsko hišo", "Clear bride-with-Griblje-house filter")}
          >
            {t("nevesta z gribljevsko hišo", "bride with Griblje house")} ×
          </button>
        )}
        {bothVillageOnly && (
          <button
            onClick={() => { setBothVillageOnly(false); setRecLimit(100); }}
            className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
            aria-label={t("Počisti filter oba iz Gribelj", "Clear both-from-Griblje filter")}
          >
            {t("oba iz Gribelj", "both from Griblje")} ×
          </button>
        )}
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {(
            [
              ["all", t("Vse", "All")],
              ["b", t("Krsti", "Baptisms")],
              ["m", t("Poroke", "Marriages")],
              ["d", t("Mrliči", "Deaths")],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              onClick={() => { setSeries(k); setRecLimit(100); }}
              aria-pressed={series === k}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                series === k ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/40 hover:bg-accent"
              }`}
            >
              {label}
            </button>
          ))}
          <select
            value={bookFilter}
            onChange={(e) => { setBookFilter(e.target.value); setRecLimit(100); }}
            className="rounded-md border bg-background px-3 py-1.5 text-sm"
            aria-label={t("Filter po knjigi", "Filter by register book")}
          >
            <option value="all">{t("Vse knjige", "All books")}</option>
            {FULL_BOOKS.map((b) => (
              <option key={b.signature} value={b.signature}>
                {b.signature} ({b.entries})
              </option>
            ))}
            <option value="m-reg">{t("poroke (register brez signature)", "marriages (register without signature)")}</option>
          </select>
          <label className="flex cursor-pointer items-center gap-1.5 rounded-md border bg-background px-3 py-1.5 text-sm">
            <input
              type="checkbox"
              checked={uncertainOnly}
              onChange={(e) => { setUncertainOnly(e.target.checked); setRecLimit(100); }}
            />
            {t("samo negotova branja [~] (1327)", "uncertain readings only [~] (1327)")}
          </label>
          <label className="flex cursor-pointer items-center gap-1.5 rounded-md border bg-background px-3 py-1.5 text-sm">
            <input
              type="checkbox"
              checked={noHouseOnly}
              onChange={(e) => { setNoHouseOnly(e.target.checked); setRecLimit(100); }}
            />
            {t("samo brez hišne številke (45)", "no house number only (45)")}
          </label>
          <select
            value={sortDir}
            onChange={(e) => { setSortDir(e.target.value as "asc" | "desc"); setRecLimit(100); }}
            className="rounded-md border bg-background px-3 py-1.5 text-sm"
            aria-label={t("Smer sortiranja", "Sort order")}
          >
            <option value="asc">{t("starejši najprej", "oldest first")}</option>
            <option value="desc">{t("novejši najprej", "newest first")}</option>
          </select>
          <label className="flex cursor-pointer items-center gap-1.5 rounded-md border bg-background px-3 py-1.5 text-sm">
            <input
              type="checkbox"
              checked={twinOnly}
              onChange={(e) => { setTwinOnly(e.target.checked); setRecLimit(100); }}
            />
            {t("samo dvojni krsti isti dan (20)", "same-day double baptisms only (20)")}
          </label>
          <label className="flex cursor-pointer items-center gap-1.5 rounded-md border bg-background px-3 py-1.5 text-sm">
            <input
              type="checkbox"
              checked={bothVillageOnly}
              onChange={(e) => { setBothVillageOnly(e.target.checked); setRecLimit(100); }}
            />
            {t("samo oba zakonca z gribljevsko hišo (96)", "both spouses with a Griblje house only (96)")}
          </label>
          <label className="flex cursor-pointer items-center gap-1.5 rounded-md border bg-background px-3 py-1.5 text-sm">
            <input
              type="checkbox"
              checked={groomOnly}
              onChange={(e) => { setGroomOnly(e.target.checked); setRecLimit(100); }}
            />
            {t(`samo ženin z gribljevsko hišo (${FULL_MARRIAGE_STATS.groomWithHouse})`, `groom with a Griblje house only (${FULL_MARRIAGE_STATS.groomWithHouse})`)}
          </label>
          <label className="flex cursor-pointer items-center gap-1.5 rounded-md border bg-background px-3 py-1.5 text-sm">
            <input
              type="checkbox"
              checked={brideOnly}
              onChange={(e) => { setBrideOnly(e.target.checked); setRecLimit(100); }}
            />
            {t(`samo nevesta z gribljevsko hišo (${FULL_MARRIAGE_STATS.brideWithHouse})`, `bride with a Griblje house only (${FULL_MARRIAGE_STATS.brideWithHouse})`)}
          </label>
          <select
            value={monthFilter}
            onChange={(e) => { setMonthFilter(e.target.value); setRecLimit(100); }}
            className="rounded-md border bg-background px-3 py-1.5 text-sm"
            aria-label={t("Filter po mesecu", "Filter by month")}
          >
            <option value="all">{t("vsi meseci", "all months")}</option>
            {(lang === "si"
              ? ["januar", "februar", "marec", "april", "maj", "junij", "julij", "avgust", "september", "oktober", "november", "december"]
              : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
            ).map((m, idx) => (
              <option key={m} value={String(idx + 1)}>
                {m}
              </option>
            ))}
            <option value="unknown">{t("mesec neznan", "month unknown")}</option>
          </select>
          <select
            value={ageFilter}
            onChange={(e) => { setAgeFilter(e.target.value); setRecLimit(100); }}
            className="rounded-md border bg-background px-3 py-1.5 text-sm"
            aria-label={t("Filter po starostni skupini ob smrti", "Filter by age group at death")}
          >
            <option value="all">{t("vse starosti ob smrti", "all ages at death")}</option>
            {FULL_DEATH_DEMO.ageGroups.map((g) => (
              <option key={g.group} value={g.group}>
                {g.group === "neznano" ? t("starost neznana", "age unknown") : g.group} ({g.count})
              </option>
            ))}
          </select>
          <select
            value={sexFilter}
            onChange={(e) => { setSexFilter(e.target.value); setRecLimit(100); }}
            className="rounded-md border bg-background px-3 py-1.5 text-sm"
            aria-label={t("Filter po spolu ob smrti", "Filter by sex at death")}
          >
            <option value="all">{t("oba spola ob smrti", "both sexes at death")}</option>
            <option value="f">{t("ženske (683)", "female (683)")}</option>
            <option value="m">{t("moški (663)", "male (663)")}</option>
            <option value="unknown">{t("spol neznan (28)", "sex unknown (28)")}</option>
          </select>
          <input
            value={rq}
            onChange={(e) => { setRq(e.target.value); setRecLimit(100); }}
            placeholder={t("Išči po imenu, hiši, kraju branja …", "Search name, house, reading …")}
            className="w-56 rounded-md border bg-background px-3 py-1.5 text-sm"
            aria-label={t("Išči med vpisi", "Search records")}
          />
        </div>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {t(
          `${records.length} zadetkov (prikazanih prvih ${shownRecords.length}; obdobje zadetkov ${recYearSpan}; ${recShare} % vseh ${FULL_RECORDS.length} vpisov): krsti ${recCounts.b} · poroke ${recCounts.m} · mrliči ${recCounts.d}. Zapisi so dobesedni prepis vira; negotova branja [~]. Pri porokah register ne navaja slike skena.`,
          `${records.length} matches (first ${shownRecords.length} shown; match period ${recYearSpan}; ${recShare}% of all ${FULL_RECORDS.length} records): baptisms ${recCounts.b} · marriages ${recCounts.m} · deaths ${recCounts.d}. Records are verbatim transcriptions; uncertain readings [~]. The marriage register gives no scan image.`,
        )}{" "}
        <button
          onClick={() => {
            const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
            const rows = [
              ["serija", "leto", "datum", "knjiga", "slika", "hise", "negotovo", "mesec", "starostna_skupina", "spol", "dvojni_krst", "oba_iz_gribelj", "zenin_griblje_hisa", "nevesta_griblje_hisa", "zapis", "podrobnosti"].join(","),
              ...orderedRecords.map((r) =>
                [
                  r.s === "b" ? "krst" : r.s === "m" ? "poroka" : "smrt",
                  String(r.y),
                  r.date,
                  r.book,
                  r.img,
                  r.hs.join("+"),
                  r.u ? "da" : "ne",
                  r.mo === null ? "" : String(r.mo),
                  r.ag ?? "",
                  r.sx ?? "",
                  r.tw ? "da" : "ne",
                  r.bo ? "da" : "ne",
                  r.gh ? "da" : "ne",
                  r.bh ? "da" : "ne",
                  r.title,
                  r.detail,
                ]
                  .map(esc)
                  .join(","),
              ),
            ];
            const parts = ["griblje-matrike"];
            if (series !== "all") parts.push(series === "b" ? "krsti" : series === "m" ? "poroke" : "mrlici");
            if (yearFilter !== null) parts.push(String(yearFilter));
            else if (decadeFilter !== null) parts.push(`${decadeFilter}s`);
            if (monthFilter !== "all") parts.push(monthFilter === "unknown" ? "mesec-neznan" : `mesec-${monthFilter}`);
            if (ageFilter !== "all") parts.push(`starost-${ageFilter.replace("+", "plus")}`);
            if (sexFilter !== "all") parts.push(`spol-${sexFilter === "unknown" ? "neznan" : sexFilter}`);
            if (houseFilter !== null) parts.push(`hisa-${houseFilter}`);
            if (bookFilter !== "all") parts.push(`knjiga-${bookFilter}`);
            if (uncertainOnly) parts.push("negotova");
            if (noHouseOnly) parts.push("brez-hise");
            if (twinOnly) parts.push("dvojni-krsti");
            if (bothVillageOnly) parts.push("oba-iz-gribelj");
            if (groomOnly) parts.push("zenin-griblje");
            if (brideOnly) parts.push("nevesta-griblje");
            if (rq.trim() !== "")
              parts.push(rq.trim().toLowerCase().replace(/[^a-z0-9čšžćđ]+/gi, "-").replace(/^-+|-+$/g, "").slice(0, 30) || "iskanje");
            const url = URL.createObjectURL(new Blob(["\uFEFF" + rows.join("\n")], { type: "text/csv;charset=utf-8" }));
            const a = document.createElement("a");
            a.href = url;
            a.download = `${parts.join("-")}.csv`;
            a.click();
            URL.revokeObjectURL(url);
          }}
          className="font-medium text-primary hover:underline"
        >
          {t("Izvozi vse zadetke (CSV)", "Export all matches (CSV)")}
        </button>
        {" · "}
        <button
          onClick={() => {
            const params = new URLSearchParams();
            if (series !== "all") params.set("s", series);
            if (rq.trim() !== "") params.set("q", rq.trim());
            if (houseFilter !== null) params.set("h", houseFilter);
            if (yearFilter !== null) params.set("y", String(yearFilter));
            if (decadeFilter !== null) params.set("dec", String(decadeFilter));
            if (monthFilter !== "all") params.set("mo", monthFilter);
            if (ageFilter !== "all") params.set("ag", ageFilter);
            if (sexFilter !== "all") params.set("sx", sexFilter);
            if (bookFilter !== "all") params.set("book", bookFilter);
            if (uncertainOnly) params.set("u", "1");
            if (noHouseOnly) params.set("nh", "1");
            if (twinOnly) params.set("tw", "1");
            if (bothVillageOnly) params.set("bo", "1");
            if (groomOnly) params.set("gh", "1");
            if (brideOnly) params.set("bh", "1");
            if (sortDir !== "asc") params.set("sort", sortDir);
            if (recLimit !== 100) params.set("n", String(recLimit));
            const url = `${window.location.origin}${window.location.pathname}#full-records-browser?${params.toString()}`;
            try {
              void navigator.clipboard.writeText(url).then(() => {
                setLinkCopied(true);
                window.setTimeout(() => setLinkCopied(false), 2500);
              });
            } catch {
              window.prompt(t("Kopirajte povezavo:", "Copy the link:"), url);
            }
          }}
          className="font-medium text-primary hover:underline"
        >
          {linkCopied ? t("Povezava kopirana ✓", "Link copied ✓") : t("Kopiraj povezavo na izbor", "Copy link to this selection")}
        </button>
        {(series !== "all" || rq.trim() !== "" || houseFilter !== null || yearFilter !== null || decadeFilter !== null || monthFilter !== "all" || ageFilter !== "all" || sexFilter !== "all" || bookFilter !== "all" || uncertainOnly || noHouseOnly || twinOnly || bothVillageOnly || groomOnly || brideOnly) && (
          <>
            {" · "}
            <button
              onClick={() => {
                setSeries("all");
                setRq("");
                setHouseFilter(null);
                setYearFilter(null);
                setDecadeFilter(null);
                setMonthFilter("all");
                setAgeFilter("all");
                setSexFilter("all");
                setBookFilter("all");
                setUncertainOnly(false);
                setNoHouseOnly(false);
                setTwinOnly(false);
                setBothVillageOnly(false);
                setGroomOnly(false);
                setBrideOnly(false);
                setRecLimit(100);
              }}
              className="font-medium text-primary hover:underline"
            >
              {t("Počisti vse filtre", "Clear all filters")}
            </button>
          </>
        )}
      </p>
      <div className="mt-2 max-h-96 overflow-auto rounded-lg border">
        <ul className="divide-y text-sm">
          {shownRecords.map((r, i) => (
            <li key={`${r.s}-${r.y}-${r.date}-${r.title}-${i}`} className="px-3 py-2">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <button
                  onClick={() => {
                    setSeries(r.s);
                    setRecLimit(100);
                  }}
                  className={`rounded px-1.5 py-0.5 text-[10px] font-semibold hover:underline ${
                    r.s === "b" ? "bg-emerald-600/15 text-emerald-700" : r.s === "m" ? "bg-amber-600/15 text-amber-700" : "bg-rose-700/10 text-rose-700"
                  }`}
                  title={t("Prikaži samo to serijo", "Show only this series")}
                >
                  {r.s === "b" ? t("KRST", "BAPT.") : r.s === "m" ? t("POROKA", "MARR.") : t("SMRT", "DEATH")}
                </button>
                <button
                  onClick={() => {
                    setYearFilter(r.y);
                    setDecadeFilter(null);
                    setRecLimit(100);
                  }}
                  className="rounded px-0.5 font-medium tabular-nums hover:bg-accent hover:text-primary"
                  title={t("Prikaži vpise tega leta", "Show records from this year")}
                >
                  {r.date}
                </button>
                <span className="[overflow-wrap:anywhere]">{r.title}</span>
                {r.hs.map((h) => (
                  <button
                    key={h}
                    onClick={() => {
                      setHouseFilter(h);
                      setRecLimit(100);
                    }}
                    className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary hover:bg-accent"
                    title={t("Prikaži vse vpise hiše", "Show all records for this house")}
                  >
                    h. {h}
                  </button>
                ))}
                {r.house && r.hs.length === 0 && <span className="text-xs text-muted-foreground">h. {r.house}</span>}
                {r.u && (
                  <button
                    onClick={() => {
                      setUncertainOnly(true);
                      setRecLimit(100);
                    }}
                    className="rounded bg-orange-600/15 px-1.5 py-0.5 text-[10px] font-semibold text-orange-700 hover:bg-orange-600/25"
                    title={t("Vsebuje negotovo branje — prikaži vse take zapise", "Contains an uncertain reading — show all such records")}
                  >
                    [~]
                  </button>
                )}
                {r.gh && (
                  <button
                    onClick={() => { setSeries("m"); setGroomOnly(true); setRecLimit(100); }}
                    className="rounded bg-amber-600/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 hover:bg-amber-600/25"
                    title={t("Ženin ima vpisano gribljevsko hišno številko — prikaži vse take poroke", "The groom has a recorded Griblje house number — show all such marriages")}
                  >
                    {t("ženin – gribljevska hiša", "groom – Griblje house")}
                  </button>
                )}
                {r.bh && (
                  <button
                    onClick={() => { setSeries("m"); setBrideOnly(true); setRecLimit(100); }}
                    className="rounded bg-orange-600/15 px-1.5 py-0.5 text-[10px] font-semibold text-orange-700 hover:bg-orange-600/25"
                    title={t("Nevesta ima vpisano gribljevsko hišno številko — prikaži vse take poroke", "The bride has a recorded Griblje house number — show all such marriages")}
                  >
                    {t("nevesta – gribljevska hiša", "bride – Griblje house")}
                  </button>
                )}
                {r.bo && (
                  <button
                    onClick={() => {
                      setSeries("m");
                      setBothVillageOnly(true);
                      setRecLimit(100);
                    }}
                    className="rounded bg-violet-600/15 px-1.5 py-0.5 text-[10px] font-semibold text-violet-700 hover:bg-violet-600/25"
                    title={t("Oba zakonca sta v registru označena kot iz Gribelj — prikaži vse take poroke", "Both spouses are marked in the register as from Griblje — show all such marriages")}
                  >
                    {t("oba iz Gribelj", "both from Griblje")}
                  </button>
                )}
                {r.s === "d" && r.ag && (
                  <button
                    onClick={() => {
                      setSeries("d");
                      setAgeFilter(r.ag as string);
                      setRecLimit(100);
                    }}
                    className="rounded bg-rose-700/10 px-1.5 py-0.5 text-[10px] font-semibold text-rose-700 hover:bg-rose-700/20"
                    title={t("Prikaži vse mrliče te starostne skupine", "Show all deaths in this age group")}
                  >
                    {t("starost", "age")} {r.ag === "neznano" ? t("neznana", "unknown") : r.ag}
                  </button>
                )}
                {r.s === "d" && (
                  <button
                    onClick={() => {
                      setSeries("d");
                      setSexFilter(r.sx ?? "unknown");
                      setRecLimit(100);
                    }}
                    className="rounded bg-teal-600/15 px-1.5 py-0.5 text-[10px] font-semibold text-teal-700 hover:bg-teal-600/25"
                    title={t("Prikaži vse mrliče tega spola", "Show all deaths of this sex")}
                  >
                    {r.sx === "f" ? t("ženska", "female") : r.sx === "m" ? t("moški", "male") : t("spol neznan", "sex unknown")}
                  </button>
                )}
                <button
                  onClick={() => {
                    setSeries(r.s);
                    setMonthFilter(r.mo === null ? "unknown" : String(r.mo));
                    setRecLimit(100);
                  }}
                  className="rounded bg-indigo-600/15 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700 hover:bg-indigo-600/25"
                  title={t("Prikaži vpise te serije v tem mesecu", "Show this series' records in this month")}
                >
                  {r.mo === null
                    ? t("mesec neznan", "month unknown")
                    : lang === "si"
                      ? ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "avg", "sep", "okt", "nov", "dec"][r.mo - 1]
                      : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][r.mo - 1]}
                </button>
                {r.tw && (
                  <button
                    onClick={() => {
                      setTwinOnly(true);
                      setRecLimit(100);
                    }}
                    className="rounded bg-sky-600/15 px-1.5 py-0.5 text-[10px] font-semibold text-sky-700 hover:bg-sky-600/25"
                    title={t("Eden od dveh krstov isti dan istemu paru — prikaži vse dvojne krste", "One of two baptisms on the same day to the same parents — show all double baptisms")}
                  >
                    {t("dvojni krst", "double baptism")}
                  </button>
                )}
              </div>
              {r.detail && <div className="mt-0.5 text-xs text-muted-foreground [overflow-wrap:anywhere]">{r.detail}</div>}
              {(r.book || r.img) && (
                <div className="mt-0.5 text-[11px] text-muted-foreground">
                  {(() => {
                    const url = PARISH_BOOKS.find((b) => b.signature === r.book)?.url;
                    const label = `${t("knjiga", "book")} ${r.book}${r.img ? ` · ${t("slika", "image")} ${r.img}` : ""} · Matricula Online`;
                    return url ? (
                      <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        {label}
                      </a>
                    ) : (
                      label
                    );
                  })()}
                  {r.book && (
                    <>
                      {" · "}
                      <button
                        onClick={() => {
                          setBookFilter(r.book);
                          if (r.s === "b" || r.s === "d") setSeries(r.s);
                          setRecLimit(100);
                        }}
                        className="text-primary hover:underline"
                        title={t("Prikaži vse vpise te knjige", "Show all records from this book")}
                      >
                        {t("vpisi knjige", "book's records")}
                      </button>
                    </>
                  )}
                </div>
              )}
            </li>
          ))}
          {shownRecords.length === 0 && <li className="px-3 py-2 text-muted-foreground">{t("Ni zadetkov.", "No matches.")}</li>}
        </ul>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2 text-center">
        <button
          onClick={() => document.getElementById("full-records-browser")?.scrollIntoView({ behavior: "smooth", block: "start" })}
          className="rounded-full border border-primary/40 px-4 py-1.5 text-sm font-medium text-primary hover:bg-accent"
        >
          ↑ {t("Na vrh brskalnika", "Back to the top of the browser")}
        </button>
        <button
          onClick={() => document.getElementById("full-subsections-nav")?.scrollIntoView({ behavior: "smooth", block: "start" })}
          className="rounded-full border border-primary/40 px-4 py-1.5 text-sm font-medium text-primary hover:bg-accent"
        >
          ↑ {t("Nazaj na kazalo pododsekov", "Back to the subsection index")}
        </button>
      </div>
      {records.length > recLimit && (
        <div className="mt-2 flex flex-wrap justify-center gap-2 text-center">
          <button
            onClick={() => setRecLimit((n) => n + 200)}
            className="rounded-full border border-primary/40 px-4 py-1.5 text-sm font-medium text-primary hover:bg-accent"
          >
            {t(`Prikaži več (${records.length - recLimit} še)`, `Show more (${records.length - recLimit} remaining)`)}
          </button>
          <button
            onClick={() => setRecLimit(records.length)}
            className="rounded-full border border-primary/40 px-4 py-1.5 text-sm font-medium text-primary hover:bg-accent"
          >
            {t(`Prikaži vse (${records.length})`, `Show all (${records.length})`)}
          </button>
        </div>
      )}
    </div>
  );
}

function ParishTab() {
  const { lang, t } = useLang();
  const [type, setType] = useState<"all" | "baptism" | "marriage" | "death">("all");

  const stats = parishStats();
  const books = useMemo(
    () => PARISH_BOOKS.filter((b) => type === "all" || b.type === type),
    [type],
  );
  const vitalsByHouse = useMemo(() => {
    const m = new Map<string, HouseVital[]>();
    for (const v of HOUSE_VITALS) {
      const arr = m.get(v.houseNo) ?? [];
      arr.push(v);
      m.set(v.houseNo, arr);
    }
    return m;
  }, []);

  const typeLabel: Record<"all" | "baptism" | "marriage" | "death", string> = {
    all: t("Vse knjige", "All books"),
    baptism: t("Krstne", "Baptisms"),
    marriage: t("Poročne", "Marriages"),
    death: t("Mrliške", "Deaths"),
  };
  const typeName: Record<"baptism" | "marriage" | "death", string> = {
    baptism: t("Krstna knjiga", "Baptismal register"),
    marriage: t("Poročna knjiga", "Marriage register"),
    death: t("Mrliška knjiga", "Death register"),
  };

  return (
    <div className="space-y-6">
      {/* župnija — info */}
      <div className="rounded-xl border bg-card/60 p-5">
        <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
          <BookOpen className="h-4 w-4 text-primary" aria-hidden />
          {t("Matične knjige župnije Podzemelj", "Parish registers of Podzemelj")}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            `Griblje so bile v zgodovinskem matičnem območju župnije Podzemelj (${PARISH.patronSi}); sv. Vid v Gribljah je njena 3. podružnica. Nadškofijski arhiv Ljubljana je digitaliziral in javno objavil ${stats.books} zvezkov (${stats.period}) — krstne, poročne in mrliške vpise Gribeljcev.`,
            `Griblje lay in the historical parish territory of Podzemelj (${PARISH.patronEn}); St. Vitus in Griblje is its 3rd filial church. The Archdiocesan Archive of Ljubljana digitised and published ${stats.books} volumes (${stats.period}) — baptisms, marriages and deaths of the people of Griblje.`,
          )}
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full border px-3 py-1">{PARISH.archiveSi}</span>
          <span className="rounded-full border px-3 py-1">
            {stats.byType.baptism} {t("krstnih", "baptismal")} · {stats.byType.marriage} {t("poročnih", "marriage")} · {stats.byType.death} {t("mrliških", "death")}
          </span>
          <span className="rounded-full border px-3 py-1">
            {t("dostop", "access")}: {PARISH.accessedAt}
          </span>
          <a
            href={PARISH.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-primary/40 px-3 py-1 text-primary hover:bg-accent"
          >
            Matricula Online
            <ExternalLink className="h-3 w-3" aria-hidden />
          </a>
        </div>
      </div>

      {/* P1051: polni prepisi matrik 1797–1885 (krsti/mrliči komplet + poroke) */}
      <FullTranscripts1797 />

      {/* P236: sinteza krstne predzgodovine 04104 (1871–1885) */}
      <BaptismLineSynthesis />
      <ParishForensics />

      {/* P242: poročna predzgodovina 04455 — leto 1881 = 5/13 */}
      <MarriageEarly1881 />

      {/* P244: poročna predzgodovina 04455 — leto 1879 = 7/13 */}
      <MarriageEarly1879 />
      {/* P246: poročna predzgodovina 04455 — leto 1878 = 8/13 */}
      <MarriageEarly1878 />
      {/* P248: poročna predzgodovina 04455 — leto 1876 = 10/13 */}
      {/* P250: poročna predzgodovina 04455 — leto 1874 = 12/13 */}
      <MarriageEarly1873 />
      <MarriageEarly1874 />
      {/* P249: poročna predzgodovina 04455 — leto 1875 = 11/13 */}
      <MarriageEarly1875 />
      <MarriageEarly1876 />
      {/* P247: poročna predzgodovina 04455 — leto 1877 = 9/13 */}
      <MarriageEarly1877 />
      {/* P243: poročna predzgodovina 04455 — leto 1880 = 6/13 */}
      <MarriageEarly1880 />

      {/* P241: poročna predzgodovina 04455 — leto 1882 = 4/13 */}
      <MarriageEarly1882 />

      {/* P240: poročna predzgodovina 04455 — leto 1883 = 3/13 */}
      <MarriageEarly1883 />

      {/* P239: poročna predzgodovina 04455 — leto 1884 = 2/13 */}
      <MarriageEarly1884 />

      {/* P238: poročna predzgodovina 04455 (1873–1885) */}
      <MarriageEarly1885 />

      {/* P252: sinteza poročne predzgodovine 04455 (1873–1885) — 13/13 KOMPLETNA! */}
      <MarriageLineSynthesis />

      {/* P253: PREDHODNIK knjige 04455 = 01738 (1828–1873) — leto 1873 m1–m17 + ŠIV! */}
      <MarriagePredhodnik1873 />

      {/* P254: HIŠNE ZGODBE GLOBJE — mreže hiš čez 6 knjig (sinteza!) */}
      <HouseStoriesP254 />

      {/* P255: NOTRANJOST-01738 — ZAČETEK: leto 1828 (korpus 1857→1828!) */}
      <Notranjost01738Zacetek />

      {/* P256: NOTRANJOST-01738 — NADALJEVANJE: leto 1829 (korpus +6 blokov!) */}
      <Notranjost01738Leto1829 />
      <Notranjost01738Leto1830_1831 />
      <Notranjost01738Leto1832 />
      <Notranjost01738Leto1833_1834 />
      <Notranjost01738Leto1835_1836 />
      <Notranjost01738Leto1836_1837 />
      <Notranjost01738Leto1837_1838 />
      <Notranjost01738Leto1837 />
      <Notranjost01738Leto1838 />
      <Notranjost01738Leto1839 />
      <Notranjost01738Leto1839S22 />

      {/* brskalnik knjig */}
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label={t("Filter po vrsti knjige", "Filter by register type")}>
          {(["all", "baptism", "marriage", "death"] as const).map((k) => (
            <button
              key={k}
              role="radio"
              aria-checked={type === k}
              onClick={() => setType(k)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                type === k ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/40 hover:bg-accent"
              }`}
            >
              {typeLabel[k]}
            </button>
          ))}
          <span className="ml-auto text-sm text-muted-foreground">
            {books.length} {t("zvezkov", "volumes")}
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((b) => (
            <a
              key={b.signature}
              href={b.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border bg-card/60 p-4 transition hover:border-primary/40 hover:bg-accent"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-xs font-mono text-primary">{b.signature}</span>
                  <div className="font-medium leading-snug">{typeName[b.type]}</div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden />
              </div>
              <div className="mt-2 text-2xl font-semibold tabular-nums">
                {b.from}–{b.to}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {t(`${b.to - b.from} let vpisov · Matricula Online`, `${b.to - b.from} years of entries · Matricula Online`)}
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* hišne zgodbe */}
      <div className="rounded-xl border bg-card/60 p-5">
        <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
          <Home className="h-4 w-4 text-primary" aria-hidden />
          {t("Hišne zgodbe: matrike × register hiš 1825", "House stories: parish registers × 1825 house register")}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            `Krstna knjiga 04105 vpisuje rojstva v Gribljih s hišnimi številkami — te se nanašajo na konskripcijske številke iz registra hiš (PT, 1825). Prepisov je doslej ${stats.vitalRecords} za ${stats.housesWithVitals} hišo; ostalih ${stats.housesTotal - stats.housesWithVitals} hiš čaka branje (TO_COLLECT).`,
            `Baptismal register 04105 records births in Griblje with house numbers — these refer to the conscription numbers of the 1825 house register (PT). ${stats.vitalRecords} entries transcribed so far for ${stats.housesWithVitals} house(s); the remaining ${stats.housesTotal - stats.housesWithVitals} await reading (TO_COLLECT).`,
          )}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[...vitalsByHouse.entries()].map(([houseNo, vitals]) => {
            const story = getHouseStory(houseNo);
            if (!story) return null;
            return (
              <div key={houseNo} className="min-w-0 rounded-lg border bg-background/60 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">
                      {t("Hiša št.", "House no.")} {houseNo}
                    </div>
                    <div className="font-medium">{story.house.owner}</div>
                    {story.ownerCrossRef?.puaRef && (
                      <div className="text-xs text-muted-foreground">
                        {t("potrjeno v", "confirmed in")} PUA ({story.ownerCrossRef.puaRef})
                      </div>
                    )}
                  </div>
                  <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${STATUS_STYLE.DOCUMENTED}`}>
                    {t("vpisi DOCUMENTED", "entries DOCUMENTED")}
                  </span>
                </div>
                <ul className="mt-3 min-w-0 space-y-2 text-sm [overflow-wrap:anywhere]">
                  {vitals.map((v, vi) => (
                    <li key={`${v.year}-${v.scan}-${vi}`} className="rounded border p-2">
                      <span className="font-semibold tabular-nums">{v.year}</span> —{" "}
                      {lang === "si" ? v.whatSi : v.whatEn}
                      <div className="mt-1 text-xs text-muted-foreground">
                        {t("knjiga", "book")} {v.bookSignature}
                        {v.scan != null ? ` · ${t("sken", "scan")} ${v.scan}` : ""}
                        {v.page != null ? ` · ${t("str.", "p.")} ${v.page}` : ""}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {t(
            "Vir vseh vpisov: Matricula Online, Krstna knjiga 04105 (1886–1919) — Nadškofijski arhiv Ljubljana; transkribirano v zapisu sveti-vid. Priimki v Kurrentu so negotovi (REVIEW) in čakajo paleografski pregled.",
            "Source of all entries: Matricula Online, baptismal register 04105 (1886–1919) — Archdiocesan Archive of Ljubljana; transcribed in the sveti-vid record. Surnames in Kurrent script are uncertain (REVIEW) and await palaeographic review.",
          )}
        </p>
      </div>
    </div>
  );
}

/* ——— RABA TAL 1825 (issue #7): cone, posebnosti, zaselki ——— */

function LandUseTab() {
  const { lang, t } = useLang();

  return (
    <div className="space-y-6">
      {/* cone rabe tal */}
      <div className="rounded-xl border bg-card/60 p-5">
        <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
          <Layers className="h-4 w-4 text-primary" aria-hidden />
          {t("Raba tal ~1825 — kje so Gribeljci obdelovali", "Land use ~1825 — where the people of Griblje farmed")}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            "Vzorci so razbrani iz katastrskih listov A01 in A02 (VLM analiza 2026-10-07) in georeference: reka Kolpa teče po vzhodnem robu, njivski mozaik s parcelnimi številkami obdaja vas, poplavne loke ležijo med jedrom vasi in reko, gozdni kompleks se pojavi na južnem robu lista A02. Vklopi plast »Raba tal ~1825« na zemljevidu za prikaz con.",
            "Patterns were read from sheets A01 and A02 (VLM analysis 2026-10-07) and the georeference: the Kolpa flows along the eastern edge, a field mosaic with parcel numbers surrounds the village, flood meadows lie between the village core and the river, and a forest complex appears on the southern edge of sheet A02. Turn on the »Land use ~1825« layer on the map to show the zones.",
          )}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {LANDUSE_ZONES.map((z) => (
            <div key={z.id} className="rounded-lg border bg-background/60 p-3">
              <div className="flex items-center gap-2">
                <span
                  className="inline-block h-3 w-3 shrink-0 rounded"
                  style={{ background: z.fillColor, border: `1.5px solid ${z.color}` }}
                  aria-hidden
                />
                <div className="font-medium leading-tight">{lang === "si" ? z.labelSi : z.labelEn}</div>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{lang === "si" ? z.noteSi : z.noteEn}</p>
              <p className="mt-2 text-[11px] text-muted-foreground">
                <span className="font-semibold">VLM:</span> {z.vlmHintSi}
              </p>
              <span className={`mt-2 inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold ${STATUS_STYLE[z.status]}`}>
                {z.status} (±100–150 m)
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* krajevne posebnosti */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 font-serif text-lg font-semibold">
          <MapPin className="h-4 w-4 text-primary" aria-hidden />
          {t("Gozd, lokva, rudna peč, studenci", "Forest, pond, iron rock, springs")}
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {LANDUSE_ENTITIES.map((e) => (
            <div key={e.id} className="rounded-xl border bg-card/60 p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="font-medium">{lang === "si" ? e.labelSi : e.labelEn}</div>
                <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${STATUS_STYLE[e.status] ?? ""}`}>
                  {e.status === "DOCUMENTED" ? t("dokumentirano", "documented") : "TO_COLLECT"}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{lang === "si" ? e.descriptionSi : e.descriptionEn}</p>
              {e.museumRef && (
                <div className="mt-2 text-xs text-primary">{e.museumRef}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* zaselki */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 font-serif text-lg font-semibold">
          <Flag className="h-4 w-4 text-primary" aria-hidden />
          {t("Zaselki: kje so živeli", "Hamlets: where they lived")}
        </h3>
        <p className="mb-3 text-sm text-muted-foreground">
          {t(
            "Griblje se razprostirajo v štirih zaselkih (Wikipedija in uradna stran KS Griblje). Konskripcijske hišne številke (1825) so zapisane v eno zaporedje po obhodu davkarja — katere hiše spadajo k kateremu zaselku, ni znano; domači pregled je vabljen.",
            "Griblje stretches across four hamlets (Wikipedia and the official KS Griblje page). The conscription house numbers (1825) were recorded in a single sequence following the tax collector's walk — which houses belong to which hamlet is unknown; local review is invited.",
          )}
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HAMLETS.map((h) => (
            <div key={h.id} className="rounded-xl border bg-card/60 p-4">
              <div className="font-medium">{lang === "si" ? h.nameSi : h.nameEn}</div>
              <p className="mt-2 text-xs text-muted-foreground">{lang === "si" ? h.noteSi : h.noteEn}</p>
            </div>
          ))}
        </div>
      </div>

      {/* primerjava danes */}
      <div className="rounded-xl border bg-card/60 p-5">
        <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
          <Gauge className="h-4 w-4 text-primary" aria-hidden />
          {t("Kmetijska krajina: 1825 ↔ danes", "Agricultural landscape: 1825 ↔ today")}
        </h3>
        <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-lg border bg-background/60 p-3">
            <dt className="font-medium">1825</dt>
            <dd className="mt-1 text-muted-foreground">
              {t(
                "Dolgotenhno kolonatsko njivsko gospodarstvo: ozki trakovi (Gewan) okoli vasi, poplavne loke ob Kolpi skupne vaške, travniki v jedru; gozd le na južnem robu; 80 hišnih parcel znotraj k.o.",
                "Strip-field agriculture: narrow Gewan strips around the village, common flood meadows along the Kolpa, meadows in the core; forest only on the southern edge; 80 building parcels within the municipality.",
              )}
            </dd>
          </div>
          <div className="rounded-lg border bg-background/60 p-3">
            <dt className="font-medium">{t("Danes", "Today")}</dt>
            <dd className="mt-1 text-muted-foreground">
              {t(
                "Po komasaciji in agromelioracijah 20. stoletja so majhna polja združena v večje bloke; ob Kolpi kopališče in izletišče; ribnik zahodno od vasi (MVG-016); vas ima 329 prebivalcev in je najbolj suh kraj Bela krajine.",
                "After 20th-century land consolidation and agro-melioration the small fields were merged into larger blocks; along the Kolpa there is now a bathing site; a pond lies west of the village (MVG-016); the village has 329 inhabitants and is the driest place in Bela krajina.",
              )}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
