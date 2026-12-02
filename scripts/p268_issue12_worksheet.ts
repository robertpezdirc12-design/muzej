// scripts/p268_issue12_worksheet.ts — deterministični generator delovnega lista
// issue #12 (človeška paleografska potrditev PT/PUA). Brez AI klicev.
// Zagon: npx tsx scripts/p268_issue12_worksheet.ts > research/issue12/human-review-worksheet.md
import { ATLAS_HOUSES } from "@/data/atlas/houses";
import { PUA_CONTINUATION } from "@/data/atlas/research";

const PT_VAC = "https://vac.sjas.gov.si/vac/search/details?id=373416";
const PUA_VAC = "https://vac.sjas.gov.si/vac/search/details?id=373417";
const esc = (s: string) => s.replace(/\|/g, "¦").replace(/\n/g, " ");

const out: string[] = [];
out.push("# ISSUE #12 — DELOVNI LIST ČLOVEŠKE PALEOGRAFSKE POTRDIRVE");
out.push("");
out.push("> STROJNO GENERIRANO (deterministično, brez AI) iz `src/data/atlas/houses.ts`");
out.push(`> (\`ATLAS_HOUSES\`, ${ATLAS_HOUSES.length} vrstic: 84 hiš + 21 parcel 41–60) in`);
out.push("> `src/data/atlas/research.ts`");
out.push(`> (\`PUA_CONTINUATION\`, ${PUA_CONTINUATION.rows.length} vrstic). Regenerator:`);
out.push("> `scripts/p268_issue12_worksheet.ts` (zagon: `npx tsx scripts/p268_issue12_worksheet.ts`).");
out.push("> **NOČ NOVIH TRDITEV** — vsa branja so STROJNA (REVIEW); namen lista je, da jih");
out.push("> človek, ki bere nemško kurzivo (Kurrent, 19. st.), pregleda in potrdi/popravi.");
out.push("");
out.push("## Navodila");
out.push("");
out.push("1. Odpri vir v VAČ (brskalnik, brezplačna registracija za polno ločljivost):");
out.push(`   - **PT** — Protocoll der Bau Parcellen der Gemeinde »GRÜBLE« (8 strani): <${PT_VAC}>`);
out.push(`   - **PUA** — Abecedni seznam lastnikov (49 strani): <${PUA_VAC}>`);
out.push("2. Za vsako vrstico preveri: hišno št. (`no` / `houseNos`), priimek + ime lastnika");
out.push("   (`owner` / `nameAsWritten`) in, kjer je na voljo, str. vira (`sourcePage` / `page`).");
out.push("3. V stolpec **Verdikt** vpiši: `POTRJENO` / `POPRAVEK: <pravilno branje>` / `NEREŠENO`.");
out.push("4. Na koncu vrstice (ali v spodnjo tabelo) vpiši **podpis bralca** in **datum**.");
out.push("5. Merilo issue #12: min. **10 % vrstic PT/PUA** (skupaj ≥ 19 od 185 hišnih vrstic);");
out.push("   po potrditvi: status `REVIEW → POTRJENO` v korpusu + popravki napačnih branj.");
out.push("");
out.push(`## A) PT — ${ATLAS_HOUSES.length} stavbnih vrstic (N083PT, strani 2–7; 84 hiš + 21 parcel 41–60)`);
out.push("");
out.push("| # | ID | Hišna/parcela | Lastnik (strojno) | Sodobni približek | Str. | Paleografska opomba (P3, strojno) | Verdikt | Podpis + datum |");
out.push("|---|----|---------------|-------------------|-------------------|------|-----------------------------------|---------|----------------|");
for (const h of ATLAS_HOUSES) {
  out.push(`|  | ${h.id} | ${h.no} | ${esc(h.owner)} | ${esc(h.ownerModernGuess ?? "—")} | ${h.sourcePage} | ${esc(h.paleo ?? "") || "—"} | ☐ |  |`);
}
out.push("");
out.push(`## B) PUA — ${PUA_CONTINUATION.rows.length} vrstic (N083PUA, strani 3–49)`);
out.push("");
out.push("> Opomba P4: PUA in PT vidno uporabljata **različno številčenje hiš** [~]");
out.push("> (PUA hiša 6 = Höflehner, PT hiša 6 = Tilel Miho); PUA ohranja številke 41–60,");
out.push("> kjer jih PT nima — potrjevanje ne sme združevati številk med serijama brez dokaza.");
out.push("");
out.push("| # | Str. | Vrstica | Ime (strojno) | Hišne št. | Sekcije | Sam. ocena | Verdikt | Podpis + datum |");
out.push("|---|------|---------|---------------|-----------|---------|------------|---------|----------------|");
let n = 0;
for (const r of PUA_CONTINUATION.rows) {
  n++;
  out.push(`| ${n} | ${r.page} | ${r.row} | ${esc(r.nameAsWritten)} | ${r.houseNos.join(", ") || "—"} | ${esc(r.sections)} | ${esc(r.confidence)} | ☐ |  |`);
}
out.push("");
out.push("## C) Znani popravki P3 (še vedno STROJNI — čakajo človeško potrditev)");
out.push("");
out.push("Popravki iz 2. kroga VLM (aplicirani v `houses.ts` pri 2-kratni konvergenci):");
for (const h of ATLAS_HOUSES) {
  if (h.paleo && /popravljeno|DODANA VRSTICA|renumeracija/i.test(h.paleo)) {
    out.push(`- **${h.id}** (hiša ${h.no}): ${esc(h.paleo)}`);
  }
}
out.push("");
out.push("## D) Rezultati (izpolni po pregledu)");
out.push("");
out.push("| Serija | Vrstic pregledano | POTRJENO | POPRAVEK | NEREŠENO | Podpis bralca | Datum |");
out.push("|--------|-------------------|----------|----------|----------|---------------|-------|");
out.push(`| PT (${ATLAS_HOUSES.length}) | 0 | 0 | 0 | 0 |  |  |`);
out.push(`| PUA (${PUA_CONTINUATION.rows.length}) | 0 | 0 | 0 | 0 |  |  |`);
out.push("");
out.push("*Ustvarjeno: 2. 12. 2026 · stanje: 0 človeških potrditev · vir: Arhiv RS SI AS 176, k.o. Griblje (N83).*");

process.stdout.write(out.join("\n") + "\n");
