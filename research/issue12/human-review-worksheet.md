# ISSUE #12 — DELOVNI LIST ČLOVEŠKE PALEOGRAFSKE POTRDIRVE

> STROJNO GENERIRANO (deterministično, brez AI) iz `src/data/atlas/houses.ts`
> (`ATLAS_HOUSES`, 105 vrstic: 84 hiš + 21 parcel 41–60) in
> `src/data/atlas/research.ts`
> (`PUA_CONTINUATION`, 101 vrstic). Regenerator:
> `scripts/p268_issue12_worksheet.ts` (zagon: `npx tsx scripts/p268_issue12_worksheet.ts`).
> **NOČ NOVIH TRDITEV** — vsa branja so STROJNA (REVIEW); namen lista je, da jih
> človek, ki bere nemško kurzivo (Kurrent, 19. st.), pregleda in potrdi/popravi.

## Navodila

1. Odpri vir v VAČ (brskalnik, brezplačna registracija za polno ločljivost):
   - **PT** — Protocoll der Bau Parcellen der Gemeinde »GRÜBLE« (8 strani): <https://vac.sjas.gov.si/vac/search/details?id=373416>
   - **PUA** — Abecedni seznam lastnikov (49 strani): <https://vac.sjas.gov.si/vac/search/details?id=373417>
2. Za vsako vrstico preveri: hišno št. (`no` / `houseNos`), priimek + ime lastnika
   (`owner` / `nameAsWritten`) in, kjer je na voljo, str. vira (`sourcePage` / `page`).
3. V stolpec **Verdikt** vpiši: `POTRJENO` / `POPRAVEK: <pravilno branje>` / `NEREŠENO`.
4. Na koncu vrstice (ali v spodnjo tabelo) vpiši **podpis bralca** in **datum**.
5. Merilo issue #12: min. **10 % vrstic PT/PUA** (skupaj ≥ 19 od 185 hišnih vrstic);
   po potrditvi: status `REVIEW → POTRJENO` v korpusu + popravki napačnih branj.

## A) PT — 105 stavbnih vrstic (N083PT, strani 2–7; 84 hiš + 21 parcel 41–60)

