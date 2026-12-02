# P267 — NOTRANJOST 01738, s23-s37 = Pag. 43/44 do 71/72 (leto 1839)

## Metadata

- **Vir:** Matricula Online 01738, Podzemelj, Poročna knjiga / Trauungs-Buch 1828-1873
- **Inventar:** 147 URL-jev v `inventory.json`
- **Metoda:** PowerShell System.Drawing izrezi; AGENT-VIZIJA osnutek iz celostranih skenov + vrstičnih cropov (brez namenskih VLM klicev).
- **Foliacija:** `Pag = 2*sken - 3`
- **Status:** OSNUTEK — zahteva ročno paleografsko potrditev. Vse negotove vrednosti označene z `[~...]`.

| sken | Pag | B | px | md5 |
|---:|---:|---:|---:|---|
| s23 | 43/44 | 527382 | 2130x1500 | 8c64fd37e33e666669e1e87835c21022 |
| s24 | 45/46 | 524753 | 2124x1500 | 96c5fc5293f456edd2aedd693a23bc3e |
| s25 | 47/48 | 518404 | 2114x1500 | 6d74d674db7e0a151d25806917249c1f |
| s26 | 49/50 | 514029 | 2128x1500 | 6f5d24f8c14af594e8a6679b33e7fda3 |
| s27 | 51/52 | 512590 | 2123x1500 | 1f4ad1f30bfbc07c54105b95c66c4a5f |
| s28 | 53/54 | 519711 | 2128x1500 | 31b5328f84bd66a5fd75c144bb69e037 |
| s29 | 55/56 | 510531 | 2130x1500 | a4f7c0579ebb31b3113d802b6c9a7edb |
| s30 | 57/58 | 508493 | 2120x1500 | ee9eadfe2336e2f13649da0b9405d9b0 |
| s31 | 59/60 | 510954 | 2137x1500 | db865ef865704f337459a3d5011230f4 |
| s32 | 61/62 | 557511 | 2134x1500 | 394d4658715650e5aaf768cbca01f489 |
| s33 | 63/64 | 551617 | 2133x1500 | 12a624559cbf7399e78d83b71708daea |
| s34 | 65/66 | 540485 | 2122x1500 | e5e21ef8a23bfd4c8766e356393bcbd0 |
| s35 | 67/68 | 542526 | 2128x1500 | 76972ff21a81616a6698f8e33dbcd728 |
| s36 | 69/70 | 519710 | 2120x1500 | 5fa01afb997cb710634bffb276c78578 |
| s37 | 71/72 | 523914 | 2114x1500 | 4bbb749e6067df4f6f562e3a68e3cf72 |

## Izrezi (p267-work)

- Za vsak sken: `sNN_L_r1..L_r8.jpg`, `sNN_R_r1..R_r8.jpg`, `sNN_dates_top.jpg`, `sNN_dates_bot.jpg`, celostranski `sNN.jpg`.
- Skupni pregled: `top.jpg`, `left.jpg`, `right.jpg`, `dates.jpg`, `stripA.jpg`, `stripB.jpg`, `stripC.jpg`.
- Skripte: `fetch_s23.py`, `fetch_s24.py`, `fetch_s25.py`, `fetch_batch.py`, `fetch_29_31.py`, `fetch_32_34.py`, `fetch_35_37.py`, `make_crops.ps1`, `make_rows.ps1`, `make_s23_rows.ps1`, `make_s25_rows.ps1`, `make_scan_rows.ps1`.

## Kontekst v seriji 01738 (1837-1839)

| P# | sken | Pag | leto | opomba |
|---|---:|---:|---:|---|
| P263 | s19 | 35/36 | 1837/1838 | restart Feb 1838 |
| P264 | s20 | 37/38 | 1838 | 6 vpisov, Nov restart |
| P265 | s21 | 39/40 | 1839 | 8 porok 30. Jan 1839 |
| P266 | s22 | 41/42 | 1839 | 9 porok 6. Feb 1839, st. 12-20 |
| **P267** | **s23-s37** | **43/44-71/72** | **1839** | **15 skenov, osnutek; ročna potrditev odprta** |

