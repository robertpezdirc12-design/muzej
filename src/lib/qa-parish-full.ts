import { FULL_BOOKS, FULL_DECADES, FULL_HOUSES, FULL_TOTALS } from "@/data/atlas/parish-full-1797";

/**
 * P1051 — QA: polni prepisi matrik Gribelj 1797–1885 (agregati).
 * Kontrole proti zaključenim registrom p269/p267/p272 (PR #76/#77):
 * krsti 1586, poroke 242, mrliči 1374; 82 hiš, 71 v vseh treh serijah.
 */
export function parishFullChecks(
  push: (id: string, titleSi: string, titleEn: string, pass: boolean, detail: string) => void,
): void {
  const errors: string[] = [];
  if (FULL_TOTALS.baptisms !== 1586) errors.push(`krsti ≠ 1586 (${FULL_TOTALS.baptisms})`);
  if (FULL_TOTALS.marriages !== 242) errors.push(`poroke ≠ 242 (${FULL_TOTALS.marriages})`);
  if (FULL_TOTALS.deaths !== 1374) errors.push(`mrliči ≠ 1374 (${FULL_TOTALS.deaths})`);
  if (FULL_TOTALS.houses !== 82) errors.push(`hiše ≠ 82 (${FULL_TOTALS.houses})`);
  if (FULL_TOTALS.housesAllSeries !== 71) errors.push(`hiše-v-vseh-treh ≠ 71 (${FULL_TOTALS.housesAllSeries})`);
  if (FULL_TOTALS.baptismHouses !== 81) errors.push(`krstne hiše ≠ 81 (${FULL_TOTALS.baptismHouses})`);
  if (FULL_TOTALS.deathHouses !== 79) errors.push(`mrliške hiše ≠ 79 (${FULL_TOTALS.deathHouses})`);
  if (FULL_HOUSES.length !== 82) errors.push(`FULL_HOUSES ≠ 82 (${FULL_HOUSES.length})`);

  const bookSum = FULL_BOOKS.reduce((a, b) => a + b.entries, 0);
  if (bookSum !== 1586 + 1374) errors.push(`vsota knjig ≠ 2960 (${bookSum})`);
  const sigExpect: Record<string, number> = {
    "01729": 516, "01730": 352, "01731": 425, "04104": 293,
    "01734": 342, "01735": 602, "04106": 430,
  };
  for (const b of FULL_BOOKS) {
    if (sigExpect[b.signature] !== b.entries)
      errors.push(`knjiga ${b.signature} ≠ ${sigExpect[b.signature]} (${b.entries})`);
  }
  if (Math.min(...FULL_BOOKS.map((b) => b.from)) !== 1797) errors.push("začetek ≠ 1797");
  if (Math.max(...FULL_BOOKS.map((b) => b.to)) !== 1885) errors.push("konec ≠ 1885");

  const decSum = FULL_DECADES.reduce(
    (a, d) => ({ b: a.b + d.baptism, m: a.m + d.marriage, d: a.d + d.death }),
    { b: 0, m: 0, d: 0 },
  );
  if (decSum.b !== 1586 || decSum.m !== 242 || decSum.d !== 1374)
    errors.push(`desetletja vsote ≠ 1586/242/1374 (${decSum.b}/${decSum.m}/${decSum.d})`);

  const houseSum = FULL_HOUSES.reduce(
    (a, h) => ({ b: a.b + h.baptisms, m: a.m + h.marriages, d: a.d + h.deaths }),
    { b: 0, m: 0, d: 0 },
  );
  // hišne vsote + vpisi brez hišne številke morajo dati skupne vsote
  if (houseSum.b + FULL_TOTALS.entriesNoHouseBaptism !== 1586)
    errors.push(`hiše-krsti + brez-hiše ≠ 1586 (${houseSum.b}+${FULL_TOTALS.entriesNoHouseBaptism})`);
  if (houseSum.d + FULL_TOTALS.entriesNoHouseDeath !== 1374)
    errors.push(`hiše-mrliči + brez-hiše ≠ 1374 (${houseSum.d}+${FULL_TOTALS.entriesNoHouseDeath})`);
  for (const h of FULL_HOUSES) {
    if (h.total !== h.baptisms + h.marriages + h.deaths) errors.push(`h${h.houseNo}: total neskladen`);
    if (h.series !== [h.baptisms, h.marriages, h.deaths].filter((n) => n > 0).length)
      errors.push(`h${h.houseNo}: series neskladen`);
    if (h.firstYear != null && h.lastYear != null && h.firstYear > h.lastYear)
      errors.push(`h${h.houseNo}: razpon obrnjen`);
  }
  const top = [...FULL_HOUSES].sort((a, b) => b.total - a.total)[0];
  if (top.houseNo !== "24" || top.total !== 103) errors.push(`top hiša ≠ 24/103 (${top.houseNo}/${top.total})`);

  push(
    "qa-p1051-parish-full-1797-1885",
    "P1051: POLNI PREPISI MATRIK GRIBLJE 1797–1885 v muzeju — krsti 1586 (01729/01730/01731/04104) · poroke 242 (1828–1873) · mrliči 1374 (01734/01735/04106) · 82 hišnih številk, 71 v vseh treh serijah · samo omembe hiš, brez rodoslovnih sklepov",
    "P1051: FULL PARISH TRANSCRIPTS OF GRIBLJE 1797–1885 in the museum — baptisms 1586 · marriages 242 (1828–1873) · deaths 1374 · 82 house numbers, 71 in all three series · house mentions only, no genealogical conclusions",
    errors.length === 0,
    errors.length === 0
      ? "P1051: 1586/242/1374 ✓ · knjige 516/352/425/293 + 342/602/430 ✓ · 82 hiš / 71 v vseh treh ✓ · desetletja in hišne vsote skladne ✓"
      : errors.join("; "),
  );
}
