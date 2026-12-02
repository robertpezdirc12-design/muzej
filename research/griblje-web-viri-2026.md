# Griblje – spletni viri za lokalni muzej in raziskave (2026)

**Sestavljeno:** 2026-12-01  
**Posodobljeno:** 2026-12-02 — faza pobiranja in urejanja: tabela v §1 je overjena
narokavno (Matricula), popravki EŠD/citatov/povejav v §2–§5, statusi nalog v §6.
Podrobni izvlečki vseh pobirov: **`research/web-pobiri-2026-12-02/`** (11 datotek
+ README s kazalom in popravki).  
**Namen:** Zbrati spletne vire, ki manjkajo v repozitoriju, za raziskavo Gribelj (Podzemelj, Črnomelj, Bela krajina). Ne podvaja obstoječih datotek `research/griblje-*.json`, `wiki-griblje.json`, `matricula.json`, `podzemelj*.json`, temveč dodaja nove, preverjene vire.

---

## 1. Matricula Online – župnija Podzemelj (Nadškofijski arhiv Ljubljana)

- **Vir:** https://data.matricula-online.eu/sl/slovenia/ljubljana/podzemelj/
- **Zavetnik:** Sv. Martin
- **Filialne cerkve:** 1. Sv. Anton Puščavnik, Krasinec; 2. Sv. Helena, Zemelj; **3. Sv. Vid, Griblje**; 4. Žalostna Mati Božja, Klošter; 5. Devica Marija rožnega venca, Dobravice.
- **Historično matično območje:** Boginja vas, Boršt, Cerkvišče, Dobravice, Dragoši, Geršiči, Gradac, **Griblje**, Grm, Kapljišče, Klošter, Krasinec, Krivoglavice, Mlake, Otok, Pavičiči pri Zastavi, Podzemelj, Prilozje, Primostek, Škrilje, Vranoviči, Zemelj.
- **Staro ime župnije:** Podsemel
- **Skupaj:** 22 matičnih knjig, 1669–1947 (naslov fonda; zvezki sami do 1922/1924).

**Tabela (✅ POTRJENO neposredno na viru, fetch 2. 12. 2026 — nadomešča prvotno
rekonstruirano tabelo, ki je bila od 01727 naprej napačna):**

| Signatura | Vrsta | Obdobje |
|---|---|---|
| 01723 | Krstna knjiga / Taufbuch | 1675–1703 |
| 01724 | Krstna knjiga / Taufbuch | 1719–1725 |
| 01725 | Krstna knjiga / Taufbuch | 1726–1740 |
| 01726 | Krstna knjiga / Taufbuch | 1740–1756 |
| 01727 | Krstna knjiga / Taufbuch | 1756–1797 |
| 01728 | Krstna knjiga / Taufbuch | 1784–1795 |
| 01729 | Krstna knjiga / Taufbuch | 1797–1828 |
| 01730 | Krstna knjiga / Taufbuch | 1829–1847 |
| 01731 | Krstna knjiga / Taufbuch | 1848–1870 |
| 04104 | Krstna knjiga / Taufbuch | 1871–1885 |
| 04105 | Krstna knjiga / Taufbuch | 1886–1919 |
| 01732 | Mrliška knjiga / Sterbebuch | 1725–1768 |
| 01733 | Mrliška knjiga – Nemški viteški red | 1728–1803 |
| 01734 | Mrliška knjiga / Sterbebuch | 1771–1828 |
| 01735 | Mrliška knjiga / Sterbebuch | 1829–1856 |
| 04106 | Mrliška knjiga / Sterbebuch | 1857–1885 |
| 04894 | Mrliška knjiga / Sterbebuch | 1886–1924 |
| 04795 | Poročna knjiga / Trauungsbuch | 1669–1679 |
| 01736 | Poročna knjiga / Trauungsbuch | 1723–1770 |
| 01737 | Poročna knjiga / Trauungsbuch | 1771–1827 |
| **01738** | **Poročna knjiga / Trauungsbuch** | **1828–1873** |
| 04455 | Poročna knjiga / Trauungsbuch | 1873–1922 |