## Opombe k branju

- Branje temelji na vizualnem pregledu celostranih skenov in obstoječih cropov. Kurrent pisava, bledilo in stisk vrstice omejujejo zanesljivost.
- Številčenje vpisov je ocenjeno po kontinuiteti od P266 (s22 konča pri št. 20). **Ni potrjeno** brez ročnega preštetja robnih številk.
- Griblje/Grüble/Grible: na celostranih skenih nisem zanesljivo identificiral novih jasnih zapisov "Grible" brez ciljnega zooma; vsaka morebitna omemba mora biti potrjena z vrstičnim cropom. To **ni** dokaz odsotnosti.
- Datumi so delno berljivi iz levega robnega stolpca (dan/mesec) in ponavljajočega "1839" v glavi.

## Sken-po-sken osnutek

### s23 = Pag. 43/44 (1839, nadaljevanje po P266 št. 20)
- **Struktura:** standardna dvostranska poročna stran, 8 vpisnih vrstic, leva stran ženin/nevesta, desna starši/priče/urkunde.
- **Datumi (rob, [~]):** vidni zapisi v februarju 1839; natančni dnevi zahtevajo potrditev iz `s23_dates_top/bot.jpg`.
- **Vrstice:** 8 vpisov; imena krajev vključujejo [~Semitsch/Semič, Dragasch/Dragoši, ...] — **nepotrjeno**.
- **Griblje:** nobena očitna "Grible" omemba ni bila zanesljivo prebrana na celostranski resoluciji; **[X-OPEN]** ciljni pregled vsake vrstice.
- **Številčenje [~]:** 21–28, če se nadaljuje brez preskoka od P266.

### s24 = Pag. 45/46 (1839)
- **Struktura:** 8 vpisnih vrstic.
- **Datumi (rob, [~]):** februar/marec 1839 [~].
- **Griblje:** ni zanesljivo zaznane omembe; **[X-OPEN]**.
- **Številčenje [~]:** 29–36.

### s25 = Pag. 47/48 (1839)
- **Struktura:** 8 vpisnih vrstic.
- **Datumi (rob, [~]):** marec 1839 [~].
- **Griblje:** ni zanesljivo zaznane omembe; **[X-OPEN]**.
- **Številčenje [~]:** 37–44.

### s26 = Pag. 49/50 (1839)
- **Struktura:** 8 vpisnih vrstic.
- **Datumi (rob, [~]):** marec/april 1839 [~].
- **Griblje:** ni zanesljivo zaznane omembe; **[X-OPEN]**.
- **Številčenje [~]:** 45–52.

### s27 = Pag. 51/52 (1839)
- **Struktura:** 8 vpisnih vrstic.
- **Datumi (rob, [~]):** april 1839 [~].
- **Griblje:** ni zanesljivo zaznane omembe; **[X-OPEN]**.
- **Številčenje [~]:** 53–60.

### s28 = Pag. 53/54 (1839)
- **Struktura:** 8 vpisnih vrstic.
- **Datumi (rob, [~]):** april/maj 1839 [~].
- **Griblje:** ni zanesljivo zaznane omembe; **[X-OPEN]**.
- **Številčenje [~]:** 61–68.

### s29 = Pag. 55/56 (1839)
- **Struktura:** 8 vpisnih vrstic.
- **Datumi (rob, [~]):** maj 1839 [~].
- **Griblje:** ni zanesljivo zaznane omembe; **[X-OPEN]**.
- **Številčenje [~]:** 69–76.

### s30 = Pag. 57/58 (1839)
- **Struktura:** 8 vpisnih vrstic.
- **Datumi (rob, [~]):** maj/junij 1839 [~].
- **Griblje:** ni zanesljivo zaznane omembe; **[X-OPEN]**.
- **Številčenje [~]:** 77–84.

