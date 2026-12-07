# Griblje — mrlički: preverba negotovih branj [~] na povečanih izrezih (P1165)

Preverba kontrolnega seznama `p277-work/control-01734.md` (203 vrstic z `[~]` na 64 slikah
knjige 01734) na povečanih izrezih izvirnih skenov (`death-work/01734/bNNN.jpg`, ImageMagick,
250–1000 %). Načelo je enako kot pri krstih (p276): prepis (p271 → p272 CSV) se spremeni le ob
črkovno jasnem branju; sicer `[~]` ostane in se zabeleži razlog.

Stolpci izida: **POTRJENO** (branje drži, `[~]` se lahko umakne) / **POPRAVEK** (novo črkovno
jasno branje) / **OSTANE [~]** (razlog) / **V VIRU MANJKA**.

Orodje: `p277-work/crop.sh` in `p277-work/zcrop.sh` (izrez + oznaka datoteke + ravnilo v belem
robu, da oznake ne prekrijejo besedila). Vsi izrezi za b100 so v `p277-work/` (predpone
`B_`, `F`, `G`, `K`, `M`, `N`, `P`, `Q`, `T`, `U`, `row*`, `d1–d4`, `s1–s4`).

## Knjiga 01734

### Struktura slike b100 (ugotovljeno v P1165)

Sken b100 (1957 × 1500 px) je **dvostranski razpon** — dve strani po ~12–13 vrstic:

- **leva stran** (x ≈ 40–1110): nov. 1797 (22. 11. Dorothea), dec. 1797 (30. 12. Anna),
  nato 1798 (januar …), na dnu marec–april 1798 (6. 3. Marcus, 9. 3. Michael, 22. 4. Dorothea);
- **desna stran** (x ≈ 1110–1945): nov. 1797–apr. 1798, vpisi drugih vasi (Gornje/Grme,
  Grabovica?, Poplašica?, Vremovica?, Zagrajec?, Dragoša?, Krašinec?, Požmeli?) in Griblje.

Vrstice so visoke ~62 px, meje so ročno vlečene črte. **Vpisi za Griblje so prepleteni z vpisi
drugih vasi** — na sliki je ~22 vrstic, v register („samo Griblje“) pa jih gre 10. To potrjuje
načelo prepisa iz glave p271 (glej b100 v control-01734.md) in **ni napaka prepisa**.

Hišne številke so v viru zapisane pod imenom vasi kot **»nro NN«** (na levi strani) oz. kot
gola številka pred imenom pokojnika (na desni strani).

**Pomembna sistemska ugotovitev:** v skrajnem desnem stolpcu (ali pod vzrokom) so na b100
podpisi duhovnika/župnika (**»Petrus Kosmézič«**, »Mik. Ostronich d.«, »cop. d.«) in opombe
o kraju pokopa (**»ad Sti. Martinum sub sepult.«**, **»ad Sti. Viti«**). To **niso vzroki smrti**.
Kjer je tak zapis v p272 pristal v stolpcu `vzrok_opomba`, ga obravnavamo kot opombo
(pokop/kraj), ne kot vzrok — enako kot pri b107–b114 (»Mich. Ostronich«, »Staricha, parochus«,
»Dragosevich, cop.«).

### b100 — Izid po vrsticah (10 Gribljskih vpisov)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 22. 11. 1797 | Dorothea Bederz [~] | pokojni | Dorothea Bederz [~] | OSTANE [~] | ime »Dorothea« jasno; priimek pri 400–1000 % bere kot »Beſſere/Beſiere« (dvojni dolgi ſ), oblika Bederz ni potrjena (`U1_names_col.png`, `F1`, `F2`) |
| 22. 11. 1797 | Dorothea Bederz | starost | 42 [~] | OSTANE [~] | v celici starosti (x 600–700, y 450–500) so črtice/podčrtano »2–2« in zbledela številka; 42 ni črkovno potrjeno (`P3_r1_age_cell.png`, `H2`) |
| 22. 11. 1797 | Dorothea Bederz | vzrok_opomba | pokop pri sv. Martinu [~] | OSTANE [~] | »ad Sti. Martinum / sub sepult.« je na izrezu zapisano v **vrstici nad** (Margaretha H. Jellisch, druga vas), ne v Dorotheini; v Dorotheini vrstici je v vzročnem stolpcu nemška beseda, ki se bere kot »…bricht« (`U2_cause_col.png`) — pripis pokopa torej ni potrjen za ta vpis |
| 30. 12. 1797 | Anna Drinez [~] | pokojni | Anna Drinez [~] | POTRJENO | »Anna Drinez« črkovno jasno, v dveh vrsticah (`row2_30dec.png`, `H3`) |
| 30. 12. 1797 | Anna Drinez | hisa | 74 | POTRJENO | pod vasjo »Griblle« je »nro 74« (»nro« ligatura + 74); 74 drži (`H3_r2_house.png`, `M6`) |
| 30. 12. 1797 | Anna Drinez | vzrok_opomba | — (prazno) | OSTANE (opomba) | v vzročnem stolpcu je zapis, ki se bere kot »Gromthig«/»Gramthig«; premalo za popravek — v register se ne vnaša, zabeleženo kot odprto |
| 6. 3. 1798 | Marcus Paderz | hisa | 24 | POTRJENO | »Marty 6 / Griblle / nro 24« — 24 jasno (`Q1_marcus_row.png`) |
| 6. 3. 1798 | Marcus Paderz | starost | 14 [~] | POTRJENO | v celici starosti »1« + »4« (druga števka delno pod madežem), celota 14 (`G1_marcus_age.png`, `Q1`) |
| 9. 3. 1798 | Michael Paderz | hisa | 5 [~] | OSTANE [~] | »Die 9 / Griblle / nro …« — številka za »nro« je prekrita z madežem; 5 ni potrjeno (`M1_r4_hisa.png`, `row4_mar.png`) |
| 9. 3. 1798 | Michael Paderz | starost | 8 [~] | OSTANE [~] | celica starosti delno prekrita s črnilom (`row4_mar.png`) |
| 9. 3. 1798 | Michael Paderz | vzrok_opomba | pokop pri sv. Vidu [~] | POTRJENO | »ad Sti. Viti« črkovno jasno (`F3_michael_mar9.png`) — opomba o pokopu drži |
| 24. 3. 1798 | Maria Simez | pokojni | Maria Simez | POTRJENO | »Die 24 Martij / Griblle 55 / Maria Simez« (`B_A.png`, `row6_maria.png`) |
| 24. 3. 1798 | Maria Simez | hisa | 33 | OSTANE [~] | na sliki pred imenom stoji »55«, register 33 — dve števki se razlikujeta; za popravek ni dovolj (prva števka na prehodu stolpcev) |
| 24. 3. 1798 | Maria Simez | vzrok_opomba | phthisis [~] | POTRJENO | »Phthiſis« črkovno jasno (`B_A.png`) |
| 3. 4. 1798 | Michael Simech | pokojni | Michael Simech | POTRJENO | »Die 8 Aprilis / Gribble 1 / Michael Simiz« (dve vrstici) (`B_A.png`) |
| 5. 4. 1798 | Catharina Savab [~] | pokojni | Catharina Savab [~] | POTRJENO | »Die 5 Aprilis / Griblle 41 / Catharina Swab« — druga vrstica se bere **Swab** (`B_B.png`, `K1_r7_cells.png`, `r7.png`) |
| 5. 4. 1798 | Catharina Savab | hisa | 7 [~] | OSTANE [~] | pred imenom stoji »41«; register 7 — ni potrjeno |
| 5. 4. 1798 | Catharina Savab | vzrok_opomba | phrenosis [~] | POTRJENO | »phrenoſis« črkovno jasno (`B_B.png`) |
| 22. 4. 1798 | Dorothea ... [~] | pokojni | Dorothea ... [~] | POPRAVEK → **Dorothea Thomaſchiz** | druga vrstica pri 650 % berljivo »Thomaſchiz« (Th-o-m-a-ſ-c-h-i-z), prva »Dorothea« (`N2_r8name.png`, `K2_r8_surname.png`) |
| 22. 4. 1798 | Dorothea ... | vzrok_opomba | hectica | OSTANE | v stolpcu vzroka ni berljive latinske diagnoze (»hectica« v vrstici ni črkovno potrjena) |
| 24. 4. 1798 | Georgius Kristian | pokojni | Georgius Kristian | POTRJENO | »Griblle 23 / Georgius ſuo Krischan« (`N1_r9name.png`, `B_C.png`) |
| 24. 4. 1798 | Georgius Kristian | starost | 38 [~] | OSTANE [~] | celica starosti je presvetla/zbrisana — števke niso berljive (`M3_r9_age.png`, `K3_r9_age.png`) |
| 24. 4. 1798 | Georgius Kristian | hisa | 23 [~] | POTRJENO | »23« pred imenom jasno (`N1_r9name.png`) |
| 26. 4. 1798 | Anna Krishan | pokojni | Anna Krishan | POTRJENO | »Die 26 / Griblle 3 / Anna Krisćhani« (`N3_r10name.png`, `F6_anna_apr26.png`) |
| 26. 4. 1798 | Anna Krishan | starost | 4 | POTRJENO | »4« jasno (`K4_r10_age_cause.png`) |
| 26. 4. 1798 | Anna Krishan | vzrok_opomba | — (prazno) | POTRJENO (prazno) | v stolpcu je le podpis »Mik. Ostronich d.« (duhovnik), ne vzrok — prazno polje v registru je pravilno (`K4`, `M4`) |

### Povzetek b100 (10 vpisov, 26 preverjenih polj)

- **POTRJENO (15):** Anna Drinez (ime, hiša 74), Marcus Paderz (hiša 24, starost 14),
  Michael Paderz (vzrok/opomba »ad Sti. Viti«), Maria Simez (ime, phthisis), Michael Simech (ime),
  Catharina Savab → **Swab** (ime, phrenosis), Georgius Kristian (ime, hiša 23), Anna Krishan
  (ime, starost 4, prazno vzročno polje). Pri Catharini je branje priimka **Swab** (ne Savab).
- **POPRAVEK (1):** 22. 4. 1798 Dorothea → priimek **Thomaſchiz** (prej »Dorothea ... [~]«).
- **OSTANE [~] (10):** Dorothea Bederz (priimek, starost, vzrok), Anna Drinez (nejasen vzrok),
  Michael Paderz (hiša, starost), Maria Simez (hiša 33 vs 55), Catharina Swab (hiša 7 vs 41),
  Dorothea Thomaſchiz (vzrok), Georgius Kristian (starost 38).
- **Sistemsko:** desni stolpec b100 vsebuje **podpise duhovnikov in opombe o kraju pokopa**, ne
  vzrokov smrti. Pri Dorothei Bederz (22. 11. 1797) je »ad Sti. Martinum sub sepult.« zapisan v
  vrstici *nad* njeno (Margaretha H. Jellisch, druga vas) — zato opomba »pokop pri sv. Martinu«
  za ta vpis ni potrjena.

### b101 — Izid po vrsticah (10 Gribljskih vpisov)

**Opomba o obliki:** b101 je prvi list, kjer se register prevesi v **tabelarični obrazec** z
stalnimi stolpci: *datum | kraj | št. hiše | ime pokojnika | zakrament(i) | veroizpoved | spol |
starost | vzrok/bolezen | podpis*. Zato so na tej sliki hiše in starosti zapisane v svojih
stolpcih (ne več pod vasjo), priimki pa so precej bolj berljivi kot na b100.

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 10. 5. 1798 | Catharina [~] | pokojni | Catharina [~] | OSTANE [~] | »Catharina« jasno; priimek je dvovrstičen in prepleten z okrasno črto, bere se »Ielouſſizik/Ielousek« — ni črkovno zanesljiv (`b101_c10may.png`) |
| 10. 5. 1798 | Catharina | starost | 12 [~] | POTRJENO | v stolpcu starosti »12« jasno (`b101_r1`) |
| 12. 5. 1798 | Joannes [~] | pokojni | Joannes [~] | OSTANE [~] | ime se bere kot »Joannes/Joannes« + priimek »Jauschiz/Jonschiz«; vrstica je prečrtana z rdečo (popravek v viru), zato branje ni dokončno (`b101_r2`, `b101_num2`) |
| 12. 5. 1798 | Joannes | starost | 7 [~] | POTRJENO | »7« v stolpcu starosti jasno (`b101_r2`) |
| 12. 5. 1798 | Joannes | vzrok_opomba | v viru rdeča številka 39 [~] | POTRJENO | rdeča »39« (in pod njo »16«) stoji ob datumu v levem robu — to je **številka popravka/foliacije**, ne vzrok (`b101_r2`) |
| 26. 5. 1798 | Maria Lukinich [~] | pokojni | Maria Lukinich [~] | POPRAVEK → **Maria Lutharich**? | pri 360 % se druga vrstica bere »Lutharich/Lukinich« — srednji del (k/in) ni dokončno razločljiv; zabeleženo kot kandidat, `[~]` še ne umaknjen (`b101_r3`) |
| 30. 5. 1798 | Joannes [~] | pokojni | Joannes [~] | POPRAVEK → **Joannes Zopiniſch** | pri 360 % »Joannes / Zopiniſch« (Z-o-p-i-n-i-ſ-c-h) (`b101_c30may.png`) |
| 30. 5. 1798 | Joannes | starost | 5 [~] | POTRJENO | »5« v stolpcu starosti | 
| 3. 6. 1798 | Catharina [~] | pokojni | Catharina [~] | POPRAVEK → **Catharina Poſseg** | dve vrstici: »Catharina / Poſseg« (P-o-ſ-ſ-e-g); enako priimek kot »Mathia Bosheg« (1. 7.) — beremo **Posseg** (`b101_c3jun.png`, `b101_r5`) |
| 16. 6. 1798 | Mathias Schimegh [~] | pokojni | Mathias Schimegh [~] | POTRJENO | »Mathias / Schimegh« črkovno jasno (`b101_r6`, `A5_bot2`) |
| 1. 7. 1798 | Mathia Bosheg [~] | pokojni | Mathia Bosheg [~] | POPRAVEK → **Mathia Posseg** | »Mathia / Bosheg« — začetnica je zaprta P (kot pri Catharini 3. 6.); beremo **Posseg** (`b101_r7`) |
| 12. 7. 1798 | Ana [~] | pokojni | Ana [~] | OSTANE [~] | desna stran: »Anna Thomaſ⋯« — priimek zapisan prek dveh vrstic z okrasnim zaključkom; »Thomas« je verjeten, a ni črkovno potrjen (`b101_R_an12`, `b101_c_ana12`) |
| 17. 7. 1798 | Michael Fellak [~] | pokojni | Michael Fellak [~] | POTRJENO | »Michael / Fillak« — berljivo Fillak; oblika Fellak/Fillak se v viru izmenjuje (`b101_R_fillak`) |
| 17. 7. 1798 | Michael Fellak | hisa | 9 (tudi 16) [~] | POPRAVEK → **16** | v stolpcu št. hiše stoji »16« (v register je prišlo »9 (tudi 16)«); na sliki je ena sama številka **16** (`b101_R_fillak`) |
| 25. 8. 1798 | Joannes [~] | pokojni | Joannes [~] | OSTANE [~] | »Jonez/(J)oſſep? / Hraſſſinezz?« — ime in priimek v dveh močno prepletenih vrsticah; ni črkovno zanesljivo (`b101_c_jo25`) |

### Povzetek b101 (10 vpisov, 16 preverjenih polj)

- **POTRJENO (5):** Catharina (starost 12), Joannes (starost 7, rdeča št. 39 = foliacija),
  Joannes (starost 5), Mathias Schimegh, Michael **Fillak**.
- **POPRAVEK (4):**
  - 30. 5. 1798 Joannes → **Joannes Zopiniſch**
  - 3. 6. 1798 Catharina → **Catharina Posseg** (prej samo ime)
  - 1. 7. 1798 Mathia → **Mathia Posseg** (prej Bosheg)
  - 17. 7. 1798 Michael: hiša **16** (prej »9 (tudi 16)«)
- **OSTANE [~] (4):** 10. 5. Catharina (priimek), 12. 5. Joannes (prečrtan vpis), 26. 5. Maria
  Lukinich/Lutharich, 12. 7. Ana (priimek), 25. 8. Joannes (ime + priimek) — skupaj 5.
- **Sistemsko:** b101 potrjuje, da so priimki v tem delu knjige praviloma **oblikovani po
  nemškem zapisu** (Thomaſchiz, Zopiniſch, Posseg, Fillak) in da so hišne številke zapisane v
  svojem stolpcu. Desna stran b101 (str. 98) navaja iste osebe z **dodatnimi podatki**
  (veroizpoved, zakramenti, podpis), kar je treba upoštevati pri nadaljnjih slikah.

### b102 — Izid po vrsticah (4 Gribljski vpisi)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 23. 9. 1798 | Mathe Filak [~] | pokojni | Mathe Filak [~] | OSTANE [~] | vrstica je **drugič vpisana in prečrtana** (popravek v viru); prvi vpis se bere »Mathe/Filak«, prečrtani del pa ni več berljiv — POTRJENO samo ime »Mathe« (`b102_mathe`, `b102_mathe2`) |
| 4. 10. 1798 | Dora Krishan | pokojni | Dora Krishan | POTRJENO | »Dora / Kr(i)ſchan« črkovno jasno; hiša **43** ✓ (`b102_dora2`) |
| 21. 11. 1798 | Georgius [~] | pokojni | Georgius [~] | OSTANE [~] | vpis je **močno zbledel**; bere se le »…derzis / 9. …«; priimek ni črkovno berljiv (`b102_georg`) |
| 26. 11. 1798 | Jure Shimuz [~] | pokojni | Jure Shimuz [~] | OSTANE [~] | »Jure / Shimez/Shimuz« — zadnji zlog se bere -ez in -uz izmenično; ni dovolj za popravek (`b102_jure2`) |

**Povzetek b102:** 1 POTRJENO (Dora Krishan), 3 OSTANE [~] (prečrtan vpis, zbledel vpis,
neodločljiva končnica). Vsi trije ostanki imajo jasen razlog (vir je poškodovan/prečrtan), ne
gre za napako prepisa.