> **Opomba (2. 12. 2026):** Prvotna tabela je bila »delno rekonstruirana iz spletnih
> zadetkov« in se je izkazala za napačno: 01732–01736 so bile napače označene kot
> krstne (so mrliške), 01727–01730 so imela napačna obdobja, »01739+« ne obstaja.
> Zgornja tabela je povzeta z same strani Matricula; polna različica s točnimi
> datumi in details-ID-ji: `research/web-pobiri-2026-12-02/01-matricula-podzemelj-22-knjig.md`.
> **Usklajevanje s korpusom:** register se 1:1 ujema z `PARISH_BOOKS` v
> `src/data/atlas/parish.ts` — korpusa ni treba popravljati.
> **Kvirkec vira:** detaljni niz za 01730 navaja »do 31. 12. 1947« (zvezek se konča
> 1847; 1947 je naslov fonda). Ključna za s23 (dec. 1837) je **01738**:
> https://data.matricula-online.eu/sl/slovenia/ljubljana/podzemelj/01738/

### Povezava s projektom
- s23 = Pag. 43/44, december 1837, marginalne št. 11–17, 7 vpisov + 1 prazna vrstica (p263-facts-s19s23.json).
- Griblje hiše v s23: h31/h51 [~], h48, h22×h37, h10, h7, h55×h18, h9.
- Za preverbo imen/staršev/prič je treba odpreti 01738, sken s23 (Pag. 43/44, folijacija Pag=2·scan−3) in prebrati Kurrent.

---

## 2. Arhivi in uradni dostop do matičnih knjig

- **Nadškofijski arhiv Ljubljana (NŠAL):** https://nadskofija-ljubljana.si/nadskofija/nadskofijski-arhiv-ljubljana/maticne-knjige-in-statusi-animarum/  
  - ⚠️ **Status 2. 12. 2026:** stran ni bila dosegljiva prek fetch (3 poskusi) — trdite
    spodaj ostajajo označene [~] (iz iskanja 1. 12.); preveriti z brskalnikom.  
  - Matične knjige, starejše od 100 let, so na Matricula Online. [~]  
  - Kopije matičnih knjig po letu 1835 se ne izdajajo; možen ogled za študijske namene po predhodni najavi ali za posamezne podatke ob prisotnosti strokovnega delavca. [~]  
  - Statusi animarum (SA) so na voljo v čitalnici NŠAL. [~]
