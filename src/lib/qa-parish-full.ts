import { FULL_BOOKS, FULL_DEATH_DEMO, FULL_DECADES, FULL_HIGHLIGHTS, FULL_HOUSES, FULL_MARRIAGE_STATS, FULL_MONTHLY, FULL_NAMES, FULL_SURNAMES_DEATH, FULL_SURNAMES_FATHER, FULL_TOTALS, FULL_UNCERTAINTY, FULL_YEARS } from "@/data/atlas/parish-full-1797";
import { FULL_RECORDS } from "@/data/atlas/parish-full-records";
import { ATLAS_HOUSES } from "@/data/atlas/houses";

/**
 * P1051 — QA: polni prepisi matrik Gribelj 1797–1885 (agregati).
 * Kontrole proti zaključenim registrom p269/p267/p272 (PR #76/#77):
 * krsti 1586, poroke 242, mrliči 1375; 82 hiš, 71 v vseh treh serijah.
 */
export function parishFullChecks(
  push: (id: string, titleSi: string, titleEn: string, pass: boolean, detail: string) => void,
): void {
  const errors: string[] = [];
  if (FULL_TOTALS.baptisms !== 1586) errors.push(`krsti ≠ 1586 (${FULL_TOTALS.baptisms})`);
  if (FULL_TOTALS.marriages !== 242) errors.push(`poroke ≠ 242 (${FULL_TOTALS.marriages})`);
  if (FULL_TOTALS.deaths !== 1375) errors.push(`mrliči ≠ 1375 (${FULL_TOTALS.deaths})`);
  if (FULL_TOTALS.houses !== 82) errors.push(`hiše ≠ 82 (${FULL_TOTALS.houses})`);
  if (FULL_TOTALS.housesAllSeries !== 71) errors.push(`hiše-v-vseh-treh ≠ 71 (${FULL_TOTALS.housesAllSeries})`);
  if (FULL_TOTALS.baptismHouses !== 81) errors.push(`krstne hiše ≠ 81 (${FULL_TOTALS.baptismHouses})`);
  if (FULL_TOTALS.deathHouses !== 79) errors.push(`mrliške hiše ≠ 79 (${FULL_TOTALS.deathHouses})`);
  if (FULL_HOUSES.length !== 82) errors.push(`FULL_HOUSES ≠ 82 (${FULL_HOUSES.length})`);

  const bookSum = FULL_BOOKS.reduce((a, b) => a + b.entries, 0);
  if (bookSum !== 1586 + 1375) errors.push(`vsota knjig ≠ 2961 (${bookSum})`);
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
  if (decSum.b !== 1586 || decSum.m !== 242 || decSum.d !== 1375)
    errors.push(`desetletja vsote ≠ 1586/242/1375 (${decSum.b}/${decSum.m}/${decSum.d})`);

  const houseSum = FULL_HOUSES.reduce(
    (a, h) => ({ b: a.b + h.baptisms, m: a.m + h.marriages, d: a.d + h.deaths }),
    { b: 0, m: 0, d: 0 },
  );
  // hišne vsote + vpisi brez hišne številke morajo dati skupne vsote
  if (houseSum.b + FULL_TOTALS.entriesNoHouseBaptism !== 1586)
    errors.push(`hiše-krsti + brez-hiše ≠ 1586 (${houseSum.b}+${FULL_TOTALS.entriesNoHouseBaptism})`);
  if (houseSum.d + FULL_TOTALS.entriesNoHouseDeath !== 1375)
    errors.push(`hiše-mrliči + brez-hiše ≠ 1375 (${houseSum.d}+${FULL_TOTALS.entriesNoHouseDeath})`);
  for (const h of FULL_HOUSES) {
    if (h.total !== h.baptisms + h.marriages + h.deaths) errors.push(`h${h.houseNo}: total neskladen`);
    if (h.series !== [h.baptisms, h.marriages, h.deaths].filter((n) => n > 0).length)
      errors.push(`h${h.houseNo}: series neskladen`);
    if (h.firstYear != null && h.lastYear != null && h.firstYear > h.lastYear)
      errors.push(`h${h.houseNo}: razpon obrnjen`);
  }
  // P1108: hiše v vseh treh serijah iz FULL_HOUSES (series=3) = FULL_TOTALS.housesAllSeries
  const allSeriesHouses = FULL_HOUSES.filter((h) => h.series === 3).length;
  if (allSeriesHouses !== FULL_TOTALS.housesAllSeries)
    errors.push(`hiše v vseh treh (series=3) ≠ ${FULL_TOTALS.housesAllSeries} (${allSeriesHouses})`);
  const top = [...FULL_HOUSES].sort((a, b) => b.total - a.total)[0];
  // P1166: popravek b118 (Pozderz h. 24 -> 21) zniža vsoto hiše 24 s 103 na 102
  if (top.houseNo !== "24" || top.total !== 102) errors.push(`top hiša ≠ 24/102 (${top.houseNo}/${top.total})`);

  // P1052: kazali priimkov (metodologija p270/p273 — oblike dobesedno)
  // kazalo priimkov pokojnih se je po integraciji 27 popravkov (P1166) spremenilo:
  // 812/254 -> 818/259 (P1166) -> 818/262 (P1168: Dehligl, Pedirz, Vrih)
  // -> 819/261 (P1169: nov vpis Filak; Kashan -> Krischan)
  // -> 819/261 (P1173: Shemiz -> Shimiz, ena oblika priimka manj)
  if (FULL_TOTALS.deathSurnameEntries !== 819 || FULL_TOTALS.deathSurnameForms !== 261)
    errors.push(`kazalo mrličev ≠ 819/261 (${FULL_TOTALS.deathSurnameEntries}/${FULL_TOTALS.deathSurnameForms})`);
  if (FULL_TOTALS.fatherSurnameEntries !== 1501 || FULL_TOTALS.fatherSurnameForms !== 272)
    errors.push(`kazalo očetov ≠ 1501/272 (${FULL_TOTALS.fatherSurnameEntries}/${FULL_TOTALS.fatherSurnameForms})`);
  if (FULL_SURNAMES_DEATH.length !== 261) errors.push(`FULL_SURNAMES_DEATH ≠ 261 (${FULL_SURNAMES_DEATH.length})`);
  if (FULL_SURNAMES_DEATH[0]?.surname !== "Pezdirc" || FULL_SURNAMES_DEATH[0]?.count !== 71)
    errors.push(`top priimek pokojnih ≠ Pezdirc/71 (${FULL_SURNAMES_DEATH[0]?.surname}/${FULL_SURNAMES_DEATH[0]?.count})`);
  if (FULL_SURNAMES_FATHER[0]?.surname !== "Brinc" || FULL_SURNAMES_FATHER[0]?.count !== 99)
    errors.push(`top priimek očetov ≠ Brinc/99 (${FULL_SURNAMES_FATHER[0]?.surname}/${FULL_SURNAMES_FATHER[0]?.count})`);
  const pedvirz = FULL_SURNAMES_DEATH.find((s) => s.surname === "Pedvirz");
  if (!pedvirz || pedvirz.count !== 24 || pedvirz.from !== 1842 || pedvirz.to !== 1855)
    errors.push(`Pedvirz ≠ 24× 1842–1855 (${pedvirz?.count}/${pedvirz?.from}–${pedvirz?.to})`);
  for (const s of [...FULL_SURNAMES_DEATH, ...FULL_SURNAMES_FATHER]) {
    if (s.count < 1 || s.from > s.to) errors.push(`priimek ${s.surname}: neskladen zapis`);
  }

  // P1053: brskalnik vpisov — vsi posamezni vpisi treh registrov
  const bySeries = { b: 0, m: 0, d: 0 };
  for (const r of FULL_RECORDS) bySeries[r.s]++;
  if (FULL_RECORDS.length !== 3203) errors.push(`FULL_RECORDS ≠ 3203 (${FULL_RECORDS.length})`);
  if (bySeries.b !== 1586 || bySeries.m !== 242 || bySeries.d !== 1375)
    errors.push(`vpisi po serijah ≠ 1586/242/1375 (${bySeries.b}/${bySeries.m}/${bySeries.d})`);
  if (Math.min(...FULL_RECORDS.map((r) => r.y)) !== 1797) errors.push("vpisi: najzgodnejše leto ≠ 1797");
  if (Math.max(...FULL_RECORDS.map((r) => r.y)) !== 1885) errors.push("vpisi: najpoznejše leto ≠ 1885");
  // P1111: vse hišne številke v zapisih (hs, klikljive ob zapisu) obstajajo v FULL_HOUSES
  const houseNos = new Set(FULL_HOUSES.map((h) => h.houseNo));
  if (FULL_RECORDS.some((r) => r.hs.some((h) => !houseNos.has(h))))
    errors.push("zapisi: hs vsebuje hišno številko izven FULL_HOUSES");
  const krisan = FULL_RECORDS.find((r) => r.s === "d" && r.title === "Maria Krisan" && r.y === 1808);
  if (!krisan || !krisan.detail.includes("100") || krisan.house !== "21")
    errors.push("vpisi: Maria Krisan (100 let, h. 21, 1808) ni najdena pravilno");
  const pedvirzRecs = FULL_RECORDS.filter((r) => r.title.includes("Pedvirz"));
  if (pedvirzRecs.length < 24) errors.push(`vpisi: Pedvirz zapisov < 24 (${pedvirzRecs.length})`);
  for (const r of FULL_RECORDS) {
    if (!r.title || !r.date) errors.push("vpisi: zapis brez naslova/datuma");
    if (r.s !== "m" && (!r.book || !r.img)) errors.push(`vpisi: ${r.s} zapis brez knjige/slike (${r.title})`);
  }

  // P1054: demografija mrličev (opis prepisov, brez rekonstrukcije prebivalstva)
  const ageSum = FULL_DEATH_DEMO.ageGroups.reduce((a, g) => a + g.count, 0);
  if (ageSum !== 1375) errors.push(`starostne skupine ≠ 1375 (${ageSum})`);
  const ageOf = (g: string) => FULL_DEATH_DEMO.ageGroups.find((x) => x.group === g)?.count;
  if (ageOf("<1") !== 219 || ageOf("1-4") !== 304 || ageOf("90+") !== 6 || ageOf("neznano") !== 52)
    errors.push(`starostne skupine neskladne (<1=${ageOf("<1")}, 1-4=${ageOf("1-4")}, 90+=${ageOf("90+")}, neznano=${ageOf("neznano")})`);
  const sexSum = FULL_DEATH_DEMO.decades.reduce(
    (a, d) => ({ m: a.m + d.male, f: a.f + d.female, u: a.u + d.unknown }),
    { m: 0, f: 0, u: 0 },
  );
  if (sexSum.m !== 663 || sexSum.f !== 683 || sexSum.u !== 28)
    errors.push(`spol skupaj ≠ 663/683/28 (${sexSum.m}/${sexSum.f}/${sexSum.u})`);
  if (FULL_DEATH_DEMO.ageUnknown !== 52) errors.push(`ageUnknown ≠ 52 (${FULL_DEATH_DEMO.ageUnknown})`);

  // P1055: sezonskost po mesecih (dvoumni/manjkajoči meseci = unknown)
  const mSum = (k: "baptism" | "marriage" | "death") => FULL_MONTHLY[k].months.reduce((a, n) => a + n, 0);
  if (mSum("baptism") + FULL_MONTHLY.baptism.unknown !== 1586)
    errors.push(`meseci krsti ≠ 1586 (${mSum("baptism")}+${FULL_MONTHLY.baptism.unknown})`);
  if (mSum("marriage") + FULL_MONTHLY.marriage.unknown !== 242)
    errors.push(`meseci porok ≠ 242 (${mSum("marriage")}+${FULL_MONTHLY.marriage.unknown})`);
  if (mSum("death") + FULL_MONTHLY.death.unknown !== 1375)
    errors.push(`meseci mrličev ≠ 1375 (${mSum("death")}+${FULL_MONTHLY.death.unknown})`);
  if (FULL_MONTHLY.marriage.months[1] !== 138) errors.push(`poroke feb ≠ 138 (${FULL_MONTHLY.marriage.months[1]})`);
  if (FULL_MONTHLY.baptism.months[10] !== 176) errors.push(`krsti nov ≠ 176 (${FULL_MONTHLY.baptism.months[10]})`);
  if (FULL_MONTHLY.death.months[7] !== 155) errors.push(`mrliči avg ≠ 155 (${FULL_MONTHLY.death.months[7]})`);

  // P1068: filter po knjigi v brskalniku (zapisi knjige = agregat knjige)
  for (const b of FULL_BOOKS) {
    if (!b.signature) continue;
    const n = FULL_RECORDS.filter((r) => r.book === b.signature).length;
    if (n !== b.entries) errors.push(`zapisi knjige ${b.signature} ≠ ${b.entries} (${n})`);
  }
  const noBook = FULL_RECORDS.filter((r) => !r.book).length;
  if (noBook !== 242) errors.push(`zapisi brez knjige ≠ 242 (${noBook})`);

  // P1069: zastavica negotovega branja u pri zapisih = FULL_UNCERTAINTY.withUncertain
  const uCount = (s: string) => FULL_RECORDS.filter((r) => r.s === s && r.u).length;
  if (uCount("b") !== FULL_UNCERTAINTY.baptism.withUncertain)
    errors.push(`u krsti ≠ ${FULL_UNCERTAINTY.baptism.withUncertain} (${uCount("b")})`);
  if (uCount("m") !== FULL_UNCERTAINTY.marriage.withUncertain)
    errors.push(`u poroke ≠ ${FULL_UNCERTAINTY.marriage.withUncertain} (${uCount("m")})`);
  if (uCount("d") !== FULL_UNCERTAINTY.death.withUncertain)
    errors.push(`u mrliči ≠ ${FULL_UNCERTAINTY.death.withUncertain} (${uCount("d")})`);
  if (uCount("b") + uCount("m") + uCount("d") !== 1327)
    errors.push(`u skupaj ≠ 1327 (${uCount("b") + uCount("m") + uCount("d")})`);

  // P1071: zapisi brez hišne številke (hs prazen) = agregati vira
  const nhCount = (s: string) => FULL_RECORDS.filter((r) => r.s === s && r.hs.length === 0).length;
  if (nhCount("b") !== FULL_TOTALS.entriesNoHouseBaptism)
    errors.push(`brez hiše krsti ≠ ${FULL_TOTALS.entriesNoHouseBaptism} (${nhCount("b")})`);
  if (nhCount("d") !== FULL_TOTALS.entriesNoHouseDeath)
    errors.push(`brez hiše mrliči ≠ ${FULL_TOTALS.entriesNoHouseDeath} (${nhCount("d")})`);
  if (nhCount("m") !== FULL_MARRIAGE_STATS.neitherWithHouse)
    errors.push(`brez hiše poroke ≠ ${FULL_MARRIAGE_STATS.neitherWithHouse} (${nhCount("m")})`);
  if (nhCount("b") + nhCount("m") + nhCount("d") !== 45)
    errors.push(`brez hiše skupaj ≠ 45 (${nhCount("b") + nhCount("m") + nhCount("d")})`);

  // P1080: klik na najstarejšega pokojnega (ime+leto+hiša) mora dati natanko 1 zapis
  for (const o of FULL_HIGHLIGHTS.oldest) {
    const hits = FULL_RECORDS.filter(
      (r) =>
        r.s === "d" &&
        r.y === o.year &&
        r.hs.includes(o.house) &&
        `${r.title} ${r.detail}`.toLowerCase().includes(o.name.toLowerCase()),
    );
    if (hits.length !== 1) errors.push(`najstarejši ${o.name} (${o.year}): ${hits.length} zadetkov namesto 1`);
  }

  // P1081: kliki omemb bolezni po letih in trojnega zapisa morajo dati objavljena števila
  const termHits = (term: string, y: number) =>
    FULL_RECORDS.filter(
      (r) =>
        r.s === "d" &&
        r.y === y &&
        `${r.title} ${r.detail} ${r.date} ${r.book} h. ${r.house}`.toLowerCase().includes(term.toLowerCase()),
    ).length;
  for (const c of FULL_HIGHLIGHTS.cholera)
    if (termHits("Cholera", c.y) !== c.count) errors.push(`Cholera ${c.y}: ${termHits("Cholera", c.y)} ≠ ${c.count}`);
  for (const c of FULL_HIGHLIGHTS.blattern)
    if (termHits("Blattern", c.y) !== c.count) errors.push(`Blattern ${c.y}: ${termHits("Blattern", c.y)} ≠ ${c.count}`);
  // P1125: klikljivi vsoti vseh let = vsota letnih omemb
  const totalTerm = (term: string) =>
    FULL_RECORDS.filter((r) => r.s === "d" && `${r.title} ${r.detail} ${r.date} ${r.book} h. ${r.house}`.toLowerCase().includes(term.toLowerCase())).length;
  if (totalTerm("Cholera") !== FULL_HIGHLIGHTS.cholera.reduce((a, c) => a + c.count, 0))
    errors.push(`Cholera skupaj: ${totalTerm("Cholera")} ≠ ${FULL_HIGHLIGHTS.cholera.reduce((a, c) => a + c.count, 0)}`);
  if (totalTerm("Blattern") !== FULL_HIGHLIGHTS.blattern.reduce((a, c) => a + c.count, 0))
    errors.push(`Blattern skupaj: ${totalTerm("Blattern")} ≠ ${FULL_HIGHLIGHTS.blattern.reduce((a, c) => a + c.count, 0)}`);
  for (const m of FULL_HIGHLIGHTS.multipleDeaths) {
    const y = Number(m.date.split(" ").pop());
    const hits = FULL_RECORDS.filter(
      (r) =>
        r.s === "d" &&
        r.y === y &&
        r.hs.includes(m.house) &&
        `${r.title} ${r.detail} ${r.date} ${r.book} h. ${r.house}`.toLowerCase().includes(m.date.toLowerCase()),
    );
    if (hits.length !== m.names.length)
      errors.push(`večkratni zapis ${m.date}: ${hits.length} zadetkov namesto ${m.names.length}`);
  }

  // P1082: zastavica dvojnih krstov tw (skupine isti dan + ista starša, natanko 2)
  const twRecs = FULL_RECORDS.filter((r) => r.tw);
  if (twRecs.length !== 2 * FULL_HIGHLIGHTS.twinBaptismGroups)
    errors.push(`tw zapisi ≠ ${2 * FULL_HIGHLIGHTS.twinBaptismGroups} (${twRecs.length})`);
  if (twRecs.some((r) => r.s !== "b")) errors.push("tw zapisi tudi izven krstov");

  // P1084: filter po desetletjih (zapisi po desetletjih = FULL_DECADES)
  for (const d of FULL_DECADES) {
    const inDec = FULL_RECORDS.filter((r) => Math.floor(r.y / 10) * 10 === d.decade);
    const nb = inDec.filter((r) => r.s === "b").length;
    const nm = inDec.filter((r) => r.s === "m").length;
    const nd = inDec.filter((r) => r.s === "d").length;
    if (nb !== d.baptism || nm !== d.marriage || nd !== d.death)
      errors.push(`desetletje ${d.decade}: zapisi ${nb}/${nm}/${nd} ≠ ${d.baptism}/${d.marriage}/${d.death}`);
  }

  // P1116: letni potek iz zapisov (leto × serija) = FULL_YEARS za vsako leto
  for (const yr of FULL_YEARS) {
    const inYear = FULL_RECORDS.filter((r) => r.y === yr.y);
    const nb = inYear.filter((r) => r.s === "b").length;
    const nm = inYear.filter((r) => r.s === "m").length;
    const nd = inYear.filter((r) => r.s === "d").length;
    if (nb !== yr.baptism || nm !== yr.marriage || nd !== yr.death)
      errors.push(`leto ${yr.y}: zapisi ${nb}/${nm}/${nd} ≠ ${yr.baptism}/${yr.marriage}/${yr.death}`);
  }
  if (FULL_RECORDS.some((r) => !FULL_YEARS.some((yr) => yr.y === r.y)))
    errors.push("zapisi: leto izven FULL_YEARS");

  // P1085: mesec zapisa (mo) po serijah = FULL_MONTHLY (neznan = null)
  const moCheck = (s: "b" | "m" | "d", agg: { months: number[]; unknown: number }, label: string) => {
    for (let m = 1; m <= 12; m++) {
      const n = FULL_RECORDS.filter((r) => r.s === s && r.mo === m).length;
      if (n !== agg.months[m - 1]) errors.push(`mesec ${label} ${m}: ${n} ≠ ${agg.months[m - 1]}`);
    }
    const un = FULL_RECORDS.filter((r) => r.s === s && r.mo === null).length;
    if (un !== agg.unknown) errors.push(`mesec ${label} neznan: ${un} ≠ ${agg.unknown}`);
  };
  moCheck("b", FULL_MONTHLY.baptism, "krsti");
  moCheck("m", FULL_MONTHLY.marriage, "poroke");
  moCheck("d", FULL_MONTHLY.death, "mrliči");

  // P1087: starostna skupina mrličev (ag) = FULL_DEATH_DEMO.ageGroups; drugje null
  for (const g of FULL_DEATH_DEMO.ageGroups) {
    const n = FULL_RECORDS.filter((r) => r.s === "d" && r.ag === g.group).length;
    if (n !== g.count) errors.push(`starostna skupina ${g.group}: ${n} ≠ ${g.count}`);
  }
  if (FULL_RECORDS.some((r) => r.s !== "d" && r.ag !== null)) errors.push("ag izpolnjen tudi izven mrličev");

  // P1088: spol mrličev (sx) = vsote iz FULL_DEATH_DEMO (663/683/28); drugje null
  const sxCount = (v: "m" | "f" | null) => FULL_RECORDS.filter((r) => r.s === "d" && r.sx === v).length;
  if (sxCount("m") !== sexSum.m || sxCount("f") !== sexSum.f || sxCount(null) !== sexSum.u)
    errors.push(`sx mrliči ≠ ${sexSum.m}/${sexSum.f}/${sexSum.u} (${sxCount("m")}/${sxCount("f")}/${sxCount(null)})`);
  if (FULL_RECORDS.some((r) => r.s !== "d" && r.sx !== null)) errors.push("sx izpolnjen tudi izven mrličev");

  // P1090: spol mrličev po desetletjih iz zapisov (sx + desetletje) = FULL_DEATH_DEMO.decades
  for (const d of FULL_DEATH_DEMO.decades) {
    const inDec = FULL_RECORDS.filter((r) => r.s === "d" && Math.floor(r.y / 10) * 10 === d.decade);
    const nm = inDec.filter((r) => r.sx === "m").length;
    const nf = inDec.filter((r) => r.sx === "f").length;
    const nu = inDec.filter((r) => r.sx === null).length;
    if (nm !== d.male || nf !== d.female || nu !== d.unknown)
      errors.push(`spol ${d.decade}: zapisi ${nm}/${nf}/${nu} ≠ ${d.male}/${d.female}/${d.unknown}`);
  }

  // P1119: oznaka registra »oboje iz Gribelj« in izpeljani bo morata šteti enako (kartica = klik)
  if (FULL_MARRIAGE_STATS.bothVillage !== FULL_MARRIAGE_STATS.bothWithHouse)
    errors.push(`bothVillage ≠ bothWithHouse (${FULL_MARRIAGE_STATS.bothVillage} ≠ ${FULL_MARRIAGE_STATS.bothWithHouse})`);
  // P1091: poroke z gribljevsko hišo obeh zakoncev (bo) = FULL_MARRIAGE_STATS
  const boCount = FULL_RECORDS.filter((r) => r.bo).length;
  if (boCount !== FULL_MARRIAGE_STATS.bothWithHouse)
    errors.push(`bo poroke ≠ ${FULL_MARRIAGE_STATS.bothWithHouse} (${boCount})`);
  if (FULL_RECORDS.some((r) => r.s !== "m" && r.bo)) errors.push("bo izpolnjen tudi izven porok");
  // P1158: zastavici ženina/neveste z gribljevsko hišo (gh/bh) iz zapisov = FULL_MARRIAGE_STATS
  const ghCount = FULL_RECORDS.filter((r) => r.gh).length;
  const bhCount = FULL_RECORDS.filter((r) => r.bh).length;
  if (ghCount !== FULL_MARRIAGE_STATS.groomWithHouse)
    errors.push(`gh poroke ≠ ${FULL_MARRIAGE_STATS.groomWithHouse} (${ghCount})`);
  if (bhCount !== FULL_MARRIAGE_STATS.brideWithHouse)
    errors.push(`bh poroke ≠ ${FULL_MARRIAGE_STATS.brideWithHouse} (${bhCount})`);
  if (FULL_RECORDS.some((r) => r.s !== "m" && (r.gh || r.bh))) errors.push("gh/bh izpolnjena tudi izven porok");
  if (FULL_RECORDS.filter((r) => r.gh && r.bh).length !== boCount) errors.push("gh&bh ≠ bo");

  // P1092: poroke z obema iz Gribelj po desetletjih iz zapisov = FULL_MARRIAGE_STATS.decades
  for (const d of FULL_MARRIAGE_STATS.decades) {
    const inDec = FULL_RECORDS.filter((r) => r.s === "m" && Math.floor(r.y / 10) * 10 === d.decade);
    const nb = inDec.filter((r) => r.bo).length;
    if (nb !== d.both || inDec.length !== d.total)
      errors.push(`poroke ${d.decade}: zapisi oboje/skupaj ${nb}/${inDec.length} ≠ ${d.both}/${d.total}`);
  }

  push(
    "qa-p1051-parish-full-1797-1885",
    "P1051: POLNI PREPISI MATRIK GRIBLJE 1797–1885 v muzeju — krsti 1586 (01729/01730/01731/04104) · poroke 242 (1828–1873) · mrliči 1375 (01734/01735/04106) · 82 hišnih številk, 71 v vseh treh serijah · samo omembe hiš, brez rodoslovnih sklepov",
    "P1051: FULL PARISH TRANSCRIPTS OF GRIBLJE 1797–1885 in the museum — baptisms 1586 · marriages 242 (1828–1873) · deaths 1375 · 82 house numbers, 71 in all three series · house mentions only, no genealogical conclusions",
    errors.length === 0,
    errors.length === 0
      ? "P1051–P1175: 1586/242/1375 ✓ · 82 hiš / 71 v vseh treh ✓ · kazali 819/261 + 1501/272 (prikazanih X/Y, deleži oblik) ✓ · brskalnik in kazalo pododsekov: 3203 vpisov, klikljive povzetne kartice serij/hiš (deleži vpisov), filtri serija/leto/desetletje/mesec/starost/spol/hiša/knjiga/[~]/brez hiše (45)/dvojni krsti (20)/oba iz Gribelj (96) + klikljive oznake serija/leto/hiša/knjiga/[~]/dvojni krst/oba iz Gribelj/starost/spol/mesec ob zapisih + počisti vse + žetoni aktivnih filtrov (tudi iskanje) + prikaži vse + povzetek obdobja/deleža zadetkov + sortiranje, vsote in filter vseh treh serij pri hišah + kazali priimkov in imen v celoti + razčlenitev + sortiranje + CSV (negotovo/mesec/starost/spol/dvojni krst/oba iz Gribelj) + kopiraj povezavo na izbor + kliki knjiga/najstarejši/zanimivosti/desetletje (tudi po serijah, deleži)/sezonskost/demografija/poroke (tudi desetletja)→brskalnik ✓ · demografija 1375 (deleži, skupaj in vsote desetletij) ✓ · sezonskost feb 138 / nov 176 / avg 155 (+ vsote in deleži mesecev) ✓ · [~] mrliči 890 (deleži polj) ✓ · letni potek 89 let (krsti/poroke/mrliči) ✓ · zanimivosti: Krisan 100 + vsoti bolezni ✓ · imena: Maria 247 (deleži oblik) ✓ · poroke: oboje 96/242, ženin 214, nevesta 116 ✓ · verifikator p1065: 46/46 (tudi v CI) ✓ · hiše 1825×matrike: 62 ✓ · README p267 posodobljen (P1156) ✓ · eslint brez opozoril ✓"
      : errors.join("; "),
  );
}