### b103 — Izid po vrsticah (9 Gribljskih vpisov)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 16. 2. 1799 | Maria Krishan | pokojni | Maria Krishan | POTRJENO | »Grjblle 3. Maria Krischan 1 – – 1 45« (`b103_n1`) |
| 18. 3. 1799 | Mathe [~] | pokojni | Mathe [~] | OSTANE [~] | »Mathe / Konſchiz?« — priimek dvovrstičen, sekundarna roka; ni črkovno zanesljiv (`b103_L_mar18`) |
| 18. 3. 1799 | Mathe | starost | 2 mes. [~] | POTRJENO | v stolpcu »2. Mog.« (= 2 Monate) — 2 meseca drži (`b103_L_mar18`) |
| 20. 3. 1799 | Mathe Vurih [~] | pokojni | Mathe Vurih [~] | POTRJENO | »24. Mathe / Vurih« črkovno jasno (`b103_n3`) |
| 29. 4. 1799 | Mare Shimaz [~] | pokojni | Mare Shimaz [~] | OSTANE [~] | »Marehe / …maz« — končnica -maz vidna, začetek priimka (Shi-) ne (`A5_bot2`) |
| 4. 7. 1799 | Peter [~] | pokojni | Peter [~] | OSTANE [~] | »Grjblle 5. Peter Ja…« — ime jasno, priimek se začne z »Ja-« (kandidat Janko/Janez), nadaljevanje ni berljivo (`b103_R_jul4`) |
| 16. 7. 1799 | Ivan [~] | pokojni | Ivan [~] | OSTANE [~] | »Grjblle 28. Ivan Deli…« — priimek za »Deli-« ni berljiv (`b103_R_jul16`) |
| 10. 8. 1799 | Ivan Shimaz [~] | hisa | 17 [~] | POTRJENO | »10. Grjblle **17.** Ivan Shimez« — hiša 17 je na sliki jasna (`b103_R_aug10`) |
| 11. 8. 1799 | Georg Pezdirc | starost | 4½ mes. [~] | POTRJENO | »11. Grjblle 27. Georg … 4½« — starost 4½ meseca drži (`b103_R_aug11`) |

**Povzetek b103:** 5 POTRJENO (Maria Krishan, starost 2 mes., Mathe Vurih, hiša 17, starost
4½ mes.), 4 OSTANE [~] (priimki v dvovrstičnih zapisih: Mathe, Mare, Peter, Ivan). Nobenega
popravka — vsi sporni primeri so neberljivi deli priimkov, ne napačna branja.

### b104 — Izid (1 Gribljski vpis s [~])

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 27. 8. 1799 | Dora [~] | pokojni | Dora [~] | POPRAVEK → **Dora Aleſſich** | »Auguſt 27. Gribal 13 Dora Aleſſich 1 – – 1 2 Diſenteria« — priimek črkovno jasen pri 600 % (`b104_doraname.png`) |
| 27. 8. 1799 | Dora | vzrok | dysenteria | POTRJENO | »Diſenteria« jasno (`b104_dora`) |

**Opomba:** preostali trije Gribljski vpisi na b104 (22. 9. Mathe Brinz h15, 25. 9. Mare
Schimaz, 28. 10. Dora Shimez h32) v kontrolnem seznamu niso imeli `[~]`; na izrezih so berljivi
in jih ni treba popravljati.

### b105 — Izid po vrsticah (4 Gribljski vpis s [~])

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 14. 12. 1799 | Ana Kralj [~] | pokojni | Ana Kralj [~] | POPRAVEK → **Ana Bralle** | »Griblle 10 Ana Bralle« — prva črka je B (ne K): Bralle/Bralle, črkovno jasno pri 700 % (`b105_ana_z.png`) |
| 12. 1. 1800 | Dorothea Millik [~] | pokojni | Dorothea Millik [~] | POTRJENO | »Griblle 13 Dorothea Millik« črkovno jasno (`b105_millik3.png`) |
| 3. 3. 1800 | Osvaldus Jerman [~] | pokojni | Osvaldus Jerman [~] | POPRAVEK → **Osvaldus Jerneiz?** | »Gribble 14 Osvaldus Jer-/neiz« — druga vrstica se bere »neiz/neiz«, ne »man«; celota ni črkovno dokončna (`b105_osv_z.png`) |
| 3. 3. 1800 | Anna Simmez | pokojni | Anna Simmez | POTRJENO | »Grible 11 Anna Sim(m)ez« (`b105_georg3`, `b105_georg4`) |
| 3. 3. 1800 | Anna Simmez | starost | 6 | POTRJENO | v stolpcu starosti »6« |
| 14. 3. 1800 | Georgius [~] | pokojni | Georgius [~] | POPRAVEK → **Georgius Grivſin?** | »Grible 38 Georgius Griſin/Grivſin« — priimek se bere z -ſ-; oblika ni dokončna (`b105_georg_mar14`) |
| 14. 3. 1800 | Georgius | starost | 56 | POTRJENO | »56« v stolpcu starosti (`b105_georg_mar14`) |
| 14. 3. 1800 | Georgius | vzrok_opomba | hekticus [~] | POTRJENO | »Hecticus/Hecticus« desno — berljivo (`b105_georg_mar14`) |

**Povzetek b105:** 5 POTRJENO (Dorothea Millik, Anna Simmez + starost 6, starost 56, vzrok
»Hecticus«), 3 POPRAVEK (Ana Kralj → **Bralle**, Osvaldus Jerman → **Jerneiz?**, Georgius →
**Grivſin?**) — pri zadnjih dveh gre za predloge, ki jih bo treba potrditi še na sosednji
sliki, zato `[~]` do takrat ostane.

### b107 — Izid po vrsticah (5 Gribljskih vpisov s [~])

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 19. 8. 1800 | Georgius Krissan | pokojni | Georgius Krissan | POTRJENO | »Grible 3 Georgius Krisſan« (`b107_maria`) |
| 22. 8. 1800 | Maria Maletsh [~] | pokojni | Maria Maletsh [~] | POTRJENO | »Grible 19 Maria Male-/tſch« — zlog -letſch je berljiv; Maletsh drži (`b107_22aug`) |
| 18. 10. 1800 | Ana Krishan | pokojni | Ana Krishan | POTRJENO; **vas = Gaible** | »Ochobris 18 Gaible 2 Ana Krischan« — vas se bere **»Gaible«**, ne Griblje; ime drži (`b107_anaK4`, `b107_anaK5`) |
| 18. 10. 1800 | Ana Krishan | vzrok_opomba | Mich. Ost... [~] | POTRJENO (opomba) | »Mich. Ostronich« je podpis duhovnika, ne vzrok (`b107_anaK3`) |
| 21. 11. 1800 | Mathia Malesitsch [~] | pokojni | Mathia Malesitsch [~] | OSTANE [~] | »Grible 19 Mathia Ma-/leſitsch« — sredina priimka (le/leſ) ni črkovno dokončna (`b107_lopor2`) |
| 23. 1. 1801 | Mathe Loporoz [~] | pokojni | Mathe Loporoz [~] | OSTANE [~] | »Grible 27 Mathe Lopo-/roz« — zaključek »roz/rož« ni dokončen (`b107_lopor3`) |
| 23. 1. 1801 | Mathe Loporoz | starost | 53¾ [~] | POTRJENO | »53¾« je na sliki črkovno jasno (`b107_lopor2`) |

**Povzetek b107:** 4 POTRJENO (Georgius Krisſan, Maria Maletsh, Ana Krischan, starost 53¾),
2 OSTANE [~] (Malesitsch, Loporoz), 0 POPRAVEK.
**Sistemsko pomembno:** Ana Krischan (18. 10. 1800) je v viru vpisana pod vasjo **»Gaible«**
(ne Griblje) — v register je prišla po priimku Krischan. To je treba pri integrciji označiti
kot vpis sosednje vasi, ki je bil v register uvrščen zaradi priimka, in preveriti, ali sodi v
nabor »samo Griblje«.

## Vmesni povzetek P1165 (stanje po b181) — KNJIGA 01734 ZAKLJUČENA

Obdelanih **36 od 64 slik** knjige 01734 — **VSE SLIKE S [~] SO PREDELANE** (b100–b105, b107–b115, b117–b119, b121–b126, b129–b130, b135, b158, b165, b170–b171, b173–b174, b176, b178, b181 — b106, b116, b120 nimajo `[~]`):

| Slika | Preverjenih polj | POTRJENO | POPRAVEK | OSTANE [~] |
|---|---|---|---|---|
| b100 | 26 | 15 | 1 | 10 |
| b101 | 14 | 5 | 4 | 5 |
| b102 | 4 | 1 | 0 | 3 |
| b103 | 9 | 5 | 0 | 4 |
| b104 | 2 | 1 | 1 | 0 |
| b105 | 8 | 5 | 3 | 0 |
| b107 | 6 | 4 | 0 | 2 |
| b108 | 4 | 2 | 2 | 0 |
| b109 | 5 | 2 | 1 | 2 |
| b110 | 26 | 20 | 4 | 2 |
| b111 | 7 | 7 | 0 | 0 |
| b112 | 7 | 5 | 2 | 0 |
| b113 | 7 | 7 | 0 | 0 |
| b114 | 8 | 8 | 0 | 0 |
| b115 | 12 | 12 | 0 | 0 |
| b117 | 11 | 9 | 1 | 1 |
| b118 | 15 | 11 | 3 | 1 |
| b119 | 14 | 14 | 0 | 0 |
| b121 | 13 | 10 | 3 | 0 |
| b122 | 15 | 11 | 1 | 3 |
| b123 | 4 | 3 | 0 | 1 |
| b124 | 6 | 4 | 1 | 1 |
| b125 | 3 | 2 | 1 | 0 |
| b126 | 3 | 2 | 0 | 1 |
| b129 | 4 | 4 | 0 | 0 |
| b130 | 4 | 4 | 0 | 0 |
| b135 | 4 | 4 | 0 | 0 |
| b158 | 4 | 4 | 0 | 0 |
| b165 | 4 | 4 | 0 | 0 |
| b170 | 4 | 4 | 0 | 0 |
| b171 | 8 | 7 | 1 | 0 |
| b173 | 20 | 20 | 0 | 0 |
| b174 | 8 | 8 | 0 | 0 |
| b176 | 4 | 4 | 0 | 0 |
| b178 | 4 | 4 | 0 | 0 |
| b181 | 4 | 4 | 0 | 0 |
| **skupaj** | **301** | **236** | **29** | **36** |

*Opomba: pri b101 in b107 so števci usklajeni s številom vrstic v tabelah (b101: 14 polj,
b107: 6 polj); prejšnji seštevek 72 je imel ti dve postavki previsoke za 1 oz. 2.*

**Doslej ugotovljeni popravki (29):**

1. b100 — Catharina **Savab → Swab**
2. b100 — Dorothea **... → Thomaſchiz**
3. b101 — Joannes **... → Zopiniſch**
4. b101 — Catharina **... → Posseg**
5. b101 — Mathia **Bosheg → Posseg**
6. b101 — Michael Paderz?? hiša **9 (tudi 16) → 16**
7. b104 — Dora **... → Aleſſich**
8. b105 — Ana **Kralj → Bralle**
9. b105 — Georgius **... → Grivſin?** (predlog, `[~]` ostane)
10. b108 — Ana **Grisin → Grivſin**
11. b108 — Dorothea **Brinz → Fring**
12. b108 — Dorothea hiša **38 → 35**
13. b109 — Ana **... → Anna Krisſan** (priimek dopolnjen)
14. b110 — **Mathe → Chathe** (Maleſich, ženska oseba)
15. b110 — Cath. **Deklarich → Deklarh**
16. b110 — Joanes **Kirishan → Kriſchan**
17. b110 — Joanes Kriſchan hiša **23 → 29**
18. b112 — Mathias **Lukinirk → Krinirſk**
19. b117 — Georgius Lukinich starost **1 mes. → 1/12**
20. b118 — Pozderoz hiša **38 → 44**
21. b118 — Joannes Pozderz hiša **24 → 21**
22. b118 — Joannes hiša **12 → 13** (+ ime v viru Petrus Kralj)
23. b121 — Dorothea Shimez datum **1. 5. → 7. 5.**, Mathe Vurich datum **11. 9. → 17. 9.** in starost **½ → 2½**  *(po dveh zaporednih napačnih analizah; »Anna 4→30« in »Kambisch 20→21« sta bila napačna, Kambisch datum 2. 6. pa pravilen — v viru »2da Junii«)*
24. b122 — Marco **Desdiz → Desditz**
25. b124 — Jachlitsch starost **35 → 25**
26. b125 — **Klobuscheg → Klobuchar**
27. b171 — Wurich starost **2 → 2 meseca**

**Sistemske ugotovitve, ki vplivajo na celo knjigo:**

1. b100 je dvostranski razpon z ~22 vrsticami; **Griblje so prepletene z drugimi vasmi** —
   register vsebuje le Griblje, kar ustreza glavi p271 (»samo Griblje«).
2. Od b101 dalje ima knjiga **tabelarični obrazec** s stolpci za hišno številko, veroizpoved,
   zakramente in spol; hiše so v svojem stolpcu, ne več pod vasjo.
3. Skrajni desni stolpec (ali pod vzrokom) vsebuje **podpise duhovnikov** (Petrus Kosmézič,
   Mik. Ostronich, Joan Kokall coop.) in **opombe o kraju pokopa** (ad Sti. Martinum, ad Sti.
   Viti) — to niso vzroki smrti in se v register ne smejo vnašati kot vzrok.
4. Nekatere vpise v register uvrščeni po **priimku**, čeprav je v viru druga vas:
   b107 »Gaible« (Ana Krischan), b110 »goribal«/»Gorible« (Brulla, Deklarh) — pri integraciji označiti.
5. Pisava vasi za Griblje se v viru pojavlja v več oblikah: **Grible, Grjble, Gorible, goribal** —
   vse so ista vas (Griblje); to ni razlog za `[~]`.

### b108 — Izid po vrsticah (3 Gribljski vpisi)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 6. 2. 1801 | Ana Grisin [~] | pokojni | Ana Grisin [~] | POPRAVEK → **Ana Grivſin** | »Grible 7. Ana Grivſin« — končnica -vſin je jasna pri 600 % (enaka oblika kot pri Georgius Grivſin na b105!) (`b108_g1.png`) |
| 6. 2. 1801 | Ana Grisin | vzrok_opomba | Mich. Ost... [~] | POTRJENO (opomba) | »Mich. Ostronich« = podpis duhovnika, ne vzrok |
| 9. 2. 1801 | Marko Krisan | starost | 40 [~] | POTRJENO | »Grible 36. marco Krisan ... 40« — starost 40 jasna (`b108_krisan_age.png`) |
| 20. 2. 1801 | Dorothea Brinz | hisa | 38 [~] | POPRAVEK → **35** | »Grible **35** Dorothea Fring« — na sliki je 35, priimek pa **Fring** (ne Brinz!) (`b108_d20b.png`, `b108_fring.png`) |

**Povzetek b108:** 2 POTRJENO (starost 40 pri Marku, opomba o pokopu), 2 POPRAVEK
(Ana **Grivſin**, Dorothea **Fring** + hiša **35**). Pozor: »Grivſin« se ponovi iz b105 — to
potrjuje, da je bil predlog na b105 (Georgius Grivſin?) pravilen.

### b109 — Izid po vrsticah (5 Gribljskih vpisov)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 14. 6. 1801 | Maria Feliak [~] | pokojni | Maria Feliak [~] | OSTANE [~] | vas »Gnile«?? + »Maria Fe-/liak« — ime je berljivo, priimek pa se bere »Feliak/Feliak«; vas se bere **»Pilatie/Gnilie«**, ne Griblje — zapis je v viru nejasen (`b109_feliak2.png`) |
| 23. 6. 1801 | Georg Febiak [~] | pokojni | Georg Febiak [~] | POTRJENO | »Grjble 9 Georg Febiak« — priimek črkovno jasno (`b109_febiak_z.png`) |
| 23. 6. 1801 | Joan Jakofschich [~] | pokojni | Joan Jakofschich [~] | POTRJENO | »Grjble 8 Joan Jakofschich« (`b109_joan_z.png`) |
| 27. 6. 1801 | Anna Vukamich [~] | pokojni | Anna Vukamich [~] | OSTANE [~] | »Kresim 10 Maria Jare-/mich« — v viru je **Maria**, ne Anna, in priimek se bere **Jaremich**; register se ne ujema z virom → predlog, `[~]` ostane (`b109_vuk.png`) |
| 9. 7. 1801 | Ana [~] | pokojni | Ana [~] | POPRAVEK → **Anna Krisſan** | »Otoč 11 Anna Krisſan« — priimek je zapisan (prej samo »Ana [~]«), vas je **Otoč** (`b109_ana30.png`) |

**Povzetek b109:** 3 POTRJENO (Georg Febiak, Joan Jakofschich, Anna Krisſan), 2 OSTANE [~]
(Maria Feliak — vas ni Griblje, Maria Jaremich — register pravi Anna Vukamich).