| # | ID | Hišna/parcela | Lastnik (strojno) | Sodobni približek | Str. | Paleografska opomba (P3, strojno) | Verdikt | Podpis + datum |
|---|----|---------------|-------------------|-------------------|------|-----------------------------------|---------|----------------|
|  | hiša-1 | 1 | Veith (H.) [~] | Veith | 3 | P3 (3. neodvisno branje, črka-za-črko): začetnica V, ne P; končnica -th — prej Peth (H.) popravljeno | ☐ |  |
|  | hiša-2 | 2 | Veith (St.?) [~] | Veith | 3 | P3: isti priimek kot hiša 1 (kratica imena H./St. se med branjema razlikuje) | ☐ |  |
|  | hiša-3 | 3 | Šimec Jakob | Schimek/Šimec | 3 | — | ☐ |  |
|  | hiša-4 | 4 | Šimec Matija | Schimek/Šimec | 3 | — | ☐ |  |
|  | hiša-5 | 5 | Knavc Janez | Knolc/Knavc | 3 | — | ☐ |  |
|  | hiša-6 | 6 | Tilel Miho | Tillel? | 3 | — | ☐ |  |
|  | hiša-6b | 7 | Lebing/Lebring Mädl. [~] | Lebing? | 3 | P3 DODANA VRSTICA: obstaja v rokopisu (branje 1: Lebring Mäfa/Leudig Martin; branje 2: Lebing Mädl. — L-priimek + Mädl. konvergirata); prej je v registru manjkala | ☐ |  |
|  | hiša-7 | 7½ | Bödig mündl. [~] | — | 3 | P3: 2× Bödig mündl. (veliko B, -ig) — prej Podlesy Marija popravljeno | ☐ |  |
|  | hiša-8 | 8 | Lebing/Lebring Mädl. [~] | — | 3 | P3: isti lastnik kot hiša 7 (Lebing Mädl. 2×) — prej Leskovec Matija popravljeno | ☐ |  |
|  | hiša-9 | 8½ | Bödig mündl. [~] | — | 3 | P3: 2× Bödig mündl. — prej Leskovec Matija popravljeno | ☐ |  |
|  | hiša-10 | 9 | Stalhutstetisch Miho | — | 3 | — | ☐ |  |
|  | hiša-11 | 10 | Stalhutstetisch Miho | — | 3 | — | ☐ |  |
|  | hiša-12 | 11 | Stalhutstetisch Marko | — | 3 | — | ☐ |  |
|  | hiša-13 | 12 | Stalhutstetisch Marko | — | 3 | — | ☐ |  |
|  | hiša-14 | 13 | Stalhutstetisch Ruard | — | 3 | — | ☐ |  |
|  | hiša-15 | 14 | Stalhutstetisch Jhan (Ivan) | — | 3 | — | ☐ |  |
|  | hiša-16 | 15 | Stalhutstetisch Jhan (Hrovatic Jhan) | — | 3 | — | ☐ |  |
|  | hiša-17 | 16 | Stautschel Jhan | — | 3 | — | ☐ |  |
|  | hiša-18 | 17 | Stalhutsch Marko | — | 3 | — | ☐ |  |
|  | hiša-19 | 18 | Hrovat Jhan | Hrovat/Hrvat | 3 | — | ☐ |  |
|  | hiša-20 | 19 | Krudelen Matija | — | 3 | — | ☐ |  |
|  | hiša-21 | 20 | Krištan/Kraihan Mäfa [~] | Krištof/Kraihan? | 3 | P3: 2× začetnica K (ne V) + Mäfa/Mädl (branja: Kruišter Mäfa / Kraihan Mäfa / Chrischan Mädl) — prej Vičak Matija popravljeno; točna oblika priimka še odprta | ☐ |  |
|  | hiša-22 | 21 | Šture Majzel | — | 4 | — | ☐ |  |
|  | hiša-23 | 22 | Šture Majzel | — | 4 | — | ☐ |  |
|  | hiša-24 | 23 | Ludvig Gregor | — | 4 | — | ☐ |  |
|  | hiša-25 | 24 | Štunidat Mufa | — | 4 | — | ☐ |  |
|  | hiša-26 | 25 | Štunidat Mufa | — | 4 | — | ☐ |  |
|  | hiša-27 | 26 | Hlebetz Jan | — | 4 | — | ☐ |  |
|  | hiša-28 | 27 | Jožef Miko | — | 4 | — | ☐ |  |
|  | hiša-29 | 28 | Jožef Miko | — | 4 | — | ☐ |  |
|  | hiša-30 | 29 | Krišan Gregor | — | 4 | — | ☐ |  |
|  | hiša-31 | 30 | Krišan Gregor | — | 4 | — | ☐ |  |
|  | hiša-32 | 31 | Bring Marko | Brinig/Bring (PUA: Bring) | 4 | — | ☐ |  |
|  | hiša-33 | 32 | Bring Marko | — | 4 | — | ☐ |  |
|  | hiša-34 | 33 | Varbutek Mufa | — | 4 | — | ☐ |  |
|  | hiša-35 | 34 | Milleg Hans [~] | Milleg | 4 | P3: Milleg Hanne/Hans 2× (prej Milleg Stane — ime negotovo [~]) | ☐ |  |
|  | hiša-36 | 34 (prečrtana dvojnica) | Milleg Hans [~] | — | 4 | P3 STRUKTURNO (4. potrditev): PREČRTAN DVOJNI vpis št. 34 (isti lastnik Milleg) — STARI register ga je štel kot hišo 35, zato so bile naslednje številke zamaknjene za +1. Ni samostojna hiša; vrstica ostaja zaradi načela nič-zgube | ☐ |  |
|  | hiša-37 | 35 | Brinig Magnus [~] | Brinig/Bring | 4 | P3 RENUMERACIJA (36→35) + Brinig Magnus 2× (Migurl/Mufur/Magnus) — prej Bring Majzel | ☐ |  |
|  | hiša-38 | 36 | Milleg Hans [~] | — | 4 | P3 RENUMERACIJA (37→36); Milleg Hans 2× (Jan = Hans, ista oseba) | ☐ |  |
|  | hiša-39 | 37 | Brinig Malfa [~] | Brinig/Bring | 4 | P3 RENUMERACIJA (38→37); Brinig Malfa/Malga/Mufa 2× | ☐ |  |
|  | hiša-40 | 38 | Brinig Malfa [~] | Brinig/Bring | 4 | P3 RENUMERACIJA (39→38); Brinig Malfa 2× | ☐ |  |
|  | hiša-41 | 39 | Brinig Miklo [~] | Brinig/Bring | 4 | P3 RENUMERACIJA (40→39); Brinig Misko/Milo/Miklo/Niklo 2× — prej Tonig Miko (očrt je zamenjal Brinig) | ☐ |  |
|  | hiša-42 | 40 | Brinig Malfa [~] | Brinig/Bring | 4 | P3 RENUMERACIJA (41→40) — ZADNJA vrstica str. 4 (stran se konča s 40, kar 4 neodvisna branja); hiša 41 NE obstaja; str. 5 se začne s PARCELO 41 | ☐ |  |
|  | parcela-41 | — | Jörg Georg | — | 5 | — | ☐ |  |
|  | parcela-42 | — | Glan Georg | — | 5 | — | ☐ |  |
|  | parcela-43 | — | Glan Matthäus | — | 5 | — | ☐ |  |
|  | parcela-44 | — | Malfs Mathäus | — | 5 | — | ☐ |  |
|  | parcela-45 | — | Mals Georg | — | 5 | — | ☐ |  |
|  | parcela-46 | — | Grög Michael | — | 5 | — | ☐ |  |
|  | parcela-47 | — | Greg Michael | — | 5 | — | ☐ |  |
|  | parcela-48 | — | Greg Michael | — | 5 | — | ☐ |  |
|  | parcela-49 | — | Malt Simon | — | 5 | — | ☐ |  |
|  | parcela-50 | — | Joger Schello | — | 5 | — | ☐ |  |
|  | parcela-51 | — | Joger Schello | — | 5 | — | ☐ |  |
|  | parcela-52 | — | Meßle Michael | — | 5 | — | ☐ |  |
|  | parcela-52b | — | Malt Simon D. | — | 5 | — | ☐ |  |
|  | parcela-53 | — | Marlo Michael | — | 5 | — | ☐ |  |
|  | parcela-54 | — | Greg Ulrich | — | 5 | — | ☐ |  |
|  | parcela-55 | — | Joger Schello | — | 5 | — | ☐ |  |
|  | parcela-56 | — | Malt Ulrich | — | 5 | — | ☐ |  |
|  | parcela-57 | — | Piberig Ulrich | — | 5 | — | ☐ |  |
|  | parcela-58 | — | Greg Ulrich | — | 5 | — | ☐ |  |
|  | parcela-59 | — | Leder Simon | — | 5 | — | ☐ |  |
|  | parcela-60 | — | Glan Simonz | — | 5 | — | ☐ |  |
|  | hiša-63 | 61 | Peutinger Jhan | — | 6 | — | ☐ |  |
|  | hiša-64 | 62 | Lappanig Miho | — | 6 | — | ☐ |  |
|  | hiša-65 | 63 | Šimec Ripane | Schimeg/Schimek | 6 | — | ☐ |  |
|  | hiša-66 | 64 | Šimec Jhan | — | 6 | — | ☐ |  |
|  | hiša-67 | 65 | Peutinger Jhan | — | 6 | — | ☐ |  |
|  | hiša-68 | 66 | Šimec Jhan | — | 6 | — | ☐ |  |
|  | hiša-69 | 67 | Lappanig Miho | — | 6 | — | ☐ |  |
|  | hiša-70 | 68 | Dikobutar Rupre | — | 6 | — | ☐ |  |
|  | hiša-71 | 69 | Filak Peter | — | 6 | — | ☐ |  |
|  | hiša-72 | 70 | Filak Peter | — | 6 | — | ☐ |  |
|  | hiša-73 | 71 | Filak Mihel | — | 6 | — | ☐ |  |
|  | hiša-73b | 71½ | Stettner [~] (prečrtana) | — | 6 | P3 DODANA VRSTICA: 2× potrjena PREČRTANA polovična vrstica 71 1/2; priimek se bere Stettner/St-…-ner [~] — neštet priimni vnos, ostaja zaradi nič-zgube | ☐ |  |
|  | hiša-74 | 72 | Dikobutar Mihelo | — | 6 | — | ☐ |  |
|  | hiša-75 | 73 | Peutinger Mihel | prepis negotov (Kurrent) | 6 | — | ☐ |  |
|  | hiša-76 | 74 | Drulak Jhan | — | 6 | — | ☐ |  |
|  | hiša-77 | 75 | Drulak Peter | — | 6 | — | ☐ |  |
|  | hiša-78 | 76 | Strauß Georg [~] | Strauß | 6 | P3: 2× Strauß Georg (S-t-r-a-u-ß, ime Georg ali Gregor) — prej Stenopfs Georg popravljeno | ☐ |  |
|  | hiša-78b | 76½ | Hufschmied [~] (rdeči vpis, prečrtana) | — | 6 | P3 DODANA VRSTICA: 2× potrjena prečrtana polovična vrstica z besedo Hufschmied (podkovar — poklic?) v RDEČEM čnilu — verjetno ne lastniški vnos, ostaja zaradi nič-zgube | ☐ |  |
|  | hiša-79 | 77 | Dikobutar Mihlo | — | 6 | — | ☐ |  |
|  | hiša-80 | 78 | Dikobutar Marko | — | 6 | — | ☐ |  |
|  | hiša-81 | 79 | Strauß Georg [~] (vrstica rdeče prečrtana) | — | 6 | P3: 2× Strauß Georg + 2× prečrtanost vrstice (duplikat hiše 76?) — prej Stenopfs Georg | ☐ |  |
|  | hiša-82 | 80 | Dikobutar Marko | — | 6 | — | ☐ |  |
|  | hiša-83 | 81 | Strauß Georg [Groy] [~] | Strauß/Groy | 7 | P3: 2× Strauß + ime Georg (ne Hanž); »Groy« se v rokopisu pojavi kot DRUGI zapis (dvojni priimek/družinsko ime) — prej Groy Hanž | ☐ |  |
|  | hiša-84 | 82 | Strauß Georg [Groy] [~] | — | 7 | P3: Strauß [Georg]/Groy 2×; Abgerissen potrjen | ☐ |  |
|  | hiša-85 | 83 | Strauß Georg [Groy] [~] | — | 7 | P3: Strauß [Georg]/Groy 2×; opomba Hof Gültfällig (davčno obvezna kljub rušitvi) | ☐ |  |
|  | hiša-86 | 84 | Strauß Georg [Groy] [~] | — | 7 | P3: Strauß Groy 2×; Abgerissen potrjen | ☐ |  |
|  | hiša-87 | 85 | Peta Krištof (Krischan) | — | 7 | — | ☐ |  |
|  | hiša-88 | 86 | Matja Krištof | — | 7 | — | ☐ |  |
|  | hiša-89 | 87 | Heurisch Marko | — | 7 | — | ☐ |  |
|  | hiša-90 | 88 | Matja Krištof | — | 7 | — | ☐ |  |
|  | hiša-91 | 89 | Heurisch Marko | — | 7 | — | ☐ |  |
|  | hiša-92 | 90 | Kuncelj Miha [?] — branja divergirajo | — | 7 | P3: TRI medsebojno izključujoča branja (1. krog: Kavalar/Bumiller Marlo; 2. krog: Ihmeyer Georg — čisto nemško berljivo) — ostaja ILLEGIBLE/REVIEW; priimek Kuncelj se v nobenem krogu ne potrdi | ☐ |  |
|  | hiša-93 | 91 | Heurisch Marko | — | 7 | — | ☐ |  |
|  | hiša-94 | 92 | Groy Feidig | — | 7 | — | ☐ |  |
|  | hiša-95 | 93 | Matja Feidig | — | 7 | — | ☐ |  |
|  | hiša-96 | 94 | Matja Feidig | — | 7 | — | ☐ |  |
|  | hiša-97 | 95 | Schmerz Marko | — | 7 | — | ☐ |  |
|  | hiša-98 | 96 | Ihmeyer Manko [~] | Ihmeyer? | 7 | P3: 2× Ihmeyer (2. krog: Manko/Mankl; 1. krog: Georg — ime negotovo) — prej Groy Khunz popravljeno | ☐ |  |
|  | hiša-99 | 97 | Schmerz Marko | — | 7 | — | ☐ |  |
|  | hiša-100 | 98 | k.k. Zollamt (ärarial) [~] — institucija | — | 7 | P3: 2× institucionalno branje — A. A. Zollamt + ärarial + opomba »Hauptmagazin von 1826« (ne 1860, ne priimek Zollnerd) — carinska postaja/glavno skladišče kot lastnik | ☐ |  |
|  | hiša-101 | 99 | [prazna vrstica — zaključek str. 7] | — | 7 | P3 DODANA VRSTICA: 2× potrjena prazna vrstica 99 (zaključni vnos strani) | ☐ |  |