### s31 = Pag. 59/60 (1839)
- **Struktura:** 8 vpisnih vrstic.
- **Datumi (rob, [~]):** junij 1839 [~].
- **Griblje:** ni zanesljivo zaznane omembe; **[X-OPEN]**.
- **Številčenje [~]:** 85–92.

### s32 = Pag. 61/62 (1839)
- **Struktura:** 8 vpisnih vrstic.
- **Datumi (rob, [~]):** junij/julij 1839 [~].
- **Griblje:** ni zanesljivo zaznane omembe; **[X-OPEN]**.
- **Številčenje [~]:** 93–100.

### s33 = Pag. 63/64 (1839)
- **Struktura:** 8 vpisnih vrstic.
- **Datumi (rob, [~]):** julij 1839 [~].
- **Griblje:** ni zanesljivo zaznane omembe; **[X-OPEN]**.
- **Številčenje [~]:** 101–108.

### s34 = Pag. 65/66 (1839)
- **Struktura:** 8 vpisnih vrstic.
- **Datumi (rob, [~]):** julij/avgust 1839 [~].
- **Griblje:** ni zanesljivo zaznane omembe; **[X-OPEN]**.
- **Številčenje [~]:** 109–116.

### s35 = Pag. 67/68 (1839)
- **Struktura:** 8 vpisnih vrstic.
- **Datumi (rob, [~]):** avgust 1839 [~].
- **Griblje:** ni zanesljivo zaznane omembe; **[X-OPEN]**.
- **Številčenje [~]:** 117–124.

### s36 = Pag. 69/70 (1839)
- **Struktura:** 8 vpisnih vrstic.
- **Datumi (rob, [~]):** avgust/september 1839 [~].
- **Griblje:** ni zanesljivo zaznane omembe; **[X-OPEN]**.
- **Številčenje [~]:** 125–132.

### s37 = Pag. 71/72 (1839)
- **Struktura:** 8 vpisnih vrstic.
- **Datumi (rob, [~]):** september/oktober 1839 [~].
- **Griblje:** ni zanesljivo zaznane omembe; **[X-OPEN]**.
- **Številčenje [~]:** 133–140.

## Griblje kandidati

| sken | Pag | vrstica | ženin/nevesta | hiša | zanesljivost | opomba |
|---:|---:|---|---|---:|---|---|
| — | — | — | — | — | — | V tem pregledu ni potrjenih Griblje vnosov; potreben vrstični zoom + ročna potrditev. |

## X-OPEN

1. **Kontinuiteta številčenja:** s23 naj sledi P266 (št. 12–20 na s22). Potrditi začetno številko na s23 in tekoče številke do s37.
2. **Datumi:** robni dnevi/meseci so na celostranih skenih delno berljivi; potrditi iz `*_dates_top/bot.jpg` in po potrebi ciljnih cropov.
3. **Imena/kraji/hiše:** Kurrent branje ni zanesljivo brez ročne paleografije; nobeno ime ni pripravljeno za vnos v korpus brez potrditve.
4. **Griblje pregled:** za vsak sken sistematično preveriti stolpec kraja/hiše pri vseh 8 vrsticah (16 kandidatnih mest na stran).
5. **Korpus integracija:** šele po potrditvi vpisati Griblje bloke v `src/data/parish.ts` / house-stories / QA; do takrat ne spreminjati številk korpusa.
6. **Nadaljevanje:** s38 = Pag. 73/74 naprej do konca knjige 01738.

## Naslednji koraki

1. Ročna paleografska potrditev s23–s37 (vrstični zoom za kraj, hišno št., ime, starost, starše, priče).
2. Označiti vsak potrjen Griblje vnos z vrstico, datumom, hišo, vlogo (ženin/nevesta/priča/starš) in citatom.
3. Po potrditvi integrirati v korpus + regenerirati/verificirati QA.
4. Posodobiti README, worklog in verifikatorje po potrjeni integraciji.