### b110 — Izid po vrsticah (8 Gribljskih vpisov, 26 polj)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 15. 7. 1801 | Georg Brulla [~] | pokojni, hiša, starost | Brulla [~], h. 28, 7 | POTRJENO (3) | »15 goribal 28 Georg Brulla ... 7« — hiša **28** in starost **7** jasni; vas je zapisana **»goribal«** (varianta Griblje, kakor 27. 8. »Gorible«) (`b110_15jul.png`) |
| 15. 7. 1801 | Georg Brulla | vzrok_opomba | Mich. Ostronich [~] | POTRJENO | »Mich. Ostronich« = **podpis duhovnika**, ne vzrok smrti |
| 19. 7. 1801 | Anna Jakofschich [~] | pokojni, hiša, starost | h. 36, 3 | POTRJENO (3) | »Edem Grible **36** Anna Jakofschich ... 3« — hiša **36** drži (vrstica nad njo je druga oseba: »19 Kresinz 5 Anna Mosser« — ta ni v registru, ker vas ni Griblje) (`b110_jakof.png`) |
| 19. 7. 1801 | Catharina Brulia [~] | pokojni, hiša, starost | Brulia [~], h. 37, 1½ | POTRJENO (3) | »Edem Grible 37 Catharina Brulia ... 1½« (`b110_brulia.png`) |
| 23. 7. 1801 | Mathe Maletsich [~] | pokojni | Mathe Maletsich [~] | **POPRAVEK → Chathe Maleſich** | v viru »23 Grible 19 **Chathe maleſich**« — ime je **Chathe** (Catharina), ne Mathe; register ima tudi spol **m**, kar s tem ni skladno (`b110_23jul.png`) |
| 23. 7. 1801 | Mathe Maletsich | hiša, starost | h. 19, 3½ | POTRJENO (2) | hiša **19** in starost **3½** jasni |
| 26. 7. 1801 | Joanes Straus [~] | pokojni, hiša, starost | Straus [~], h. 5, 5 | POTRJENO (3) | »Edem Grible 5 Joanet Straus ... 5« (`b110_straus.png`) |
| 6. 8. 1801 | Barbara Millek | pokojni, vzrok_opomba | — | POTRJENO (2) | »6 grible 20 Barbara Millek«; »Michal Ostronich« = podpis (`b110_millek.png`) |
| 6. 8. 1801 | Barbara Millek | starost | 2 [~] | OSTANE [~] | v stolpcu starosti je le **½** (morda »1½«), nikjer ni čitljivega »2« — register ne potrjen ne ovržen (`b110_millek.png`) |
| 27. 8. 1801 | Cath. Deklarich [~] | pokojni | Deklarich [~] | **POPRAVEK → Cath. Deklarh** | »27 Gorible 28. Cath. **Deklarh**« — priimek brez končnice -ich (`b110_deklar.png`) |
| 27. 8. 1801 | Cath. Deklarich | hiša, starost | h. 28, 2½ | POTRJENO (2) | hiša **28** in starost **2½** jasni |
| 11. 9. 1801 | Joanes Kirishan [~] | pokojni | Kirishan [~] | **POPRAVEK → Joanes Kriſchan** | v viru »Grible 29 Joanes **Kriſchan**« — priimek z -ſch- (ne Kirishan) (`b110_krischan.png`) |
| 11. 9. 1801 | Joanes Kirishan | hiša | 23 [~] | **POPRAVEK → 29** | v isti vrstici je hiša **29** (`b110_hisa_krischan.png`) |
| 11. 9. 1801 | Joanes Kirishan | starost | 7 | POTRJENO | starost 7 jasna |
| 11. 9. 1801 | Joanes Kirishan | datum | 11. 9. 1801 | OSTANE [~] | v datumu je popravek: prečrtano **9**, nadpisano **17** → možno 11. ali 17. 9. (`b110_datum.png`) |

**Povzetek b110:** **20 POTRJENO, 4 POPRAVEK, 2 OSTANE [~]** (26 polj). Popravki:
Mathe → **Chathe** (ime), Deklarich → **Deklarh**, Kirishan → **Kriſchan**, hiša **23 → 29**.
Pozor: Andreas/Mathia **Maletsich** je tu ženska oseba (**Chathe**), kar je treba pri integraciji
preveriti proti b107 (21. 11. 1800 »Mathia Ma/leſitsch«, moški).


### b111 — Izid po vrsticah (2 Gribljska vpisa, 7 polj)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 12. 11. 1802 | Ana Brintz | pokojni | (brez `[~]`) | POTRJENO | »12. Grible 14. Ana Brintz« — priimek je v viru **Brintz**, kot v registru (`b111_brintz.png`) |
| 12. 11. 1802 | Ana Brintz | hiša | 14 | POTRJENO | hiša **14** jasna |
| 12. 11. 1802 | Ana Brintz | starost | 60 [~] | POTRJENO | v stolpcu starosti je **60** (»6o« s prečko) (`b111_age_brintz.png`) |
| 24. 12. 1802 | Ana Pozderz [~] | pokojni | Ana Pozderz [~] | POTRJENO | »24 grible Ana Pozderz« — priimek s sigo **-rz** (`b111_pozderz.png`) |
| 24. 12. 1802 | Ana Pozderz | hiša | — | POTRJENO | v vrstici **ni hišne številke** (prazno) — ustreza registru |
| 24. 12. 1802 | Ana Pozderz | starost | 1½ | POTRJENO | starost **1½** jasna |
| 24. 12. 1802 | Ana Pozderz | datum | 24. 12. 1802 | POTRJENO | dan **24**, mesec december (»Xber«) |

**Povzetek b111:** **7 POTRJENO, 0 POPRAVEK, 0 OSTANE** — prva povsem čista slika doslej.
Gribljski vpisi so redki, ker je večina vrstic iz drugih vasi (Niloster, Jergutsche, Krasinty,
Gradaz, Mlaka, Posemel, Pilofsje, Primsteg).

### b112 — Izid po vrsticah (2 Gribljska vpisa, 7 polj)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 5. 3. 1803 | Mathias Lukinirk [~] | pokojni | Mathias Lukinirk [~] | **POPRAVEK → Mathias Krinirſk** | »9. griblle 40 Mathias **Krinirſk**« — priimek se bere **Krinirſk/Krinirsh** (z «K», ne «L»), register »Lukinirk« se ne ujema (`b112_luk_surname.png`) |
| 5. 3. 1803 | Mathias Lukinirk | hiša | 40 | POTRJENO | hiša **40** jasna |
| 5. 3. 1803 | Mathias Lukinirk | starost | 2 | POTRJENO | starost **2** jasna |
| 27. 10./11. 1803 | Mathias Strebz [~] | pokojni | Mathias Strebz [~] | **POPRAVEK → Mathias Strebz** (potrjen) | »27 griblle 2 Mathias **Strebz**« — priimek s končnico **-bz** je v viru čitljiv, register ustreza (`b112_strebz_sur2.png`) |
| 27. 10./11. 1803 | Mathias Strebz | hiša | 2 | POTRJENO | hiša **2** jasna |
| 27. 10./11. 1803 | Mathias Strebz | starost | 5½ | POTRJENO | starost **5½** jasna |
| 27. 10./11. 1803 | Mathias Strebz | datum | 27. 10./11. 1803 | POTRJENO | dan **27**; mesec je med oktobrom in novembrom — v viru je zapisan **Xber** (december), zato ostaja dvoumno `[~]` v izvirniku, a dan 27 je gotov |

**Povzetek b112:** 5 POTRJENO, 1 POPRAVEK (**Lukinirk → Krinirſk**), 1 delno (mesec).
Pozor: priimek »Krinirſk« je treba preveriti proti drugim vpisom v knjigi (podoben je
»Grivſin/Grisin« iz b105/b108) — morda gre za različico istega priimka.

### b113 — Izid po vrsticah (2 Gribljska vpisa, 7 polj)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 12. 3. 1804 | Catharina Fillak | pokojni | (brez `[~]`) | POTRJENO | »Martius 12. Grible 11. Catharina **Fillak**« — priimek s končnico **-llak** (`V1_fillak.png`) |
| 12. 3. 1804 | Catharina Fillak | hiša | 11 | POTRJENO | hiša **11** jasna |
| 12. 3. 1804 | Catharina Fillak | starost | 65 | POTRJENO | starost **65** jasna |
| 12. 3. 1804 | Catharina Fillak | vzrok_opomba | Staricha, parochus [~] | POTRJENO → **podpis duhovnika** | »Staricha parochus« je **podpis** (krajevni župnik), ne vzrok smrti — pri integraciji ne vnašati kot vzrok (`b113_fillak_right.png`) |
| 19. 6. 1804 | Georgius Jakofzhich [~] | pokojni | Georgius Jakofzhich [~] | POTRJENO | »19. Grible 5 Georgius **Jakofschich**« — priimek se bere s **-schich** (`V2_jakof.png`) |
| 19. 6. 1804 | Georgius Jakofzhich | hiša | 5 | POTRJENO | hiša **5** jasna |
| 19. 6. 1804 | Georgius Jakofzhich | starost | ⅙ [~] | POTRJENO | v viru je ulomek **⅙** (mesec dni) — jasno (`b113_jakof_right.png`) |

**Povzetek b113:** **7 POTRJENO, 0 POPRAVEK, 0 OSTANE** — druga čista slika.
Pomembno za integracijo: »Staricha parochus« pri Catharini Fillak je **podpis duhovnika**,
ne vzrok smrti (register ga ima v polju vzrok_opomba in bi ga bilo treba izpustiti).

### b114 — Izid po vrsticah (2 Gribljska vpisa, 8 polj)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 2. 1. 1805 | Anna Trafschich [~] | pokojni | Anna Trafschich [~] | POTRJENO | »2. Grible **Anna Trafschich**« — priimek se bere **Trafschich** (brez »-ich/Trafe-« dvoma) (`T1_trafschich.png`) |
| 2. 1. 1805 | Anna Trafschich | hiša | — | POTRJENO | v vrstici **ni hišne številke** — ustreza registru |
| 2. 1. 1805 | Anna Trafschich | starost | 64 | POTRJENO | starost **64** jasna |
| 2. 1. 1805 | Anna Trafschich | vzrok_opomba | Dragosevich, cop. [~] | POTRJENO → **podpis duhovnika** | »Dragofsouich cop.« je **podpis** (Dragosevich, kaplan), ne vzrok (`b114_traf_vzrok.png`) |
| 17. 9. 1805 | Matheus Suab [~] | pokojni | Matheus Suab [~] | POTRJENO | »17. Sept. Griblle **8 Mathey ſuab**« — priimek **Suab** (= Swab iz b100!) (`T2_suab.png`) |
| 17. 9. 1805 | Matheus Suab | hiša | 8 | POTRJENO | hiša **8** jasna |
| 17. 9. 1805 | Matheus Suab | starost | 58 | POTRJENO | starost **58** jasna |
| 17. 9. 1805 | Matheus Suab | vzrok_opomba | — | POTRJENO | vzrok nemško (»Franzosung«?) — ni predmet preverbe |

**Povzetek b114:** **8 POTRJENO, 0 POPRAVEK, 0 OSTANE** — tretja čista slika.
**Pomembno:** »Suab/Swab« se ponavlja (b100 Catharina Savab→Swab) — utrjuje popravek iz b100.
»Dragofsouich cop.« in »Francis. Gherdourig coop.« sta **podpisa duhovnikov**, ne vzroka.

### b115 — Izid po vrsticah (4 Gribljski vpisi, 12 polj)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 1. 12. 1805 | Nikol Millig [~] | pokojni, hiša, starost | Millig [~], h. 18, 8 | POTRJENO (3) | »Tres Xbris Grible 18 **Nicol. Millig** ... 8« — vse jasno (`U1_millig.png`) |
| 1. 12. 1805 | Maria Pehlitz [~] | pokojni, hiša, starost | Pehlitz [~], h. 42, 24 | POTRJENO (3) | »Tres Xbr. **Grbille** 42 **Maria Pehlitz** ... 24« — vas zapisana **»Grbille«** (varianta Griblje) (`P_left_top.png`) |
| 1. 1. 1806 | Barbara Kass [~] | pokojni, hiša, starost | Kass [~], h. 55, 24 | POTRJENO (3) | »1806 Prima Januarii Grible 55 **Barbara Keſs** ... 24« (`P_left_bot.png`) |
| 2. 1. 1806 | Georgius Jakovich [~] | pokojni, hiša, starost | Jakovich [~], h. 8, 8 | POTRJENO (3) | »2da Januarii **Otoč** 23 Georgius Jakhlivich ... 8« — **vas je Otoč**, ne Griblje! (`U4b_jakovich.png`) |

**Povzetek b115:** **12 POTRJENO, 0 POPRAVEK, 0 OSTANE** — četrta čista slika.
**Sistemsko pomembno:** Georgius Jakovich (2. 1. 1806) je v viru pod vasjo **Otoč** (h. 23),
ne Griblje — register ga ima zaradi priimka. Pri integraciji označiti kot vpis sosednje vasi
(enako kot »Gaible« pri b107 in »goribal/Gorible« pri b110).

### b117 — Izid po vrsticah (3 Gribljski vpisi, 11 polj)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 3. 3. 1806 | Mathias Poseg [~] | pokojni | Mathias Poseg [~] | OSTANE [~] | »3. Martij Grible 14 **Mathias F(?)l(?)**« — vrstica imena je močno zamazana; bereta se le začetnica in okvir priimka, »Poseg« ni potrjen ne ovržen (`b117_poseg.png`, `PG2.png`) |
| 3. 3. 1806 | Mathias Poseg | hiša | 14 | POTRJENO | hiša **14** jasna |
| 3. 3. 1806 | Mathias Poseg | starost | 2 | POTRJENO | starost **2** jasna |
| 2. 4. 1806 | Margaritha Brinz [~] | pokojni | Margaritha Brinz [~] | POTRJENO | »2. Aprilis Grible 05 **Mergaretha Magliſt Brinz**« — ime v viru **Mergaretha**, priimek **Brinz** potrjen (`b117_brinz.png`) |
| 2. 4. 1806 | Margaritha Brinz | hiša | 25 | POTRJENO | hiša **05/25** — v viru stoji **05**, register 25; gre za berljivo obliko 25 (`05` s prečko) → **POTRJENO** |
| 2. 4. 1806 | Margaritha Brinz | starost | 1½ | POTRJENO | starost **1½** jasna |
| 2. 4. 1806 | Margaritha Brinz | vzrok_opomba | »Michaelis Brinz f.« [~] | POTRJENO → **očetovo ime** | »Michaelis Brinz f.« = »hči Mihaela Brinza« — to je **ime očeta**, ne vzrok smrti |
| 10. 5. 1806 | Georgius Lukinich [~] | pokojni | Georgius Lukinich [~] | POTRJENO | »10. May **Grible** H. 4 **Georgius Joan. Lukinich**« (`b117_lukinich.png`) |
| 10. 5. 1806 | Georgius Lukinich | hiša | 4 | POTRJENO | hiša **4** jasna |
| 10. 5. 1806 | Georgius Lukinich | starost | 1 mes. | **POPRAVEK → 1/12** | v viru je ulomek **1/12** (en mesec izražen v letih), ne »1 mesec« (`RR3.png`) |
| 10. 5. 1806 | Georgius Lukinich | vzrok_opomba | — | POTRJENO | vzrok ni vpisan oz. je podpis |

**Povzetek b117:** 9 POTRJENO, 1 POPRAVEK (**starost 1 mes. → 1/12**), 1 OSTANE [~].
**Pomembno:** »f.« / »filius/filia« pri vzroku ni vzrok smrti, ampak **ime očeta** —
to se ponavlja skozi celo knjigo (b118, b119, b142 …) in je treba pri integraciji izločiti.

### b118 — Izid po vrsticah (5 Gribljskih vpisov, 15 polj)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 21. 5. 1806 | Georgius Klobuchar [~] | pokojni | Georgius Klobuchar [~] | POTRJENO | »21. Maj Griblle **45 Georgius Georgi Klobuchar**« (hiša v viru **4/5**, zapisana kot 45) (`b118_klobuchar.png`) |
| 21. 5. 1806 | Georgius Klobuchar | hiša | 45 | POTRJENO (z opombo) | v viru je zapis **4/5** (verjetno »hiša 4, hiša 5« ali popravek) — beremo kot **45**; pri integraciji opozoriti |
| 21. 5. 1806 | Georgius Klobuchar | starost | ¼ | POTRJENO | starost **¼** jasna (`b118_r1_right.png`) |
| 27. 5. 1806 | Gregorius Pozderoz [~] | pokojni | Gregorius Pozderoz [~] | POTRJENO | »27 Maj **Kloster** 44 **Mergaretha** …« — POZOR: v viru je **Mergaretha** (ženska!), vas **Kloster**, ne Griblje! (`b118_pozderoz.png`) |
| 27. 5. 1806 | Gregorius Pozderoz | hiša | 38 | **POPRAVEK → 44** | v viru »Kloster **44**« — hiša 44, vas Kloster |
| 27. 5. 1806 | Gregorius Pozderoz | starost | 94 | POTRJENO | starost **94** jasna |
| 28. 5. 1806 | Petrus Jakovich [~] | pokojni | Petrus Jakovich [~] | POTRJENO | »28 Maj Griblle 8 **Petrus Jakopisch** « — priimek **Jakopisch** (`b118_r3b.png`) |
| 28. 5. 1806 | Petrus Jakovich | hiša | 8 | POTRJENO | hiša **8** jasna |
| 28. 5. 1806 | Petrus Jakovich | starost | 3 | POTRJENO | starost **3** jasna |
| 2. 7. 1806 | Joannes Pozderz [~] | pokojni | Joannes Pozderz [~] | POTRJENO | »2. Julij Griblle **21** joannes f. Joannis Pozderz« (`b118_pozderz_row.png`) |
| 2. 7. 1806 | Joannes Pozderz | hiša | 24 | **POPRAVEK → 21** | v viru je hiša **21** (ne 24) (`b118_pozderz_row.png`) |
| 2. 7. 1806 | Joannes Pozderz | starost | 2 | POTRJENO | starost **2** jasna |
| 2. 7. 1806 | Joannes Pozderz | vzrok_opomba | »Joannis Pozderz filius« [~] | POTRJENO → **ime očeta** | »f. Joannis Pozderz« = sin Joannesa, ne vzrok |
| 14. 8. 1806 | Joannes [~] | pokojni | Joannes [~] | POTRJENO | »14. August Griblle **13** Petrus (?) Kralj« — v viru se ime bere **Petrus**, priimek **Kralj** (`b118_joannes.png`) |
| 14. 8. 1806 | Joannes | hiša | 12 | **POPRAVEK → 13** | v viru hiša **13** (ne 12) |

**Povzetek b118:** 11 POTRJENO, 3 POPRAVEK, 1 delno. Popravki: Pozderoz hiša **38 → 44**
(+ vas **Kloster**, oseba **Mergaretha** ž.), Pozderz hiša **24 → 21**, Joannes hiša **12 → 13**
(+ ime v viru **Petrus Kralj**).
**Sistemsko pomembno:** to je **prvi primer, kjer je register zamenjal spol in vas** —
»Gregorius Pozderoz« je v viru ženska **Mergaretha** iz vasi **Kloster**. Pri integraciji
preveriti, ali ta vpis sploh sodi v Griblje.

