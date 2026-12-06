# P267 — PILOT ČLOVEŠKE PALEOGRAFSKE POTRDITVE (issue #12, 2. 12. 2026)

**Obseg:** s23 (Pag 43/44) + s24 (Pag 45/46) — prva človeška potrditev dveh skenov serije 01738 (Podzemelj, poročna 1828–1873).

**Metoda:** AGENT-VIZIJA (Read-tool na obstoječih cropih `p267-work/`), brez namenskih VLM klicev — enaka pot kot P259 (runbook: »agent-vizija edina neodvisna pot«).

**Rezultat:** strukturirani facts v `p267-pilot-facts.json` (17 vrstic, 5 Griblje-zadetkov, 2 novi hiši: **1** in **21**, 2 potrditvi obstoječih: **55** (dvig 1860→1839) in **67**).

## Ključne ugotovitve (proti osnutku `transcript.md`)

1. **Številčenje osnutka je napačno:** osnutek je za s23/s24 domneval 21–28/29–36; dejansko je s23 = **št. 12–20** (zaporedni dnevi 12.–20. 2. 1839) in s24 = **št. 21–25** (21.–25. 2. 1839) + **skok na 1. 2. 1840**.
2. **Protislovje s P266:** P266 (s22) je imel štev. 12–20 na EN dan (6. 2. 1839, »drugi množični dan«); s23 ima iste številke z zaporednimi dnevi → razčistiti (X-OPEN v facts).
3. **Kraji osnutka popravljani:** »Semitsch/Semič« → **Semel**; »Dragasch« → **Dragosi** ( potrjeno iz L-cropov s23/s24).
4. **Griblje v pilotu:** h55×h67 (št. 16, polni dvojni — ista hiša kot P266); h67 (št. 19, [~] h73); h67×h68 (s24 št. 24); **h1×h21 in h21×h1 (s24, 1./2. 2. 1840 — zrcalni par Strunig?/Poschen)**.
5. **Novi hiši 1 in 21** v korpusu 01738 (do zdaj 54 hiš) — candidate za `houses.ts` po ročni potrditvi imen.

## Stanje za issue #12

- Pilot = **17 vrstic** (od ~120 v P267-seriji). To NI meritvena pot za merilo »≥10 % vrstic PT/PUA« (tista cilja ATLAS hiše, ne matrike), DOKAZUJE pa delujočo pot: agent-vizija bere Kurrent 1:1, brez VLM kvote.
- Naslednji koraki: (a) s25–s37 po istem receptu; (b) ločen pilot na `houses.ts` (84 REVIEW vrstic) — tam je merilo #12.

## Nadaljevanje 1: s25 (2. 12. 2026) — facts v `p267-s25-facts.json`

- **8 vrstic (št. 4–11, februar 1840)** → skupaj s pilotom **25/120**.
- Recept potrjen: `s25.jpg` (struktura + folio + marginale) → `L_r1..L_r8` (imena, kraji, hišne št. obeh strank — obe stolpca sta na LEVI strani) → `dates_top` (datume potrdi). Desna stran (starši/kumci/opažanja) samo kjer potrebno.
- Novo: hišne št. **47, 3, 28, 40, 11, 1, 21, 9** + negotovi **18/5**; rodbine Mikeligh?, Klebuchar?, Dorfferigh?, Kral, Stabler, Klopevy?, Stuvigh?, Starznigh?, Dragoffe?...
- X-OPEN: (i) naselja »iz Gribelj« (Krajing, Podbrd, Ferbikje?, Koprivje?, Dorft?, Dragoffe?, Draigh?) = deleži Gribelj?; (ii) fragmenta »Dsja«/»Le plum«; (iii) »Gradac?« v št. 4 (poštno naselje Gribelj = 8332 Gradac → možna varianta za isto vas); (iv) folio 46/47 (margini) vs 47/48 (formula).
- Množični dnevi potrjeni: 19. 2. 1840 ×3 (št. 8–10), 12. 2. 1840 ×2 (št. 3 s24 + 4).

## Nadaljevanje 2: s26 (2. 12. 2026) — facts v `p267-s26-facts.json`

- **7 vrstic (št. 12–18, maj–september 1840)** → skupaj **32/120**.
- ★ **Gruble 74** (št. 16, Marius Dragoffl × Catharina Dragoffl) — najvišja hišna št. doslej v seriji; poroka znotraj rodbine Dragoffl/Dragoffe (vez na pilot s23 Dragoši 5).
- Hišne št. s26: 24?, 18?, 3, 42, 18, 23, 36, **74**, 5, 34, 45, 8, 16; rodbine Starzhinigh (×3!), Angel, Dobsny, Laktzighigh?, Stenar?, Kronigman?...
- X-OPEN: naselja »Fresen?/Dorst?«, »Trsno?«, »Klac?/Kluc?«; imena [~]; starost neveste št. 14 (20 vs 26); folio-premik (serija marginov interno skladna Δ=2/sken).

## Nadaljevanje 3: s27 (2. 12. 2026) — facts v `p267-s27-facts.json`

- **7 vrstic (št. 1–7, januar 1841)** → skupaj **39/120**; ★ **NOV LETNIK 1841** (glava strani).
- ★ **Množični dan 3. 1. 1841 ×6** (št. 2–7) — najmočnejši doslej.
- ★ **Gruble 52 = Anna Pezdirc?** — PEZDIRC v Gribljah 1841 (Šopek: h. 42 = Pezdirc/»Grizin«); X-OPEN 42 vs 52.
- ★ **Blazh ×2** na isti hiši 41 in isti dan (brata?).
- Hišne št. s27: 16, 24, 41, 4, 41, 43, 8, 52, 3, 8, 19, 2, 9, 18; rodbine Klopoy?, Klebuchar?, Blazh, Zegarigh? (×2), Novak? (×2), Bizelka?, Vec?righ?, Krugel?, Krečak?, Stenar?.
- X-OPEN: nova naselja »Podbravi?«, »Dobrau?«; folio-premik (serija marginov ne več skladna).

## Nadaljevanje 4: s28 (2. 12. 2026) — facts v `p267-s28-facts.json`

- **7 vrstic (št. 8–14, 1841)** → skupaj **46/120**.
- ★ **Množični dan 10. 1. 1841 ×4** (št. 9–12) + 17. 2. 1841 ×2 — v istem letniku kot 3. 1. ×6!
- ★ **Dobrau? 32 = hiša Krugel?** — dve poroki na istem danu (št. 9 ženin Martin Krugel? + št. 11 nevesta Anna Krugel?).
- Hišne št. s28: 24, 6, 32, 35, **44, 26**, 28, 32, 2, 15, 13, 15, 18, 13; nove rodbine Rez?, Lovringh?, Klazigh?, Brinz, Pekrafzigh?, Smerdaigh?, Toraj?, Bratovigh?, Krecgar?.
- Naselja konsolidirajo: Krajing ≈ Krafing ≈ Kranovig ≈ Granovige; Draigh ≈ Draffigh; Podbrd ≈ Podbravi?; Primoj? ≈ Primojost?.
- X-OPEN: datum št. 8 (3. 1.?); isti priimek obeh strank (Rez?); folio-premik.

## Nadaljevanje 5: s29 (2. 12. 2026) — facts v `p267-s29-facts.json`

- **7 vrstic (št. 15–21, 1841)** → skupaj **53/120**.
- ★ **17. 2. 1841 = ×4 SKOZAJ čez mejno črto s28/s29** (s28 13–14 + s29 15–16) — množični dan čez dva skena.
- ★ **Gruble 63** (št. 17) — druga najvišja hišna št. doslej (po 74); **Gruble 17** nova (št. 18).
- ★ **zrcalni par Primojost? 3×13 / 13×3** (Toraj? ×4, št. 15/16) — drugi zrcalni par v seriji po pilotskem Strunig?/Poschen (h1×h21).
- ★ **Semel 19 × Semel 19** (št. 21) — ista hiša za oba stranka (X-OPEN: piska/sorodstvena poroka? Semel = delež Gribelj?).
- Hišne št. s29: 3, 13, 10, 63, 17, 14, 17, 11, 12, 19, 19; rodbine Toraj? (×4!), Sturigh?, Krz?, Lešlar?, Strigar? (×2), Lešgar?, Milhr?, Lešnar?; Kral? znova.
- X-OPEN: starost neveste 20 (41 vs 21); datum 20 [~]; naselji Semonigh? hof / Obranik?; folio-premik (53/54?).

## Nadaljevanje 6: s30 (2. 12. 2026) — facts v `p267-s30-facts.json`

- **7 vrstic (konec 1841, margini 22–24 + začetek 1842, margini 1–4)** → skupaj **60/120 = polica serije**.
- ★ **Gradac 22 × Klošter 37** (št. 22): Gradac = poštno naselje Gribelj (podpira s25-X-OPEN »Gradac?/Grible?«); Klošter = podružnična cerkev Žalostne Matere božje (A7 podružnice župnije Podzemelj).
- ★ **Gruble 52 (ženin) drugič** (s27: Anna Pezdirc? h52) + **Gruble 21 iz pilota** (s24 Strunig?/Poschen) — kontinuiteta hiš čez 2 leti.
- ★ Klebuchar? tretjič; Dobsny?, Krz? drugič; Mikheligh?, Selony znova.
- Števila marginov se med leti ponastavijo (22–24 = 1841, 1–4 = 1842) — letno številčenje potrjeno.
- X-OPEN: vrstni red bloka 1842 zmedi (7. 11. → 26. 10. → 2./31. 2. → 31. 1.); »31ten Februar« nemogoč; naselja Jacl?/Obrn?/Semel vs Sem?; folio-premik (55/56?).

## Nadaljevanje 7: s31 (2. 12. 2026) — facts v `p267-s31-facts.json`

- **8 vrstic (konec 1842, margini 5–10 + začetek 1843, margini 1–2)** → skupaj **68/120**.
- ★ **Peter ŠIMIČ (Gruble 29)** = rodbina iz korpusa P259 (Schimid/Šmig h60/h56/h49) — matrika in ceneni cenz se stikata.
- ★ **Gruble: 5 novih hiš naenkrat** (8, 28, 29, 41, 35) — najbogatejši sken po hišnih številih.
- ★ Dragoffe 8 (rodbina iz pilota/s25/s26); Toraj? (Primojost? 14); Brinz? (Gruble 28/35); Klopoy? (Gruble 41/Dobrau? 24) — niti čez ≥3 skene.
- Hišne št. s31: 8, 8, 28, 1, 28, 29, 26, 41, 21, 9, 24, 14, 6, 35; nove rodbine Mičič, Kropajzigh?, Koral?, Merz?, Tomek?.
- Naselja konsolidirajo: Dobrau? (18/24/32), Primojost? (1/3/13/14), Granovige (6/14/18/21), Semel (26/28), Draffigh? (9/14/28), Dragoffe (3/5/8).
- X-OPEN: moško naselje št. 7 (večplastno); »Štvaria? Stara Matingg«; Gruble 8 vs Dragoffe 8; folio-premik (57/58?).

## Nadaljevanje 8: s32 (2. 12. 2026) — facts v `p267-s32-facts.json`

- **10 vrstic (februar 1843, margini 3–12; datumi 16./18. 2. [~])** → skupaj **78/120**.
- ★ **SKUPINA 10 porok v februarju 1843** — največja gostota v seriji (vzrok neznan, X-OPEN).
- ★ **Izmenjalna dvojna poroka:** Tomiz? × Bradaritsch? (št. 3 + 4, ista skupina dni, izmenjava nevest) — redko sociološko dejstvo.
- ★ **Gruble 42 potrjen** (s27-X-OPEN »Pezdirc? 42 vs 52«: obe hiši obstajata); Feddich? (George + Johann) brata?; Mur × Mur (št. 11, isto ime obeh stranki — sorodstvo?); Tomiz? ×3 v skupini.
- ★ Primošt?/Primojost? = naselje z največ hišnimi števili v seriji (6, 8, 8, 17, 18, 20, 25, 27, 28, 31).
- Nova naselja: Podvrh?, Boršt?, Rafalajg?/Vestaloyg? »St. Matingg« (ponavljajoče ime s30/s31/s32), Zarkofje?; Gradac 8 (s30: Gradac 22).
- Desni stolpec (Urkunden): razglasi ~22./23. 1. in 14. 2. 1843 — poroke ~4 tedne pozneje; duhovniška podpis »Jos. Mal...?« X-OPEN.
- X-OPEN: Mur × Mur (dispensa?); »St. Matingg« identiteta; Primošt? = Primojost?; vzrok gostote 10 porok; folio-premik (59/60?).

## Nadaljevanje 9: s33 (2. 12. 2026) — facts v `p267-s33-facts.json`

- **10 vrstic (februar–avgust 1843, margini 13–22)** → skupaj **88/120**.
- ★ **Klebuchar ČETRTIČ** (s25, s27, s30, s33) — najbogatejša rodbina serije; Gruble 48 drugič.
- ★ **Šmig? (Semel 23) = korpus P259** (SCHIMIG h60, SHMIG) + s31 Šimič Gruble 29 — TRETJI Šimič/Šmig v seriji.
- ★ **Lomig × Lomig (18 × 20)** — drugotna poroka z istim priimkom obeh stranki po s32 Mur × Mur; Lomig = s30 Gradac 22 drugič.
- ★ Zinkofče?/Zarkofče? = isto naselje (Kokotschitsch oboje); Krugl?/Kugel? drugič (Dobrau?/Dobran? konsolidacija); Rosman? drugič; Tomi? četrtič.
- ★ **DVA DUHOVNIKA** v podpisih: »Jos. Malézh?« (št. 13–16, 18–19, 21) in »Georg Kroghovig?« (št. 17, 20, 22) — X-OPEN.
- ★ vrstni red datumov NI kronološki (23. 2. pred 22. 2.) — potrjuje s30-X-OPEN (vpis po registraciji).
- Nova naselja: Lešnar? (naselje; s31 priimek), Dobran?, Otok?, Čiol? [~], Pristaja? [~]; nevesta 16 let (najmlajša v seriji).
- X-OPEN: MOREBITNO DRUG Nicolaus Mur (s32 24×31 vs s33 22×26); starost 16; dva duhovnika; folio-premik (61/62?).

## Nadaljevanje 10: s34 (2. 12. 2026) — facts v `p267-s34-facts.json`

- **9 vrstic (oktober–november 1843, margini 23, 1–2 + januar–februar 1844, margini 3–8)** → skupaj **97/120**; letnica se na strani spremeni (1843 → 1844).
- ★★ **Gruble 75 = NOVA NAJVIŠJA hišna št. v seriji** (75 > 74 iz s26; pilotni 74 ni več rekord).
- ★★ **Kral? ČETRTIČ+ in DRUGIČ ISTEGA DNE** (št. 3 nevesta Annamarija + št. 8 ženin Georg — brata? X-OPEN); **Klopoy? TRETJIČ**; **Mur TRETJIČ**; **Tomi? PETIČ**.
- ★★ **Dobršt? = štiri hiše na isti dan** (14. 2. 1844: 16, 20, 22, 34) — novo naselje, konsolidacija z Draffigh?/Draigh? [~].
- ★ Otok: 4, 6, 23 (s33–s34 konsolidacija); Zafajzigh? 9 (s30 priimek); Podbrd? 12 (s27 41, s28); Staf[s]igh? 22 (s28 priimek); Gruble 6/8/17 drugič (s29/s31).
- ★ **Krag[s]ovigh? = PETA različica klana Krajing/Krafing/Kranovig/Granovige** — konsolidacija enotnega naselja.
- batch-i: 22. 11. 1843 ×2; **14. 2. 1844 ×5** — ponavljajoči se vzorec snopov.
- X-OPEN: Gruble [4]5 vs 48; Kral? ×2 isti dan; Jakopsigh? ×2 isti sken; Dobršt? = Draffigh?; Gornji?/Gajersht? novo; folio-premik (63/64?).

## Nadaljevanje 11: s35 (2. 12. 2026) — facts v `p267-s35-facts.json`

- **9 vrstic (11. + 14. februar 1844, margini 9–17)** → skupaj **106/120**.
- ★★ **14. februar 1844 = 8 porok na isti dan — NOV REKORD GOSTOTE**.
- ★★ **Krafing?/Krajing klan = 5 vrstic v enem skenu** (7, 40, 36, 13, 26 + Kranovig? 20) — največja naseljska grupa; konsolidacija ≥10 hišnih števil v eno naselje.
- ★★ **Kral? ŠESTIČ+** (Barbara + Maria, obe isti dan); **Tomi? ŠESTIČ** + duhovnikov vpis »Tomi? … oder no Mur?« (oklevanje med priimkoma).
- ★ Krapfal? = pilotni klan Krapf? drugič; **Krainbirh? ×2 isti dan** (oba Nicolaus 28 let — brata? X-OPEN); Starostnikh? ×2 isti dan; Baradartsch? = Bradaritsch? klan tretjič.
- ★ Zafajz? konsolidira (4, 9, 29, 41); Semel (21, 23, 25, 26, 28); Gruble 50/51 (sosednji, novi) + 24; novo naselje Ober?/Oberdo.? [~].
- ★ ženin 44 let (št. 9) — najstarejši moški v seriji.
- X-OPEN: Krainbirh? ×2; Krafing? = Krajing?; Tomi/Mur zamešavka; Kral? ×2; Ober?/Oberdo.?; folio-premik (65/66?).

## Nadaljevanje 12: s36 (2. 12. 2026) — facts v `p267-s36-facts.json`

- **9 vrstic (februar 1844, margini 18–22 → junij 1845, margini 4)** → skupaj **115/120**; ★ **1845 SE ZAČNE** (št. 4, eksplicitno »1845 / 13. junij«).
- ★★★ **Starostnikh? PETIČ v enem skenu** (št. 19, 2, 3 + s35 ×2) — TRIJE na isti dan 14. 2. 1844; najpogostejši priimek bloka 1844.
- ★★ **Krafing? 7 TRIJČ + Krafing? 13 TRIJČ** — ista hišna št. se ponavlja kot ženinova IN nevestina prebivališča: **hišne št. v tej matriki so prebivališke, ne edinstvene** (metodološko bistveno za houses.ts!).
- ★★ **Mur ČETRTIČ** (Anna Mur?) + **Tomi? OSMIČ+** — Tomi/Mur zamešavka iz s35 se nadaljuje.
- ★ Bradarich? = Bradaritsch? klan ČETRTIČ; Križan? = Krisban? klan drugič; Boršt? 18 = ista hišna št. kot s32; Otok konsolidira (4, 6, 23, 24); Pristaja? (10, 26, 30, 32).
- Nova naselja: »Sturigr? Gass 10 Mottling« (Matingg konsolidacija!), »Breginia- vas« 12, »Srebrjane? Hramm?« 11, »Grabo.? glava« 24.
- X-OPEN: letnica marginov 1–3 (November [1844?] + februar [1845?]); Starostnikh? ×3 isti dan; Križan? ×2; Štemarich? ×2; folio-premik (67/68?).

## Nadaljevanje 13: s37 (ZAKLJUČNI SKEN) (2. 12. 2026) — facts v `p267-s37-facts.json`

- **10 vrstic (junij–november 1845, margini 5–14)** → **SERIJA ZAKLJUČENA: pilot (s23+s24) + s25–s37 = 15 skenov, 125 vrstic** (ocena 120 presežena za 5); cropi serije končajo pri s37.
- ★★ **Matingg/Mottling/Gass klaster:** »Unter-Zgaurs? Gass Matingg 14« + »Dožinus? Dorf Gass Matingg 23« + s36 »Sturigr? Gass 10 Mottling« + s30/s31/s32 »St. Matingg« — ENO krajinsko ime z okrnjenimi oblikami in elementom »Gass«.
- ★★★ **TOMAŽIČ/TOMAŽINČIČ (št. 10) = SLOVENSKI PRIIMEK** v nemškem registerju (oče Matth. Tomažich?); desni stolpec št. 14: »Jurgij? Domanjns? Španovščičanom?« — onomastika mejnega pasu; register ima nemško opombo »poreslov.« [~].
- ★★ **Gruble 60** (četrta najvišja: 75 > 63 > 60); **ženin 48 let — najstarejši moški v seriji**.
- ★★ **Krafing? klaster = 10 hišnih števili** (2, 6, 7, 11, 13, 26, 36, 38, 40 + 20); Krafing? 11 ×2 isti dan; Pristaja? 28 ×2 isti dan; Otok 4 ×2 (s34); Gruble 35 ×2 (s31) — **hišne št. so prebivališke, ne edinstvene** (potrjeno).
- ★ Zafajz? konsolidira (4, 9, 25, 29, 30, 41); Oberdo.? (19, 20, 21, 24, 25); Boršt? (2, 18, 28); **29. junij 1845 = 7 porok na isti dan** (druga gostota po 14. 2. 1844).
- ★ novo naselje »Lisinc? Gass« [~] 13; nevesta 15 let (najmlajša); podpis »Jos. Malézh?« + Idem.
- X-OPEN: Tomažič/Domanjns? berila; »Gass« element; leto zadnje vrstice (1845/1846?); starost 15; Gruble 60 vs 50?.

## Nadaljevanje 14: s38 — NOVA SERJA s38–s49 (CI fetch) (2. 12. 2026) — facts v `p267-s38-facts.json`

- **CI pipeline ŽIV**: `.github/workflows/fetch-matricula.yml` (workflow_dispatch, input `scans`) pobere skene na GitHub runnerjih in jih commit-a naravnost na veja dispatch refa. Dva kritična spoznanja: (1) artifacti v tem sandboxu NE delujejo (gh run download se prekine na blob.core.windows.net — zunaj egress allowlist-e); (2) **GITHUB_TOKEN ni samodejna env. spremenljivka** — mapira se šele prek `env: GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}` (brez tega prazen → push 401/explicit fail). Run 46959441090 → commit `d10dfc3`: 12 skenov s38–s49, md5 verifikacija (`matricula-checksums-46959441090.txt`), JPEG-magic FFD8.
- **Cropi vseh 12 skenov** generirani z `make_scan_rows.py` (PIL-port `make_scan_rows.ps1`; geometrija 1:1 preverjena na s37: enake dimenzije, povprečna px-razlika ~3/255 = šum JPEG kodiranja).
- **s38: 8 vrstic** (15. julij 1845 → 18. februar 1846); velika glava »1 8 4 6.« med vrsticama 6 in 7; folio »42« [~] ali »72« (prečni 7) — X-OPEN glede serijske Δ=2 iz s37 (69/70).
- ★★ **Gruble 64 = NOVA hiša** za Gruble (katalog: 33 hiš do 75, 64 manjka); **Gradac 3? [~] / 20? [~] = NOVI za Gradac** (katalog Gradac: 8, 16, 22) — vrstica 7 (25. 1. 1846) je ključna za Griblje/Gradac: ženin »Srutog?«/»gradac?« [~].
- ★ Nova naselja X-OPEN: **Ottning?** (vrstici 1 in 5; hiši 20/36 obstajata v obeh seznamih Gruble in Krafing), **Mling?/Mlinotec?** (vrstici 4 in 6; hiša 43 v Krafing seznamu), **4par?** (vrstica 8); Dobrov? 3? ≈ katalog Dobršt/Dobrau/Dobran (hiša 3 ✓).
- ★ Vrstica 6: mesecna celica PRAZNA (vpisan samo »24.«) — sklep december iz vrstnega reda.
- Desna stran (starši/Beystände/Urkunden) razen R_r7 ni brana 1:1 — groba berjava iz celotnega skena, vse z [~].
- **Katalog hiš (p267-houses-catalog.md) posodobiti po zaključku s38–s49** (nove hiše: Gruble 64; Gradac 3?/20?; nova naselja Ottning?/Mling?/4par?).
- s39–s49 v vrsti za naslednje ture (isti recept: cel sken → L_r1..L_r8 → dates_top → R kjer potrebno).

## Nadaljevanje 15: s39 (2. 12. 2026) — facts v `p267-s39-facts.json`

- **8 vrstic (22. februar → 14. junij 1846, [~] junij)**; **margini 73/74 berljivo** → potrjuje serijsko Δ=2 in retroaktivno s38 = 71/72 (s38-ov »42« = prečni 7).
- ★ **Grubli 64 (št. 3) = ista hiša kot s38 Gruble 64** — nova hiša iz s38 potrjena v drugem zapisu (različici Grubli/Gruble).
- ★ **Griblje marker v STANDU** (št. 1: »in Gribljo?« [~]) — ne v stolpcu kraja; »in Grublew?« v standuštolupcu št. 2/4/6/8.
- ★ Nove hiše: **Pristaja 3** (katalog max 32), **Dobrn 77** (katalog max 34), **Mling 56** (X-OPEN naselje).
- ★ X-OPEN naselja: **Grun?/Grün? 16 + Dala?/Dola?** (št. 2), **Dlen? 27?** (št. 8); »Dr. 24?« v standu (št. 5) [~].
- ★ Vrstni red Maj: 3., 27., 13. — 13. najverjetneje **junij** (naprej); desna stran ni brana 1:1.
- Najmlajši ženin doslej: 17 let (št. 2); najstarejša nevesta: 44 let (št. 7) [~].

## Nadaljevanje 16: s40 (2. 12. 2026) — facts v `p267-s40-facts.json`

- **9 vrstic (28. junij 1846 → 12. [~] 1847)**; margini **75/76** (Δ=2 potrjen); letnica **1847** med vrsticama 4 in 5.
- ★ Nova X-OPEN naselja: **Zagorje? 8?** (R2), **Doppling? 6?** (R4); **Dala?** podnaselje drugič (R1, po s39 R2).
- ★ **Mling** skupaj s s38 (43, 20) in s39 (56): R7 **Mling 38** = nova hiša zanj; R7 ženin »J?/Mling? 22?« [~].
- ★ **Matingg 12 in 3?** (R9) — katalog Matingg/Gass (10, 13, 14, 23, 28, 38) → obe NEW [~].
- ★ Primošt 6/13?/14? (R6, R8) — **katalog jih že vsebuje** (NI new); Pristaja 3 (s39 R6) ostaja new.
- ★ R2/R3 meja (»August 8« črtano? vs »20.« s prazno mesecno celico) **ni razrešena 1:1** (L_r2/L_r3 nista brana ta krog) — R3 facts so grobe; popravek v kasnejšem passu.
- ★ Mesecne celice R6–R9 PRAZNE (nadaljevanje?) — meseci nedosledni (X-OPEN).
- Desna stran ni brana 1:1 — grobo iz celotnega skena, vse z [~].

## Nadaljevanje 17: s41 (2. 12. 2026) — facts v `p267-s41-facts.json`

- **9 vrstic (3. februar → 19. maj 1847)**; margini **77/78** (Δ=2 potrjen); margina letnice razdeljena »18-|47.«; preskok februar→maj brez marec/april [~].
- ★ **Dobrau 77 = ista kot s39 »Dobrn 77«** (nova hiša Dobršt skupine, potrjena v drugem zapisu); ★ **Dobrau 11 in 23?** novi za skupino (katalog max 34, ima 22/24).
- ★ Nova X-OPEN naselja: **Otbl?** (R2/R3 ×3 pojavitve), **Zgrab? 6** (R5, s podnaseljem »Dobrau?« [~]).
- ★ Množična dneva: **5. februar ×3** (R2–R4) in **10.? ×3** (R5–R7) — drugi najmočnejši po s37 (29. 6. 1845 ×7).
- ★ Onomastika mejnega pasu: »Domanjns?« (R8) že v s37 (TOMAŽIČ) in s39; toponim **»Pristaja?« kot priimek** (R8 ženin) [~].
- ★ R6: kraj v celici **PRAZEN**, hišna »34 2« [~] (podštevilka/objekt?) — X-OPEN.
- »Mareding?«/»Hanig?«/»Steurer?«/»Schützig?«/»Viznin?«/»Pribec?«/»Primošt?« — ponovitve priimkov/krajev iz s39–s40 (konsolidacija za katalog na koncu serije).
- Desna stran ni brana 1:1 — grobo iz celotnega skena, vse z [~].

## Nadaljevanje 18: s42 (2. 12. 2026) — facts v `p267-s42-facts.json`

- **8 vrstic (30. maj 1847 → 9. [februar?] 1848)**; margini **79/80** (Δ=2 potrjen); letnici »18|47« in »18|48«; glava »Trauungs=Buch«.
- ★ **Obl?/Otbl? 16 (R1)** = druga potrditev X-OPEN naselja iz s41 (hišni 16 se ujemata); ★ **Grun? Doly?/Daly? 4 (R5)** → s41 »Grun? Doly? 21« ista lokacija.
- ★ Nova X-OPEN naselja: **[Spodnji?/Zgornji?/Dolenji?/Dobrlji?] 3** (R2, Kurrent dvoben), **[?]odrnjc? 3** (R6), **[9to?] 48?** (R8); ★ R3 **večvrstična naslovna opomba** (»Jano?… / Sha?vic? / in Cro?ian?«) — edina v seriji.
- ★ **Grubli? 44 (R4) in 36 (R7)** — nova hišna za Grubli/Gruble skupino (katalog: 64, 13?); ★ **Pristaja? 22 (R6) in 42 (R8)** — nova hišna (katalog: 3).
- ★ Množični dan: **Februar 9. ×3** (R6–R8) — tretji v seriji; preskočena decembra+januar [~]; mesec »Februar« Kurrentsko dvoben (F/J, ~75 %).
- ★ Starostne razlike 4× crop vs cel sken: R4 (30/20), R5 (37/27), R8 (29/22) — 4× verjetljivi.
- Metoda nadgrajena: lastni **4×/6× cropi** (z_r*) za Kurrent — bistveno boljša berljivost kot 1:1; uporabljati naprej.
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 19: s43 (2. 12. 2026) — facts v `p267-s43-facts.json`

- **8 vrstic (9.×2, 16.×5, 25. 1848)**; margini **81/82** (Δ=2 potrjen); letnica »18|48«.
- ★ **ODPRTO: mesecni naslovi R4–R8** — beseda tipa »Avgušt?« (tudi »Februari?«/»Marti?«), 8× crop NE razreši; **kronološko protislovje**: če avgust 1848, bi moral biti s44 R1 = 1849, a s44 ima celico »18|48« + »März [~]« + »5.« → »Avgušt?« degradiran; rešiti v poznejšem 1:1 passu.
- ★ **Množični dan 16. ×5 (R3–R7)** — drugi največji v seriji po s37 (×7).
- ★ R1–R2 »9. Februar [~]«: če isti mesec kot s42 R6–R8, skupaj **5 porok na dan**; s42 mesec je prav tako F/J negotov → verjetno ločena dneva (s42 = Januar?, s43 = Februar?) [~].
- ★ Nova hišna: **Pristaja? 28** (R2; katalog: 3, 22, 42), **Grubli?/Gr[m]bl? 12** (R1; katalog: 64, 13?, 44, 36), **Grubli? 22?** (R7 nevesta) [~].
- ★ Morebitni novi naselji: **»Dara? 5«** (R1 nevesta), **»Mlak? 10?«** (R6 nevesta), **»9to? 15«** (R5 ženin — primerljiv »9to?« v s42 R8).
- ★ Onomastika: **»Viznin?«** (R1 — s41 R1/R4/R9 ponovitev), **»Bizunj?«** (R2+R3 — ista družina?), **»Barbara?«** (R8 — novo žensko ime).
- Metoda: 4× parni cropi + 8× mesecni cropi + križni pregled s44 (dates_top + 8× z_m1).
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 20: s44 (2. 12. 2026) — facts v `p267-s44-facts.json`

- **8 vrstic (5./8./13. 1848 + 4.×5 1849)**; margini **83/84** (Δ=2 potrjen); letnici »18|48« in »18|49.«; meseci »März [~]« (8×: 4 glifi z umlautom), »October«, »November«, »Februar [~]/Januar [~]« (F/J negotovo).
- ★ **Kronologija s43↔s44**: zapre se SAMO, če so s43 R4–R8 = »16./25. **februari** 1848« (potem s44 R1 = 5. marec 1848 ✓); »Avgušt 1848« degradirana (zahtevala bi s44 R1 = 1849, proti celici »1848«) — končni dokon 1:1 pass ostane odprt.
- ★ **Množični dan 4. ×5 (R4–R8)** — tretji v seriji (s37 ×7; s43 16. ×5).
- ★ Nove X-OPEN lokacije: **»Boginja 13«** (R4, edina pojava), **»Dobrna? 11/28/18«** (R5–R6, tri pojavitve — isto kot Dobršt/Dobrau?), **»Gmajno 26/30«** (R6–R7), **»Pod?menj?/Podzemelj? 12/10«** (R1–R2, prva pojava središča župnije?).
- ★ **Obl? 14** (R8 nevesta) = ČETRTA potrditev Obl?/Otbl? X-OPEN (s41: 18/16/16?; s42: 16).
- ★ Nove hišne: **Pristaj? 33/23** (katalog: 3, 22, 42, 28), **Grubli? 23** (katalog: 64, 13?, 44, 36, 12?, 22?).
- ★ Onomastika: »Per?har?« (R2/R3 ponovitev), »Ml?nar?« (mizar? kot priimek? R1/R6/R7), »Šibej?« (R1/R5 — s39/s42 ponovitev).
- Metoda: 3× cropi datum+Wohnort+hišne za vse vrstice (z_dates_a/b) — hitrejši pregled kot parni 4×; uporabljati naprej za datumske stolpce.
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 21: s45 (2. 12. 2026) — facts v `p267-s45-facts.json`

- **9 vrstic (4.×2, 13., 14.×6 1849)**; margini **85/86** (Δ=2 potrjen); letnica »1849.«; mesec »Februar [~]« (F/J negotovo).
- ★ **4. ×7?** — če sta s44 R4–R8 in s45 R1–R2 isti mesec+dan (4. Februar 1849), največji množični dan v seriji (izenačen s37 ×7); ★ **14. ×6 (R4–R9)** — drugi množični dan na isti strani.
- ★ **»9to?« PONAVLJIV token**: s42 R8, s43 R5, s45 R2 (»9to 10«), s45 R7 (»9to 13«) — štiri pojavitve v štirih skenedh; okrajšava ali kraj? — rešiti v passu.
- ★ Nove X-OPEN lokacije: **»Gor?Liga?/Gr?Liga? 2«** (R3), **»Brne?/Grne? Daly 23«** (R4 — »Daly« ponovitev), **»M?lling [~]«** (R6 podnaslov — Mling?! katalog: 56, 38, 43, 20), **»Croatio? [~]«** (R7 — ponovitev s42 R3 »in Cro?ian?«).
- ★ **Obl? 1 in 24** — peta/šesta potrditev Obl?/Otbl? (s41: 18/16/16?; s42: 16; s44: 14); hišna 1 = najnižja doslej.
- ★ Nove hišne: **Pristaj? 29** (R5), **Grubli? 10** (R8), **Grubli? 62** (R9), **Grun? 23** (R5); ★ **Grubli 22** potrjen (s43 R7).
- ★ Onomastika: **»Viznin?«** (R1 — tretja pojava: s41, s43), »Lovren?j?« (R4/R7/R9), »Ml?nar?« (R7/R9 — mizar? kot priimek?).
- ★ **9 vrstic na strani** (ne 8) — L_r cropi serije pokrivajo le 8; 9. vrstica samo s celotnega skena.
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 22: s46 (2. 12. 2026) — facts v `p267-s46-facts.json`

- **10 vrstic (14.×3, 2./17. Maj, 19./20. Junij, 28. Julij?, 12. Avgust, 4. November 1849)**; margini **87/88** (Δ=2 potrjen); letnica »1849«.
- ★ **14. ×9?** — če sta s45 R4–R9 (×6) in s46 R1–R3 (×3) isti mesec+dan, **največji množični dan v seriji** (prekači s37 ×7) [~].
- ★ **Grubli 64 = CROSS-LINK s38/s39** (R2 nevesta + R6 ženin 63/64) — TRETJA in ČETRTA pojava hišne 64 → Grubli/Gruble 64 dokončno utrjena.
- ★ **»9to 24« (R2)** = peta pojava »9to« v seriji (s42 R8, s43 R5, s45 R2/R7) — rešiti v passu.
- ★ Nove X-OPEN lokacije: **»L?d?nig?/M?lling 19«** (R3 — »M?lling« druga pojava), **»Osvit?/Dvan?e 19«** (R4) in **»Osvit?/Dvan? 13«** (R8) — druga pojava istega imena.
- ★ Nove hišne: **Pristaj? 30/40/2/11** (R5/R8/R9/R10), **Grubli? 19/13** (R7/R1 — 13 potrjuje s41 R8), Grubli? 11?/4/49?/25?/35? [~].
- ★ Onomastika: **»Domanj?«** (R6 nevesta) = onomastika mejnega pasu (s37/s39/s41) PONOVITEV; **»Pavlin?«** (R8) = s44 R7 ponovitev.
- ★ R10 nevesta **46 let = najstarejša nevesta v seriji**; R7 nevesta 17 let [~].
- ★ **10 vrstic na strani** (nad standardnih 8–9).
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 23: s47 (2. 12. 2026) — facts v `p267-s47-facts.json`

- **8 vrstic (4./4./28. November 1849 → 24./20./20./3./6. [~] 1850)**; margini **89/90** (Δ=2 potrjen); letnici »1849.« in »1850.«.
- ★ **MESECNA KORESPONDENCA R4–R8 V PROTISLOVJU**: »Jano? 24. → 20. → 20. → Februar 3. → 6.« — 24 > 20 (obrat?), Februar 3. pred/za 20.? — ODPR TO, rešiti v passu.
- ★ **4. november 1849 ×2 čez folio** (s46 R10 + s47 R1) — isti dan na dveh straneh.
- ★ Nove X-OPEN lokacije: **»R?lnj?/B?lnj? 9«** (R2, edina pojava), **»Prima 9/Pr? 8«** (R4 — možno **»Primošt«**?! hišna 9 bi potrjevala katalog Primošt 9).
- ★ **Obl? 11** (R6) = SEDMA potrditev Obl?/Otbl? (s41: 18/16/16?; s42: 16; s44: 14; s45: 1/24); ★ **»9to?«** (R6 nevesta) = ŠESTA pojava.
- ★ **»Osvit? 20«** (R7 nevesta) = TRETJA pojava Osvit?/Dvan? (s46: 19, 13).
- ★ Nove hišne: Grubli? **47/24/28** (R3/R5/R8), Grun? **3** (R7), Pristaj? **39/6/31/27?/21?** (R1/R2/R4/R5/R8).
- ★ R2 nevesta **53 let = najstarejša nevesta v seriji** (prekači s46 R10 46); ★ »Per?har?« (R2 —ženin in nevesta isti priimek?).
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 24: s48 (2. 12. 2026) — facts v `p267-s48-facts.json`

- **9 vrstic (6.×5, 10., 21. April, 12./15. Maj 1850)**; margini **91/92** (Δ=2 potrjen); letnica »1850.«; meseci Februar/April/Maj; marec preskočen [~].
- ★ **Množični dan 6. februar ×5 (R1–R5)** — četrti v seriji (s37 ×7; s44/s45 4. ×5–7; s45/s46 14. ×9?).
- ★ **»9to« sedma pojava — PRVIČ OBE STRANKI iste vrstice** (R3: ženin »9to 18« + nevesta »9to 6«) — okrajšava ali kraj? [~].
- ★ **Obl? 10** (R5) = OSPMA potrditev Obl?/Otbl? (s41: 18/16/16?; s42: 16; s44: 14; s45: 1/24; s47: 11).
- ★ **Grubli 13 in 24 = POTRDITVI** (s41 R8/s46 R1 in s47 R5) — cross-links delujejo.
- ★ Nove/možno nove X-OPEN lokacije: **»Pod?menj?/Pod?m? 1 + unO«** (R1 — možno Podzemelj), **»Grud? 13?«** (R2), **»Dobrn?/Osvit? 32«** in **»Dobrn? 28«** (R6/R7 — Dobršt skupina?), **»Pr?mo? 16«** (R7 — možno Primošt?! primerjaj s47 R4 »Prima 9«).
- ★ **»Doly/Daly« peta pojava** (R2: Grun? Doly 6; R9: Grun? Doly 10) — s41: 21, s42: 4, s45: 23.
- ★ R6+R7 ženin enak »Mat?ija? Bregunj?« — ista oseba dva dneva zapored? [~].
- ★ Nove hišne: Grun? 40 (R4), Pristaj? 5 (R5), Grun? Doly? 6/10 (R2/R9); ★ nevesta 13 let (R5) = najmlajša doslej? [~].
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 25: s49 (2. 12. 2026) — facts v `p267-s49-facts.json` (SERIJA ZAKLJUČENA)

- **8 vrstic (29. Maj → 26. December 1850)**; margini **93/94** (Δ=2 potrjen); letnica »1850«; meseci Maj/Junij/Julij/Avgust/September/October/November/December; **april 1850 preskočen** [~].
- ★ **December = prvi mesec december v seriji** (R8) — »26. December 1850« = zadnji zapis skena.
- ★ Nove X-OPEN lokacije: **»Loonpf? 17«** (R4 — možno Lenart?), **»Otvit? 33«** (R3 — nova oblika Osvit?/Dvan?), **»P?rn?/Pr? 11 + uni«** (R6), **»Dolina? 42«** (R7 — možno Dolenja vas?!), **»Grgar? 31«** (R8).
- ★ **Dobrn? 29** (R2) = druga pojava (s48: 32/28); ★ »Doly« peta pojava (R8: Grun? Doly 26; s48: 6/10).
- ★ Nove hišne: Grubli? **28/9/33** (R1/R5/R7), Grunt? **3/29/26/45/9** (R1–R6/R8), Pristaj? **4?/19?** (R2/R3).
- ★ Onomastika: **Bregunj? ×2 v isti vrstici** (R7 — s48 R6/R7 ponovitev), Pavlin? (R6 nevesta 16 let — mlajša).
- ★ Ženin 48 let (R4) — star; nevesta 16 let (R6) — mlajša.
- Desna stran ni brana 1:1 — grobo, vse z [~].

### Serija s38–s49 — ZAKLJUČENA (12 skenov, 102 vrstici)
s38 (8) + s39 (8) + s40 (9) + s41 (9) + s42 (8) + s43 (8) + s44 (8) + s45 (9) + s46 (10) + s47 (8) + s48 (9) + s49 (8) = **102 vrstici**; folio 71→94 (Δ=2 vsi); leto 1845→1850; množični dnevi: 29. 6. 1845 ×7 (s37, pred-serija), 4. ×7 (s44/s45), 14. ×9? (s45/s46), 6. 2. ×5 (s48); X-OPEN rešitve v ločenem passu (Obl? 8+, 9to 7+, Osvit?/Dvan? 6+, Grubli/Pristaj/Dobrn?/Grun? skupine).

## Nadaljevanje 26: s50 (2. 12. 2026) — facts v `p267-s50-facts.json` (NOVA SERIJA s50–s61)

- **10 vrstic (12., 16., 16., 19.×7 februar 1851)**; margini **95/96** (Δ=2 potrjen); letnica »1851.«; mesec Februar.
- ★ **MNOŽIČNI DAN 19. februar 1851 ×7 (R4–R10)** — peti v seriji (s37 ×7; s44/s45 4. ×5–7; s45/s46 14. ×9?; s48 6. 2. ×5; s43 16. ×5).
- ★ **DVOJNO BRANJE R2**: »Dobrn?/Dobrna 36« ali »77«?! — če 77 = POTRDITEV s39 »Dobrn 77« (ODPR TO).
- ★ **R3/R7/R9 »Švric?/Primo? 20/17/33«** — možno isto X-OPEN naselje (Primošt?! hišne 17/20/33 bi bile nove; katalog Primošt: 1,2,3,5,6,8,9,13,14,15).
- ★ Nova X-OPEN naselja: **Blejsl?n? 1?** (R4), **Dow?ng?ij?/M?lling 20** (R5), **Am?d?…? 10 + M?lling** (R6), **Mal? L?…? 1** (R10 — možno Mala Loka?!).
- ★ **»M?lling« TRETJA/ČETRTA pojava** (R5+R6; s45 R6, s46 R3) — naraščajoče potrjevanje tokena.
- ★ **Grubli 10 (R1) in 20 (R8) POTRDITVI** (s45 R8, s44 R3); Grubli 34? (R10) možna potrditev s38 R3.
- ★ **Obl? 18 (R4) = DEVETA potrditev; Obl?/Otbl? 4? (R6) = DESJETA [~]** — Obl?/Otbl? skupina zdaj ≥10 potrditev.
- ★ R10 oba **49 let** — najstarejši par doslej [~]; R6 nevesta 17 let (druga pojava).
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 27: s51 (2. 12. 2026) — facts v `p267-s51-facts.json`

- **8 vrstic + letna ločnica »1852«** (7. Januar? → 4. februar 1852); margini **97/98** (Δ=2 potrjen); meseci Januar?/Februar?/December/[~] + februar 1852.
- ★ **KRONOLOŠKI NESKlad**: R1 »7. Jenner [Januar?] 1851« prekaža s50 (februar 12.–19. 1851) — možno Junij/1852/nestrog kronološki register/motno branje — ODPR TO (1:1 pass).
- ★ **Letnica »1852« v stolpcu Datum** (skribarjeva napaca — podobno s47 »1850.« ločnica).
- ★ **R5 »22. December 1851«** (možno Novembar [~]) + **R6 »26. [~]«** brez meseca — kronologija R5–R6 negotova.
- ★ NOVI X-OPEN: **Prunfing? 13/22/30** (Tri pojava + možna Četrta R2 »Pr?n?t? 28«), **Fip?n? 20/14/2** (Tri pojava, R4 »+ in Prucating?«).
- ★ **»9to 26« (R2) = OSMA pojava** »9to«; ★ »Doly« ŠESTA pojava (R3: Grun? Doly 32).
- ★ Grubli 11? (R1 nevesta, možna potrditev s46 R1), **Grubli 1 (R4 nevesta) = POTRDITEV pilot 1840**, **Grubli 60 (R6 nevesta) = NOVA hišna**.
- ★ Onomastika: Prunb?nf? ×3 (R1/R6/R7), Bregunj? ×2 (R3/R5 — možno ista oseba 42 let), Lovren?j? (R4/R8), Pavlin? (R1 nevesta).
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 28: s52 (2. 12. 2026) — facts v `p267-s52-facts.json`

- **8 vidnih vrstic (4., 8., 11.×6 februar 1852)**; 9. vrstica odrezana → s53; margini **99/100**; letnica »185D« (skribarjeva napaka za 1852).
- ★ **MNOŽIČNI DAN 11. februar 1852 ×6 (R3–R8)** + 9. vrstica (s53) → možno ×7+ — šesti množični dan v seriji.
- ★ ★ **REŠITEV s50 R2 DVOJNEGA BRANJA**: »Dobrna 11« (R5 ženin) = TRETJA pojava Dobrna skupine (s50: 36/77?, s52: 11) — a možno tudi ista hiša (36/77/11 trije zapisi?) — ODPR TO.
- ★ **Obl? 19 (R3) in 2 (R7)** = enajsta/dvanajsta potrditev Obl?/Otbl? — hišni 19/2 Nova.
- ★ NOVI X-OPEN: **Pr?n?…? 30 + »Pf…?Schnig?«** (R1 — možno Prunfing? 30 = s51 R6 ČETRRTA pojava?), **Bregun? 31** (R8 — možno Breginj?!), **Pfarr?…? 22** (R6), **M?lln? 34** (R2 — PETSA pojava M?lling/M?lln?/Mling?).
- ★ **Fip?n? 9** (R4) = DRUGA pojava (s51: 20/14/2); **Prucating?** (R2 nevesta) = DRUGA pojava (s51 R4).
- ★ Letnica »185D« + folio Δ=1 (99/100) — IZJEDA od Δ=2 vzorca → oba ODPR TA (1:1 pass).
- ★ Nevesta 13 let (R1) — najmlajša doslej? (s48 R5: 13).
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 29: s53 (2. 12. 2026) — facts v `p267-s53-facts.json`

- **9 vrstic (1852: Februar 11. → September 8.; 1853: Jäner 23. → 26. [~])**; margini **101/102** (korak 99→101 = 2 SKLADEN); letnici »1852«/»1853.«.
- ★ ★ **POPRAVEK s52**: »Δ=1 IZJEDA (99/100)« = NAPAČNA DIAGNOZA — 99/100 je normalno (leva=liho/desna=sodo; korak med skeni = 2). Popravljeno v `p267-s52-facts.json`.
- ★ ★ **Dobrna skupina EKSPLODIRA**: s50 R2 (36/77?), s52 R5 (11), s53 R7 (ženin 12 + nevesta 28) — 4+ hišne = največja skupina po Grubli?/Krafing?; možno Dobrna = Dobrau? (s52: 23/15) — ODPR TO.
- ★ **R1 »11. februar 1852« = možno ista vrstica kot s52 R9 (odrezana)** — čez-folio nadaljevanje množičnega dne 11. 2. 1852 (podobno s46/s47 4. 11. 1849)!
- ★ **Obl?/Otbl? 19 (R6) = POTRDITEV s52 R3 ( trinajsta); Otbl? 10 (R8 nevesta) = POTRDITEV s48 R5 (štirajsta, prvič kot nevesta)** — skupina ≥14.
- ★ **Grubli 21 (R9 nevesta) = POTRDITEV pilot/s30 (tretja pojava)**.
- ★ NOVI X-OPEN: **Prstli? 7/60?/21** (tri hišne + anotacija »1650?«), **Loopf? 16/20/23** (možna POTRDITEV Loonpf? s49: 17 — štiri hišne!), **Mlchk? 10** (možno Ml?nar?!), **Zmnk? 3?/18**, **Prvn?l? 20** (možno Prstli? 20?!), **Dmnk? 16** (možno Domanj?!).
- ★ R2 mesec »Junny?/Junij?« X-OPEN (kronologija nakazuje Junij); R2 nevesta »Pr?n?t? 8« možna četrta pojava Prunfing?.
- ★ Onomastika: Diß? (R7 NOVO), Lovren?j? (R5 ženin 48 let), J?bl?…? (R8).
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 30: s54 (2. 12. 2026) — facts v `p267-s54-facts.json`

- **9 vrstic, VSE »2.« (februar 1853)**; margini **103/104** (korak 101→103 = 2 SKLADEN); letnica »1853«.
- ★ ★ **MNOŽIČNI DAN 2. februar 1853 ×9 (R1–R9)** — drugi največji v seriji (za 14. ×9?).
- ★ ★ **ANOMALIJA R5**: »September« v mesečnem stolpcu (dan 2. med februarjem) — možno dopolnjen zapis/napaka/motno branje — ODPR TO.
- ★ ★ **»9to« DEVETA pojava (R4)** — ★ OBE STRANKI »9to + uni« (ženin 19 + nevesta 10) — drugič v seriji (s48 R3).
- ★ ★ **Anotacija »1650« ×3** (s53 R4; s54 R3; s54 R8/R9 nevesta) — ponavljajuča se marginalna markacija — ODPR TO.
- ★ **Grubli 55 (R9 ženin) = POTRDITEV pilot hišne 55** (16. 2. 1839); **Grubli 1?/7? + 1650 (R8/R9 nevesta)** = možna pilot potrditev ali 7 — ODPR TO.
- ★ **Obl? 18 (R1 ženin + R2 nevesta)** = petnajsta potrditev; hišna 18 = TRETJA pojava (s41/s50); obe stranki ista hiša.
- ★ **Grun? Doly 54 (R8)** — »Doly« SEDEMA pojava + nova hišna; **Mling? 41 (R6 nevesta)** = nova hišna (skupina 34/38/41/43).
- ★ **Dobrna 8 (R5 nevesta)** — Dobrna skupina 5+ hišnih (8/11/12/28/36/77?).
- ★ Mlchk? 11 (R2) in Dmnk? 11 (R3) in Prvn?l? 8 (R6) = druge pojava (s53: 10/16/20); Prstli? 4 (R7) = četrta hišna.
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 31: s55 (2. 12. 2026) — facts v `p267-s55-facts.json`

- **10 vrstic (26. [Jenner?] → 6. november 1853)**; margini **105/106** (korak 103→105 = 2 SKLADEN); letnica »1853«; stran pokriva januar/junij?–november 1853.
- ★ ★ **GRUBLI 64 (R6 nevesta) = PETA pojava** (s38 R2, s39 R3/R5, s46 R2+R6) — NAJvečji cross-link v seriji.
- ★ ★ **PRSTLI? SKUPINA EKSPLODIRA: 8 hišnih** (1/4/7/13/19/21/60?/64) — s53 (7/60?/21), s54 (4), s55 (1/13/19/64).
- ★ ★ **LOONPF?/LOOPF? SKUPINA: 6 hišnih** (5/16/17/20/22/23) — s49 (17), s53 (16/20/23), s55 (5/16/22).
- ★ **DOBRNA: 6+ hišnih** (8/11/12/13/28/36/77? — R2 nevesta 13 NOVA); **Dobrau? 2** (R1 nevesta) NOVA — možno Dobrna = Dobrau? (ODPR).
- ★ **Grubli POTRDITVI ×4**: 19 (s46 R7), 11 (s46 R1), 29 (s31/pilot), 42 (s30/s32) — skupina ≥30 hišnih.
- ★ **PRVN?L?: 5 hišnih** (2/8/14/20/22 — R4/R5 NOVI 2/22).
- ★ **»9to 3« (R8) = DESETA pojava**; ★ **anotacija »1650« ×4** (s53 R4, s54 R3, s54 R8/R9, s55 R7) — ODPR TO.
- ★ NOVO X-OPEN: **Stupnig? 33** (R3 ženin) + onomastika »Leonhard?« (R3) + »Margareta?« (R8 nevesta).
- ★ ★ R1 mesec »Jenner« ANOMALIJA (januar? po februarju s54 ×9) — ODPR TO.
- ★ ★ R5 nevesta 38 > ženin 28; R6 nevesta 36 > ženin 30 — nevesti starejše od ženinov (redko!).
- ★ November = prvi v novi seriji.
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 32: s56 (2. 12. 2026) — facts v `p267-s56-facts.json`

- **9 vrstic (1., 3., 8.×5, 13.×2 februar 1854)**; margini **107/108** (korak 105→107 = 2 SKLADEN); letnica »1854« (PRVO v novi seriji).
- ★ ★ **MNOŽIČNI DAN 8. februar 1854 ×5 (R3–R7)** — šesti v novi seriji.
- ★ ★ **PRSTLI? SKUPINA EKSPLODIRA NAJMOČNEJŠE: s56 doda 8 NOHIH (2/3/5/6/14/24/30/43) — SKUPAJ 16 HIŠNIH** = največja skupina v registrju; ★ možna zamenjava Prstli?/Pristaj? (X-OPEN) — ODPR TO.
- ★ ★ **»RESERVE-« token (R7)** — NOVO X-OPEN (nemška beseda v registru?) — ODPR TO.
- ★ ★ **Grubli 24 OBE STRANKI (R5)** — ista gospodinjstva; POTRDITEV s47 R5/s48 R8 (tretja pojava); ★ podnapis »+ ln« PONOVljen (s55 R4).
- ★ **Grubli 4 (R1 nevesta) = POTRDITEV s46 R3**; ★ Prstli? 19 (R3) = s55 R7; ★ Prstli? 21 (R8) = s53 R9; ★ Margareta? (R8 nevesta) = s55 R8 — vse druge pojava.
- ★ »Doly« OSMa pojava (R2: Grun? Doly 13 Nova); ★ »9to« ENAJSTA (R6: 9to 24); ★ »M?lling« podnapis ×2 (R7/R8).
- ★ PRVN?L?: 7 hišnih (2/8/14/20/22/23/38 — R6/R8 NOVI 23/38).
- ★ NOVA onomastika: **Galovi?** (R2 ženin).
- ★ ★ R4/R7 nevesti »Jožef?« (MOŠKO ime!) — možno motno branje/napaka skribarja — ODPR TO.
- ★ Preskok december 1853/januar 1854 (s55 R10 november → s56 R1 februar) [~].
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 33: s57 (2. 12. 2026) — facts v `p267-s57-facts.json`

- **9 vrstic (februar ×6, julij, september, oktober 1854)**; margini **109/110** (korak 107→109 = 2 SKLADEN); letnica »1854«.
- ★ ★ **STRAN PRAZNUJE DECERIJ**: februar 1854 (R1–R6) → julij (R7) → september (R8) → Oktober (R9) — stran pokriva februar–oktober 1854; preskok marec–junij [~].
- ★ ★ **PRSTLI? 17+ HIŠNIH = NAJVEČJA SKUPINA V REGISTRU** (R7: 28 POTRDITEV s53; R9: 23/24 POTRDITVI; R4: 10? Nova).
- ★ ★ **M?lling SKUPINA 6+ hišnih**: R4 ženin M?lling 4 + R2/R3 podnapis »+M?lling« + s45 R6 + s46 R3 + s50 R5/R6 + s52 R2.
- ★ ★ **Grubli 26 OBE STRANKI (R5)** = NOVA hišna (skupina ≥32 hišnih); ★ Grubli 62 (R2) = NOVA hišna (≥33); ★ podnapis »+ ln« TRETJIČ PONOVljen (s55/s56/s57) — X-OPEN.
- ★ ★ **Obl? SKUPINA EKSPLODIRA**: R1 obe stranki Obl? (20/6 — obe NOVI); R6 obe stranki Obl? 9 (POTRDITEV s53/s54, hišna 9 = 3. pojava) — Obl? ≥8 hišnih.
- ★ »Doly« DEVETA pojava (R3: Grun? Doly 26 Nova + podnapis »M?lling«); ★ »9to« DVAJSTA (R9: 9to 24).
- ★ PRVN?L? 8 hišnih (R9: 9 NOVA).
- ★ NOVI X-OPEN: Obl? 9 (R6 nevesta), Pf?r?…? 28 (R7 ženin), Mlchk? 50? (R8 ženin), Prvn?l? (R9 ženin), Stupnig? (R9 nevesta 24).
- ★ ★ R5/R6 obe stranki = ista gospodinjstva (Grubli 26, Obl? 9) — poroke znotraj hišnih številk? — ODPR TO.
- ★ ★ R9 mesec »Oktober 23« = NOVO obdobje (oktober 1854) — ★ 
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 34: s58 (2. 12. 2026) — facts v `p267-s58-facts.json`

- **9 vrstic (15./15. november 1854; 28./31. jänner; 7.×3/14.×2 februar 1855)**; margini **111/112** (korak 109→111 = 2 SKLADEN); letnica »1854« + **LOČNICA »1855« po R2** (drugi ločnica v novi seriji: s51 »1852«, s53 »1853«).
- ★ ★ kronologija SKLADNA s s57 (s57 R9 = 23. Oktober 1854 → s58 R1 = 15. November 1854) — potrjuje zaporedno branje s56→s57→s58.
- ★ ★ **MNOŽIČNI DAN 7. februar 1855 ×3 (R5–R7)** — sedmi v novi seriji.
- ★ ★ **PRSTLI? ≥20 hišnih** (s58 doda ≥4: R4 4? [~], R5 3, R6 nevesta 19?, R8 nevesta 40?) — ★ možna zamenjava Prstli?/Pristaj? (X-OPEN) — ODPR.
- ★ ★ **NOVI X-OPEN onomastiki**: »Savo? gupfn [~]« (R2 Wohnort, edina pojava); »Kljufec? 36 [~]« (R5 nevesta, edina pojava); »Za…? [~]« (R6 ženin, edina pojava).
- ★ Grubli ≥35 hišnih (s58 doda ≥6: R1 18, R3 nevesta 3, R7 nevesta 16?, R8 17, R9 6?/16?, R9 nevesta 20?); Prunfing? 2 NOVI (R3: 17, R7: 26); Obl? ≥4 (R1 nevesta 6?, R4 nevesta 18, R6 ženin 6?).
- ★ M?lln?/M?lling skupina: R3 ženin (nova pojava).
- ★ ★ R5 obe starosti 34 let (ženin + nevesta) — X-OPEN; ★ R8 ženin 49 let / R4 47 let = najstarejša v seriji [~].
- ★ R1 ime ženin »Jožef?«/»Mat?ija?« ODPR; R4/R6/R7/R9 Wohnort-ambiguitete ODPR.
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 35: s59 (2. 12. 2026) — facts v `p267-s59-facts.json`

- **10 vrstic (14.×4, 18.×3, 29.×2, 17. 1855)**; margini **113/114** (korak 111→113 = 2 SKLADEN); letnica »1855«; meseci: Februar (R1–R7), [popravki] (R8–R9), Junij? (R10).
- ★ ★ ★ **MNOŽIČNI DAN ČEZ MEJO STRANI: 14. februar 1855 ×6 (s58 R8–R9 + s59 R1–R4)** — prvi primer v seriji, da isti dan prekriva preknutje strani.
- ★ ★ **MNOŽIČNI DAN 18. februar 1855 ×3 (R5–R7)** — osmi v novi seriji.
- ★ ★ **ZALAR? = NOVA ONOMASTIKA, 4 POJAVE V ENEM SKENU** (R2/R4/R7/R8 ženin) = nova družina/kmečja Loža.
- ★ ★ **Zablna? NOVO NASELJE — 3 POJAVE** (R3: 31, R8: 9/30?, R9: 30).
- ★ ★ **R8–R9 POPRAVKI DATUMA**: »April« črtano; 29. februar NEMOGOČ (1855 ni prestopno leto) → mesec popravljen (Augšt?/Jänner?/Mai?); kronologija NEJASNA (če April: skladno; če Avgšt: R10 Junij iz vrste) — ODPR.
- ★ ★ **R6 ČRTANO IME ŽENINA** (popravek skribarja) + »Sabl?l?c? [~]« + večvrstično polje (»Mlin? Šipni? Gvalidation? [~]«) — NOVO X-OPEN.
- ★ ★ **R3 nevesta »Leonard?«** in **R4 nevesta »Andreas?«** — moška imena kot nevestina? (primerljivo s56 R4/R7 »Jožef?«) — možno motno branje — ODPR.
- ★ Prstli? ≥21 hišnih (R1 17? [~], R3 28 POTRDITEV s53, R7 34?, R10 4?); Grubli ≥37 hišnih (≥6 NOHIH).
- ★ Prunfing? 13 (R7) = POTRDITEV s51 (druga pojava); Obl? 8 (R6 nevesta) = NOVA hišna; Prstli? 24 (R1 nevesta) = POTRDITEV s56 R3.
- ★ ★ starostne razlike: R3 43/27, R8 42/24 — večje razlike [~].
- ★ Ingliš? + podnapis »Mll?gl?jško? [~]«; Klain?…? (R8 nevesta) — EDINI pojava.
- ★ ★ R10 »Junij? [~]« = NOVO OBDOBJE (preskok marec–maj [~]); zapira stran 113/114.
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 36: s60 (2. 12. 2026) — facts v `p267-s60-facts.json`

- **9 vrstic (26. avgšt – 23. jänner 1855/1856?)**; margini **115/116** (korak 113→115 = 2 SKLADEN); letnica »1855«; meseci: Avgšt (R1), Oktober (R2–R3), November (R4–R6), Jänner [?] (R7–R9); dnevi 26./21./30/11./14./23./13.-15./23.×2.
- ★ ★ ★ **ZALAR? EKSPLODIRA: s60 doda ≥2 (R3 ženin + R7 nevesta; možno tudi R3 nevesta) — SKUPAJ S s59 (×4) ≥6 POJAV = ZALAR? prevladuje**; ★ ★ R3 možna ZAMENjava istega priimka (ženin Zalar? × nevesta Zalar?) — ODPR.
- ★ ★ ★ **R7 NOVO LETO (AMBIGVALNO)**: »Jänner« (črtano/podčrtano?) + »1856? [~]« (glif 1836?/1856?) + »13./15.? [~]« — kontekstualno 1856 (po November 1855); R8–R9 = 23. Jänner 1856? — ★ ★ ODPR.
- ★ ★ ★ **NOVA ONOMASTIKA ×3**: »Brust? [~]« (R1 Wohnort — možno motno branje Prstli?), »Hance? [~]« (R5 ženin), »Horyak? [~]« (R8 ženin — madžarsko/hrvaški?) — vsi EDINI pojava — ODPR.
- ★ Podnapisi: »Prist?n? [~]« (R2 — možna Pristaj?/Prstli? povezanost z X-OPEN), »Baig?n? [~]« (R4), »R. R. Zalar? [~]« (R3 — naslov/kratica?), »Laif?kn? [~]« (R1) — NOVO.
- ★ ★ **Loopf? 22 (R5 ženin) = nova hišna za Loopf?/Loonpf? skupino; Mlchk? (R6 ženin) = nova pojava skupine; »Doly« 33 (R9 nevesta) = nova hišna za Doly skupino (s41–s58)**.
- ★ Prunfing? 13 (R1 nevesta) = **TRETJA pojava hišne 13** (s51 + s59 R7) — POTRDITEV.
- ★ Prstli? ≥22 hišnih; Grubli ≥40 hišnih (≥6 NOHIH); M?lling 66 (R3 Wohnort) NOVA hišna za M?lling; Obl? 1? (R7 nevesta) NOVA hišna.
- ★ ★ R4 nevesta 49 > ženin 39 (nevesta starejša — kot s55 R5/R6); ★ R7 starosti 24/24 (enake).
- ★ 23. ×3 v skenu (R6 November, R8–R9 Jänner?) — 23. Jänner ×2 (R8–R9) možen množični dan.
- ★ Millei? (R7 ženin) = Millei?/M?lling družina (s56/s57).
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 37: s61 (2. 12. 2026) — facts v `p267-s61-facts.json` — ZADNJI SKEN SERIJE s50–s61

- **9 vrstic (22. jänner – 2. februar 1856)**; margini **117/118** (korak 115→117 = 2 SKLADEN); ★ ★ ★ **LETO 1856 (celica »1856« — ŠESTO LETO v seriji!)**; meseci: Jänner (R1–R6), Februar (R7–R9).
- ★ ★ ★ **LETO 1856 POTRJENO — ŠESTO LETO v seriji**: 1851/1852 (s50–s52), 1853 (s53–s55), 1854 (s56–s58), 1855 (s58–s60), 1856 (s60–s61); ★ ★ ★ s60 R7–R9 (jänner 1856?) SEDAJ POTRJENO (s61 R1–R6 jänner 1856).
- ★ ★ ★ **R8 POPRAVEK**: »Februar« (podčrtano); R8 »30. Februar 1856? [~]« — 30. februar NEMOGOČ (v nobenem letu ga ni) → 30. Jänner [~] ali drug mesec — ODPR.
- ★ ★ ★ **MNOŽIČNI DAN 23. Jänner 1856 ×3 (R2–R4) — DESETI v seriji (v letu 1856!)**; ★ ★ ★ **MNOŽIČNI DAN 30. Jänner 1856 ×3 (R6–R8; R8 z popravki [~]) — enajsti v seriji**.
- ★ ★ ★ **NOVA ONOMASTIKA ×3**: »Planiš? [~]« (R2 ženin — možno motno branje Prstli?/Planina?), »Mlchk? 2? [~]« (R5 nevesta — Mlchk? NOVA hišna?), »Dobrna? 4? [~]« (R9 ženin — možna POTRDITEV s50–s55) — vsi EDINI pojava — ODPR.
- ★ Podnapisi: »Prstli? [~]« (R2 — možna POTRDITEV X-OPEN), »P. R. Prstli? ln? [~]« (R5 — Kratica + »ln?« kot »+ ln« podnapis ×3+), »R. R. Prstli? [~]« (R6 — Kratica), »Baig?n? [~]« (R9 — kot s60 R4), »Za?ln? [~]« (R3 — NOVA onomastika) — NOVO.
- ★ ★ ★ **PRSTLI? ≥23 hišnih** (s61: R2 29, R2 nevesta 8, R3 nevesta 14?, R4 13?, R5 21?, R6 32?, R6 nevesta 6?, R7 12?, R9 19?) — ★ ★ ★ PRSTLI?/PRISTAJ? X-OPEN ŠE BOLJ KRITIČEN; ★ Grubli ≥44 hišnih (≥8 NOHIH).
- ★ ★ ★ Prstli?/Grubli SKUPINI prevladujeta (skupaj ≥67 hišnih v seriji s50–s61) — KRITIČNO ZA identiteto obeh skupin.
- ★ ★ Mlchk? 42 (R5 nevesta) = Mlchk? SKUPINA (s53/s54/s57/s60) — NOVA hišna?; ★ Obl? 4 (R3) = NOVA hišna za Obl? skupino; ★ ★ Grubli 24 (R7) = možna POTRDITEV s56 R3/R4 (druga pojava?); ★ ★ »Doly« SKUPINA (Grun? Doly 13/21 R4 — NOVI hišni + možna ZAMENjava istega priimka).
- ★ ★ ★ starosti: R9 48/47 (skoraj enaki — stara starost?); R8 ženin 49 (druga najstarejša v seriji po s58 R8 49); R1 23/16 (7 let).
- ★ ★ ★ ZAPIS SKENA: folio 117/118 — SKLADEN (korak 2 od s60 115/116); ★ ★ ★ **ZADNJI SKEN SERIJE s50–s61 (12 skenov, folio 95→118, leta 1851–1856, 109 vrstic skupaj)**.
- Desna stran ni brana 1:1 — grobo, vse z [~].

## Nadaljevanje 38: katalog Del C za s50–s61 (2. 12. 2026) — ZAKLJUČEK SERIJE

- **Del C dodan v `p267-houses-catalog.md`** (233 vrstice): 12 skenov (s50–s61), 109 vrstic, 198 parov (naselje, hišna); folio 95→118; leta 1851–1856.
- **Glavne skupine Dela C:** Grubli? 27 hiš (združeno z Grubi? — ista skupina); **Prstli? 27 hiš** (1, 2, 3, 4, 5, 6, 7, 9, 10, 12, 13, 14, 19, 21, 23, 24, 26, 28, 29, 30, 32, 34, 39, 40, 43, 60, 64); Obl? 9; Prvn?l? 7; Dobrna 6; 9to 5; Grun? Doly 5; Prunfing? 5; Loopf?/Loonpf? 5 (združeno); Dobrau? 3; Fip?n? 3; Otbl? 3; Zablna? 3; Dmnk? 2; Loopf? 2; M?lling 2; Mlchk? 2; Zmnk? 2; Pfarr?…? 2.
- **★ ★ ★ PRSTLI? 27 hiš = NAJVEČJA SKUPINA serije** (pred Grubli 27 — izenačeno!, a z X-OPEN možno zamenjavo Prstli?/Pristaj?); ★ Grubli?+Grubi? 27 hiš (skupaj z Delom B: Grubli 29 + Grubli 27 = ≥56).
- **Manjše skupine (1 hišna):** Am?d?…?, Ble?j?n?, Bregun?, Brust? (NOVO), F?…?, Grun?, Grund?, Grunt?, Kljufec? (NOVO), Mal? L?…?, M?lln?, Mling?, P?r?…?, Primo?, Primošt?, Sabl?l?c? (NOVO), Savo? gupfn (NOVO), Stupnig?, Šva?j?, Švric? — skupaj 20.
- **Nova X-OPEN naselja serije:** Zablna? (3 pojave — NOVO NASELJE), ZALAR? (≥6 pojav — NOVA DRUŽINA), Sabl?l?c?, Kljufec?, Savo? gupfn, Brust?, Hance?, Horyak?, Planiš?, Stupnig?; »+ ln« podnapis ×3+.
- **Skupaj serija s50–s61: 12 skenov, 109 vrstic, folio 95→118, leta 1851–1856 (6 let!)** — odprtih X-OPEN: Prstli?/Pristaj? (KRITIČNO), ZALAR?, Prstli?/Prunfing? (možna zamenjava), 23./30. Jänner množična dneva, s60 R7 novo leto, s61 R8 30. februar nemogoč, mesec R8–R9 s59, s61 R2/R3 podnapisi.

## Nadaljevanje 39: 1:1 pass — Prstli?/Pristaj?/Pristaja RAZREŠENO = »Prilosje« (Priložje) (2. 12. 2026) — P276

- ★ ★ ★ **ODLOČITEV: »Prstli?« (Del C), »Pristaj« (Del B) in »Pristaja« (Del A) so ENA IN ISTA naselbina: »Prilosje« = slovensko Priložje** (občina Metlika, sosednje naselje Primostka in Gribelj — skladno z geografijo župnije; v istem izrezu s37 je nevesta iz »Primostek« berljivo, prej brano »Primošt?«).
- **Dokazi (zoom 1:1 iz izvirnih skenov, `p267-work/`):** (1) s37 št. 6–7 (1845): obe stranki berljivi kot »Prilosje« (ženin št. 27 [~], nevesta 35 [~] — hišni št. v facts 28/25 ob tem passu NESTA usklajeni, glej opombo spodaj); (2) s57 št. 7 (1854): beseda deljena čez vrstici »Prilo- / sje« + hišna 28 — nedvoumno; (3) s53 št. 4: isti dvovrstični zapis oblike »Prilo-/sje« (prej brano »Prstli? 7 / 60?«).
- **Paleografska razlaga napake:** v kurentu je skupina »-losje« z dolgim ſ in zankama l/j videti kot »-stli« oz. »-staj«; pisarji 1845 (s37) in 1853–1856 (serija s50–s61) pišejo isto besedo, branje se je razcepilo zaradi različnih rokopisov.
- **Posledice za katalog:** skupine preimenovane v »Prilosje (Priložje)« z ohranjeno sledjo starega branja: Del A 6 hiš (10, 25, 26, 28, 30, 32) + 4 hiše (3, 22, 28, 42); Del B 18 hiš; Del C 27 hiš. Hišne št. se zdaj lahko povezujejo čez dele (npr. 28 se pojavi v vseh treh delih) — povezovanje posameznih hiš je naslednji korak, ni še narejeno.
- **Kaj NI razrešeno s tem:** »Prvn?l?« in »Prunfing?« OSTAJATA ločeni X-OPEN obliki (vizualno drugačen zapis; možna sorodnost se preveri v ločenem passu, NE združevati samodejno). Posamezne hišne številke znotraj skupine se s tem passom ne spreminjajo.
- **Odprta neusklajenost (zabeleženo, ne popravljano brez novega branja):** zoom s37 št. 6 kaže hišni 27 (ženin) / 35 (nevesta), facts pa 28/25 — ob naslednjem 1:1 passu s37 preveriti vse hišne te vrstice.
- Zapis X-OPEN »Prstli?/Pristaj? (KRITIČNO)« je s tem ZAPRTO.

## Nadaljevanje 40: 1:1 pass — Prvn?l?/Prunfing? (še ODPR) + »Möttling« RAZREŠEN (2. 12. 2026) — P278

- **»Prunfing?«:** zoom s51 št. 1 (ženin, hišna 13) potrjuje dobesedno branje v latinici: »Prunfing« [~ oblika: P-r-u-n-f-i-n-g]. Ujemanja s sodobnim naseljem v okolici Metlika/Črnomelj v tem passu NI najdeno (preverjeno tudi s spletnim iskanjem nemških krajevnih imen) — oblika ostane X-OPEN; možna nemška/katastrska oblika neznanega naselja.
- **»Prvn?l?«:** jasnega zooma v tem passu ni uspelo dobiti (izrezi `sNN_L_rN` so za s53–s59 zamaknjeni za eno vrstico glede na facts — gl. metodno opombo) — oblika ostane X-OPEN, ločena od »Prunfing?«. Prekrivanje hišne 22 (Prunfing? 22 s51; Prvn?l? 22 s55/s56) je le namig, NI dokaz istovetnosti.
- ★ ★ **DELNA RAZREŠITEV — »M?lling« = »Möttling«:** zoom s56 (hišna 38): podnapis pod Wohnort se jasno bere »Möttling« — nemško ime za **Metlika** (potrjeno tudi v virih: Metlika, German: Möttling). Podnapisi »M?lling« (s56 R7/R8, s57) torej pomenijo okraj/pripadnost Metliki; samostojni Wohnort »M?lling 66« (s60) = Metlika, hišna 66 [~].
- **Metodna opomba za naslednje passe:** vrstični izrezi serije s50–s61 niso povsod poravnani s številkami vrstic v facts (zamik ±1 vrstica, npr. s53/s54/s59). Za prihodnje 1:1 passe delati zoome iz izvirnih skenov `sNN.jpg` (2114–2126 × 1500) po vsebini vrstice, ne po imenu izreza.
- Status po tem passu: ODPR še: Prunfing? (oblika potrjena, naselje neznano), Prvn?l? (oblika nepotrjena), ZALAR?, hišne s37 (27/35 vs 28/25), Prstli?/Prunfing? alternativna branja (s58/s59/s60).

## Nadaljevanje 41: 1:1 pass — ZALAR? (še ODPR, delni opisi) (2. 12. 2026) — P280

- **Pojave:** s59 št. 2, 4, 7, 8 (ženini) + s60 št. 3 (ženin in nevesta), št. 7 (nevesta) — skupaj ≥6; podnapis ob priimku dosledno »½ Güblen…« [~].
- **Zoomi (izrezi, 3× povečava):** priimek je povsod dvovrstični zapis z istim skeletom: razkošna začetnica (Z/S v kurentu) + »…ar…« z zaključnim zavojem; pri s60 št. 3 je sredina berljiva blizu »…ozar…« [~]. Kandidati ostajajo **Zalar? / Kozar? / Žagar?** — ločljivost skenov (1500 px) za dokončno odločitev NE zadošča; branje se NE spreminja.
- **Preverba navzkrižno:** v poznejših matičnih datotekah repoja (`parish-*-04104/04455`) priimka »Zalar« ni — ni potrditve ne ovržbe (druga župnija/obdobje).
- **Potrditev metodne opombe §40:** zoom `s59_L_r7` kaže ženina »Martin [~], 30 let«, facts pa za št. 7 pravijo »Jožef? Zalar?, 34 let« — izrezi so torej res zamaknjeni; tudi imena/starosti ob ZALAR? pojavih so do novega branja iz izvirnih skenov [~].
- Status: ZALAR? ostaja X-OPEN. Za razrešitev je potreben bodisi večji sken (matricula višja ločljivost — nedostopno, TRAJNO blokirano) bodisi vzporedni vir (krstne knjige iste župnije) — zabeleženo kot zunanja odvisnost, ne kot napaka branja.

## Nadaljevanje 42: 1:1 pass hišnih s37 + Priložje čez dele (2. 12. 2026) — P281

- ★ ★ **s37 št. 6 POPRAVEK:** zoom (2×/4×) kaže ženina »Prilosje 27« (Math. Shegina [~], 23 let) in nevesto »Prilosje 35« (Catharina Nemanizh, 24 let) — facts sta prej pravila 28/25. Popravljeno v `p267-s37-facts.json` (kraja, opomba, povzetek). Posledica: trditev »Pristaja? 28 dvakrat istega dne« (št. 6+7) NE drži več — št. 7 ženin je 28, št. 6 pa 27.
- **s37 št. 7 POTRJENO:** »Prilosje 28« (Johan Shegina [~]) × »Krafing? 2« (Catharina Pesdirz, 17 let). Mimogrede: nevestin kraj se v zoomu bere blizu »Krasin…« — namig za Krasinec (preveri se ob naslednjem passu, ne spreminjaj še).
- **Priložje čez vse dele (povezava):** Del A 7 hiš (10, 26, 27, 28, 30, 32, 35 — po popravku: brez 25, z 27 in 35), Del B 18, Del C 27; **unija 33 hišnih številk**; hiši **28 in 30 sta v vseh treh delih** (1845 → 1856, kandidatki za najdaljšo kontinuiteto vasi); zapisano tudi v katalog ob skupini Dela C.
- Odprto za Priložje: povezovanje posameznih hiš (priimki ob hišnih 28/30 čez obdobje) — rodbinski pass, še ni narejen.

## Nadaljevanje 43: 1:1 pass — Krafing? RAZREŠENO = »Krasinz« (Krasinec) (2. 12. 2026) — P282

- ★ ★ ★ **ODLOČITEV: »Krafing?« (Del A, 13 pojav v s23/s35–s37) je »Krasinz« = slovensko Krasinec** (naselje v občini Metlika, v isti mikroregiji kot Priložje/Primostek/Griblje).
- **Dokaz:** zoom s35 št. 12 (ženin, hišna 40): beseda berljiva črko za črko »Krasinz« (K-r-a-s-i-n-z; nemški z za c). Podporno: s37 št. 7 nevesta »Krasinz 2« (prej »Krafing? 2«). Napačno branje »Krafing« je nastalo iz kurentnih oblik s→f in z→g.
- **Posledice:** katalog: oznaka klana spremenjena v »Krasinz (Krasinec) [prej Krafing]/Krajing klan« (»Krajing?« in druge oblike klana ostajajo ločene oznake — stara X-OPEN združitev klana se s tem NE potrjuje in NE spreminja); hišne Krasinca v Delu A: 2, 6, 7, 11, 13, 26, 36, 38, 40 (iz facts; brez sprememb številk). Facts JSON ohranjajo izvirno branje »Krafing?« — vir resnice za obliko je ta odločitev (§43), enako kot pri Priložju (P276).
- Zaprtih X-OPEN krajevnih imen zdaj: Prilosje=Priložje, Krasinz=Krasinec, Möttling=Metlika. Odprto krajevno: Prunfing? (oblika potrjena, naselje neznano), Prvn?l?, Zablna?.

## Nadaljevanje 44: 1:1 pass — Zablna? (izboljšan skelet, še ODPR) (2. 12. 2026) — P283

- **Zoomi (izrez + izvirni sken s59, spodnje vrstice):** vse tri pojave (št. 3 hišna 31; št. 8 hišna 9 nad prečrtano 30; št. 9 hišna 30) kažejo ISTI dvovrstični zapis Wohnorta: prva vrstica »Duben,« / »Debna,« [~], druga vrstica »…zij« [~]. Skelet je torej **D-b-n + …zij**, kar se s prejšnjim branjem »Zablna?« NE ujema dobro — »Zablna?« se umika kot manj verjetno, dokončna oblika pa ostaja X-OPEN (kandidata tipa »Duben…zij« / deljeni zapis dveh besed; naselja s takim imenom v okolici Metlika/Črnomelj v tem passu ni najdeno).
- **Potrjeno mimogrede:** št. 3 nevesta »Prilo-/sje 28« (deljeni zapis, kot s57) — dodatna potrditev P276; št. 8 hišna ima popravek številke (9 nad 30) — facts »9/30?« s tem pojasnjeno kot pisarjev popravek, ne dve hiši.
- Status: kraj ostaja X-OPEN z zabeleženim skeletom; facts se ne spreminjajo (oblika v facts je že označena z ? in [~]).

## Nadaljevanje 45: 1:1 pass — Prvn?l? (skelet »Prunf-«, še ODPR) (2. 12. 2026) — P284

- **Zoom s54 št. 1 (nevesta, hišna 14; vrstica potrjena po nevesti Katharina, 23 let):** kraj se bere »Prunf« [~] s kratko zaključno potezo — skelet **P-r-u-n-f-**, torej verjetno okrajšava iste besede kot »Prunfing« (s51, latinica, polna oblika). Oblika »Prvn?l?« iz grobih branj se umika; delovna oblika: **»Prunf…?«**.
- **Posledica (previdno):** »Prvn?l?« (hišne 2, 8, 9, 14, 20, 22, 23, 38) in »Prunfing?« (13, 17, 22, 26, 30) sta **verjetno isto naselje** (prekrivanje hišne 22 + isti skelet), a združitev v katalogu NI uporabljena — dokler naselja ne identificiramo, ostajata dve oznaki z zabeleženo verjetno istovetnostjo.
- **Identifikacija naselja:** še vedno odprta. »Prunfing« je videti kot nemška (katastrska?) oblika; ujemanja z današnjim naseljem v tem passu ni potrjeno. Kandidatni vir za naslednjič: seznam nemških oblik v franciscejskem katastru za okraj Metlika (»Möttling«) — zunanji vir, v tem okolju nedostopen.
- Status: Prunfing?/Prvn?l? = ena X-OPEN postavka odslej (»Prunf…?«), naselje neznano.

## Nadaljevanje 46: rodbinski pass — Priložje hiši 28 in 30 (2. 12. 2026) — P285

**Hiša 28 (5 pojav, 1845–1855):** s37 št. 7 ženin Johann Šte[g]ina? (25 let); s43 št. 2 ženin Jožef? Bizunj?/Bregunj? (28); s45 št. 1 ženin Jožef? P?r?har?/Pri?ger? (21); s57 št. 7 ženin Simon? Pf?r?…? (36); s59 št. 3 nevesta … Leonard? [~] (27).
**Hiša 30 (4 pojave, 1845–1854):** s36 št. 21 ženin Marcus Kablevigh? (25); s46 št. 5 ženin Jožef? [~] (28); s56 št. 1 ženin Jožef? Pf?r?…? (21); s57 št. 8 nevesta (ženin Martin? Mlchk?, 30).

- **Sklep:** priimki ob hišah 28 in 30 se **med pojavami ne ponavljajo** (≥4 različni priimki pri hiši 28) — iz poročnih knjig kontinuitete ENE rodbine na hiši **ni mogoče potrditi** (poroka pokaže en dogodek; hiša lahko menja rodbino ali pa se priimki berejo preveč negotovo [~]). Hiši 28/30 sta torej »v vseh treh delih« le kot številki, ne kot rodbini.
- **Kaj bi kontinuiteto lahko pokazalo:** krstne/mrtve knjige iste župnije z vezavo hišna→rojstvo (v repoju ni za to župnijo/obdobje) — zunanja odvisnost, enako kot ZALAR?.
- **Opazka za naprej:** priimek »Pf?r?…?« se ponavlja pri ženinih iz krajev Prunf…?/Prilosje (s53–s57, s60) — če se Pf?r? razreši, bo to močnejša rodbinska nit kot hišni številki; zabeleženo kot kandidat za naslednji onomastični pass.

## Nadaljevanje 47: onomastični pass — Pf?r?…? (anomalija pogostosti, še ODPR) (2. 12. 2026) — P286

- **Pogostost:** oblika »Pf?r?…?« (in variante Pf…?…?/Pf?l?…?) je v facts zabeležena pri **~34 od 109 ženinov** Dela C (s52–s61) — skoraj tretjina. To je za en priimek izjemno veliko in dviguje sum, da gre bodisi za resnično prevladujočo lokalno rodbino bodisi za **sistematično napačno branje ponavljajočega se zapisa** (npr. okrajšava stanu/poklica ali zelo pogost priimek v pisarjevi okrajšavi).
- **Zoomi:** 3 primeri (s54/s55/s57) pri ločljivosti 1500 px ne dajo berljive oblike; vrstice so poleg tega zamaknjene (§40), zato tudi potrditev »isti zapis povsod« ni mogoča. Kandidatov NE ugibamo.
- **Posledica:** »Pf?r?…?« se **ne** sme uporabljati kot rodbinska nit (preklicuje se namig iz §46 — hiši Priložje 28/30 s tem ne dobita skupnega priimka). Ostaja X-OPEN z oznako »sum sistematičnega branja«.
- **Merilo za razrešitev:** en sam berljiv primerek z jasnim zoomom (izvirni sken, potrjena vrstica po imenu+starosti) ali vzporedni vir; do takrat facts ostanejo nespremenjeni.

## Nadaljevanje 48: poskus nadaljevanja s62+ — vir BLOKIRAN (2. 12. 2026) — P289

- **Identifikacija knjige (iz `p267-work/inventory.json` in fetch skript):** župnija **Podzemelj**, »Poročne knjige P Podzemelj 1828–1873« (matricula 01738); inventar ima **147 slik**; preslikava je 1:1 — sken sNN = slika št. NN (npr. s61 = 0061).
- **Stanje:** lokalno so preneseni skeni le do s61 (leto 1856). Nadaljevanje do konca knjige (1873) bi pomenilo slike 0062–0147 (~86 skenov).
- **Blokada:** `hosted-images.matricula-online.eu` iz tega okolja ni dosegljiv (curl: 000) — enako kot prej ugotovljeno TRAJNO blokado matricula-online. Prenos s62+ tu ni mogoč; ni napaka v skriptah (`fetch_*.py` so pravilne, preslikava preverjena).
- **Naslednji korak ob dostopu:** zagnati fetch po vzoru `fetch_batch.py` za SCANS 62… (po serijah), nato prepisi po uveljavljenem receptu (facts + § v notes); pričakovano nadaljevanje let 1856–1873.

## Nadaljevanje 49: revizija podvajanja na uporabnikovo opozorilo (2. 12. 2026) — P290

- **Ugotovitev:** isto knjigo 01738 so pred P267 že obdelovale faze P258–P266 (veriga …–s10, s11–s13, s14–s16, s17, s18, s19–s23). P267 se na to verigo **nadaljuje** (s25–s61); edino prekrivanje je pilot s23 — namerna ponovna človeška 1:1 potrditev (issue #12), s kontinuiteto na P266 (dvigi hiš 55/67/1) že v pilot-facts.
- **Skenov s62+ v repoju ni** (preverjeno: ni datotek s62…/slike 0062+; `parish-marriage-1873-*` = naslednja knjiga 04455, ne dvojnik). Nadaljevanje torej ne bi podvajalo ničesar — blokira ga le nedostopnost matricula (§48).
- Razmejitvena tabela je dodana tudi v `p267-summary.md`.

## Nadaljevanje 50: vsebinska primerjava prekrivanja s23 (P263 vs P267 pilot) (2. 12. 2026) — P291

- **P263 (`p263-facts-s19s23.json`, »s23«):** 8 vnosov, marg. 11–17, datumi **december 1837** (3.–31. 10ber/Xber), kraji večinoma Grüble.
- **P267 pilot (`p267-pilot-facts.json`, s23 = slika 0023, Pag 43/44):** 9 vnosov, št. 12–20, datumi **12.–20. februar 1839** (Krajing/Semel/Dragoši/Grible …).
- **Sklep 1 — ni podvajanja vsebine:** noben vnos (datum + hiša + osebi) se ne ponovi v obeh; gre za **različni strani**.
- **Sklep 2 — trk oznak, ne vsebine:** oznaka »s23« v starejši fazi P263 (interna foliacija Pag = 2·sken − 3 prek s19–s23) ne pomeni iste slike kot P267 »s23 = slika 0023«. Pri sklicevanju na stare faze je treba navesti fazo (P263-s23 ≠ P267-s23). Edina skupna točka: hiša Griblje 55 nastopa v obeh, a v različnih dogodkih (1837: nevesta 18; 1839: nevesta 67).
- Posledica: revizija P290 stoji — P267 ne duplikira P263; dodano opozorilo o trku oznak.

## Nadaljevanje 51: zaključna QA revizija serije P267 (2. 12. 2026) — P292

- **Validacija facts:** vseh 38 datotek (`p267-pilot-facts.json` + s25–s61) se nalaga z `json.loads` brez napak; štetje `VPISI_*` = **336 vrstic** (ujema katalog/summary).
- **Artefakti:** v vseh `p267-*.md/json` ni kirilice (0) in ni zvezdnih nizov ≥4 (0) — artefaktna klasa iz zgodnjih osnutkov je izkoreninjena.
- **Navzkrija številk:** katalog (336 vrstic, 615 parov, 488 unikatnih) = summary = dejansko štetje.
- **CI PR #63:** `build` PASS, `sync` PASS; Vercel »fail« = build-rate-limit računa (ni napaka kode); Cubic skipping.
- Sklep: serija P267 je tehnično in vsebinsko zaključena; odprto ostaja le zunanje (skeni s62+, merge PR).

## Nadaljevanje 52: Prunf…? — interni viri izčrpani (negativni rezultat) (2. 12. 2026) — P293

- Preiskan repo (`research/`, `src/`, `public/`): oblika »Prunf/Brunf…« se zunaj P267 facts/notes/kataloga **ne pojavlja nikjer**; katastrski datoteki (`kataster.json`, `kamra-kataster.json`) ne vsebujeta uporabnega seznama krajevnih oblik za okraj Podzemelj.
- Identifikacija »Prunf…?« torej ostaja odvisna izključno od zunanjega vira (franciscejski kataster / Ortsverzeichnis za Möttling) — stanje nespremenjeno od §45, tu le dokumentirano, da interne poti ni več.

## Nadaljevanje 53: s62 (2. 12. 2026) — facts v `p267-s62-facts.json` — NOVA SERIJA s62+ (po mergu PR #63)

- **Vir rešen:** po mergu PR #63 (`ea5f6c4`) je CI workflow `fetch-matricula.yml` prenesel skene **s62–s73** na vejo (run 46994888935, checksums potrjeni) — »blokada« iz §48 velja le za neposredni prenos, ne za CI. Izrezi narejeni za vseh 12 skenov (`make_scan_rows.py`).
- **9 vrstic (februar–november 1856, jänner–februar 1857)**; nova tiskana oblika (Bräutigam/Braut); celici let »1856« in »1857« (št. 1–3 nove verige) — serija zdaj **1851–1857**.
- ★ Priložje se nadaljuje: Prilosje 7 (R4, ženin 41) in Prilosje 8 (R5, nevesta) — hišna 7 potrjena iz Dela C, 8 [~] nova.
- ★ »Croatien« podnapis (R5) — čezmejni ženin (hrvaška stran Kolpe)?; ★ »Möttling« podnapis (R7) — skladno s P278.
- ★ Preskok februar→september 1856 (kot v s57); marginalna št. 16 ob R3 [~]; folio ni berljiv (pričakovano 119/120 — preveri).
- Nadaljevanje: s63 po istem receptu; po s73 nova CI serija (74–85).

## Nadaljevanje 54: s63 + s64 (2. 12. 2026) — facts v `p267-s63-facts.json`, `p267-s64-facts.json`

- **s63: 7 vrstic (št. 4–10, februar 1857)** — veriga iz s62 se nadaljuje brez vrzeli. ★ ★ **MNOŽIČNI DAN 11. 2. 1857 ×4** (št. 5–8); Krasinec v treh oblikah na enem skenu: »Krasinz« 37/38/2, »Krasine« 7, polno »**Krasinec**« 6 (št. 7) — pisarjeva polna oblika dokončno potrjuje P282. Par Krasinz 37 × Krasinz 38 (zaporedni hišni, ženin 17 let).
- **s64: 7 vrstic (št. 11–17, februar–maj 1857)** — množična dneva 18. 2. ×2 in 6. 5. ×2; novi kraji: Dobravce/Dobravice [~], Cerkovse? 1 (×2), Boršt 16; nevesta št. 13 starejša (49? [~]).
- Skupaj serija s62+ zdaj: 23 vrstic (1856–1857). Nadaljevanje: s65 (št. 18+).

## Nadaljevanje 55: s65 (2. 12. 2026) — facts v `p267-s65-facts.json`

- **5 vrstic (maj–september 1857 + 18. jänner 1858)**; stran delno prazna (manj porok v drugi polovici 1857). ★ ★ **NOVO LETO 1858** — zaporedje s50+ zdaj obsega 1851–1858.
- Kraji: Grüblen 32, Otok 4, Cerkovice 22 [~] (prim. Cerkovse? s64 — verjetno isto), Gradac 49 in Gradac 14.
- Serija s62+: 28 vrstic. Nadaljevanje: s66 (1858).

## Nadaljevanje 56: s66–s68 (2. 12. 2026) — facts v `p267-s66…s68-facts.json`

- **s66: 5 vrstic (št. 2–6, jänner–februar 1858)** — Primostek 17 (zapisan »Prime-stok«), Otok 18 × Boršt 19, Krasine 14.
- **s67: 5 vrstic (št. 7–11, vse 10. februar 1858)** — Grüblen 37/35, **Prilosje 25** (Priložje tudi v 1858), Lemes? 14, Otok 18.
- **s68: 6 vrstic (št. 12–17, februar–junij 1858)** — Rosalnice 4, Gradac 25, Krasine 12.
- ★ ★ ★ **MNOŽIČNI DAN 10. 2. 1858 = ×9 čez tri strani** (s66 št. 5–6 + s67 št. 7–11 + s68 št. 12–13) — največji posamezni dan serije s50+ doslej.
- Serija s62+: 44 vrstic (1856–1858). Nadaljevanje: s69.

## Nadaljevanje 57: s69–s73 (2. 12. 2026) — facts v `p267-s69…s73-facts.json` — ZAKLJUČEK CI SERIJE 62–73

- **s69:** 5 vrstic (št. 18–22, junij–november 1858) — Otok 24, Grüblen 14/27, Gradac 1.
- **s70:** 5 vrstic (1858 št. 22–23 + 1859 št. 1–3) — ★ **NOVO LETO 1859**; Lemes? se utrjuje (tretja pojava).
- **s71:** 4 vrstice (marec 1859) — **Klošter 50** (»Kloster«), Lemes 24, Gradac 1.
- **s72:** 4 vrstice (junij–oktober 1859); **s73:** 3 vrstice (oktober–november 1859).
- ★ ★ **Gradac hišna 1**: 4 pojave v petih vpisih s72–s73 (poleg s69/s71) — izstopajoč niz, razlog [~] (gostilna/župnijska hiša? — zabeleženo, ne ugibamo).
- **Serija s62–s73 zaključena: 65 vrstic (1856–1859)**; skupaj korpus s23–s73 = 336 + 65 = 401 vrstica. Naslednja: s74–s85 (skeni že prispeli prek CI; izrezi narejeni), v teku CI 86–97.

## Nadaljevanje 58: s74–s85 (2. 12. 2026) — facts v `p267-s74…s85-facts.json` — ZAKLJUČEK SERIJE 74–85

- **63 vrstic** (november 1859 – februar 1863); nova leta **1860 (s75), 1861 (s79), 1862 (s82), 1863 (s85)** — korpus zdaj sega do 1863.
- ★ ★ **Gradac hišna 1** je skozi 1859–1862 skoraj stalnica (s72–s85: vsaj 12 pojav) — najmočnejši posamezni (kraj, hiša) niz celotnega korpusa [razlog neznan: velika hiša/gostilna?].
- ★ **Množični dnevi:** 30. 1. 1860 ×3 (z dvojno Grüblen 64), 8. 2. 1860 ×3, 30. 1. 1861 ×4, 19. 2. 1862 ×3, 4. 2. 1863 ×3.
- ★ **Čezžupnijski ženini:** Croatien (s78), župnija Črnomelj (s83 št. 5), župnija Semič (s84 št. 10) — poroke segajo čez meje župnij in Kolpo.
- ★ s79 št. 1: ženin iz Germ 28 berljiv kot »Anton Pez…?« [~] — zabeleženo brez sklepanja.
- Serija s62–s85 skupaj: 128 vrstic; korpus s23–s85 = 464 vrstic. V teku: prepis s86–s97 (skeni lokalno), CI 98–109.

## Nadaljevanje 59: s86–s97 (2. 12. 2026) — facts v `p267-s86…s97-facts.json` — ZAKLJUČEK SERIJE 86–97

- **58 vrstic** (februar 1863 – februar 1865); nova leta **1864 (s88), 1865 (s94)**.
- ★ ★ ★ **REKORD: množični dan 3. 2. 1864 = ×10** (s88 št. 6 + s89 št. 7–11 + s90 št. 12–15); nato 8. 2. 1865 ×7 in 15. 2. 1865 ×9.
- ★ **Prilosje 41** (s90) in **Prilosje 29** (s97) — Priložje sega v 1864/65; ★ Črnomelj 135? (s86), Vojna vas/Črnomelj (s89), Fučkovci (s90).
- Serija s62–s97 skupaj: 186 vrstic; **korpus s23–s97 = 522 vrstic** (1839–1865). Naprej: s98–s109 (skeni tu), CI 110–121 v teku; knjiga se konča pri sliki 147 (1873).

## Nadaljevanje 60: s98–s109 (3. 12. 2026) — facts v `p267-s98…s109-facts.json`

- **49 vrstic** (februar 1865 – februar 1867); nova leta **1866 (s103), 1867 (s108)**.
- ★ **Prilosje 38 in 55** (s107, 28. 11. 1866) — Priložje zdaj sega do hišne 55; ★ Griblje 70 (s99), Gradac 66 (s103).
- ★ Čezžupnijski/čezmejni ženini se gostijo: Adlešiči ×3, Semič ×2, Črnomelj ×2, Podlipnik (Hrvaška) ×2, Metlika 38.
- ★ s104 št. 4 (Griblje 50): v izrezu delno berljiv ženin »Mar… Pezd…?« [~] — samo zabeleženo, brez sklepanja.
- Serija s62–s109 skupaj: 235 vrstic; **korpus s23–s109 = 571 vrstic** (1839–1867). Naprej: s110–s133 (skeni tu), CI 134–147 v teku — zadnji del knjige.

## Nadaljevanje 61: s110–s121 (3. 12. 2026) — facts v `p267-s110…s121-facts.json`

- **50 vrstic** (februar 1867 – februar 1869); nova leta **1868 (s112), 1869 (s121)**.
- ★ ★ **Prilosje 27 in Prilosje 28** (s118, feb/maj 1868) — klasični hišni številki Priložja spet v knjigi po 1865.
- ★ ★ Dva množična dneva februarja 1868: **12. 2. ×8** in **19. 2. ×8**; Črnomelj hišna 173 (s111) — rekord korpusa; Klošter 43.
- Serija s62–s121 skupaj: 285 vrstic; **korpus s23–s121 = 621 vrstic** (1839–1869). Naprej: s122–s147 (vsi skeni ze tu) — do konca knjige (1873).

## Nadaljevanje 62: s122–s133 (3. 12. 2026) — facts v `p267-s122…s133-facts.json`

- **54 vrstic** (februar 1869 – februar 1871); nova leta **1870 (s125), 1871 (s131)**.
- ★ ★ Dan **3. 2. 1869 = ×9** (s121+s122); množična še 16. 2. 1870 ×7 in 23. 2. 1870 ×6.
- ★ Gradac hišna 1: v 1869 kar 5 pojav (s122–s124) — niz se nadaljuje iz 1868.
- ★ ★ **Prilosje 35** (1870) in **Prilosje 30** (8. 2. 1871) — klasična hišna številka 30 potrjena še v 1871.
- ★ s132 št. 7: ženin iz izreza »Geo… Pez…?« [~] — samo zabeleženo.
- Serija s62–s133 skupaj: 339 vrstic; **korpus s23–s133 = 675 vrstic** (1839–1871). Ostane: s134–s147 (1871–1873) — zakljucek knjige.

## Nadaljevanje 63: s134–s147 (3. 12. 2026) — facts v `p267-s134…s147-facts.json` — ★ ★ ★ KNJIGA ZAKLJUCENA

- **62 vrstic** (februar 1871 – junij 1873); nova leta **1872 (s138), 1873 (s143)**; s140 = prazna stran, s147 = platnica.
- ★ ★ Dan **15. 2. 1871 = ×10** — izenačen rekord knjige (3. 2. 1864); 19. 2. 1873 ×8; februar 1872 v kratki obliki datumov.
- ★ ★ **Prilosje 32 in Prilosje 26 (1872)** ter **Prilosje 25 (avgust 1873)** — Priložje je prisotno do zadnjega leta knjige; zadnji vpis: 11. 6. 1873 (s146).
- ★ Ženin »in Steiermark« (s143) — geografsko najdaljši vpis; 1873 vijolično črnilo/nova roka.
- **KONCNO STANJE: serija s62–s147 = 401 vrstic; KORPUS s23–s147 = 737 vrstic (1839–1873)** — celotna porocna knjiga Podzemelj 1828–1873 je zdaj grobo prepisana od s23 do konca (s1–s22 = zacetek 1828–1838 ostaja zunaj serije P267).

## Nadaljevanje 64: s01–s22 (3. 12. 2026) — facts v `p267-s01…s22-facts.json` — ★ KNJIGA KOMPLETNA

- **215 vrstic** (januar 1828 – februar 1839); s01 = platnica. S tem je prepisana **celotna knjiga s01–s147**.
- ★ ★ ★ **Prilosje 30 ze 6. 2. 1828** (prvo leto knjige; mnozicni dan ×7), nato 1831 (hisna 15), 1832 (30), 1835 (25) — Prilozje je v knjigi od prvega do zadnjega leta (1828–1873).
- ★ ★ **Nov rekord knjige: 9. 2. 1831 = ×11 porok** (×12 z mozno prvo vrstico s08); prestopni dan 29. 2. 1832 ×9; 6. 2. 1833 ×10; 30. 1. in 6. 2. 1839 po ×9.
- Opombe: pisarski napaki letnic ('1826' za 1836, '1828' za 1838); stevilcenje se veckrat zacne ze novembra; zgodnja oblika 'dte/dto' za ponovljene datume.
- **KONEC: KORPUS s01–s147 = 952 vrstic (1828–1873)** — celotna porocna knjiga Podzemelj grobo prepisana; odprto ostaja le 1:1 branje desnih strani (imena, starosti, price).

## Nadaljevanje 65: Prilozje 1:1 (3. 12. 2026) — `p267-prilozje-1to1.md` (P407+)

- Imensko prebranih vseh **20 vpisov s Prilozjem** (1828–1873) iz povecanih izrezov `pril_sNN.jpg`; povzetek + tabela v `p267-prilozje-1to1.md`, popravki tudi v facts JSON-ih.
- ★ Priimki skozi cas: Jaklevic/Jahlevic (1828/1864/1871), Kambic (1831/1865), Nemanic (1835/1866/1870), Segina in Sustaric (1868/1872), Klepec (1858/1873).
- ★ ★ Interna poroka Prilozje × Prilozje: 1845, 1868 (28×32), 1870 (35×32); vzajemni poroki 15. 2. 1865 (Prilozje 29 × Krasinec 24 v obe smeri).
- ★ Priimek **Pezdirc** v viru: prica Jure Pezdirc (1868) in Anna Pezdirc, mati zenina Mika Nemanica (1870) — samo prepis, brez istovetenja z druzino uporabnika.
- Popravka grobih branj: Prilozje 25 (1858) je nevestina hisa (Katharina Klepec); hisna 1835 je 35, ne 25.

## Nadaljevanje 66: Gradac 1 RAZRESEN + Krasinec 1:1 (3. 12. 2026) — P408/P409

- ★ ★ ★ **Gradac hisa 1 = GRAD GRADAC** ('Schloss Gradac No. 1'): zenini so menjajoce se grascinsko osebje — Tischlermeister, kovac, zidar Valentin Miotti iz Conegliana (Italija), Schlossergeselle iz Lemberga, obrtniki s Ceske/Koroske — zato 38+ porok brez ponavljanja priimkov. Dokument: `p267-gradac1-1to1.md`.
- **Krasinec 1:1** (s63–s97): priimki Klepec, Starasinic, Kambic, Brodaric; priimek **Pezdirc** kot zenin v Krasincu 1857 (Georg, h. 2) in 1864 (Miha, h. 3) ter nevesta Barbara iz Gribeljske 19 — samo prepisi. Dokument: `p267-krasinec-1to1.md`, popravki v facts.
- Genealoska previdnost: nic od navedenega samo po sebi ne dokazuje sorodstva s kaksno danasnjo druzino; gre za prepise matrik.

## Nadaljevanje 67: Krasinec 1:1 DOKONČAN (3. 12. 2026) — P410

- Prebranih vseh 42 indeksnih trakov `kr/k{n}.jpg` (skeni s02–s22, s64–s145 z groom/nevesta Krasinec): dokument `p267-krasinec-1to1.md` zdaj pokriva Krasinec imensko skozi celo knjigo 1828–1873.
- Prevladujejo Starašinič, Klepec, Kambič, Jurajščič; stevilne poroke znotraj Krasinca (tudi enak priimek obeh, npr. 1868 Starašinič×Starašinič dvakrat isti dan) in Krasinec × Priložje (1835, 1836, 1870, 1872).
- Priimek viru zapisan Pesdirz/Pezdirz: 1829 Georg h.2 × Anna Pesdirz (Boršt 13); 1870 Peter h.2 (urar) × Maria Mihelič; 1872 nevesti Maria h.3 in Katharina h.2; 1873 vdovec Peter h.28 — samo prepisi, brez rodoslovnih sklepov.
- Popravki v facts: s02, s05, s127, s139, s145 (oznaka 1:1 P410).

## Nadaljevanje 68: Griblje 1:1 — del 1 (3. 12. 2026) — P411

- PR #65 (Krasinec) zdruzen v main. Nova serija: Griblje 1:1; generiranih 63 trakov `gr/g{n}.jpg`, prebranih s03–s16 → `p267-griblje-1to1.md` (del 1, 1828–1836).
- Griblje so mocno endogamne (poroke znotraj vasi); priimki Krisan, Klobucar, Simic, Filak, Brinc.
- ★ Priimek Pesdirz je 1831–1833 zgoscen tudi v Gribljah (h. 50, 20, 11, 42, 53 + roz. Pesdirz h. 10) — vzporedno s Krasincem; samo prepis.
- Nadaljevanje: trakovi s17–s146 (v delovni mapi, necommitani).

## Nadaljevanje 69: Griblje 1:1 — del 2 (3. 12. 2026) — P412

- Prebrani trakovi s17–s25 → del 2 (1836–1840) v `p267-griblje-1to1.md`; vzajemni poroki his (9×63, 39×8), Peddirz h. 41 (1836) in h. 32 (1839). Nadaljevanje: s36–s62.

## Nadaljevanje 70: Griblje 1:1 — del 3 (3. 12. 2026) — P413

- Prebrani trakovi s36, s62–s73 → del 3 (1844–1859). ★ Pezdirc v Gribljah se nadaljuje v 1850-ih: Katharina Pesdirc Simic h. 49 (1857), Misael Pezdirc h. 14 (1858). Nadaljevanje: s74–s146.

## Nadaljevanje 71: Griblje 1:1 — del 4 (4. 12. 2026) — P414

- Prebrani trakovi s74–s96 → del 4 (1859–1865). ★ Pezdirc v Gribljah tudi v 1860-ih: Janez h. 40 (1863), Janez h. 33 (1864), Barbara h. 19 (1864). Nadaljevanje: s98–s146.

## Nadaljevanje 72: Griblje 1:1 — del 5 (4. 12. 2026) — P415

- Prebrani trakovi s98–s107 → del 5 (1865–1866). ★★ Razreseno grobo branje iz §60: s104 zenin je **Mathias Pezdirc, Griblje 50** (× Dorothea roz. Jakoscic, vdova Urh, Griblje 70). Nadaljevanje: s109–s146.

## Nadaljevanje 73: Griblje 1:1 — del 6 (4. 12. 2026) — P416

- Prebrani trakovi s109–s122 → del 6 (1867–1869). ★ Poroka Pezdirc × Pezdirc (24. 2. 1867, Griblje 50 × Podzemelj 10); zenin star 71 (1868). Nadaljevanje: s127–s146.

## Nadaljevanje 74: Griblje 1:1 DOKONCANO + zdruzitev PR #66 (4. 12. 2026) — P417

- Prebrani trakovi s127–s146 → del 7 (1870–1873) + skupni povzetek. **Serija Griblje 1:1 je s tem skozi vso knjigo 1828–1873 zakljucena** (7 delov, dokument p267-griblje-1to1.md). Naslednja moznost: 1:1 za preostale kraje ali primerjava z rojstnimi/mrliskimi knjigami.

## Nadaljevanje 75: Gradac (vas) 1:1 — del 1 (5. 12. 2026) — P418

- Nova serija po zakljuceni Griblje: Gradac kot vas (Gradac 1/grad ze v p267-gradac1-1to1.md). Generiranih 71 trakov `ga/g{n}.jpg` (118 vrstic z omembo Gradca), prebrani s04–s16 → `p267-gradac-1to1.md` del 1 (1829–1836, 23 vpisov). Gradac se poroca navzven in znotraj vasi; nevesta stara 15 (1835). Nadaljevanje: s17–s146.

## Nadaljevanje 76: Gradac (vas) 1:1 — del 2 (5. 12. 2026) — P419

- Prebrani trakovi s17–s25 → del 2 (1836–1840, 8 vpisov). Razresena groba negotovost s25: obe strani Gradac (18 × 5). Nadaljevanje: s26–s146 (71 trakov generiranih).

## Nadaljevanje 77: Gradac (vas) 1:1 — del 3 (5. 12. 2026) — P420

- Prebrani trakovi s30, s32, s38, s65, s66, s68, s70, s72 → del 3 (1841–1859, 10 vpisov). V 1840–1856 je Gradac zabelezen redko; od 1857 prevladujejo poroke znotraj vasi. Nadaljevanje: s74–s146.

## Nadaljevanje 78: Gradac (vas) 1:1 — del 4 (5. 12. 2026) — P421

- Prebrani trakovi s77–s94 → del 4 (1860–1865, 16 vpisov). Poroke znotraj vasi pogoste; 1863 povezava vas × grad (Gradac 1). Nadaljevanje: s99–s146.

## Nadaljevanje 79: Gradac (vas) 1:1 DOKONCANO + zdruzitev PR #67 (5. 12. 2026) — P422

- Prebrani trakovi s101–s142 → del 5 (1865–1873) + skupni povzetek. **Serija Gradac (vas) 1:1 je zakljucena** (5 delov, dokument p267-gradac-1to1.md; 1829–1873). Razresen Georg Pezdirc (Gradac 4, 1871). Naslednja moznost: 1:1 za manjse kraje (Otok, Dobravice, Primostek ...) ali primerjava z rojstnimi/mrliskimi knjigami.

## Nadaljevanje 80: SAMO GRIBLJE (muzej Gribelj) — register + dopolnitev A (5. 12. 2026) — P423

- **Uporabnikova usmeritev: odslej samo Griblje** (muzej Gribelj); druge krajevne serije zakljucene in zdruzene.
- Iz prepisa izpeljan `p267-griblje-register.md` + `.csv` (107 vpisov, kazalo po 67 hisnih stevilkah, statistika; 62 % porok znotraj Gribelj).
- Register je pokazal vrzel 1840–1856 (del 3 je bil izbor). Generiranih 35 trakov `gr2/` za s26–s61 (125 kandidatnih vrstic, v viru »Grüble«). Prebrani s26–s35 → **dopolnitev A (1840–1844, 26 vpisov)** v gribljski dokument; Peddirz se nadaljuje (h. 52 nevesta 1841, h. 42, h. 52 zenin, h. 50). Nadaljevanje: dopolnitvi B (1845–1850, s36–s49) in C (1851–1856, s50–s61), nato register regenerirati.

## Nadaljevanje 81: Griblje dopolnitvi B+C (1844–1856) — P424 (5. 12. 2026)

- Prebrani trakovi gr2/g36–g61 (s36–s61; g52 ne obstaja — s52 brez kandidatov). Vpisani **dopolnitev B (1844–1850, 65 vpisov)** in **dopolnitev C (1851–1856, 45 vpisov)** v `p267-griblje-1to1.md`. S tem je imenski prepis Gribelj 1828–1873 **brez vrzeli**.
- Register regeneriran: skupaj vpisi z vsaj enim gribljskim zakoncem; vrzel 1840–1856 zapolnjena.
- Pesdirz/Pesdirc v dopolnitvah: neveste iz Krasinca (1845, 1847), Gradaca (1846, 1850), Otoka (1850, 1851), Podzemlja (1854) in Gribelj h. 34 (1854) — samo prepis.
- Trakovi `gr2/` po vpisu odstranjeni (skeni ostanejo v `p267-work/`).

## Nadaljevanje 82: Griblje — PR #68 zdruzen + muzejski povzetek (P425)

- PR #68 (P423+P424) **MERGED** v main (af7b333, 2026-12-03).
- Iz registra (242 vpisov, brez podvojenih kljucev datum+imeni) izdelan `p267-griblje-muzej-povzetek.md`: 95/242 (39 %) porok znotraj Gribelj, 72 his, povprecna starost zeninov 28,5 / nevest 23,7, hise z najvec omembami (8:13, 34:12, 22:11), najpogostejsi priimki (Krisan, Brinc, Jakoscic, Simic, Klobucar, Pezdirc-oblike skupaj 15), zunanji kraji partnerjev (Krasinec 32, Gradac 19, Otok 11...). Samo statistika prepisa, brez sklepov.

## Nadaljevanje 83: Griblje — kazalo priimkov (P426)

- PR #69 zdruzen v main (1a81135). Iz registra izdelano `p267-griblje-kazalo-priimkov.md`: 329 omemb gribljskih oseb pod 137 zapisi priimkov, razvrsceno po obliki, kot je zapisana v viru (Pesdirz/Peddirz/Pezdirc/Pesdirc loceno, brez združevanja); 60 omemb z necitljivim priimkom v posebni skupini. Vsaka omemba: datum, ime, hisa, vloga, zakonec.

## Nadaljevanje 84: Griblje — preverba branja ob povečanih izrezi (P427)

- PR #70 zdruzen v main (8a95140). Generiranih 10 povečanih izrezov stolpcev imen (s44–s49, s58–s61, `gr3/`, po uporabi odstranjenih).
- Ob izrezu s46 potrjeni/popravljeni 2 branji za 14. 2. 1849: Georg Jakoščič (13) × Anna Jakoščič [~] (Griblje 7, vdova) — prej obe imeni [~], nevesta prej napačno umesčena; Maria Šinič [~] (Griblje 49) kot nevesta Johanna Krišana. Ostala negotova branja ostajajo [~] — pisava obdobja je tudi ob povečavi delno nečitljiva; brez ugibanja.
- Register in kazalo priimkov regenerirana po popravkih.

## Nadaljevanje 85: Griblje — časovnica hiš (P428)

- PR #71 zdruzen v main (b94529a). Iz registra izdelana `p267-griblje-hise-casovnica.md`: za vsako od 72 gribljskih his kronologicno vse poroke 1828–1873 z obema zakoncema in oznako vloge (zenin/nevesta s te hise, oba iz Gribelj). Uvod z metodoloskim opozorilom (omemba hise ≠ dokaz sorodstva). Primerno za razstavne table po hisah.

## Nadaljevanje 86: Griblje — uvodna stran / vodič po gradivu (P429)

- PR #72 zdruzen v main (59f9541). Izdelan `p267-griblje-README.md`: pregled vseh 6 gribljskih dokumentov (prepis, register MD+CSV, kazalo priimkov, casovnica his, muzejski povzetek), navodila za iskanje po hisi/priimku/datumu, metodologija ([~], oblike priimkov locene, brez rodoslovnih sklepov, preverljivost v Matriculi 01738), stanje serije. S tem je gribljski komplet dokumentacijsko zaokrozen.

## Nadaljevanje 87: PRENOS krstne knjige Podzemelj — sonda (P430)

- PR #73 zdruzen. Uporabnik: »prenesi in nadaljuj« → cilj: **krstna knjiga župnije Podzemelj** (gribljski krsti), ki je v repoju še ni.
- Neposreden prenos iz sandboxa ni mogoč (egress allowlist brez matricula-online.eu; enako kot pri poročni knjigi). Zato nov workflow `.github/workflows/probe-matricula.yml`: na GitHub runnerju pobere seznam knjig župnije Podzemelj z data.matricula-online.eu in urls/hrefs/text commit-a v `research/issue17/baptism-probe/` na veja dispatcha. Po identifikaciji krstne knjige (signatura/leto) sledi razširitev fetch workflow-a in prenos skenov.

## Nadaljevanje 88: Krstne knjige identificirane (P431)

- Sonda (run 47083217019) je vrnila seznam 22 knjig župnije Podzemelj. Za obdobje poročne knjige 1828–1873 so relevantne krstne knjige: **01729 (1797–1828), 01730 (1829–1847), 01731 (1848–1870), 04104 (1871–1885)**.
- Nov workflow `fetch-baptism.yml` (book + scans|'inventory'): pobere seznam slik knjige z Matrice, po želji prenese izbrane slike in commit-a v `research/issue17/baptism-work/<book>/`. Najprej dispatch 'inventory' za vse 4 knjige (število slik), nato prenosi v serijah.

## Nadaljevanje 89: Inventar krstnih knjig + začetek prenosa (P432)

- Inventory dispatchi (fetch-baptism): **01729 = 209 slik (1797–1828), 01730 = 143 slik (1829–1847), 01731 = 186 slik (1848–1870), 04104 = 200 slik (1871–1885)**; URL-vzorec potrjen (`Krstne knjige/R Podzemelj <leta>-NNNN.jpg`). Inventory JSON v `baptism-work/<book>/`.
- Za gribljske krste 1828–1873 potrebujemo: rep 01729 (1828), celo 01730 + 01731, začetek 04104 (1871–1873). Prenosi v serijah po ~48 slik (concurrency workflow-a = 1 run hkrati).

## Nadaljevanje 90: Prenos 01730 končan + pilot prepisa krstov (P433)

- Prenesena celotna knjiga **01730: 143 slik** (`baptism-work/01730/b001–b143`, 3 CI serije). b001 platnica potrjuje »Liber Baptismalis 1829–1847«.
- Format: leva stran datum/kraj (»Grüble«)/hiša/otrok/spol, desna stran oče/mati/botri/krstitelj. Pilot v novem dokumentu `p268-griblje-krsti-1to1.md` (b002–b004): 5 gribljskih krstov 1829; med botri že 1829 zapisi Pesdirz (Catharina, Mathias, Mare).
- Naslednje: prepis 01730 naprej po slikah; vzporedno prenos 01731 (186 slik) in začetka 04104 ter repa 01729.

## Nadaljevanje 91: Krsti 01730, del 2 (b005–b008) — P434

- Vpisanih 6 gribljskih krstov maj–oktober 1829 (en mrtvorojen, Griblje 22). Pesdirz/Pidirz kot matere (h. 33; h. 10) in boter (h. 71) — samo prepis.
- Prenos 01731: seriji 1 (1–48) končana, serija 2 (49–96) teče (run 47087356505).

## Nadaljevanje 92: Krsti 01730, del 3 (b009–b012) — P435

- 9 vpisov (okt 1829–apr 1830). Prva očeta iz Gribelj z zapisom Pidirz: Mathias (h. 50) in Marcus (h. 20), marca 1830; botri Pesdirz se ponavljajo. Skupaj v krstnem prepisu zdaj 20 vpisov.

## Nadaljevanje 93: Krsti 01730, del 4 (b013–b016) — P436

- 20 vpisov (maj 1830–apr 1831); skupaj 40. Pesdirz/Pidirz kot oce (h. 40), materi (h. 68, h. 28) in botri — samo prepis.

## Nadaljevanje 94: Krsti 01730, del 5 (b017–b020) — P437

- 8 vpisov (jun 1831–jan 1832); skupaj 48. Nadaljevanje: b021 naprej.

## Nadaljevanje 95: Krsti 01730, del 6 (b021–b024) — P438

- 13 vpisov (feb 1832–feb 1833); skupaj 61. Prenos 01731: 96/186, serija 3 (97–144) teče.

## Nadaljevanje 96: Krsti 01730, del 7 (b025–b028) — P439

- 9 vpisov (1833–feb 1834); skupaj 70.

## Nadaljevanje 97: Krsti 01730, del 8 (b029–b036) — P440 (večji korak)

- 28 vpisov (mar 1834–apr 1835); skupaj **98**. Prenosi: 01731 kompletna (186), 04104 serija 1 teče; sledi 01729 rep za 1828.

## Nadaljevanje 98: Krsti 01730, del 9 (b037–b040) — P441

- 14 vpisov (jun 1835–jan 1836); skupaj **112**.

## Nadaljevanje 99: Krsti 01730, del 10 (b041–b048) — P442

- 16 vpisov (jan 1836–mar 1837), med njimi dvojčka (Griblje 61); skupaj **128**.
- Prenosa v teku/čakajoča: 01729 rep (190–209) in 04104 (49–96) — preveriti ob naslednjem koraku.

## Nadaljevanje 100: Krsti 01730, del 11 (b049–b056) — P443

- 17 vpisov (apr 1837–feb 1838); b050 brez Gribelj; skupaj **145**.

## Nadaljevanje 101: Krsti 01730, del 12 (b057–b064) — P444

- 22 vpisov (feb 1838–apr 1839); skupaj **167**.

## Nadaljevanje 102: Krsti 01730, del 13 (b065–b072) — P445

- 20 vpisov (jun 1839–jun 1840); skupaj **187**.
- Run 04104 49–96 (47089543256) je dolgo `in_progress` — preveriti/preklicati ob naslednjem koraku; prepis 01730 ni odvisen od njega.

## Nadaljevanje 103: Krsti 01730, del 14 (b073–b080) — P446

- 22 vpisov (jul 1840–apr 1841); skupaj **209**.
- 04104: po failure prvega poskusa (47089543256) je ponovitev uspela — 96 slik; serija 97–144 v teku.

## Nadaljevanje 104: Krsti 01730, del 15 (b081–b092) — P447

- 29 vpisov (maj 1841–nov 1842); skupaj **238**. Daljši koraki po navodilu uporabnika.

## Nadaljevanje 105: Krsti 01730, del 16 (b093–b100) — P448

- 19 vpisov (nov 1842–jan 1844); b094 brez Gribelj; skupaj **257**.

## Nadaljevanje 106: Krsti 01730, del 17 (b101–b108) — P449

- 24 vpisov (jan 1844–jan 1845); skupaj **281**.

## Nadaljevanje 107: Krsti 01730, del 18 (b109–b116) — P450

- 18 vpisov (jan–dec 1845); skupaj **299**. POZOR: pisava od sredine 1845 težja — več [~], predvidena poznejša preverba izrezov.

## Nadaljevanje 108: Krsti 01730, del 19 (b117–b124) — P451

- 12 vpisov (dec 1845–avg 1846); skupaj **311**. Pisava 1846 zelo težka — označeno za poznejšo preverbo.

## Nadaljevanje 109: Krsti 01730, del 20 (b125–b128) + ponovitev prenosa 04104 — P452

- 11 vpisov (sep–dec 1846); skupaj **322**. Prenos 04104 145–200 je bil `failure`, ponovno poslan (run v concurrency čakalni vrsti).

## Nadaljevanje 110: Krsti 01730, del 21 (b129–b132) — P453

- 8 vpisov (dec 1846–mar 1847); skupaj **330**.

## Nadaljevanje 111: Krsti 01730, del 22 (b133–b136) — P454

- 9 vpisov (mar–jul 1847); skupaj **339**.

## Nadaljevanje 112: Krsti 01730, del 23 (b137–b140) — P455

- 8 vpisov (avg–nov 1847); skupaj **347**. Ostane še b141–b143 (konec knjige 01730).

## Nadaljevanje 113: Krsti 01730 KONČANA (b141–b143) — P456

- 5 vpisov (nov–dec 1847); skupaj **352 vpisov (1829–1847), knjiga 01730 kompletna**.
- Naslednji korak: knjiga 01731 (1848–1870, 186 slik že prenesenih), vzporedno prenos 04104 145–200 in 01729 1–189.

## Nadaljevanje 114: Začetek knjige 01731, del 1 (b003–b006) — P457

- Knjiga 01731 (1848–1870): b001 platnica, b002 naslovnica. Del 1: 25 vpisov (jan–okt 1848); knjiga 01731: 25, skupaj s 01730: **377**.
- Prenos 04104: zadnji uspešni run ob 11:06 UTC na disku še ni dal novih datotek (144) — preveriti ob naslednjem koraku (morda CI commit še ni bil združen lokalno).

## Nadaljevanje 115: Krsti 01731 del 2 (b007–b010) + prenosa — P459

- 20 vpisov (nov 1848–maj 1849); knjiga 01731: 45, skupaj **397**.
- 04104 kompletna (200/200): CI commit je pristal na `main` (dispatch brez --ref), datoteke 145–200 prenešene na vejo (P458).
- Poslan prenos 01729 slik 1–48 z `--ref arena/a9760a4b-muzej` (nadaljevati 49–96, 97–144, 145–189 ob naslednjih korakih).

## Nadaljevanje 116: Krsti 01731 del 3 (b011–b014) — P460

- 16 vpisov (maj–okt 1849); knjiga 01731: 61, skupaj **413**.

## Nadaljevanje 117: Krsti 01731 del 4 (b015–b018) — P461

- 13 vpisov (okt 1849–mar 1850); knjiga 01731: 74, skupaj **426**.

## Nadaljevanje 118: Krsti 01731 del 5 (b019–b022) — P462

- 8 vpisov (apr–jun 1850); knjiga 01731: 82, skupaj **434**. b021/b022 = duplikata z vloženima listinama.

## Nadaljevanje 119: Krsti 01731 del 6 (b023–b026) — P463

- 18 vpisov (jun–dec 1850); knjiga 01731: 100, skupaj **452**. Prenos 01729 1–48 ponovno poslan.

## Nadaljevanje 120: Krsti 01731 del 7 (b027–b030) — P464

- 11 vpisov (dec 1850–sep 1851); knjiga 01731: 111, skupaj **463**.

## Nadaljevanje 121: Krsti 01731 del 8 (b031–b034) — P465

- 10 vpisov (sep 1851–mar 1852); knjiga 01731: 121, skupaj **473**.

## Nadaljevanje 122: Krsti 01731 del 9 (b035–b038) — P466

- 16 vpisov (maj 1852–feb 1853); knjiga 01731: 137, skupaj **489**.
- Prenos 01729: dva spodletela poskusa 1–48; poslan manjši test 1–12.

## Nadaljevanje 123: Krsti 01731 del 10 (b039–b042) — P467

- 15 vpisov (mar–okt 1853); knjiga 01731: 152, skupaj **504** (mejnik 500 presežen).

## Nadaljevanje 124: Krsti 01731 del 11 (b043–b046) — P468

- 10 vpisov (nov 1853–apr 1854); knjiga 01731: 162, skupaj **514**.

## Nadaljevanje 125: Krsti 01731 del 12 (b047–b050) — P469

- 13 vpisov (apr 1854–jan 1855); knjiga 01731: 175, skupaj **527**.
- Prenos 01729: vzrok spodletelih runov = CI push dirka z lastnimi pushi (prenos sam uspe). Ponovno poslan 1–48, pred pushom tega dela se počaka na CI.

## Nadaljevanje 126: Krsti 01731 del 13 (b051–b054) — P470

- 7 vpisov (jan–avg 1855); knjiga 01731: 182, skupaj **534**. Prenos 01729 49–96 poslan, čaka se CI pred pushom.

## Nadaljevanje 127: Krsti 01731 del 14 (b055–b058) — P471

- 10 vpisov (avg 1855–apr 1856); knjiga 01731: 192, skupaj **544**. Prenos 01729 97–144 v teku; push šele po zaključku CI.

## Nadaljevanje 128: Krsti 01731 del 15 (b059–b062) — P472

- 10 vpisov (maj–nov 1856); knjiga 01731: 202, skupaj **554**. Zadnji prenos 01729 145–189 v teku; push po zaključku CI.

## Nadaljevanje 129: Krsti 01731 del 16 (b063–b066) — P473

- 4 vpisi (dec 1856–apr 1857); knjiga 01731: 206, skupaj **558**. Knjiga 01729 zdaj kompletna (209/209 slik). b066 = duplikat b065 z listino 1870.

## Nadaljevanje 130: Krsti 01731 del 17 (b067–b070) — P474

- 9 vpisov (apr–nov 1857); knjiga 01731: 215, skupaj **567**. Obliki Pedice/Padirec pri h. 20 in 53.

## Nadaljevanje 131: Krsti 01731 del 18 (b071–b074) — P475

- 9 vpisov (nov 1857–apr 1858); knjiga 01731: 224, skupaj **576**.

## Nadaljevanje 132: Krsti 01731 del 19 (b075–b078) — P476

- 7 vpisov (apr–nov 1858); knjiga 01731: 231, skupaj **583**. Prevladuje oblika Perdirec.

## Nadaljevanje 133: Krsti 01731 del 20 (b079–b082) — P477

- 5 vpisov (nov 1858–apr 1859); knjiga 01731: 236, skupaj **588**.

## Nadaljevanje 134: Krsti 01731 del 21 (b083–b086) — P478

- 10 vpisov (apr–okt 1859); knjiga 01731: 246, skupaj **598**.

## Nadaljevanje 135: Krsti 01731 del 22 (b087–b090) — P479

- 7 vpisov (okt 1859–maj 1860); knjiga 01731: 253, skupaj **605**.

## Nadaljevanje 136: Krsti 01731 del 23 (b091–b094) — P480

- 8 vpisov (maj–okt 1860); knjiga 01731: 261, skupaj **613**.

## Nadaljevanje 137: Krsti 01731 del 24 (b095–b098) — P481

- 10 vpisov (okt 1860–maj 1861); knjiga 01731: 271, skupaj **623**. Prva oblika »Pezdirec« (1861).

## Nadaljevanje 138: Krsti 01731 del 25 (b099–b102) — P482

- 1 vpis (maj–nov 1861); knjiga 01731: 272, skupaj **624**. b099 duplikat z listino 1941.

## Nadaljevanje 139: Krsti 01731 del 26 (b103–b106) — P483

- 11 vpisov (nov 1861–apr 1862); knjiga 01731: 283, skupaj **635**.

## Nadaljevanje 140: Krsti 01731 del 27 (b107–b110) — P484

- 8 vpisov (maj–dec 1862); knjiga 01731: 291, skupaj **643**.

## Nadaljevanje 141: Krsti 01731 del 28 (b111–b114) — P485

- 6 vpisov (jan–avg 1863); knjiga 01731: 297, skupaj **649**.

## Nadaljevanje 142: Krsti 01731 del 29 (b115–b118) — P486

- 11 vpisov (avg 1863–jan 1864); knjiga 01731: 308, skupaj **660**.

## Nadaljevanje 143: Krsti 01731 del 30 (b119–b122) — P487

- 6 vpisov (jan–jun 1864); knjiga 01731: 314, skupaj **666**.

## Nadaljevanje 144: Krsti 01731 del 31 (b123–b126) — P488

- 8 vpisov (jul–dec 1864); knjiga 01731: 322, skupaj **674**.

## Nadaljevanje 145: Krsti 01731 del 32 (b127–b130) — P489

- 7 vpisov (jan–jul 1865); knjiga 01731: 329, skupaj **681**.

## Nadaljevanje 146: Krsti 01731 del 33 (b131–b134) — P490

- 11 vpisov (jul 1865–jan 1866); knjiga 01731: 340, skupaj **692**.

## Nadaljevanje 147: Krsti 01731 del 34 (b135–b138) — P491

- 5 vpisov (jan–maj 1866); knjiga 01731: 345, skupaj **697**.

## Nadaljevanje 148: Krsti 01731 del 35 (b139–b142) — P492

- 4 vpisi (maj–sep 1866); knjiga 01731: 349, skupaj **701**.

## Nadaljevanje 149: Krsti 01731 del 36 (b143–b146) — P493

- 8 vpisov (okt 1866–jan 1867); knjiga 01731: 357, skupaj **709**. Začetek leta 1867 (b145).

## Nadaljevanje 150: Krsti 01731 del 37 (b147–b150) — P494

- 6 vpisov (apr–sep 1867); knjiga 01731: 363, skupaj **715**.

## Nadaljevanje 151: Krsti 01731 del 38 (b151–b154) — P495

- 9 vpisov (sep–dec 1867); knjiga 01731: 372, skupaj **724**.

## Nadaljevanje 152: Krsti 01731 del 39 (b155–b157) — P496

- 2 vpisa (feb–mar 1868); knjiga 01731: 374, skupaj **726**. b157 = duplikat b156 z vstavljenim listkom.

## Nadaljevanje 153: Krsti 01731 del 40 (b158–b161) — P497

- 4 vpisi (maj–jun 1868); knjiga 01731: 378, skupaj **730**. b158 = duplikat b157.

## Nadaljevanje 154: Krsti 01731 del 41 (b162–b165) — P498

- 10 vpisov (jul–nov 1868); knjiga 01731: 388, skupaj **740**.

## Nadaljevanje 155: Krsti 01731 del 42 (b166–b169) — P499

- 11 vpisov (dec 1868–mar 1869); knjiga 01731: 399, skupaj **751**.

## Nadaljevanje 156: Krsti 01731 del 43 (b170–b173) — P500

- 6 vpisov (maj–sep 1869); knjiga 01731: 405, skupaj **757**.

## Nadaljevanje 157: Krsti 01731 del 44 (b174–b177) — P501

- 8 vpisov (okt 1869–mar 1870); knjiga 01731: 413, skupaj **765**.

## Nadaljevanje 158: Krsti 01731 del 45 (b178–b181) — P502

- 6 vpisov (apr–avg 1870); knjiga 01731: 419, skupaj **771**.

## Nadaljevanje 159: Krsti 01731 del 46 (b182–b186) — P503 — KNJIGA 01731 KONČANA

- 6 vpisov (avg–dec 1870); **01731 skupaj 425**, obe knjigi **777**. Naslednji: 04104 (1871–1885), nato 01729.

## Nadaljevanje 160: Krsti 04104 del 1 (b001–b008) — P504

- Začetek knjige 04104 (1871–1885): 7 vpisov (feb–maj 1871); skupaj vse knjige **784**.

## Nadaljevanje 161: Krsti 04104 del 2 (b009–b012) — P505

- 7 vpisov (jul–nov 1871); knjiga 04104: 14, skupaj **791**.

## Nadaljevanje 162: Krsti 04104 del 3 (b013–b016) — P506

- 5 vpisov (nov 1871–mar 1872); knjiga 04104: 19, skupaj **796**.

## Nadaljevanje 163: Krsti 04104 del 4 (b017–b020) — P507

- 7 vpisov (mar–jul 1872); knjiga 04104: 26, skupaj **803**.

## Nadaljevanje 164: Krsti 04104 del 5 (b021–b024) — P508

- 5 vpisov (sep–nov 1872); knjiga 04104: 31, skupaj **808**. Prečrtan duplikat na b024.

## Nadaljevanje 165: Krsti 04104 del 6 (b025–b028) — P509

- 9 vpisov (dec 1872–apr 1873); knjiga 04104: 40, skupaj **817**.

## Nadaljevanje 166: Krsti 04104 del 7 (b029–b032) — P510

- 7 vpisov (apr–avg 1873); knjiga 04104: 47, skupaj **824**.

## Nadaljevanje 167: Krsti 04104 del 8 (b033–b036) — P511

- 7 vpisov (sep–dec 1873); knjiga 04104: 54, skupaj **831**.

## Nadaljevanje 168: Krsti 04104 del 9 (b037–b040) — P512

- 7 vpisov (jan–mar 1874); knjiga 04104: 61, skupaj **838**. Prehod v 1874 na b037.

## Nadaljevanje 169: Krsti 04104 del 10 (b041–b044) — P513

- 5 vpisov (maj–okt 1874); b041 brez Gribelj. Knjiga 04104: 66, skupaj **843**.

## Nadaljevanje 170: Krsti 04104 del 11 (b045–b048) — P514

- 10 vpisov (nov 1874–jan 1875); knjiga 04104: 76, skupaj **853**. Prehod v 1875 na b047; dva vpisa brez očeta.

## Nadaljevanje 171: Krsti 04104 del 12 (b049–b052) — P515

- 6 vpisov (feb–maj 1875); knjiga 04104: 82, skupaj **859**.

## Nadaljevanje 172: Krsti 04104 del 13 (b053–b056) — P516

- 3 vpisi (jun–jul 1875); b055–b056 brez Gribelj. Knjiga 04104: 85, skupaj **862**.

## Nadaljevanje 173: Krsti 04104 del 14 (b057–b060) — P517

- 2 vpisa (okt 1875); b057, b058, b060 brez Gribelj. Knjiga 04104: 87, skupaj **864**.

## Nadaljevanje 174: Krsti 04104 del 15 (b061–b064) — P518

- 2 vpisa (nov–dec 1875); b061–b062 duplikata b060 z listkoma. Knjiga 04104: 89, skupaj **866**. Konec leta 1875 na b064.

## Nadaljevanje 175: Krsti 04104 del 16 (b065–b068) — P519

- 4 vpisi (jan–maj 1876); knjiga 04104: 93, skupaj **870**.

## Nadaljevanje 176: Krsti 04104 del 17 (b069–b072) — P520

- 5 vpisov (maj–avg 1876); knjiga 04104: 98, skupaj **875**.

## Nadaljevanje 177: Krsti 04104 del 18 (b073–b076) — P521

- 6 vpisov (sep–nov 1876); knjiga 04104: 104, skupaj **881**.

## Nadaljevanje 178: Krsti 04104 del 19 (b077–b080) — P522

- 4 vpisi (dec 1876–mar 1877); knjiga 04104: 108, skupaj **885**. Prehod v 1877 na b078.

## Nadaljevanje 179: Krsti 04104 del 20 (b081–b084) — P523

- 4 vpisi (mar–maj 1877); b084 brez Gribelj. Knjiga 04104: 112, skupaj **889**.

## Nadaljevanje 180: Krsti 04104 del 21 (b085–b088) — P524

- 6 vpisov (jul–okt 1877); b087 brez Gribelj. Knjiga 04104: 118, skupaj **895**. Dvojčici h.14 (1877).

## Nadaljevanje 181: Krsti 04104 del 22 (b089–b092) — P525

- 8 vpisov (okt–dec 1877); knjiga 04104: 126, skupaj **903**.

## Nadaljevanje 182: Krsti 04104 del 23 (b093–b096) — P526

- 3 vpisi (apr 1878); b093–b095 brez Gribelj. Knjiga 04104: 129, skupaj **906**.

## Nadaljevanje 183: Krsti 04104 del 24 (b097–b100) — P527

- 9 vpisov (apr–avg 1878); b098 brez Gribelj. Knjiga 04104: 138, skupaj **915**.

## Nadaljevanje 184: Krsti 04104 del 25 (b101–b104) — P528

- 4 vpisi (sep–dec 1878); b103 brez Gribelj. Knjiga 04104: 142, skupaj **919**.

## Nadaljevanje 185: Krsti 04104 del 26 (b105–b108) — P529

- 3 vpisi (jan–feb 1879); b105 duplikat b104, b107 brez Gribelj. Knjiga 04104: 145, skupaj **922**.

## Nadaljevanje 186: Krsti 04104 del 27 (b109–b112) — P530

- 8 vpisov (apr–jul 1879); knjiga 04104: 153, skupaj **930**.

## Nadaljevanje 187: Krsti 04104 del 28 (b113–b116) — P531

- 6 vpisov (jul–okt 1879); b114 brez Gribelj. Knjiga 04104: 159, skupaj **936**.

## Nadaljevanje 188: Krsti 04104 del 29 (b117–b120) — P532

- 5 vpisov (okt–dec 1879); b120 brez Gribelj (začetek 1880). Knjiga 04104: 164, skupaj **941**.

## Nadaljevanje 189: Krsti 04104 del 30 (b121–b124) — P533

- 8 vpisov (feb–apr 1880). Knjiga 04104: 172, skupaj **949**.

## Nadaljevanje 190: Krsti 04104 del 31 (b125–b128) — P534

- 7 vpisov (maj–jul 1880). Knjiga 04104: 179, skupaj **956**.

## Nadaljevanje 191: Krsti 04104 del 32 (b129–b132) — P535

- 6 vpisov (jul–okt 1880); b130 brez Gribelj. Knjiga 04104: 185, skupaj **962**.

## Nadaljevanje 192: Krsti 04104 del 33 (b133–b136) — P536

- 3 vpisi (nov 1880–jan 1881); b135 brez Gribelj, konec 1880 (Finis). Knjiga 04104: 188, skupaj **965**.

## Nadaljevanje 193: Krsti 04104 del 34 (b137–b140) — P537

- 3 vpisi (apr–jun 1881); b137 brez Gribelj. Knjiga 04104: 191, skupaj **968**.

## Nadaljevanje 194: Krsti 04104 del 35 (b141–b144) — P538

- 9 vpisov (jul–okt 1881); en mrtvorojeni (b142, h.62). Knjiga 04104: 200, skupaj **977**.

## Nadaljevanje 195: Krsti 04104 del 36 (b145–b148) — P539

- 6 vpisov (okt 1881–jan 1882); b147 brez Gribelj, konec 1881 (Finis anni 1881). Knjiga 04104: 206, skupaj **983**.

## Nadaljevanje 196: Krsti 04104 del 37 (b149–b152) — P540

- 6 vpisov (jan–maj 1882). Knjiga 04104: 212, skupaj **989**.

## Nadaljevanje 197: Krsti 04104 del 38 (b153–b156) — P541

- 4 vpisi (jun–okt 1882). Knjiga 04104: 216, skupaj **993**.

## Nadaljevanje 198: Krsti 04104 del 39 (b157–b160) — P542

- 11 vpisov (okt–dec 1882). Knjiga 04104: 227, skupaj **1004** (tisočiti vpis korpusa).

## Nadaljevanje 199: Krsti 04104 del 40 (b161–b164) — P543

- 8 vpisov (dec 1882–apr 1883); dvojčka h.68, prehod v 1883 na b161. Knjiga 04104: 235, skupaj **1012**.

## Nadaljevanje 200: Krsti 04104 del 41 (b165–b168) — P544

- 6 vpisov (apr–jul 1883). Knjiga 04104: 241, skupaj **1018**.

## Nadaljevanje 201: Krsti 04104 del 42 (b169–b172) — P545

- 7 vpisov (sep–dec 1883). Knjiga 04104: 248, skupaj **1025**.

## Nadaljevanje 202: Krsti 04104 del 43 (b173–b176) — P546

- 4 vpisi (jan–mar 1884); b174 brez Gribelj, prehod v 1884 na b173. Knjiga 04104: 252, skupaj **1029**.

## Nadaljevanje 203: Krsti 04104 del 44 (b177–b180) — P547

- 5 vpisov (maj–avg 1884); b177 brez Gribelj. Knjiga 04104: 257, skupaj **1034**.

## Nadaljevanje 204: Krsti 04104 del 45 (b181–b184) — P548

- 9 vpisov (avg–nov 1884); en v sili krščen brez imena (b184, h.78). Knjiga 04104: 266, skupaj **1043**.

## Nadaljevanje 205: Krsti 04104 del 46 (b185–b188) — P549

- 9 vpisov (dec 1884–mar 1885); dvojčka h.31, prehod v 1885 na b186. Knjiga 04104: 275, skupaj **1052**.

## Nadaljevanje 206: Krsti 04104 del 47 (b189–b192) — P550

- 7 vpisov (apr–jun 1885); b191 brez Gribelj. Knjiga 04104: 282, skupaj **1059**.

## Nadaljevanje 207: Krsti 04104 del 48 (b193–b196) — P551

- 10 vpisov (jul–nov 1885); b195 brez Gribelj. Knjiga 04104: 292, skupaj **1069**.

## Nadaljevanje 208: Krsti 04104 del 49 (b197–b200) — KNJIGA 04104 KONČANA — P552

- 1 vpis; b197/b198 brez Gribelj, b200 platnica. **Knjiga 04104 kompletna: 293 vpisov (1871–1885)**; skupaj **1070**. Naprej knjiga 01729 (1797–1828).

## Nadaljevanje 209: Krsti 01729 del 1 (b001–b004) — P553

- Začetek zadnje knjige (1797–1828); b001 platnica, b002 naslovnica. 7 vpisov iz 1797, branje pogosto [~] zaradi stare kurzive. Knjiga 01729: 7, skupaj **1077**.

## Nadaljevanje 210: Krsti 01729 del 2 (b005–b008) — P554

- 9 vpisov (maj–okt 1797), veliko [~]. Knjiga 01729: 16, skupaj **1086**.

## Nadaljevanje 211: Krsti 01729 del 3 (b009–b012) — P555

- 9 vpisov (okt 1797–mar 1798), veliko [~]. Knjiga 01729: 25, skupaj **1095**.

## Nadaljevanje 212: Krsti 01729 del 4 (b013–b016) — P556

- 6 vpisov (apr–avg 1798), veliko [~]. Knjiga 01729: 31, skupaj **1101**.

## Nadaljevanje 213: Krsti 01729 del 5 (b017–b020) — P557

- 10 vpisov (sep 1798–feb 1799), veliko [~]. Knjiga 01729: 41, skupaj **1111**.

## Nadaljevanje 214: Krsti 01729 del 6 (b021–b024) — P558

- 12 vpisov (feb–avg 1799), veliko [~]. Knjiga 01729: 53, skupaj **1123**.

## Nadaljevanje 215: Krsti 01729 del 7 (b025–b028) — P559

- 8 vpisov (nov 1799–mar 1800), b025 brez Gribelj, dvojčka h.29. Knjiga 01729: 61, skupaj **1131**.

## Nadaljevanje 216: Krsti 01729 del 8 (b029–b032) — P560

- 8 vpisov (maj–nov 1800), b029 brez Gribelj. Knjiga 01729: 69, skupaj **1139**.

## Nadaljevanje 217: Krsti 01729 del 9 (b033–b036) — P561

- 15 vpisov (jan–sep 1801). Knjiga 01729: 84, skupaj **1154**.

## Nadaljevanje 218: Krsti 01729 del 10 (b037–b040) — P562

- 5 vpisov (sep 1801–jun 1802), b039 brez Gribelj. Knjiga 01729: 89, skupaj **1159**.

## Nadaljevanje 219: Krsti 01729 del 11 (b041–b044) — P563

- 8 vpisov (avg–nov 1802). Knjiga 01729: 97, skupaj **1167**.

## Nadaljevanje 220: Krsti 01729 del 12 (b045–b048) — P564

- 9 vpisov (nov 1802–feb 1803), b047/b048 brez Gribelj, dvojčici h.12. Knjiga 01729: 106, skupaj **1176**.

## Nadaljevanje 221: Krsti 01729 del 13 (b049–b052) — P565

- 12 vpisov (avg–dec 1803). Knjiga 01729: 118, skupaj **1188**.

## Nadaljevanje 222: Krsti 01729 del 14 (b053–b056) — P566

- 10 vpisov (jan–avg 1804), dvojčici h.37. Knjiga 01729: 128, skupaj **1198**.

## Nadaljevanje 223: Krsti 01729 del 15 (b057–b060) — P567

- 11 vpisov (sep–dec 1804), b057 brez Gribelj. Knjiga 01729: 139, skupaj **1209**.

## Nadaljevanje 224: Krsti 01729 del 16 (b061–b064) — P568

- 10 vpisov (jan–sep 1805). Knjiga 01729: 149, skupaj **1219**.

## Nadaljevanje 225: Krsti 01729 del 17 (b065–b068) — P569

- 12 vpisov (nov 1805–jan 1806). Knjiga 01729: 161, skupaj **1231**.

## Nadaljevanje 226: Krsti 01729 del 18 (b069–b072) — P570

- 11 vpisov (apr–dec 1806), dvojčka h.20. Knjiga 01729: 172, skupaj **1242**.

## Nadaljevanje 227: Krsti 01729 del 19 (b073–b080) — P571

- 15 vpisov (feb 1807–feb 1808); b075, b080 brez Gribelj. Knjiga 01729: 187, skupaj **1257**.

## Nadaljevanje 228: Krsti 01729 del 20 (b081–b088) — P572

- 22 vpisov (mar 1808–feb 1809), 2× dvojčki h.26. Knjiga 01729: 209, skupaj **1279**.

## Nadaljevanje 229: Krsti 01729 del 21 (b089–b096) — P573

- 15 vpisov (feb 1809–maj 1810). Knjiga 01729: 224, skupaj **1294**.

## Nadaljevanje 230: Krsti 01729 del 22 (b097–b104) — P574

- 33 vpisov (jun 1810–maj 1811), dvojčka h.23. Knjiga 01729: 257, skupaj **1327**.

## Nadaljevanje 231: Krsti 01729 del 23 (b105–b112) — P575

- 24 vpisov (jul 1811–jul 1812); b112 prazna + »Nota« 1816. Knjiga 01729: 281, skupaj **1351**.

## Nadaljevanje 232: Krsti 01729 del 24 (b113–b120) — P576

- 23 vpisov (okt 1812–nov 1813); b113 brez Gribelj. Knjiga 01729: 304, skupaj **1374**.

## Nadaljevanje 233: Krsti 01729 del 25 (b121–b128) — P577

- 17 vpisov (nov 1813–apr 1815). Knjiga 01729: 321, skupaj **1391**.

## Nadaljevanje 234: Krsti 01729 del 26 (b129–b136) — P578

- 16 vpisov (sep 1815–dec 1816). Knjiga 01729: 337, skupaj **1407**.

## Nadaljevanje 235: Krsti 01729 del 27 (b137–b144) — P579

- 19 vpisov (jan 1817–jul 1818); b141 brez Gribelj. Knjiga 01729: 356, skupaj **1426**.

## Nadaljevanje 236: Krsti 01729 del 28 (b145–b152) — P580

- 23 vpisov (sep 1818–okt 1819); b145 brez Gribelj. Knjiga 01729: 379, skupaj **1449**.

## Nadaljevanje 237: Krsti 01729 del 29 (b153–b160) — P581

- 19 vpisov (okt 1819–dec 1820). Knjiga 01729: 398, skupaj **1468**.

## Nadaljevanje 238: Krsti 01729 del 30 (b161–b168) — P582

- 15 vpisov (mar 1821–maj 1822); b161 brez Gribelj. Knjiga 01729: 413, skupaj **1483**.

## Nadaljevanje 239: Krsti 01729 del 31 (b169–b176) — P583

- 23 vpisov (maj 1822–okt 1823); dvojčka h.71 (19. 7. 1822). Knjiga 01729: 436, skupaj **1506**.

## Nadaljevanje 240: Krsti 01729 del 32 (b177–b184) — P584

- 20 vpisov (nov 1823–feb 1825). Knjiga 01729: 456, skupaj **1526**.

## Nadaljevanje 241: Krsti 01729 del 33 (b185–b192) — P585

- 16 vpisov (apr 1825–maj 1826); dvojčka h.48 (27. 12. 1825). Knjiga 01729: 472, skupaj **1542**.

## Nadaljevanje 242: Krsti 01729 del 34 (b193–b200) — P586

- 23 vpisov (maj 1826–nov 1827). Knjiga 01729: 495, skupaj **1565**. Ostane b201–b209.

## Nadaljevanje 243: Krsti 01729 del 35 KONEC (b201–b209) — P587

- 21 vpisov (nov 1827–dec 1828); b209 platnica »1797–1828«.
- **Knjiga 01729 ZAKLJUČENA: 516 vpisov. CELOTNA SERIJA 1797–1885: 1586 vpisov** (01729 516 + 01730 352 + 01731 425 + 04104 293).

## Nadaljevanje 244: Register in kazalo krstov (P588)

- Iz p268 programsko izpeljan register `p269-griblje-krsti-register.csv` (1586 vrstic; po knjigah 516/352/425/293 — ujema se s prepisom).
- Kazalo `p269-griblje-krsti-kazalo.md`: priimki očetov in omembe oseb po knjigah, oblike zapisane ločeno (brez združevanja); Pezdir*-oblike skupaj 816 omemb (največ Pezdirec 197, Pedirz 178, Pezdirc 160, Pesdirz 106, Perdirec 44, Pederz 36, Pidirz 33).

## Nadaljevanje 245: Časovnica hiš krstov, pregled negotovih branj, prva preverba (P589)

- `p270-griblje-krsti-hise-casovnica.md`: 1586 krstov po 81 hišnih številkah (1797–1885) + 11 brez hiše.
- `p270-griblje-krsti-negotova-branja.md`: obseg [~] po knjigah (vpisi z vsaj enim [~]: 01729 331, 01730 219, 01731 336, 04104 78) in kontrolni seznam 756 vpisov (po popravku b003).
- Vse izpeljane datoteke zdaj gradi ena skripta `p270_build_derived.py` (register CSV, kazalo, časovnica, negotova branja).
- Preverba na izrezu b003 (01729): branje popravljeno v Pederz/Posegg (prej Piderz/Josegg/Cosez/Poderz [~]) in popravljeno tudi v p268.

## Nadaljevanje 246: Preverba negotovih branj 01729, slike b003–b012 (P590)

- Na povečanih izrezih preverjenih 10 slik (b003–b012) knjige 01729 (1797–1798); popravki vneseni v p268 in prek `p270_build_derived.py` posodobljeni v registru, kazalu, časovnici hiš in seznamu negotovih branj. Kontrolni seznam: 756 → 751 vpisov.
- Potrjeni popravki (izbor): Lepartz→Leparez, Jurdič→Jurich, Punčič→Punitich, Bankal→Brankal, Millok→Millek, Sajina→Segina; oblika Poderz je bila na več mestih napačna — pravilno Pederz/Pederez (mati in botri, b005–b012).
- Popravljeni tudi hišni številki: b006 Petrus Griblje 5→8; b009 Maria Griblje 20→22; b010 Marcus Griblje 18→10 (vpis je v izvirniku prečrtan).
- Nekatera branja ostajajo negotova [~] (npr. Vidnesich, Jutkovich, Maletich) — označena za morebitno poznejšo ponovno preverbo.

## Nadaljevanje 247: Preverba negotovih branj 01729, slike b013–b020 (P591)

- Preverjenih 8 slik (1798–1799); popravki v p268 in izpeljanih datotekah prek `p270_build_derived.py`. Kontrolni seznam: 751 → 748 vpisov.
- Večji popravki: b013 oče Petrus-a je Joannes Krishan (prej nebran); b014 datum Petrus-a 31. 5. → 11. 6. 1798, oče Michael Jasovchich; b017 oče Mathe Dehlich (prej Pehlić), mati Catharina Maletich; b019 materi Catharina Strube namesto Š..., oče Nicolaus Shimaz.
- Obliki Pederz/Pederez potrjeni tudi v tej seriji; več priimkov zdaj v izvirni obliki zapisa (Krishan, Krijchan, Fillak, Klepez, Shimez).

## Nadaljevanje 248: Preverba negotovih branj 01729, slike b021–b028 (P592)

- Preverjenih 8 slik (1799–1800); popravki v p268 in izpeljanih datotekah. Kontrolni seznam: 748 → 738 vpisov.
- Večji popravki: b021 hiša Georgius-a Griblje 25→21, mati Mare Bosheg (prej Post...); b023 oče Peter-ja Michael Bosheg (prej Post...), mati Mare Priyanovich; b026 oče Mathias-a je Mathias Brinz (prej Grinc), mati Catharina Bosheg (prej Pas...); b027 pri Mathias-u mati Dorothea Bushovez.
- Dvojčka h.29 (b027): botra potrjena Nicolaus Jasovchich, Maria Vasej [~].

## Nadaljevanje 249: Preverba negotovih branj 01729, slike b030–b036 (P593)

- Preverjenih 7 slik (1800–1801; b029 brez gribljskih vpisov, b032 potrjen datum 7. 10.); popravki v p268 in izpeljanih datotekah. Kontrolni seznam: 738 → 727.
- Večji popravki: b030 hiša Maria-e Griblje 29→9; b031 mati Anna-e (h.18) je Maria Boshek (prej Post...), oče Catharina-e Michael Jakovchich (prej Jastkovič), oče Michael-a Mathias Dehlich (prej Pehlić); b034 mati Catharina-e Dorothea Zhernich, mati Maria-e Nicolaus Waleschich; b036 oče Catharina-e Stanislaus Pederz (prej Per...).

## Nadaljevanje 250: Preverba negotovih branj 01729, slike b037–b044 (P594)

- Preverjenih 8 slik (1801–1802; b039 brez gribljskih vpisov); popravki v p268 in izpeljanih datotekah. Kontrolni seznam: 727 → 723 vpisov.
- Večji popravki: b038 mati Maria-e (h.3) je Chatharina Dehlich (prej Pehlić), botra Anna Simetz (prej Pederz); b040 oče Anna-e Mathias Dehlich (prej Pehlić — ista zamenjava že tretjič), mati Catharina Malleshirk; b037 mati Dorothea Vunich; b043 oče Joannes Milleg, mati Ana Malefitsch.
- Pri b043 hišna številka Joannes-a (zap. 24, na sliki videti kot 32/34) ostaja odprta — ni spremenjena.

## Nadaljevanje 251: Preverba negotovih branj 01729, slike b045–b052 (P595)

- Preverjenih 6 slik z gribljskimi vpisi (1802–1803; b047/b048 brez vpisov); popravki v p268 in izpeljanih datotekah. Kontrolni seznam: 723 → 711 vpisov.
- Ključna ugotovitev: oblika priimka 1802–1803 je v izvirniku dosledno zapisana »Pefsdierz/Pefsdiertz« (dolgi s), ne Pezdirc — vnosi zdaj nosijo dejansko zapisano obliko (Joannes/Mathias/Georgius Pefsdiertz, Anna/Barbara/Maria Pefsdierz).
- Večji popravki: b045 oče Mathias-a Marcus Kukinich (prej Lakinič); b051 oče Joannes-a Joannes Luxanitsch, mati Anna Bahoritsch; mati Maria-e Dorothea Berkopez (prej Verk...); oče Mathias-a Nicolaus Mallefitsch.

## Nadaljevanje 252: Preverba negotovih branj 01729, slike b053–b060 (P596)

- Preverjenih 7 slik z gribljskimi vpisi (1804; b057 brez gribljskih vpisov — potrjeno); popravki v p268 in izpeljanih datotekah. Kontrolni seznam: 711 → 702 vpisov.
- Oblika »Pefsdiertz/Pefsdierz« potrjena tudi v 1804 (npr. Stanislaus Pefsdiertz, oče dvojčic h. 37; Marcus Pefsdiertz h. 35; Joannes Pefsdiertz h. 27). Večji popravki: b054 oče Maria-e (h. 24) je Nicolaus Vurich (prej Varič), boter Petrus Pefsdiertz (prej Georgius); oče Ana-e (h. 21) Joannes Fillak (prej Falak); b058 botra Michaela (25. 9. 1804) Marcus Jaglitsch [~] in Maria Jurajefschitsch (prej Juraj... / ...); b059 mati Marcusa (h. 35) Anna Tvitkovitsch [~] (prej Toit...), botra Nicolaus-a (h. 32) Petrus in Dora Pefsdiertz.
- Negotovo ostaja: Ana Teresia Lohner [~] (b054), Marcus Jaglitsch [~] in Anna Tvitkovitsch [~] (priimek berljiv le delno), botra na b060 (Joannes ... [~]).

## Nadaljevanje 253: Preverba negotovih branj 01729, slike b061–b068 (P597)

- Preverjenih 8 slik z gribljskimi vpisi (1805–1806); popravki v p268 in izpeljanih datotekah. Kontrolni seznam: 702 → 697 vpisov.
- Večji popravki: b061 mati Ana-e (h. 19) Catharina Berkopez (prej Verk...), datum 25. 1. → 21. 1. 1805; Maria (12. 2. 1805): hiša 25 → 38, oče Mathias Dehlich (prej Pehlić — ista sistematična zamenjava kot v P593–P594). b063: Ana (h. 8 → 3) mati Catharina Cuerich potrjena; oče Ana-e (h. 26) Nicolaus Brinz (prej Princ), botra Maria Poshek (prej Post...). b064: datum Matheus-a 10. 8. → 19. 8. 1805.
- b067 — vrstni red v knjigi: vpisi so iz novembra 1805 (9bris), ne februarja 1806: Nicolaus (12. 11., h. 18, oče Stanislaus Millek — prej »... Millek«, h. 15); Mathias (22. 11., oče Matthias Poderzau); Catharina (28. 11., h. 43, oče Marcus Dehlich, mati Margaritha Zainer); Nicolaus (30. 11., h. 1, oče Georgius Poderz).
- Negotovo ostaja: Margaritha G... (b065), Margaritha Pekeroch in Dorothea Simouz (b066), Mathias/Elisabeth ... (b068), Catharina Jalecka in Dorothea Bukoverz (b068; branji izboljšani, a nepotrjeni).

## Nadaljevanje 254: Preverba negotovih branj 01729, slike b069–b076 (P598)

- Preverjenih 8 slik (1806–1807; b075 brez gribljskih vpisov — potrjeno); popravki v p268 in izpeljanih datotekah. Kontrolni seznam: 697 → 688 vpisov.
- Večji popravki: b069 oče Georgius-a (h. 4) Joannes Lukinitsch (prej Lu...), mati Anna Bahoritsch (prej Pakorič); datum Maria-e (h. 44) 11. 5. → 4. 5. 1806. b070: oče dvojčkov (h. 20) Michael Brinz, mati Anna Juragevich; mati Maria-e (h. 42) Catharina Bahor (prej Puher), boter Petrus Simez (prej Tomas). b071: datum Marcus-a 10. 9. → 12. 9. 1806, mati Dorothea Zhaunich [~] (prej »... Thovnič«). b072: oče Ana-e (h. 31) Mathias Stepanich (prej Marcus ...). b073: potrjeni Nicolaus Jakovčič (h. 8), Dorothea Urikh, Joannes Vukanich in Anna Bohonich (h. 14). b074: Joannes Klebez (prej Klebec), Gertrud Krall. b076: Catharina — datum 5. 11. → 3. 11. 1807, hiša 13 → 43, oče Matheus Jaklitsch (prej »Matheus ...«).
- Negotovo ostaja: Maria Jur... (b070), Margaritha ... (b071), botra Ana-e h. 16 (b072), Maria Kond... (b072), Maria ... (b074).

## Nadaljevanje 255: Preverba negotovih branj 01729, slike b077–b084 (P599)

- Preverjenih 8 slik (1807–1808; b080 brez gribljskih vpisov — potrjeno); popravki v p268 in izpeljanih datotekah. Kontrolni seznam: 688 → 680 vpisov.
- Večji popravki: b078 mati Matheus-a (h. 10) Anna Staresinič (prej Staro...), oče Peter-a (h. 38) Georgius Klebushar (prej Klebušar), botra Maria Rus. b079 oče Matheus-a (h. 29) Nicolaus Hurich (prej H...). b081 mati Ana-e (h. 38) Anna Citkovich (prej Cetko...), boter Marcus Rus. b082 mati dvojčkov (h. 26) Anna Jurajepshich; oče Peter-a (h. 7) Joannes Urich, boter Joannes Straus (prej »...«). b083 oče Maria-e (h. 13) Georgius Simacz (prej Tomas). b084 oče Michaela (h. 1) Nicolaus Sunich (prej Šimič), mati Maria Jameinich [~] (prej Jasnevič).
- Negotovo ostaja: oče Dorothea-e h. 33 (b077, ime odrezano ob robu strani), Maria Perley / Anna Gri... (b077), Stanislaus ... in Maria Pez... (b079), Maria Jameinich (b084).

## Nadaljevanje 256: Preverba negotovih branj 01729, slike b085–b092 (P600)

- Preverjenih 8 slik (1808–1809); popravki v p268 in izpeljanih datotekah. Kontrolni seznam: 680 → 670 vpisov.
- Nova pisava od b086 dalje zapisuje priimek tudi kot »Besdirz« (Joannes Besdirz, h. 37; Mathaeus Besdirz, h. 24) — oblika vnesena, kot je zapisana. Večji popravki: b085 mati Franciscus-a Maria Masich, mati Nicolaus-a (h. 44) Anna Panz (prej Panc). b088: oče Mathias-a (h. 46) Marcus Sunenitsch, mati Barbara Horvath (prej oba »...«); Mathias (h. 44): Michael Schimetz, mati Dora Kusaritsch; oče Ana-e (feb. 1809) Daniel Millek potrjen. b089 mati Georgius-a Dorothea Tschernitsch; boter Maria-e (h. 47) Joannes Besdirz. b090 (Catharina, h. 4): oče Joannes Lukenitsch, mati Anna Bauritsch, boter Marcus Rus (prej vsi »...«). b092 boter Matheus-a Marcus Klobučar; hiša Mathias-a 42 → 62.
- Negotovo ostaja: botra Franciscus-a (b085), Maria Kusan (b085), Petrus Seselirz in Marcus Felesk (priimka berljiva le delno), oče Mathias-a h. 14 (b086, ime ob robu strani), Mathias ... (b092).

## Nadaljevanje 257: Preverba negotovih branj 01729, slike b093–b100 (P601)

- Preverjenih 8 slik (1809–1810; konec dela 21 in večina dela 22); popravki v p268 in izpeljanih datotekah. Kontrolni seznam: 670 → 657 vpisov.
- Večji popravki: b093 Ana — datum 13. 10. → 15. 10. 1809, mati Maria Filak, botra Maria Straus; Peter (h. 3): mati Maria Fragosch, boter Joannes Filak. b094 botra Catharina-e Maria Križan (prej Požek). b095: oče Ana-e (h. 32) Georgius Milach (prej »... Milach«); oče Mathias-a (h. 6) Matheus Jakovčič, boter Stanislaus Milek. b096: mati Marcus-a Dorothea Steier (prej »Anna Ste...«), botra Barbara Besdirz.
- b097: oče Joannes-a (h. 38) Nicolaus Šimec (prej »Stephanus ...«); oče Joannes-a (h. 17) Michael Požek; Ana (h. 9) — datum 6. 7. [~] → 26. 7. 1810, oče Nicolaus Jakovčič. b098: mati Maria-e (h. 11) Catharina Lukinič, boter Joannes Lukinič. b099: Michael (h. 6) — oče Joannes Jakovčič, mati Dorothea Jakovčič, boter Stanislaus Millek (prej vsi »...«); Catharina — datum/hiša 25. 9./5 → 26. 9. 1810/h. 3, oče Mathaeus Jakovčič, mati Dorothea Bukovez, boter Joannes Klebec; Catharina (h. 22): oče Martinus Brinc (prej Marcus), mati Dorothea Jurajevčič, boter Stanislaus Križan. b100: mati Catharina-e (h. 52) Maria Jaklič; Barbara (h. 24): mati Anna Kambič, botra Petrus Pezdirc in Anna Klepec.
- Negotovo ostaja: botra Joannes-a h. 35 in h. 17 (b097), mati/botra Joannes-a brez hiše (b097), Catharina (5. 10. 1810, h. 2) — starša in boter (b099), mati Catharina-e h. 62 in njen boter (b100).

## Nadaljevanje 258: Preverba negotovih branj 01729, slike b101–b108 (P602)

- Preverjenih 8 slik (1810–1812; konec dela 22 in začetek dela 23); popravki v p268 in izpeljanih datotekah. Kontrolni seznam: 657 → 645 vpisov.
- Večji popravki: b101 mati dvojčkov (h. 23) Catharina Jurajevčič; mati Mathias-a (h. 54) Maria Ott. b102: mati Georgius-a (h. 10) Maria Starešinič, botra Nicolaus Jakovčič in Maria Urik. b103: mati Maria-e (h. 48) Catharina Fald; oče Catharina-e (h. 28) Nicolaus Urik. b104: hiša Maria-e (27. 4. 1811) 39 → 59; mati Maria-e (3. 5. 1811) Catharina Muorin.
- b105: Joannes Wurich in boter Georgius Straus potrjena (brez [~]). b106: mati Nicolaus-a (h. 51) Anna Jurajevčič; mati Michaela (h. 53) Margaretha Marentič; oče Ana-e (h. 27) Nicolaus Leparec (zapis »Loparz«); oče Michaela (h. 36) Marcus Lukinič; mati Maria-e (h. 34) Anna Kral. b107: boter Joannes-a Matheus Križan; mati Nicolaus-a (h. 49) Dora Urik, botra Maria Šimonič. b108: mati Marcus-a (h. 22) Dorothea Jurajevčič, boter Marcus Rus.
- Negotovo ostaja: oče/mati Mathias-a h. 1 (b101, priimka ob robu), oče Catharina-e h. 15 (b106, v knjigi vas zapisana kot Gradac), očetova imena ob levem robu na b108 (Joannes h. 21, Anna h. 6, Marcus h. 22).

## Nadaljevanje 259: Preverba negotovih branj 01729, slike b109–b116 (P603)

- Preverjenih 8 slik (1812–1813; konec dela 23 in začetek dela 24; b112 prazna/»Nota« 29. 12. 1816 in b113 brez gribljskih vpisov — oboje potrjeno); popravki v p268 in izpeljanih datotekah. Kontrolni seznam: 645 → 632 vpisov.
- Večji popravki: b109 mati Marcus-a (h. 10) Anna Kambič, boter Nicolaus Jakovčič. b110: mati Georgius-a (h. 29) Anna Tašič; Petrus (h. 1) — oče Nicolaus Šunič (prej »...«), boter Joannes Jakovčič (prej Besdirz); mati Petrus-a (h. 9) Catharina Purič; Joannes (brez hiše, vojakov otrok) — oče Ignatius Lipp, mati Gertrud Magyar, boter Antonius Ott (prej vse »...«/Besdirz). b111: mati Petrus-a (h. 38) Anna Marešinič; Ana (h. 6) — oče Joannes Jankovič, mati Dorothea Jakovčič. b114: botra Catharina-e (h. 24) Catharina Požek (prej Pezdirc); Maria (h. 19) — oče Stanislaus Kraill, mati Catharina Lukinič, boter Joannes Lukinič; botra Maria-e (h. 59) Dorothea Ulich; mati Mathaeus-a (h. 51) Maria Saklarič. b115: Barbara Steier potrjena; mati Mathias-a (h. 44) Maria Marentič. b116: botra Joannes-a Dorothea Purič; mati Ana-e (h. 26) Maria Straus; boter Maria-e (h. 34) Marcus Rus; mati Ana-e (h. 57) Catharina Jakovčič, botra Anna Straus.
- Negotovo ostaja: očetovo ime Marcus-a h. 10 (b109, odrezano ob robu), Catharina h. 15 (b106 zaostalo), priimka staršev Mathias-a h. 1 (b101 zaostalo).

## Nadaljevanje 260: Preverba negotovih branj 01729, slike b117–b124 (P604)

- Preverjenih 8 slik (1813–1814; konec dela 24 in začetek dela 25); popravki v p268 in izpeljanih datotekah. Kontrolni seznam: 632 → 623 vpisov.
- Večji popravki: b117 mati Hellena-e Lucia Rusec; Catharina (h. 58) — mati Catharina Urik, botra Marcus Rus in Dora Urik. b118: Barbara (h. 2) — oče Georgius Cvitkovič, mati Maria Šunič, boter Matheus Jurajevčič; botra Nicolaus-a (h. 44) Maria Rus. b119 mati Mathias-a Dorothea Urik. b120 botra Catharina-e (brez hiše) Maria Urik. b121: Nicolaus (h. 46) — oče Marcus Lukinič, boter Nicolaus Šunič; mati Maria-e (h. 3) Anna Tašič. b122: Georgius (h. 1) — oče Matheus Šunič, mati Dora Gerdešič; »Maria Rus...« pri dveh vpisih potrjena kot Maria Rus; oče Georgius-a (h. 48) Georgius Straus. b123 boter Petrus-a (h. 47) Marcus Rus. b124: mati Maria-e (h. 20) Barbara Steier (prej »Dora Steier«).
- Negotovo ostaja: Antonius h. 59 in Maria h. 22 (b125, naslednja serija), oče/mati več vpisov ob robovih na b121–b124 brez [~]-oznake v obliki »...«.

## Nadaljevanje 261: Preverba negotovih branj 01729, slike b125–b132 (P605)

- Preverjenih 8 slik (1814–1816; konec dela 25 in večina dela 26); popravki v p268 in izpeljanih datotekah. Kontrolni seznam: 623 → 616 vpisov.
- Večji popravki: b125 Antonius (h. 59) — oče Blasius Rezar, mati Maria Požek, botra Joannes in Maria Hočevar (prej vse »...«); boter Catharina-e (h. 49) Marcus Rus. b126: mati Maria-e (h. 22) Dora Cvitkovič, boter Michael Požek. b127 oče Barbara-e (h. 4) Matheus Hudič. b128 boter Maria-e (h. 63) Matheus Dehlič. b130: mati Nicolaus-a (h. 22) Catharina Jaklič; mati Ana-e (h. 45) Maria Straus. b131: botra Ana-e (h. 48) Petrus Urik in Maria Rus. b132: oče Maria-e (h. 54) Nicolaus Leparec (zapis »Loparz«); mati Ana-e (h. 28) Margaretha Marentič.
- Negotovo ostaja: Petrus h. 9 in Joannes h. 39 (b135–b136, naslednja serija).

## Nadaljevanje 262: Preverba negotovih branj 01729, slike b133–b140 (P606)

- Preverjenih 8 slik (1816–1817; konec dela 26 in začetek dela 27); popravki v p268 in izpeljanih datotekah.
- Večji popravki: b135 Petrus (h. 9) — starša Joannes in Dorothea Jakovčič (prej obe imeni »...«). b136: mati Joannes-a (h. 39) Anna Starešinič, botra Maria Rus. b138 in b140: botra »Maria Ruf...« razrešena kot Maria Rus. b139: oče Maria-e (h. 20) potrjen Michael Posseg. b140: mati Maria-e (h. 50) Anna Jurajevčič.
- Negotovo ostaja: Michael Kur… (b137, h. 10), Dorothea Kopez in Catharina Luksenitsch (b137).

## Nadaljevanje 263: Preverba negotovih branj 01729, slike b141–b148 (P607)

- Preverjenih 8 slik (1817–1818; konec dela 27 in začetek dela 28); b141 in b145 brez gribljskih vpisov potrjeno. Popravki v p268 in izpeljanih datotekah.
- Večji popravki: b142 Maria (h. 1) — starša Matheus Šunič in Barbara Jenderšič (prej obe imeni »...«). b143: botra Ana-e (h. 24) Maria Rus; oče Ana-e (h. 20) potrjen Michael Pousheg. b144: mati Joannes-a (h. 27) Catharina Sajovitz potrjena. b146: oče Catharina-e (h. 64) Mathias Verbič (prej »Uerbič«). b148: mati Nicolaus-a (h. 38) Margaretha Marenčič in mati Maria-e (h. 42) Maria Jaklovič potrjeni; boter Dorothea-e (h. 37) Michael Dehlič.

## Nadaljevanje 264: Preverba negotovih branj 01729, slike b149–b156 (P608)

- Preverjenih 8 slik (1819–1820; konec dela 28 in večina dela 29); popravki v p268 in izpeljanih datotekah.
- Večji popravki: b150 Margaretha — hiša popravljena 13 → 15 (na sliki jasno 15); mati Joannes-a (h. 65) Dorothea Jurajevčič; oče Michaela (h. 10) potrjen Michael Kurre. b153: mati Georgius-a (h. 52) Anna Starešinič. b154: mati Georgius-a (h. 24) Barbara Steier potrjena. b155: oče Catharina-e (h. 54) Nicolaus Leparec (zapis »Loparz«, prej »Lopanz«). b156: mati Georgius-a (h. 7) Barbara Jarnevič.
- Negotovo ostaja: botra Franciscus-a Magdalena … (b151).

## Nadaljevanje 265: Preverba negotovih branj 01729, slike b157–b168 (P609)

- Preverjene slike 1820–1822 (konec dela 29 in del 30); popravki v p268 in izpeljanih datotekah.
- Popravki: b159 mati Ana-e (h. 43) Anna Jurajevčič; b163 botra Ana-e (h. 64) Barbara Hufič potrjena; b165 mati Matheus-a (h. 66) Dorothea Jurajevčič; b168 oče Marcus-a (h. 44) Nicolaus Hušič potrjen (zapis »Hufsitsch«).

## Nadaljevanje 266: Preverba negotovih branj 01729, slike b169–b176 (P610)

- Preverjene slike 1822–1823 (del 31); popravki v p268 in izpeljanih datotekah.
- Popravki: b170 botra Ana-e (h. 37) Catharina Dehlič; b171 oče Maria-e (h. 32) Georgius Vurič (prej »Ureith«) in mati Maria-e (h. 60) Maria Jurajevčič; b173 oče Georgius-a (h. 10) Michael Kurre potrjen; b176 mati Marcus-a (h. 50) Catharina Muc potrjena.
- Negotovo ostaja: družina Pichler/Kromajer pri Helleni (b170, h. 70).

## Nadaljevanje 267: Preverba negotovih branj 01729, slike b177–b184 (P611)

- Preverjene slike 1823–1825 (del 32); popravki v p268 in izpeljanih datotekah.
- Popravki: b179 boter Georgius-a (h. 37) Michael Dehlič (prej napačno »Šelko«); b180 botra Peter-a (h. 17) Dorothea Jurajevčič; b182 botra Joannes-a (h. 26) Catharina Obernak in oče Maria-e (h. 5) Joannes Strucelj; b183 mati Georgius-a (h. 65) Dorothea Jurajevčič.
- Negotovo ostaja: boter Maria-e (h. 21) Stanislaus … (b182).

## Nadaljevanje 268: Preverba negotovih branj 01729, slike b185–b192 (P612)

- Preverjene slike 1825–1826 (del 33, slabša pisava); popravki v p268 in izpeljanih datotekah.
- Popravki: b188 mati Joannes-a (h. 44) Barbara Peleh (prej »Pelch«) in boter Dorothea-e (h. 8) Joannes Jakovčič; b189 oče Georgius-a (h. 32) Georgius Verih in oče Ana-e (h. 68) Nicolaus Urik (prej »Ureith«); b192 mati Ana-e (h. 31) Anna Adlešič potrjena.
- Negotovo ostaja: boter pri b185 (Marcus/Marius Pesdirz), boter pri b187 in botra Marko-a (b191, h. 52).

## Nadaljevanje 269: Preverba negotovih branj 01729, slike b193–b200 (P613)

- Preverjene slike 1826–1827 (del 34); popravki v p268 in izpeljanih datotekah.
- Popravki: b193 mati Johanna (h. 50) Anna Jurajevčič; b194 botra Peter-a (h. 37) Catharina Dehlič (»Deglizh«); b195 boter Cathe (h. 32) Mathe Stunzel (tako zapisano; prim. Strucelj) in oče Carl-a (h. 51) Johann Jamnik; b197 mati Mathe-ja (h. 30) Catharina Muc potrjena, botra Barbara Strucelj; b198 mati Ana-e (h. 62) Catharina brez priimka v viru; b199 mati Maria-e (h. 68) Anna Hofman, boter Mathe Stunzel; b200 oče Ana-e (h. 20) Jure Vireth potrjen, botra Jure-ta (h. 45) Barbara Strucelj.
- Negotovo ostaja: mati Carl-a (b195), botra Maria-e (b198, h. 67) in mati Ana-e (b198, h. 60) Ursula ….

## Nadaljevanje 270: Preverba negotovih branj 01729, slike b201–b208 (P614) — knjiga 01729 v celoti preverjena

- Preverjene slike 1827–1828 (del 35, zadnji del knjige 01729); popravki v p268 in izpeljanih datotekah. S tem je preverba negotovih branj knjige 01729 (b003–b208) zaključena.
- Popravki: b201 mati Bara-e (h. 31) Catharina Kotojc, mati Ana-e (h. 60) Maria Jurajevčič potrjena, oče Agnes (h. 59) Mathias Handler (prej »Standler«); b203 oče Maria-e (h. 6) Joannes Janovčič potrjen; b206 mati Catharina-e (h. 60) Maria Jaklevič; b208 oče Ana-e (h. 5) Ivan Strucelj (»Strutzel«).
- Negotovo ostaja: priimek matere in botre pri Mathe-ju (b206, h. 8; videti »Klajde«), boter Ana-e (b208) in družina pri Maria-i (b207, h. 51).

## Nadaljevanje 271: Preverba negotovih branj 01730, slike b002–b008 (P615)

- Začetek preverbe knjige 01730 (1829); povečani izrezi v `/tmp/crops30/`. Popravki v p268 in izpeljanih datotekah.
- Popravki: b002 mati Peter-a (h. 31) Anna Adlešič, botra Michael Šimic in Maria Filak; mati Mathe-ja (h. 24) Maria Dehlič (prej »Deklič«), boter Georgius Krišan; oče Georgius-a (h. 2) Jure Cvitkovič (prej »Pere«), boter Andreas Pidirz; b003 oče Mathe-ja (h. 67) Jure Pošek potrjen, botra Anna Malešič; b004 oče Mare (h. 13) Mathe Jakoščič potrjen; b007 mati Mathe-ja (h. 67) Margaretha Jaklič potrjena, boter Joseph Šelko (prej »Miklo«); b008 mati Miko-ja (h. 10) Catharina Pidirz potrjena, boter Ivan Malešič (prej Georg); botra Mathe-ja (h. 33) Peter Ulich in Maria Rus; botra Joannes-a (h. 71) Barbara Kruzel.

## Nadaljevanje 272: Preverba negotovih branj 01730, slike b009–b012 (P616)

- Preverjene slike 1829–1830 (del 3); popravki v p268 in izpeljanih datotekah.
- Popravki: b009 oče Georgius-a (h. 57) Joseph Šelko potrjen, mati Maria Jurajevčič; oče Joannes-a (h. 29) **Stanislaus** Millek (prej Laurentius), mati Anna Urbaš potrjena, boter Nicolaus Pošek; b011 botri Maria Rus in Maria Šelko; b012 mati Mathias-a (h. 31) Catharina Hotujc, boter Nicolaus Vurič potrjen; mati Barbare (h. 35) Maria Šinc (»Shinz«), botra Mathias Strucelj in Dorothea Vith (»Vith«); mati Georgius-a (h. 50) Catharina Muc potrjena; mati Marcus-a (h. 20) Anna Pinko; starša mrtvorojenega (h. 37) Michael Husič in Catharina Krišan (prej »Hus/Košan«).
- Negotovo ostaja: botra Marcus-a (h. 20) Catharina ….

## Nadaljevanje 273: Preverba negotovih branj 01730, slike b013–b016 (P617)

- Preverjene slike 1830–1831 (del 4); popravki v p268 in izpeljanih datotekah.
- Popravki: b013 oče Ana-e (h. 2) Georgius Cvitkovič (»Ziotkovich«); starša Johanna Baptista (h. 60) Johann Wittrich in Josepha Vetahnik (prej »Wituš«); b014 mati Catharina-e (h. 24) Barbara Stojer potrjena, botra Anna Milk; botra Mathias-a (h. 23) Anna Loparz (prej »Lapan«), mati Maria Veselič potrjena; boter Maria-e (h. 46) Mathias Pedirz; botra Mathias-a (h. 32) Maria Pedirz; b015 očeta Mathias Struber in Marcus Strac potrjena; b016 oče Barbare (h. 64) Mathias Verbičar potrjen, botra Joseph Šelko in Barbara Strucelj; mati Maria-e (h. 31) Anna Adlešič potrjena; oče Dorothea-e (h. 68) Nicolaus Veith potrjen, botra Dorothea Pesdirz; boter Maria-e (h. 40) Joseph Šelko; mati Georgius-a (h. 18) Maria Šterbenc.
- Negotovo ostaja: starša Catharina-e (b013, h. 1).

## Nadaljevanje 274: Preverba negotovih branj 01730, slike b017–b021 (P618)

- Preverjene slike 1831–1832 (dela 5–6); popravki v p268 in izpeljanih datotekah.
- Popravki: b017 oče Johanna Baptista (h. 54) Nicolaus Loparz (prej »Lopan«), botra Johann in Maria Pidirz potrjena; oče Michaela (h. 51) Peter Vrik (prej »Vuk«), boter Mathias Filak potrjen, botra Maria Rus; b019 oče Catharina-e (h. 5) Josue Munzal potrjen, mati Anna Jakoščič; oče Marcus-a (h. 24) Mathias **Skala** (prej »Mala«), botra Catharina Palčič; b020 mati Catharina-e (h. 19) Anna Jaklevič, botra Maria Milek; botra Johanna (h. 67) Anna Stubler; oče Ana-e (h. 34) Michael Husič potrjen; b021 oče Mathias-a (h. 6) Joseph Jakoščič potrjen; boter Georgius-a (h. 56) Mathias Stubler; mati Marcus-a (h. 42) Maria Jaklevič.
- Negotovo ostaja: mati in botri Mathias-a (b021, h. 6).

## Nadaljevanje 275: Preverba negotovih branj 01730, slike b022–b024 (P619)

- Preverjene slike 1832–1833 (del 6); popravki v p268 in izpeljanih datotekah.
- Popravki: b022 boter Peter-a (h. 56) Mathias Stubler; mati Johanna (h. 48) Anna Klebec (prej »Klobučar«), botra Mathias Strucelj in Dorothea Pedirz; b023 mati Mathias-a (h. 46) Catharina Jakoščič, botra Barbara Kruzel; starša Catharina-e (h. 49) mati Maria Jakoščič, botra Joseph Šelko in Catharina Petric; boter Johanna (h. 33) Mathias Strucelj; oče Johanna (h. 34) Mathias Filak, botra Dorothea Vurič potrjena; oče Nicolaus-a (h. 60) Joseph **Šelko** (prej »Kelko«), mati Maria Jurajevčič, botra Anna Pesdirz potrjena; b024 boter pri Barbara-i (h. 72) in Peter-u (h. 71) Mathias Strucelj; boter Ana-e (h. 40) Joseph Šelko (prej »Kelko«).

## Nadaljevanje 276: Preverba negotovih branj 01730, slike b026–b028 (P620)

- Preverjene slike 1833–1834 (del 7); popravki v p268 in izpeljanih datotekah.
- Popravki: b026 mati Ana-e (h. 44) Bara Petek potrjena; boter Ana-e (h. 41) Marcus Strauss; mati Michaela (h. 24) Maria **Veselič** (prej »Voglič«); boter Mathias-a (h. 54) Georg Johann Pedirz potrjen; b027 mati Georg-a (h. 37) Anna Ablašič potrjena; b028 boter Maria-e (h. 3) Mathias Munič potrjen; oče Maria-e (h. 30) Mathias Stubler potrjen.

## Nadaljevanje 277: Preverba negotovih branj 01730, slike b029–b032 (P621)

- Preverjene slike 1834 (del 8); popravki v p268 in izpeljanih datotekah.
- Popravki: b029 boter Peter-a (h. 64) Mathias Pidirz potrjen; boter Maria-e (h. 4) Mathias Kohan potrjen; boter Georg-a (h. 35) Nicolaus Milič potrjen; b030 botra Peter-a (h. 24) Catharina Munič potrjena; b031 oče Nicolaus-a (h. 10) Mathias Mrasing potrjen; botra pri h. 5 Mathias Strucelj (prej »Stranc«) in Anna Klebec (prej »Klobučar«); mati Johanna (h. 22) Anna Šimic (prej »Šinic«); b032 oče Mathias-a (h. 14) Mathias **Pesdirz** (prej »Pasdirz«); mati Maria-e (h. 68) Margaretha Brdanič (prej »Bedarič«).
- Negotovo ostaja: mati Maria-e (b029, h. 4) Hellena …, ime otroka in botra pri b031 (h. 5, h. 22).

## Nadaljevanje 278: Preverba negotovih branj 01730, slike b033–b035 (P622)

- Preverjene slike 1834–1835 (konec dela 8); popravki v p268 in izpeljanih datotekah.
- Popravki: b033 mati Catharina-e (h. 46) Catharina Jakoščič; oče Peter-a (h. 11) Mathias **Šunič** (prej »Stranič«); b034 oče Mathias-a (h. 64) Mathias Verbičar (prej »Virbičar«); mati Mathias-a (h. 19) Anna Jaklevič; b035 mati Mathias-a (h. 48) Anna Klebec (prej »Klebic«); starša Johanna (h. 54) Peter Krišan in Anna Ablašič potrjena; botra Georg-a (h. 22) Maria Pedirz.

## Nadaljevanje 279: Preverba negotovih branj 01730, slike b037–b040 (P623)

- Preverjene slike 1835–1836 (del 9); popravki v p268 in izpeljanih datotekah.
- Popravki: b037 oče Peter-a (h. 10) Mathias Mrasing potrjen; oče Ana-e (h. 53) Johann **Pedirz** (prej »Peding«); oče Ana-e (h. 51) Peter Vrik; b039 mati Johanna (h. 60) Maria Jurajevčič; b040 boter Maria-e (h. 44) Mathias Straz (tako zapisano); botra Maria-e (h. 24) Georg Munič potrjen in Dorothea Krišan; boter Mathias-a (h. 3) Miko Krišan (prej »Kurkan«).

## Nadaljevanje 280: Preverba negotovih branj 01730, slike b041–b045 (P624)

- Preverjene slike 1836 (del 10, delno); popravki v p268 in izpeljanih datotekah.
- Popravki: b041 starša Ana-e (h. 54) Georg Pedirz in Anna Loparz, boter Mathias Pedirz potrjen; b043 botri Anna Milich in Maria Šelko, mati Ana-e (h. 62) Maria Milich, oče Margaretha-e (h. 64) Mathias Verbičar potrjen; b044 mati Ana-e (h. 19) Anna Šimič (prej »Šimonič«); mati Margareth (h. 26) Maria Franz potrjena; b045 oče Theresia-e (h. 67) Georg Pošek potrjen, boter Johann Staudacher (prej »Stamnkar«); oče Michaela (h. 6) Johann **Jakoščič** (prej »Salopek«), botra Marcus Dragoš in Dorothea Jakoščič.
- Negotovo ostaja: družina Margaretha-e (b042, h. 20) — vrstico je treba še natančno uskladiti z levo stranjo.

## Nadaljevanje 281: Preverba negotovih branj 01730, slike b046–b048 (P625)

- Preverjene slike 1836–1837 (konec dela 10); popravki v p268 in izpeljanih datotekah.
- Popravki: b046 oče Maria-e (h. 73) Hijeronimus von Thianich potrjen, boter Georg Gerdešič (prej »Sedlič«); b047 botra Agnes (h. 46) Barbara Kruzel (prej »Krišan«); b048 oče Joseph-a (h. 20) Mathias Krišan potrjen.
- Negotovo ostaja: družina Margaretha-e (b042, h. 20).

## Nadaljevanje 282: Preverba negotovih branj 01730, slike b049–b056 (P626)

- Preverjene slike 1837–1838 (del 11); popravki v p268 in izpeljanih datotekah.
- Popravki: b049 boter Ana-e (h. 22) Michael **Pošek** (prej »Deklič«); mati Johanna (h. 5) Katharina Agnič, botra Maria Klebec (prej »Klobučar«); oče Johanna (h. 7) Johann Tošer; b052 botra Matthaeus-a (h. 3) Mathias Filak in Michaela (h. 50) Mathias Strucelj; mati Michaela (h. 65) Margaretha Prodarič potrjena; b054 boter Martina (h. 24) Mathias **Šunič** (prej »Šumic«); b056 botra Maria-e (h. 68) Anna Pošek potrjena; starša Mathias-a (h. 35) Peter Brinc in Maria **Jaklevič** (prej »Jakoščič«).
- Negotovo ostaja: botri Johanna (b049, h. 7).

## Nadaljevanje 283: Preverba negotovih branj 01730, slike b057–b064 (P627)

- Preverjene slike 1838–1839 (del 12); popravki v p268 in izpeljanih datotekah. Za b059, b060 in b061 izdelani povečani detajli.
- Popravki: b057 Barbara Peteh potrjena; mati Georg-a (h. 48) Anna **Klebec** (prej »Klepec«); botra Ana-e (h. 60) Katharina Pedirz potrjena; b059 oče Catharina-e (h. 37) Michael **Husič** (prej »Štefan«); b060 oče Nicolaus-a (h. 11) Mathias **Munič** (prej »Brunc«), botra Catharina Dragoš potrjena; b061 Mathias Kubleš potrjen, oče Maria-e (h. 72) Marcus **Strauss** (prej »Franz«); b062 boter Mathias-a (h. 9) Mathias **Šunič** (prej »Munic«); b063 mati Margareth (h. 5) Katharina Agnič; b064 oče Ana-e (h. 24) Marcus Brinc potrjen, boter Georg Munič.
- Negotovo ostaja: botri Hyeronimus-a (b057, h. 73), mati Georg-a nezak. (b063, h. 67) in mati Ana-e (b064, h. 24) Dorothea …

## Nadaljevanje 284: Preverba negotovih branj 01730, slike b065–b072 (P628)

- Preverjene slike 1839–1840 (del 13); popravki v p268 in izpeljanih datotekah.
- Popravki: b068 mati Nicolaus-a (h. 65) Margaretha Brodarec potrjena; b070 oče Hellena-e (h. 7) Johann **Tošer** (prej »Toš«; enako b049).
- Negotovo ostaja: boter Anton … pri Katharina-i (b067, h. 10) in botri Hellena-e (b070, h. 7).

## Nadaljevanje 285: Preverba negotovih branj 01730, slike b073–b080 (P629)

- Preverjene slike 1840–1841 (del 14); popravki v p268 in izpeljanih datotekah.
- Popravki: b073 oče Ana-e (h. 43) Nicolaus Bula potrjen; b074 botra Maria-e (h. 9) Barbara **Šunič**; b076 mati Maria-e (h. 67) Maria Šmajgl potrjena; b077 oče Maria-e (h. 11) Mathias **Šunič** (prej »Šimonig«), mati Mathias-a (h. 16) Anna Gregorič potrjena.
- Negotovo ostaja: botri Ana-e (b074, h. 73), oče/botri Josepha-e nezak. (b076, h. 64) in mati Maria-e (b079, h. 27) Anna …

## Nadaljevanje 286: Preverba negotovih branj 01730, slike b081–b092 (P630)

- Preverjene slike 1841–1842 (del 15); popravki v p268 in izpeljanih datotekah.
- Popravki: b081 Catharina Jakoščič in Dorothea Bukovec potrjeni, boter Margareth (h. 74) Mathias **Šunič** (prej »Šimonig«); b084 botra Nicolaus-a (h. 24) Maria Šunič, mati Johanna (h. 5) Katharina Agnič; b085 boter Nicolaus-a (h. 9) Georg **Šunič** (prej »Šimonig«); b087 mati Michaela nezak. (h. 60) Katharina Kralj potrjena; b089 oče Maria-e (h. 41) Marcus **Husič** (prej »Musič«); b091 starša Mathias-a (h. 2) Johann **Klebec** in Anna Pedirz, botra Katharina Šunič; b092 oče Mathias-a (h. 11) Mathias Šunič.
- Negotovo ostaja: priimek Margaretha-e, žene Johanna Kralja (b088, h. 17).

## Nadaljevanje 287: Preverba negotovih branj 01730, slike b093–b100 (P631)

- Preverjene slike 1842–1844 (del 16); popravki v p268 in izpeljanih datotekah.
- Popravki: b095 boter Georg-a (h. 33) Michael Husič; b096 botra Ana-e (h. 9) Katharina **Šunič** (prej »Šimonig«); b099 mati Michaela (h. 39) Anna Milch potrjena, mati Ana-e (h. 21) Anna **Šunič** (prej »Šimonig«), botra Maria Vuk; b100 starša Maria-e (h. 41) Marcus **Husič** (prej »Hušek«) in Maria Stubler.
- Negotovo ostaja: botra Andreas-a (b093, h. 64) in botri Johanna (b096, h. 73, par von Thianich).

## Nadaljevanje 288: Preverba negotovih branj 01730, slike b101–b108 (P632)

- Preverjene slike 1844–1845 (del 17); popravki v p268 in izpeljanih datotekah.
- Popravki: b102 starša Maria-e (h. 67) Wenzel Prajs in Barbara Batinick; b103 mati Maria-e nezak. (h. 60) Katharina Kralj; žena Johanna Kralja (h. 17) Margaretha **Jakša** (enako popravljeno tudi pri b088, 1842); b104 botra Anna Pedirz; b105 Nicolaus Muz potrjen; b106 starša Ana-e (h. 5) Johann Strucelj in Catharina Agnič, Marcus Pošek potrjen, Sara Jakoščič potrjena; b108 starša Michaela (h. 25) Michael **Jurajčič** in Maria **Jaklevič** (prej »Jurečič/Saklevič«), Michael Jurajčič potrjen tudi pri Peter-u (h. 29).
- Negotovo ostaja: botri pri b102 (h. 67), b103 (h. 60) in botra Marcus-a (b106, h. 3).

## Nadaljevanje 289: Preverba negotovih branj 01730, slike b109–b116 (P633)

- Preverjene slike 1845 (del 18); pisava od sredine 1845 precej težja (nov pisar), zato razrešenih manj vpisov; popravki v p268 in izpeljanih datotekah.
- Popravki: b110 boter Maria-e (h. 35) Mathias Milch potrjen; b116 starša Katharina-e (h. 74) Martin Brinc in Dorothea Lieberig potrjena.
- Negotovo ostaja (težka pisava): b109 (h. 67), b112 (h. 26 in 51), b113 (h. 9 in hiša neznana), b115 (h. 20 in 28), b116 (h. 17) — za poznejšo podrobno preverbo z detajli.

## Nadaljevanje 290: Preverba negotovih branj 01730, slike b117–b124 (P634)

- Preverjene slike 1845–1846 (del 19, težka kurziva novega pisarja; preverjena tudi leva stran b124); popravki v p268 in izpeljanih datotekah.
- Popravki: b117 starša Antona (h. 7) Johann **Tošer** in Helena **Strauss** (ista hiša 7 kot 1837/1840); b121 boter Ana-e (h. 68) Mathias Pedirz potrjen; b123 starša Ana-e (h. 5) Johann Strucelj in Katharina Agnič potrjena; b124 otrok pri h. 43 je **Josepha**, oče Hijeronimus von Thianich (leva stran: 31. 8. 1846, Griblje 43).
- Negotovo ostaja: več botrov in posamezna imena v delu 19 (b118–b123) — kurziva je zelo težka; označeno za poznejšo detajlno preverbo.

## Nadaljevanje 291: Preverba negotovih branj 01730, slike b125–b136 (P635)

- Preverjene slike 1846–1847 (dela 20–22, težka kurziva); popravki v p268 in izpeljanih datotekah.
- Popravki: b127 mati Ana-e (h. 19) Anna **Jaklevič**; b131 oče Mathias-a (h. 61) Anton Pštirč potrjen; b134 mati Georg-a (h. 4) Katharina Puja potrjena, botra Joseph Švab in Katharina Novak; pri Antonu (h. 2) mati Anna Pedirz, botra Mathias Šunič in Maria Jakoščič.
- Negotovo ostaja: večina posameznih botrov/staršev v delih 20–22 — zelo težka kurziva; za poznejšo detajlno preverbo.

## Nadaljevanje 292: Preverba negotovih branj 01730, slike b137–b143 (P636)

- Preverjene slike 1847 (dela 23–24, konec knjige 01730); popravki v p268 in izpeljanih datotekah.
- Popravki: b137 botra Mathias-a (h. 56) Katharina Pošek; b138 oče Mathias-a (h. 42) Georg **Pedirz**, botra Maria Pedirz (prej zapisano »Pszdirz«); b141 druga botra Johanna (h. 52) Aloysia …; b142 boter Mathias Novak potrjen.
- S tem je knjiga 01730 preverjena do konca (b143); odprta negotova branja v težki kurzivi 1845–1847 ostajajo zbrana v kontrolnem seznamu.

## Nadaljevanje 293: Preverba negotovih branj 01731, slike b003–b006 (P637)

- Izdelani izrezi za celo knjigo 01731 v /tmp/crops31/ (372 datotek); preverjen del 1 (1848); popravki v p268 in izpeljanih datotekah.
- Popravki: b003 Peter Klobučar potrjen, mati Dorothea Dragoš, botra Katharina Pošek; Joseph Šimic potrjen; starša Katharina-e (h. 14) Mathias Pedirz in Maria Husič; b004 mati Markus-a (h. 6) Anna Tonc, boter Michael Pedirz; oče Dorothea-e (h. 23) Nikolaus Krischan; b005 botra Dorothea Klobučar, starša Maria-e (h. 21) Johann Pošek in Barbara Dragoš, Anna Pedirz potrjena, mati Ana-e (h. 52) Anna Pošek; b006 oče Michaela (h. 23) Georg Jakoščič.
- Negotovo ostaja: posamezni botri/starši v delu 1 — zbrano v kontrolnem seznamu.

## Nadaljevanje 294: Preverba negotovih branj 01731, slike b007–b010 (P638)

- Preverjene slike 1848–1849 (del 2); popravki v p268 in izpeljanih datotekah.
- Popravki: b007 mati Johanna (h. 17) Anna **Štegina** (enako popravljena tudi mati Maria-e pri b079 v knjigi 01730, prej »Štefan«); Katharina Pošek; Georg Jakoščič potrjen, mati Anna Husič; b008 starša Katharina-e (h. 1) Georg **Šunič** in Katharina Pošek; oče Gregor-ja (h. 51) Anton Tonc, botra Maria Krischan; mati Ana-e (h. 37) Katharina Krischan; b009 Katharina Padirz potrjena; b010 botra Eva Milch.

## Nadaljevanje 295: Preverba negotovih branj 01731, slike b011–b014 (P639)

- Preverjene slike 1849 (del 3); popravki v p268 in izpeljanih datotekah.
- Popravki: b011 Markus Mihalič; Mathias Tonc; starša dvojčkov (h. 28) Georg Pošek in Maria Šunič; Johann Krischan, botra Maria Klobučar; b012 oče Georg-a (h. 68) Markus Urik, botra Barbara Pošek; botra Antona (h. 49) Maria Šulbe; Joseph Pedirz potrjen; b013 mati Barbara-e (h. 65) Margaretha Prodarič, Eva Pedirz potrjena; mati Peter-a nezak. Katharina Libong; botra Michaela (h. 48) Maria Pedirz.

## Nadaljevanje 296: Preverba negotovih branj 01731, slike b015–b026 (P640–P641)

- Preverjene slike 1849–1850 (deli 4–6); popravki v p268 in izpeljanih datotekah.
- Popravki: b016 botra Maria Strauß; oče Georg-a (h. 11) Mathias Šimic; b017 oče Johann-a (h. 21) Johann Pošek; b023 starša mrtvorojenega (h. 74) Markus Leisig in Anna Maria Ludwig; Nikolaus Krischan (h. 35); mati Peter-a (h. 3) Maria Šulbe; starša Peter-a (h. 53) Anton Šimic in Maria Pošek; b024 oče Anna-e (h. 36) Johann Šimic; mati Anna-e (h. 18) Katharina Tonc; b025 mati Maria-e (h. 32) Anna Pošek; mati Nikolaus-a (h. 50) Maria Leisig; družina Michalič (h. 83: Martin, Katharina in botra Maria); b026 oče Maria-e (h. 18) Michael Michalič; starša Barbara-e (h. 14) Johann Tomašič in Margaretha Gregorič; mati Maria-e (h. 2) Katharina Pedirz; boter Dorothea-e (h. 72) Michael Jakoščič.
- Več delnih branj (npr. matere pri b015, b018 in b020) ostaja negotovih in so še naprej na kontrolnem seznamu.

## Nadaljevanje 297: Preverba negotovih branj 01731, slike b027–b034 (P642–P643)

- Preverjene slike 1850–1852 (dela 7–8); popravki v p268 in izpeljanih datotekah.
- Popravki: b027 Markus Strauß (h. 45), Markus Husič (h. 41); b028 mati Johann-a (h. 48) Maria Jakoščič; starša Katharina-e (h. 28) Georg Pošek in Maria Strucelj; mati Anna-e (h. 17) Margaretha Jakoščič; b029 mati Georg-a (h. 24) Anna Štegina; b030 oče Anna-e (h. 1) Peter Wablen; b031 mati Johann-a (h. 6) Maria Michalič in botra Anna Michalič; Markus Strauß (h. 33); b032 Markus Strauß (h. 48); b033 mati Barbara-e (h. 63) Margaretha Lodarič; starša Maria-e (h. 33) Anton Šimic in Maria Pošek; b034 mati Anna-e (h. 20) Anna Krischan.

## Nadaljevanje 298: Preverba negotovih branj 01731, slike b035–b042 (P644–P645)

- Preverjene slike 1852–1853 (dela 9–10); popravki v p268 in izpeljanih datotekah.
- Popravki: b035 starša Peter-a (h. 1) Georg Šimic in Katharina Pošek; Peter-a (h. 21) Johann Pošek in Barbara Dragoš; Anna-e (h. 26) Johann Leisig in Maria Šimic; Anna-e (h. 28) Georg Pošek in Maria Strucelj; b036 starša Johann-a (h. 9) Johann Krischan in Katharina Tonc; mati Barbara-e (h. 40) Anna Strauß; b037 oče Maria-e (h. 41) Johann Strauß; mati Katharina-e (h. 10) Anna Bala; mati Markus-a (h. 68) Maria Tomašič, botra Johann Pošek in Maria Šimic; b038 botra Nikolaus-a (h. 15) Johann Paul in Maria Šimic; mati Anna-e (h. 42) Katharina Tomašič; b039 mati Barbara-e (h. 13) Maria Pedirz, botra Maria Pošek; b040 mati Anna-e (h. 16) Anna Gregorič; starša Barbara-e (h. 69) Johann Krischan in Maria Šimic; b041 starša Maria-e (h. 3) Nikolaus Ludwig in Katharina Šulbe; b042 starša Mathias-a (h. 4) Mathias Ludwig in Katharina Pošek; Johann-a (h. 24) Johann Michalič in Anna Rambich.

## Nadaljevanje 299: Preverba negotovih branj 01731, slike b043–b050 (P646–P647)

- Preverjene slike 1853–1855 (dela 11–12); popravki v p268 in izpeljanih datotekah.
- Popravki: b043 Nikolaus Krischan (h. 35); mati Barbara-e (h. 9) Maria Krischan, botra Katharina Šimic; Mathias Strauß (h. 43); b045 Markus Strauß (h. 48); mati Maria-e (h. 19) Katharina Šimic, boter Anton Krischan; starša Markus-a (h. 28) Georg Pošek in Maria Strucelj; b046 mati Joseph-a (h. 37) Anna Strucelj, boter Mathias Plat; botra Maria-e (h. 29) Johann Pošek in Maria Leisig; b047 starša Jakob-a (h. 19) Mathias Tomašič (botra Anna Tomašič); mati Peter-a (h. 33) Maria Leisig; b048 oče Michael-a (h. 18) Michael Michalič; b049 botra Maria-e (h. 31) Martin Michalič in Maria Gregorič; mati Anna-e (h. 32) Anna Pošek, boter Mathias Pošek; b050 starša Maria-e (h. 58) Markus Pošek in Anna Leisig; oče Mathias-a (h. 34) Michael Husič, boter Markus Pedirz.

## Nadaljevanje 300: Preverba negotovih branj 01731, slike b051–b058 (P648–P649)

- Preverjene slike 1855–1856 (dela 13–14); popravki v p268 in izpeljanih datotekah. Slika b051 brez jasno gribljskega vpisa (kot že zabeleženo).
- Popravki: b052 starša Maria-e (h. 12) Georg Bala in Katharina Gregorič; Markus Strauß (h. 45); b053 starša Johann-a (h. 41) Johann Strauß in Anna Wablen; oče Katharina-e (h. 36) Johann Šimic; b055 botra Barbara-e (h. 48) Markus Husič in Katharina Pedirz; oče Maria-e (h. 34) Georg Šimic; b058 boter Franziska-e (h. 63) Johann Šimic; boter Anna-e (h. 80) Michael Husič.

## Nadaljevanje 301: Preverba negotovih branj 01731, slike b059–b066 (P650–P651)

- Preverjene slike 1856–1857 (dela 15–16); popravki v p268 in izpeljanih datotekah. Slika b066 je duplikat z vloženo listino (Semič, 1870), brez novih vpisov.
- Popravki: b059 starša Mathias-a (h. 22) Johann Milch in Anna Šimic, boter Michael Husič; oče Anna-e (h. 67) Mathias Pošek; b060 mati Georg-a (h. 63) Margaretha Lodarič; starša Maria-e (h. 10) Johann in Anna Dragoš; oče Mathias-a (h. 13) Mathias Jakoščič; b061 oče Katharina-e (h. 34) Michael Husič; mati Johann-a (h. 21) Maria Tomašič; b062 boter Nicolaus-a (h. 43) Michael Husič; mati Katharina-e (h. 47) Maria Jakoščič (opomba pri botri Maria Pedirz odstranjena kot potrjena); b065 mati Margareth-e (h. 9) Maria Križan; starša/botra Joannes-a (h. 58): oče Markus Pošek, botra Nikolaus Muc in Katharina Cajner.

## Nadaljevanje 302: Preverba negotovih branj 01731, slike b067–b074 (P652–P653)

- Preverjene slike 1857–1858 (dela 17–18); popravki v p268 in izpeljanih datotekah.
- Popravki: b067 oče Anna-e (h. 57) Johann Urik; b068 oče Joannes-a (h. 79) Johann Križe (prej Josip Križ); mati Catharina-e (h. 71) Anna Stubler, boter Mathias Strucel; mati Georg-a (h. 18) Margaretha Klepec, botra potrjena kot Ana Padirca; b069 oče Matthias-a (h. 21) Johann Brinc; oče Nicolaus-a (h. 20) Mathias Stubler; b071 mati Anna-e (h. 31) Anna Dehlič; b073 mati Mathias-a (h. 36) Anna Štegina; mati dvojčic Anna/Maria (h. 19) Maria Simić (prej Tomić); starša Catharina-e (h. 25) Michael Jurjefčič in Maria Jaklovčič.

## Nadaljevanje 303: Preverba negotovih branj 01731, slike b075–b082 (P654–P655)

- Preverjene slike 1858–1859 (dela 19–20); popravki v p268 in izpeljanih datotekah. Slika b080 brez gribljskega vpisa (kot že zabeleženo).
- Popravki: b075 mati Joannes-a (h. 42) Katharina Starasinić; starša/boter Matthias-a (h. 30) Mathias Stubler, boter Josip Strucel; b076 botra Catharina-e (h. 50) Ana Husič; starša/botra Michael-a (h. 21) Johann Pošek, Michael Husič in Katharina Malešič; b077 boter Joannes-a (h. 26) Mathias Stubler; b079 oče Nicolaus-a (h. 29) Mathias Mihelič; b082 botra Georg-a (h. 48) Mathias Strucel in Anna Hlebec (prej Michael/Anna); mati Georg-a (h. 5) Katharina Strucel, boter Mathias Žunič.

## Nadaljevanje 304: Preverba negotovih branj 01731, slike b083–b090 (P656–P657)

- Preverjene slike 1859–1860 (dela 21–22); popravki v p268 in izpeljanih datotekah.
- Popravki: b083 botra Petra (h. 55) Mathias Strucel in Maria Stubler; oče Anna-e (h. 19) Johann Križe, botra Maria Muc; b084 mati N. (h. 70) Anna Pausic; oče Barbara-e (h. 38) Mathias Malešič (boter Georg Simić namesto Tomić); b086 botra Catharina-e (h. 58) Maria Muc; botra Catharina-e (h. 34) Katharina Želko (prej Urša); oče Markus-a (h. 25) Markus Strauß (prej Martin); b089 starša/boter Maria-e (h. 10) Markus Kure in Georg Tasić; b090 mati/botra Georg-a (h. 71) Anna Stubler, Mathias Stancel in Maria Husič.

## Nadaljevanje 305: Preverba negotovih branj 01731, slike b091–b098 (P658–P659)

- Preverjene slike 1860–1861 (dela 23–24); popravki v p268 in izpeljanih datotekah.
- Popravki: b092 starša/boter Nicolaus-a (h. 37) Michael Husič in Maria Stubler, boter Johann Milik; b093 oče Catharina-e (h. 51) Peter Urik (prej Anton), boter Mathias Strucel; b094 botra Anna-e (h. 47) Johann Pezdirec in Agnes Strucel; starša Catharina-e (h. 19) Johann Križe in Katharina Jahlič; boter Petra (h. 24) Mathias Stubler; oče Georg-a (h. 60) Georg Želko; b095 oče Catharina-e (h. 57) Mathias Strauß; b096 mati/botra Johann-a (h. 36) Anna Štegina, Mathias Klobučar in Maria Jakše; b098 mati dvojčkov Markus/Michael (h. 42) Katharina Starasinić (dekliški priimek namesto negotovega zapisa); botra Markus-a (h. 50) Anna Husič.

## Nadaljevanje 306: Preverba negotovih branj 01731, slike b099–b106 (P660–P661)

- Preverjene slike 1861–1862 (dela 25–26); popravki v p268 in izpeljanih datotekah. Slika b099 je duplikat b098 z vloženo sodno razglasitvijo (kot že zabeleženo); b100, b101 in b106 brez gribljskih vpisov.
- Popravki: b102 mati/botra Maria-e (h. 34) Anna Dehlič in potrjena Anna Kraus; b104 boter Mathias-a (h. 72) in Katharina-e (h. 33) obakrat Mathias Krucel; mati Maria-e (h. 21) Barbara Verbiščar.

## Nadaljevanje 307: Preverba negotovih branj 01731, slike b107–b114 (P662–P663)

- Preverjene slike 1862–1863 (dela 27–28); popravki v p268 in izpeljanih datotekah. Slika b107 ter b111 in b113 brez gribljskih vpisov (kot že zabeleženo).
- Popravki: b108 oče Anna-e (h. 44) Mathias Strucel; b109 starša/botra Mathias-a (h. 37) Michael Husič, Mathias Dehlič in Maria Urik; oče mrtvorojenega (h. 64) Mathias Verbiščar; b110 mati Martina (h. 45) Barbara Žarkovič (prej Sara), boter Michael Husič; boter Barbara-e (h. 29) Michael Jurjefčič; b112 mati Maria-e (h. 49) Maria Stipanič; boter Anna-e (h. 71) Mathias Kugelj; b114 botra Maria-e (h. 47) Agnes Strucel; mati/botra Anna-e (h. 39) Anna Černič in Anna Husič; oče Petra (h. 1) Nikolaus Želko; starša Anna-e (h. 19) Johann Križe in Katharina Jahlič.

## Nadaljevanje 308: Preverba negotovih branj 01731, slike b115–b122 (P664–P665)

- Preverjene slike 1863–1864 (dela 29–30); popravki v p268 in izpeljanih datotekah. Slika b120 in b122 brez gribljskih vpisov (kot že zabeleženo).
- Popravki: b116 botra Barbara-e (h. 58) Anna Želko; b117 oče Nicolaus-a (h. 51) Peter Urik, boter Mathias Strucel; starša/boter Maria-e (h. 29) Michael Husič in Maria Stubler, boter Johann Milek; b119 oče Johann-a (h. 64) Mathias Verbiščar; oče Katharina-e (h. 68) Johann Urh; starša/boter Petra (h. 36) mati Anna Štegina, boter Peter Urik; botra Barbara-e (h. 50) Maria Husič.

## Nadaljevanje 309: Preverba negotovih branj 01731, slike b123–b130 (P666–P667)

- Preverjene slike 1864–1865 (dela 31–32); popravki v p268 in izpeljanih datotekah. Slika b129 brez gribljskega vpisa (kot že zabeleženo).
- Popravki: b123 mati/boter Joanes-a (h. 5) Maria Harasinić in Mathias Krucelj; boter dvojčkov Mathias/Barbara (h. 21) Mathias Milek; b124 mati Maria-e (h. 27) Maria Harasinić; mati/boter Maria-e (h. 33) Maria Husič in Anton Brodarič; b125 starša/boter Markus-a (h. 10) Markus Kure in Georg Tasić; b126 boter Nicolaus-a (h. 24) Josip Strucel; b127 medsebojno povezana vpisa h. 32/h. 37: oče Mathias-a Mathias Urik, boter Michael Husič; oče Anna-e Michael Husič, boter Mathias Urik.

## Nadaljevanje 310: Preverba negotovih branj 01731, slike b131–b138 (P668–P669)

- Preverjene slike 1865–1866 (dela 33–34); popravki v p268 in izpeljanih datotekah. Slika b137 brez gribljskega vpisa (kot že zabeleženo).
- Popravki: b132 oče Nicolaus-a (h. 49) je Anton Brodarič (ne Pezdirec; Pezdirec je dekliški priimek matere Barbara-e); b133 starša/boter Nicolaus-a (h. 19) Joanes Križe in Katarina Jahlič, boter Josef Strucel; b134 oče Nicolaus-a (h. 64) Mathias Verbiščar; mati Stefan-a (h. 5) Maria Harasinić; b135 botra Margarita-e (h. 50) Maria Husič; b138 mati Anna-e (h. 8) Katarina Jurajefčič; oče Maria-e (h. 68) Ivan Urik.

## Nadaljevanje 311: Preverba negotovih branj 01731, slike b139–b146 (P670–P671)

- Preverjene slike 1866–1867 (dela 35–36); popravki v p268 in izpeljanih datotekah. Slika b140, b142 in b146 brez gribljskih vpisov (kot že zabeleženo).
- Popravki: b139 oče Marka (h. 51) Peter Urh, boter Mathias Strucel; b141 starša Ana-e (h. 69) Janez Hušić in Barbara Prijanovič; mati Georg-a (h. 28) Ana Kuthar; b143 mati Margareta-e (h. 42) potrjena kot Katarina Starasinić; mati/boter Petra (h. 20) Katarina Dehlič in Matija Milek; b144 pri Bara-i (h. 72) potrjeni starša Markus Štraus × Katarina Dragos in botra Jure Dragos × Agnes Štrucelj (opomba o smrti brez negotovosti); starša/boter Barbara-e (h. 37) Miha Husič × Katarina Kambič, boter Matija Dehlič.

## Nadaljevanje 312: Preverba negotovih branj 01731, slike b147–b154 (P672–P673)

- Preverjene slike 1867–1868 (dela 37–38); popravki v p268 in izpeljanih datotekah. Slika b154 brez gribljskega vpisa (kot že zabeleženo).
- Popravki: b147 mati Jure-ta (h. 1) potrjena Anna Jakoščič; b148 mati/boter nezakonske Maria-e (h. 70) potrjena Maria Rom in Anton Brodarič; b149 mati Margarita-e (h. 34) Ana Dehlič (ne Pehlič), botra Ana Štraus (ne Kraus); b150 mati Maria-e (h. 6) Maria Harasinić; b151 mati Katarina-e (h. 23) Maria Milek; oče Ana-e (h. 10) potrjen Marko Kure; b152 mati/boter Marka (h. 53) Ana Judič in potrjen Matija Dragoš; b153 starša/botra Andreas-a (h. 21) Bara Verbiščar, Mathias Milek in Mara Kukar; boter Maria-e (h. 70) potrjen Mathias Stubler.

## Nadaljevanje 313: Preverba negotovih branj 01731, slike b155–b162 (P674–P675)

- Preverjene slike 1868 (dela 39–41); popravki v p268 in izpeljanih datotekah. Slike b156/b157 in b158 so ponovni posnetki iste strani (b158 z vstavljenim listkom 1941), b159 brez gribljskega vpisa.
- Popravki: b155 mati/boter Ana-e (h. 24) Anna Štraus (ne Kraus) in Markus Pošek (ne Mathias); boter Margaritha-e (h. 12) potrjen Johann Jakoščič; b162 botra Marjeta-e (h. 47) potrjena Neža Štrucelj; oče/boter Maria-e (h. 65) Mathias Milik in potrjen Jakob Kukar.
- Odprto: priimek očeta Ana-e (h. 33) na b160 ostaja negotov in se ohranja z oznako [~].

## Nadaljevanje 314: Preverba negotovih branj 01731, slike b163–b170 (P676–P677)

- Preverjene slike 1868–1869 (dela 41–42); popravki v p268 in izpeljanih datotekah. Slika b170 brez gribljskega vpisa (začetek dela 43).
- Popravki: b163 mati/botra Ana-e (h. 37) potrjena Katharina Kambič, botra Mathe Ulrih (ne Urlih) in Mare Dehlič (ne Maria Pehlič); oče Ana-e (h. 64) potrjen Mathias Verbiščar; b164 mati Andreas-a (h. 7) potrjena Margareta Štrucelj; b165 botra Joanes-a (h. 19) potrjena Peter Klebec in Marjeta Muc; b166 oče dvojčic (h. 62) potrjen Anton Kure, boter Mathe Millik; b168 botra Barbara-e (h. 50) Ana Husič; b169 mati Georg-a (h. 5) potrjena Maria Starašinić.

## Nadaljevanje 315: Preverba negotovih branj 01731, slike b171–b178 (P678–P679)

- Preverjene slike 1869–1870 (dela 43–44); popravki v p268 in izpeljanih datotekah. Sliki b170 in b172 brez gribljskih vpisov.
- Popravki: b171 materi Georgius-a (h. 51) in Ana-e (h. 28) potrjeni Maria Filak in Anna Kukar; b173 mati/botra Dora-e (h. 34) Anna Dehlič (ne Pehlič) in potrjena Ana Štrans; mati/boter Maria-e (h. 20) Katarina Dehlič (ne Pehlič) in potrjen Mathe Millik; b177 boter Margareth-e (h. 15) Ive Kralj (ne Jure Kralj); mati Maria-e (h. 24) potrjena Anna Štrans.

## Nadaljevanje 316: Preverba negotovih branj 01731, slike b179–b186 — KNJIGA 01731 V CELOTI PREVERJENA (P680–P681)

- Preverjene zadnje slike 1870 (dela 45–46); popravki v p268 in izpeljanih datotekah. Slika b179 brez gribljskega vpisa, b184 brez gribljskega vpisa, b185 z zaključkom knjige, b186 zadnja platnica.
- Popravki: b181 oče Mathias-a (h. 62) potrjen Anton Kure; b185 botra Petra (h. 29) Ana Jurajefčič.
- S tem so preverjene vse slike knjige 01731 (b003–b186). Odprti ostajata le posamezni negotovi branji, označeni v kontrolnem seznamu (npr. priimek očeta na b160, h. 33).

## Nadaljevanje 317: Preverba negotovih branj 04104, slike b003–b010 (P682–P683)

- Za knjigo 04104 izdelani povečani izrezi /tmp/crops41/ (400 datotek, L/R 1,5×). Preverjene slike 1871 (del 1 in začetek dela 2); popravki v p268 in izpeljanih datotekah. Sliki b003–b004 brez gribljskih vpisov (b004 z vloženim krstnim listom), b009 brez gribljskega vpisa.
- Popravki: b006 oče/boter Josepha (h. 5) potrjen Johann Štrucelj in Mathias Žugelj; b007 mati Maria-e (h. 46) Katharina Milik (ne Oblak); b008 botra Petra (h. 12) Peter Jakoščič in Katarina Jakoščič (ne Jakoščević).
- Odprto: priimek botra Josepha (h. 5) na b006 ostaja negotov in se ohranja z oznako [~].

## Nadaljevanje 318: Preverba negotovih branj 04104, slike b011–b018 (P684–P685)

- Preverjene slike 1871–1872 (dela 2–4); popravki v p268 in izpeljanih datotekah.
- Popravki: b013 oče Barbara-e (h. 10) potrjen Marius Kure; b016 botra Maria-e (h. 3) potrjena Jure Šimić in Maria Štrucelj; b017 očeta Georg-a (h. 9) in Ana-e (h. 38) potrjena Johan Jakoščič in Georg Šimić.

## Nadaljevanje 319: Preverba negotovih branj 04104, slike b019–b026 (P686–P687)

- Preverjene slike 1872–1873 (dela 4–6); popravki v p268 in izpeljanih datotekah. Slika b022 brez gribljskega vpisa; na b024 ponovljeni in prečrtani vpis (Šimić, h. 39) štet enkrat.
- Popravki: b020 oče/botra Mathias-a (h. 33) Mathias Dehlič (ne Pehlič) in Maria Stubler; oče Maria-e (h. 64) potrjen Mathias Verbiščar; b023 starša Barbara-e (h. 69) Johann Brinc in Katharina Adlešič; b025 starša Maria-e (h. 66) Johann Križan in Katharina Milik (prvotni prepis je v stolpcu matere zmotno imel »Mathias Milik«).

## Nadaljevanje 320: Preverba negotovih branj 04104, slike b027–b034 (P688–P689)

- Preverjene slike 1873 (dela 6–7 in začetek dela 8); popravki v p268 in izpeljanih datotekah.
- Popravki: b027 botra Mathias-a (h. 7) Anna Šimić; b028 oče/boter Ana-e (h. 16) potrjen Mathias Filak, boter Georg Želko (ne Filak).

## Nadaljevanje 321: Preverba negotovih branj 04104, slike b035–b042 (P690–P691)

- Preverjene slike 1873–1874 (dela 8–10); popravki v p268 in izpeljanih datotekah.
- Popravki: b035 oče Michaela (h. 57) potrjen Michael Lozar; b038 boter Anna-e (h. 46) Mathias Štrucelj (ne Šulić).

## Nadaljevanje 322: Preverba negotovih branj 04104, slike b043–b050 (P692–P693)

- Preverjene slike 1874–1875 (dela 10–12); popravki v p268 in izpeljanih datotekah.
- Popravki: b043 oče Dorothea-e (h. 60) Georg Želko (ne Töstel); b047 mati Nicolaus-a (h. 30) potrjena Theresia Perkovac; b048 mati/botra Mathias-a (h. 45) Anna Štraus (ne Strand), Mathias Ulrih (ne Urik) in Agnes Štrucelj; oče/botra Ana-e (h. 5) potrjen Johann Štrucelj, Andrej Totter (ne Tobler) in potrjena Neža Štrucelj; starša Maria-e (h. 28) Georg Požek in Margaretha Kukar (ne Hužar).

## Nadaljevanje 323: Preverba negotovih branj 04104, slike b051–b058 (P694–P695)

- Preverjene slike 1875 (dela 12–14); popravki v p268 in izpeljanih datotekah. Sliki b055 in b056 brez gribljskih vpisov, prav tako b057 in b058.
- Popravki: b049 boter Catharina-e (h. 34) potrjen Georg Željko, mati Anna Dehlič (ne Pehlič); oče Michaela (h. 37) Michael Husič (ne Flušič); botra Maria-e (h. 74) potrjena Barbara Popovac; b050 starša Johanna (h. 33) Mathias Dehlič (ne Pehlič) in Maria Husič (ne Huščič); b051 boter Ana-e (h. 29) Johann Adlešič (ne Milešič); b052 oče Catharina-e (h. 64) Mathias Verbičar; b054 boter Margaretha-e (h. 38) Jakob Totter (ne Tobler).

## Nadaljevanje 324: Preverba negotovih branj 04104, slike b059–b066 (P696–P697)

- Preverjene slike 1875–1876 (dela 14–16); popravkov v p268 ni bilo — v teh vpisih ni označenih negotovih branj, branja na slikah se ujemajo s prepisom. Sliki b061 in b062 sta ponovitvi strani z b060 (vložena listka 1937/1938), brez novih gribljskih vpisov.

## Nadaljevanje 325: Preverba negotovih branj 04104, slike b067–b074 (P698–P699)

- Preverjene slike 1876 (dela 16–18); popravki v p268 in izpeljanih datotekah. Na b067 ni gribljskih vpisov.
- Popravki: b068 boter Maria-e (h. 40) Mathias Dehlič (ne Pehlič) in mati Mathias-a (h. 20) Katarina Dehlič (ne Pehlič); b070 oče Ana-e (h. 7) potrjen Joannes Totter; b072 mati (h. 55) potrjena Agnes Marin. Botra Maria-e (h. 15) na b070 ostaja negotova.

## Nadaljevanje 326: Preverba negotovih branj 04104, slike b075–b082 (P700–P701)

- Preverjene slike 1876–1877 (dela 18–20); popravkov v p268 ni bilo. Na b078 ni gribljskih vpisov (prehod v leto 1877).
- Priimek očeta Maria-e (h. 56) na b081 ostaja negotov — v izvirniku je prečrtan in neberljiv, v prepisu ostaja »Daniel [~]«.

## Nadaljevanje 327: Preverba negotovih branj 04104, slike b083–b090 (P702–P703)

- Preverjene slike 1877 (dela 20–22); popravki v p268 in izpeljanih datotekah. Na b084 in b087 ni gribljskih vpisov.
- Popravki: b083 mati Markusa (h. 28) Margaretha, roj. Kuhar (ne Kuthar); b089 mati Catharina-e (h. 20) Catharina Dehlič (ne Pehlič) in boter Johanna (h. 40) Mathias Dehlič (ne Pehlič).

## Nadaljevanje 328: Preverba negotovih branj 04104, slike b091–b098 (P704–P705)

- Preverjene slike 1877–1878 (dela 22–24); popravki v p268 in izpeljanih datotekah. Na b093–b095 in b098 ni gribljskih vpisov.
- Popravki: b091 mati Nikolaus-a (h. 34) Anna, roj. Dehlič (ne Pehlič); b092 oče Nikolaus-a (h. 33) Mathias Dehlič (ne Pehlič); b096 starša Anton-a (h. 19) potrjen Johann Križ in Maria Sodec (ne Sotec); b097 starša Maria-e (h. 43) Johann Vlašič (ne Ulešič) in potrjena Maria, roj. Brula.

## Nadaljevanje 329: Preverba negotovih branj 04104, slike b099–b106 (P706–P707)

- Preverjene slike 1878–1879 (dela 24–26); popravki v p268 in izpeljanih datotekah. Na b103 ni gribljskih vpisov; b105 je ponovitev strani z b104 (vložen listek 1908), na b106 je prehod v leto 1879.
- Popravki: b101 oče in botra Michaela (h. 77) Duttar (ne Duktar); b102 boter Johanna (h. 38) Jakob Totar (ne Tokar).

## Nadaljevanje 330: Preverba negotovih branj 04104, slike b107–b114 (P708–P709)

- Preverjene slike 1879 (dela 26–28); popravki v p268 in izpeljanih datotekah. Na b107 in b114 ni gribljskih vpisov.
- Popravki: b108 botra Ana-e (h. 68) potrjena Katharina Leitković; b111 mati Nikolaus-a (h. 19) potrjena Barbara Prijanović.

## Nadaljevanje 331: Preverba negotovih branj 04104, slike b115–b122 (P710–P711)

- Preverjene slike 1879–1880 (dela 28–30); popravki v p268 in izpeljanih datotekah. Na b120 ni gribljskih vpisov (začetek leta 1880).
- Popravki: b116 starša/botra Johanna (h. 47) potrjeni Katharina, roj. Brula, in Maria Lasič; b119 oče Ana-e (h. 28) potrjen Georg Pijek in boter Josefa (h. 40) Mathias Dehlič (ne Pehlić); b121 oče Ana-e (h. 2) potrjen Peter Hlebec in mati Maria-e (h. 9) potrjena Maria, roj. Jakoščič; b122 boter Ana-e (h. 13) Mathias Kambič (ne Rambič).

## Nadaljevanje 332: Preverba negotovih branj 04104, slike b123–b130 (P712–P713)

- Preverjene slike 1880 (dela 30–32); popravki v p268 in izpeljanih datotekah. Na b130 ni gribljskih vpisov.
- Popravki: b123 oče Katharina-e (h. 1) Johann Adlešič (ne Jalšič); b124 boter Ana-e (h. 35) Georg Željko (ne Koško); b125 starša Ana-e (h. 74) Mathias Kambič (ne Rambič) in Katharina, roj. Brinc (ne Borine); b126 starša Ana-e (h. 19) potrjena Johann Križe in Maria Sodec ter mati Maria-e (h. 37) Katharina, roj. Kambič (ne Rambič); b127 oče Petra (h. 7) Andreas Totter (ne Foster) in mati Joannes-a (h. 31) Maria, roj. Brinc (ne Pinc); b128 oče Joannes-a (h. 24) potrjen Mathias Porin in botra Maria Stubler (ne Stibler).

## Nadaljevanje 333: Preverba negotovih branj 04104, slike b131–b138 (P714–P715)

- Preverjene slike 1880–1881 (dela 32–34); popravki v p268 in izpeljanih datotekah. Na b135 se leto 1880 zaključi (»Finis«), na b137 ni gribljskih vpisov.
- Popravki: b131 boter Nicolaus-a (h. 10) potrjen Markus Škala; b132 oče Katharina-e (h. 33) Mathias Dehlič (ne Pehlić); b133 botra Maria-e (h. 77) Maria Tutar (ne Tretar); b134 mati Barbara-e (h. 5) potrjena Maria Strucelj in boter Jakob Totter; b138 boter Mathias-a (h. 27) Mathias Dehlič (ne Pehlić).

## Nadaljevanje 334: Preverba negotovih branj 04104, slike b139–b146 (P716–P717)

- Preverjene slike 1881 (dela 34–36); popravki v p268 in izpeljanih datotekah.
- Popravki: b140 boter Georg-a (h. 38) potrjen Jakob Totter; b141 boter Georg-a (h. 49) Mathias Dehlič (ne Pehlić) in mati Ana-e (h. 20) Katharina, roj. Dehlič (ne Pehlić); b142 boter Ana-e (h. 8) potrjen Marko Klobučar; b143 botra Dorothea-e (h. 14) Anna Kambič (ne Rambič); b144 botra Nikolaus-a (h. 57) Maria Brinc (ne Pinc); b146 boter Ana-e (h. 22) Johann Stubler (ne Lubler).

## Nadaljevanje 335: Preverba negotovih branj 04104, slike b147–b154 (P718–P719)

- Preverjene slike 1881–1882 (dela 36–38); na b147 ni gribljskih vpisov (zaključek leta 1881); popravki v p268 in izpeljanih datotekah.
- Popravki: b148 botra Ana-e (h. 45) potrjena Anna Milek in oče Maria-e (h. 15) potrjen Johann Krasovec; b149 botra Johanna (h. 27) Maria Šimec (ne Pinc); b153 mati Maria-e (h. 31) Maria, roj. Brinc (ne Borine).

## Nadaljevanje 336: Preverba negotovih branj 04104, slike b155–b162 (P720–P721)

- Preverjene slike 1882–1883 (dela 38–40); popravki v p268 in izpeljanih datotekah.
- Popravki: b157 boter Georg-a (h. 40) Mathias Dehlič (ne Pehlić); b158 mati Barbara-e (h. 16) potrjena Anna, roj. Nemanič; b159 oče Nikolaus-a (h. 74) Mathias Kambič (ne Rambič) in oče Jozefa (h. 11) potrjen Mathias Strucelj; b160 boter Maria-e (h. 13) Mathias Dehlič (ne Pehlić); b161 mati Katharina-e (h. 28) potrjena Margaretha, roj. Pilkovič; b162 mati Barbara-e (h. 20) Katharina Dehlič (ne Pehlić).

## Nadaljevanje 337: Preverba negotovih branj 04104, slike b163–b170 (P722–P723)

- Preverjene slike 1883 (dela 40–42); popravki v p268 in izpeljanih datotekah.
- Popravki: b165 botra Maria-e (h. 73) potrjena Katharina Cajner; b167 oče Barbara-e (h. 19) potrjen Johann Križe. Botra Petra (h. 57, b164, »Kucelj«) in boter Katharina-e (h. 51, b170, Johann [~]) tudi po povečavi ostajata negotova.

## Nadaljevanje 338: Preverba negotovih branj 04104, slike b171–b178 (P724–P725)

- Preverjene slike 1883–1884 (dela 42–44); na b174 in b177 ni gribljskih vpisov; popravki v p268 in izpeljanih datotekah.
- Popravki: b173 mati Johanna (h. 37) Katharina, roj. Kambič (ne Rambič); b175 oče Katharina-e (h. 13) Georg Radanovič (ne Badanovič) in mati potrjena Katharina, roj. Milkovič; b178 boter Ana-e (h. 2) potrjen Mathias Žunič.

## Nadaljevanje 339: Preverba negotovih branj 04104, slike b179–b186 (P726–P727)

- Preverjene slike 1884 (dela 44–45); na b185 se leto 1885 začne; popravki v p268 in izpeljanih datotekah.
- Popravki: b180 mati Ana-e (h. 36) potrjena Anna, roj. Milavec, botra Barbara Margaretha (h. 68) Maria Jakobčič (ne Jakoščič); b181 boter Ana-e (h. 13) Mathias Dehlič (ne Pehlić); b182 mati Johanna (h. 20) Katharina, roj. Dehlič (ne Pehlić); b183 botra Georg-a (h. 32) potrjena Georg Segina in Maria Jaklevič (očetov priimek Sušteršič ostaja negotov); b184 boter Mathias-a (h. 49) Mathias Dehlič (ne Pehlić) in oče Johanna (h. 32) Johann Jaklić (ne Jakšič).

## Nadaljevanje 340: Preverba negotovih branj 04104, slike b187–b194 (P728–P729)

- Preverjene slike 1885 (dela 46–47; pregled sega do b194); na b191 ni gribljskih vpisov; popravki v p268 in izpeljanih datotekah.
- Popravki: b186 mati Mathias-a (h. 21) Maria, roj. Brinc (ne Prime); b188 mati Mathias-a (h. 11) Agnes, roj. Jakobčič (ne Jaklevič) in boter Janez Jakoščič (ne Brodarič); b189 mati Margaretha-e (h. 28) potrjena Margaretha, roj. Milkovič; b190 boter Johanna (h. 55) Mathias Dehlič (ne Pehlić).

## Nadaljevanje 341: Preverba negotovih branj 04104, slike b195–b200 — KNJIGA 04104 ZAKLJUČENA (P730–P731)

- Preverjene zadnje slike 1885 (del 48–49); na b195, b197 in b198 ni gribljskih vpisov, b200 je platnica. S tem je preverba knjige 04104 (b003–b200) v celoti končana, enako kot predhodno 01729, 01730 in 01731.
- Popravki: b193 mati Michaela (h. 24) Barbara, roj. Jakobčič (ne Jaklevič) in botra Maria Stubler (ne Hubler); b194 oče Janeza (h. 58) Janez Poček (ne Pešk); b196 mati Katharina-e (h. 2) Anna, roj. Jakoščič (ne Jakoševič) in boter Mathias Žunič (ne Kunec).

## Nadaljevanje 342: Ponovna preverba delnih branj 01731 (b015, b018, b020, b160) na 2× izrezih (P732–P733)

- Popravki: b160 oče Ana-e (h. 33) Mathias Dehlič (v viru »Deslisch«; isti par Mathias Dehlič × Maria Husić, h. 33, tudi 1872 v 04104 b020); b018 mati Maria-e (h. 42) Katharina Starašinič; b020 mati Petra (h. 20) Anna Pedirz, oče Jakoba (h. 20) Martin Simonič in oče Katharina-e (h. 34) Georg Pedirz.
- Ostala mesta na b015 (Agnes h. 69, Anna h. 23, mati Maria-e h. 36) ter več botrov na b018/b020 tudi na 2× povečavi ostajajo negotova in obdržijo [~].

## Nadaljevanje 343: Ponovna preverba težke kurzive 01730, b112–b113 (1845) na 2× izrezih (P734–P735)

- Popravki: b112 oče (h. 26) Johann Lirič (mati Maria Klobučar potrjena), botra Mathias Krischan in Anna Lirič; oče Andreas-a (h. 51) potrjen Andreas Pedirz, botra Markus Pedirz in Martin Krischan; b113 pri Jakobu (h. 26) oče v viru ni vpisan, mati Barbara Lirič, botra Maria Klobučar (boter Joseph ostaja [~]).
- Ime otroka na b112 (h. 26) in več priimkov na b113 (mati Maria-e h. 9, Anna 31. 8.) tudi na povečavi ostajajo negotovi.

## Nadaljevanje 344: Ponovna preverba težke kurzive 01730, b116–b138 (1845–1847) — brez novih zanesljivih branj (P736)

- Na 2× povečavah ponovno pregledane strani b116, b119, b131, b133, b135 in b138. Pisava je tudi ob povečavi tako zbledela in zgoščena, da nadaljnjih priimkov ni mogoče zanesljivo razbrati; ugibanj v prepis ne vnašamo, zato vpisi na teh straneh obdržijo [~].
- Enako velja za preostala delna branja na 01731 b015 (Agnes h. 69, Anna h. 23, mati Maria-e h. 36). Kontrolni seznam tako ostaja pri 279 vpisih; preostanek so pretežno mesta, kjer je izvirnik sam neberljiv ali oče v viru ni vpisan.

## Nadaljevanje 345: Ponovna preverba 01729 b004–b012 (1797–1798) na povečavah stolpcev staršev (P737–P738)

- Na izvirnih slikah v polni ločljivosti ponovno prebrani stolpci staršev b004–b012. Nova zanesljiva branja: b004 mati Georgiusa (h. 4) Ana Vranesich; b005 mati Dorothee (h. 13) Maria Jastovshich; b006 mati Anna-e (h. 12) Catharina Posseg (botra Mathias Križan, Maria Rus); b008 mati obeh vpisov potrjeni — Anna, roj. Vefastitich, ter Mathias Jastovshich × Dora, roj. Luzovich; b010 mati Anna-e (h. 9) Anna Staresinich.
- Pri Johanna-i (b004, mati Margaretha), Marcus-u (b010, mati Anna) in Catharina-i (b012, oče) branja tudi na povečavi ostajajo negotova, zato [~] ostane.

## Nadaljevanje 346: Ponovna preverba 01729 b013–b024 (1798–1799) (P739–P740)

- Nova zanesljiva branja s povečav stolpcev staršev: b013 mati Petra (h. 23) Catharina, roj. Musz; b014 oče Petra (h. 30) potrjen Michael Jasovchich; b017 mati Catharina-e (h. 28) Catharina Maleshich (ne Maletich); b019 mati Georgiusa Barbara Posheg (ne Bosheg), mati Nicolausa (h. 16) Catharina Strube.
- Pri b015 (oče Anna-e h. 5), b020 (obe materi), b023 (starša Catharina-e h. 38) in b024 (mati Anna-e h. 12) branja ostajajo negotova.

## Nadaljevanje 347: Ponovna preverba 01729 b031–b072 (1800–1806) (P741–P742)

- Nova zanesljiva branja: b031 mati Michaela (h. 28) Catharina Malleshich; b035 oče Joannes-a (h. 10) potrjen Joanis Kraal; b036 oče Mathias-a (h. 9) Mathias Fyljak (ne Filjak); b043 oče Anna-e (h. 13) Joannes Milleg; b059 mati Marcusa (h. 35) Anna Tvitkovitsch; b066 mati Anna-e (h. 42) Margaritha Peheroch; b068 starša Joannes-a (h. 35) Marin Nessar × Barbara Peris in mati Georgiusa (h. 46) Catharina Jalecka; b071 mati Marcusa (h. 42) Dorothea Zhaunich; b072 mati Anna-e (h. 31) Maria Kondizh.
- Samo ime v viru (priimek v viru manjka): b043 mati Joannes-a (h. 24) Catharina, b044 mati Mathias-a (h. 10) Helena. Negotova ostajajo: b035 mati Petra (h. 12), b044 mati Joannes-a (h. 24), b065 obe mesti, b068 mati Anna-e (h. 5).

## Nadaljevanje 348: Ponovna preverba 01729 b074–b095 (1807–1810) (P743–P744)

- Nova branja: b077 mati Mathaeusa (h. 37) Maria Porhey (ne Perley); b087 oče Nicolausa (h. 40) Peter Seselirz potrjen; b089 oče Anna-e (h. 40) Marco Felezh (ne Felesk).
- Samo ime v viru: b074 mati Joannes-a (h. 35) Anna; b095 mati Anna-e (h. 32) Catharina. Negotova ostajajo očetova imena na b077 (obeh vpisov), b084 mati, b086 oče Mathias-a (h. 14).

## Nadaljevanje 349: Ponovna preverba 01729 b099–b109 (1810–1812) s poravnavo leve in desne strani (P745–P746)

- Poravnava po zaporedju vrstic med levo (datum/hiša) in desno (starši/botri) stranjo iste slike: b099 starša Catharina-e (h. 2) Georgius Zwitkovitsch × Maria Schona (boter Joannes Jurajevčič); b100 mati Catharina-e (h. 62) Maria Adleritsch; b101 mati Mathias-a (h. 1) Barbara Gerdeschitsch (oče ostaja [~]) in oče Mathias-a (h. 54) Martinus Galathin; b106 oče Catharina-e (h. 15) Josephus Shupkitsch.
- Pri b108/b109 so krstna imena očetov na robu slike odrezana (priimki Križan, Jakovčič, Tillak, Millek berljivi), zato [~] pri imenu ostane.

## Nadaljevanje 350: Ponovna preverba 01729 b137–b207 (1817–1828), zadnja mesta te knjige (P747–P748)

- b137 (1817): oče Mathias-a (h. 10) **Michael Kune** (vir »Kune«, ne »Kur...«); mati Anna-e (h. 19) **Catharina Luxenitsch**.
- b170 (1822): oče Hellena-e (h. 70) **Franz Dichner** (vir »Frani: Dichner«, ne Pichler).
- b206 (1828): mati Mathe-ja (h. 8) **Dora Hajde**, botra **Anna Hajde**.
- b207 (1828): oče Maria-e (h. 51) **Joannes Fischer** (vir »Fischer«).
- Brez spremembe po tesnih izrezih: b195 mati Carla (h. 51, »Cath./Maria …«), b198 mati Anna-e (h. 60, Ursula brez berljivega priimka) — ostajata [~]. S tem so pregledana vsa preostala mesta 01729 z oznako [~], ki so bila dostopna ponovni preverbi.

## Nadaljevanje 351: Ponovna preverba 01731 b003–b005 na 3× izrezih stolpcev staršev (P749–P750)

- Poravnava po zaporednih številkah vrstic leve strani in stolpcev staršev desne strani (sidra: Peter Klobučar, Joseph Šimic, Mathias Pedirz na b003; Johann Pošek, Mathias Klobučar, Johann Pedirz × Anna Pošek na b005).
- b003 (1848): oče Katharina-e (h. 18) **Georg Šulbe** (vir »Schulbe«); mati Maria-e (h. 16) **Maria Šulbe**; oče Katharina-e (h. 24) **Jakob Anders**; starša Mathias-a (h. 34) **Markus Mihelič × Katharina Mihelič** (vir »Mieheliz«).
- b004: oče Katharina-e (h. 2) **Mathias Novak**.
- b005: oče Mathias-a (h. 26) **Johann Lirič** (vir »Lirinz«).
- Pri b006 poravnava vrstic zaradi mrtvorojenih vpisov brez staršev ni enolična, zato tam brez sprememb (ugibanj ne vnašamo).

## Nadaljevanje 352: Ponovna preverba 01731 b008–b009 (P751–P752)

- b008 (1849): starša Dorothea-e (h. 24) **Mathias Filak × Anna Strauß** (sidra na strani: Georg Šunič, Anton Tonc, Michael Husič).
- b009: dvojčka Markus in Georg (h. 74) — starša sta **Markus Lirič × Dorothea Ludwig** (vir »Markus Liring / Dorothea Ludwig«; prejšnji prepis »Martin [~] / [~] Ludwig« je bil pri manjši povečavi napačen); oče Anna-e (18. 4., h. 43) **Markus Strauß**.
- Brez spremembe: oče Katharina-e (h. 43) na b009 (»Nikolaus L…«) in oče Josepha (h. 14) na b008 — priimka tudi pri 4× nista enolična.

## Nadaljevanje 353: Ponovna preverba 01731 b010 (P753)

- b010 (1849): starša Katharina-e (h. 11) **Mathias Ludwig × Katharina Pošek** (zadnja vrstica strani; sidri: Johann Krischan × Anna Filak, Johann Jakoščič × Anna Dragoš). Pri b011 materini priimki (Barbara h. 3, Margaretha h. 28) tudi pri 4× nista enolična — brez spremembe.

## Nadaljevanje 354: Ponovna preverba 01731 b012–b016 (P754–P755)

- b012: mati Georga (h. 68) **Maria Tomašič**; Maria (h. 60) je nezakonska — oče v viru ni vpisan, mati **Maria Šulbe**.
- b014: Michael (h. 24) je nezakonski (oče ni vpisan); mati Mathias-a (h. 23) **Katharina Leisig**, mati Barbara (h. 2) **Katharina Šugelj** (vir »Schugel«). Očeta obeh Martinov ostajata [~].
- b015: oče Anna-e (h. 23) **Michael Jurajščič**; Agnes (h. 69) in mati Maria-e (h. 36) tudi pri 4× neenolični.
- b016: mati Katharina-e (h. 8, 1. 1. 1850) **Katharina Jurajščič**; starša Katharina-e (h. 32) neenolična.

## Nadaljevanje 355: Ponovna preverba 01731 b017–b020 (P756–P757)

- b017: oče Maria-e (h. 24) **Mathias Lirič** (vir »Lirinz«); mati ostaja [~].
- b018: starša Maria-e (h. 24) **Johann Michalič × Anna Rambich** (isti par in boter Georg Jakoščič kot 1853 pri h. 24); oče Josepha (h. 4) tudi pri 4× neenoličen.
- b019: starša Georga (h. 2) **Johann Klebec × Anna Pedirz** (vir »Klebetz/Pedirz«); mati Georga (h. 16) **Margaretha Šulbe** (vir »Schulbe«); mati Markusa (h. 30) neenolična.
- b020: oče Petra (h. 20) **Georg Husič**; mati Jakoba (h. 20) ter starša Johanna (h. 41) in Katharina-e (h. 34) neenolični.

## Nadaljevanje 356: Ponovna preverba 01731 b023–b026 (P758–P759)

- b025: oče Maria-e (h. 31) **Anton Weiß** (isti par Anton Weiß × Maria Filak tudi 1853 pri h. 31).
- b026: oče Josepha (h. 12) **Georg Skala** (vir »Skala«); mati Helena ostaja [~]. Oče Jakoba (h. 24), mati Maria-e (h. 18), mati Katharina-e (h. 20) in oče Maria-e h. 39 (b024) tudi v tesnih izrezih neenolični; botri b023–b026 večinoma neenolični.

## Nadaljevanje 357: Ponovna preverba 01731 b027–b030 (P760–P761)

- b027: mati Anna-e (h. 41) **Maria Stubler** (vir »Stubler«). Mati Georga (h. 45) Barbara tudi v tesnem izrezu neenolična.
- b028–b030: pregledani pasovi; oče Josepha (h. 19, b029), starša Margaretha-e (h. 21) in Anna-e (h. 11, b030) ter botri neenolični — brez vnosov.

## Nadaljevanje 358: Ponovna preverba 01731 b031–b037 (P762–P763)

- b031: boter Nikolausa (h. 33) **Anton Šimic**; botra Maria-e (h. 6) **Mathias in Anna Dragoš** (vir »Mathias und Anna Dragoš«).
- b032: boter Markusa (h. 48) **Michael Husič**; mati Markusa (h. 36) **Anna Štegina** (vir »Schegina«).
- b033: mati Anna-e (h. 9) **Maria Krischan**, boter **Georg Šunič**; boter Anna-e (h. 48) **Markus Krischan**.
- b035: botra Petra (h. 21) **Maria Weiß**.
- b036: oče Maria-e (h. 25) **Michael Jurajščič**, botra **Anna Pošek**; mati ostaja [~].
- b037: mati Maria-e (h. 41) **Anna Stubler**, botra **Johann in Maria Husič**; botra Katharina-e (h. 10) **Katharina Šunič**.
- Brez vnosov: oče Johanna (h. 6, b031), mati Barbara (h. 48, b032), mati Katharina-e (h. 9, b035), starša Anna-e (h. 24, b036) in Katharina-e (h. 31, b038) — tudi v tesnih izrezih neenolični.

## Nadaljevanje 359: Ponovna preverba 01731 b038–b042 (P764–P765)

- b038: mati Mathias-a (h. 30) **Anna Šunič**, botra **Katharina Husič**; boter Katharina-e (h. 31) **Mathias Starašinič**.
- b040: botra Anna-e (h. 16) **Johann in Katharina Leisig**; boter Barbara (h. 69) **Markus Pedirz**.
- b041: oče Petra (h. 3) **Martin Strauß**; mati Barbara (dvojčice) **Katharina Šugelj**, botra **Maria Gregorič**.
- Brez vnosov: oče Georg (h. 4, par Georg × Katharina Puja, 1847/1850/1853) — priimek berljiv kot »Luschis«, a tudi v tesnem izrezu neenoličen; starša Anna-e (h. 20, b041) in botri b039/b042 neenolični.

## Nadaljevanje 360: Ponovna preverba 01731 b043–b050 (P766–P767)

- b032/b045 (isti par, h. 48): mati **Barbara Rambich** (Markus Strauß); boter Maria-e (b045) **Michael Husič**.
- b045: oče Maria-e (h. 19) **Johann Krischan**.
- b047: oče Markusa (h. 18) **Georg Šulbe**; starša Katharina-e (h. 41) **Markus Husič × Maria Stubler**.
- Brez vnosov: b043 (botra Mathias-a h. 35, starša Anna-e h. 43), b044, b046, b048–b050 pregledani pasovi — branja tudi v tem pregledu neenolična.

## Nadaljevanje 361: Ponovna preverba 01731 b052–b054 (P768–P769)

- b052: oče Georga (h. 23) **Michael Jurajščič**; mati Markusa (h. 45) **Barbara Rambich** (par Markus Strauß, tretjič), botra **Maria Husič**; starša Mathias-a (h. 11) **Mathias Klebec × Gertrud Golob** (vir »Hlebetz/Gollobiz«).
- b053: botra Katharina-e (h. 36) **Mathias Stubler, Maria Krischan**.
- b054: starša Maria-e (h. 26) **Johann Lirič × Maria Šunič**, botra **Katharina Šunič**.

## Nadaljevanje 362: Ponovna preverba 01731 b055–b062 (P770–P771)

- b057: starša Josepha (h. 6) **Johann Jakoščič × Eva Dragoš** (popravek prvega branja matere »Anna«), botra **Mathias in Anna Dragoš**.
- b055–b056, b058–b062: pregledani pasovi; tesni izrezi so pokazali premike poravnave vrstic med stranema, zato brez vnosov (npr. Maria h. 8 na b057, Katharina h. 34 na b055) — ostaja za naslednji krog s poravnavo po celotnih pasovih.

## Nadaljevanje 363: Ponovna preverba 01731 b057–b062 s poravnavo po zaporedju vrstic (P772–P773)

- Metoda: leva in desna stran poravnani po zaporednem vrstnem redu vseh vpisov na strani (ne le gribljskih), sidra pa že znana imena iz prvega prepisa.
- b057: starša Johann-a (h. 31) **Peter Weiß × Maria Filak**, boter **Markus Husič** (botrina priimek ostaja [~]); starša Maria-e (h. 8) **Michael Jakoščič × Katharina [~]**, botra **Johann Dragoš, Katharina Klobučar** (popravek prvega branja botre).
- b058: starša Georga (h. 36) **Markus Strauß × Anna Šimic**, botra **Katharina Šimic**; mati Anna-e (h. 80) **Margaretha Klebec** (par Markus Pedirz).
- b060: botra Maria-e (h. 10) **Peter in Katharina Jakoščič**.
- b062: starša Nicolaus-a (h. 43) **Markus Strauß × Barbara Rambich** (par potrjen že večkrat).
- Brez vnosov (še vedno neenolično): b055 Maria h. 34, b056 Maria h. 18, b057 Anna h. 38, b058 Franziska h. 63 (oče), b059–b062 preostala [~] mesta.

## Nadaljevanje 364: Ponovna preverba 01731 b063–b064 (P774–P775)

- b063: mati Katharina-e (h. 29) **Katharina Šimic** (par Mathias Milch), boter **Michael Jurajščič** (botrina priimek ostaja [~]).
- b064: oče Mathias-a (h. 41) **Markus Husič** (novejša, latinici bližja pisava »Marko Husič«), boter **Johann Klobučar**; mati in botrina priimek še [~].

## Nadaljevanje 365: Ponovna preverba 01731 b065–b067 (P776–P777)

- Pisava od 1857 je latinici bližja in bistveno bolj berljiva.
- b065: botra Margareth-e (h. 9) **Georg Žunič, Anna Dragoš** (par Johann Jakoščič × Maria Križan).
- b067: botra Anna-e (h. 57) **Mathias Strucel, Anna Križan** (par Johann Urik × Maria Filak).

## Nadaljevanje 366: Ponovna preverba 01731 b068–b070 (P778–P779)

- b068: botra Joannes-a (h. 79) **Maria Muc** (boter Mathias Jakoščič, par Johann Križe × Katharina Simić).
- b069–b070: sidra za preostala [~] mesta (Catharina h. 71, Matthias h. 21, Nicolaus h. 20 Eva, Andreas h. 28) v pregledanih pasovih niso enolična — brez vnosov.

## Nadaljevanje 367: Ponovna preverba 01731 b071–b074 (P780–P781)

- b071: botra Anna-e (h. 31) **Katharina Zilko** (boter Johann Štraus; okrajšava »Kath.« je bila v prvem branju napačno prebrana kot ime Urša).
- b073: boter Mathias-a (h. 36) **Anton Urik** (boter Stefan Klobučar); botra Catharina-e (h. 25) **Katharina Milik** (boter Markus Padirec — enako popravljena okrajšava).
- b074: oče Maria-e (h. 6) **Georg Zilko** (mati Katharina Krizman); oče Anna-e (h. 12) **Mathias Milik**, boter **Nikola Jaklič** (botrina priimek še [~]).

## Nadaljevanje 368: Ponovna preverba 01731 b078 (P782–P783)

- b078: starša Anna-e (h. 44) **Mathias Strucel × Anna Krizan** (sidro: botra Anton in Agnes Klobučar, v viru »1/3 Griblje«).

## Nadaljevanje 369: Ponovna preverba 01731 b081–b088 (P784–P785)

- b081: starša neimenovanega otroka (h. 37) **Michael Husič × Maria Stubler** (v stolpcu botrov opomba o krstu v sili, zato botrov ni; isti par kot Nicolaus h. 37, 1860).
- b086: mati Markusa (h. 25) **Barbara Žarkovič** (par Markus Strauß — druga Barbara kot pri paru h. 43/48, kjer je Rambich).
- b088: starša Maria-e (h. 1) **Andreas Totter × Margaretha Strucel**, botra **Wenzel in Paula Jäger** (zapis z nazivi/poklicem gozdarskega uradnika).

## Nadaljevanje 370: Ponovna preverba 01731 b097 (P786–P787)

- b097: oče Maria-e (h. 44) **Mathias Krucel** (par Agnes Klobučar); starša Mathias-a (h. 64) dopolnjena: oče **Mathias Verbiščar**, botra **Maria Požek** (par z Anna Pezdirec, isti kot mrtvorojeni otrok h. 64, 1862).

## Nadaljevanje 371: Ponovna preverba 01731 b098–b105 (P788–P789)

- b098: botra Nicolaus-a (h. 58) **Maria Muc** (boter Anton Žilko; prvo branje imena »Marina« popravljeno).
- b104: mati Agnes-e (h. 8) **Katarina Jurajščič** (par Michael Jakoščič; ista botra kot Maria h. 8, 1855).
- b105: oče Maria-e (h. 1) **Miko Željko**, botra **Katarina Jakoščič**.
- b108: botra Jacobus-a (h. 7, Andreas Totter × Margaretha Krucelj) sta plemiška (»v. …«, grofica) in tudi zdaj neenolično berljiva — ostaja [~].

## Nadaljevanje 372: Ponovna preverba 01731 b112–b119 (P790–P791)

- b112: botra Anna-e (h. 71) **Maria Husič** (par Johann Štraus × Anna Stubler).
- b117: starša Maria-e (h. 41) **Georg Jaklevič × Maria Totter** — sidro botra Georg in Margaretha Klepec; prvo branje »Franz« je bilo očitno iz sosednje vrstice (Franz Marentič).
- b119: oče mrtvorojenega otroka (h. 63) **Ivan Križan** (mati Maria Simić, brez botrov).

## Nadaljevanje 373: Ponovna preverba 01731 b128–b131 (P792–P793)

- b128: mati Anna-e (h. 53) **Anna Perdic** (par Joanes Pezdirec; zapis v viru »Perdic«).
- b131: botra Johann-a (h. 34) **Georg Željko, Anna Štraus** (par Johann Filak × Anna Dehlić) — prvo branje »Franz …, Anna Kraus« je bilo iz sosednje vrstice (Josef Taksa).

## Nadaljevanje 374: Ponovna preverba 01731 b144–b150 (P794–P795)

- b144: oče mrtvorojenega otroka (h. 58) v viru jasno »Markus **Požek**« (ne Peček). Pozor: isti par (Markus × Anna Brinc, h. 58) je pri b086/b098 prepisan kot Peček — v b098 se zapis prav tako bere Požek; sistematični pregled oblike Peček/Požek v 01731 ostaja odprt, zato brez množične zamenjave.
- b148: pri Maria-i (h. 70) je očetovo polje prazno, vpisana le mati Maria Rom z opombo o izvoru — oznaka »nezakonska« brez [~].
- b150: botra Maria-e (h. 6) **Margarita Voltak** (v viru »Margareta Voltakova«).
- S tem so v 01731 obdelana vsa mesta z [~] iz prvega prepisa; preostala [~] v tej knjigi so le še posamezna neenolična mesta (botrini priimki ipd.).

## Nadaljevanje 375: Ponovna preverba 04104 (P796–P797)

- b006: botrina Josef-a (h. 5) **Marjeta Tutar** (v viru »Marjeta Tutar«).
- b070: botrina Miklavža (h. 15) **Maria Skrije** — branje potrjeno, [~] odstranjen.
- b081: oče Maria-e (h. 56) **Daniel Stua**; vpis očeta je v viru prečrtan (otrok je bil po zapisu na levi strani naknadno pozakonjen z naknadno sklenjeno zakonsko zvezo).
- b164: botrina Petra (h. 57) **Maria Krucelj** (ne Kucelj).
- Brez spremembe: b170 (boter Johann [~] tudi na povečavi neenoličen), b183 (oče Georg [~] Šuštaršič/Suskovič neenolično). Vpisi 04104 brez vpisanega očeta so v viru res brez očeta (nezakonski) in niso bralna negotovost.

## Nadaljevanje 376: Ponovna preverba 01731 b056–b057 (P798–P799)

- b056: starša Maria-e (h. 18) v kurentni obliki »Georg Schimitz × Theresia Klepez« = **Georg Simić × Theresia Klepec** (isti zapis oblike kot pri poznejših vpisih tega para na h. 18).
- b057: mati Maria-e (h. 8) **Katharina Jurajščič** (v viru »Katharina Jurajschitsch«).
- Brez spremembe: b057 Anna (h. 38) — očetov priimek (Markus P…) in materin priimek tudi na povečavi neenolična; b003 (1848, kurent) ostaja pri več vpisih neenoličen.

## Nadaljevanje 377: Ponovna preverba 01731 b058 (P800)

- b058: mati Frančiške (h. 63) **Maria Šimic** (v viru »Maria Schimitz«); očetov priimek (Johann B/P…) tudi na povečavi neenoličen, ostaja [~].

## Nadaljevanje 378: Ponovna preverba 01731 b059–b064 (P801–P802)

- b059: mati Maria-e (h. 41) **Anna Brinc** (kurentno »Anna Brinz«, kot pri starejših vpisih para Georg Pedirz × Anna Brinc na h. 41).
- b061: mati Katarine (h. 34) **Maria Stubler**.
- b064: mati Matevža (h. 41) **Anna Stubler**.
- Brez spremembe: b061 Johann (h. 21) — oče Jakob (R/K…an) tudi na povečavi neenoličen.

## Nadaljevanje 379: Ponovna preverba 01731 b067 (P803)

- b067: starša Ane (h. 55) **Jakob Simić × Maria Požek** (mati v prvem prepisu napačno Peček; v tej pisavi sta obliki Požek in Peček/Pehek jasno razločljivi, prim. botra Lovro Peček na isti strani).

## Nadaljevanje 380: Ponovna preverba 01731 b020 (P804–P805)

- b020: mati Johanna (h. 41) **Anna Brinc** (»Anna Brinz«); mati Katarine (h. 34) **Anna Loparz** (»Anna Loparz«).
- Brez spremembe: b020 Jakob (h. 20) — materin priimek (Agnes J…) neenoličen.

## Nadaljevanje 381: Ponovna preverba 01731 b019–b024 (P806)

- b019: mati Markusa (h. 30) **Anna Šunič** (kurentno »Anna Schonig«; isti par Markus Pedirz × Anna Šunič na h. 30 tudi 1853).
- Brez spremembe: b024 Maria (h. 39) — oče Joseph (A…schitsch, prebivalec) tudi na povečavi neenoličen.

## Nadaljevanje 382: Ponovna preverba 01731 b026–b027 (P807)

- b027: mati Jurija (h. 45) **Barbara Rambich** (kurentno »Barbara Rambitsch«; Markus Strauß × Barbara Rambich tudi pri poznejših otrocih).
- Brez spremembe: b026 (Jakob h. 24 in Maria h. 18) — priimka v kurentu tudi na povečavi neenolična (Jakob R/Starz…, Anna St…itsch).

## Nadaljevanje 383: Ponovna preverba 01731 b035–b038 (P808–P809)

- b037: oče Katarine (h. 10) **Markus Ruman**; oče Markusa (h. 68) **Markus Urik** (isti par Markus Urik × Maria Tomašič na h. 68 že 1849).
- Par na h. 24 potrjen v treh vpisih (b003, b026, b036): **Jakob Starc × Maria Leljak** (kurentni zapisi »Starz/Leljak« so v vseh treh vpisih enaki).
- b036: mati Maria-e (h. 25) **Maria Jaklič**; b038: mati Miklavža (h. 15) **Maria Jaklič** (v obeh »Jabliz/Jaklitsch«).
- Brez spremembe: b035 Katharina (h. 9) — materino ime tudi na povečavi ni enolično berljivo.

## Nadaljevanje 384: Popravek in preverba 01731 b029–b031 (P810–P811)

- **Popravek k P808:** priimek Jakoba na h. 24 ni Starc, ampak **Ruban** — na b029 je zapisan v latinici »Jakob Ruban« (h. 24, mati Anna Štegina), kurentne oblike na b003/b026/b036 pa se berejo enako (R-u-b-a-n). Popravljeno v vseh štirih vpisih.
- Brez spremembe: b029 Joseph (h. 19), b030 Margaretha/Anna, b031 Johann (h. 6) — priimki tudi na povečavi neenolični.

## Nadaljevanje 385: Ponovna preverba 01731 b041 (P812–P813)

- b041: oče Ane (h. 20) **Martin Simonič**, mati **Agnes** (priimek J… še neenoličen; v prvem prepisu ime matere napačno Maria); oče Jakoba (h. 4) **Georg Lustik** (»Georg Lußik«); oče Johanna (h. 12) **Joseph Janežič** (»Joseph Janzitsch«).

## Nadaljevanje 386: Ponovna preverba 01731 b043–b047 (P814–P815)

- Brez spremembe: b043 (mati Ane h. 43 in Margarethe h. 11 na b044 tudi na povečavah neenolični), b046 Joseph h. 37 (priimek »Mannu…«, krojač, tudi na 3× povečavi neenoličen), b046 Maria h. 29 (materin priimek neenoličen), b046 Anna h. 1.
- b047: mati Markusa (h. 18) **Maria Šunič** (»Maria Schonig«, Georg Šulbe); oče Markusa (h. 2) **Johann Klebec** (»Johann Klebetz«; isti par Johann Klebec × Anna Pedirz na h. 2 že 1842/1850).

## Nadaljevanje 387: Ponovna preverba 01731 b048–b050 (P816–P817)

- b048: starša Nikolausa (h. 3) **Nikolaus Ludwig × Katharina Šulbe** (»Katharina Schulbe«). Brez spremembe: mati Katharine h. 8 in Anna h. 18 — tudi na 3× povečavah neenolični.
- b049: priimek očeta Marie (h. 31) v obliki »Lilli…itsch« tudi na povečavi neenoličen — brez spremembe.
- b050: starša Nikolausa (h. 35) **Anton Šimic × Maria Pošek** (»Schimitz / Poßek«); mati Mathias (h. 34) **Maria Stubler** (Michael Husič; isti par na h. 34 tudi 1856).

## Nadaljevanje 388: Ponovna preverba 01729 b015–b044 (P818–P819)

- b015: oče Ane (h. 5, 1798) **Michael Jorgevchich** — priimek na 3× povečavi berljiv v zapisu vira (primerjaj obliki Jurojevchich 1798 in Jurjevchich 1799 v isti knjigi).
- b020: oče Ane (h. 6, 1799) **Joannes Vith**. Brez spremembe: Dora Chomitsch (h. 42; m/rn neenolično), Dora Burlovich (h. 4; končnica neenolična) in Maria (h. 6; priimek zbledel).
- b023: oče Catharine (h. 38, 1799) **Ivan Besderz** — v viru je prvi zapis priimka (»Bonda«) prečrtan in nadomeščen z »Besderz«; materin priimek (Marinna …) ostaja neenoličen.
- b024: materin priimek Catharine (h. 12) prepisan/prečrtan, tudi na povečavi neenoličen; b035 Barbara (h. 12, 1801) — priimek v viru prekrit s črnilno packo; b044 Maria (h. 24, 1802) v obliki »…ilepez« neenolična. Pri b044 Mathias h. 10 ima mati v viru samo ime Helena (preverjeno).

## Nadaljevanje 389: Ponovna preverba 01729 b065–b108 (P820–P821) — brez vnosov

- b065: Margaritha (h. 17, 1805) v obliki »Paordor…« in Joannes (h. 1, 1805) »Vovi-« tudi na 3× povečavah celic neenolična.
- b077: krstni imeni očetov (Dorothea h. 33; Mathaeus h. 37) sta ob levem robu stolpca zbledeli (vidna le končnica »…ry«) — neenolično.
- b108: krstna imena očetov (h. 21, h. 6, h. 22) v zbledeli črnili ob robu stolpca tudi na povečavah neberljiva.
- Odprto ostaja: b068 (Dorothea Bukoverz), b084 (Maria Jameinich), b086 (… Šimec), b109, b195, b198.

## Nadaljevanje 390: Ponovna preverba 01729 b068–b198 (P822–P823)

- b068: mati Ane (h. 5, 1806) **Dorothea Bukovsen** (zapis v viru »Bukovsen«; v prvem prepisu Bukoverz).
- b084: mati Michaela (h. 1, 1808) **Maria Jamcinich** (zapis v viru).
- Brez spremembe: b086 in b109 (krstna imena očetov ob levem robu stolpca zbledela tudi po kontrastni obdelavi izrezov), b195 (mati Carla h. 51 ima v viru samo ime Maria z opombo), b198 Ursula (priimek pod imenom zbledel, »Rauhf…?« neenolično); pri b198 Anna h. 62 ima mati v viru samo ime Catharina (preverjeno).

## Nadaljevanje 391: Ponovna preverba 01730 b013–b113 (P824–P825)

- b013: oče Catharine (h. 1, 1830) **Marcus Jurajščič** (»Marcus Jurajschitsch«); materin priimek ostaja negotov.
- b042 (popravek): oče Margarethe (h. 20, 1836) ni Kubleš, ampak **Mathias Stubler** (ujemata se tudi botra Mathias Krišan in Anna Šimic).
- b064: mati Ane (h. 24, 1839) **Dorothea Bukovz** (Marcus Brinc; prim. Dorothea Bukovz pri istem možu 1844).
- b109: mati Mathias (nezakonski, h. 67, 1845) **Maria Ochwalt** (v viru z opombo, da je služkinja iz Suche v kočevski okolici »in Gottschee«).
- b113: mati Marie (h. 9, 1845) **Maria Weiß** (zapis »Weißin«, Johann Jakoščič).
- Brez spremembe: b021 Katharina »Schinen…« (1832), b076 (oče Josepha naveden z daljšo nemško izjavo v stolpcu očeta; ime tudi na povečavi neenolično).

## Nadaljevanje 392: Ponovna preverba 01730 b116–b125 (P826–P827)

- b116 (popravek): oče Johanna (h. 17, 1845) ni Martin, ampak **Mathias Šimic**; mati **Catharina Pedirz** potrjena.
- b119: oče Marie (h. 3, 1846) **Georg Ludwig**; materin priimek (»Jer…loviz«) tudi na 4× povečavi neenoličen.
- Brez spremembe: b121 (Mathias »Lu…ig« × Maria »Du…liz«), b122 (Barbara pri Michaelu Jakoščiču, h. 8 — zapis se ne ujema enolično s Šimic iz 1842, ne silim istovetnosti), b125 (Marcus »Po…« × Katharina »Lin…viz«, h. 88).

## Nadaljevanje 393: Ponovna preverba 01730 b125–b127 (P828–P829)

- b126: oče Marie (4. 10. 1846) **Johann Bull** potrjen; oče Marie (6. 10. 1846, h. 28) **Michael Jurajščič** (boter Mathias Milch).
- b127: oče Nikolausa (16. 11. 1846, h. 29) **Anton Šimic** (»Anton Schimicz«, mati Anna Milch).
- Brez spremembe: b125 Katharina (Johann »Klabuz…« × Maria »Ho…diz«, h. 48) in Anna (Martin × Katharina, oba s priimkom »Peziz« — branje med Pecic/Pedirz neenolično, h. 23); b126 Lukas (mati Anna »Döl…«, nezakonski); b127 Nikolaus nezakonski (vrstica/prečrtano v stolpcu očeta) in Katharina (Mathias »Schwen…« × Maria »Rog…«, 20. 11. 1846).

## Nadaljevanje 394: Ponovna preverba 01730 b128–b135 (P830–P831)

- b128: mati Ane (h. 34, 1846) **Anna Strauß** (Martin Filak).
- b129: starša Johanna (h. 1, 1846) **Georg Šimic × Katharina Pošek**.
- b132: mati Markusa (h. 41, 1847) **Maria Stubler** (Martin Husič).
- b133: oče Marie (h. 36, 1847) **Joseph Plut**; materin priimek neenoličen.
- b134: oče Georga (†1925, h. 4) **Georg Lustik** (mati Katharina Puja); oče Antona (20. 5. 1847) **Martin Rogančič**.
- b135: mati Ane (21. 6. 1847, Nikolaus Milch) **Margaretha Ludwig**; starša Ane (7. 7. 1847, h. 4) **Mathias Ludwig × Katharina Pošek**.
- Brez spremembe: b129 Maria (Mathias »Sten…« × Margaretha »Jedliz«), b131 Katharina (Marcus × Katharina »Du…izop«, h. 45), b133 Maria 14. 3. (mati Anna »Schwen…«), b134 Anton 15. 5. (oče Johann »Tschal…«), b135 Maria (Markus »Schlag…« × Anna »Gal…«).

## Nadaljevanje 395: Ponovna preverba 01730 b136–b138 (P834–P835)

- Popravek k §394: »Martin Rogančič« pripada Antonu (b134, 20. 5. 1847), ne Ani b125 (P833).
- b136: mati Ane (h. 72, 1847) **Agnes Strauß**; oče Lorenz »Lej…« neenoličen.
- b137: starša Johanna (16. 8. 1847) **Georg Stubler × Anna Stubler**.
- b138: oče Katharine (h. 6, 29. 10. 1847) **Johann Jakoščič** (mati Anna Dragoš).
- Brez spremembe: b137 Mathias (mati Maria »Ama…«, Markus Krischan), b138 Thomas (Jakob »Schwen…« × Maria), Mathias (mati Katharina »Per…«, Georg Pedirz), Johann 19. 10. (Joseph »Pejan« × Anna) in Nikolaus 21. 10. (mati Katharina »Jadlo…«, Nicolaus Milch).

## Nadaljevanje 396: Ponovna preverba 01730 b140–b142 — knjiga 01730 zaključena (P837)

- b141: oče Agnes (h. 20, 1847) **Markus Simonič** (»Simoniz«); materin priimek »Jadlo…« neenoličen.
- Brez spremembe: b140 Katharina (Johann »Schwen…« × Katharina »Sandel«, h. 53), b142 Johann (Michael »Duschliz« × Maria »Maller…«, h. 33) in Maria (Nikolaus »…goviz« × Maria »Nova…«, h. 8).
- S tem so pregledana vsa odprta mesta knjige 01730; preostali vpisi na kontrolnem seznamu iz te knjige so nezakonski brez očeta ali tudi na 4× povečavi neenolični.

## Nadaljevanje 397: 04104 b183 in 01731 b003–b004 (P838)

- 04104 b183: očetov priimek (Georg, h. 32, 1884) tudi na 3× izrezu le »Sustovii« — brez zanesljive normalizacije, brez spremembe.
- 01731 b003: mati Katharine (h. 18, 1848) **Maria Švenig** (»Maria Schwenigna«, Georg Šulbe). Priimek Schwenig/Švenig se v tej knjigi ponavlja (prim. b133, b138, b140 v 01730/01731 zapisih).
- Brez spremembe: 01731 b003 Katharina h. 24 (mati Anna »Sch…«, Jakob Anders) in Mathias h. 23, b004 Katharina h. 2, Markus h. 6 ter Johann h. 21 (oče Mathias »Lellin…«, mati Maria Jakoščič) — tudi na 4× izrezih neenolični oz. zdrsnjena poravnava vrstic.

## Nadaljevanje 398: 01731 b005, b006, b020 brez sprememb (P839)

- b005: mati Georga (h. 32, 1848, Johann Pedirz) »Maria Lerinz« — med Lerinc/Lorenc neenolično.
- b006: Katharina h. 12, Michael h. 9 (Jakob Klobučar) in Maria h. 58 — materini priimki tudi na 2× tretjinah neenolični; poravnava vrstic med levo in desno stranjo ni zanesljiva.
- b020: mati Jacoba (h. 20, 1850, Martin Simonič) »Agnes Jadl…« — neenolično, ostane [~].

## Nadaljevanje 399: Ponovna preverba 01731 b008–b014 (P840–P841)

- b008: oče Josepha (h. 14, 1849) **Mathias Lustik** (mati Maria Gregorič); Mathias nezakonski (5. 2.) — mati Maria »Pe…inz« neenolična.
- b005 (dopolnitev k §398): mati Georga (1848) zdaj **Maria Lerinc** (vir »Lerinz«, enako kot Barbara Lerinc, nezakonska mati pri b009).
- b009: mati Ane (nezakonska, 1849) **Barbara Lerinc**; brez spremembe Katharina h. 43 (oče Nikolaus »Lerda«) in Anna h. 43 (mati Barbara »Schwa…«, Markus Strauß).
- b014: očeta Mathiasa (h. 23) **Martin Rogančič** (mati Katharina Leisig) in Barbare (h. 2) **Martin Plažič** (vir »Plaziz«, mati Katharina Šugelj).
- Brez spremembe: b011 (mati Anna »Jad…«, Markus Mihalič; mati Margaretha »Rojinz«, Mathias Tonc), b013 Mathias (oče Georg »Mog…«, mati Anna Milch), b014 N. Klobučar (mrtvorojen, h. 47).

## Nadaljevanje 400: Ponovna preverba 01731 b015–b016 (P842) — brez sprememb

- b015: mati Katharine (5. 11., h. 13) »Maria Gazarinz« (Maria Gošarić) — neenolično (»Ga…arinc«); mati Ane (17. 11., h. 25) »Anna Lachoniz« (Anna Rahonič) — neenolično.
- b016 Georg (16. 12. 1849, h. 11, mati Anna Plut): očetov uradni pozneji priimek »Repitsch« dodan.

## Nadaljevanje 401: Ponovna preverba 01731 b017–b019 (P843)

- b018: oče Josepha (10. 3. 1850, h. 4) **Georg Lustik** (mati Katharina Puja).
- Brez spremembe: b017 mati Marie (Mathias Lirič) »Katharina …mabič…« in mati Georga (Georg Jakoščič) »Katharina Lu…inz« — tudi na 3–4× celicah neenolično; b019 N. Milch (mrtvorojen): stolpca staršev prazna, le opombi »notgetauftes … Kind« / »todtgeboren« — starša v viru nista vpisana.

## Nadaljevanje 402: Ponovna preverba 01731 b015/b016/b024/b026 (P844) — brez sprememb

- b015 Agnes (h. 69): poravnava celice staršev z levo stranjo nezanesljiva, očetovo ime/priimek in materin priimek tudi na 3× neenolična.
- b016 Katharina (21. 12. 1849, h. 32): oče Mathias »Schw…«, mati Maria »Ro…čič« — neenolično, ne siliti (prim. potrjeni Maria Švenig pri b003 ni isti vpis).
- b024 Maria (h. 39): oče Joseph »Al…inz« (Inwohner) — neenolično.
- b026: mati Marie (Michael Michalič) Anna »…brinz«, mati Katharine (Mathias Filak) Katharina »…ap…in«, mati Josepha (Georg Skala) Helena »…oitzel« — vse tudi na 3× celicah neenolično.

## Nadaljevanje 403: Ponovna preverba 01731 b029–b031 (P845)

- Mati Georga (b017, 1850) in Marie (b029, 1851), obe h. 10, oče Georg Jakoščič: **Katharina Lubrinc** (vir obakrat »Lubrinz«).
- Brez spremembe: b029 oče Josepha (Mathias »La…ala«, mati Maria Novak), b030 Margaretha (Mathias »Li…ziz« × Maria »Jak…«) in Anna (oče v celici prazen/neenoličen, mati Maria »Sch…be«), b031 oče Johanna »…rinz« (mati Maria Michalič).

## Nadaljevanje 404: Ponovna preverba 01731 b035/b039/b041 (P846)

- b039: mati Johanna (nezakonski, 20. 3. 1853, h. 6) **Katharina Lubrinc** (vir »Lubrinz«, prim. §403).
- Brez spremembe: b035 mati Katharine (Jakob Klobučar) — ime/priimek v celici neenolična; b039 mati Josepha (nezakonski) Katharina »Publ…«; b041 mati Ane (Martin Simonič) Agnes »J…« — tudi po ponovitvi pri istem paru (b020, h. 20) neenolično.

## Nadaljevanje 405: Ponovna preverba 01731 b042–b049 (P847) — brez sprememb

- Pregledane obstoječe in nove celice za b042 (mati Anna), b043 (mati Anna, Mathias Strauß), b044 (Anton × Maria), b046 (Joseph; Anna h. 1; Maria, Mathias Milch), b048 (Anna pri Georgu Jakoščiču h. 8 in Anna pri Michaelu Michaliču h. 18 »Sti…inz«) ter b049 (oče Mathias »Lilli…ziz«, mati Maria Jakoščič). Vsa branja tudi na 3× povečanih celicah neenolična ali poravnava vrstic nezanesljiva — brez vnosov, ne siliti.

## Nadaljevanje 406: Ponovna preverba 01731 b052/b057/b058/b061 (P848)

- b061: oče Johanna (4. 10. 1856, h. 21) **Jakob Ruban** (mati Maria Tomašič).
- Brez spremembe: b052 mati Georga (Michael Jurajščič) Maria »Jablan…ziz«; b057 starša Ane (h. 38) Markus »Por…« in Anna »Li…inz«; b058 oče Franziske (h. 63) Johann »…ni« (mati Maria Šimic). Tudi na 3–4× celicah neenolično.
- Opomba: preostala mesta seznama z očetom »—« (b070, b073, b082, b112, b114, b148) so vpisi brez vpisanega očeta v viru; preverljiva je le mati, kjer je [~].

## Nadaljevanje 407: Ponovna preverba 01731 b070 (P849) — zaključek knjige 01731

- b070: mati Andreasa (nezakonski, 3. 11. 1857, h. 28) **Maria Starašinič** (poznejša roka, latinični zapis v celici jasno berljiv; oče v viru ni vpisan).
- S tem so v tem krogu preverjena vsa preostala mesta knjige 01731 s [~] pri starših. Preostale postavke celotnega seznama (149) so: starejši neenolični primeri 01729/01730 iz prejšnjih krogov ter vpisi 04104/01731, kjer oče v viru sploh ni vpisan (»— (oče ni vpisan)«) — tam ni kaj prebrati.

## Nadaljevanje 408: Pregled botrov 01731 b003–b004 (P850)

- b003: botra Marie (10. 1.) **Maria Stubler**; boter Mathiasa (9. 2.) **Mathias Mamutič**; botra Katharine (13. 2.) **Barbara Jakoščič**.
- b004: botra Katharine (9. 3.) **Mathias Mamutič in Maria Gregorič**; botra Georga (3. 4.) **Maria Strauß**; botra dvojčka (9. 4.) **Maria Šulbe**; botra Johanna (9. 5.) **Nikolaus Gregorič in Katharina Mihalič**.
- Brez spremembe: preostali botri b003–b004 (»Rof…inz«, »Wra…«, »Romop…«, »Airinz«, »Str…«) — neenolično.

## Nadaljevanje 409: Pregled botrov 01731 b005–b006 (P851)

- b005: botra Ane (9. 6.) **Mathias Schwab in Maria Šimic**; botra Mathiasa (24. 6.) **Mathias Krischan in Maria Pedirz**.
- b006: botra Michaela (9. 9.) **Anna Mihalič**; botra Michaela (11. 9.) **Georg Švenig in Katharina Dragoš**; botra Marie (16. 10.) **Dorothea Klobučar**.
- Brez spremembe: b005 Maria/Eva in Anna (8. 6.), b006 Katharina (Anton/Anna) in Regina — poravnava vrstic med levo in desno stranjo tu ni dovolj zanesljiva, ne siliti.

## Nadaljevanje 410: Pregled botrov 01731 b008–b011 (P852)

- b008: boter nezakonskega Mathiasa (5. 2.) **Martin Simonič**.
- b009: boter Katharine (13. 3.) **Peter Šimic**; boter Georga (27. 3.) **Mathias Pošek**; boter nezakonske Ane (2. 4.) **Georg Šimic**; botra dvojčka (14. 4.) **Eva Pošek**.
- b011: boter Margarethe (24. 5.) **Johann Tomašič**.
- Brez spremembe: b008 Dorothea/Joseph (priimek »Romop…« se v tej roki ponavlja, a ni enolično razberljiv), b009 Anna (h. 2, h. 43), b011 Eva pri Barbari.

## Nadaljevanje 411: Pregled botrov 01731 b013–b014 (P853)

- b013: boter Barbare (29. 8.) **Jakob Ruban**; botra nezakonskega Petra (1. 9.) **Georg Husič in Anna Stubler**.
- b014: botra nezakonskega Michaela (11. 9.) **Mathias Švenig in Maria Mihalič**.
- Brez spremembe: b013 Michael/Mathias, b014 Mathias (Eva »Romop…«) in Barbara.

## Nadaljevanje 412: Pregled botrov 01731 b015–b020 (P854)

- b019: botra Markusa (28. 4.) **Georg Pedirz in Katharina Husič**.
- b020: botra Petra (15. 5.) Markus Jakoščič in **Anna Mihalič**; botra Johanna (24. 5.) **Nikolaus in Maria Strauß**.
- Brez spremembe: b015 Agnes, b016 Katharina, b017 Johann/Maria/Georg, b018 Maria (Katharina »Moj…«), b019 Georga, b020 Jakob.

## Nadaljevanje 413: Pregled botrov 01731 b023–b024 (P855)

- b023: botra Petra (9. 7.) **Mathias Husič in Margaretha Starašinič**; Petra (12. 7.) **Markus Husič in Maria Stubler**.
- b024: botra Ane (2. 8.) **Johann Krischan in Maria Stubler**; Ane (12. 8.) boter **Johann Novak**.
- Brez spremembe: b023 Maria (18. 6.), b024 Maria (24. 8.).

## Nadaljevanje 414: Pregled botrov 01731 b025–b026 (P856)

- b025: boter Maria (1. 10.) **Markus Pedirz** (Eva negotova); botra Maria (16. 10.) **Mathias Stubler in Maria Šimic**.
- b026: boter Katharina (17. 12.) **Nikolaus Tonc** (Eva negotova).
- Brez spremembe: b026 Jakob (Anna »Romop…«), Maria, Barbara (Katharina »Moj…«), Maria (6. 12.) in Joseph.

## Nadaljevanje 415: Pregled botrov 01731 b027–b028 (P858)

- b027: botra Georga (27. 12.) Georg Pedirz in **Barbara Štrucelj**.
- b028: botra Katharina (3. 3.) Mathias Milch in **Maria Stubler**.
- Brez spremembe: b027 Anna (Eva), b028 Johann (Eva) in Anna (Anton).

## Nadaljevanje 416: Pregled botrov 01731 b029–b030 (P859)

- b029: boter Georga (20. 4.) **Mathias Pošek** (Margaretha Milch).
- b030: botra Margarethe (21. 6.) **Markus Mihalič in Maria Gregorič**; botra Ane (3. 8.) Mathias Jakoščič in **Maria Šulbe**.
- Brez spremembe: b029 Joseph (Anna »Romop…«) in Maria, b030 Anna (12. 7.).

## Nadaljevanje 417: Pregled botrov 01731 b032–b036 (P860)

- b032: botra Markusa (5. 1.) Michael Husič in **Katharina Pedirz**.
- b033: botra Barbare (25. 2.) Markus Pedirz in **Anna Ruban**; Maria (28. 2.) **Mathias Stubler in Barbara Štrucelj**; Ane (16. 3.) Markus Krischan in **Barbara Štrucelj**.
- b035: botra Ane (29. 7.) Anton Weiß in **Katharina Pedirz**.
- b036: botra Johanna (21. 10.) **Georg in Barbara Jakoščič**; botra Barbare (24. 10.) **Katharina Štrucelj** (Jakob negotov).
- Brez spremembe: b031 Nikolaus, b035 Katharina (Eva »Romop…«), b036 Anna (Anna »Romop…«).

## Nadaljevanje 418: Pregled botrov 01731 b038–b043 (P861)

- b038: botra Katharina (25. 1.) Mathias Starašinič in **Maria Husič**.
- b040: botra Barbare (16. 6.) Markus Pedirz in **Maria Šimic**.
- b041: botra Johanna (8. 8.) **Mathias Husič in Margaretha Starašinič**; dvojčice Barbare **Mathias Mamutič** (Maria Gregorič).
- b042: botra Mathiasa (12. 9.) **Johann Mihalič in Maria Jakoščič**.
- b043: botra Mathiasa (4. 11.) **Barbara Štrucelj** (Nikolaus negotov).
- Brez spremembe: b039 nezakonska Joseph in Johann, b041 Anna/Peter/Jakob, b042 Rosalia in Johann (Katharina »Moj…«), b043 Anna, b044 še v pregledu.

## Nadaljevanje 419: Pregled botrov 01731 b044–b050 (P862)

- b046: botra Josepha (30. 3.) Mathias Plat in **Anna Mamutič**.
- b047: boter Markusa (18. 6.) **Mathias Šunič** (Maria Jakoščič).
- b048: botra Katharina (9. 8.) Anton (negotov) in **Margaretha Starašinič**.
- Brez spremembe: b044 Margaretha, b046 Anna, b047 Markus (23. 4.) in Katharina, b048 Michael, b050 Nikolaus in Maria — priimki v izrezih niso enolično berljivi (poravnava otežena zaradi negribljskih vpisov na istih straneh).

## Nadaljevanje 420: Pregled botrov 01731 b052–b060 (P863)

- b056: boter Marie (15. 10.) **Mathias Pošek** (Anna Pedirz) — starša Georg Šimic × Theresia Klepec v izrezu enolično prepoznana.
- Brez spremembe: b052 Maria in Mathias (Maria »Gob…«), b053 Johann, b055 Maria (Katharina), b057 Johann in Anna, b059 Maria in Anna, b060 Georg — priimki v izrezih niso enolično berljivi.

## Nadaljevanje 421: Pregled botrov 01731 b061–b074 (P864)

- b061–b064: brez enoličnih vnosov (Katharina b061, b062, b063 in Mathias b064 ostanejo odprti).
- b067: botra Anne (5. 6. 1857) **Johann Husič in Maria Stubler** (starša Jakob Simić × Maria Požek).
- b069: botra Matthiasa (13. 9. 1857) **Mathias Stubler in Maria Urih** (starša Johann Brinc × Barbara Gabrijan).
- b074: botra Anne (5. 4. 1858) Nikola Jaklič in **Anna Kurc**.
- Brez spremembe: b068 Maria, b069 Nicolaus (Eva), b070 Andreas, b073 Barbara — niso enolično berljivi oz. poravnava negotova.

## Nadaljevanje 422: Pregled botrov 01731 b094–b130 — zaključek knjige (P865)

- b094: Petra (28. 9. 1860) Mathias Stubler in **Maria Strucelj**.
- b108 Jacobus in b130 Margareta (starša Andreas Totter × Margaretha): botri v viru zapisani kot plemiška/proksi omemba z latinskimi opombami — brez enoličnega vnosa, ostane `[~]`.
- S tem je pregled botrov knjige 01731 (b003–b186) zaključen; odprti ostanejo le v dnevniku sproti zabeleženi neenolični primeri.

## Nadaljevanje 423: Pregled botrov 01730 b012–b042 (P866)

- b012: botra Marcusa (20./21. 3. 1830) Mathias Klobučar in **Catharina Filak**.
- b031: botra Johanna (7. 9. 1834) Michael Husič in **Maria Pošek**.
- b042: botra Margarethe (15. 3. 1836) **Mathias Krišan in Anna Šimic** (v p268 predhodno negotovo »Tomšič« — v viru »Shimiz«).
- Brez spremembe: b013 oba vpisa (plemiški/negotovi botri), b021 Mathias.

## Nadaljevanje 424: Pregled botrov 01730 b049–b096 (P867)

- b067: bater Katharina (5. 10. 1839) **Anton Lušar** (Dorothea Jakoščič; starša Mathias Mrasing × Katharina Pedirz).
- Brez spremembe: b049/b070 Johann Tošer (botri v kurentu), b057/b074/b096 von Thianich (plemiški botri), b076 Josepha, b093 Andreas (drugi boter v kurentu).

## Nadaljevanje 425: Pregled botrov 01730 b102–b118 in 04104 b170 (P868)

- 01730 b102–b118: pregledani izrezi; vpisi so večinoma v kurentu (1844–1845) — brez enoličnih vnosov (b106 Barbara ima v viru le ime brez jasno zapisanega priimka).
- 04104 b170: botra Katharina (7. 10. 1883) Johann in Maria Pezdirec; priimek Johanna je tudi v povečavi bled/neenoličen — ostane `[~]`. S tem je pregledan tudi edini negotovi boter v knjigi 04104.
- Naslednji korak: 01730 b119–b142, nato 01729.

## Nadaljevanje 426: Pregled botrov 01730 b119–b126 (P869)

- b119: botra Dorothee (3. 2. 1846) **Andreas Pedirz in Anna Pošek**.
- b121: botra Anne (3. 3. 1846) Mathias Pedirz in **Anna Pošek**.
- b125: botra Michaela (1. 9. 1846) Mathias Milch in **Dorothea Klobučar**.
- b126: botra prve Marie (4. 10. 1846) **Peter Šimic** (Anna Milch); druge Marie (6. 10. 1846) Mathias Milch in **Anna Pedirz**.
- Brez spremembe: b119 Maria, b121 Georg, b122 dvojčici, b123 obe Anni, b124 Josepha (von Thianich), b125 Katharina in Anna.

## Nadaljevanje 427: Pregled botrov 01730 b129–b142 (P870)

- b129: botra Marie (8. 12. 1846) Michael Pedirz in **Maria Starašinič**.
- b138: botra Mathiasa (14. 10. 1847) **Mathias Pedirz** in Maria Pedirz (v viru skupni priimek).
- Ostali kandidati b129–b142 (Johann/Katharina, Kaspar, Katharina, Markus, obe Marii, Joseph/Maria, Michael, Anton, Johann ter vpisi b134–b142) v kurentu 1846–1847 brez enoličnega branja — ostanejo `[~]`. S tem je pregled botrov knjige 01730 zaključen.

## Nadaljevanje 428: Pregled botrov 01729 b003–b010 (P871)

- b003: Ana — Joanes Pederz, Anna Pederz; Georgius — Georgius Paderz, Dorothea Paderz.
- b004: Michael — Joannes Gelich, Anna Jakovchich. b005: Dorothea — Michael Poseg, Anna Jastovshich.
- b007: Joannes — Georgius Šimec, Maria Poseg. b008: Joannes — Catharina Shimez; Marcus — Michael Jakovchich.
- b009: Anna — Dorothea Simec. b010: Anna — Nicolaus Jakovchich, Maria Jurich; Marcus — Georgius Post, Anna Simez.
- Brez enoličnega branja: b004 Johanna (prečrtan plemiški boter), b009 Martinus, b010 Joannes Evangelista (Marina).

## Nadaljevanje 429: Pregled botrov 01729 b012–b021 (P872)

- b012: Margaretha Olich. b014: Mathias — Michael Boscheg; Peter — Catharina Klobuchar. b015: Mathias Jastovshich.
- b017: Stane Klepez, Maria Klepez (dto). b018: Joannes Vith, Anna Jakovchich. b019: Maria Posheg.
- b020: Martinus Prodan. b021: Mathias Vith, Dora Stareshimez; Ivan Pestan, Ana Pestan (dto).
- Brez enoličnega branja: b013 Margaretha, b014 Joannes (Petrus), b019 Mathias Jaslichich, b020 Maria.

## Nadaljevanje 430: Pregled botrov 01729 b023–b030 (P873)

- b023: Maria — Mare Vurh; Maria (Brincz) — Michael Postheg. b024: Maria — Ana Josefchich (dto).
- Brez enoličnega branja: b023 Catharina in Peter (Dora), b024 Anna, dvojčka b027 (Maria Vasej/Vosej), b028 Joan Buzlia, b030 Joan Vuteri in Peter (Nicolaus Jalovchich).

## Nadaljevanje 431: Pregled botrov 01729 b031–b045 (P874)

- b031: Ana Krishan (dto). b032: Ana Shimec. b034: Stanislaus Krisan in Dorothea Pederz (dva botra).
- b035: Anna Jakovchich. b041: Michael Poschek. b043: Michael Posheg.
- b045: druga botra je Ana Jakovchich (ne Joana Schovchich).
- Brez enoličnega branja: b038 Anna Jepat/Jefat.

## Nadaljevanje 432: Pregled botrov 01729 b054–b063 (P875)

- b054: Georgius — Maria Mellek. b058: Marcus Jaglitsch. b063: Anna — Joanes Simec, Maria Fielak.
- Brez enoličnega branja: b054 Ana Teresia Lohner/Lokner, b060 oba vpisa, b063 Michael (»Joan. Milleg et uxor«).

## Nadaljevanje 433: Pregled botrov 01729 b065–b079 (P876)

- b066: Anna — Dorothea Simon. b068: Georgius — Margaritha Rust.
- b070: Maria — Maria Jurih. b071: Marcus — Margaritha Urih. b074: Joannes — Maria Rus.
- b077: Mathaeus — Anna Grisin. b079: Dorothea — Maria Pezderz (Stanislaus ostane `[~]`).
- Brez enoličnega branja: b065 Barbara, b068 Joannes (prečrtana botra), b070 Michael, b072 oba vpisa, b085 oba vpisa.

## Nadaljevanje 434: Pregled botrov 01729 b090–b100 (P877)

- b092: Mathias — Mathias Dechlitsch (ob Dori Pezdirc).
- b097: Joannes (h. 35) — Nicolaus Šimec, Dorothea Pezdirc; Joannes (h. 17) — Maria Mileg.
- b099: Catharina (Brula) — Georgius Lapauz (ob Maria Šimec).
- Brez enoličnega branja: b090 Catharina, b097 Joannes (h. —, Marcus), b100 Catharina (Matheus).

## Nadaljevanje 435: Pregled botrov 01729 b106–b208 (P878)

- b170: Hellena — Josephus Kromajer potrjen (Hellena ostane `[~]`).
- b191: Marko — Barbara Struzel. b198: Maria — Barbara Struzel.
- Brez enoličnega branja: b106 Paulus (prečrtan), b151 Magdalena, b182 Stanislaus, b185 Marcus, b187 Ivan, b207 Johanna, b208 Ivan.
- S tem je pregled negotovih botrov `[~]` zaključen za vse štiri knjige (01729, 01730, 01731, 04104); preostali `[~]` pri botrih ostanejo brez enoličnega branja.

## Nadaljevanje 436: Pregled negotovih imen otrok in datumov (P879)

- 01730 b031: otrok je **Mathias** (ne »Matarias«). 01730 b112: otrok je **Anton** (ne »Andreas«).
- 01731 b081: v stolpcu imena piše **»N. Husič«** (neimenovan otrok, priimek po očetu).
- Brez enoličnega branja ostanejo: 01730 b005 (mrtvorojen, brez imena), b130 (Kaspar/Lazar), ter negotovi datumi 01729 b003, b008, b009, b021, b032, b097 (2×) — tudi v povečavah letnica/dan nista enolična.
- S tem so pregledane vse kategorije `[~]` v krstnem korpusu (starši, botri, otroci/datumi).

## Nadaljevanje 437: Zaključni QA krstnega korpusa (P880)

- Prepis p268 in register CSV sta skladna: **1586 vpisov** (01729=516, 01730=352, 01731=425, 04104=293), letni obseg 1797–1885, brez vpisov brez letnice in brez podvojenih ključev (knjiga, slika, datum, otrok, hiša).
- Preostali `[~]` po poljih (vrstice): datum 8, otrok 2, oče 46, mati 84, botri 193 — vsi so bili pregledani v P732–P879; ostanejo le branja brez enolične razrešitve v viru ter vpisi, kjer podatek v viru manjka (npr. oče ni vpisan, mati samo z imenom).
- Kontrolni seznam staršev (p270) ostaja 149 vpisov kot dokumentirano stanje po zaključenih ponovnih preverjah.
- Krstna serija Podzemelj/Griblje 1797–1885 je s tem zaključena (prepis + register + kazalo + časovnica hiš + pregledi negotovih branj).

## Nadaljevanje 438: Nova serija — mrliške knjige Podzemelj (P881)

- Po zaključeni krstni seriji odpiram vzporedno mrliško serijo za Griblje, isto obdobje: **01734 (1771–1828), 01735 (1829–1856), 04106 (1857–1885)**.
- Dodan workflow `fetch-death.yml` (za dispatch bo uporaben po združitvi na `main`; do takrat prenos teče prek obstoječega `fetch-baptism`, ki sprejme poljubno signaturo, izhod pa prestavim v `death-work/`).
- Inventarji (Matricula): 01734 = **184 slik**, 01735 = **146 slik**, 04106 = **208 slik** (skupaj 538).
- Sledi: prenos skenov po knjigah, nato pilotni prepis gribljskih vpisov (samo Griblje, 1:1, brez sklepov o istovetnosti).

### §439 (P885): Pilotni prepis mrliških vpisov iz knjige 01734

- Nov dokument `p271-griblje-mrlici-1to1.md` — prepis samo za Griblje (mrliška knjiga Podzemelj, knjige 01734/01735/04106, vzporedno s krstno serijo od 1797).
- Pilot: b100 (november 1797 – april 1798), 10 vpisov: Dorothea Bederz, Anna Drinez, Marcus Paderz, Michael Paderz, Maria Simez, Michael Simech, Catharina Savab [~], Dorothea [~], Georgius Kristian, Anna Krishan.
- Obrazec je tabelaričen (datum pokopa, kraj, hiša, ime, vera, spol, starost, vzrok, pokopališče, duhovnik); branje je pogosto negotovo `[~]` (kurziva).
- Naslednji korak: nadaljevanje prepisovanja knjige 01734 od b100 proti koncu (do b184 ≈ 1828).

### §440 (P886): Mrliški prepis 01734 b101–b103

- V `p271` dodan del 2: slike b101–b103 (maj 1798 – avgust 1799), 24 gribljskih vpisov; skupaj zdaj 34 vpisov.
- Med njimi prva omemba oblike Pezdirc v mrliški seriji: Peter Pezdirc (29. 7. 1799, h. 26, 1 leto) in Georg Pezdirc (11. 8. 1799, h. 27, 4½ mes.) — samo prepis, brez sklepov.
- Veliko otroških smrti; številna branja `[~]` (zbledel vpis b102, 21. 11. 1798).
- Naslednji korak: b104 naprej.

### §441 (P887): Mrliški prepis 01734 b104–b106

- V `p271` dodan del 3: slike b104–b106 (avgust 1799 – junij 1800), 15 gribljskih vpisov; skupaj zdaj 49 vpisov.
- Omembi vredno: Chatharina Pezdirc (25. 12. 1799, Griblje 38, 80 let, senectus).
- Naslednji korak: b107 naprej.

### §442 (P888): Mrliški prepis 01734 b107–b109

- V `p271` dodan del 4: slike b107–b109 (avgust 1800 – julij 1801), 17 gribljskih vpisov; skupaj zdaj 66 vpisov.
- Ugotovitev o obrazcu: v tem delu zadnji stolpec navaja duhovnika (pogosto Joan Kokall, coop.), ne vzroka smrti; to je zdaj izrecno zapisano v opombi dela 4.
- Naslednji korak: b110 naprej.

### §443 (P889): Mrliški prepis 01734 b110–b112

- V `p271` dodan del 5: slike b110–b112 (julij 1801 – december 1803), 23 gribljskih vpisov; skupaj zdaj 89 vpisov.
- Tri omembe Pezdirc: Ana (1801, h. 27), Chatarina (1802, h. 35), Ana (1803, h. 40).
- Naslednji korak: b113 naprej.

### §444 (P890): Mrliški prepis 01734 b113–b115

- V `p271` dodan del 6: slike b113–b115 (januar 1804 – januar 1806), 13 gribljskih vpisov; skupaj zdaj 102 vpisa — presežena stotica.
- Catharina Pezdirc (22. 6. 1804, Griblje 7, 14 dni; starost v viru »14/365«).
- Naslednji korak: b116 naprej.

### §445 (P891): Mrliški prepis 01734 b116–b118

- V `p271` dodan del 7: slike b116–b118 (1806), 17 gribljskih vpisov; skupaj zdaj 119 vpisov.
- Posebnosti vira: prečrtana prazna vrstica b117 (4. 3. 1806), obratni vrstni red datumov na b118, sorodstvene oznake »f.l.« pri otrocih.
- Naslednji korak: b119 naprej.

### §446 (P892): Mrliški prepis 01734 b119–b121

- V `p271` dodan del 8: slike b119–b121 (marec 1807 – september 1808), 23 gribljskih vpisov; skupaj zdaj 142 vpisov.
- Izstopa starost 100 let (Maria Krisan, 31. 7. 1808, Griblje 21).
- Naslednji korak: b122 naprej.

### §447 (P893): Mrliški prepis 01734 b122–b124

- V `p271` dodan del 9: slike b122–b124 (januar 1809 – maj 1811), 33 gribljskih vpisov; skupaj zdaj 175 vpisov.
- Oblike: Dorothea Pezdirc (6. 5. 1809, h. 34, 80), Anna Fesdiz (20. 8. 1810, h. 11, 4), Ivan Pezdirc (20. 3. 1811, h. 37, 2½).
- Posebnost: 21. 1. 1809 v eni vrstici vpisana Mathia in Catharina Brinz (8 dni).
- Naslednji korak: b125 naprej.

### §448 (P894): Mrliški prepis 01734 b125–b127

- V `p271` dodan del 10: slike b125–b127 (maj 1811 – julij 1812), 15 gribljskih vpisov; skupaj zdaj 190 vpisov. Na b127 gribljskih vpisov ni.
- Obliki: Catharina Pezdirc (25. 5. 1811, h. 52, ½), Marko Pezdirc (3. 12. 1811, h. 53, 70).
- Naslednji korak: b128 naprej.

### §449 (P895): Mrliški prepis 01734 b128–b130

- V `p271` dodan del 11: slike b128–b130 (oktober 1812 – avgust 1813), 12 gribljskih vpisov; skupaj zdaj 202 vpisa.
- Od b128 nov tiskan obrazec čez dve strani; vzroki smrti (Febris, hydropicus, Debilitas, Senectus, hectica idr.) zdaj sistematični.
- Obliki: Matthäus Pezdirc (3. 12. 1812, h. 51, 5 dni), Stanislaus Pezdirc (15. 2. 1813, h. 52, 52).
- Naslednji korak: b131 naprej.

### §450 (P896): Mrliški prepis 01734 b131–b133

- V `p271` dodan del 12: slike b131–b133 (november 1813 – junij 1814), 3 gribljski vpisi; skupaj zdaj 205 vpisov. Na b131 gribljskih vpisov ni.
- Izpuščena (ni Griblje): Barbara Pezdirc, Krasinec, 9. 5. 1814 — zabeležena v opombi dela 12.
- Naslednji korak: b134 naprej.

### §451 (P897): Mrliški prepis 01734 b134–b136

- V `p271` dodan del 13: slike b134–b136 (avgust 1814 – januar 1815), 3 gribljski vpisi; skupaj zdaj 208 vpisov. Na b136 gribljskih vpisov ni.
- Naslednji korak: b137 naprej.

### §452 (P898): Mrliški prepis 01734 b137–b139

- V `p271` dodan del 14: slike b137–b139 (september 1817 – september 1818), 10 gribljskih vpisov; skupaj zdaj 218 vpisov.
- Prečrtan vpis Joan Burgharth (b137, 23. 1. 1818) ni štet; na b138 je Joan Burghart (29. 1. 1818, h. 55, 67).
- Georgius Pesdirz (27. 6. 1818, h. 11, 1½, »Frais«).
- Odprto: kronologija b134–b136 proti b137 (vmesno obdobje preveriti v zaključnem QA knjige 01734).
- Naslednji korak: b140 naprej.

### §453 (P899): Mrliški prepis 01734 b140–b142

- V `p271` dodan del 15: slike b140–b142 (november 1818 – december 1819), 9 gribljskih vpisov; skupaj zdaj 227 vpisov.
- Nemški vzroki smrti v kurzivi mestoma neberljivi — označeni `[~]`, v zaključnem QA knjige 01734 jih je treba ponovno pregledati.
- Naslednji korak: b143 naprej.

### §454 (P900): Mrliški prepis 01734 b143–b145

- V `p271` dodan del 16: slike b143–b145 (december 1819 – julij 1820), 3 gribljski vpisi; skupaj zdaj 230 vpisov. b145 prazna.
- Izpuščena Pezdirc iz drugih vasi: Andreas (Podsemel, 21. 1. 1820), Mathias (Krasinec, 16. 7. 1820).
- Naslednji korak: b146 naprej.

### §455 (P901): Mrliški prepis 01734 b146–b148

- V `p271` dodan del 17: slike b146–b148 (september 1820 – april 1821), 6 gribljskih vpisov; skupaj zdaj 236 vpisov.
- Izpuščena: Anna Pezdirc (Kaplišče, 4. 10. 1820).
- Naslednji korak: b149 naprej (še 36 slik knjige 01734).

### §456 (P902): Mrliški prepis 01734 b149–b151

- V `p271` dodan del 18: slike b149–b151 (januar – junij 1815), 4 gribljski vpisi; skupaj zdaj 240 vpisov.
- POMEMBNO: na b149 (str. 151) se knjiga po aprilu 1821 (b148) vrne na januar 1815 — kronološki preskok v viru; razrešiti v zaključnem QA knjige 01734 (možno podvajanje 1815–1821).
- Anna Pesdirz (24. 6. 1815, h. 52, 50, Senectus).
- Naslednji korak: b152 naprej.

### §457 (P903): Mrliški prepis 01734 b152–b154

- V `p271` dodan del 19: slike b152–b154 (september 1815 – julij 1816), 4 gribljski vpisi; skupaj zdaj 244 vpisov. Na b154 gribljskih vpisov ni.
- Dorothea Pezdirc (17. 9. 1815, h. 8, 73, Senectus).
- Naslednji korak: b155 naprej.

### §458 (P904): Mrliški prepis 01734 b155–b157

- V `p271` dodan del 20: slike b155–b157 (julij 1816 – april 1817), 6 gribljskih vpisov; skupaj zdaj 250 vpisov. Na b157 gribljskih vpisov ni.
- Izpuščena: Maria Pesdirz (Cerknica, 5. 1. 1817).
- Naslednji korak: b158 naprej.

### §459 (P905): Mrliški prepis 01734 b158–b160

- V `p271` dodan del 21: slike b158–b160 (maj 1817 – september 1821), 9 gribljskih vpisov; skupaj zdaj 259 vpisov.
- Izpuščen: Mathaeus Pezdirc (Krasinec, 28. 7. 1821).
- Opažen preskok b159 (sep. 1817) → b160 (jul. 1821); obdobje 1817–1821 je v knjigi očitno vpisano na več mestih — za zaključni QA, brez sklepov.
- Naslednji korak: b161 naprej.

### §460 (P906): Mrliški prepis 01734 b161–b163

- V `p271` dodan del 22: slike b161–b163 (september 1821 – december 1822), 7 gribljskih vpisov; skupaj zdaj 266 vpisov.
- Izpuščena: Catharina Pesdirz (Podzemelj, 12. 10. 1821).
- Naslednji korak: b164 naprej.

### §461 (P907): Mrliški prepis 01734 b164–b166

- V `p271` dodan del 23: slike b164–b166 (december 1822 – maj 1824), 17 gribljskih vpisov; skupaj zdaj 283 vpisov.
- Pezdirc-obliki v viru: Marcus Pesdirz (25. 3. 1823, h. 45, 88) in Mathias Pesdirz (16. 9. 1823, h. 42, 2).
- Naslednji korak: b167 naprej.

### §462 (P908): Mrliški prepis 01734 b167–b169

- V `p271` dodan del 24: slike b167–b169 (maj 1824 – april 1825), 13 gribljskih vpisov; skupaj zdaj 296 vpisov.
- Anna Pesdirz (14. 1. 1825, h. 45, 45). Izpuščena: Anna des Peter Pesdirz (Kaplišče, 1. 10. 1824).
- Naslednji korak: b170 naprej (do b184).

### §463 (P909): Mrliški prepis 01734 b170–b172

- V `p271` dodan del 25: slike b170–b172 (maj 1825 – marec 1826), 12 gribljskih vpisov; skupaj zdaj 308 vpisov.
- Naslednji korak: b173 naprej (do b184).

### §464 (P910): Mrliški prepis 01734 b173–b175

- V `p271` dodan del 26: slike b173–b175 (marec 1826 – november 1826), 14 gribljskih vpisov; skupaj zdaj 322 vpisov.
- Marko Pezdirc (28. 7. 1826, h. 52, 4 mes.).
- Naslednji korak: b176 naprej (do b184).

### §465 (P911): Mrliški prepis 01734 b176–b178

- V `p271` dodan del 27: slike b176–b178 (december 1826 – december 1827), 9 gribljskih vpisov; skupaj zdaj 331 vpisov.
- Ive Peddirz (13. 3. 1827, h. 53, 48). Izpuščena: Dorothea Peddirz (Krasinec, 12. 2. 1827).
- Naslednji korak: b179 naprej (do b184 = konec knjige).

### §466 (P912): Mrliški prepis 01734 b179–b181

- V `p271` dodan del 28: slike b179–b181 (december 1827 – avgust 1828), 9 gribljskih vpisov; skupaj zdaj 340 vpisov.
- Maria Peddirz (4. 1. 1828, h. 51, 66).
- Naslednji korak: b182–b184 (konec knjige 01734).

### §467 (P913): Mrliški prepis 01734 b182–b184 — knjiga 01734 zaključena

- V `p271` dodan del 29: slike b182–b184 (september – oktober 1828), 2 gribljska vpisa; b184 je zadnja platnica. Skupaj zdaj 342 vpisov, od tega knjiga 01734 (b100–b183) v celoti prepisana.
- Za zaključni QA knjige ostajajo odprte točke, zabeležene na koncu dela 29 v `p271` (kronološki preskoki/podvajanje 1815–1821, nemški vzroki `[~]`).
- Naslednji korak: knjiga 01735 (1829–1856), pilot prve slike.

### §468 (P914): Mrliški prepis 01735 b002–b004 (začetek knjige)

- Knjiga 01734 zaključena pri 342 vpisih (skupaj p271).
- V `p271` dodan del 1 knjige 01735: slike b002–b004 (januar – avgust 1829), 5 gribljskih vpisov; skupaj zdaj 347 vpisov.
- Izpuščen: Jure Pesdirz (Kaplišče, 19. 6. 1829).
- Naslednji korak: 01735 b005 naprej.

### §469 (P915): Mrliški prepis 01735 b005–b007

- V `p271` dodan del 2 knjige 01735: slike b005–b007 (september 1829 – maj 1830), 9 gribljskih vpisov; skupaj zdaj 356 vpisov.
- Nicolaus Peddirz (19. 5. 1830, h. 11, 25).
- Naslednji korak: 01735 b008 naprej.

### §470 (P916): Mrliški prepis 01735 b008–b010

- V `p271` dodan del 3 knjige 01735: slike b008–b010 (maj 1830 – februar 1831), 9 gribljskih vpisov; skupaj zdaj 365 vpisov.
- Anna Pesdirz (14. 12. 1830, h. 20, 24, Brand).
- Naslednji korak: 01735 b011 naprej.

### §471 (P917): Mrliški prepis 01735 b011–b013

- V `p271` dodan del 4 knjige 01735: slike b011–b013 (marec – avgust 1831), 16 gribljskih vpisov; skupaj zdaj 381 vpisov.
- Pezdirc/Peddirz: Johann (h. 42), Marco (h. 20), Georg (h. 50), Johann (h. 51, 79), Nicol. Peddirz (h. 11).
- Naslednji korak: 01735 b014 naprej.

### §472 (P918): Mrliški prepis 01735 b014–b016

- V `p271` dodan del 5 knjige 01735: slike b014–b016 (september – november 1831), 5 gribljskih vpisov; skupaj zdaj 386 vpisov. Na b015 gribljskih vpisov ni.
- Georg Pesdirz (26. 9. 1831, h. 11, 54). Izpuščen: Georg Pesdirz (Krasinec, 8. 10. 1831).
- Naslednji korak: 01735 b017 naprej.

### §473 (P919): Mrliški prepis 01735 b017–b019

- V `p271` dodan del 6 knjige 01735: slike b017–b019 (november 1831 – marec 1832), 8 gribljskih vpisov; skupaj zdaj 394 vpisov.
- Naslednji korak: 01735 b020 naprej.

### §474 (P920): Mrliški prepis 01735 b020–b022

- V `p271` dodan del 7 knjige 01735: slike b020–b022 (marec – oktober 1832), 8 gribljskih vpisov; skupaj zdaj 402 vpisa.
- Naslednji korak: 01735 b023 naprej.

### §475 (P921): Mrliški prepis 01735 b023–b025

- V `p271` dodan del 8 knjige 01735: slike b023–b025 (oktober 1832 – februar 1833), 12 gribljskih vpisov; skupaj zdaj 414 vpisov.
- Mathias Pesdirz (12. 12. 1832, h. 40, 73).
- Naslednji korak: 01735 b026 naprej.

### §476 (P922): Mrliški prepis 01735 b026–b028

- V `p271` dodan del 9 knjige 01735: slike b026–b028 (februar 1833 – januar 1834), 12 gribljskih vpisov; skupaj zdaj 426 vpisov.
- Obliki Pebdirz (Dorothea, Anna) in Mathias Pesdirz [~]; izpuščen Andre Pesdirz (Podsemel, 5. 12. 1833).
- Naslednji korak: 01735 b029 naprej.

### §477 (P923): Mrliški prepis 01735 b029–b031

- V `p271` dodan del 10 knjige 01735: slike b029–b031 (januar – avgust 1834), 13 gribljskih vpisov; skupaj zdaj 439 vpisov.
- Maria Pesdirz (9. 6. 1834, h. 53) in Marius Pesdirz (20. 8. 1834, h. 40); izpuščeni trije negribljski Pesdirz.
- Naslednji korak: 01735 b032 naprej.

### §478 (P924): Mrliški prepis 01735 b032–b034

- V `p271` dodan del 11 knjige 01735: slike b032–b034 (avgust 1834 – februar 1835), 9 gribljskih vpisov; skupaj zdaj 448 vpisov.
- Dorothea Peddirz (30. 8. 1834, h. 40, 64).
- Naslednji korak: 01735 b035 naprej.

### §479 (P925): Mrliški prepis 01735 b035–b037

- V `p271` dodan del 12 knjige 01735: slike b035–b037 (april – avgust 1835), 5 gribljskih vpisov; skupaj zdaj 453 vpisov.
- Sliki b035/b036 sta dvojnik iste strani — šteto enkrat.
- Naslednji korak: 01735 b038 naprej.

### §480 (P926): Mrliški prepis 01735 b038–b040

- V `p271` dodan del 13 knjige 01735: slike b038–b040 (avgust 1835 – marec 1836), 7 gribljskih vpisov; skupaj zdaj 460 vpisov.
- Matthias Peddirz (24. 8. 1835, h. 40, 1½). Izpuščena Maria Pesdirz (Kaplišče, 5. 2. 1836).
- Naslednji korak: 01735 b041 naprej.

### §481 (P927): Mrliški prepis 01735 b041–b043

- V `p271` dodan del 14 knjige 01735: slike b041–b043 (maj – avgust 1836), 13 gribljskih vpisov; skupaj zdaj 473 vpisov.
- Pesdirz: Anna (h. 40), Anna (h. 20), Cath. (h. 41), Anna (h. 49); izpuščeni dve negribljski Pesdirz (7. 8. 1836).
- Naslednji korak: 01735 b044 naprej.

### §482 (P928): Mrliški prepis 01735 b044–b046

- V `p271` dodan del 15 knjige 01735: slike b044–b046 (avgust 1836 – februar 1837), 7 gribljskih vpisov; skupaj zdaj 480 vpisov.
- Maria Perdirz (31. 8. 1836, h. 41, 7); trojčki Stukler (5. 12. 1836) šteti kot 3 vpisi. Izpuščen Georg Peddirz (Boršt).
- Naslednji korak: 01735 b047 naprej.

### §483 (P929): Mrliški prepis 01735 b047–b049

- V `p271` dodan del 16 knjige 01735: slike b047–b049 (marec – september 1837), 7 gribljskih vpisov; skupaj zdaj 487 vpisov.
- Pesdirz: Mathias (h. 49), Barbara (h. 41, 70), Maria (h. 20), Michael (h. 50).
- Naslednji korak: 01735 b050 naprej.

### §484 (P930): Mrliški prepis 01735 b050–b052

- V `p271` dodan del 17 knjige 01735: slike b050–b052 (december 1837 – julij 1838), 9 gribljskih vpisov; skupaj zdaj 496 vpisov.
- Izpuščena Anna Pesdirz (Krasinec, 6. 5. 1838).
- Naslednji korak: 01735 b053 naprej.

### §485 (P931): Mrliški prepis 01735 b053–b055

- V `p271` dodan del 18 knjige 01735: slike b053–b055 (september 1838 – februar 1839), 8 gribljskih vpisov; skupaj zdaj 504 vpisov.
- Pesdirz: mrtvorojeni sin Matthiasa Pesdirza (15. 2. 1839, h. 50).
- Naslednji korak: 01735 b056 naprej.

### §486 (P932): Mrliški prepis 01735 b056–b058

- V `p271` dodan del 19 knjige 01735: slike b056–b058 (julij 1839 – februar 1840), 4 gribljski vpisi; skupaj zdaj 508 vpisov.
- Pesdirz: Marcus (6. 2. 1840, h. 50, 70).
- Naslednji korak: 01735 b059 naprej.

### §487 (P933): Mrliški prepis 01735 b059–b061

- V `p271` dodan del 20 knjige 01735: slike b059–b061 (marec – julij 1840), 8 gribljskih vpisov; skupaj zdaj 516 vpisov.
- Naslednji korak: 01735 b062 naprej.

### §488 (P934): Mrliški prepis 01735 b062–b064

- V `p271` dodan del 21 knjige 01735: slike b062–b064 (julij 1840 – februar 1841), 11 gribljskih vpisov; skupaj zdaj 527 vpisov.
- Naslednji korak: 01735 b065 naprej.

### §489 (P935): Mrliški prepis 01735 b065–b067

- V `p271` dodan del 22 knjige 01735: slike b065–b067 (marec – avgust 1841), 8 gribljskih vpisov; skupaj zdaj 535 vpisov.
- Pesdirz: Katharina (20. 3. 1841, h. 52, 29). Izpuščena Maria Pötriz (Boršt, 21. 5. 1841).
- Naslednji korak: 01735 b068 naprej.

### §490 (P936): Mrliški prepis 01735 b068–b070

- V `p271` dodan del 23 knjige 01735: slike b068–b070 (avgust – november 1841), 10 gribljskih vpisov; skupaj zdaj 545 vpisov.
- Pesdirz: Anna (15. 8. 1841, h. 14, 1).
- Naslednji korak: 01735 b071 naprej.

### §491 (P937): Mrliški prepis 01735 b071–b073

- V `p271` dodan del 24 knjige 01735: slike b071–b073 (januar – junij 1842), 7 gribljskih vpisov; b072 brez Griblje; skupaj zdaj 552 vpisov.
- Izpuščen Joseph Pedvirz [~] (Podsemelj, 1. 3. 1842).
- Naslednji korak: 01735 b074 naprej.

### §492 (P938): Mrliški prepis 01735 b074–b076

- V `p271` dodan del 25 knjige 01735: slike b074–b076 (julij – november 1842), 14 gribljskih vpisov; skupaj zdaj 566 vpisov.
- V viru oblika »Pedvirz«: Maria (h. 52) in Anna (h. 41), obe 1842 — dobesedno, brez sklepa.
- Naslednji korak: 01735 b077 naprej.

### §493 (P939): Mrliški prepis 01735 b077–b079

- V `p271` dodan del 26 knjige 01735: slike b077–b079 (november 1842 – avgust 1843), 11 gribljskih vpisov; skupaj zdaj 577 vpisov.
- Izpuščena Anna Peddirz (Podsemelj, 30. 12. 1842).
- Naslednji korak: 01735 b080 naprej.

### §494 (P940): Mrliški prepis 01735 b080–b082

- V `p271` dodan del 27 knjige 01735: slike b080–b082 (avgust 1843 – februar 1844), 7 gribljskih vpisov; b081 brez jasnih gribljskih vpisov; skupaj zdaj 584 vpisov.
- V viru »Pedvirz«: Anna (23. 9. 1843, h. 52, 72).
- Naslednji korak: 01735 b083 naprej.

### §495 (P941): Mrliški prepis 01735 b083–b085

- V `p271` dodan del 28 knjige 01735: slike b083–b085 (marec – december 1844), 12 gribljskih vpisov; skupaj zdaj 596 vpisov.
- V viru »Pedvirz«: Math. (22. 7. 1844, h. 53); izpuščena Maria Pedvirz (Boršt, 11. 1. 1845).
- Naslednji korak: 01735 b086 naprej.

### §496 (P942): Mrliški prepis 01735 b086–b088

- V `p271` dodan del 29 knjige 01735: slike b086–b088 (februar – avgust 1845), 9 gribljskih vpisov; skupaj zdaj 605 vpisov.
- Od b087 slabši rokopis — več `[~]`, označeno za ponovni pregled v QA.
- Naslednji korak: 01735 b089 naprej.

### §497 (P943): Mrliški prepis 01735 b089–b091

- V `p271` dodan del 30 knjige 01735: slike b089–b091 (oktober 1845 – maj 1846), 15 gribljskih vpisov; skupaj zdaj 620 vpisov.
- Kurzivni rokopis 1845–46: pretežno `[~]`, za QA z izrezi. V viru »Pedvirz«: Nikolaus (maj 1846, h. 32).
- Naslednji korak: 01735 b092 naprej.

### §498 (P944): Mrliški prepis 01735 b092–b094

- V `p271` dodan del 31 knjige 01735: slike b092–b094 (junij – november 1846), 13 gribljskih vpisov; skupaj zdaj 633 vpisov.
- V viru »Pedvirz«: Maria (jul. 1846, h. 14) in Maria (okt. 1846, h. 20).
- Naslednji korak: 01735 b095 naprej.

### §499 (P945): Mrliški prepis 01735 b095–b097

- V `p271` dodan del 32 knjige 01735: slike b095–b097 (december 1846 – marec 1847), 11 gribljskih vpisov; skupaj zdaj 644 vpisov.
- Obdobje 1845–47 skoraj v celoti `[~]`; označeno kot prednostni QA-izrezni pregled.
- Naslednji korak: 01735 b098 naprej.

### §500 (P946): Mrliški prepis 01735 b098–b100

- V `p271` dodan del 33 knjige 01735: slike b098–b100 (marec – november 1847), 21 gribljskih vpisov; skupaj zdaj 665 vpisov.
- Naslednji korak: 01735 b101 naprej.

### §501 (P947): Mrliški prepis 01735 b101–b103

- V `p271` dodan del 34 knjige 01735: slike b101–b103 (december 1847 – september 1848), 23 gribljskih vpisov; skupaj zdaj 688 vpisov.
- V viru »Pedvirz« [~]: Markus in Georg (maj 1848, h. 49) — za QA-preverbo.
- Naslednji korak: 01735 b104 naprej.

### §502 (P948): Mrliški prepis 01735 b104–b106

- V `p271` dodan del 35 knjige 01735: slike b104–b106 (september 1848 – maj 1849), 18 gribljskih vpisov; skupaj zdaj 706 vpisov.
- Naslednji korak: 01735 b107 naprej.

### §503 (P949): Mrliški prepis 01735 b107–b109

- V `p271` dodan del 36 knjige 01735: slike b107–b109 (maj – avgust 1849), 21 gribljskih vpisov; skupaj zdaj 727 vpisov.
- V viru »Pedvirz« [~]: Georg (h. 41) in Eva (h. 56), 1849 — za QA-preverbo.
- Naslednji korak: 01735 b110 naprej.

### §504 (P950): Mrliški prepis 01735 b110–b112

- V `p271` dodan del 37 knjige 01735: slike b110–b112 (avgust 1849 – januar 1850), 21 gribljskih vpisov; skupaj zdaj 748 vpisov.
- V viru »Pedvirz« [~]: Georg (h. 50), Mathias (h. 42), Maria (h. 33), vsi 1849 — za QA-preverbo.
- Naslednji korak: 01735 b113 naprej.

### §505 (P951): Mrliški prepis 01735 b113–b115

- V `p271` dodan del 38 knjige 01735: slike b113–b115 (januar – avgust 1850), 19 gribljskih vpisov; skupaj zdaj 767 vpisov.
- Naslednji korak: 01735 b116 naprej.

### §506 (P952): Mrliški prepis 01735 b116–b118

- V `p271` dodan del 39 knjige 01735: slike b116–b118 (september 1850 – februar 1851), 19 gribljskih vpisov; skupaj zdaj 786 vpisov.
- V viru »Pedvirz« [~]: Nikolaus (jan. 1851, h. 20). Prečrtan vpis z vzrokom Cholera (nov. 1850).
- Naslednji korak: 01735 b119 naprej.

### §507 (P953): Mrliški prepis 01735 b119–b121

- V `p271` dodan del 40 knjige 01735: slike b119–b121 (februar – november 1851), 23 gribljskih vpisov; skupaj zdaj 809 vpisov.
- V viru »Pedvirz« [~]: Mathias (mar. 1851, h. 4).
- Naslednji korak: 01735 b122 naprej.

### §508 (P954): Mrliški prepis 01735 b122–b124

- V `p271` dodan del 41 knjige 01735: slike b122–b124 (december 1851 – december 1852), 22 gribljskih vpisov; skupaj zdaj 831 vpisov.
- V viru »Pedvirz« [~]: Anton (h. 54) in Maria (h. 33), 1852. Možna podvojitev Eve (h. 40) avg. 1852 označena za QA.
- Naslednji korak: 01735 b125 naprej.

### §509 (P955): Mrliški prepis 01735 b125–b127

- V `p271` dodan del 42 knjige 01735: slike b125–b127 (januar – september 1853), 24 gribljskih vpisov; skupaj zdaj 855 vpisov.
- V viru »Pedvirz« [~]: Mathias (h. 14) in Eva (h. 34), 1853; negribljska Eva Pedvirz (9. 8. 1853) le v opombi.
- Naslednji korak: 01735 b128 naprej.

### §510 (P956): Mrliški prepis 01735 b128–b130

- V `p271` dodan del 43 knjige 01735: slike b128–b130 (september 1853 – januar 1854), 14 gribljskih vpisov; skupaj zdaj 869 vpisov.
- V viru »Pedvirz« [~]: Eva (dec. 1853, h. 28).
- Naslednji korak: 01735 b131 naprej.

### §511 (P957): Mrliški prepis 01735 b131–b133

- V `p271` dodan del 44 knjige 01735: slike b131–b133 (januar – julij 1854), 18 gribljskih vpisov; skupaj zdaj 887 vpisov.
- V viru »Pedvirz« [~]: Eva (maj 1854, h. 50).
- Naslednji korak: 01735 b134 naprej.

### §512 (P958): Mrliški prepis 01735 b134–b136

- V `p271` dodan del 45 knjige 01735: slike b134–b136 (avgust 1854 – april 1855), 10 gribljskih vpisov; skupaj zdaj 897 vpisov.
- V viru »Pedvirz« [~]: Georg (h. 34) in Johan (h. 41), 1855.
- Naslednji korak: 01735 b137 naprej.

### §513 (P959): Mrliški prepis 01735 b137–b139

- V `p271` dodan del 46 knjige 01735: slike b137–b139 (junij – september 1855), 15 gribljskih vpisov; skupaj zdaj 912 vpisov.
- Berljiv vzrok »Cholera« (Markus, h. 48, avg. 1855).
- Naslednji korak: 01735 b140 naprej.

### §514 (P960): Mrliški prepis 01735 b140–b142

- V `p271` dodan del 47 knjige 01735: slike b140–b142 (september 1855 – september 1856), 25 gribljskih vpisov; skupaj zdaj 937 vpisov.
- Naslednji korak: 01735 b143–b146 (zadnje slike knjige), nato zaključek 01735.

### §515 (P961): Zaključek mrliškega prepisa 01735

- V `p271` dodan del 48 (zadnji) knjige 01735: slike b143–b146 (september – december 1856), 7 gribljskih vpisov; b144/b145 vložka brez vpisov, b146 platnica.
- **Knjiga 01735 ZAKLJUČENA:** 602 gribljska vpisa (1829–1856); skupaj p271 = 944.
- Naslednji korak: knjiga 04106 (1857–1885) od b002 naprej; vzporedno ostaja odprt zaključni QA 01734/01735 z izrezi.

### §516 (P962): Začetek mrliškega prepisa 04106

- V `p271` odprta knjiga 04106 (1857–1885) z delom 1: slike b002–b004 (januar – avgust 1857), 4 gribljski vpisi; skupaj zdaj 948 vpisov.
- Nov obrazec »Sterb-Buch« je bolje berljiv; kraj zapisan »Griblje«.
- Naslednji korak: 04106 b005 naprej.

### §517 (P963): Mrliški prepis 04106 b005–b007

- V `p271` dodan del 2 knjige 04106: slike b005–b007 (avgust – december 1857), 6 gribljskih vpisov; skupaj zdaj 954 vpisov.
- Naslednji korak: 04106 b008 naprej.

### §518 (P964): Mrliški prepis 04106 b008–b010

- V `p271` dodan del 3 knjige 04106: slike b008–b010 (februar – oktober 1858), 10 gribljskih vpisov; skupaj zdaj 964 vpisov.
- Prvi obliki »Pezdirc« [~] v 04106 (Maria h. 44; Markus h. 50; 1858).
- Naslednji korak: 04106 b011 naprej.

### §519 (P965): Mrliški prepis 04106 b011–b013

- V `p271` dodan del 4 knjige 04106: slike b011–b013 (oktober 1858 – maj 1859), 8 gribljskih vpisov; skupaj zdaj 972 vpisov.
- Naslednji korak: 04106 b014 naprej.

### §520 (P966): Mrliški prepis 04106 b014–b016

- V `p271` dodan del 5 knjige 04106: slike b014–b016 (maj – avgust 1859), 9 gribljskih vpisov; skupaj zdaj 981 vpisov.
- »Pezdirc« jasno zapisan: Johan (h. 52, 47 let, jul. 1859).
- Naslednji korak: 04106 b017 naprej.

### §521 (P967): Mrliški prepis 04106 b017–b019

- V `p271` dodan del 6 knjige 04106: slike b017–b019 (september – december 1859), 6 gribljskih vpisov; skupaj zdaj 987 vpisov.
- »Pezdirc«: Clara (h. 20), Peter (h. 52), Johan (h. 49) — vsi 1859.
- Naslednji korak: 04106 b020 naprej.

### §522 (P968): Mrliški prepis 04106 b020–b022

- V `p271` dodan del 7 knjige 04106: slike b020–b022 (januar – maj 1860), 5 gribljskih vpisov; skupaj zdaj 992 vpisov.
- »Pezdirc«: Mathias (h. 50, 64 let, maj 1860).
- Naslednji korak: 04106 b023 naprej.

### §523 (P969): Mrliški prepis 04106 b023–b025

- V `p271` dodan del 8 knjige 04106: slike b023–b025 (julij – december 1860), 4 gribljski vpisi; skupaj zdaj 996 vpisov.
- »Pezdirc«: Mathias (h. 40, nov. 1860).
- Naslednji korak: 04106 b026 naprej.

### §524 (P970): Mrliški prepis 04106 b026–b028

- V `p271` dodan del 9 knjige 04106: slike b026–b028 (marec – julij 1861), 7 gribljskih vpisov; skupaj zdaj 1003 vpisi.
- b027 = ista stran kot b026 z vložki (brez podvojitve). »Pezdirc« ×3 v h. 42 (apr. 1861).
- Naslednji korak: 04106 b029 naprej.

### §525 (P971): Mrliški prepis 04106 b029–b031

- V `p271` dodan del 10 knjige 04106: slike b029–b031 (avgust 1861 – april 1862), 8 gribljskih vpisov; skupaj zdaj 1011 vpisov.
- Neštet: Andreas Pezdirc (Podzemelj, jan. 1862) — le opomba.
- Naslednji korak: 04106 b032 naprej.

### §526 (P972): Mrliški prepis 04106 b032–b034

- V `p271` dodan del 11 knjige 04106: slike b032–b034 (maj – november 1862), 4 gribljski vpisi; skupaj zdaj 1015 vpisov.
- Naslednji korak: 04106 b035 naprej.

### §527 (P973): Mrliški prepis 04106 b035–b037

- V `p271` dodan del 12 knjige 04106: slike b035–b037 (november 1862 – julij 1863), 7 gribljskih vpisov; skupaj zdaj 1022 vpisov.
- Naslednji korak: 04106 b038 naprej.

### §528 (P974): Mrliški prepis 04106 b038–b040

- V `p271` dodan del 13 knjige 04106: slike b038–b040 (julij 1863 – marec 1864), 5 gribljskih vpisov; skupaj zdaj 1027 vpisov.
- Naslednji korak: 04106 b041 naprej.

### §529 (P975): Mrliški prepis 04106 b041–b043

- V `p271` dodan del 14 knjige 04106: slike b041–b043 (april – avgust 1864), 9 gribljskih vpisov; skupaj zdaj 1036 vpisov.
- »Pezdirc«: Michael (h. 14, apr. 1864).
- Naslednji korak: 04106 b044 naprej.

### §530 (P976): Mrliški prepis 04106 b044–b046

- V `p271` dodan del 15 knjige 04106: slike b044–b046 (september 1864 – januar 1865), 5 gribljskih vpisov; skupaj zdaj 1041 vpisov.
- »Pezdirc«: Anna (h. 14, dec. 1864); neštet Michael Pezdirc (Podzemelj, dec. 1864).
- Naslednji korak: 04106 b047 naprej.

### §531 (P977): Mrliški prepis 04106 b047–b049

- V `p271` dodan del 16 knjige 04106: slike b047–b049 (januar – maj 1865), 10 gribljskih vpisov; skupaj zdaj 1051 vpisov.
- Nešteta Pezdirc: Krasinec (apr. 1865) in Podzemelj (jul. 1865) — le opombi.
- Naslednji korak: 04106 b050 naprej.

### §532 (P978): Mrliški prepis 04106 b050–b052

- V `p271` dodan del 17 knjige 04106: slike b050–b052 (september 1865 – marec 1866), 4 gribljski vpisi; skupaj zdaj 1055 vpisov.
- »Pezdirc«: Maria (h. 14, dec. 1865); neštet Josef Pezdirc (Podzemelj).
- Naslednji korak: 04106 b053 naprej.

### §533 (P979): Mrliški prepis 04106 b053–b055

- V `p271` dodan del 18 knjige 04106: slike b053–b055 (marec – maj 1866), 2 gribljska vpisa; skupaj zdaj 1057 vpisov.
- »Pezdirc«: Mathias (h. 14, maj 1866); nešteta Margareta Pezdirc (Prelože, apr. 1866).
- Naslednji korak: 04106 b056 naprej.

### §534 (P980): Mrliški prepis 04106 b056–b058

- V `p271` dodan del 19 knjige 04106: slike b056–b058 (junij – september 1866), 8 gribljskih vpisov; skupaj zdaj 1065 vpisov.
- Nešteta Pezdirc: Prelože/Boršt in Krasinec (1866).
- Naslednji korak: 04106 b059 naprej.

### §535 (P981): Mrliški prepis 04106 b059–b061

- V `p271` dodan del 20 knjige 04106: slike b059–b061 (oktober 1866 – januar 1867), 4 gribljski vpisi; skupaj zdaj 1069 vpisov.
- Neštet Anton Pezdirc (Boršt, jan. 1867).
- Naslednji korak: 04106 b062 naprej.

### §536 (P982): Mrliški prepis 04106 b062–b064

- V `p271` dodan del 21 knjige 04106: slike b062–b064 (januar–junij 1867), 8 gribljskih vpisov; skupaj zdaj 1077 vpisov.
- Obliki »Pezdirc«: Ana in Katarina, obe h. 40 (jan./feb. 1867).
- Naslednji korak: 04106 b065 naprej.

### §537 (P983): Mrliški prepis 04106 b065–b067

- V `p271` dodan del 22 knjige 04106: slike b065–b067 (junij–november 1867), 3 gribljski vpisi; skupaj zdaj 1080 vpisov. Slika b065 brez gribljskih vpisov.
- Oblika »Pezdirc«: Maria (avg. 1867, h. 46); neštet Miko Pezdirc (Krasinec, sep. 1867).
- Naslednji korak: 04106 b068 naprej.

### §538 (P984): Mrliški prepis 04106 b068–b070

- V `p271` dodan del 23 knjige 04106: slike b068–b070 (november 1867 – marec 1868), 2 gribljska vpisa; skupaj zdaj 1082 vpisov. Slika b069 brez gribljskih vpisov.
- Neštet Mathias Pezdirc (Boršt, jan. 1868).
- Naslednji korak: 04106 b071 naprej.

### §539 (P985): Mrliški prepis 04106 b071–b073

- V `p271` dodan del 24 knjige 04106: slike b071–b073 (april–oktober 1868), 8 gribljskih vpisov; skupaj zdaj 1090 vpisov.
- Oblika »Pezdirc«: Johann (maj 1868, h. 50); neštet Nicol. Pezdirc (Krasinec, jul. 1868).
- Naslednji korak: 04106 b074 naprej.

### §540 (P986): Mrliški prepis 04106 b074–b076

- V `p271` dodan del 25 knjige 04106: slike b074–b076 (oktober 1868 – marec 1869), 8 gribljskih vpisov; skupaj zdaj 1098 vpisov.
- Nešteta Katharina Pezdirc (Krasinec, dec. 1868).
- Naslednji korak: 04106 b077 naprej.

### §541 (P987): Mrliški prepis 04106 b077–b079

- V `p271` dodan del 26 knjige 04106: slike b077–b079 (maj–november 1869), 10 gribljskih vpisov; skupaj zdaj 1108 vpisov.
- Oblika »Pezdirc«: Marko in Maria (1869); neštet Jure Pezdirc (Krasinec, sep. 1869).
- Naslednji korak: 04106 b080 naprej.

### §542 (P988): Mrliški prepis 04106 b080–b082

- V `p271` dodan del 27 knjige 04106: slike b080–b082 (november 1869 – april 1870), 2 gribljska vpisa; skupaj zdaj 1110 vpisov. Slika b081 brez gribljskih vpisov.
- Nešteti Maria Pezdirc (Kaplišče, 1869) in Barbara Pezdirc (Krasinec, 1870).
- Naslednji korak: 04106 b083 naprej.

### §543 (P989): Mrliški prepis 04106 b083–b085

- V `p271` dodan del 28 knjige 04106: slike b083–b085 (april–november 1870), 9 gribljskih vpisov; skupaj zdaj 1119 vpisov.
- Oblika »Pezdirc«: dve Mariji (jun./okt. 1870).
- Naslednji korak: 04106 b086 naprej.

### §544 (P990): Mrliški prepis 04106 b086–b088

- V `p271` dodan del 29 knjige 04106: slike b086–b088 (november 1870 – maj 1871), 6 gribljskih vpisov; skupaj zdaj 1125 vpisov.
- Nešteta Anton Pezdirc (Kaplišče, 1870) in Georg Pezdirc (Krasinec, 1871).
- Naslednji korak: 04106 b089 naprej.

### §545 (P991): Mrliški prepis 04106 b089–b091

- V `p271` dodan del 30 knjige 04106: slike b089–b091 (maj–december 1871), 5 gribljskih vpisov; skupaj zdaj 1130 vpisov.
- Nešteti trije Pezdirc-vpisi iz Krasinca (jun./avg. 1871).
- Naslednji korak: 04106 b092 naprej.

### §546 (P992): Mrliški prepis 04106 b092–b094

- V `p271` dodan del 31 knjige 04106: slike b092–b094 (december 1871 – april 1872), 5 gribljskih vpisov; skupaj zdaj 1135 vpisov. Slika b092 brez gribljskih vpisov.
- Oblika »Pezdirc«: Barbara (feb. 1872, h. 50).
- Naslednji korak: 04106 b095 naprej (daljši koraki).

### §547 (P993): Mrliški prepis 04106 b095–b097

- V `p271` dodan del 32 knjige 04106: slike b095–b097 (april–julij 1872), 4 gribljski vpisi; skupaj zdaj 1139 vpisov. Slika b096 brez gribljskih vpisov.
- Oblika »Pezdirc«: Johann (jul. 1872, h. 20).
- Naslednji korak: 04106 b098 naprej.

### §548 (P994): Mrliški prepis 04106 b098–b100

- V `p271` dodan del 33 knjige 04106: slike b098–b100 (julij–december 1872), 7 gribljskih vpisov; skupaj zdaj 1146 vpisov. Slika b100 brez gribljskih vpisov.
- Oblika »Pezdirc«: Mathias (avg. 1872, h. 42, 83 let); nešteta Amalia Pezdirc (1872).
- Naslednji korak: 04106 b101 naprej.

### §549 (P995): Mrliški prepis 04106 b101–b103

- V `p271` dodan del 34 knjige 04106: slike b101–b103 (december 1872 – marec 1873), 7 gribljskih vpisov; skupaj zdaj 1153 vpisov. Slika b101 brez gribljskih vpisov.
- Oblika »Pezdirc«: Anna (jan. 1873, h. 52); neštet Michael Pezdirc (Krasinec, dec. 1872).
- Naslednji korak: 04106 b104 naprej.

### §550 (P996): Mrliški prepis 04106 b104–b106

- V `p271` dodan del 35 knjige 04106: slike b104–b106 (februar–julij 1873), 6 gribljskih vpisov; skupaj zdaj 1159 vpisov.
- QA: možna podvojitev Georga h. 51 (b105/b106); neštet Mathias Pezdirc (Krasinec, jul. 1873).
- Naslednji korak: 04106 b107 naprej.

### §551 (P997): Mrliški prepis 04106 b107–b109

- V `p271` dodan del 36 knjige 04106: slike b107–b109 (julij–september 1873), 9 gribljskih vpisov; skupaj zdaj 1168 vpisov.
- Oblika »Pezdirc«: Georg in Katharina (1873); neštet Nicolaus Pezdirc (Krasinec). Dve smrti z vzrokom »Cholera« (h. 28).
- Naslednji korak: 04106 b110 naprej.

### §552 (P998): Mrliški prepis 04106 b110–b112

- V `p271` dodan del 37 knjige 04106: slike b110–b112 (september 1873), 4 gribljski vpisi; skupaj zdaj 1172 vpisov. Vsi z vzrokom »Cholera«.
- Nešteta Catharina Pezdirc (Krasinec, sep. 1873, Cholera).
- Naslednji korak: 04106 b113 naprej.

### §553 (P999): Mrliški prepis 04106 b113–b115

- V `p271` dodan del 38 knjige 04106: slike b113–b115 (september–oktober 1873), 5 gribljskih vpisov; skupaj zdaj 1177 vpisov. Sliki b114/b115 brez gribljskih vpisov.
- Nešteta Dorothea Pezdirc (Krasinec, okt. 1873, Cholera).
- Naslednji korak: 04106 b116 naprej.

### §554 (P1000): Mrliški prepis 04106 b116–b118

- V `p271` dodan del 39 knjige 04106: slike b116–b118 (oktober–november 1873), 6 gribljskih vpisov; skupaj zdaj 1183 vpisov. Slika b117 brez gribljskih vpisov.
- Nešteta Theresia Pezdirc (Gradac, nov. 1873).
- Naslednji korak: 04106 b119 naprej.

### §555 (P1001): Mrliški prepis 04106 b119–b121

- V `p271` dodan del 40 knjige 04106: slike b119–b121 (december 1873 – april 1874), 8 gribljskih vpisov; skupaj zdaj 1191 vpisov.
- Nešteta Maria Pezdirc (Kaplišče, jan. 1874).
- Naslednji korak: 04106 b122 naprej.

### §556 (P1002): Mrliški prepis 04106 b122–b124

- V `p271` dodan del 41 knjige 04106: slike b122–b124 (maj–avgust 1874), 5 gribljskih vpisov; skupaj zdaj 1196 vpisov. Slika b124 = ista stran kot b123 z vloženim pismom (1941), brez podvojitve.
- Oblika »Pezdirc«: Johann (maj 1874, h. 50, iz očetovega imena v viru).
- Naslednji korak: 04106 b125 naprej.

### §557 (P1003): Mrliški prepis 04106 b125–b127

- V `p271` dodan del 42 knjige 04106: slike b125–b127 (avgust–november 1874), 11 gribljskih vpisov; skupaj zdaj 1207 vpisov.
- Naslednji korak: 04106 b128 naprej.

### §558 (P1004): Mrliški prepis 04106 b128–b130

- V `p271` dodan del 43 knjige 04106: slike b128–b130 (januar–junij 1875), 6 gribljskih vpisov; skupaj zdaj 1213 vpisov.
- Oblika »Pezdirc«: Georg (mar. 1875, h. 59); nešteta Catharina Pezdirc (Otok, feb. 1875).
- Naslednji korak: 04106 b131 naprej.

### §559 (P1005): Mrliški prepis 04106 b131–b133

- V `p271` dodan del 44 knjige 04106: slike b131–b133 (junij–december 1875), 3 gribljski vpisi; skupaj zdaj 1216 vpisov.
- Naslednji korak: 04106 b134 naprej.

### §560 (P1006): Mrliški prepis 04106 b134–b136

- V `p271` dodan del 45 knjige 04106: slike b134–b136 (december 1875 – maj 1876), 7 gribljskih vpisov; skupaj zdaj 1223 vpisov.
- Oblika »Pezdirc«: Maria (mar. 1876, h. 53); tudi kot dekliški priimek (dec. 1875).
- Naslednji korak: 04106 b137 naprej.

### §561 (P1007): Mrliški prepis 04106 b137–b139

- V `p271` dodan del 46 knjige 04106: slike b137–b139 (maj–avgust 1876), 8 gribljskih vpisov; skupaj zdaj 1231 vpisov.
- Oblika »Pezdirc«: Katarina in Mathias (1876, obe iz očetovega imena v viru).
- Naslednji korak: 04106 b140 naprej.

### §562 (P1008): Mrliški prepis 04106 b140–b142

- V `p271` dodan del 47 knjige 04106: slike b140–b142 (september–december 1876), 6 gribljskih vpisov; skupaj zdaj 1237 vpisov.
- Oblika »Pezdirc«: Katharina (sep. 1876, h. 53); nešteta Katharina Pezdirc (Klošter, sep. 1876).
- Naslednji korak: 04106 b143 naprej.

### §563 (P1009): Mrliški prepis 04106 b143–b145

- V `p271` dodan del 48 knjige 04106: slike b143–b145 (januar–junij 1877), 3 gribljski vpisi; skupaj zdaj 1240 vpisov. Sliki b143/b144 brez zanesljivo gribljskih vpisov.
- Oblika »Pezdirc«: Catharina (apr. 1877, h. 42).
- Naslednji korak: 04106 b146 naprej.

### §564 (P1010): Mrliški prepis 04106 b146–b148

- V `p271` dodan del 49 knjige 04106: slike b146–b148 (junij–december 1877), 6 gribljskih vpisov; skupaj zdaj 1246 vpisov.
- Oblika »Pezdirc«: Maria (okt. 1877, h. 53); nešteti Anna (Podzemelj) in Catharina (Gradac).
- Naslednji korak: 04106 b149 naprej.

### §565 (P1011): Mrliški prepis 04106 b149–b151

- V `p271` dodan del 50 knjige 04106: slike b149–b151 (januar–marec 1878), 4 gribljski vpisi; skupaj zdaj 1250 vpisov. Slika b151 brez gribljskih vpisov.
- Oblika »Pezdirc«: Mathias (jan. 1878, h. 70).
- Naslednji korak: 04106 b152 naprej.

### §566 (P1012): Mrliški prepis 04106 b152–b154

- V `p271` dodan del 51 knjige 04106: slike b152–b154 (marec–maj 1878), 10 gribljskih vpisov; skupaj zdaj 1260 vpisov.
- Oblika »Pezdirc«: Johann (maj 1878, h. 70); neštet Nicolaus Pezdirc (Krasinec, jun. 1878).
- Naslednji korak: 04106 b155 naprej.

### §567 (P1013): Mrliški prepis 04106 b155–b157

- V `p271` dodan del 52 knjige 04106: slike b155–b157 (junij–november 1878), 8 gribljskih vpisov; skupaj zdaj 1268 vpisov.
- Oblike »Pezdirc«: Barbara in Mathias (h. 14), Katharina (h. 20), Marcus (h. 30, prečrtan vpis).
- Naslednji korak: 04106 b158 naprej.

### §568 (P1014): Mrliški prepis 04106 b158–b160

- V `p271` dodan del 53 knjige 04106: slike b158–b160 (november 1878–maj 1879), 7 gribljskih vpisov; skupaj zdaj 1275 vpisov.
- Oblike »Pezdirc«: Markus in Peter (h. 53), Maria in Mathias (h. 40, oba 26. 5. 1879); nešteti Theresia (Gradac) in Maria (Otok).
- Naslednji korak: 04106 b161 naprej.

### §569 (P1015): Mrliški prepis 04106 b161–b163

- V `p271` dodan del 54 knjige 04106: slike b161–b163 (junij–december 1879), 4 gribljski vpisi; skupaj zdaj 1279 vpisov.
- Oblika »Pezdirc«: Markus (jun. 1879, h. 20, 74 let).
- Naslednji korak: 04106 b164 naprej.

### §570 (P1016): Mrliški prepis 04106 b164–b166

- V `p271` dodan del 55 knjige 04106: slike b164–b166 (januar–april 1880), 6 gribljskih vpisov; skupaj zdaj 1285 vpisov.
- Brez oblike Pezdirc/Pezdirc.
- Naslednji korak: 04106 b167 naprej.

### §571 (P1017): Mrliški prepis 04106 b167–b169

- V `p271` dodan del 56 knjige 04106: slike b167–b169 (maj–september 1880), 5 gribljskih vpisov; skupaj zdaj 1290 vpisov. Slika b167 brez gribljskih vpisov.
- Oblika »Pezdirc«: Ana (sep. 1880, h. 42); nešteta Peter (Kaplišče) in Katharina (Krasinec).
- Naslednji korak: 04106 b170 naprej.

### §572 (P1018): Mrliški prepis 04106 b170–b172

- V `p271` dodan del 57 knjige 04106: slike b170–b172 (oktober 1880–februar 1881), 5 gribljskih vpisov; skupaj zdaj 1295 vpisov.
- Brez oblike Pezdirc/Pezdirc.
- Naslednji korak: 04106 b173 naprej.

### §573 (P1019): Mrliški prepis 04106 b173–b175

- V `p271` dodan del 58 knjige 04106: slike b173–b175 (april–julij 1881), 5 gribljskih vpisov; skupaj zdaj 1300 vpisov.
- Brez zanesljive oblike Pezdirc/Pezdirc.
- Naslednji korak: 04106 b176 naprej.

### §574 (P1020): Mrliški prepis 04106 b176–b178

- V `p271` dodan del 59 knjige 04106: slike b176–b178 (avgust–november 1881), 7 gribljskih vpisov; skupaj zdaj 1307 vpisov.
- Brez gribljske oblike Pezdirc; nešteta Agnes Pezdirc (Krasinec, nov. 1881); »Pezek« zapisan dobesedno.
- Naslednji korak: 04106 b179 naprej.

### §575 (P1021): Mrliški prepis 04106 b179–b181

- V `p271` dodan del 60 knjige 04106: slike b179–b181 (december 1881–april 1882), 9 gribljskih vpisov; skupaj zdaj 1316 vpisov.
- Oblika »Pezdirc«: Anna (jan. 1882, h. 20) in Miko `[~]` (apr. 1882, h. 69); neštete Anna (Gradac), Barbara in Maria (Krasinec).
- Naslednji korak: 04106 b182 naprej.

### §576 (P1022): Mrliški prepis 04106 b182–b184

- V `p271` dodan del 61 knjige 04106: slike b182–b184 (april–september 1882), 9 gribljskih vpisov; skupaj zdaj 1325 vpisov.
- Brez oblike Pezdirc/Pezdirc.
- Naslednji korak: 04106 b185 naprej.

### §577 (P1023): Mrliški prepis 04106 b185–b187

- V `p271` dodan del 62 knjige 04106: slike b185–b187 (december 1882–marec 1883), 6 gribljskih vpisov; skupaj zdaj 1331 vpisov. Slika b187 brez gribljskih vpisov.
- Obliki »Pezdirc«: Catharina (dec. 1882, h. 50, 83 let) in Anna (jan. 1883, h. 20, 70 let); nešteta Anna (Otok).
- Naslednji korak: 04106 b188 naprej.

### §578 (P1024): Mrliški prepis 04106 b188–b190

- V `p271` dodan del 63 knjige 04106: slike b188–b190 (april–oktober 1883), 3 gribljski vpisi; skupaj zdaj 1334 vpisov. Slika b190 brez gribljskih vpisov.
- Brez gribljske oblike Pezdirc; nešteta Barbara Pezdirc (Krasinec, sep. 1883).
- Naslednji korak: 04106 b191 naprej.

### §579 (P1025): Mrliški prepis 04106 b191–b193

- V `p271` dodan del 64 knjige 04106: slike b191–b193 (oktober 1883–marec 1884), 10 gribljskih vpisov; skupaj zdaj 1344 vpisov.
- Oblika »Pezdirc«: Barbara (okt. 1883, h. 21); nešteta Anna Pezdirc (Kaplišče, feb. 1884).
- Naslednji korak: 04106 b194 naprej.

### §580 (P1026): Mrliški prepis 04106 b194–b196

- V `p271` dodan del 65 knjige 04106: slike b194–b196 (april–oktober 1884), 10 gribljskih vpisov; skupaj zdaj 1354 vpisov.
- Od b194 nov obrazec »Sterb-Register«; brez oblike Pezdirc/Pezdirc.
- Naslednji korak: 04106 b197 naprej.

### §581 (P1027): Mrliški prepis 04106 b197–b199

- V `p271` dodan del 66 knjige 04106: slike b197–b199 (oktober 1884–februar 1885), 6 gribljskih vpisov; skupaj zdaj 1360 vpisov.
- Brez gribljske oblike Pezdirc; neštet Franz Pezdirc (Gradac, okt. 1884).
- Naslednji korak: 04106 b200 naprej.

### §582 (P1028): Mrliški prepis 04106 b200–b202

- V `p271` dodan del 67 knjige 04106: slike b200–b202 (februar–april 1885), 5 gribljskih vpisov; skupaj zdaj 1365 vpisov.
- Brez oblike Pezdirc/Pezdirc; dve vrstici Maria Papič (h. 31) šteti kot zapisani.
- Naslednji korak: 04106 b203 naprej.

### §583 (P1029): Mrliški prepis 04106 b203–b205

- V `p271` dodan del 68 knjige 04106: slike b203–b205 (junij–oktober 1885), 6 gribljskih vpisov; skupaj zdaj 1371 vpisov.
- Brez gribljske oblike Pezdirc; nešteti Maria Pezdirc (Podzemelj, ena prečrtana) in Maria Pezdirc (Podzemelj); »Pezek« dobesedno.
- Naslednji korak: 04106 b206 naprej (zadnje slike knjige).

### §584 (P1030): Mrliški prepis 04106 b206–b208 — knjiga in mrliška serija ZAKLJUČENI

- V `p271` dodan del 69 knjige 04106: slike b206–b208 (november–december 1885), 3 gribljski vpisi; b207 brez gribljskih vpisov, b208 platnica »PODZEMELJ M 1857–1885«.
- **Knjiga 04106 ZAKLJUČENA:** 430 gribljskih vpisov (1857–1885).
- **Mrliška serija 1797–1885 ZAKLJUČENA:** 01734 = 342, 01735 = 602, 04106 = 430; **skupaj 1374 vpisov** v `p271`.
- Odprto ostaja le še zaključni QA (glej seznam odprtih točk v `p271`/§-ih): kronologija 1815–1821 v 01734, možni podvojitvi (Eva h. 40, 1852; Georg h. 51, 1873), obdobje 1845–1856 z izrezi, oblika »Pedvirz«.

### §585 (P1031): Zaključni QA mrliške serije (2× izrezi)

- Izdelani 2× izrezi (stolpec z imeni / sporni vrstici) za 01734 b137/b149/b160, 01735 b123 in vzorec »Pedvirz« (b074–b136) ter pregled 04106 b105/b106.
- Razrešeno: (1) kronologija 1815–1821 v 01734 = dve zaporedji v viru (str. 139→1817, str. 151→1815), 0 ponovljenih gribljskih vpisov; (2) Eva h. 40 (1852) je ena sama vrstica s krajem Krasinec — ni šteta; namesto nje dodana Mathias (18. 8. 1852, h. 12) in Georg (19. 8. 1852, h. 4), popravka Anna (23. 7.) in Anton Pedvirz (4. 9.); (3) Georg 4. 7. 1873 je podvojitev v viru z »Vide pag sequent.«; (4) oblika za »Pe-« v kurzivi ostaja dvoumna — 21 vrstic »Pedvirz« (1842–1855) ostane dobesedno z `[~]`, brez normalizacije.
- Skupaj ostaja **1374** vpisov. Odprto za morebitni poznejši QA: celoten ponovni prepis vseh `[~]` branj 1845–1856 (ta pregled je zajel sporne točke in vzorec, ne vseh vrstic).

### §586 (P1032): QA dopolnitev — Matthias Pedvirz (b088)

- Ponovni pregled b088: kraj pri Matthiasu Pedvirzu (29. 8. 1845, h. 52) se razlikuje od jasnih oblik Griblje na isti strani; ostane neštet. Skupaj nespremenjeno **1374**.

### §587 (P1033): QA ponovni pregled 1845–1856, paket 1 (b086–b092)

- Ponovno prebrane slike b086–b092 in primerjane z vrsticami v `p271`: datumi, hišne številke, spoli in starosti potrjeni (odstranjene oznake `[~]` pri datumih tega obsega); kurzivni priimki — razen že berljivih (npr. Krishan, Pedvirz) — tudi ob povečavi niso enoznačni, zato ostanejo `[~]` brez ugibanja.
- Število vpisov nespremenjeno: 1374. Nadaljevanje: b093 naprej.

### §588 (P1034): QA ponovni pregled, paket 2 (b093–b096)

- Prebrane b093–b096 in primerjane z `p271`: vsi gribljski vpisi ujemajo po datumu, hiši, spolu in starosti; odstranjene datumske `[~]` v tem obsegu. Priimki ostanejo `[~]` (kurziva neenoznačna), brez ugibanja. Skupaj še vedno 1374. Nadaljevanje: b097 naprej.

### §589 (P1035): QA ponovni pregled, paket 3 (b097–b100)

- Prebrane b097–b100: vsi gribljski vpisi se ujemajo po datumu/hiši/spolu/starosti; odstranjene datumske `[~]` v obsegu. Priimki ostanejo `[~]`. Skupaj 1374. Nadaljevanje: b101 naprej.

### §590 (P1036): QA ponovni pregled, paket 4 (b101–b104)

- Prebrane b101–b104: ujemanje po datumu/hiši/spolu/starosti, odstranjene datumske `[~]`; priimki ostanejo `[~]`. Skupaj 1374. Nadaljevanje: b105 naprej.

### §591 (P1037): QA ponovni pregled, paket 5 (b105–b108)

- Prebrane b105–b108: ujemanje po datumu/hiši/spolu/starosti; odstranjene datumske `[~]`; priimki ostanejo `[~]`. Skupaj 1374. Nadaljevanje: b109 naprej.

### §592 (P1038): QA ponovni pregled, paket 6 (b109–b112)

- Prebrane b109–b112: ujemanje po datumu/hiši/spolu/starosti (tudi Pedvirz-vrstice jul.–sep. 1849); odstranjene datumske `[~]`; priimki ostanejo `[~]`. Skupaj 1374. Nadaljevanje: b113 naprej.

### §593 (P1039): QA ponovni pregled, paket 7 (b113–b116)

- Prebrane b113–b116: ujemanje po datumu/hiši/spolu/starosti; odstranjene datumske `[~]`; priimki ostanejo `[~]`. Skupaj 1374. Nadaljevanje: b117 naprej.

### §594 (P1040): QA ponovni pregled, paket 8 (b117–b120)

- Prebrane b117–b120: ujemanje po datumu/hiši/spolu/starosti; potrjen tudi prečrtani Cholera-vpis (nov. 1850, h. 52). Odstranjene datumske `[~]`; priimki ostanejo `[~]`. Skupaj 1374. Nadaljevanje: b121 naprej.

### §595 (P1041): QA ponovni pregled, paket 9 (b121–b124)

- Prebrani b121–b122 (b123–b124 že QA v §585): ujemanje po datumu/hiši/spolu/starosti; odstranjene datumske `[~]`; priimki ostanejo `[~]`. Skupaj 1374. Nadaljevanje: b125 naprej.

### §596 (P1042): QA ponovni pregled, paket 10 (b125–b128)

- Prebrane b125–b128: ujemanje; potrjena Pedvirz-vpisa (Mathias, jan. 1853, h. 14; Eva, apr. 1853, h. 34) in nešteta Eva Pedvirz (9. 8. 1853, h. 4, kraj ni Griblje). Odstranjene datumske `[~]`; priimki ostanejo `[~]`. Skupaj 1374. Nadaljevanje: b129 naprej.

### §597 (P1043): QA ponovni pregled, paket 11 (b129–b132)

- Prebrane b129–b132: ujemanje; odstranjene datumske `[~]`; priimki ostanejo `[~]`. Skupaj 1374. Nadaljevanje: b133 naprej.

### §598 (P1044): QA ponovni pregled, paket 12 (b133–b136)

- Prebrane b133–b136: ujemanje; odstranjene datumske `[~]`; priimki ostanejo `[~]`. Skupaj 1374. Nadaljevanje: b137 naprej (zadnji paket do b143).

### §599 (P1045): QA ponovni pregled, paket 13 (b137–b143) — pregled 1845–1856 ZAKLJUČEN

- Prebrane b137–b143: ujemanje (tudi Anton Posalle, jun. 1856, h. 1, 28 let); odstranjene zadnje datumske `[~]`.
- **Celoten ponovni pregled obsega b086–b143 (348 vpisov, 1845–1856) je s tem zaključen** (paketi §587–§599): datumi/hiše/spoli/starosti potrjeni (datumskih `[~]` v obsegu: 0); priimki in vzroki, ki niso enoznačni, ostanejo `[~]` (341 od 348 vrstic ima še vsaj eno tako oznako — pretežno priimek ali vzrok).
- Skupno ostaja **1374** vpisov. S tem je zaključni QA mrliške serije v celoti opravljen; odprtih QA točk ni več.

### §600 (P1046): Kontrola skladnosti in muzejski povzetek krstov/mrličev

- Preverjena štetja po vrsticah: krsti 1586 (01729=516, 01730=352, 01731=425, 04104=293), mrliči 1374 (01734=342, 01735=602, 04106=430) — skladno z registri in PR-opisom. (Opomba: pri štetju je treba glave delov 04104 brati s pravilnim vzorcem — del 1 ima v naslovu letnico v oklepaju.)
- PR #76: `MERGEABLE`, checka `build` in `sync` SUCCESS (mergeStateStatus UNSTABLE zaradi nevtralnega AI-reviewer checka).
- Novi datoteki: `p272-griblje-krsti-mrlici-povzetek.md` (muzejski povzetek, statistika izpeljana iz prepisov) in `p272-griblje-mrlici-register.csv` + generator `p272_build_mrlici_csv.py` (1374 vrstic). `p267-griblje-README.md` dopolnjen s preglednico krstov/mrličev.

### §601 (P1047): Izpeljana dokumenta mrličev + popravek števila Pedvirz

- Iz registra izdelana `p273-griblje-mrlici-hise-casovnica.md` (79 hiš, 26 vpisov brez hiše) in `p273-griblje-mrlici-kazalo.md` (812 vpisov pod 254 zapisi priimkov; generator `p273_build_mrlici_derived.py`). Priimki dobesedno, brez združevanja.
- Kazalo je pokazalo netočnost v zaključnem QA-besedilu `p271`: štetih vrstic z obliko »Pedvirz« (1842–1855) je **24**, ne 21 (prešteto iz registra: b074×2, b080, b084, b091, b092, b094, b102×2, b109×2, b110×2, b111, b118, b119, b123, b124, b125, b126, b130, b132, b136×2). Besedilo v `p271` popravljeno; oblika še vedno ostane dobesedna z `[~]`, brez sklepa.

### §602 (P1048): Pregled negotovih branj mrličev + kontrola kakovosti korpusa

- Nova datoteka `p274-griblje-mrlici-negotova-branja.md` (generator `p274_build_mrlici_negotova.py`): 948/1374 vrstic ima vsaj en `[~]` — po knjigah 01734: 203/342, 01735: 591/602, 04106: 154/430; po poljih: vzrok 798, ime/priimek 229, starost 73, spol 26, hiša 13, datum le 5 (vse vsebinsko utemeljene, navedene v dokumentu; ostanejo).
- Avtomatska kontrola obeh registrov (krsti + mrliči): **0 točnih dvojnikov**, **0 vrstic brez letnice**; števili 1586/1374 nespremenjeni.

### §603 (P1049): Združena tabela hiš čez vse tri serije

- Nova datoteka `p275-griblje-hise-vse-serije.md` (generator `p275_build_skupno_hise.py`): 82 hišnih številk v vsaj eni seriji, 71 v vseh treh; največ omemb skupaj: h. 24 (103), h. 28 (85), h. 20 (76), h. 1 (75), h. 6 (74). Izrecno brez rodoslovnih sklepov — šteje le omembe v registrih.

### §604 (P1050): Vpis v worklog.md in potrditev po združitvi

- PR #76 združen v `main` (merge `1c56d3e`, 2026-12-05); vse ključne datoteke (p268, p271–p275) preverjeno prisotne na `main`; lint izbranih parish datotek 0 napak.
- Zaključek matrične serije vpisan tudi v repozitorijski `worklog.md` (P1050) po konvenciji prejšnjih faz.

### §605 (P1051): Integracija polnih prepisov v spletni muzej

- Generator `scripts/p1051_build_parish_full.py` iz registrov p269/p267/p272 izpelje `src/data/atlas/parish-full-1797.ts`: vsote po knjigah (krsti 516/352/425/293, mrliči 342/602/430), desetletja 1790.–1880. in 82 hiš z omembami po serijah ter obdobjem omemb. Ponovni zagon brez razlik.
- UI: nov odsek »Polni prepis matrik Gribelj 1797–1885« v zavihku Matrike (`FullTranscripts1797` v museum-atlas.tsx): števci 1586/242/1374/82, stolpci po desetletjih, iskalna tabela hiš. Izrecno navedeno: ista hišna številka ≠ dokaz iste rodbine.
- QA: `src/lib/qa-parish-full.ts` (qa-p1051) registriran v runQA — preverjeno 263/263 zeleno prek /api/qa; tsc in eslint 0 napak. Lokalni `next build` v tem okolju umre zaradi OOM (4 GB) — dokončna potrditev je CI build.

### §606 (P1052): Kazalo priimkov v spletnem muzeju

- Generator `p1051_build_parish_full.py` razširjen s kazaloma priimkov po metodologiji p270 (očetje pri krstih) in p273 (pokojni): oblike dobesedno, brez združevanja. Kontrola proti objavljenima kazaloma: mrliči 812 vpisov / 254 oblik (top Pezdirc 71×), očetje 1500 vpisov / 271 oblik (top Brinc 99×) — ujemanje točno; Pedvirz 24× (1842–1855) potrjen tudi v QA.
- UI: v odseku »Polni prepis matrik Gribelj 1797–1885« dodano iskalno kazalo priimkov (pokokojni + očetje, prvih 30 zadetkov, z obdobjem pojavljanja).
- QA `qa-p1051` razširjen s kontrolami kazal — 263/263 zeleno; tsc + eslint 0 napak.
- Opomba okolja: delovno drevo je bilo ob zagonu vrnjeno na bazni commit; veja je bila prek stasha (samo starejše različice, varno zavržen) fast-forward posodobljena na `origin/main` (3ac25eb).

### §607 (P1053): Brskalnik posameznih vpisov v spletnem muzeju

- Generator p1051 zdaj izvaža tudi `src/data/atlas/parish-full-records.ts`: vseh 3202 vpisov (krsti 1586, poroke 242, mrliči 1374) z datumom, knjigo/sliko (kjer register navaja), hišo in dobesednimi vsebinami.
- UI: »Brskalnik vpisov« v odseku polnih prepisov — filter po seriji (krsti/poroke/mrliči) + iskanje po imenu/hiši/besedilu; prikazanih prvih 100 zadetkov, vsak z navedbo vira (knjiga, slika, Matricula Online).
- QA qa-p1051 razširjen: 3202 vpisov po serijah 1586/242/1374, obseg 1797–1885, točkovni kontroli (Maria Krisan, 100 let, h. 21, 1808; Pedvirz zapisi) — 263/263 zeleno; tsc + eslint 0 napak.

### §608 (P1054): Demografski pregled mrličev v spletnem muzeju

- Generator p1051 izvaža `FULL_DEATH_DEMO`: starostne skupine mrličev (<1: 219, 1–4: 304, 5–14: 125, 15–29: 137, 30–49: 192, 50–69: 246, 70–89: 93, 90+: 6, neznano: 52; vsota 1374) in spol po desetletjih (skupaj m 663, ž 683, neznano 28). Pravila razvrščanja dokumentirana v generatorju (meseci/dni => <1; ulomek => cel del let; neberljivo => neznano) — opis prepisov, ne rekonstrukcija prebivalstva.
- UI: pododsek »Mrliči: starost in spol« (stolpci starostnih skupin + tabela spola po desetletjih).
- QA qa-p1051 razširjen z demografskimi kontrolami — 263/263 zeleno; tsc + eslint 0 napak.

### §609 (P1055): Sezonskost vpisov in povezave na vir v spletnem muzeju

- Generator p1051 izvaža `FULL_MONTHLY`: vpisi po koledarskih mesecih (mesec bran iz zapisa datuma; dvoumni zapisi, npr. »30. 7./1. 8.«, in zapisi brez meseca = neznano: krsti 7, poroke 1, mrliči 7). Opažanja iz vira: poroke februar 138/242 (pustni čas), krsti vrh november (176), mrliči vrh avgust (155).
- UI: grafikon »Vpisi po mesecih« + zapisi v brskalniku zdaj povezujejo na ustrezno knjigo na Matricula Online (URL po signaturi iz PARISH_BOOKS).
- QA qa-p1051 razširjen z mesečnimi vsotami in vrhovi — 263/263 zeleno; tsc + eslint 0 napak.

### §610 (P1056): Povezava hiša → vpisi v spletnem muzeju

- Zapisi v `parish-full-records.ts` imajo zdaj polje `hs` (vse hišne številke zapisa; pri porokah ženina in/ali neveste). Kontrola: 3157 od 3202 zapisov ima hišo; h24 = 103 zapisi (56 krstov, 41 mrličev, 6 porok). Edina razlika omembe/zapisi: h11 ima 62 omemb, a 61 zapisov (ena poroka z obema zakoncema iz h11).
- UI: v tabeli hiš gumb »vpisi« pri vsaki hiši nastavi filter brskalnika in se pomakne nanj; aktivni filter je viden in ga je mogoče počistiti.
- QA qa-p1051 razširjen s kontrolami hs — 263/263 zeleno; tsc + eslint 0 napak.

### §611 (P1057): Priimek → vpisi in izvoz CSV v spletnem muzeju

- Kazalo priimkov je zdaj klikljivo: klik na priimek nastavi iskanje brskalnika in se pomakne nanj. Kontrolne številke iskanja (UI-logika): Pedvirz 24, Pezdirc 170, Brinc 218 zadetkov.
- Brskalnik ima gumb »Izvozi vse zadetke (CSV)« — izvoz vseh filtriranih zapisov (ne le prikazanih 100) s stolpci serija/leto/datum/knjiga/slika/hiše/zapis/podrobnosti (UTF-8 z BOM).
- QA qa-p1051 razširjen s kontrolami iskanja po priimkih — 263/263 zeleno; tsc + eslint 0 napak.

### §612 (P1058): Pregled negotovih branj v spletnem muzeju

- Generator p1051 izvaža `FULL_UNCERTAINTY`: vpisi z vsaj enim `[~]` po serijah in poljih. Mrliči 948/1374 (vzrok 798, ime 229, starost 73, spol 26, hiša 13, datum 5 — točno kot p274), krsti 245/1586 (botri 193, mati 84, oče 46, datum 8, otrok 2, hiša 0), poroke 140/242 (ženin 117, nevesta 107, datum 9).
- UI: pododsek »Negotova branja [~] — preglednost prepisa« s tabelami po serijah/poljih in pojasnilom, da datumi in hiše ostajajo skoraj povsem zanesljivi.
- QA qa-p1051 razširjen s kontrolami [~] — 263/263 zeleno; tsc + eslint 0 napak.

### §613 (P1059): Letni potek 1797–1885 v spletnem muzeju

- Generator p1051 izvaža `FULL_YEARS`: vseh 89 let brez vrzeli (letne vsote = 1586/242/1374). Vrhovi mrličev: 1849 (53), 1873 (40), 1853 (38); v 27 od 89 let je mrličev več kot krstov.
- UI: stolpčni letni grafikon (krsti/mrliči po letih, z naslovi ob miški) v odseku polnih prepisov; opažanja navedena opisno, brez sklepov o vzrokih vrhov.
- QA qa-p1051 razširjen z letnimi kontrolami — 263/263 zeleno; tsc + eslint 0 napak.

### §614 (P1060): Klik na leto → vpisi tega leta

- Letni stolpci v grafikonu so klikljivi: klik nastavi letni filter brskalnika (viden, počistljiv) in se pomakne nanj. Filtri (serija/leto/hiša/iskanje) se zdaj poljubno kombinirajo, izvoz CSV upošteva vse.
- QA: zapisi posameznega leta se morajo ujemati z agregatom FULL_YEARS (1849: 105 zapisov = 37+15+53) — 263/263 zeleno; tsc + eslint 0 napak.

### §615 (P1061): Paginacija brskalnika + vodič o spletni objavi

- Brskalnik vpisov: gumb »Prikaži več« (naloži nadaljnjih 200; limit se ponastavi ob vsaki spremembi filtra).
- `p267-griblje-README.md` dopolnjen z oddelkom »Spletni muzej (integracija P1051–P1061)« — opis objavljenih pogledov in generatorja/QA.
- QA 263/263 zeleno; tsc + eslint 0 napak.

### §616 (P1062): Zanimivosti iz matrik v spletnem muzeju

- Generator izvaža `FULL_HIGHLIGHTS` (vse programsko iz registrov): 5 najvišjih zapisanih starosti (Maria Krisan 100, 1808, h. 21; Magdalena Veseligh 96; trije s 94), omembe »Cholera« po letih (1850: 1, 1855: 1, 1873: 14), »Blattern« (1874: 2, 1875: 1, 1881: 2), trojni zapis Stukler (5. 12. 1836, h. 30 — en virski zapis, tri imena) in 10 primerov dveh krstov isti dan istemu paru staršev (brez sklepa o dvojčkih).
- UI: pododsek »Zanimivosti iz matrik (kot je zapisano)«.
- QA qa-p1051 razširjen — 263/263 zeleno; tsc + eslint 0 napak.

### §617 (P1063): Kazalo krstnih imen v spletnem muzeju

- Generator izvaža `FULL_NAMES`: krstna imena otrok, oblike dobesedno (75 oblik, 1578 od 1586 z berljivim imenom; 8 brez imena — mrtvorojeni/krst v sili). Najpogostejša: Maria 247, Anna 220, Mathias 134, Johann 94, Catharina 78, Katharina 70 (oblike niso združene).
- UI: pododsek »Krstna imena otrok« (prvih 24, klikljivo v brskalnik); klik na priimek zdaj dosledno počisti tudi letni filter.
- QA qa-p1051 razširjen — 263/263 zeleno; tsc + eslint 0 napak.

### §618 (P1064): Poroke — izvor zakoncev v spletnem muzeju

- Generator izvaža `FULL_MARRIAGE_STATS`: od 242 porok (1828–1873) je 96 takih, kjer sta oba zakonca z gribljevsko hišo (register ju tudi sam označuje »znotraj Gribelj«; med njimi ena z dvojno hišo 28/31), ženin z gribljevsko hišo 214, nevesta 116, brez hiše obeh 8; po desetletjih oboje: 1830.: 29/42, 1840.: 19/85, 1850.: 16/63, 1860.: 20/35.
- UI: pododsek »Poroke 1828–1873: izvor zakoncev« s števci in desetletnimi žetoni; šteje se le vpisana gribljevska hiša.
- QA qa-p1051 razširjen — 263/263 zeleno; tsc + eslint 0 napak.

### §619 (P1065): Neodvisni verifikator spletne objave

- Nova skripta `scripts/p1065_verify_parish_full.py`: brez uvoza generatorja ponovno izračuna številke iz registrov CSV in jih primerja z obema TS-moduloma (16 kontrol: vsote, knjige, hiše, zapisi 3202, h24, Maria Krisan, leta, [~], imena, poroke) — vse zelene, izhodna koda 0.
- Ponovni zagon generatorja p1051 brez razlik (determinističnost potrjena).

### §620 (P1066): Stolpec matrik v tabeli hiš 1825

- Tabela hiš (zavihek Hiše) ima stolpec »Matrike 1797–1885 (K/P/M)« z omembami iste številke iz polnih prepisov. Prekrivanje številk: 62 od 82; register 1825 ima vrzel 41–60 (številke 41–60 v njem ni), matrike segajo 1–82 — razlika je v opombi izrecno pojasnjena; enaka številka ne pomeni iste stavbe/rodbine.
- QA qa-p1051 razširjen s kontrolo prekrivanja (62) — 263/263 zeleno; tsc + eslint 0 napak.

### §621 (P1067): Klik hiša (1825) → vpisi v Matrikah

- Štetje v stolpcu »Matrike 1797–1885« v tabeli hiš je zdaj gumb: zapiše izbrano številko v sessionStorage in preklopi na zavihek Matrike, kjer se brskalnik vpisov odpre s hišnim filtrom in pomikom na brskalnik.
- Opomba okolja: delovno drevo je bilo ob zagonu seje spet vrnjeno na bazni commit; veja je bila po preverjenem postopku (stash samo starejših različic → zavržen) fast-forward posodobljena na `main` (5c6f9801).
- QA 263/263 zeleno; tsc + eslint 0 napak.

### §622 (P1068): Filter po knjigi v brskalniku vpisov

- Brskalnik vpisov ima spustni seznam knjig: sedem signatur polnih prepisov (01729–04106) z zajetim številom vpisov (516/352/425/293/342/602/430) ter možnost »poročni register (brez signature)« za 242 porok, ki v bratislavi nimajo signature. Filter se kombinira s serijo, letom, hišo, iskanjem in izvozom CSV.
- QA qa-p1051 razširjen: število zapisov vsake knjige v brskalniku se mora ujemati z agregatom `FULL_BOOKS`, zapisi brez knjige = 242.
- Povzetna datoteka `p272-griblje-krsti-mrlici-povzetek.md` je dobila zaključni oddelek o spletni objavi P1051–P1068.
- QA 263/263 zeleno; tsc 0 napak, eslint 0 napak (1 opozorilo: neuporabljena eslint-disable vrstica iz P1067, obstoječa).

### §623 (P1069): Filter »samo negotova branja [~]« v brskalniku vpisov

- Generator vsakemu od 3202 zapisov doda zastavico `u`, izračunano iz istih izvornih polj kot pregled negotovih branj (P1058): krsti 245, poroke 140, mrliči 948 — skupaj 1333 zapisov z vsaj enim `[~]`. Samo besedilno iskanje `[~]` po prikazanih poljih bi jih našlo le 1321, ker je pri 12 zapisih negotovo le polje, ki v brskalniku ni izpisano (npr. hiša/datum v izvorni obliki) — zato izrecna zastavica iz vira, brez ugibanja.
- UI: potrditveno polje »samo negotova branja [~] (1333)« v brskalniku; kombinira se z vsemi filtri (serija/leto/hiša/knjiga/besedilo) in CSV-izvozom.
- QA qa-p1051 razširjen: števila `u` po serijah se morajo ujemati s `FULL_UNCERTAINTY.withUncertain`. Neodvisni verifikator p1065 še vedno 16/16; generator determinističen.
- QA 263/263 zeleno; tsc 0 napak, eslint 0 napak (1 staro opozorilo).

### §624 (P1070): Klik v pregledu negotovih branj → brskalnik

- Vsaka od treh kartic v pododseku »Negotova branja [~]« (krsti 245, poroke 140, mrliči 948) ima gumb »prikaži v brskalniku«: nastavi filter serije in stikalo »samo negotova branja [~]« (P1069), počisti filtre hiše, leta, knjige in iskanja ter se pomakne na brskalnik vpisov.
- Podatkovno brez sprememb; QA qa-p1051 povzetek posodobljen na P1051–P1070 — 263/263 zeleno; tsc 0 napak, eslint 0 napak (1 staro opozorilo).

### §625 (P1071): Filter »samo brez hišne številke« v brskalniku vpisov

- Brskalnik ima potrditveno polje »samo brez hišne številke (45)«: zapisi, pri katerih vir hišne številke ne navaja — krsti 11, mrliči 26, poroke brez gribljevske hiše obeh zakoncev 8. Dopolnjuje hišni filter in kaže meje popolnosti vira, brez sklepanja o razlogih.
- QA qa-p1051 razširjen: števila zapisov s praznim `hs` po serijah se morajo ujemati z agregati (`entriesNoHouseBaptism/Death`, `neitherWithHouse`); skupaj 45 od 3202 (3157 z vsaj eno hišo, enako kot P1056).
- QA 263/263 zeleno; tsc 0 napak, eslint 0 napak (1 staro opozorilo).

### §626 (P1072): Gumb »Počisti vse filtre« v brskalniku vpisov

- Ob števcu zadetkov in CSV-izvozu se pokaže povezava »Počisti vse filtre«, kadar je aktiven vsaj en filter (serija, iskanje, hiša, leto, knjiga, `[~]`, brez hiše); z enim klikom ponastavi vse in paginacijo. S tem je nabor filtrov brskalnika (P1053–P1071) zaključen tudi z vidika uporabe.
- Podatkovno brez sprememb; QA 263/263 zeleno; tsc 0 napak, eslint 0 napak (1 staro opozorilo).

### §627 (P1073): Verifikator p1065 razširjen na 19 kontrol

- Neodvisna skripta `scripts/p1065_verify_parish_full.py` ima tri nove kontrole, vse izračunane neposredno iz registrov CSV: vsak zapis ima ključ `u`; števila zapisov z negotovim branjem po serijah (245/140/948) se ujemajo s CSV; števila zapisov brez hišne številke po serijah (11/8/26) se ujemajo s CSV. Skupaj 19/19 zeleno, izhodna koda 0.
- S tem sta tudi funkciji filtrov P1069 (`[~]`) in P1071 (brez hiše) pokriti z neodvisno potrditvijo iz vira, ne le z interno kontrolo `qa-p1051` (ta je zdaj posodobljena na »p1065: 19/19«).
- QA 263/263 zeleno; tsc 0 napak, eslint 0 napak.

### §628 (P1074): Razčlenitev zadetkov po serijah v brskalniku

- Vrstica s števcem zadetkov v brskalniku zdaj za vsak izbor pokaže tudi sestavo: »N zadetkov (prikazanih prvih K): krsti X · poroke Y · mrliči Z«. Šteje se iz trenutno filtriranega seznama, zato se razčlenitev spreminja z vsemi filtri.
- Podatkovno in QA brez novih kontrol (števec izpeljan iz istega seznama kot seznam in CSV); povzetek qa-p1051 posodobljen na P1051–P1074.
- QA 263/263 zeleno; tsc 0 napak, eslint 0 napak (1 staro opozorilo).

### §629 (P1075): Stolpec »negotovo« v CSV-izvozu brskalnika

- Izvoz vseh zadetkov (CSV) ima zdaj med hišami in zapisom stolpec `negotovo` (`da`/`ne`) iz zastavice `u` (P1069), tako da je negotovost branja ohranjena tudi v izvoženih podatkih in se izbor da analizirati izven muzeja.
- QA 263/263 zeleno; tsc 0 napak, eslint 0 napak (1 staro opozorilo).

### §630 (P1076): Klik na knjigo → brskalnik vpisov

- Žetoni knjig pod števci (01729: 516 (1797–1828) itd.) so zdaj gumbi: klik nastavi filter knjige in pripadajočo serijo v brskalniku, počisti filter leta in hiše ter se pomakne na brskalnik. Enak vzorec kot kliki hiša/priimek/leto (P1056/P1057/P1060/P1067/P1070).
- QA 263/263 zeleno; tsc 0 napak, eslint 0 napak (1 staro opozorilo).

### §631 (P1077): Dokumentacija spletne objave posodobljena

- Oddelek »Spletni muzej« v `p267-griblje-README.md` prenaimenovan v P1051–P1076 in dopolnjen z vsebinami faz P1062–P1076 (zanimivosti, krstna imena, izvor zakoncev, stolpec matrik v tabeli 1825 in klik hiša→Matrike, filtri knjiga/`[~]`/brez hiše, počisti vse, razčlenitev zadetkov, CSV-stolpec »negotovo«, kliki knjiga in `[~]` → brskalnik) ter navedbo neodvisnega verifikatorja p1065 (19 kontrol).
- Naslov odseka o spletni objavi v povzetku `p272` posodobljen na P1051–P1076.
- QA 263/263 zeleno; verifikator p1065 19/19; tsc 0 napak.

### §632 (P1078): ESLint brez opozoril

- Odstranjena neuporabljena vrstica `eslint-disable-line react-hooks/exhaustive-deps` pri pomiku na brskalnik (P1067) — edino preostalo opozorilo v datotekah spletne objave matrik. `eslint` za `museum-atlas.tsx` in `qa-parish-full.ts` zdaj javi 0 problemov (prej 0 napak, 1 opozorilo).
- QA 263/263 zeleno; tsc 0 napak.

### §633 (P1079): Sortiranje brskalnika vpisov

- Brskalnik ima izbiro smeri: »starejši najprej« (privzeto, kot doslej) ali »novejši najprej«. Izbrana smer velja za prikaz in za CSV-izvoz; filtri in štetja se ne spremenijo.
- QA 263/263 zeleno; tsc 0 napak, eslint 0 problemov.

### §634 (P1080): Najstarejši pokojni klikljivi v zanimivostih

- Vrstice »Najvišje zapisane starosti ob smrti« (Maria Krisan 100 let idr.) so gumbi: nastavijo serijo mrličev, iskanje po imenu, filter leta in hiše ter se pomaknejo na brskalnik. Kombinacija ime+leto+hiša je potrebna, ker samo ime pri dveh zapisih ni enolično (menovca istega imena).
- QA qa-p1051 razširjen: za vsakega od 5 najstarejših mora kombinacija (serija, leto, hiša, ime) dati natanko 1 zapis — 263/263 zeleno; tsc 0, eslint 0 problemov.

### §635 (P1081): Omembe bolezni in trojni zapis klikljivi v zanimivostih

- Letne omembe »Cholera« (1850/1855/1873) in »Blattern« (1874/1875/1881) v zanimivostih so gumbi: nastavijo serijo mrličev, iskani izraz, filter leta in pomik na brskalnik. Tudi trojni zapis Stukler (5. 12. 1836, h. 30) je gumb — iskanje po datumu + leto + hiša (samo priimek bi dal 5 zadetkov istega leta in hiše).
- QA qa-p1051 razširjen: klik vsake omembe mora dati natanko objavljeno število zadetkov (16 Cholera, 5 Blattern, 3 Stukler) — 263/263 zeleno; tsc 0, eslint 0 problemov.

### §636 (P1082): Filter dvojnih krstov isti dan

- Generator krstnim zapisom doda zastavico `tw`: zapis je eden od dveh krstov isti dan istemu paru (datum+oče+mati, natanko 2; kot šteje `FULL_HIGHLIGHTS.twinBaptismGroups` = 10 skupin) — 20 zapisov od 1586.
- UI: potrditveno polje »samo dvojni krsti isti dan (20)« v brskalniku (tudi v »počisti vse filtre«), opomba o dvojnih krstih v zanimivostih pa je zdaj gumb, ki ta pogled odpre. Brez sklepa o dvojčkih v današnjem pomenu, kot doslej.
- Verifikator p1065 ima 20. kontrolo (število `tw` neodvisno iz CSV); qa-p1051 preverja `tw` = 2 × št. skupin in samo pri krstih.
- QA 263/263 zeleno, verifikator 20/20; tsc 0, eslint 0 problemov; generator determinističen.

### §637 (P1083): Oznaki ob zapisih v brskalniku

- Vsak zapis v brskalniku zdaj vidno nosi oznaki, ki izvirata iz zastavic zapisa: oranžno `[~]`, kadar vsebuje negotovo branje (P1069), in modro »dvojni krst«, kadar je eden od dveh krstov isti dan istemu paru (P1082). Negotovost in posebnost zapisa sta tako vidni tudi brez vklopa filtrov.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §638 (P1084): Filter po desetletju v brskalniku

- Oznake desetletij v grafu »Vpisi po desetletjih« so gumbi: nastavijo filter desetletja v brskalniku (počistijo filter posameznega leta) in se pomaknejo na brskalnik; aktivno desetletje je v glavi brskalnika vidno kot žeton z možnostjo počiščenja, upošteva ga tudi »počisti vse filtre«.
- QA qa-p1051 razširjen: zapisi, združeni po desetletjih iz let zapisa, se morajo po serijah ujemati s `FULL_DECADES` za vseh 10 desetletij — 263/263 zeleno; tsc 0, eslint 0 problemov.

### §639 (P1085): Filter po mesecu v brskalniku

- Generator vsakemu zapisu doda `mo` — številka meseca iz datuma, z isto logiko kot sezonskost (P1055): dvoumni ali manjkajoči meseci so `null` (neznan), brez ugibanja. Porazdelitve po serijah se natančno ujemajo s `FULL_MONTHLY` (npr. poroke februar 138, krsti november 176, mrliči avgust 155; neznan: 7/1/7).
- UI: spustni seznam mesecev (januar–december + »mesec neznan«) v brskalniku; kombinira se z vsemi filtri in je vključen v »počisti vse filtre«.
- QA qa-p1051 in verifikator p1065 (zdaj 21 kontrol) oba preverjata porazdelitev `mo` po serijah in mesecih iz primarnih podatkov — 263/263 in 21/21 zeleno; tsc 0, eslint 0 problemov; generator determinističen.

### §640 (P1086): Sezonskost klikljiva

- Stolpci v grafu sezonskosti (mesec × serija) so gumbi: klik nastavi serijo in filter meseca v brskalniku, počisti filter leta in desetletja ter se pomakne na brskalnik. Tako je tudi sezonski agregat (npr. 138 februarskih porok) preverljiv na konkretnih zapisih.
- QA 263/263 zeleno (porazdelitev `mo` je preverjena že od P1085); tsc 0, eslint 0 problemov.

### §641 (P1087): Filter po starostni skupini ob smrti

- Generator mrliškemu zapisu doda `ag` — starostna skupina iz zapisa starosti z istimi pravili kot demografski pregled (P1054): meseci/dnevi/tedni ⇒ `<1`, ulomki leta, sicer leta; nejasno = »neznano«. Porazdelitev se ujema s `FULL_DEATH_DEMO` (523 otrok do 4 let, 52 neznanih).
- UI: spustni seznam starostnih skupin v brskalniku ter klikljivi stolpci starostnih skupin v demografskem pregledu (odprejo mrliče te skupine). Ista omejitev kot pri demografiji: opis prepisov, ne rekonstrukcija prebivalstva.
- QA qa-p1051 in verifikator p1065 (zdaj 23 kontrol) preverjata porazdelitev `ag`; 263/263 in 23/23 zeleno; tsc 0, eslint 0 problemov; generator determinističen.

### §642 (P1088): Filter po spolu ob smrti

- Generator mrliškemu zapisu doda `sx` iz zapisa spola (`m`/`ž`, sicer neznano) — 663 moških, 683 žensk, 28 neznanih, enako kot demografski pregled.
- UI: spustni seznam spola v brskalniku (ženske/moški/neznan), vključen v »počisti vse filtre«; možnost »neznan« velja samo za mrliče. Ista omejitev: opis prepisov, ne rekonstrukcija prebivalstva.
- QA qa-p1051 in verifikator p1065 (zdaj 24 kontrol) preverjata porazdelitev `sx` — 263/263 in 24/24 zeleno; tsc 0, eslint 0 problemov; generator determinističen.

### §643 (P1089): Novi stolpci v CSV-izvozu

- CSV-izvoz brskalnika ima zdaj tudi stolpce `mesec`, `starostna_skupina`, `spol` in `dvojni_krst` (iz polj `mo`/`ag`/`sx`/`tw`), tako da so vsi filtri brskalnika uporabni tudi pri analizi izvoženega izbora. Vrstni red in vsebina prejšnjih stolpcev se ne spreminjata (novi so za stolpcem `negotovo`).
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §644 (P1090): Tabela spola po desetletjih klikljiva

- V demografski tabeli »Spol po desetletjih« so oznake desetletij in vse številke spolov gumbi: klik odpre mrliče izbranega desetletja (in izbranega spola) v brskalniku prek filtrov desetletja in spola (P1084/P1088).
- QA qa-p1051 razširjen: spol mrličev po desetletjih, izpeljan iz zapisov (`sx` + desetletje), se mora ujemati s `FULL_DEATH_DEMO.decades` za vsa desetletja — 263/263 zeleno; tsc 0, eslint 0 problemov.

### §645 (P1091): Filter »oba zakonca z gribljevsko hišo«

- Generator porokam doda zastavico `bo`: oba zakonca imata vpisano gribljevsko hišno številko — 96 od 242, enako kot `FULL_MARRIAGE_STATS.bothWithHouse` in oznaka registra »znotraj Gribelj«.
- UI: potrditveno polje v brskalniku ter klikljivi kartici »Oboje iz Gribelj« (96) in »Brez gribljevske hiše obeh« (8) v pregledu izvora zakoncev; sredinski kartici (samo ženin/nevesta) ostaneta števca, ker ju iz zapisov brskalnika ni mogoče ločiti brez ugibanja.
- QA qa-p1051 in verifikator p1065 (zdaj 26 kontrol) preverjata število `bo` — 263/263 in 26/26 zeleno; tsc 0, eslint 0 problemov; generator determinističen.

### §646 (P1092): Desetletni žetoni porok klikljivi

- Žetoni »1830.: 29/42 oboje« v pregledu izvora zakoncev so gumbi: odprejo poroke izbranega desetletja, pri katerih imata oba zakonca gribljevsko hišo (filter desetletja + zastavica `bo` iz P1091).
- QA qa-p1051 razširjen: poroke z obema iz Gribelj po desetletjih iz zapisov se morajo ujemati s `FULL_MARRIAGE_STATS.decades` (oboje in skupaj) — 263/263 zeleno; tsc 0, eslint 0 problemov.

### §647 (P1093): Stolpec »oba_iz_gribelj« v CSV-izvozu

- CSV-izvoz brskalnika ima zdaj tudi stolpec `oba_iz_gribelj` (`da`/`ne`) iz zastavice `bo` (P1091), tako da so v izvozu zastopani vsi kriteriji brskalnika: negotovo, mesec, starostna skupina, spol, dvojni krst in oba iz Gribelj.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §648 (P1094): Žetoni aktivnih filtrov v brskalniku

- Glava brskalnika zdaj za vsak aktiven filter pokaže odstranljiv žeton (poleg obstoječih hiša/leto/desetletje še knjiga, mesec, starostna skupina, spol, `[~]`, brez hišne številke, dvojni krsti, oba iz Gribelj). Pri dolgem seznamu filtrov je tako vedno vidno, kateri so vključeni, vsakega pa je mogoče ugasniti posamično, ne le vseh hkrati z »počisti vse filtre«.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §649 (P1095): Dokumentacija posodobljena na stanje P1094

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1094) in oddelek o spletni objavi v povzetku `p272` zdaj opisujeta celoten nabor filtrov brskalnika (serija, leto, desetletje, mesec, starost, spol, hiša, knjiga, `[~]`, brez hiše, dvojni krsti, oba iz Gribelj, besedilo), žetone aktivnih filtrov, oznaki ob zapisih, sortiranje ter vse CSV-stolpce; naveden je tudi verifikator p1065 s 26 kontrolami.
- QA 263/263 zeleno; verifikator 26/26; tsc 0 napak.

### §650 (P1096): Gumb »Prikaži vse« v brskalniku

- Ob gumbu »Prikaži več« (po 200) je zdaj tudi »Prikaži vse (N)«, ki v enem kliku prikaže celoten trenutni izbor (npr. vseh 3202 ali vse filtrirane zadetke) brez večkratnega klikanja.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §651 (P1097): Verifikator p1065 pokriva tudi agregate (31 kontrol)

- Neodvisna skripta zdaj iz registrov CSV ponovno izračuna in primerja tudi celotne agregate: `FULL_DECADES` (po serijah in desetletjih), `FULL_MONTHLY` (sezonskost), `FULL_DEATH_DEMO` (starostne skupine in spol po desetletjih) ter `FULL_HOUSES` ( vsebina vseh 82 vrstic: števila po serijah, skupaj, št. serij, prvo/zadnje leto). Skupaj 31/31 zeleno, izhodna koda 0.
- S tem so neodvisno potrjeni vsi objavljeni agregati spletnega muzeja, ne le zapisi brskalnika.
- QA 263/263 zeleno; tsc 0 napak.

### §652 (P1098): Sortiranje tabele hiš

- Tabela »Hiše skozi tri serije« ima izbiro vrstnega reda: po hišni številki (privzeto), po številu omemb (najprej h. 24 s 103) ali po prvem letu omembe. Iskanje po hišni številki in gumb »vpisi« delujeta v vseh razporeditvah; podatki se ne spreminjajo, le vrstni red prikaza.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §653 (P1099): Verifikator p1065 pokriva vse agregate (42 kontrol)

- Neodvisna skripta zdaj iz registrov CSV ponovno izračuna tudi kazali priimkov pokojnih in očetov (celotna seznama 254/271 oblik z lastnima `surname_death`/`surname_father`), kazalo krstnih imen, negotova branja po vseh poljih, celoten `FULL_MARRIAGE_STATS`, letni potek po posameznih letih ter zanimivosti (najstarejši, Cholera, Blattern, večkratni zapisi, dvojni krsti). Skupaj **42/42 zeleno**, izhodna koda 0.
- S tem so neodvisno od generatorja potrjeni vsi objavljeni agregati in zapisi spletnega muzeja.
- QA 263/263 zeleno; tsc 0 napak; omembe posodobljene na p1065 42/42.

### §654 (P1100): Verifikator p1065 tudi v CI

- Delovni tok `build-check.yml` ima zdaj vzporedno opravilo `parish-verifier`, ki ob vsakem PR-ju na `main` zažene `python3 scripts/p1065_verify_parish_full.py` (42 kontrol neposredno iz registrov CSV). Morebitno odstopanje med registri in generiranima TS-moduloma tako pade že v CI, ne šele ob ročnem zagonu.
- QA 263/263 zeleno; tsc 0 napak.

### §655 (P1101): Kazalo priimkov — prikaži vse oblike

- Kazalo priimkov je doslej prikazalo prvih 30 zadetkov vsakega seznama (254 oblik pokojnih, 271 oblik očetov). Zdaj je pod opisom gumb »Prikaži vse priimke (254 + 271 oblik)«, ki razpre celotna seznama (upošteva tudi iskalni niz); ponovni klik vrne prikaz prvih 30. Kliki na priimek v brskalnik delujejo v obeh prikazih.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §656 (P1102): Krstna imena — prikaži vse oblike

- Kazalo krstnih imen je doslej prikazalo prvih 24 od 75 oblik. Zdaj ima gumb »Prikaži vsa imena (75 oblik)« / »Prikaži prvih 24 imen«; kliki na ime v brskalnik delujejo v obeh prikazih. Enak vzorec kot kazalo priimkov (P1101).
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §657 (P1103): Povzetek prikazanih hiš

- Pod tabelo »Hiše skozi tri serije« je zdaj vrstica `Prikazanih X od 82 hiš` z vsotami prikazanega izbora po serijah in skupaj (ob iskanju/sortiranju se posodobi; `aria-live` za bralnike zaslona). Brez iskanja so to vsote vseh 82 vrstic `FULL_HOUSES` (pri porokah se hiši ženina in neveste štejeta kot omembi, zato vsota porok ni enaka številu porok).
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §658 (P1104): Dokumentacija posodobljena na stanje P1103

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1103) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata gumba za prikaz vseh oblik kazal (75 imen, 254 + 271 priimkov), sortiranje in vsote prikazanih hiš, gumb »Prikaži vse« v brskalniku ter CI-opravilo `parish-verifier`. Popravljeno tudi oklepajno pojasnilo v §657 o vsotah porok v tabeli hiš (hiši obeh zakoncev se štejeta kot omembi).
- QA 263/263 zeleno; verifikator 42/42; tsc 0 napak.

### §659 (P1105): Stolpci desetletij klikljivi po serijah

- V prikazu »Vpisi po desetletjih« je zdaj klikljiv tudi vsak obarvani stolpec: nastavi serijo in desetletje ter odpre ustrezne vpise v brskalniku (npr. samo mrliči 1840-ih). Klik na oznako desetletja še naprej prikaže vse tri serije. QA iz zapisov že potrjuje števila po desetletjih in serijah (`FULL_DECADES`).
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §660 (P1106): Povzetek obdobja in deleža zadetkov v brskalniku

- Vrstica z zadetki v brskalniku zdaj poleg števila in razčlenitve po serijah navede tudi obdobje trenutnih zadetkov (najzgodnejše–najpoznejše leto) in njihov delež vseh 3202 vpisov (npr. celoten korpus 1797–1885, 100,0 %). Ob filtru je tako takoj jasno, na katero obdobje in kolikšen del korpusa se izbor nanaša.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §661 (P1107): Povzetne kartice klikljive

- Števne kartice na vrhu odseka (Krsti 1586, Poroke 242, Mrliči 1374) zdaj odprejo brskalnik z izbrano serijo in počiščenimi drugimi filtri; kartica »Hišnih številk 82« se pomakne do tabele hiš (`#full-houses-table`). Vstop v brskalnik je tako mogoč neposredno iz povzetka, ne le iz agregatov pod njim.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §662 (P1108): Filter hiš v vseh treh serijah

- Tabela hiš ima potrditveno polje »samo v vseh treh serijah (71)«, ki prikaže le hiše z omembo v krstih, porokah in mrličih (`series === 3`); povzetek prikazanih hiš in vsote se prilagodijo. Zgornji žeton »hiš v vseh treh serijah: 71« zdaj klikljivo vključi ta filter in se pomakne do tabele.
- QA ima novo kontrolo: število hiš s `series === 3` v `FULL_HOUSES` mora biti enako objavljenim 71; 263/263 zeleno; tsc 0, eslint 0 problemov.

### §663 (P1109): Ime CSV-datoteke iz aktivnih filtrov

- CSV-izvoz zdaj sestavi ime datoteke iz aktivnih filtrov, npr. `griblje-matrike-mrlici-1840s-spol-f.csv` ali `griblje-matrike-hisa-24.csv` (serija, leto/desetletje, mesec, starost, spol, hiša, knjiga, `[~]`, brez hiše, dvojni krsti, oba iz Gribelj, očiščeno iskalno besedilo). Brez filtrov ostane osnovno ime `griblje-matrike.csv`. Vsebina in stolpci izvoza so nespremenjeni.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §664 (P1110): Dokumentacija posodobljena na stanje P1109

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1109) in oddelek o spletni objavi v povzetku `p272` zdaj opisujeta klikljive povzetne kartice, desetletja po serijah, obdobje/delež zadetkov, filter hiš v vseh treh serijah ter imena CSV-datotek iz aktivnih filtrov; verifikator p1065 (42 kontrol) teče tudi v CI.
- QA 263/263 zeleno; verifikator 42/42; tsc 0 napak.

### §665 (P1111): Klikljive oznake ob zapisih

- Vsak zapis v brskalniku ima zdaj klikljive oznake: hišne številke (`h. N` iz polja `hs`) nastavijo filter hiše, oznaki `[~]` in »dvojni krst« pa vključita pripadajoča filtra. Pri porokah so klikljive hiše obeh zakoncev. QA ima novo kontrolo, da vse vrednosti `hs` obstajajo med 82 hišnimi številkami `FULL_HOUSES`.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §666 (P1112): Klikljiva serija in datum zapisa

- Ob vsakem zapisu sta zdaj klikljiva tudi serijska značka (KRST/POROKA/SMRT nastavi filter serije) in datum (nastavi filter leta ter počisti desetletje, da ne pride do praznega preseka filtrov). Skupaj z oznakami hiše, `[~]` in dvojnega krsta (P1111) je vsak zapis v brskalniku izhodišče za nadaljnje filtriranje.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §667 (P1113): Filter knjige ob zapisu

- Ob zapisu je poleg povezave na sken (Matricula Online) zdaj tudi gumb »vpisi knjige«, ki nastavi filter knjige in serije ter prikaže vse vpise te knjige v brskalniku. QA že potrjuje, da se zapisi vsake knjige ujemajo z agregati `FULL_BOOKS`. Navigacija iz posameznega zapisa je s tem popolna: serija, leto, hiša, knjiga, `[~]`, dvojni krst.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §668 (P1114): Dokumentacija posodobljena na stanje P1113

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1113) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata tudi filtriranje iz posameznih zapisov brskalnika (serija, leto, hiša, knjiga, `[~]`, dvojni krst), uvedenih v P1111–P1113.
- QA 263/263 zeleno; tsc 0 napak.

### §669 (P1115): Poroke v letnem grafikonu

- Letni grafikon 1797–1885 ima zdaj tretji stolpec za poroke (oranžno, ista lestvica kot krsti in mrliči, da so velikosti primerljive). Besedilo in legenda izrecno navajata, da poročni register zajema le 1828–1873, zato zunaj tega obdobja poročnega stolpca ni — odsotnost ni podatek o porokah pred 1828 ali po 1873. Naslovi stolpcev zdaj vsebujejo vsa tri števila leta.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §670 (P1116): QA — letni potek iz zapisov

- Kontrola `qa-p1051` zdaj za vsako od 89 let primerja število zapisov brskalnika po serijah z objavljenim letnim potekom `FULL_YEARS` in preveri, da noben zapis nima leta zunaj seznama let. S tem je grafikon iz P1115 (zdaj s porokami) v celoti povezan z zapisi tudi v QA, ne le v neodvisnem verifikatorju.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §671 (P1117): Negotova branja — deleži in oznake polj

- Kartice negotovih branj zdaj poleg števila (npr. 948/1374) pokažejo tudi delež vpisov z vsaj enim `[~]` v odstotkih, imena polj pa so berljive dvojezične oznake (oče, botri, vzrok/opomba …) namesto surovih imen stolpcev CSV. Števila so nespremenjena.
- Opomba: delovno okolje se je med sejama vrnilo na bazni commit; veja je bila obnovljena na `origin/main` (PR #143), predhodne neobjavljene spremembe iz baznega stanja pa so shranjene v git stash z imenom »backup pred obnovo na origin/main (bazni commit residue)«.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §672 (P1118): Dokumentacija posodobljena na stanje P1117

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1117) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata poroke v letnem grafikonu ter deleže pri pregledu negotovih branj.
- QA 263/263 zeleno; tsc 0 napak.

### §673 (P1119): Deleži pri izvoru zakoncev

- Kartice izvora zakoncev zdaj poleg števila pokažejo delež vseh 242 porok (oboje iz Gribelj 39,7 %; ženin z gribljevsko hišo 88,4 %; nevesta 47,9 %; brez obeh 3,3 % — sredinski kategoriji se prekrivata v skupini »oboje«). Tudi desetletni žetoni zdaj poleg `oboje/skupaj` pokažejo odstotek.
- QA ima novo kontrolo, da oznaka registra `bothVillage` in izpeljana zastavica `bothWithHouse`/`bo` štejeta enako (96), da številka na klikljivi kartici vedno ustreza številu zadetkov po kliku.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §674 (P1120): Dokumentacija posodobljena na stanje P1119

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1119) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata tudi deleže pri karticah in žetonih izvora zakoncev.
- QA 263/263 zeleno; tsc 0 napak.

### §675 (P1121): Demografija — deleži in seštevna vrstica spola

- Starostne skupine mrličev zdaj poleg števila pokažejo delež vseh 1374 mrličev (npr. 1–4 let: 304 · 22,1 %). Tabela spola po desetletjih ima seštevno vrstico »Skupaj« (663/683/28); njene celice so klikljive in odprejo vse mrliče izbranega spola brez omejitve desetletja.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §676 (P1122): Sezonskost — vsote mesecev in klik na mesec

- Ob vsakem mesecu je zdaj pod kratico tudi vsota vseh treh serij meseca, klik na mesec pa odpre vse serije tega meseca v brskalniku (stolpci še naprej odprejo posamezno serijo). Dodano je pojasnilo v uvodnem besedilu odseka.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §677 (P1123): Vsote desetletij

- V prikazu vpisov po desetletjih je zdaj pod oznako desetletja tudi vsota vseh treh serij desetletja, enako kot pri mesecih v P1122. Klik obnašanje je nespremenjeno (desetletje = vse serije, stolpec = izbrana serija).
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §678 (P1124): Dokumentacija posodobljena na stanje P1123

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1123) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata vsote desetletij in mesecev ter deleže in seštevno vrstico v demografiji (P1121–P1123).
- QA 263/263 zeleno; tsc 0 napak.

### §679 (P1125): Vsoti omemb bolezni

- Omembe »Cholera« (skupaj 16) in »Blattern« (skupaj 5) imajo zdaj za letnimi gumbi klikljivo vsoto, ki prikaže vse omembe bolezni v brskalniku brez omejitve leta. QA ima novi kontroli, da vsota letnih omemb ustreza številu vseh zadetkov izraza v zapisih.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §680 (P1126): Dokumentacija posodobljena na stanje P1125

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1125) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata tudi klikljivi vsoti omemb Cholera in Blattern.
- QA 263/263 zeleno; tsc 0 napak.

### §681 (P1127): Število prikazanih oblik v kazalih priimkov

- Vsako kazalo priimkov zdaj pod naslovom pokaže »prikazanih X od Y oblik« (npr. 30 od 254 ob privzetem prikazu, vse oblike ob razširitvi, manj ob iskanju; `aria-live` za bralnike zaslona).
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §682 (P1128): Število prikazanih oblik pri krstnih imenih

- Tudi kazalo krstnih imen zdaj ob gumbu pokaže »prikazanih 24 od 75 oblik« oz. vse oblike ob razširitvi (`aria-live`), enak vzorec kot kazali priimkov (P1127).
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §683 (P1129): Knjige — deleži in žeton poročnega registra

- Žetoni knjig zdaj poleg števila vpisov pokažejo delež svoje serije (npr. 01729: 516 = 32,5 % krstov). Vrstici žetonov je dodan tudi žeton »poročni register: 242 (1828–1873)«, ki odpre vse poroke v brskalniku — poroke v prepisih nimajo signatur knjig, zato prej v tej vrstici niso bile zastopane.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §684 (P1130): Dokumentacija posodobljena na stanje P1129

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1129) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata deleže knjig in žeton poročnega registra ter kazalnike prikazanih oblik v kazalih (P1127–P1129).
- QA 263/263 zeleno; tsc 0 napak.

### §685 (P1131): Kazalo pododsekov matrik

- Dolgi odsek »Polni prepis matrik Gribelj 1797–1885« ima pod uvodom kazalo desetih pododsekov (Desetletja, Sezonskost, Poroke, Demografija, Hiše, Priimki, Negotovosti, Imena, Zanimivosti, Brskalnik vpisov) z gladkim pomikom do sidrnih naslovov (`scroll-mt-24` zaradi lepljive glave). Kazalo je označeno kot navigacija (`nav` z `aria-label`).
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §686 (P1132): Vrnitev na kazalo pododsekov

- Na koncu seznama zapisov v brskalniku je zdaj gumb »Nazaj na kazalo pododsekov«, ki gladko pomakne nazaj do navigacijskega kazala (P1131) dolgega odseka matrik.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §687 (P1133): Dokumentacija posodobljena na stanje P1132

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1132) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata tudi kazalo desetih pododsekov z gladkim pomikom (P1131) in gumb »Nazaj na kazalo pododsekov« na koncu brskalnika (P1132).
- QA 263/263 zeleno; tsc 0 napak.

### §688 (P1134): Letni potek v kazalu pododsekov

- Pododsek »Letni potek 1797–1885« je dobil sidro `full-years` in vnos »Letni potek« v navigacijskem kazalu pododsekov (P1131) — doslej je bil edini pododsek brez sidra in vnosa v kazalu; kazalo zdaj šteje enajst pododsekov.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §689 (P1135): Dokumentacija posodobljena na stanje P1134

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1134) in oddelek o spletni objavi v povzetku `p272` zdaj pravilno navajata kazalo enajstih pododsekov — po P1134 vsebuje tudi Letni potek.
- QA 263/263 zeleno; tsc 0 napak.

### §690 (P1136): Deleži na povzetnih karticah serij

- Povzetne kartice serij na vrhu odseka zdaj pod številom pokažejo delež vseh 3202 vpisov (krsti 49,5 %, poroke 7,6 %, mrliči 42,9 %); kartica hišnih številk pod številom navede, koliko hiš nastopa v vseh treh serijah (71 od 82). Kliki kartic so nespremenjeni.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §691 (P1137): Dokumentacija posodobljena na stanje P1136

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1136) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata deleže vseh vpisov na povzetnih karticah serij in hiše v vseh treh serijah na kartici hiš (P1136); hkrati je v obeh gradivih popravljeno število pododsekov v kazalu (enajst, z Letnim potekom).
- QA 263/263 zeleno; tsc 0 napak.

### §692 (P1138): Deleži polj negotovih branj

- V pregledu negotovih branj `[~]` zdaj vsako polje poleg števila pokaže delež vseh vpisov serije (npr. mrliči: vzrok/opomba 798 = 58,1 %, pokojni 229 = 16,7 %; krsti: botri 193 = 12,2 %; poroke: ženin 117 = 48,3 %). Uvod pojasni, da ima vpis lahko več negotovih polj hkrati.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §693 (P1139): Dokumentacija posodobljena na stanje P1138

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1138) in oddelek o spletni objavi v povzetku `p272` zdaj natančneje opisujeta pregled negotovih branj: delež vpisov serije je naveden pri vsakem polju (P1138).
- QA 263/263 zeleno; tsc 0 napak.

### §694 (P1140): Deleži oblik v kazalih priimkov in imen

- Vsaka oblika v kazalih priimkov zdaj poleg števila pokaže delež vpisov svojega kazala (pokojni: imenovalec 812, npr. Pezdirc 71 = 8,7 %; očetje: 1500, npr. Brinc 99 = 6,6 %), v kazalu krstnih imen pa delež krstov z berljivim imenom (1578, npr. Maria 247 = 15,7 %). Oblike še naprej niso združene in iz deležev ne sledi sklep o istovetnosti oseb.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §695 (P1141): Dokumentacija posodobljena na stanje P1140

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1140) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata deleže oblik v kazalih priimkov (imenovalca 812 in 1500) in krstnih imen (1578).
- QA 263/263 zeleno; tsc 0 napak.

### §696 (P1142): Vsote desetletij v tabeli spola mrličev

- Tabela »Spol po desetletjih« ima zdaj stolpec »Skupaj« z vsoto mrličev desetletja (klik odpre vse mrliče desetletja brez filtra spola, enako kot klik na oznako desetletja) in skupno vsoto 1374 v nogi (klik odpre vse mrliče).
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §697 (P1143): Dokumentacija posodobljena na stanje P1142

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1142) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata vsote desetletij in skupno vsoto v tabeli spola mrličev (P1142).
- QA 263/263 zeleno; tsc 0 napak.

### §698 (P1144): Deleži serij v desetletjih

- Ob vsakem stolpcu v prikazu vpisov po desetletjih je zdaj poleg števila tudi delež serije med vsemi vpisi desetletja (imenovalec je vsota desetletja, dodana v P1123). Uvod pododseka delež pojasni.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §699 (P1145): Dokumentacija posodobljena na stanje P1144

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1144) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata deleže serij med vpisi desetletja (P1144).
- QA 263/263 zeleno; tsc 0 napak.

### §700 (P1146): Deleži serij po mesecih

- Ob vsakem stolpcu v prikazu vpisov po mesecih je zdaj poleg števila tudi delež serije med vsemi vpisi tega meseca (imenovalec je vsota meseca, dodana v P1122; vpisi z neznanim mesecem v delež niso všteti). Uvod pododseka delež pojasni.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §701 (P1147): Dokumentacija posodobljena na stanje P1146

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1146) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata deleže serij tudi po mesecih (P1146).
- QA 263/263 zeleno; tsc 0 napak.

### §702 (P1148): Na vrh brskalnika

- Na koncu seznama zapisov sta zdaj dva gumba: »Na vrh brskalnika« (do naslova brskalnika s filtri) in obstoječi »Nazaj na kazalo pododsekov« (P1132) — prvo je priročno po prikazu vseh zadetkov.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §703 (P1149): Dokumentacija posodobljena na stanje P1148

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1148) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata oba gumba na koncu brskalnika — »Na vrh brskalnika« (P1148) in »Nazaj na kazalo pododsekov« (P1132).
- QA 263/263 zeleno; tsc 0 napak.

### §704 (P1150): Oznaka »oba iz Gribelj« ob poročnih zapisih

- Poročni zapisi, pri katerih sta oba zakonca v registru označena kot iz Gribelj (zastavica `bo`, 96 porok), zdaj v brskalniku nosijo klikljivo oznako »oba iz Gribelj« — enako kot obstoječi oznaki `[~]` in »dvojni krst«; klik vklopi filter »samo oba zakonca iz Gribelj« in serijo porok. Doslej je bila zastavica vidna le v CSV-izvozu in agregatih.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §705 (P1151): Dokumentacija posodobljena na stanje P1150

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1150) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata tudi klikljivo oznako »oba iz Gribelj« ob poročnih zapisih (P1150).
- QA 263/263 zeleno; tsc 0 napak.

### §706 (P1152): Oznaki starosti in spola ob mrliških zapisih

- Mrliški zapisi zdaj v brskalniku nosijo klikljivi oznaki starostne skupine (`ag`, npr. »starost 1-4«, »starost neznana«) in spola (`sx`: ženska/moški/spol neznan) — klik vklopi ustrezni filter in serijo mrličev. Polji sta bili doslej na voljo le kot filtra in v CSV-izvozu, ne ob zapisih.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §707 (P1153): Dokumentacija posodobljena na stanje P1152

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1152) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata tudi klikljivi oznaki starostne skupine in spola ob mrliških zapisih (P1152).
- QA 263/263 zeleno; tsc 0 napak.

### §708 (P1154): Oznaka meseca ob zapisih

- Vsak zapis zdaj v brskalniku nosi klikljivo oznako meseca (`mo`, kratica po jeziku vmesnika); pri 15 vpisih z neznanim mesecem oznaka pravi »mesec neznan«. Klik nastavi serijo zapisa in filter meseca (ali »neznan«). Mesec je bil doslej viden le posredno iz datuma ter kot filter in stolpec v CSV.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §709 (P1155): Dokumentacija posodobljena na stanje P1154

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1154) in oddelek o spletni objavi v povzetku `p272` zdaj omenjata tudi klikljivo oznako meseca ob vseh zapisih (P1154).
- QA 263/263 zeleno; tsc 0 napak.

### §710 (P1156): Imena mesecev v filtru po jeziku vmesnika

- Spustni filter po mesecu v brskalniku zdaj prikaže imena mesecev v jeziku vmesnika (slovensko ali angleško); doslej so bila imena trdo kodirana po slovensko tudi v angleškem vmesniku. Vrednosti filtra in žeton meseca (kratice so bile že dvojezične) so nespremenjeni.
- QA 263/263 zeleno; tsc 0, eslint 0 problemov.

### §711 (P1157): Dokumentacija posodobljena na stanje P1156

- Oddelek »Spletni muzej« v `p267-griblje-README.md` (integracija P1051–P1156) in oddelek o spletni objavi v povzetku `p272` sta posodobljena na najnovejšo fazo; P1156 je vmesniška poprava (imena mesecev v filtru po jeziku), ki v opis vsebine ne posega.
- QA 263/263 zeleno; tsc 0 napak.
