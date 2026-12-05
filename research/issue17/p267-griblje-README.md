# Griblje — poroke 1828–1873: vodič po gradivu (muzej Gribelj)

Ta zbirka vsebuje celoten imenski prepis gribljskih porok iz **poročne knjige župnije Podzemelj 1828–1873** (Matricula Online, signatura 01738, 147 skenov, 952 vpisov v celotni knjigi). Griblje so v knjigi zapisane kot »Grüble«. Vključen je vsak vpis, pri katerem je vsaj en od zakoncev iz Gribelj — skupaj **242 porok**.

## Kateri dokument za kaj

| Dokument | Vsebina | Uporaba |
|---|---|---|
| `p267-griblje-muzej-povzetek.md` | Kratek pregled: statistika, hiše, priimki, zanimivosti | Za razstavno tablo, zloženko, spletno stran muzeja |
| `p267-griblje-1to1.md` | Celotni imenski prepis 1828–1873, brez vrzeli (deli 1–7 + dopolnitve A–C) | Temeljni vir; preverjanje vsakega podatka |
| `p267-griblje-register.md` | Register: statistika po desetletjih + kazalo po hišnih številkah | Iskanje po hiši |
| `p267-griblje-register.csv` | Isti register v strojno berljivi obliki | Uvoz v preglednice, nadaljnje analize |
| `p267-griblje-kazalo-priimkov.md` | 330 omemb oseb pod 137 zapisi priimkov | Iskanje po priimku |
| `p267-griblje-hise-casovnica.md` | Za vsako od 72 hiš vse poroke kronološko | Razstavne table po hišah, družinske predstavitve |

## Kako iskati

- **Po hiši:** `register.md` (kazalo po številkah) ali `hise-casovnica.md` (celotne poroke skozi čas).
- **Po priimku:** `kazalo-priimkov.md`. Pozor: priimki so razporejeni tako, kot so zapisani v viru — ista pisava se je skozi desetletja spreminjala (npr. Pesdirz / Peddirz / Pezdirc / Pesdirc so ločeni zapisi). Preverite več oblik.
- **Po datumu ali paru:** celotni prepis `p267-griblje-1to1.md` je urejen kronološko.

## Metodologija in opozorila

- **Samo prepis vira.** Imena, starosti in hišne številke so prepisane dobesedno; nič ni »popravljeno« v sodobno obliko.
- **[~]** označuje negotovo branje rokopisa (pisava kurrent). Pri delu 1840–1856 (dopolnitve A–C) je takih branj več; deloma so bila preverjena ob povečanih izrezi skenov (P427), preostala ostajajo označena.
- **Brez rodoslovnih sklepov.** Dokumenti ne trdijo, da so osebe z istim priimkom ali isto hišno številko sorodniki; to lahko potrdi šele povezava s krstnimi in mrliškimi knjigami.
- Vsak podatek je mogoče preveriti v izvirniku: Matricula Online, župnija Podzemelj, poročna knjiga 1828–1873 (01738). Številke skenov (s01–s147) so navedene v prepisu.
- Statistike v povzetku in registru so izračunane iz prepisa; ob popravkih branja se dokumenti regenerirajo (zadnja regeneracija: P427/P428).

## Stanje

- Grobi prepis celotne knjige (952 vpisov): končan, na `main`.
- Griblje 1:1: **končano brez vrzeli** (1828–1873), vključno z obdobjem 1840–1856.
- Delovni dnevnik z vsemi koraki: `p267-pilot-notes.md` (§65–§86 za gribljsko serijo).

*Gradivo je nastalo za muzej Gribelj. Prosto za muzejsko in raziskovalno rabo z navedbo vira (Matricula Online, župnija Podzemelj).*

---

## Krsti in mrliči 1797–1885 (dopolnitev)

Poleg porok sta zdaj prepisani tudi celotni gribljski seriji krstov in mrličev:

| Dokument | Vsebina |
|---|---|
| `p272-griblje-krsti-mrlici-povzetek.md` | Muzejski povzetek krstov in mrličev: ključne številke, desetletja, hiše, zanimivosti |
| `p268-griblje-krsti-1to1.md` | Krsti 1:1: **1586 vpisov** (01729, 01730, 01731, 04104) |
| `p269-griblje-krsti-register.csv` / `p269-griblje-krsti-kazalo.md` | Strojno berljiv register krstov in kazalo priimkov |
| `p270-griblje-krsti-hise-casovnica.md` | Krsti po hišah kronološko (81 hiš) |
| `p271-griblje-mrlici-1to1.md` | Mrliči 1:1: **1374 vpisov** (01734, 01735, 04106), z zaključnim QA |
| `p272-griblje-mrlici-register.csv` | Strojno berljiv register mrličev (generator `p272_build_mrlici_csv.py`) |
| `p273-griblje-mrlici-hise-casovnica.md` / `p273-griblje-mrlici-kazalo.md` | Mrliči po hišah kronološko in kazalo priimkov pokojnih (generator `p273_build_mrlici_derived.py`) |
| `p274-griblje-mrlici-negotova-branja.md` | Pregled negotovih branj [~] pri mrličih po knjigah in poljih (generator `p274_build_mrlici_negotova.py`) |
| `p275-griblje-hise-vse-serije.md` | Združena tabela hiš čez krste, poroke in mrliče (generator `p275_build_skupno_hise.py`) |

Zaključni QA obeh serij je dokumentiran v `p267-pilot-notes.md` (krsti §437, mrliči §585–§599); po njem sta števili 1586 in 1374 potrjeni.

---

## Spletni muzej (integracija P1051–P1061)

Vsi zgornji prepisi so zdaj objavljeni tudi v spletnem muzeju (zavihek **Matrike** → odsek »Polni prepis matrik Gribelj 1797–1885«):

- povzetek serij in števci po knjigah, vpisi po desetletjih in mesecih (sezonskost), letni grafikon 1797–1885 (klik na leto filtrira vpise),
- demografski pregled mrličev (starostne skupine, spol po desetletjih) — opis prepisov, ne rekonstrukcija prebivalstva,
- tabela 82 hiš skozi tri serije (gumb »vpisi« odpre zapise hiše), kazalo priimkov (klik na priimek filtrira zapise; oblike niso združene),
- pregled negotovih branj `[~]` po serijah in poljih,
- **brskalnik vseh 3202 vpisov** (filtri: serija, leto, hiša, priimek/besedilo) z navedbo knjige in slike ter povezavo na izvirni sken na Matricula Online in izvozom izbora v CSV.

Podatke za spletno objavo generira `scripts/p1051_build_parish_full.py` iz registrov CSV (izhod: `src/data/atlas/parish-full-1797.ts` in `parish-full-records.ts`); skladnost številk preverja kontrola `qa-p1051` v `src/lib/qa-parish-full.ts` (del nabora 263 kontrol QA).