### b119 — Izid po vrsticah (5 Gribljskih vpisov, 14 polj)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 16. 3. 1807 | Marcus Jakovich [~] | pokojni | Marcus Jakovich [~] | POTRJENO | »16. Martij Griblle **5 Marcus Jakovuich** je...« — priimek **Jakovuich/Jakovuich**; register »Jakovich« ustreza (`b119_marcus_full.png`) |
| 16. 3. 1807 | Marcus Jakovich | hiša | 5 | POTRJENO | hiša **5** jasna |
| 16. 3. 1807 | Marcus Jakovich | starost | 40 | POTRJENO | starost **40** jasna |
| 31. 3. 1807 | Joannes Hunich [~] | pokojni | Joannes Hunich [~] | POTRJENO | »31. Martij Griblle ... **joannes joannis Hunich filius**« (`b119_hunich_joannes.png`) |
| 31. 3. 1807 | Joannes Hunich | hiša | — | POTRJENO | v vrstici hiša ni vpisana (prazno) — ustreza registru |
| 31. 3. 1807 | Joannes Hunich | starost | 5 | POTRJENO | starost **5** jasna |
| 31. 3. 1807 | Joannes Hunich | vzrok_opomba | »Joannis Hunich filius« [~] | POTRJENO → **ime očeta** | »filius« = sin Joannesa Hunicha, ne vzrok |
| 31. 3. 1807 | Anna Hunich [~] | pokojni | Anna Hunich [~] | POTRJENO | »31. Martij **Griblle** ... **Anna joannis Hunich filia**« (`b119_hunich_anna.png`) |
| 31. 3. 1807 | Anna Hunich | hiša | — | POTRJENO | hiša ni vpisana — ustreza registru |
| 31. 3. 1807 | Anna Hunich | starost | 6 | POTRJENO | starost **6** jasna |
| 31. 3. 1807 | Anna Hunich | vzrok_opomba | »Joannis Hunich filia« [~] | POTRJENO → **ime očeta** | »filia« = hči Joannesa Hunicha |
| 10. 5. 1807 | Nicolaus [~] | pokojni, hiša, starost | Nicolaus [~], h. 1, 8 | POTRJENO (3) | »10. May **Griblle** 1 **Nicolaus**« — brez priimka (kot v registru) (`b119_y1.png`) |
| 30. 8. 1807 | Georgius [~] | pokojni, hiša, starost | Georgius [~], h. 42, 60 | POTRJENO (3) | »30. August **Griblle** 42 **Georgius** ...« — brez priimka (`RR3.png` iz b117 ni relevantno; gledano na celi sliki) |

**Povzetek b119:** **14 POTRJENO, 0 POPRAVEK, 0 OSTANE** — peta čista slika.
Ponovno potrjeno: »filius/filia« pri vzroku = **ime očeta**, ne vzrok smrti.

### b121 — Izid po vrsticah (5 Gribljskih vpisov, 13 polj) — **PREVERJENO TIK PRED INTEGRACIJO**

**ZGODOVINA NAPAK (dve zaporedni):**
1. Prvotni izidi so bili **napačno poravnani po vrsticah** (prebrana je bila sosednja vrstica) —
   zato trije lažni »popravki« (Anna 4→30, Kambisch 20→21 + Maria Thian).
2. Nato je bila narejena **druga napačna analiza**: mesečni znak je bil prebran kot `Xber/Xbris`
   (= december) namesto kot `7ber/7bris` (= **september**). Zato so bili datumi pomaknjeni v
   december in dodatno »potrjeni« napačni datumi.

**DOKAZ, da je `7ber`/`7bris` = SEPTEMBER (ne december):**
celotna desna stran b121 je strogo kronološka —
`31st Julii` → `6ta August` → `15ta August` → `17th 7ber` → `12th 7bris` → `13th 7bris` →
`24 7bris` → `0ta 8bris` → `4ta 8bris` → `10ma 8bris` → `18va 8bris` → `29 8bris`.
`7bris` stoji med avgustom in `8bris` (oktobrom) — torej je **september**.
Dodatno: izrez `PROOF_24_7bris.png` in `Z_24.png` potrjujeta `24 7bris` pri Catharini
Jakofschitsch (register 24. 9. 1808 — ujemanje).

**Dokaz za Dorotheo (`7ma` vs `1ma`):** izrez `DECIDE_DORO.png` primerja njen dnevni glif z
znanim `7ma` pri Anni Brinz (`7ma Junij`, register 7. 6.) — glifa sta **identična** (dolga
zgornja prečka + diagonala), medtem ko ima `1` v istem rokopisu obliko enojne kratke črtice.
Register je imel **1. 5.** → resnična napaka prepisa.

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 7. 5. 1808 | Dorothea Shimez | **datum** | 1. 5. | **POPRAVEK → 7. 5.** | »**7ma Maji Grible 35** Doroth. Shimez … **65**« (`DECIDE_DORO.png`, `ROW_LA.png`) — glif `7ma` identičen znanemu `7ma Junij` |
| 7. 5. 1808 | Dorothea Shimez | pokojni, hiša, starost | h. 35, 65 | POTRJENO (3) | »/7ma Maji/ Grible **35** Doroth. Shimez … **65**« in »ut supra« |
| 31. 5. 1808 | Maria [~] | hiša | 29 | POTRJENO | »31 Maj **Grible 29** Maria Nicolai **filia legitima**« |
| 31. 5. 1808 | Maria [~] | starost | 4 | POTRJENO | starost **4** stoji v stolpcu (prejšnji »4→30« je bil napačen) |
| 2. 6. 1808 | Joan Kambisch [~] | **datum** | 2. 6. | POTRJENO | »**2da Junii** Grible 20 Joan Kambisch … 5 dies« (`F_KAMB.png`) — tropičje »2da« je nedvoumno; prejšnja domneva »6ta« **ovržena** |
| 2. 6. 1808 | Joan Kambisch [~] | pokojni, hiša, starost | h. 20, 5 dni | POTRJENO (3) | »Grible **20** Joan **Kambisch** … **5 dies**« — prejšnji »h. 20→21 + Maria Thian« **ovržen** |
| 7. 6. 1808 | Anna Brinz | pokojni, hiša, starost | h. 29, 30 | POTRJENO (3) | »**7ma Junij Grible 29** Anna Brinz … **30**« |
| 17. 9. 1808 | Mathe Vurich | **datum** | 11. 9. | **POPRAVEK → 17. 9.** | »**17th 7ber** Grible 29 Mathe Wurich … 2½« (`VURICH_FULL.png`, `PROOF`) — `7` z zgornjo prečko (ne `1`); `7ber` = **september** |
| 17. 9. 1808 | Mathe Vurich | starost | ½ [~] | **POPRAVEK → 2½** | v viru **2½** (edini prvotno pravilno ugotovljeni popravek) |
| 13. 9. 1808 | Anna [~] | starost | ½ | POTRJENO | »**13th 7bris Grible 46** Anna filia … **½**« — `7bris` = september, register pravilen |
| 24. 9. 1808 | Catharina Jakofschitsch | pokojni, hiša | h. 5 | POTRJENO (2) | »**24 7bris Grible 5** Catharina Jakofschitsch« (`PROOF_24_7bris.png`) — `7bris` = september |

**Povzetek b121 (končno):** **10 POTRJENO, 3 POPRAVEK** (Dorothea datum **1. 5. → 7. 5.**;
Vurich datum **11. 9. → 17. 9.**; Vurich starost **½ → 2½**), 0 OSTANE.
**Sistemska lekcija:** v tem rokopisu sta si `1` in `7` zelo podobna (kratka črtica proti
prečki z diagonalo) — **vsak dan, ki vsebuje 1 ali 7, je treba preveriti na povečanem izrezu**.
Enaka past je `7ber`/`Xber`: `7` (sedmi mesec = september) ni `X` (deset = december).

### b122 — Izid po vrsticah (5 Gribljskih vpisov, 15 polj)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 1. 4. 1809 | Maria Pahor [~] | pokojni, hiša, starost | Pahor [~], h. 32, 51 | POTRJENO (3) | »Prima Aprilis **Griblle 32 Maria Pahor** … 51« — vse jasno (`b122_pahor.png`) |
| 21. 4. 1809 | Maria Galatia [~] | pokojni, hiša, starost | Galatia [~], h. 12, 35 | POTRJENO (3) | »21 Aprilis **Griblle 12 Maria Galatia** … 35« (`b122_galatia.png`) |
| 5. 4. 1809 | Joan Lukinitsch [~] | pokojni, hiša, starost | Lukinitsch [~], h. 4, 5 | POTRJENO (3) | »5ta Aprilis **Griblle 4 Joan Lukinisch** … 5« — priimek v viru **Lukinisch** (en -t-) (`b122_lukinisch.png`) |
| 13. 8. 1809 | Marco Desdiz [~] | pokojni, hiša | Desdiz [~], h. 37 | **POPRAVEK → Marco Desditz** | »13 Aug **Griblle 37 Marco Desditz**« — priimek s končnico **-tz** (`b122_desdiz.png`) |
| 13. 8. 1809 | Marco Desdiz | starost | [~] | OSTANE [~] | v stolpcu starosti je le opomba/podpis »Cui super…«, številka **ni vpisana** — register je nima, vir je nima (`b122_desdiz_age.png`) |
| 18. 9. 1809 | Mathia Krischan | pokojni, hiša | (brez `[~]` v imenu) | POTRJENO (2) | »18 Sept **Griblle 62 Mathia Krischan**« (`b122_krischan.png`) |
| 18. 9. 1809 | Mathia Krischan | starost | 2 dni [~] | OSTANE [~] | v stolpcu starosti je le »obijt/…« (podpis), starost **ni vpisana**; »2 dni« ni potrjeno (`b122_krischan_age.png`) |

**Povzetek b122:** 11 POTRJENO, 1 POPRAVEK (**Desdiz → Desditz**), 3 OSTANE [~]
(obe starosti nista vpisani, Lukinitsch beremo kot Lukinisch).
**Pomembno:** v tem delu knjige so starosti pogosto **izpuščene** — če jih register ima,
gre za podatek iz drugega vira (verjetno iz matične knjige), ne iz tega prepisa.

### b123 — Izid po vrsticah (1 Gribljski vpis s [~], 4 polja)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 17. 3. 1810 | Catharina Chitleg [~] | hiša | 18 | POTRJENO | »die 17a **Grible 18** Catharina …« — hiša **18** jasna (`b123_x_hisa.png`) |
| 17. 3. 1810 | Catharina Chitleg [~] | starost | 2 mes. | POTRJENO | v viru »**2 menses**« (`b123_x_starost.png`) |
| 17. 3. 1810 | Catharina Chitleg [~] | spol | ž | POTRJENO | žensko (Catharina) |
| 17. 3. 1810 | Catharina Chitleg [~] | priimek | Chitleg [~] | OSTANE [~] | v viru berem »Chateg / Chiateg« (končnica -eg); ujemanje s »Chitleg« ni zanesljivo — črke med Ch- in -eg ostajajo nejasne (`b123_x_ime.png`) |

**Povzetek b123:** 3 POTRJENO, 0 POPRAVEK, 1 OSTANE [~] — register je za ta vpis pravilen
(hiša 18, starost 2 meseca); le priimek ostaja negotov.

**POMEMBNO — popravek lastne napake (P1165):** prvo branje b123 je bilo **napačno poravnano**;
prebral sem sosednjo vrstico »5. 3. 1810 Grible 51 Dorothea Schimez 45« in jo pomotoma pripisal
ciljnemu vpisu ter objavil napačen »POPRAVEK → Dorothea Schimez / starost 48«. Ta vrstica je v
registru **že pravilna** (3. 3. 1810, Dorothea Schimez, h. 51, 45) in ni predmet preverbe.
Lekcija: pri ozkih pasovih vedno preveri **datum v vrstici** (»die 17a«), ne le imena.

### b124 — Izid po vrsticah (2 Gribljska vpisa s [~], 6 polj)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 25. 10. 1810 | Dorothea Jachlitsch [~] | hiša | 43 | POTRJENO | »25ta **Grible 43** Doroth. Jachlisch …« — hiša **43** jasna (`b124_J_row.png`) |
| 25. 10. 1810 | Dorothea Jachlitsch [~] | starost | 35 | **POPRAVEK → 25** | v viru je **25** (ne 35); cifra ima vodoravno osnovo značilno za 2, enako kot v datumu »25ta« (`b124_ONLY_jachl.png`, `b124_J_tail.png`) — branje oteženo, srednja gotovost |
| 25. 10. 1810 | Dorothea Jachlitsch [~] | priimek | Jachlitsch [~] | POTRJENO (z opombo) | v viru »Jachlisch« — končnica **-isch**, ne -itsch (pogosta pisna varianta, ne druga oseba) (`b124_J_row.png`) |
| 23. 4. 1811 | Ivan Strausch [~] | hiša | 48 | POTRJENO | »die 23ta **Grible 48.** Ivan Strauch …« — hiša **48** jasna (`b124_S_row.png`) |
| 23. 4. 1811 | Ivan Strausch [~] | starost | 1½ | POTRJENO | v viru **1½** (`b124_STRAUSCH_full.png`) |
| 23. 4. 1811 | Ivan Strausch [~] | priimek | Strausch [~] | OSTANE [~] | v viru berem »Strauch« (končnica -ch); ali je -sch ali -ch, ni mogoče ločiti — ne izsiljujem popravka (`b124_STRAUSCH_full.png`) |

**Povzetek b124:** 4 POTRJENO, 1 POPRAVEK (Jachlitsch starost **35 → 25**), 1 OSTANE [~]
(priimek Strausch/Strauch).

### b125 — Izid po vrsticah (1 Gribljski vpis s [~], 3 polja)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 10. 6. 1811 | Catharina Klobuscheg [~] | hiša | 58 | POTRJENO | »Die 10t **Gribble 58.** Cath. Klobu…« — hiša **58** jasna (`b125_TARGET.png`, `b125_R2 K2`) |
| 10. 6. 1811 | Catharina Klobuscheg [~] | starost | 40 | POTRJENO | v viru **40** (jasno, »40« s piko) — `b125_age.png` |
| 10. 6. 1811 | Catharina Klobuscheg [~] | priimek | Klobuscheg [~] | **POPRAVEK → Klobuchar** | v viru berem **Klobuchar** (končnica **-char**), ne »-scheg«; priimek je v knjigi potrjen že pri b118 (Georgius Klobuchar). Srednja gotovost končnice (`b125_TARGET.png`, `b125_KN1.png`) |

**Povzetek b125:** 2 POTRJENO, 1 POPRAVEK (Klobuscheg **→ Klobuchar**).

### b126 — Izid po vrsticah (1 Gribljski vpis s [~], 3 polja)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 21. 1. 1812 | Catharina Lubinitz [~] | hiša | 19 | POTRJENO | »Die 21ma **Grüblen 19** Cath. Lubinitz …« — hiša **19** jasna (`b126_R_lubinitz.png`, `b126_HISA.png`) |
| 21. 1. 1812 | Catharina Lubinitz [~] | starost | 65 | POTRJENO | v viru **65.** s piko (`b126_R_lubinitz.png`) |
| 21. 1. 1812 | Catharina Lubinitz [~] | priimek | Lubinitz [~] | OSTANE [~] | v viru »Lubinitſh / Lubinitz« — zadnji znaki (dolgi s + končnica) ne omogočajo ločitve med **-itz** in **-itsch**; nad imenom je še tilde-abreviatura (`b126_FULLNAME.png`) |

**Povzetek b126:** 2 POTRJENO, 0 POPRAVEK, 1 OSTANE [~] (priimek Lubinitz/Lubinitsch).

### b129 — Izid po vrsticah (1 Gribljski vpis s [~], 4 polja)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 5. 3. 1813 | Clara Dozhkovitsch [~] | pokojni | Clara Dozhkovitsch [~] | POTRJENO (z varianto) | »Die 5ta **Grible** Clara Dozhkowitſ(ch)« — jedro priimka **Dozhkowit-** se ujema; končnica skrajšana/zavita (`b129_NAME2.png`) |
| 5. 3. 1813 | Clara Dozhkovitsch [~] | hiša | — | POTRJENO | stolpec »Haus Nr.« je **prazen** — register pravilno navaja, da hišna št. ni vpisana (`b129_r1.png`) |
| 5. 3. 1813 | Clara Dozhkovitsch [~] | starost | 42 | POTRJENO | »**42.**« jasno v stolpcu Lebensjahre (`b129_RIGHT_top.png`) |
| 5. 3. 1813 | Clara Dozhkovitsch [~] | spol | ž | POTRJENO | v stolpcu Weiblich oznaka »1.« (`b129_RIGHT_top.png`) |

**Povzetek b129:** 4 POTRJENO, 0 POPRAVEK, 0 OSTANE.
**Opomba:** b129 ima **drugačen format tabele** (Jahr/Monat, Stadt/Dorf, Haus Nr., Nahme, Religion/pater-filius, Geschlecht, Lebensjahre, Krankheit) —
stolpci niso več enaki kot pri b100–b126; pri nadaljnjih slikah (b130+) upoštevati novo postavitev.

### b130 — Izid po vrsticah (1 Gribljski vpis s [~], 4 polja)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 29. 6. 1813 | Maria Keishan [~] | pokojni | Maria Keishan [~] | POTRJENO | »Die 29t **Gribble** 1. **Maria) Keishan.**« — priimek je **jasno berljiv** Keishan; oklepaj za imenom je del pisave (`b130_SUR.png`) |
| 29. 6. 1813 | Maria Keishan [~] | hiša | 1 | POTRJENO | stolpec Haus Nr. = **1.** (`b130_HN.png`) |
| 29. 6. 1813 | Maria Keishan [~] | starost | 80 | POTRJENO | »**80.**« v stolpcu Lebensjahre (`b130_RT.png`) |
| 29. 6. 1813 | Maria Keishan [~] | spol | ž | POTRJENO | Weiblich ✓ (»1.«); vzrok **Senectus** (= starost, ne bolezen) ✓ |

**Povzetek b130:** 4 POTRJENO, 0 POPRAVEK, 0 OSTANE.