- **Arhiv Republike Slovenije (ARS):** https://www.arhiv.gov.si/ – za civilne/matične evidence, urbarje, katastrske vire in upravne fonde. (Glej issue #15: SI AS 749 ni digitaliziran; SI AS 1138 TO_COLLECT.)
- **ZVKDS / Register kulturne dediščine:** https://eid.gov.si/#!/enota/10094 (Griblje ob Kolpi), https://ised.gov.si/#!/enota/2122 (Cerkev sv. Vida, Griblje).  
  ⚠️ **Popravek 2. 12. 2026:** cerkev sv. Vida = **EŠD 2122**, ne 1772 (kot je bilo
  napačno zapisano doslej). Dokazi: fototeka RNPD (`kf_1_02122.jpg`), griblje.netlify.app
  (»RKD št. 2122«), lastna zbirka (PR #24: »EŠD 2122, zvon 2008«). eid.gov.si je JS
  aplikacija (#! routing) — ni fetch-abilna; celotni opisi so pobrani prek zrcala
  javnipodatki.si: `research/web-pobiri-2026-12-02/06-rnpd-esd-griblje.md`.

---

## 3. Arheologija in kulturna dediščina

### Griblje ob Kolpi – arheološko najdišče
- **Vir:** https://javnipodatki.si/kulturna-dediscina/enota/griblje-arheolosko-najdisce-ob-kolpi (✅ pobrano 2. 12. — datoteka 06)
- **EŠD:** 10094; **ZVKD:** Novo mesto.
- **Opis (cel, z vira):** območje intenzivne poselitve obkolpske ravnine z neolitskimi, eneolitskimi in bronastodobnimi naselbinami, poznobronastodobnim planim grobiščem (Požekov vrt), starejšo železnodobno gomilo, dvema rimskima naselbinama in tremi rimskimi planimi grobišči.
- **Lokacija:** Obkolpska ravnina med Krasincem in južnim delom vasi Griblje.
- **Fotografija:** https://ised.gov.si/statika/KF_RNPD/kf_1_10094.jpg (Fototeka OE Novo mesto: 2019, Franc Aš).
- **Pomen:** potrjuje dolgo poselitveno kontinuiteto Gribelj; pomemben kontekst za hišne in poselitvene zgodbe.

### Cerkev sv. Vida, Griblje
- **Vir:** https://javnipodatki.si/kulturna-dediscina/enota/griblje-cerkev-sv-vida (✅ pobrano 2. 12. — datoteka 06)
- **Tip:** spomenik lokalnega pomena; sakralna stavbna dediščina — enotno zasnovana baročna cerkev iz 18. stol., naslednica starejše, **1526** omenjene prednice.
- **Oprema:** neogotska streha zvonika s konca 19. stol.; oltarna oprema podobarja **J. Jereba (1901)**; oltarna slika **F. Blaznika (1890)**.
- **EŠD:** **2122** (glej popravek v §2).
- **Lokacija:** pokopališče, grič južno od vasi Griblje.
- **Fotografija:** https://ised.gov.si/statika/KF_RNPD/kf_1_02122.jpg (Fototeka OE Novo mesto: 2017, Bojan Zaletelj).
- **Povezava:** filialna cerkev župnije Podzemelj; neposreden kontekst za matične zapise Gribelj.

### Pezdirčeva njiva (Podzemelj) – povezano najdišče
- **Pomen za Griblje:** železnodobno središče v Beli krajini; pomembno za regionalni kontekst Podzemelj–Griblje.
- **Vir (✅ POPRAVLJEN citat 2. 12. 2026):** Grahek, Lucija; Kovač, Otmar. *Podzemelj – železnodobno središče v Beli krajini v luči novih raziskav*. Arheološki vestnik 71 (2020), 435–467. https://doi.org/10.3986/AV.71.15 · https://ojs.zrc-sazu.si/av/article/view/**8799**  
  ⚠️ Dosedan citat je navajal `view/8854` — to je **tuja** članek (Dular 1998,
  »Halštatski gomili v Vidmarjevem gozdu pri Dobovem«, AV 49). Povzetek + literatura:
  `research/web-pobiri-2026-12-02/08-podzemelj-av-71-2020-popravek.md`.
- **Opozorilo:** toponim »Pezdirčeva njiva« (grobišče) je lokacijsko ime — **ni**
  genealoška vez na priimek Pezdirc iz matičnih knjig; oboje voditi ločeno.

---

## 4. Muzeji in zbirke

### Mestna muzejska zbirka / Mestni muzej Črnomelj
- **Vir:** https://www.muzej-crnomelj.si/ (✅ pobrano 2. 12. — datoteka 10)
- **Razstava:** *Črnomelj na prepihu tisočletij* — stalna razstava v 7 sobah (pritličje 1–3: Bela krajina, rimska doba, pozna antika; 1. nadstropje 4–6: srednji vek, turški meč/verska razprtja, 19. stol.; 2. nadstropje 7: od Ilirskih provinc do samostojne Slovenije, I. in II. sv. vojna).
- **Povezava:** lokalni muzejski kontekst za Griblje, Podzemelj in Belo krajino. Javne spletne zbirke/fototek ni — za gradivo po pošti/e-pošti.

### Belokranjski muzej Metlika
- **Vir:** https://belokranjski-muzej.si/ (✅ pobrano 2. 12. — naslovnica + stran Županič)
- **O muzeju:** https://belokranjski-muzej.si/o-muzeju
- **Prodajni program / publikacije:** https://belokranjski-muzej.si/stran/prodajni-program
- **Pomembne publikacije (iz kataloga):** Janez Weiss, *Samostan frančiškanov pri Gradcu v Beli krajini in njegovi plemiški ustanovitelji* (2021); Leon Gregorčič, *Ujeti čas* (2018); Janez Weiss (ur.), *Neumarkt - Mottling - Metlika* (2018); Andreja Brancelj Bednaršek, *Na rovaš!* (2017).
- **Županičeva zapuščina (✅ pobrano — datoteka 04):** https://belokranjski-muzej.si/stran/dr-niko-zupanic-150-let — muzej hrani del zapuščine (od 1953, sodelovanje z Jožetom Dularjem); **leta 2026 digitaliziral dva rokopisa** (fliphtml5: ROKOPIS_1 »Štiristoletnica gradu in trdnjave Pobrežje 1557–1957«, ROKOPIS_2 »Vse umre – a smrti ni…« 1895) + letak 1972 (ayzm). Razstava ob 150. obletnici od 3. 12. 2026 (Metliški grad).
- **Povezava:** osrednji muzejski vir za Belo krajino; inventarne knjige/fototeka/etnološke mape za Griblje — javnega iskalnika ni, poizvedati muzejsko (belokranjski.muzej@guest.arnes.si).

### Slovenski etnografski muzej (SEM)
- **Lokalna zbirka Griblje:** https://www.etno-muzej.si/sl/digitalne-zbirke/lokacije/griblje (✅ pobrano 2. 12. — datoteka 02, vseh 5 predmetov + metapodatki)
- **Digitalni predmeti (z metapodatki z vira):**
  - F0000182 Belokranjska hiša z gospodarskim poslopjem, Griblje (avtor/datum: prazna pri viru);
  - F0000183 Hiša, Griblje (avtor/datum: prazna pri viru);
  - F0000212 Enonadstropna hiša na pero, rojstna hiša dr. Nika Županiča (avtor/datum: prazna pri viru);
  - F0000838 Ženska vsakdanja kmečka noša, Griblje in okolica — **avtor Niko Županič, 1. 1. 1920**;
  - F0001407 Hiša, Griblje — **avtor Drago Vahtar, 1. 4. 1928**.
- **Etno gradivo:** https://www.etno-muzej.si/sl/etnolog-kljucne-besede/griblje-ob-kolpi (✅ pobrano — datoteka 02): vodilo na *Šopek poljskih cvetlic iz Gribelj v Beli Krajini* — **Etnolog 10/11, 1937/1939, str. 114–146**, avtorica Katarina Zupanič; PDF + stran članka v datoteki 02/03.
- **RSS feeda:** …/taxonomy/term/10081/feed (Griblje), …/term/8249/feed (Griblje ob Kolpi) — možna samodejna spremljanja.
- **Povezava:** vizualni in etnološki kontekst gribljanskih hiš, noše, rojstne hiše Nika Županiča.

### Ljudska glasba / arhivska gradiva
- **Radio Odeon / Bela krajina:** https://www.radio-odeon.com/novice/slovenski-ljudski-plesi-bela-krajina-adlesici-stari-trg-predgrad-2/ (kontekst, ne neposredno Griblje, a bližnja kulturna krajina). ⚠️ Fetch ni uspel (2. 12.) — poskusiti pozneje.
- **RTVSLO arhiv:** ~~https://365.rtvslo.si/arhiv/slovenski-ljudski-plesi/174584631 (Slovenski ljudski plesi: Bela Krajina)~~ ⚠️ **POVEZAVA NEVELJAVNA (ugotovljeno 2. 12.):** dejanska vsebina te oznake je Dnevnik 23. 12. 2018 »Pritiski podjetja Ascent Resources« (2 min). Pravi prispevni »Slovenski ljudski plesi: Bela Krajina« je treba znova poiskati na 365.rtvslo.si.

---

## 5. Knjige, članki, digitalne knjižnice

### Sistory / Krajevni leksikon Dravske banovine
- **Krajevni leksikon dravske banovine, 1937:** https://www.sistory.si/cdn/publikacije/1-1000/762/1937_Krajevni_leksikon_dravske_banovine.pdf
- ⚠️ **Status 2. 12.:** PDF je cela leksikonska knjiga; orodje za prevzem obdela samo prvih ~30 strani (začetek abecede) — gesla za G (Griblje) ni bilo mogoče doseči. Izvleček ostaja ODRT (targetirano PDF orodje/ročno branje; nato citat + stran).
- **Povezava:** uradni krajevni opis naselij; preveriti vnos za Griblje/Podzemelj/Črnomelj. Ne duplicirati obstoječih izpisov, ampak dodati citirane izvlečke ob dejanskem branju.

### dLib.si
- **Grahek/Kovač 2020 (Podzemelj):** ~~view/8854~~ → **view/8799** (popravek v §3).
- **Sapač 2010 (gradova Črnomelj in Metlika):** iskati na dLib/Kronika.
- **Iskanje:** https://www.dlib.si/results/?query=%27keywords%3dGriblje%27&pageSize=25 — ⚠️ HTTP 500 / JS aplikacija (2. 12.): ni fetch-abilno; potrebni dLib API ali brskalnik.

### NUK katalog / COBISS
- **Iskanje:** https://plus.cobiss.net/cobiss/si/sl/bib/search?q=Griblje+%C4%8Crnomelj — JS aplikacija; osnovni poiščki so pobrani prek iskanja (**datoteka 05**): COBISS as=07467 (razstavni katalog SEM 2016), WorldCat identiteta lccn-no2004061618 (glavna dela), FE-UNI PDF (doktorat 1903 »Die Ankunft der Slowenen in dem Süden«, >200 prispevkov, rani biografati).
- **Vzpostavitev:** globoka bibliografija (celoten COBISS/NUK seznam) ODRTA — API/brskalnik.

### Niko in Katarina Županič (Griblje)
- **Niko Županič:** rojstna hiša v Gribljah (SEM F0000212). **✅ 2. 12.:** rojstni podatki
  1. 12. 1876 Griblje – 11. 9. 1961 Ljubljana; biografija + zapuščina BMM (datoteka 04);
  bibliografija — osnovni nabor (datoteka 05), globoka ODRTA.
- **Katarina Zupanič:** članek *Šopek poljskih cvetlic iz Gribelj v Beli Krajini*, Etnolog 10-11, 1937-1939, str. 114–146. PDF: https://www.etno-muzej.si/files/etnolog/pdf/etnolog_10_11_1937_1939_sopek.pdf — **✅ 2. 12. prebran cel (vseh 7 delov); strukturirani izvlečki: `research/web-pobiri-2026-12-02/03-zupanic-sopek-etnolog-1937-1939-izvlecki.md`** — vsebuje med drugim: Griblje 1894 = 110 domov; listino 1524 »niti en plug«; hišni št. 42 (Pezdirc/»Grizin«, oče Katarine) in 73 (Miko Zupanič) + Krasinec 18; rodbinske priimke/prišverke (Pezdirc ← Lopar v Primorju; Šimec ← Udbina; Starešinič ← Švarča; Brinci ← Brinj; Krbavci ← Krbava; Mušići ← Gomirje); »Hajde« = priimek stare gribeljske rodbine Dragoš (protestantizem); »Jakovi« = Jakovcič (Gornje Griblje); šege »Sv. Vida rosa je dobra mast za oči«; Miko Zupanič — najbogatejši človek Bele krajine 1888–1900.

### Drugi spletni viri
- **Wikipedia Griblje:** https://sl.wikipedia.org/wiki/Griblje (že v repozitoriju: `wiki-griblje.json`)
- **Wikipedia Cerkev sv. Vida, Griblje:** https://sl.wikipedia.org/wiki/Cerkev_sv._Vida,_Griblje (že v repozitoriju: `wiki-vid.json`)
- **Občina Črnomelj zgodovina:** https://www.crnomelj.si/sl/o-obcini/zgodovina/ (✅ pobrano 2. 12. — datoteka 07: okraj Črnomelj 1854 z 21 občinami, vključno z Griblji; KS Griblje 1974; Weissov pregled)
- ~~**Župnija Podzemelj:** https://zupnija-podzemelj.rkc.si/~~ ⚠️ **NE OBSTAJA VEČ (2. 12.):** preusmerja na katoliska-cerkev.si (nacionalni portal); ločene župnijske strani ni. Pravi viri za župnijo = Matricula (§1) + NŠAL (§2).

### Tercierne najdbe s spleta (uporabljati z mero)
- **griblje.netlify.app** (+ /zgodovina) — AI-generirana turistična stran, interno
  protislovna (števila prebivalstva, letnica cerkve 1477 vs 1526). **Samo lead-i, nikoli
  dokaz:** zaselki (Dolnje/Brinsko selo/Srednje/Gornje Griblje), oblike imen (Griblach
  1468, Briglach 1490, Griblah 1593, Grüble 18. stol.), požig Bojanje vasi 7. 8. 1942
  (41 hiš + 150 poslopij), 13 žrtev II. sv. vojne + spomenik NOB (odkrit 10. 9. 1961,
  EŠD 19326), šola 1889 (130-letnica 2019), dekanija Črnomelj/škofija Novo mesto,
  Kamp Pezdirc. Vse preveriti v uradnih virih pred uporabo:
  `research/web-pobiri-2026-12-02/09-griblje-netlify-app-terciarno.md`.

---

## 6. Kaj še manjka (stanje po urejanju 2. 12. 2026)

1. ~~**Neposredna potrditev tabele 01723–01745** na Matricula Online~~ → ✅ **OPRAVLJENO
   2. 12.** (datoteka 01): vseh 22 knjig overjenih; tabela v §1 popravljena; korpus
   (`parish.ts`) se 1:1 ujema — ni Spremembe.
2. **Celoten prepis s23 (01738, Pag. 43/44)**: imena, starosti, stan, starši, priči,
   duhovnik za r11–r17. — **ODRTO**: to ni spletno pobiranje, ampak paleografsko delo
   (osnutek transkripta P267: `research/issue17/p267-work/transcript.md`; čaka ročno
   potrditev — issue #12).
3. **Izvleček iz Krajevnega leksikona 1937 za Griblje** (točen citat, stran). — **ODRTO**
   (omejitev orodja, glej §5).
4. ~~**SEM metapodatki** za F0000182/F0000183/F0000212/F0000838/F0001407~~ → ✅ **OPRAVLJENO
   2. 12.** (datoteka 02): kar vir objavlja, je pobrano (datum/avtor: F0000838 Niko
   Županič 1920, F0001407 Drago Vahtar 1928; ostali trije pri viru brez avtorja/datuma);
   za več — e-pošta SEM (datoteka 02).
5. **Belokranjski muzej:** inventarne knjige/fototeka/etnološke mape za Griblje. —
   **DELONO**: zapuščina N. Županiča + rokopisa 2026 pobrani (datoteka 04); javnega
   iskalnika ni → poizvedati muzejsko.
6. **NUK/COBISS bibliografija** Nika in Katarine Županič; lokalne monografije. —
   **DELONO**: osnovni nabor pobran (datoteka 05); globoki seznami ODRTI (JS).
7. **ARS/NŠAL:** statusi animarum; urbarji; franciscejski kataster. — **ODRTO**: NŠAL
   stran nedosegljiva (3×); SA so v čitalnici NŠAL; ARS SI AS 749 ni digitaliziran,
   SI AS 1138 TO_COLLECT (issue #15).
8. ~~**ZVKD/EŠD:** celotni opisi za 10094 in 1772~~ → ✅ **OPRAVLJENO 2. 12.** prek
   javnipodatki.si zrcala (datoteka 06) — **s popravkom: cerkev = EŠD 2122 (ne 1772)**.
   Morebitne povezane enote (gribeljsko naselje, hiše): preveriti na eid.gov.si (JS,
   odprto).

**Novo (lead-i iz pobirov → možna integracija v korpus, z oznakami CORROBORATED/
TRADITION po uveljavljeni praksi):** požig Bojanje vasi 1942; šolstvo 1889; žrtve
II. sv. vojne (11+2) in spomenik NOB 1961 (EŠD 19326); zaselki Gribelj; onomastika
iz Sopeka (datoteka 03: hišne 42/73, priimki/prišverki, Hajde/Dragoš, Jakovi);
demografija 110 domov (1894); dekanija/škofija. Seznam za issue: glej
`research/web-pobiri-2026-12-02/README.md` (razdelek »Novih lead-ov«).

---

## 7. Metodološka opomba

- Viri so zbrani s spletnim iskanjem (web_search/web_fetch) 2026-12-01.
- **2026-12-02: faza pobiranja** — vsi dosegljivi viri iz zgornjih razdelkov so bili
  dejansko odprti (fetch_page) in posneti v `research/web-pobiri-2026-12-02/` (ena
  datoteka na vir; URL + datum + metoda + status v glavi vsake). Ta dokument je istega
  dneva urejen: popravki (§1 tabela, §2 EŠD, §3 citat, §4–§5 statusi/povezave, §6 naloge).
- Podatki, ki niso neposredno potrjeni z ogledom vira, so označeni z `[~]` ali `preveriti`.
- Ne podvajaj obstoječih lokalnih datotek: `research/griblje-1.json`, `griblje-2.json`,
  `griblje-zupnija.json`, `matricula.json`, `podzemelj.json`, `podzemelj-01729.json`,
  `wiki-griblje.json`, `wiki-vid.json` že obstajajo.
- Ta datoteka je kurirana izhodiščna točka; podrobni izvlečki naj gredo v ločene datoteke ob dejanskem branju virov.