## B) PUA — 101 vrstic (N083PUA, strani 3–49)

> Opomba P4: PUA in PT vidno uporabljata **različno številčenje hiš** [~]
> (PUA hiša 6 = Höflehner, PT hiša 6 = Tilel Miho); PUA ohranja številke 41–60,
> kjer jih PT nima — potrjevanje ne sme združevati številk med serijama brez dokaza.

| # | Str. | Vrstica | Ime (strojno) | Hišne št. | Sekcije | Sam. ocena | Verdikt | Podpis + datum |
|---|------|---------|---------------|-----------|---------|------------|---------|----------------|
| 1 | 3 | 1 | Hölloschitsch Wufa Luina hau Dragosche [~] | 1 | II: 821–1084; IV: 1850–2410 | ~ (alternativa prejšnjega branja: Adlolschitz Wulff Ludwig von) | ☐ |  |
| 2 | 3 | 2 | Bringz Wufa Luina hau Grüble [~] | 20 ali 23 | I–V (številne parcele; opomba B. K. 35) | ~ | ☐ |  |
| 3 | 3 | 0 | Baron Abfalterer [~] (institucija) | — | I: 72 | ~ | ☐ |  |
| 4 | 4 | 3 | Bring Migan/Michael Bauern hiesig Grübln [~] | 24 | I: 479–751; II: 1166–1644; III–IV: 1808–2168 (opomba B. A. 25) | ~ | ☐ |  |
| 5 | 4 | 4 | Bring Miß/Martin Bauern hiesig Grübln [~] | 25 | I: 478–800; III: 1807–1951; IV: 2161–2168 (opomba B. P. 29) | ~ | ☐ |  |
| 6 | 5 | 5 | Bring Johann Bräun [~] houlg. | 26 | — | ~ | ☐ |  |
| 7 | 5 | 6 | Bring Mäda/Manda [~] (Magdalena) Brünn [~] | 28 | — | ~ | ☐ |  |
| 8 | 6 | 7 | Brulla Mako/Matho Bünnhaußgübl [~] (alternative: Brinig, Brinc) | 43 | I: 78–243 | ~ | ☐ |  |
| 9 | 6 | 8 | Bring Manda Brinahug [~] | 63 | — | ~ | ☐ |  |
| 10 | 6 | 9 | Commenda Vachernebel [~] (institucija — komenda) | 0 | — | ~ | ☐ |  |
| 11 | 7 | 10 | Decklitsch Matthäus Bürger hiesig [~] | 33 | — | ~ | ☐ |  |
| 12 | 7 | 11 | Dragosch Johann Bürger hiesig, Gemeinde Deschitz [~] | 3 | — | ~ | ☐ |  |
| 13 | 8 | 12 | Dragosch Mavroslawitsch hiesig Dragosche, Gemeinde Molestitch [~] | 4 | — | ~ | ☐ |  |
| 14 | 8 | 13 | Dragosch Georglawitsch zu Dragosche [~] | 5 | — | ~ | ☐ |  |
| 15 | 9 | 14 | Fillah Michael Mühldörfler haußgübl [~] | 16 | — | ~ | ☐ |  |
| 16 | 9 | 15 | Fillah Maria [~] | 34 | — | ~ | ☐ |  |
| 17 | 10 | 16 | Fillah Jetter [~] | 36 | — | ~ | ☐ |  |
| 18 | 10 | 17 | Fillah Miho [~] | 61 | I: 8–220; III: 745–1238; II: 814–1861 | ~ | ☐ |  |
| 19 | 11 | 18 | Hlebety Johann, Bauer hiesig zu Grüble [~] | 2 | II: 886–1789 (33 parcel); IV: 2089–2408; b.P. 26 | ~ (PT: Hlebetz Jan hiša 26 — divergentna hišna št.) | ☐ |  |
| 20 | 11 | 19 | Huditsch Musto, Häusler hiesig [~] | 14 | I: 104–430 (18); II: 1150–2130 (10); V: 2476–2579; b.P. 87/89/91 | ~ | ☐ |  |
| 21 | 11 | 20 | Husitsch Baron von Gradatz [~] (plemiška/institucionalna lastnina) | — | III: 746, 777 | ~ | ☐ |  |
| 22 | 11 | 21 | Hutweiz Johann, Bauer zu Waldendorf [~] (lastnik iz sosednje vasi) | 8 | IV: 2178 | ~ | ☐ |  |
| 23 | 12 | 22 | Höflehner Johann [~] | 6 | I: 47.; II: 841–1743 (28); IV: 2222–2592 (8); b.P. im III. | ~ (PT hiša 6: Tilel Miho) | ☐ |  |
| 24 | 12 | 23 | Höflehner Mathäus [~] | 8 | I: 503, 507, 511, 519, 817.; II: 819–1716 (13); IV: 2283–2427 (7) + 2228[?]; b.P. 11. 12. 10. | ~ (PT hiša 8: Lebing/Lebring Mädl. [~]) | ☐ |  |
| 25 | 13 | 24 | Jakobstitzsch Johann [~] | 9 | II: 1077. | ~ (PT hiša 9: Stalhutstetisch Miho) | ☐ |  |
| 26 | 13 | 25 | Jakobstitzsch Nicolauß [~] | 13 | I: 803, 814, 815, 816, 785; II: 843–1742 (22); IV: 2292, 2411, 2425, 2380; V: 2530; b.P. D. P. 9. 10. | ~ (PT hiša 13: Stalhutstetisch Ruard) | ☐ |  |
| 27 | 14 | 26 | Jankovitsche Muffl bauernhow Zerguische [~] | 7 | V: 2810, 2811 | ~ (PT hiša 7: Lebing/Lebring Mädl. [~]) | ☐ |  |
| 28 | 14 | 27 | Jankowitsche Juran bauernhow Zerguische [~] | 26 | V: 2873, 2874, 2878, 2879 | ~ (PT hiša 26: Hlebetz Jan) | ☐ |  |
| 29 | 15 | 28 | Janko vitnik [~] | 21 | V: 221, 2518 | ~ (PT hiša 21: Šture Majzel) | ☐ |  |
| 30 | 15 | 29 | Janko vity [~] | 3 | IV: 2440, 2459, 2460 | ~ (PT hiša 3: Šimec Jakob) | ☐ |  |
| 31 | 16 | 30 | Kristan Mäusel buaß hulgäßl [~] | 3 | I: 489.; II: 858–1769 (44); IV: 1792.1812.; V: 2216.; b.P. b.P. 19, 20. | ~ (PT hiša 3: Šimec Jakob) | ☐ |  |
| 32 | 16 | 31 | Lure Mäusel buaß hulgäßl [~] | 10 | II: 858–1708 (14); IV: 2211–2428 (17); b.P. b.P. 21.22. | ~ (PT hiša 10: Stalhutstetisch Miho) | ☐ |  |
| 33 | 17 | 32 | Loral Miko bauers hof Gsübln [~] | 15 | II: 779–1968 (10); III: 1797, 1798, 1799, 1800; IV: 2078–2362 (19) | ~ (PT hiša 15: Stalhutstetisch Jhan (Hrovatic Jhan)) | ☐ |  |
| 34 | 17 | 33 | Loral Thoma bauers hof Gsübln [~] | 17 | II: 780–1790 (19); IV: 2031–2366 (15); V: 2671, 2572 | ~ (PT hiša 17: Stalhutsch Marko) | ☐ |  |
| 35 | 18 | 34 | Krischan Mandschurischka / Griblje [~] | 31 | I: 102–601 (9); II: 1290, 1391, 1492, 1593, 2019, 1462; III: 1866; IV: 1806, 1807, 1858, 1985?, 2118, 2128; b.P. 30. | ~ (PT hiša 31: Bring Marko) | ☐ |  |
| 36 | 18 | 35 | Krischan Malfs Leurschkau / Griblje [~] | 36 | I: 135–422 (26) + 154h, 177h; II: 1182, 1287, 1286, 1294, 1312; IV: 1967, 2100; V: 2474, 2478, 2523, 2528; b.P. 86. 88. | ~ (PT hiša 36: Milleg Hans [~]) | ☐ |  |
| 37 | 19 | 36 | Krischan Patta Buirshofgäubla [~] | 37 | I: 126–431 (29) + 174½; II: 1153.1195.1321.1460.; IV: 1968.1978.; V: 2192.2473.2479.3824.; b.P. 85. | ~ (PT hiša 37: Brinig Malfa [~]) | ☐ |  |
| 38 | 19 | 37 | Krischan Halfa Buirshofgäubla [~] | 57 | I: 225. | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 39 | 20 | 38 | Kosirhan Mäda Bauer zu Griblje [~] | 62 | I: 4–349 (14) + 340 343; II: 441–1642 (21) + 1217 1357; III: 1876.1860.; IV: 2038–2254 (14) + 2145 2152; b.P. b. 9. 52. | ~ (PT hiša 62: Lappanig Miho) | ☐ |  |
| 40 | 20 | 39 | Schloßthaler Jätten Bauer zu Gribljen [~] | 46 | I: 162.; II: 1022.1104.1107.1110. | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 41 | 21 | 40 | Nikolaus Grönig bauer und Gailb. [~] | 63 | I: 2–391 (14) + k; II: 744. 760. 764. 776.; III: 788–1299 (10); IV: 1275–1940 (8); V: 1844. 1845.; b.P. 2029. 2040. 2041. 2070. 2079. 2082. 2091. 2107. 2107. 2108. 2109. 2110. 2119. 2146. 2187. 2259 | ~ (PT hiša 63: Šimec Ripane) | ☐ |  |
| 42 | 21 | 41 | Nikolaus Grönig bauer und Gailb. [~] | 66 | I: 10–686 (8); II: 751. 762. 764.; III: 1006–1304 (9) + [?]41; IV: 1423. 1455. 1948.; V: 1862. 1875!; III.IV: 1956; b.P. 1977. 1980. 2000. | ~ (PT hiša 66: Šimec Jhan) | ☐ |  |
| 43 | 22 | 42 | Matthäus Wundsch [~] | 47 | I: 86–615 (21); II: 1100–1511 (14); IV: 1808, 1976, 2000, 2126; V: 2431, 2494, 2495, 2503; b.P. 72, 71, 78, 80 | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 44 | 22 | 43 | Kristan Matjaž Bučar [~] | 69 | II: 859–1776 (27); IV: 2220–2879 (11) | ~ (PT hiša 69: Filak Peter) | ☐ |  |
| 45 | 22 | 44 | Kirche H. Veith [~] | 0 | —; b.P. Lq. i2. | ~ (institucija) | ☐ |  |
| 46 | 23 | 45 | Hlobutschar Georg baur hiesig geb. [~] | 48 | I: 94–604 (20); II: 1206–1578 (9); III: 1883, 1899, 1902; IV: 3002, 3159; V: 2490, 2499 | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 47 | 23 | 46 | Kleppetz Georg büuerl hiesig Gemeinde: Hie Leusthal [~] | 2 | IV: 2294, 2309, 2351, 2976, 3077, 3086, zum Theil 1829 | ~ (PT hiša 2: Veith (St.?) [~]) | ☐ |  |
| 48 | 24 | 47 | Lukentitz Matho [~] | 7 | I: 49, 203, 611, 615, 790, 618.; II: 939–1712 (22); IV: 2281, 2298, 2412, 2422, 2580, 2581.; b.P. b.P. in | ~ (PT hiša 7: Lebing/Lebring Mädl. [~]) | ☐ |  |
| 49 | 24 | 48 | Lukentitz Wolf [~] | 12 | II: 832–1805 (14); III: 1791, 1787.; IV: 2295, 2018, 2420. | ~ (PT hiša 12: Stalhutstetisch Marko) | ☐ |  |
| 50 | 25 | 49 | Rappar Nicolaus bau Gsöbln [~] | 54 | I: 24–418 (13); II: 770–1610 (14); III: 1913, 1924; IV: 2006–2076 (8); V: 2084–2815 (11); b.P. 62. 67. | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 51 | 25 | 50 | Millea Johann bau Gsöbln [~] | 22 | I: 107–680 (7); II: 1093–1646 (12); III: 1882, 1904, 1964, 1965; b.P. 9. 96 | ~ (PT hiša 22: Šture Majzel) | ☐ |  |
| 52 | 26 | 51 | Mallestitak [~] | 27 | I: 468–718 (20); II: 1002.1011.1023.1106.1147.; IV: 2106–2169 (8); V: 1944.1990.; III/IV: 1810.1870.1920.; b.P. D. P. 40. | ~ (PT hiša 27: Jožef Miko) | ☐ |  |
| 53 | 26 | 52 | Millej [~] | 29 | I: 15–801 (16); II: 1221.1228.1402.1408.1421.1422.; b.P. D. P. 04 24 | ~ (PT hiša 29: Krišan Gregor) | ☐ |  |
| 54 | 27 | 53 | Noah Mandl bauer zu Griblje [~] | 4 | I: 50, 256, 809, 881, 789; II: 808–1837 (31); IV: 2219–2377 (8); V: 2461 | ~ (PT hiša 4: Šimec Matija) | ☐ |  |
| 55 | 27 | 54 | Georg Grangl bauer zu Griblje [~] | 11 | I: 62; II: 765; III: 857–1715 (16); IV: 2216–2360 (11); b.P. 22 | ~ (PT hiša 11: Stalhutstetisch Marko) | ☐ |  |
| 56 | 28 | 55 | Poldiŕg Mufa/buͤrſn/zu Gribla [~] | 14 | I: 24.42.124.123.; II: 996–1889 (11); IV: 2034–2286 (8); b.P. b.P.7.8. | ~ (PT hiša 14: Stalhutstetisch Jhan (Ivan)) | ☐ |  |
| 57 | 28 | 56 | Polcig Michael buͤrſn/zu/gribla [~] | 20 | I: 735:; II: 1115–1187 (17); IV: 1998.2010. | ~ (PT hiša 20: Krištan/Kraihan Mäfa [~]) | ☐ |  |
| 58 | 29 | 57 | Jožeg Muhč Bauer houlgübl [~] | 21 | I: 732.70h.; II: 119–1118 (23); IV: 1979.999; III/IV: 9581 | ~ (PT hiša 21: Šture Majzel) | ☐ |  |
| 59 | 29 | 58 | Peterig Muhč Bauer houlgäble [~] | 40 | I: 161–728 (27) + 177c; II: 1114–1486 (13); III: 1830–1901 (9); IV: 1978.1995.2013; V: 2006.2534; III/IV: 1957.1962.1883.18951; b.P. 93.94 | ~ (PT hiša 40: Brinig Malfa [~]) | ☐ |  |
| 60 | 30 | 59 | Georg Leiner [~] | 41 | I: 39–729 (29); II: 1026–1489 (18); III: 1838, 1841, 1848, 1854; IV: 1973, 1988, 1994, 2019; V: 2804; III-IV: 1959; b.P. J.P. 92. | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 61 | 30 | 60 | Matthäus Leiner [~] | 42 | I: 37–618 (17) + [~], [~]72; II: 1098–1808 (11); III: 1232; IV: [~]aib [~]i[~]; III.1: 1869, 1960, 1992 | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 62 | 31 | 61 | Georg Rußa Bauer zu Griblje [~] | 60 | I: 20–749 (22); II: 806–1556 (11); III: 1821, 1822; IV: 2001–2371 (15); V: 2481–2659 (8); b.P. 73 | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 63 | 31 | 62 | Georg Juttner Bauer zu Griblje [~] | 62 | I: 853, 870; II: 1101; IV: 2197; V: 2500–2693 (7) | ~ (PT hiša 62: Lappanig Miho) | ☐ |  |
| 64 | 32 | 63 | Peter Jhan Buidl / Buidlgübln [~] | 53 | I: 25–1117 (12); II: 782–1365 (14) + 1340[?]; IV: 2004–2400 (14); V: 2509, 2564, 2603, 2616; b.P. A. P. bi. 65. | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 65 | 32 | 64 | Joseph Gnoy Buida / Buidlgübln [~] | 67 | I: 480–702 (13); II: 1224, 1228; III: 1871, 1909, 1935, 1937, 1938, 1939; IV: 1963, 2009, 2108; V: 2612, 2641; b.P. B. P. 41. | ~ (PT hiša 67: Lappanig Miho) | ☐ |  |
| 66 | 33 | 65 | Pasticz Georg Bauernholds gemuth [~] | 4 | V: 206. 810. | ~ (PT hiša 4: Šimec Matija) | ☐ |  |
| 67 | 33 | 66 | Pacharistche Michl bauernholds gemüth [~] | 6 | V: 292. | ~ (PT hiša 6: Tilel Miho) | ☐ |  |
| 68 | 34 | 67 | Prodoritche Miho Bauernholds Gremium [~] | 7 | V: 2569. 2570. 2565. 2556. | ~ (PT hiša 7: Lebing/Lebring Mädl. [~]) | ☐ |  |
| 69 | 34 | 68 | Pfister Blaž Bauernholds Güble [~] | 59 | — | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 70 | 35 | 69 | Gemeinde Malfz Brandhofgässl [~] | 1 | II: 888–1613 (19); 1621.1622.1625'.1682.1698.1702. 1758.1771.1772.; III: 1758.1789.; IV: 2247.2272.2005;; b.P. B.P. eh. 28. | ~ (PT hiša 1: Veith (H.) [~]) | ☐ |  |
| 71 | 35 | 70 | Gemeinde Malfz Brandhof Smibuche [~] | 31 | V: 2537. | ~ (PT hiša 31: Bring Marko) | ☐ |  |
| 72 | 36 | 71 | Starašinutsh Gura Leurakau Zgorsche [~] | 17 | V: 2571, 2572 | ~ (PT hiša 17: Stalhutsch Marko) | ☐ |  |
| 73 | 36 | 72 | Strutz Jh. Bauernhof Grüble [~] | 3 | II: 940–1740 (26); IV: 2218–2401 (15) | ~ (PT hiša 3: Šimec Jakob) | ☐ |  |
| 74 | 36 | 73 | Hansitsch Jürgen Bäurin von Wiedendorf [~] | 3 | IV: 2175; b.P. D.p. 15, 16, 18 | ~ (PT hiša 3: Šimec Jakob) | ☐ |  |
| 75 | 37 | 74 | Schimcz [~] Gutta Bauernhofgütl | 18 | II: 776. 776.; III: 796–1677 (25); IV: 2044–2599 (9); b.P. 119h | ~ (PT hiša 18: Hrovat Jhan) | ☐ |  |
| 76 | 37 | 75 | Schimcz Maffa Bauernhofgütl [~] | 19 | II: 801–1678 (11); III: 1783. 1789. 1784. 1785.; IV: 2186. 2271. 2532. | ~ (PT hiša 19: Krudelen Matija) | ☐ |  |
| 77 | 38 | 76 | Stübler Muffl Bauer zu Griblje [~] | 30 | I: 427–622 (21); II: 1091–1409 (8); III: 1880.1882.1883.1919.1943; IV: 1952; V: 1991–2209 (13); b.P. B.P. 114. | ~ (PT hiša 30: Krišan Gregor) | ☐ |  |
| 78 | 38 | 77 | Schimer Georg Bauer zu Griblje [~] | 38 | I: 160–591 (9); II: 1158–1384 (11); III: 1850.1852; IV: 1966.1976.1997.2011.2119.2129; b.P. B.P. 96. | ~ (PT hiša 38: Brinig Malfa [~]) | ☐ |  |
| 79 | 39 | 78 | Schimey Maro baua haußgäbla [~] | 29 | I: 102–609 (8); II: 1166–1825 (12); III: 1851, 1863, 1864, 1876; IV: 1974, 1996, 2012, 2030; I.II: 1162; b.P. 95. 97. | ~ (PT hiša 29: Krišan Gregor) | ☐ |  |
| 80 | 39 | 79 | Strauß Georg baua haußgübla [~] | 45 | I: 88–596 (33); II: 798–1802 (24); III: 1886, 1897, 1903, 1925, 1926; IV: 1984–2285 (8); V: 2815; III.IV: 1958; b.P. 76. 79. 81, 82. 83. 84. | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 81 | 40 | 80 | Schimetz Michael Baunthofgäbln [~] | — | I: 26–857 (12); II: 774; III: 787–1099 (9); IV: 1963; V: 2008–2870 (14); III.IV: 1229,1254,1326,1382,1541,1566,1648; b.P. b. P. 63. | ~ | ☐ |  |
| 82 | 40 | 81 | Schimetz Hanß Baunthofgübln [~] | 55 | I: 60–422 (21); II: 507–2051 (24); III: 1818,1825,1828,1829; IV: 2031–2358 (25) + 2409[?]; V: 2442–2546 (8); III.IV: 1786; b.P. b. P. bo. 64. 66. | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 83 | 41 | 82 | Schumetz Juttan [~] | 56 | I: 45–423 (17); II: 797–1650 (22); III: 1823, 1906; IV: 1989–2548 (27); b.P. B. P. 59. | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 84 | 41 | 83 | Stepanitsch Jakob Laurentzhow Gütte [~] | 58 | II: 1854 | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 85 | 41 | 84 | Schimey Stoffe Lorenz how Gribatsche [~] | 31 | V: 2801 | ~ (PT hiša 31: Bring Marko) | ☐ |  |
| 86 | 42 | 85 | Schello Georg Bauer/b zu Gribla [~] | 60 | I: 10–873 (7) + 811/2; II: 794, 1234; III: 1250, 1265, 1280, 1496, 1522, 1481; V: 2487, 2489, 2689, 2554, 2833, 2836; b.P. b. P. 50, 51, 55; | ~ (PT: 42–60 brez hišnih št. (renumeracija P3)) | ☐ |  |
| 87 | 42 | 86 | Strauß Niklo Bauer/b zu Gribla [~] | 71 | — | ~ (PT hiša 71: Filak Mihel) | ☐ |  |
| 88 | 43 | 87 | Strauß Mariz' baur/kaufgäbl [~] | 72 | — | ~ (PT hiša 72: Dikobutar Mihelo) | ☐ |  |
| 89 | 43 | 88 | Urlich Georg baur/kauf/gübln [~] | 32 | I: 55–650 (11); II: 756.1235.; III: 800–1815 (17); IV: 2063–2581 (8); b.P. D I. 54. 57. 58. | ~ (PT hiša 32: Bring Marko) | ☐ |  |
| 90 | 44 | 89 | Ulrich Pitter Bauer zu Gribla [~] | 31 | I: 27–750 (14); II: 805–1646 (18); III: 1795,1796.; IV: 2000–2187 (17) + 2385½; V: 2499–2270 (10); b.P. 774. 775. | ~ (PT hiša 31: Bring Marko) | ☐ |  |
| 91 | 44 | 90 | Ulrich Mida Bauer zu Gribla [~] | 68 | I: 56–575 (10) + iii; II: 786.,; III: 799–1777 (17); IV: 2064,2241,2242,2496,2552.; b.P. 516. | ~ (PT hiša 68: Dikobutar Rupre) | ☐ |  |
| 92 | 44 | 91 | Uebersprungene Parzellen=Numern. [~] | — | I: 1–887 (13); IV: 2268. | ~ | ☐ |  |
| 93 | 44 | 92 | Waisenkinder [~] von Weixelbaum | 6 | —; b.P. 216 | ~ (PT hiša 6: Tilel Miho) | ☐ |  |
| 94 | 45 | 93 | Verbitzcher Mathä bau[er]haußgütl [~] | 64 | I: 2–264 (7); II: 1000–1779 (16); III: 939–1848 (9); IV: 1800,1983; b.P. b. p. 50. | ~ (PT hiša 64: Šimec Jhan) | ☐ |  |
| 95 | 45 | 94 | Wardian Mathä bau[er]haußgütlein [~] | 1 | I: Gemeinde Ackerstück; V: 2148–8577 (14) | ~ (PT hiša 1: Veith (H.) [~]) | ☐ |  |
| 96 | 46 | 95 | Waschitzste M. mit Braut von Weidendorf [~] | 6 | IV: 2176, 2461, 2462 | ~ (PT hiša 6: Tilel Miho) | ☐ |  |
| 97 | 46 | 96 | Wentschitsch M. Pfgl. Baur. b. Weidendorf [~] | 7 | V: 2157, 2457 | ~ (PT hiša 7: Lebing/Lebring Mädl. [~]) | ☐ |  |
| 98 | 47 | 97 | Zollamt S. L. Aversarial in Gribla [~] | 70 | III: 767; b.P. B. P. 98. | ~ (PT hiša 70: Filak Peter) | ☐ |  |
| 99 | 48 | 98 | Wge mit der Gemeinde Gribla [~] | — | I: 2688. 2689.; II: 2690–2699 (10); III: 2596–2607 (10); IV: 2601.; V: 2608–2631 (24); b.P. 2636. 2637. 2638. 2639. 2640. 2641. 2642. 2643. 2644. 2645. 2646. 2647. 2648. 2649. 2650. 2651. | ~ | ☐ |  |
| 100 | 48 | 99 |  [~] | — | I: 2652–2687 (36) | ~ | ☐ |  |
| 101 | 49 | 100 | J. Lipovšek zu Griblje [~] | — | —; b.P. 2700 | ~ | ☐ |  |