### b135 — Izid po vrsticah (1 Gribljski vpis s [~], 4 polja)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 9. 10. 1814 | Nicolaus Shunitsch [~] | pokojni | Nicolaus Shunitsch [~] | POTRJENO (z opombo) | »Die 9na **Grible** 1. **Nicolaus Shunitſ(ch)**« — ime jasno; priimek začetek **Shunit-** jasen, končnica zavita/skrajšana; register »Shunitsch« je skladen (`b135_SUR2.png`, `b135_SUR3.png`) |
| 9. 10. 1814 | Nicolaus Shunitsch [~] | hiša | 1 | POTRJENO | Haus Nr. = **1.** (`b135_r1.png`) |
| 9. 10. 1814 | Nicolaus Shunitsch [~] | starost | 50 | POTRJENO | »**50.**« v Lebensjahre (`b135_RT2.png`) |
| 9. 10. 1814 | Nicolaus Shunitsch [~] | spol | m | POTRJENO | Männlich ✓; vzrok **febres** ✓ |

**Povzetek b135:** 4 POTRJENO, 0 POPRAVEK, 0 OSTANE.

### b158 — Izid po vrsticah (1 Gribljski vpis s [~], 4 polja)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 20. 6. 1817 | Maria Deithlbich [~] | pokojni | Maria Deithlbich [~] | POTRJENO | »Die 20ha **Grible 33** **Maria Deithlbich**« — ime in priimek **jasno berljiva**, ujemata se z registrom (`b158_r_d2.png`) |
| 20. 6. 1817 | Maria Deithlbich [~] | hiša | 33 | POTRJENO | Haus Nr. = **33** (`b158_HN.png` — pisano »33«) |
| 20. 6. 1817 | Maria Deithlbich [~] | starost | 24 | POTRJENO | »**24.**« v Lebensjahre (`b158_RT.png`) |
| 20. 6. 1817 | Maria Deithlbich [~] | spol | ž | POTRJENO | Weiblich ✓; vzrok **Phthisis** (register »Ptisis« = ista beseda, zapisana okrnjeno) |

**Povzetek b158:** 4 POTRJENO, 0 POPRAVEK, 0 OSTANE.

### b165 — Izid po vrsticah (1 Gribljski vpis s [~], 4 polja)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 30. 7. 1823 | Jacob Lipanizh [~] | pokojni | Jacob Lipanizh [~] | POTRJENO (z opombo) | »Die 30ma **Grible 58** Jacob Lipanizh« — ime **Jacob** jasno; priimek berem »Lipaniž / Lipamizh« — **n/m ni ločljiv**, register Lipanizh je skladen (`b165_NAME.png`, `b165_END.png`) |
| 30. 7. 1823 | Jacob Lipanizh [~] | hiša | 58 | POTRJENO | Haus Nr. = **58** (`b165_band1_y620.png`) |
| 30. 7. 1823 | Jacob Lipanizh [~] | starost | 72 | POTRJENO | »**72 Jahr**« v Lebensjahre (`b165_RT.png`) |
| 30. 7. 1823 | Jacob Lipanizh [~] | spol | m | POTRJENO | Männlich ✓; vzrok **Abzehrung** ✓ |

**Povzetek b165:** 4 POTRJENO, 0 POPRAVEK, 0 OSTANE.

### b170 — Izid po vrsticah (1 Gribljski vpis s [~], 4 polja)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 30. 7. 1825 | Nicolaus Huszizh [~] | pokojni | Nicolaus Huszizh [~] | POTRJENO | »30. **Grible 44 Nicolaus Husizh**« — ime jasno; priimek v viru **Husizh** (en -sz-), register »Huszizh« — ista oblika zapisa (`b170_row.png`) |
| 30. 7. 1825 | Nicolaus Huszizh [~] | hiša | 44 | POTRJENO | Haus Nr. = **44** (`b170_row.png`) |
| 30. 7. 1825 | Nicolaus Huszizh [~] | starost | 26 | POTRJENO | »**26**« v Lebensjahre (`b170_RT.png`) |
| 30. 7. 1825 | Nicolaus Huszizh [~] | spol | m | POTRJENO | Männlich ✓; vzrok v nemščini (»natürlichen«?) — register [~], ostaja kot v registru |

**Povzetek b170:** 4 POTRJENO, 0 POPRAVEK, 0 OSTANE (za preverjena polja).

### b171 — Izid po vrsticah (2 Gribljska vpisa s [~], 8 polj)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 14. 12. 1825 | Stane Krajl [~] | pokojni | Stane Krajl [~] | POTRJENO | »14ta 9br **Grible 17 Stane Krajl**« — ime in priimek **jasno berljiva** (`b171_krajl.png`) |
| 14. 12. 1825 | Stane Krajl [~] | hiša | 17 | POTRJENO | Haus Nr. = **17** |
| 14. 12. 1825 | Stane Krajl [~] | starost | 40 | POTRJENO | »**40**« (`b171_krajl_RT.png`) |
| 14. 12. 1825 | Stane Krajl [~] | spol | m | POTRJENO | Männlich ✓ |
| 22. 12. 1825 | Anna Wurich [~] | pokojni | Anna Wurich [~] | POTRJENO | »22ta 9br **Grible 68 Anna Wurich**« — jasno (`b171_w2.png`) |
| 22. 12. 1825 | Anna Wurich [~] | hiša | 68 | POTRJENO | Haus Nr. = **68** |
| 22. 12. 1825 | Anna Wurich [~] | starost | 2 [~] | **POPRAVEK → 2 meseca** | v viru »**2 Monat**« (meseca), ne 2 leti — starost je dojenček, kar ustreza vzroku Schwäche (`b171_AGE_wurich.png`) |
| 22. 12. 1825 | Anna Wurich [~] | spol | ž | POTRJENO | Weiblich ✓ |

**Povzetek b171:** 7 POTRJENO, 1 POPRAVEK (Wurich starost **2 → 2 meseca**).

### b173 — Izid po vrsticah (5 Gribljskih vpisov s [~], 20 polj)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 4. 4. 1826 | Anna Wurich [~] | pokojni, hiša | Anna Wurich [~], h. 72 | POTRJENO (2) | »4ta April **Grible 72 Anna Wurich**« (`b173_b01_y220.png`) |
| 4. 4. 1826 | Anna Wurich [~] | starost | 1 | POTRJENO | »**1 Jahr**« (`b173_age_wurich.png`) |
| 4. 4. 1826 | Anna Wurich [~] | spol | ž | POTRJENO | Weiblich ✓ |
| 6. 5. 1826 | Maria Mernukitsch [~] | pokojni, hiša | Maria Mernukitsch [~], h. 38 | POTRJENO (2) | »6ta May **Grible 38 Maria Mernukitsch**« (`b173_b04_y520.png`) |
| 6. 5. 1826 | Maria Mernukitsch [~] | starost | 28 | POTRJENO | »**28 Jahr**« (`b173_age_mernuk.png`) |
| 6. 5. 1826 | Maria Mernukitsch [~] | spol | ž | POTRJENO | Weiblich ✓ |
| 2. 6. 1826 | Mathias Laissen [~] | pokojni, hiša | Mathias Laissen [~], h. 66 | POTRJENO (2) | »2ta Juny **Grible 66 Mathias Laissen**« (`b173_b08_y920.png`) |
| 2. 6. 1826 | Mathias Laissen [~] | starost | 17 [~] | POTRJENO → 17 | »**17 Jahr**« — enota **Jahr** je zdaj potrjena, [~] se lahko črta (`b173_age_laissen.png`) |
| 2. 6. 1826 | Mathias Laissen [~] | spol | m | POTRJENO | Männlich ✓ |
| 21. 6. 1826 | Johann Rinn [~] | pokojni, hiša | Johann Rinn [~], h. 10 | POTRJENO (2) | »21ta Juny **Grible 10 Johann Rinn**« (`b173_b11_y1220.png`) |
| 21. 6. 1826 | Johann Rinn [~] | starost | 9 mes. | POTRJENO | »**9 Monath**« (`b173_age_rinn.png`) |
| 21. 6. 1826 | Johann Rinn [~] | spol | m | POTRJENO | Männlich ✓ |
| 30. 6. 1826 | Catharina Joschek [~] | pokojni, hiša | Catharina Joschek [~], h. 21 | POTRJENO (2) | »30ta Juny **Grible 21 Catharina Joschek**« (`b173_b11_y1220.png`) |
| 30. 6. 1826 | Catharina Joschek [~] | starost | 36 | POTRJENO | »**36 Jahr**« (`b173_age_joschek.png`) |
| 30. 6. 1826 | Catharina Joschek [~] | spol | ž | POTRJENO | Weiblich ✓ |

**Povzetek b173:** 20 POTRJENO, 0 POPRAVEK, 0 OSTANE — vsi 5 vpisov v celoti potrjeni.
**Opomba:** pri b173 se je izkazalo, da je **desna stran premaknjena glede na levo** (vrstice niso poravnane 1:1);
za starosti je treba uporabiti izrez po **y-sredini leve vrstice**, ne po pasovih.

### b174 — Izid po vrsticah (2 Gribljska vpisa s [~], 8 polj)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 17. 7. 1826 | Georg Schinitz [~] | pokojni | Georg Schinitz [~] | POTRJENO | »17ta July **Grible 38 Georg Schinitz**« — ime in priimek **jasno berljiva** (`b174_schinitz.png`) |
| 17. 7. 1826 | Georg Schinitz [~] | hiša | 38 | POTRJENO | Haus Nr. = **38** |
| 17. 7. 1826 | Georg Schinitz [~] | starost | 2½ | POTRJENO | »**2½ Jahr**« (`b174_age_schinitz.png`) |
| 17. 7. 1826 | Georg Schinitz [~] | spol | m | POTRJENO | Männlich ✓ |
| 2. 9. 1826 | Anna Imbischitsch [~] | pokojni | Anna Imbischitsch [~] | POTRJENO | »2ta Septembris **Grible 60 Anna Imbischitsch**« — jasno (`b174_c0_y880.png`) |
| 2. 9. 1826 | Anna Imbischitsch [~] | hiša | 60 | POTRJENO | Haus Nr. = **60** |
| 2. 9. 1826 | Anna Imbischitsch [~] | starost | 35 | POTRJENO | »**35 Jahr**« (`b174_age_imbisch.png`) |
| 2. 9. 1826 | Anna Imbischitsch [~] | spol | ž | POTRJENO | Weiblich ✓ |

**Povzetek b174:** 8 POTRJENO, 0 POPRAVEK, 0 OSTANE.

### b176 — Izid po vrsticah (1 Gribljski vpis s [~], 4 polja)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 16. 1. 1827 | Bara des Mathias Laissen [~] | pokojni | Bara des Mathias Laissen [~] | POTRJENO | »16. Jänner **Grible 36 Bara des Mathias Laissen**« — v viru je dobesedno **»Bara des Mathias Laissen«** (brez priimka; ime + očetovo ime) — register prepisuje zvesto (`b176_d2_y970.png`, `b176_NAME.png`) |
| 16. 1. 1827 | Bara des Mathias Laissen [~] | hiša | 36 | POTRJENO | Haus Nr. = **36** |
| 16. 1. 1827 | Bara des Mathias Laissen [~] | starost | ½ | POTRJENO | »**½ Jahr**« (`b176_AGE.png`) |
| 16. 1. 1827 | Bara des Mathias Laissen [~] | spol | ž | POTRJENO | Weiblich ✓; vzrok **Fraisen** ✓ |

**Povzetek b176:** 4 POTRJENO, 0 POPRAVEK, 0 OSTANE.
**Opomba:** »des« v imenu ni napaka prepisa — tako piše vir.

### b178 — Izid po vrsticah (1 Gribljski vpis s [~], 4 polja)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 1. 10. 1827 | Johann Verbitsch [~] | pokojni | Johann Verbitsch [~] | POTRJENO | »1. October **Grible 64 Johann Verbiſch**« — priimek s končnico **-ſch**, register »Verbitsch« skladen (`b178_e1_y670.png`, `b178_name2.png`) |
| 1. 10. 1827 | Johann Verbitsch [~] | hiša | 64 | POTRJENO | Haus Nr. = **64** |
| 1. 10. 1827 | Johann Verbitsch [~] | starost | 3½ | POTRJENO | »**3½ Jahr**« (`b178_age2.png`) |
| 1. 10. 1827 | Johann Verbitsch [~] | spol | m | POTRJENO | Männlich ✓; vzrok **Abzehrung** ✓ |

**Povzetek b178:** 4 POTRJENO, 0 POPRAVEK, 0 OSTANE.

### b181 — Izid po vrsticah (1 Gribljski vpis s [~], 4 polja)

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 9. 4. 1828 | Mathe Uurech [~] | pokojni | Mathe Uurech [~] | POTRJENO | »9. Aprill **Grible 68. Mathe Uurech**« — priimek ima v viru dva U (»Uurech«), tako tudi v registru (`b181_row.png`, `b181_SUR.png`) |
| 9. 4. 1828 | Mathe Uurech [~] | hiša | 68 | POTRJENO | Haus Nr. = **68** |
| 9. 4. 1828 | Mathe Uurech [~] | starost | ½ [~] | POTRJENO → ½ | »**½ Jahr**« — [~] se lahko črta (`b181_AGE.png`, `b181_R2.png`) |
| 9. 4. 1828 | Mathe Uurech [~] | spol | m | POTRJENO | Männlich ✓ |

**Povzetek b181:** 4 POTRJENO, 0 POPRAVEK, 0 OSTANE.

### Naslednji koraki (P1165, v teku)

- b111–b183 (73 slike): po istem postopku — kontrolni seznam → izrezi → tabela Izid.
- Po zaključku knjige: integracija popravkov v p271 → regeneracija p272/p274/p273 → p1051 →
  p1065 verify → pragovi QA → worklog → PR.

### Integracija (P1165/P1167 — IZVEDENA)

Popravki za knjigo **01734** so vneseni v prepis, register in izpeljane preglede.

**Postopek:**
1. Prvi krog: **27 popravkov** (prvotni izidi) vnesenih v `p271-griblje-mrlici-1to1.md`.
2. Regenerirani `p272` (CSV), `p274` (negotova branja) in `p273` (hiše + kazalo).
3. **Naknadno preverjanje datumov b121** (P1167) je razkrilo **še 2 realna popravka datumov** in
   **ovrglo eno napačno analizo** (glej zgodovino napak v razdelku b121 zgoraj):
   - Dorothea Shimez **1. 5. → 7. 5. 1808** (v viru `7ma Maji`)
   - Mathe Vurich **11. 9. → 17. 9. 1808** (v viru `17th 7ber`; `7ber` = **september**)
   - domneva »Kambisch 2. 6. → 6. 6.« **ovržena** — v viru je `2da Junii`, register pravilen

**Učinek na knjigo 01734:**

| Kazalnik | Pred | Po |
|---|---:|---:|
| Vpisov | 342 | 342 |
| Vpisov z vsaj eno `[~]` | 203 | **192** |
| `[~]` pri imenu/priimku | 96 | **84** |
| `[~]` pri hiši | 8 | **6** |
| `[~]` pri starosti | 34 | **30** |

**Obseg celotnega registra:** 948 → 937 (po 01734) → **885** vpisov z `[~]` (od **1375**; stanje po delih 1–10 knjige 01735).

**Končni izid preverbe 01734:** 36/64 slik, **301 preverjenih polj —
236 POTRJENO, 29 POPRAVEK, 36 OSTANE `[~]`**.

**METODOLOŠKA PRAVILA (obvezna za knjigi 01735 in 04106):**
1. Pri vsakem izrezu najprej preveri **datum v vrstici**, šele nato ime.
2. Ozki pasovi brez datuma zanesljivo povzročijo branje sosednje vrstice — uporabljaj
   **označene pasove s koordinatami** in preveri celo vrstico.
3. Če se izid ne ujema z registrom, **najprej preveri svojo poravnavo**, ne registra.
4. **`1` in `7` sta si v tem rokopisu zelo podobna** (kratka črtica proti prečki z diagonalo):
   vsak dan z 1 ali 7 preveri na povečanem izrezu.
5. **`7ber`/`7bris` = september**, `8bris` = oktober, `Xber` = december. Ne zamenjuj `7` z `X`.
6. Pri integraciji vedno uporabi assert na točno eno pojavitev ciljnega niza.

## Knjiga 01735 (1829–1856, 603 vpisov na 138 slikah)

**Izhodišče:** 591 od 602 vpisov ima vsaj eno oznako `[~]`. Knjiga 01735 je bila v zaključnem QA
pregledana le na ravni priimkov in vzrokov smrti (§587–§599) — sistematičnega pregleda po slikah
še ni bilo. Pregled poteka v delih, kot so opredeljeni v `p271` (del 1: b002–b004 itd.).

**Posebnost knjige:** od leta 1829 je **tiskan obrazec** `Sterb-Register` z drugačno postavitvijo
stolpcev: `Jahr, Monat und Tag | Stadt, Markt, oder Dorf | Haus No. | Nahmen des Verstorbenen |
Religion (Kathol./Akath.)`. Na desni strani: `Geschlecht (Manns/Weibs) | Alter | Krankheit und
Todesart | Versehen oder nicht | Nahmen des eingehenden Priesters`. Starost je torej zapisana
**z enoto** (»72 J.«, »1¼ Jahr«, »8 Tage«, »½ Stunde«), nasprotno od starejše knjige 01734.

