import { HOUSE_VITALS } from "@/data/atlas/parish";
import { HOUSE_STORY_TOTALS } from "@/data/atlas/parish-house-stories";
import { checkIntegrity } from "./atlas";

export function parishP269Checks(push: (id: string, titleSi: string, titleEn: string, pass: boolean, detail: string) => void): void {
  const errors: string[] = [];
  const p269 = HOUSE_VITALS.filter((v) => v.whatSi.includes("P269") || v.whatEn?.includes?.("P269"));
  if (p269.length !== 23) errors.push(`P269-bloki ≠ 23 (${p269.length})`);
  const houses = new Set(p269.map((v) => v.houseNo));
  if (houses.size !== 19) errors.push(`P269-hiša ≠ 19 (${houses.size})`);
  const years = [...new Set(p269.map((v) => v.year))].sort((a, b) => a - b);
  if (JSON.stringify(years) !== JSON.stringify([1840, 1841, 1842, 1843, 1844, 1845])) errors.push(`P269-leta ≠ 1840–1845 (${years.join(",")})`);
  const scens = [...new Set(p269.map((v) => (v as any).scan))].sort((a, b) => a - b);
  if (scens.length !== 12 || scens[0] !== 25 || scens[11] !== 37) errors.push(`P269-skeni ≠ 12 skenov s25–s37 (${scens.join(",")})`);
  const s36 = p269.filter((v) => (v as any).scan === 36);
  if (s36.length !== 0) errors.push(`P269: s36-bloki ≠ 0 (${s36.length} — s36 nima berljive Griblje hišne!)`);
  const p = HOUSE_VITALS.filter((v) => v.bookSignature === "01738");
  if (p.length !== 116) errors.push(`bloki-01738 ≠ 116 (${p.length})`);
  if (new Set(p.map((v) => v.houseNo)).size !== 60) errors.push(`hiše-01738 ≠ 60`);
  if (HOUSE_VITALS.length !== 2128) errors.push(`vitals ≠ 2128 (${HOUSE_VITALS.length})`);
  if (HOUSE_STORY_TOTALS.blocks !== 2128 || HOUSE_STORY_TOTALS.sixBook !== 49 || HOUSE_STORY_TOTALS.fiveBook !== 21 || HOUSE_STORY_TOTALS.bothEraPorocna !== 56)
    errors.push(`TOTALS ≠ 2128/49/21/56 (${HOUSE_STORY_TOTALS.blocks}/${HOUSE_STORY_TOTALS.sixBook}/${HOUSE_STORY_TOTALS.fiveBook}/${HOUSE_STORY_TOTALS.bothEraPorocna})`);
  const ints = checkIntegrity();
  if (!ints.checks.every((c: any) => c.pass)) errors.push("checkIntegrity rdeč!");
  const vit = ints.checks.find((c: any) => c.detail.includes("vpisov"));
  if (!vit || vit.detail.includes("NAPAKE 0") === false) errors.push("integrity detail brez 'NAPAKE 0'");
  push(
    "qa-p269-parish-marriage-notranjost-01738-1840-1845",
    `P269: ŽUPNIJA PODZEMELJ — NOTRANJOST-01738: SERIJA s25–s37 = LETA 1840–1845 (13 skenov; agent-vizija, 0 VLM): ★★ 23-NOVIH-BLOKOV-19-HIŠ = NOTRNJOST-POROČNE-KNJIGE-01738-1840–1845-ZAKLJUČENA (pred-tem: le 5-vzorč-1840–1843)! · 6-LET-1840–1845 (5+6+4+7+4+2-blokov) · ★★★★★ 4-NOVE-ŠEST-KNJIŽNE-hiša (h30/h34/h44/h74 — klub-45→49!) + h21-P267-zaključen (SIX-44→49) · ★ BOTH-ERA-POROČNA-42→56 (+14!) · ★ 23-GRIBLJE-strani-v-seriji (16-polno + 7-mešanih-parov; 3-dvoma-izločena) · 01738-korpus: 93→116-blokov / 56→60-hiš / obdobje-1828–1845+1873 · korpus: 2105→2128-blokov · QA-pin-i-posodobljeni (P253–P266) + integrity-zelen (2128-vpisov-NAPAKE-0)`,
    `P269: THE-PARISH-OF-PODZEMELJ — THE-01738-INTERIOR: THE-SERIES-s25–s37 = THE-YEARS-1840–1845 (13-scans; agent-vision, 0-VLM): ★★ 23-NEW-BLOCKS-19-HOUSES = THE-INTERIOR-OF-THE-01738-MARRIAGE-BOOK-1840–1845-COMPLETE (before: only-5-sample-1840–1843)! · 6-YEARS-1840–1845 · ★★★★★ 4-NEW-SIX-BOOK-HOUSES (h30/h34/h44/h74 — the-club-45→49!) + h21-P267-completed · ★ BOTH-ERA-MARRIAGE-42→56 (+14!) · 01738-corpus: 93→116-blocks / 56→60-houses / 1828–1845+1873 · corpus: 2105→2128-blocks · integrity-green (2128-entries-NAPAKE-0)`,
    errors.length === 0,
    errors.length === 0
      ? "P269: 23-blokov / 19-hiš / 1840–1845 / s25–s37 ✓ · 01738: 116/60 ✓ · vitals-2128 ✓ · TOTALS-2128/49/21/56 ✓ · SIX-klub-49 ✓ · integrity: 2128-vpisov-NAPAKE-0 ✓"
      : errors.join("; "),
  );
}