## C) Znani popravki P3 (še vedno STROJNI — čakajo človeško potrditev)

Popravki iz 2. kroga VLM (aplicirani v `houses.ts` pri 2-kratni konvergenci):
- **hiša-1** (hiša 1): P3 (3. neodvisno branje, črka-za-črko): začetnica V, ne P; končnica -th — prej Peth (H.) popravljeno
- **hiša-6b** (hiša 7): P3 DODANA VRSTICA: obstaja v rokopisu (branje 1: Lebring Mäfa/Leudig Martin; branje 2: Lebing Mädl. — L-priimek + Mädl. konvergirata); prej je v registru manjkala
- **hiša-7** (hiša 7½): P3: 2× Bödig mündl. (veliko B, -ig) — prej Podlesy Marija popravljeno
- **hiša-8** (hiša 8): P3: isti lastnik kot hiša 7 (Lebing Mädl. 2×) — prej Leskovec Matija popravljeno
- **hiša-9** (hiša 8½): P3: 2× Bödig mündl. — prej Leskovec Matija popravljeno
- **hiša-21** (hiša 20): P3: 2× začetnica K (ne V) + Mäfa/Mädl (branja: Kruišter Mäfa / Kraihan Mäfa / Chrischan Mädl) — prej Vičak Matija popravljeno; točna oblika priimka še odprta
- **hiša-37** (hiša 35): P3 RENUMERACIJA (36→35) + Brinig Magnus 2× (Migurl/Mufur/Magnus) — prej Bring Majzel
- **hiša-38** (hiša 36): P3 RENUMERACIJA (37→36); Milleg Hans 2× (Jan = Hans, ista oseba)
- **hiša-39** (hiša 37): P3 RENUMERACIJA (38→37); Brinig Malfa/Malga/Mufa 2×
- **hiša-40** (hiša 38): P3 RENUMERACIJA (39→38); Brinig Malfa 2×
- **hiša-41** (hiša 39): P3 RENUMERACIJA (40→39); Brinig Misko/Milo/Miklo/Niklo 2× — prej Tonig Miko (očrt je zamenjal Brinig)
- **hiša-42** (hiša 40): P3 RENUMERACIJA (41→40) — ZADNJA vrstica str. 4 (stran se konča s 40, kar 4 neodvisna branja); hiša 41 NE obstaja; str. 5 se začne s PARCELO 41
- **hiša-73b** (hiša 71½): P3 DODANA VRSTICA: 2× potrjena PREČRTANA polovična vrstica 71 1/2; priimek se bere Stettner/St-…-ner [~] — neštet priimni vnos, ostaja zaradi nič-zgube
- **hiša-78** (hiša 76): P3: 2× Strauß Georg (S-t-r-a-u-ß, ime Georg ali Gregor) — prej Stenopfs Georg popravljeno
- **hiša-78b** (hiša 76½): P3 DODANA VRSTICA: 2× potrjena prečrtana polovična vrstica z besedo Hufschmied (podkovar — poklic?) v RDEČEM čnilu — verjetno ne lastniški vnos, ostaja zaradi nič-zgube
- **hiša-98** (hiša 96): P3: 2× Ihmeyer (2. krog: Manko/Mankl; 1. krog: Georg — ime negotovo) — prej Groy Khunz popravljeno
- **hiša-101** (hiša 99): P3 DODANA VRSTICA: 2× potrjena prazna vrstica 99 (zaključni vnos strani)

## D) Rezultati (izpolni po pregledu)

| Serija | Vrstic pregledano | POTRJENO | POPRAVEK | NEREŠENO | Podpis bralca | Datum |
|--------|-------------------|----------|----------|----------|---------------|-------|
| PT (105) | 0 | 0 | 0 | 0 |  |  |
| PUA (101) | 0 | 0 | 0 | 0 |  |  |

*Ustvarjeno: 2. 12. 2026 · stanje: 0 človeških potrditev · vir: Arhiv RS SI AS 176, k.o. Griblje (N83).*