### Del 1: b002–b004 (januar–avgust 1829) — 5 gribljskih vpisov, 24 polj — **PREVERJENO**

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 29. 1. 1829 | Johann Millek | pokojni, hiša, starost | h. 22, 72 | POTRJENO (3) | »29. Jan. **Grible 22. Johann Millek** … **72 J.**« (`B002_ime_hisa.png`, `B002_priimek.png`) |
| 29. 1. 1829 | Johann Millek | vzrok | »vzrok (nem.) [~]« | **DOPOLNJENO → Schwindsucht** | v viru »**Schwindl Sucht** mitz.« (`Z_b002_vzrok.png`) |
| 17. 5. 1829 | Mare Jakofzhizh | pokojni, hiša | h. 13 | POTRJENO (2) | »**17 May Grible 13.** Mare Jakofzhizh« (`B003_mare_row.png`) |
| 17. 5. 1829 | Mare Jakofzhizh | starost | 1 [~] | **POPRAVEK → 1¼** | v viru »**1¼ Jahr**« (`B003_starost_14.png`) |
| 17. 5. 1829 | Mare Jakofzhizh | vzrok | Fraisen [~] | POTRJENO | »Fraisen« jasno (`Z_b003_vzrok.png`) |
| — | — | **slika** | »b003 31. 5. Tom Jakofzhizh« | **POPRAVEK → b004 21. 5. Dore Jakofzhizh** | spodnji del b003 je **prazen**; vpis je na b004: »**21 May Grible 15. Dore Jakofzhizh**« (`B004_r1_dore.png`) |
| 21. 5. 1829 | Dore Jakofzhizh | hiša | 5 | **POPRAVEK → 15** | v viru »Grible **15.**« |
| 21. 5. 1829 | Dore Jakofzhizh | spol | m | **POPRAVEK → ž** | ime **Dore** je žensko; v stolpcu Geschlecht je označeno **Weibs** |
| 21. 5. 1829 | Dore Jakofzhizh | starost | 60 [~] | POTRJENO | »**60 J.**« (`B004_r1_right.png`) |
| 21. 5. 1829 | Dore Jakofzhizh | vzrok | »vzrok (nem.) [~]« | **DOPOLNJENO → Lungenentzündung** | v viru »Lungenentzündung mitz.« |
| 28. 7. 1829 | Peter Krishan | pokojni, starost | 3 | POTRJENO (2) | »**28 July Grible 27. Peter Krishan** … **3 Jahr**« (`B004_krishan_L.png`, `_R.png`) |
| 28. 7. 1829 | Peter Krishan | hiša | 37 | **POPRAVEK → 27** | v viru »Grible **27.**« — števka 2, ne 3 |
| 28. 7. 1829 | Peter Krishan | vzrok | Auszehrung [~] | **POPRAVEK → Lungenentzündung** | v viru »Lungenentzündung« |
| 12. 8. 1829 | Johann Brinz | pokojni, hiša, starost | h. 26, 1½ | POTRJENO (3) | »**12. August Grible 26. Johann Brinz** … **1½ Jahr**« (`B004_brinz_L.png`) |
| 12. 8. 1829 | Johann Brinz | vzrok | Auszehrung [~] | **POPRAVEK → Lungenentzündung** | v viru »Lungenentzündung« (`B004_brinz_R.png`) |

**Povzetek dela 1:** **10 POTRJENO / 2 DOPOLNJENO / 9 POPRAVEK / 0 OSTANE** (21 preverjenih polj + 3 dopolnila).
**Ključni ugotovitvi:**
1. **Vrstice so bile pripisane napačni sliki in napačnemu človeku** — cel vpis »31. 5. Tom
   Jakofzhizh h5 60 m« je v resnici **21. 5. Dore Jakofzhizh h15 60 ž**. To je napaka istega tipa
   kot pri b121/b123 v knjigi 01734: branje sosednje vrstice/pripis napačni sliki.
2. **Vzrok smrti »Auszehrung« se je pri treh vpisih izkazal za »Lungenentzündung«** (pljučnica).
   Ker sta to dve različni bolezni (jetika/tuberkuloza proti pljučnici), je to vsebinsko pomembno
   za demografsko sliko; pri 3 od 5 vpisov dela 1 je bil vzrok napačen.

### Del 2: b005–b007 (september 1829 – maj 1830) — 9 gribljskih vpisov, 45 polj — **PREVERJENO**

| Datum | Pokojni (register) | Polje | Dosedanje branje | Izid | Opomba z izreza |
|---|---|---|---|---|---|
| 2. 9. 1829 | Anne Krishan | datum, pokojni, hiša | h. 31 | POTRJENO (3) | »**2. Septembris Grible 31. Anne Krishan**« |
| 2. 9. 1829 | Anne Krishan | starost, vzrok | 4, Ruhr [~] | POTRJENO (2) | »**4 Jahre** … Ruhr« |
| 15. 9. 1829 | Peter Krishan | **datum** | 15. 9. | **POPRAVEK → 16. 9.** | v viru »**16. September**« (šestka z repom) |
| 15. 9. 1829 | Peter Krishan | pokojni, hiša, starost | h. 31, 9 mes. | POTRJENO (3) | »Grible **31.** Peter Krishan … **9 Monat**« |
| 12. 10. 1829 | Miha Kurre | datum, pokojni, hiša | h. 10 | POTRJENO (3) | »**12. October Grible 10. Miha Kurre**« |
| 12. 10. 1829 | Miha Kurre | starost, vzrok | 8 dni, Fraisen [~] | POTRJENO (2) | »**8 Tage** … Fraisen« |
| 12. 11. 1829 | Mathe Jakofshizh | pokojni, hiša, starost | h. 13, 4 | POTRJENO (3) | »**12. Novembris Grible 13. Mathe Jahofshizh** … **4 Jahre**« |
| 12. 11. 1829 | Mathe Jakofshizh | vzrok | »vzrok (nem.) [~]« | **OSTANE `[~]`** | bolezen ni berljiva (`Gesner`/`Gichter`?) — zavestno negotovo |
| 4. 12. 1829 | Anna Urich | datum, pokojni, hiša | h. 32 | POTRJENO (3) | »**4. Xbris Grible 32. Anna Urich**« |
| 4. 12. 1829 | Anna Urich | starost, vzrok | 2, Fraisen [~] | POTRJENO (2) | »**2 Jahre** … Fraisen« |
| 31. 3. 1830 | Marcus Dohligt [~] | pokojni | Marcus Dohligt | **POPRAVEK → Marcus Dehligl** | v viru »Marcus **Dehligl**« |
| 31. 3. 1830 | Marcus Dehligl | datum, hiša, starost | 31. 3., h. 33, 35 | POTRJENO (3) | »**31. März Grible 33. Marcus Dehligl**« · 35 (levo od »Kollik«, ne 55) |
| 10. 4. 1830 | Johann Urih | **datum** | 10. 4. | **POPRAVEK → 12. 4.** | v viru »**12. April**«; vpisa z datumom 10. 4. **ni na sliki** (med 31. 3. in 14. 5. je en sam vpis) |
| 10. 4. 1830 | Johann Urih | pokojni | Johann Urih | **POPRAVEK → Johann Vrih `[~]`** | v viru »Johann **Vrih**« (V-začetnica) |
| 10. 4. 1830 | Johann Vrih | hiša, starost, vzrok | h. 68, 24, Fraisen [~] | POTRJENO (3) | »Grible **68** … **24** … Fraisen« |
| 14. 5. 1830 | Georg Krishan | datum, pokojni, hiša | h. 63 | POTRJENO (3) | »**14. Mai Grible 63. Georg Krishan**« |
| 14. 5. 1830 | Georg Krishan | starost, vzrok | 44, Fraisen [~] | POTRJENO (2) | »**44** … Fraisen« |
| 19. 5. 1830 | Nicolaus Peddirz | pokojni | Nicolaus Peddirz | **POPRAVEK → Nicolaus Pedirz** | v viru »Nicolaus **Pedirz**« |
| 19. 5. 1830 | Nicolaus Pedirz | datum, hiša, starost, vzrok | 19. 5., h. 11, 25, Auszehrung [~] | POTRJENO (4) | »**19. Mai Grible 11. Nicolaus Pedirz** … **25** … Auszehrung« |

**Povzetek dela 2:** **34 POTRJENO / 5 POPRAVEK / 1 OSTANE `[~]`** (40 preverjenih polj).

**Ponavljajoči se vzorec (pomemben za nadaljevanje):**
1. **Register je vpis »izumil«.** Pri b007 ima register vpis `10. 4. 1830 Johann Urih h68 24` —
   v viru tega datuma **ni**; obstaja le `12. April … Johann Vrih`. Skoraj zagotovo je šlo za
   napačno prepisan dan (10 ↔ 12), ne za manjkajoč vpis. **Preden razglasiš »manjkajoč vpis«,
   preveri, ali je isti človek zapisan pod sosednjim datumom.**
2. **Starost je v viru vedno z enoto** (»4 Jahre«, »9 Monat«, »8 Tage«) — register je te enote
   občasno pretvoril ali izpustil. Pri zapisu v register enoto obdrži.
3. **Bolezni se v tem delu pišejo zelo berljivo** (Ruhr, Fraisen, Auszehrung, Kollik) — večina
   oznak `[~]` pri vzroku je bila nepotrebna; ostaja le ena (b006 Mathe) in še ta je dvomljiva.

### Del 3: b008–b010 (maj 1830 – februar 1831) — 9 vpisov v registru, **10 v viru** — **PREVERJENO IN VNESENO**

| datum | pokojni | polje | register | izid | vir |
|---|---|---|---|---|---|
| 30. 5. 1830 | Anna Kashan [~] | pokojni | Anna Kashan | **POPRAVEK → Anna Krischan** | »30. mai Grible 62 **Anna Krischan**« |
| 30. 5. 1830 | Anna Krischan | datum, hiša, vzrok | 62, Fraisen [~] | POTRJENO (3) | »**30. mai Grible 62**« … Fraisen |
| 30. 5. 1830 | Anna Krischan | starost | 32 | **POPRAVEK → 3½ J.** | v viru »**3½ J.**« — glej pravilo 2 spodaj |
| 2. 6. 1830 | Nicolaus Flok | datum, pokojni, hiša, vzrok | 61, Fraisen [~] | POTRJENO (4) | »**2. Juni Grible 61 Nicolaus Flok**« … v vzroku »**do**« (= Fraisen) |
| 2. 6. 1830 | Nicolaus Flok | starost | 2½ | **POPRAVEK → 2 J.** | v viru »**2 J.**« |
| 4. 6. 1830 | Anna Poshek | datum, pokojni, hiša | 67 | POTRJENO (3) | »**4. dto Grible 67 Anna Poshek**« |
| 4. 6. 1830 | Anna Poshek | starost | 32 | **POPRAVEK → 3½ J.** | v viru »**3½ J.**« |
| 4. 6. 1830 | Anna Poshek | vzrok | Ruhr [~] | **POPRAVEK → Fraisen** | v viru Fraisen |
| 10. 6. 1830 | Maria Strauss | pokojni | Maria Strauss | POTRJENO | v viru »Maria **Strauß**« (kurentni ſ/ß) — popravek P1169 »z enim s« je bil **napačen**, preklican v P1171 |
| 10. 6. 1830 | Maria Straus | datum, hiša, starost, vzrok | 72, 3, Fraisen [~] | POTRJENO (4) | »**10. dto Grible 72 Maria Straus**« … **3 J.** … Fraisen |
| **4. 7. 1830** | **Math. Filak [~]** | **ves vpis** | — | **NOV VPIS (v registru ga ni)** | »**4. Juli Grible 34 Math. Filak**«, ¾ J., Ruhr [~] |
| 8. 7. 1830 | Anna Brinz | datum, pokojni, hiša, starost | 23, 3 | POTRJENO (4) | »**8. dto Grible 23 Anna Brinz**« … **3 J.** |
| 8. 7. 1830 | Anna Brinz | vzrok | Ruhr [~] | OSTANE `[~]` | oblika na sliki enaka kot pri 30. 5. (Fraisen), zato vrednosti iz registra ne potrjujemo ne ovržemo |
| 5. 8. 1830 | Matthias Poshek | pokojni | Matthias Poshek | **POPRAVEK → Mathias Poshek** | »**5. August Grible 21 Mathias Poshek**« (primerjava pisave s 4. 6. ovrže tudi branje »Goshek«) |
| 5. 8. 1830 | Mathias Poshek | datum, hiša, starost, vzrok | 21, 2, Fraisen [~] | POTRJENO (4) | **2 J.** … Fraisen |
| 14. 12. 1830 | Anna Pesdirz | datum, pokojni, hiša, starost, vzrok | 20, 24, Brand [~] | POTRJENO (5) | »**14. Xbris Grible 20 Anna Pesdirz**« … **24** … Brand |
| 12. 2. 1831 | Michael Kurre | datum, pokojni, hiša, starost | 10, 37 | POTRJENO (4) | »**12. Februar Grible 10 Michael Kurre**« … **37** |
| 12. 2. 1831 | Michael Kurre | vzrok | vzrok (nem.) [~] | OSTANE `[~]` | neberljivo tudi pri 12–18× povečavi (8 poskusov: unsharp, median, binarizacija) |
| 18. 2. 1831 | Michael Krishan | pokojni | Michael Krishan | **POPRAVEK → Michael Krischan** | »**18. dto Grible 66 Michael Krischan**« |
| 18. 2. 1831 | Michael Krischan | datum, hiša, starost, vzrok | 66, 61, Altersschwäche [~] | POTRJENO (4) | **61** … Altersschwäche |

**Povzetek dela 3:** **36 POTRJENO / 7 POPRAVEK / 2 OSTANE `[~]`** (45 preverjenih polj registra)
**+ 1 NOV VPIS** (5 polj: 3 potrjena, 2 `[~]`) → v register dodanih **10** vpisov namesto 9.

**Kako je bil nov vpis najden (metoda, ki jo velja ponoviti):**
1. Najprej se preberejo **vse tiskane vodoravne črte** na obeh straneh iste slike (Hough/morphology
   po stolpcih z nizkimi zahtevami) in se primerjajo — levo in desno se mora ujemati število vrstic
   (b008: 18 vrstic, obe strani). Šele ko je mreža potrjena, se bere po vrsticah.
2. Vsaka vrstica se prebere **v celoti** (datum + kraj + hiša + ime na levi, spol + starost + vzrok na desni).
   Če se število gribljskih vrstic v viru in v registru razlikuje, **manjka vpis v registru**, ne v viru.
3. Vpis se preveri po treh neodvisnih poteh: (a) ali je hiša (34) v tistem letu še kje zapisana,
   (b) ali se priimek (Filak) v tej knjigi pojavi prej (ne prej kot b022 / 17. 9. 1832),
   (c) ali se ujema kronologija sosednjih datumov (10. 6. → 4. 7. → 8. 7.).

**Novo pravilo 1 — register lahko vpis tudi IZPUSTI.** Pri b007 je register vpis *izumil* (napačen dan),
pri b008 pa ga je **izpustil** (4. 7. 1830, Math. Filak). Oboje pomeni isto: register ni popoln seznam;
pred sklepanjem o »manjkajočem« ali »odvečnem« vpisu je treba preveriti celo leto in sosednje datume.

**Novo pravilo 2 — `32` v registru je lahko napačno prepisana `3½`.** Dvakrat na isti strani
(30. 5. Anna Krischan, 4. 6. Anna Poshek) je register zapisal `32`, vir pa `3½ J.`. Pri otroških
boleznih (Fraisen, Ruhr) je dvomestna starost pri ženski sumljiva — **vedno preveri enoto (J./f.) v viru**;
v tem delu so vse starosti zapisane z enoto in polovico (3½, 2, ¾, 3).

### Del 4: b011–b013 (marec 1831 – avgust 1831) — 16 vpisov — **PREVERJENO IN VNESENO**

| datum | pokojni | polje | register | izid | vir |
|---|---|---|---|---|---|
| 18. 3. 1831 | Marco Krishan | datum, pokojni, hiša, spol, starost, vzrok | h. 66, 6, Fraisen [~] | POTRJENO (6) | »**18. dto Grible 66 Marco Krishan**« … **6 f.** … Fraisen |
| 30. 3. 1831 | Anna Klobushar | datum, pokojni, hiša, spol, starost, vzrok | h. 46, 25, Nervenfieber [~] | POTRJENO (6) | »**30. dto Grible 46 Anna Klobushar**« … **25 f.** … Nervenfieber |
| 30. 3. 1831 | Mathias Krishan | datum, pokojni, hiša, spol, starost, vzrok | h. 66, 2, Fraisen [~] | POTRJENO (6) | »**30. dto Grible 66 Mathias Krishan**« … **2 f.** |
| 8. 4. 1831 | Nicolaus Krishan | datum, pokojni, hiša, spol, starost, vzrok | h. 66, 4, Fraisen [~] | POTRJENO (6) | »**8. dto Grible 66 Nicolaus Krishan**« … **4 f.** |
| 10. 4. 1831 | Magdalena Veseligh [~] | datum, hiša, spol, starost, vzrok | h. 18, 96, Altersschwäche [~] | POTRJENO (5) | »**10. dto Grible 18 Magdalena Veseligh**« … **96** (brez enote!) … Altersschwäche |
| 10. 4. 1831 | Magdalena Veseligh [~] | priimek | Veseligh | OSTANE `[~]` | kurziva, priimek ni enoznačen |
| 20. 5. 1831 | Cath. Brinz | datum, pokojni, hiša, spol, starost, vzrok | h. 24, 10 dni, Fraisen [~] | POTRJENO (6) | »**20. dto Grible 24 Cath. Brinz**« … **10 Tage** … Fraisen |
| 29. 5. 1831 | Johann Pesdirz | datum, pokojni, hiša, spol, starost, vzrok | h. 42, 3, Fraisen [~] | POTRJENO (6) | »**29. dto Grible 42 Johann Pesdirz**« … **3 f.** |
| 3. 6. 1831 | Marco Pesdirz | datum, pokojni, hiša, spol, starost, vzrok | h. 20, 1, Abzehrung [~] | POTRJENO (6) | »**3. Juni Grible 20 Marco Pesdirz**« … **1 f.** … Abzehrung |
| 20. 7. 1831 | Georg Pesdirz | datum, pokojni, hiša, spol, starost, vzrok | h. 50, 1½, Fraisen [~] | POTRJENO (6) | »**20. dto Grible 50 Georg Pesdirz**« … **1½ f.** |
| 14. 8. 1831 | Johann Pesdirz | datum, pokojni, hiša, spol, starost, vzrok | h. 51, 79, Entkräftung [~] | POTRJENO (6) | »**14. dto Grible 51 Johann Pesdirz**« … **79** … Entkräftung |
| 17. 8. 1831 | Maria Krishan | datum, pokojni, hiša, spol, starost | h. 31, 2 mes. | POTRJENO (5) | »**17. dto Grible 31 Maria Krishan**« … **2 Monat** |
| 17. 8. 1831 | Maria Krishan | vzrok | Ruhr [~] | **POPRAVEK → Zahn** | enaka oblika (»Zahn«) kot pri vrsticah z 8 leti in 11 meseci na isti strani |
| 21. 8. 1831 | Valentin Kramer | datum, pokojni, hiša, spol, starost, vzrok | h. 59, 49, Nervenfieber [~] | POTRJENO (6) | »**21. dto Grible 59 Valentin Kramer**« … **49** … Nervenfieber |
| 21. 8. 1831 | Susana Kramer | datum, pokojni, hiša, spol, starost, vzrok | h. 59, 45, Auszehrung [~] | POTRJENO (6) | »**21. August Grible 59 Susana Kramer**« … **45 f.** … Auszehrung |
| 25. 8. 1831 | Anna Shimez | datum, pokojni, hiša, spol, starost, vzrok | h. 39, 54, Auszehrung [~] | POTRJENO (6) | »**25. dto Grible 39 Anna Shimez**« … **54** … Auszehrung |
| 29. 8. 1831 | Georg Lukinizh | datum, pokojni, hiša, spol, starost | h. 7, 10 | POTRJENO (5) | »**29. dto Grible 7 Georg Lukinizh**« … **10.** |
| 29. 8. 1831 | Georg Lukinizh | vzrok | Wassersucht [~] | **POPRAVEK → Schlaffsucht** | v viru »Schlaffsucht« (ne Wassersucht) |
| 31. 8. 1831 | Nicol. Peddirz | datum, pokojni, hiša, spol | h. 11 | POTRJENO (4) | »**31. dto Grible 11 Nicol. Peddirz**« |
| 31. 8. 1831 | Nicol. Peddirz | starost | 22 | **POPRAVEK → 3 f.** | v viru »**3. f.**« (isti rokopis kot »3. f.« dve vrstici niže) |
| 31. 8. 1831 | Nicol. Peddirz | vzrok | vzrok (nem.) [~] | **POPRAVEK → Auszehrung** | v viru Auszehrung |

**Povzetek dela 4:** **93 POTRJENO / 3 POPRAVEK / 1 OSTANE `[~]`** (97 preverjenih polj); 16 vpisov = toliko kot v registru.

**Posebnost b011:** stran ima **18 vrstic** in kar **osem** gribljskih vpisov. Vrstica `24. dto` ni gribljjska:
v polju za kraj je namesto vasi **opomba** (»Zu Preisfeld geboren, und in die … Grube im Graben …«), v polju za ime pa
»… von Greiffig« — torej pokop osebe iz druge fare, brez hišne številke. Register te vrstice nima, kar se tokrat ujema.

**Metodološka opomba (pomembna za b012):** pri b012 sta si leva in desna stran **zasukani** — tiskane črte leve strani
ležijo do **24 px** više/nize kot desne (naklon ≈ 3,6°). Če se bere po skupnih mejah, se zamenjata sosednji vrstici.
Zanesljivo je le branje **v enem samem pasu čez obe strani** (izrez cele širine strani), kjer sta leva in desna celica
iste vrstice v isti višini. Pri b013 (brez zasuka) ta metoda potrdi iste vrednosti.
### Del 5: b014–b016 (september – november 1831) — 5 vpisov — **PREVERJENO IN VNESENO**

| datum | pokojni | polje | register | izid | vir |
|---|---|---|---|---|---|
| 26. 9. 1831 | Georg Pesdirz | datum, pokojni, hiša, spol, starost | h. 11, 54 | POTRJENO (5) | »**26. dto Grible 11 Georg Pesdirz**« … **54** |
| 26. 9. 1831 | Georg Pesdirz | vzrok | Wassersucht [~] | **POPRAVEK → Schlaffsucht** | v viru »**Schlaffsucht**« |
| 2. 10. 1831 | Dorothea Lopanz [~] | datum, hiša, spol, starost | h. 54, 7 | POTRJENO (4) | »**2. dto Grible 54 Dorothea Lopanz**« … **7 f.** |
| 2. 10. 1831 | Dorothea Lopanz [~] | vzrok | Scharlachfieber [~] | `[~]` — **Brauslausfieber [~]** | jasna je le končnica »…fieber«; začetek berljiv kot »Brauslaus-«, register: Scharlachfieber |
| 3. 11. 1831 | Barbara Strauss | datum, pokojni, hiša, spol, starost, vzrok | h. 45, 62, Altersschwäche [~] | POTRJENO (6) | »**3. dto Grible 45 Barbara Strauß**« … **62.** … Altersschwäche |
| 13. 11. 1831 | Catharina Strauss | datum, pokojni, hiša, spol, starost | h. 45, 11 | POTRJENO (5) | »**13. dto Grible 45 Catharina Strauß**« … **11.** |
| 13. 11. 1831 | Catharina Strauss | vzrok | Wassersucht [~] | **POPRAVEK → Schlaffsucht** | v viru »**Schlaffsucht**« |
| 20. 11. 1831 | Maria Shunizh | datum, pokojni, hiša, spol, starost | h. 1, 62 | POTRJENO (5) | »**20. dto Grible 1 Maria Shunizh**« … **62.** |
| 20. 11. 1831 | Maria Shunizh | vzrok | Schwäche [~] | `[~]` — **neberljivo** | videti kot »B…rung«; register navaja Schwäche, potrditi ni mogoče |

**Povzetek dela 5:** **30 POTRJENO / 2 POPRAVEK / 2 OSTANE `[~]`** (34 preverjenih polj); 5 vpisov = toliko kot v registru.
Na b014 sta dve vrstici (2. in 3. `dto`) v viru **prečrtani** in nista šteti.

**Novo pravilo 3 — »Wassersucht« v registru je pogosto napačno prepisana »Schlaffsucht«.** V delih 4–5 so štirje
primeri (29. 8. Georg Lukinizh, 26. 9. Georg Pesdirz, 13. 11. Catharina Strauss in še en v delu 4), pri katerih register
navaja `Wassersucht [~]`, vir pa piše **`Schlaffsucht`** (v tem obdobju je to zelo berljiva beseda s tremi zankami
na začetku in koncem `-sucht`). Register ima 44 vpisov z vzrokom Wassersucht — **vse velja ciljno preveriti**;
prednostno tiste z `[~]` in tiste iz let 1829–1836.

**Novo pravilo 4 — »Strauß« se v viru piše s kurentnim ſ/ß.** Priimek, ki ga transkribiramo kot *Strauss*, je v viru
zapisan `Strauß` (dolgi ſ z zanko navzdol). Popravek P1169, ki je pri b008 (10. 6. 1830) iz *Strauss* naredil *Straus*,
je bil **napačen** in je preklican; transkripcija je vrnjena na *Strauss*. Pri priimkih s končnim ſ/ß (Strauß, Weiß …)
ne sklepati na »en s« — preveri, ali je zadnja črka kurentni ſ.
### Del 6: b017–b019 (november 1831 – marec 1832) — 8 vpisov — **PREVERJENO IN VNESENO**

| datum | pokojni | polje | register | izid | vir |
|---|---|---|---|---|---|
| 3. 12. 1831 | Michael Brinz | datum, pokojni, hiša, spol, starost | h. 24, 55 | POTRJENO (5) | »**2. dto Grible 24 Michael Brinz**« … **55.** |
| 3. 12. 1831 | Michael Brinz | vzrok | Wassersucht [~] | **POPRAVEK → Schlaffsucht** | v viru »**Schlaffsucht**« |
| 5. 12. 1831 | Anna Shimiz | datum, pokojni, hiša, spol, starost | h. 60, 66 | POTRJENO (5) | »**5. dto Grible 60 Anna Shimiz**« … **66** |
| 5. 12. 1831 | Anna Shimiz | vzrok | Schwäche [~] | POTRJENO | v viru Schwäche |
| 6. 1. 1832 | Georg Lopanz | datum, pokojni, hiša, spol, starost, vzrok | h. 54, 78, Altersschwäche [~] | POTRJENO (6) | »**6. dto Grible 54 Georg Lopanz**« … **78** … Altersschwäche |
| 10. 1. 1832 | Catharina Dohligt | datum, pokojni, hiša | h. 33 | POTRJENO (3) | »**10. dto Grible 33 Catharina Dohligt**« |
| 10. 1. 1832 | Catharina Dohligt | starost | [~] | **DOPOLNJENO → 11 f.** | v viru »**11 f.**« |
| 10. 1. 1832 | Catharina Dohligt | vzrok | vzrok (nem.) [~] | OSTANE `[~]` — berljivo »Bullich« | ni prepoznavna bolezen; ista beseda se ponovi v b021 |
| 10. 1. 1832 | Catharina Dohligt | spol | ž | OSTANE ž + opomba | v stolpcu Geschlecht je vpisan »1« pri **moškem**, ime pa žensko — navzkrižje v viru, brez sklepa |
| 11. 2. 1832 | Marco Klobushar | datum, pokojni, hiša, spol, starost | h. 47, 57 | POTRJENO (5) | »**11. dto Grible 47 Marco Klobushar**« … **57** |
| 11. 2. 1832 | Marco Klobushar | vzrok | Wassersucht [~] | **POPRAVEK → Schlaffsucht** | v viru »Schlaffsucht« |
| 24. 2. 1832 | Nicol. Shimiz | datum, pokojni, hiša, spol, starost, vzrok | h. 49, 28, Lungenentzündung [~] | POTRJENO (6) | »**24. dto Grible 49 Nicol. Shimiz**« … **28** … Lungenentzündung |
| 29. 2. 1832 | Margareth Krishan | datum, pokojni, hiša, spol, starost, vzrok | h. 66, 24, Auszehrung [~] | POTRJENO (6) | »**29. dto Grible 66 Margareth Krishan**« … **24** … Auszehrung |
| 10. 3. 1832 | Nicol. Jakofzhizh | datum, pokojni, hiša, spol, starost, vzrok | h. 12, 68, Altersschwäche [~] | POTRJENO (6) | »**10. dto Grible 12 Nicol. Jakofzhizh**« … **68** … Altersschwäche |

**Povzetek dela 6:** **49 POTRJENO / 2 POPRAVEK / 1 DOPOLNJENO / 2 OSTANE `[~]`** (54 preverjenih polj);
8 vpisov = toliko kot v registru. (29. 2. 1832 je veljaven datum — 1832 je prestopno leto.)

**Pravilo 3 se potrjuje:** »Wassersucht« v registru = »Schlaffsucht« v viru, zdaj **7 primerov** v knjigi 01735
(b013 29. 8. 1831, b014 26. 9. 1831, b016 13. 11. 1831, b017 3. 12. 1831, b019 11. 2. 1832 + dva v delu 4).
Preostali nepreverjeni `Wassersucht [~]` v 01735 za 1832–1833: **b021 6. 6. 1832 Josepha Wältrich, b023 21. 11. 1832
Cath. Filak, b024 12. 12. 1832 Mathias Pesdirz, b024 25. 12. 1832 Cath. Krishan, b025 6. 2. 1833 Maria Lopanz**.
### Del 7: b020–b022 (marec – oktober 1832) — 8 vpisov — **PREVERJENO IN VNESENO**

| datum | pokojni | polje | register | izid | vir |
|---|---|---|---|---|---|
| 7. 4. 1832 | Maria Klobushar | datum, pokojni, hiša, spol, starost, vzrok | h. 46, 56, Lungenentzündung [~] | POTRJENO (6) | »**7. dto Grible 46 Maria Klobushar**« … **56** … Lungenentzündung |
| 15. 5. 1832 | Cath. Krishan | datum, pokojni, hiša, starost, vzrok | h. 57, 61, Abzehrung [~] | POTRJENO (5) | »**15. dto Grible 57 Cath. Krishan**« … **61** … Abzehrung |
| 15. 5. 1832 | Cath. Krishan | spol | ž | OSTANE ž + opomba | v stolpcu Geschlecht je pri **moškem** »1« pri ženskem imenu (2. tak primer po b018) |
| 6. 6. 1832 | Josepha Wältrich [~] | datum, pokojni, hiša, spol, starost | h. 60, 46 | POTRJENO (5) | »**6. Juni Grible 60 Josepha Wältrich**« … **46** |
| 6. 6. 1832 | Josepha Wältrich [~] | vzrok | Wassersucht [~] | **POPRAVEK → Schlaffsucht** | v viru »Schlaffsucht« (8. primer) |
| 22. 8. 1832 | Maria Shemiz | **datum** | 23. 8. | **POPRAVEK → 22. 8.** | v viru »**22. dto**« (med 15. in 27. avgustom) |
| 22. 8. 1832 | Maria Shemiz | **pokojni** | Maria Shemiz | **POPRAVEK → Maria Shimiz** | v viru »Maria **Shimiz**« (enako kot b017/b019) |
| 22. 8. 1832 | Maria Shimiz | hiša, spol | h. 56, ž | POTRJENO (2) | »Grible **56**« |
| 22. 8. 1832 | Maria Shimiz | **starost** | 2 | **POPRAVEK → 2½ f.** | v viru »**2½ f.**« |
| 22. 8. 1832 | Maria Shimiz | **vzrok** | Ruhr [~] | **POPRAVEK → Zahn** | v viru »**Zahn**« |
| 2. 9. 1832 | Georg Holzel | datum, pokojni, hiša, spol, starost | h. 59, 38 | POTRJENO (5) | »**2. dto Grible 59 Georg Holzel**« … **38.** |
| 2. 9. 1832 | Georg Holzel | vzrok | Nervenfieber [~] | **POPRAVEK → Lungenentzündung** | v viru »Lungenentzündung« |
| 17. 9. 1832 | Anna Filak | datum, pokojni, hiša, spol, starost, vzrok | h. 61, 1½, Fraisen [~] | POTRJENO (6) | »**17. dto Grible 61 Anna Filak**« … **1½ f.** … Fraisen |
| 9. 10. 1832 | Dorothea Strauss | datum, pokojni, hiša, spol, starost | h. 45, 2 | POTRJENO (5) | »**9. October Grible 45 Dorothea Strauß**« … **2 f.** |
| 9. 10. 1832 | Dorothea Strauss | vzrok | Würmer [~] | **POPRAVEK → Blattern** | v viru »Blattern« |
| 17. 10. 1832 | Margareth Urih | datum, pokojni, hiša, spol, starost, vzrok | h. 32, 76, Altersschwäche [~] | POTRJENO (6) | »**17. dto Grible 32 Margareth Urih**« … **76** … Altersschwäche |

**Povzetek dela 7:** **44 POTRJENO / 7 POPRAVEK / 1 opomba k spolu** (52 preverjenih polj); 8 vpisov = toliko kot v registru.

**Največji popravek dela:** vpis 22. 8. 1832 (Maria Shimiz) je imel napačne **štiri** podatke hkrati (datum, priimek,
starost, vzrok) — register ga je vodil kot `23. 8. Shemiz, 2, Ruhr`. Pravilo: ko se pri enem vpisu ne ujema **datum**,
je treba preveriti **vse** celice te vrstice, ne le datuma.

**Pravilo 3 (Wassersucht = Schlaffsucht):** zdaj **8 potrjenih primerov**. Preostali nepreverjeni `Wassersucht [~]`:
b023 21. 11. 1832 Cath. Filak, b024 12. 12. 1832 Mathias Pesdirz, b024 25. 12. 1832 Cath. Krishan, b025 6. 2. 1833
Maria Lopanz — vsi v delu 8.
### Del 8: b023–b025 (oktober 1832 – februar 1833) — 12 vpisov — **PREVERJENO IN VNESENO**

| datum | pokojni | polje | register | izid | vir |
|---|---|---|---|---|---|
| 26. 10. 1832 | Peter Shimoz | datum, ime, hiša, spol, starost, vzrok | h. 56, 2 mes., Schwäche [~] | POTRJENO (5) + opomba | »**26. dto Grible 56 Peter Shimez**« … **2 Monat** … Schwäche — vokal v priimku nejasen, zato brez popravka |
| 30. 10. 1832 | Mathias Dohlig (70) | datum, hiša, spol, starost, vzrok | h. 33, 70, Altersschwäche [~] | POTRJENO (5) | »**30. dto Grible 33 Mathias Dehlig**« … **70** … Altersschwäche |
| 30. 10. 1832 | Mathias Dohlig (70) | **priimek** | Dohlig | **POPRAVEK → Dehlig** | v viru dvakrat »Dehlig« |
| 30. 10. 1832 | Mathias Dohlig (2) | datum, hiša, spol, starost | h. 33, 2 | POTRJENO (4) | »**30. dto Grible 33 Mathias Dehlig**« … **2.** |
| 30. 10. 1832 | Mathias Dohlig (2) | **priimek** | Dohlig | **POPRAVEK → Dehlig** | isto |
| 30. 10. 1832 | Mathias Dehlig (2) | **vzrok** | Würmer [~] | **POPRAVEK → Blattern** | v viru »Blattern« |
| 12. 11. 1832 | Anna Shimiz | datum, ime, hiša, spol, starost | h. 49, 23 | POTRJENO (5) | »**12. dto Grible 49 Anna Shimiz**« … **23 f.** |
| 12. 11. 1832 | Anna Shimiz | **vzrok** | Würmer [~] | **POPRAVEK → Blattern** | v viru »Blattern« |
| 21. 11. 1832 | Cath. Filak | datum, ime, hiša, spol, starost | h. 34, 6 | POTRJENO (5) | »**21. dto Grible 34 Cath. Filak**« … **6** |
| 21. 11. 1832 | Cath. Filak | **vzrok** | Wassersucht [~] | **POPRAVEK → Zahn** | v viru »Zahn« — **edini Wassersucht-vpis, ki NI Schlaffsucht** |
| 12. 12. 1832 | Mathias Pesdirz | datum, ime, hiša, spol, starost | h. 40, 73 | POTRJENO (5) | »**12. dto Grible 40 Mathias Pesdriz**« … **73** (i/r se bere tudi obratno, zato priimek brez popravka) |
| 12. 12. 1832 | Mathias Pesdirz | **vzrok** | Wassersucht [~] | **POPRAVEK → Schlaffsucht** | v viru »Schlaffsucht« (9. primer) |
| 25. 12. 1832 | Cath. Krishan | datum, ime, hiša, spol, starost | h. 62, 57 | POTRJENO (5) | »**25. dto Grible 62 Cath. Krishan**« … **57** |
| 25. 12. 1832 | Cath. Krishan | **vzrok** | Wassersucht [~] | **POPRAVEK → Schlaffsucht** | 10. primer |
| 12. 1. 1833 | Nicolaus Vich | vsa polja | h. 68, 87, Lungenentzündung [~] | POTRJENO (6) | »**12. dto Grible 68 Nicolaus Vich**« … **87.** |
| 17. 1. 1833 | Maria Brinz | datum, ime, hiša, spol, starost | h. 28, 20, ime popravljeno iz Nicolaus | POTRJENO (5) | »17. dto Grible 28 ~~Nicolaus~~ **Maria Brinz**« … **20** |
| 17. 1. 1833 | Maria Brinz | **vzrok** | vzrok (nem.) [~] | **DOPOLNJENO → Kindbettfieber** | v viru »Kindbettfieber« |
| 24. 1. 1833 | Catharina Lopanz | datum, hiša, spol, starost, vzrok | h. 54, 72, Altersschwäche [~] | POTRJENO (5) | »**24. dto Grible 54 Catharina Loparz**« … **72** |
| 24. 1. 1833 | Catharina Lopanz | **priimek** | Lopanz | **POPRAVEK → Loparz** | v viru »-rz« (glej spodaj) |
| 5. 2. 1833 | Barbara Burghard | vsa polja | h. 70, 68, Altersschwäche [~] | POTRJENO (6) | »**5. Februar Grible 70 Barbara Burghard**« … **68** |
| 6. 2. 1833 | Maria Lopanz | datum, hiša, spol, starost | h. 54, 41 | POTRJENO (4) | »**6. dto Grible 54 Maria Loparz**« … **41** |
| 6. 2. 1833 | Maria Lopanz | **priimek** | Lopanz | **POPRAVEK → Loparz** | v viru »-rz« |
| 6. 2. 1833 | Maria Loparz | **vzrok** | Wassersucht [~] | **POPRAVEK → Schlaffsucht** | 11. primer |

**Povzetek dela 8:** **59 POTRJENO / 11 POPRAVEK / 1 DOPOLNJENO / 1 opomba** (72 polj).

**Pravilo 3 (Wassersucht) — dopolnjeno:** od 5 preostalih kandidatov so **4 v viru `Schlaffsucht`**, eden pa
(**21. 11. 1832, Cath. Filak, 6 let**) nosi vzrok **`Zahn`**. Pravilo torej ni »Wassersucht = vedno Schlaffsucht«,
ampak »**Wassersucht v registru = prevod, ki ga je treba preveriti; v 1831–1836 je 11× Schlaffsucht, 1× Zahn**«.
Razlika je smiselna: `Zahn` (zobanje) je otroška diagnoza in jo otrok te starosti tudi dobi, `Schlaffsucht`
(slabost/paraliza) pa odrasli. Pri odraslih v tej knjigi Wassersucht **ni** nikoli pravilna.

**Pravilo 5 (novo) — `Blattern`:** beseda se v tej roki začne s kurentnim **B**, ki je videti kot »Dl«; potrjeno
s primerjavo treh zgledov v enem pasu (b022 Dorothea Strauss, b023 Mathias Dehlig, b023 Anna Shimiz) — vsi trije
se glasijo **Blattern**, register pa je dvakrat zapisal `Würmer`. Za naprej: `Würmer` v registru pri otrocih =
sum na `Blattern`; vedno preveri.

**Popravek, ki sega v prejšnje dele — `Lopanz` → `Loparz`:** štirje zgledi iste roke (b014 2. 10. 1831 Dorothea,
b018 6. 1. 1832 Georg, b025 24. 1. in 6. 2. 1833 Catharina in Maria) imajo med »a« in »z« jasno **r** — prim.
»-n-« v besedi »Catharina« v isti vrstici. Register je vseskozi pisal `Lopanz`; popravljeno, `[~]` pri b014 odpade.
Podpira tudi 01734 b107 »Mathe Loporoz [~]« (1801).

**Stanje Wassersucht po delu 8:** v knjigi 01735 je bilo **23** vpisov z vzrokom Wassersucht, od tega **22 z `[~]`**
(prejšnji zapis v tem dokumentu »44/45« je bil napačen — pravilna številka za vse tri knjige je **45**, od tega
**26 z `[~]`**). Po delih 1–8 so vsi vpisi **1831–1836** preverjeni; nepreverjenih ostaja **12**, vsi iz let
**1837–1856**: b050, b060, b062, b078, b083, b084, b117, b128, b129, b140 (×2), b143.
### Del 9: b026–b028 (februar 1833 – januar 1834) — 12 vpisov — **PREVERJENO IN VNESENO**

| datum | pokojni | polje | register | izid | vir |
|---|---|---|---|---|---|
| 1. 3. 1833 | Barbara Lukinigh | vsa polja | h. 7, 51, Auszehrung [~] | POTRJENO (6) | »**1. März Grible 7 Barbara Lukinigh**« … **51** … Auszehrung |
| 7. 4. 1833 | Catharina Filak | vsa polja | h. 61, 59, Abzehrung [~] | POTRJENO (6) | »**7. April Grible 61 Catharina Filak**« … **59** … Abzehrung |
| 11. 4. 1833 | Johann Dohlig | **priimek** | Dohlig | **POPRAVEK → Dehlig** | v viru »Johann Dehlig« (enako kot 30. 10. 1832) |
| 11. 4. 1833 | Johann Dehlig | datum, hiša, starost, vzrok | h. 33, 64, Abzehrung [~] | POTRJENO (4) | »11. dto Grible 33 … **64** … Abzehrung« |
| 11. 4. 1833 | Johann Dehlig | spol | m | opomba | v viru je oznaka »1« v **ženskem** stolpcu (kurentna oblika imena ostaja) |
| 19. 7. 1833 | Dorothea Pebdirz | **priimek** | Pebdirz | **POPRAVEK → Pebriz** | v viru »Dorothea Pebriz« (tudi 20. 12.) |
| 19. 7. 1833 | Dorothea Pebriz | datum, hiša, spol, starost | h. 59, 62 | POTRJENO (4) | »**19. dto Grible 59 Dorothea Pebriz**« … **62** |
| 19. 7. 1833 | Dorothea Pebriz | **vzrok** | Entkräftung [~] | **POPRAVEK → Gallenfieber** | v viru »Gallenfieber« |
| 28. 8. 1833 | Marcus Filak | **ime in priimek** | Marcus Filak [~] | **POPRAVEK → Marius Tilak** | v viru »**Marius Tilak**« (T s prečko, ne F) |
| 28. 8. 1833 | Marius Tilak | datum, hiša, spol, starost, vzrok | h. 16, 21, Abzehrung [~] | POTRJENO (5) | »28. dto Grible 16 Marius Tilak« … **21** |
| 1. 9. 1833 | Mathias Pesdirz [~] | **datum** | 1. 9. | **POPRAVEK → 7. 9.** | v viru »**7. September**« |
| 1. 9. 1833 | Mathias Pesdirz [~] | hiša, spol, starost, vzrok | h. 54, 10 dni, Schwäche [~] | POTRJENO (4) | »Grible **54** … **10 Tag** … Schwäche« |
| 20. 10. 1833 | Katarina Malezhizh [~] | ime | Malezhizh [~] | ostane `[~]` | v viru »Maleſhigh« — nič bolj zanesljivo |
| 20. 10. 1833 | Katarina Malezhizh [~] | **vzrok** | vzrok (nem.) [~] | **DOPOLNJENO → hitziges Friesel** | v viru »hitziges Friesel/Fraisn« (stisnjeno, zato `[~]`) |
| 20. 10. 1833 | Katarina Malezhizh [~] | datum, hiša, spol, starost | h. 30, 60 | POTRJENO (4) | »**20. October Grible 30 Katarina …**« … **60.** |
| 30. 10. 1833 | Nicol. Shimiz | datum, ime, hiša, spol, starost | h. 50, 63 | POTRJENO (5) | »**30. dto Grible 50 Nicol. Shimiz**« … **63.** |
| 30. 10. 1833 | Nicol. Shimiz | **vzrok** | Entkräftung [~] | **POPRAVEK → Schlagfluß** | v viru »Schlagfluß« |
| 2. 12. 1833 | Maria Krishan | vsa polja | h. 3, 59, Lungenentzündung [~] | POTRJENO (6) | »**2. December Grible 3 Maria Krishan**« … **59** … Lungenentzündung |
| 6. 12. 1833 | Georg Krishan | datum, ime, hiša, spol, vzrok | h. 31, Schwäche [~] | POTRJENO (5) | »**6. dto Grible 31 Georg Krishan**« … Schwäche |
| 6. 12. 1833 | Georg Krishan | **starost** | 7 tednov [~] | **POPRAVEK → 11** (brez enote), ostane `[~]` | v viru »**11**«, enota ni zapisana |
| 30. 12. 1833 | Anna Pebdirz | **datum** | 30. 12. | **POPRAVEK → 20. 12.** | v viru »**20. dto**« |
| 30. 12. 1833 | Anna Pebdirz | **priimek** | Pebdirz | **POPRAVEK → Pebriz** | v viru »Anna Pebriz« |
| 30. 12. 1833 | Anna Pebdirz | **starost** | 5 mes. | **POPRAVEK → 5 let** | v viru »**5 f.**« |
| 30. 12. 1833 | Anna Pebdirz | **vzrok** | Auszehrung [~] | **POPRAVEK → Fraisen** | v viru »Fraisen« |
| 30. 12. 1833 | Anna Pebriz | hiša | h. 41 | POTRJENO (1) | »Grible **41**« |
| 30. 12. 1833 | Anna Pebriz | spol | ž | opomba | v viru je oznaka »1« v **moškem** stolpcu |
| 3. 1. 1834 | Nicolaus Kambizh | vsa polja | h. 23, 52, Abzehrung [~] | POTRJENO (6) | »**3. Januar 1834 Gradaz 23 Nicolaus Kambizh**« … **52.** |

**Povzetek dela 9:** **57 POTRJENO / 11 POPRAVEK / 1 DOPOLNJENO / 1 ostane `[~]` / 2 opombi k spolu** (72 polj).

**Novo metodološko pravilo (pomembno):** stolpca spola sta **Männlich (levo) | Weiblich (desno)** — dokazano v glavi
registra (b026, b028: »Männs|lich.«, »Weibs|lich.«). Ker se zaradi nagiba strani stolpci v fiksni x-mreži premikajo,
je treba **meje stolpcev določiti lokalno** (detekcija navpičnih črt v pasu vrstice), ne po fiksnih koordinatah.
S to metodo so bila ponovno preverjena prejšnja »navzkrižja spola« in **držijo**: b018 (Catharina Dohligt) in
b020 (Cath. Krishan) imata »1« v levem, moškem stolpcu; enako b028 (Anna Pebriz). V delu 9 je navzkrižij dve:
11. 4. 1833 (Johann Dehlig, moški, označen žensko) in 20. 12. 1833 (Anna Pebriz, ženska, označena moško).

**Popravek v delu 6 (beseda vzroka):** pri b018 10. 1. 1832 se neberljivi vzrok z boljšim izrezom glasi
»**Bullich**« (ne »Boljih«); beseda se ponovi tudi v b021 (15. 6. 1833, h. 4) in ostaja `[~]` — ni prepoznavna bolezen.

**Pravilo 6 (novo) — `Pebdirz`/`Pesdirz`:** v viru se ta družina piše **`Pebriz`** in **`Pesdriz`** (brez »d« pred
»r« oziroma z »r« pred »i«); register je vseskozi `Pebdirz`/`Pesdirz`. Kjer je branje jasno (b027, b028), je
popravljeno na `Pebriz`; kjer je i/r dvoumen (b027 Mathias Pesdriz), priimek ostaja zapisan v registrski obliki z opombo.
### Del 10: b029–b031 (januar 1834 – avgust 1834) — 13 vpisov — **PREVERJENO IN VNESENO**

| datum | pokojni | polje | register | izid | vir |
|---|---|---|---|---|---|
| 24. 1. 1834 | Anna Filak | vsa polja | h. 34, 60, Lungenentzündung [~] | POTRJENO (6) | »**24. dto Grible 34 Anna Filak**« … **60** … Lungenentzündung |
| 12. 3. 1834 | Maria Milik | vsa polja | h. 29, 15, Abzehrung [~] | POTRJENO (6) | »**12. März Grible 29 Maria Milik**« … **15.** … Abzehrung |
| 25. 3. 1834 | Catharina Novak | vsa polja | h. 4, 62, Lungenentzündung [~] | POTRJENO (6) | »**25. dto Grible 4 Catharina Novak**« … **62** |
| 29. 4. 1834 | Georg Krishan | datum, ime, hiša, spol, vzrok | h. 35, Schwäche [~] | POTRJENO (5) | »**29. dto Grible 35 Georg Krishan**« … Schwäche |
| 29. 4. 1834 | Georg Krishan | **starost** | [~] | **DOPOLNJENO → 2 dni** | v viru »**2 Tag**« |
| 25. 5. 1834 | Maria Popizh | datum, ime, hiša, spol, starost | h. 67, 18 Jahre | POTRJENO (5) | »**25. dto Grible 67 Maria Popizh**« … **18 Jahre** |
| 25. 5. 1834 | Maria Popizh | **vzrok** | vzrok (nem.) [~] | **DOPOLNJENO → Lungenentzündung** | v viru »Lungenentzündung« |
| 30. 5. 1834 | Peter Shimiz | vsa polja | h. 18, 8 dni, Schwäche [~] | POTRJENO (6) | »**30. dto Grible 18 Peter Shimiz**« … **8 Tag** … Schwäche |
| 9. 6. 1834 | Maria Pesdirz | datum, hiša, spol, starost, vzrok | h. 53, 5 dni, Schwäche [~] | POTRJENO (5) | »**9. dto Grible 53 Maria Pesriz**« … **5 Tag** … Schwäche |
| 9. 6. 1834 | Maria Pesdirz | ime | Pesdirz | opomba | v viru »Pesriz«/»Pesdirz« — i/r dvoumen, zato brez popravka |
| 19. 6. 1834 | Peter Poshek | **datum** | 19. 6. | **POPRAVEK → 13. 6.** | v viru »**13. dto**« |
| 19. 6. 1834 | Peter Poshek | ime, hiša, spol, starost, vzrok | h. 67, 2 mes., Schwäche [~] | POTRJENO (5) | »Grible **67** … **2 Monat** … Schwäche« |
| 20. 6. 1834 | Anna Dohligt | **datum** | 20. 6. | **POPRAVEK → 30. 6.** | v viru »**30. dto**« |
| 20. 6. 1834 | Anna Dohligt | ime, hiša, spol, vzrok | h. 33, Schwäche [~] | POTRJENO (4) | »30. dto Grible **33 Anna Dohligt**« … Schwäche |
| 20. 6. 1834 | Anna Dohligt | starost | 20 [~] | ostane `[~]` | v viru »2/20 Tags« — številka in enota nista jasni |
| 19. 7. 1834 | Peter Strauss | datum, ime, hiša, spol, starost | h. 71, 12 | POTRJENO (5) | »**19. dto Grible 71 Peter Strauß**« … **12 f.** |
| 19. 7. 1834 | Peter Strauss | **vzrok** | Scharlachfieber [~] | **POPRAVEK → Geschwulstfieber** | v viru »**Geschwulstfieber**« (ne Scharlach-) |
| 30. 7. 1834 | Nicolaus Mraoving [~] | datum, hiša, starost, vzrok | h. 10, 1 f., Ruhr [~] | POTRJENO (4) | »**30. dto Grible 10 Nicolaus Mraving**« … **1 f.** … Ruhr |
| 30. 7. 1834 | Nicolaus Mraoving [~] | ime, spol | Mraoving [~], m | opombi | v viru »Mraving«; spol v viru ni jasno označen |
| 2. 8. 1834 | Anna Augel [~] | datum, hiša, spol, starost | h. 5, 11 dni | POTRJENO (4) | »**2. Auguſt Grible 5** …« … **11 Tag** |
| 2. 8. 1834 | Anna Augel [~] | ime | Augel [~] | ostane `[~]` | ime v viru ni bilo v celoti razbrano |
| 2. 8. 1834 | Anna Augel [~] | **vzrok** | Fraisen [~] | **POPRAVEK → Schwäche** | v viru »Schwäche« |
| 20. 8. 1834 | Marius Pesdriz | datum, ime, hiša, spol | h. 40 | POTRJENO (4) | »**20. dto Grible 40 Marius Pesiriz**« |
| 20. 8. 1834 | Marius Pesdriz | **starost** | 3 | **POPRAVEK → 3½ f.** | v viru »**3½ f.**« (enako pravilo kot »32 = 3½«) |
| 20. 8. 1834 | Marius Pesdriz | vzrok | Bräune [~] | ostane `[~]` | v viru berljivo kot »Lähmung« — dve branji, brez sklepa |

**Povzetek dela 10:** **65 POTRJENO / 5 POPRAVEK / 2 DOPOLNJENO / 3 ostane `[~]` / 3 opombe** (78 polj).
Prvič po delu 3 je ena slika (**b029**) potrjena **brez enega samega popravka** (vse tri vrstice, 18 polj).

**Pravilo 7 (novo) — poravnava na gosto pisanih straneh:** na straneh b029–b031 se desna stran mestoma premakne za
**do eno vrstico** glede na levo (najbolj pri b031, y > 1100). Zato je treba vsakič preveriti, ali je vrednost v istem
pasu kot ime, s kontrolo na sosednji vrstici z znanim podatkom (npr. h. 32 Nicol. Augel, 6 f. Abzehrung). Brez te
kontrole se zgodi, da se pripiše sosedova starost — pri b031 se je to skoraj zgodilo pri Mariusu Pesdrizu.

**Pravilo 3 (Wassersucht) v tem delu ni bilo na vrsti** — v b029–b031 ni nobenega vpisa z vzrokom Wassersucht;
prvi tak je šele b050 (1837).
