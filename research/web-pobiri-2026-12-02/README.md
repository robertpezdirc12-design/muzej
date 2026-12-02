# Spletni pobiri 2026-12-02 — Muzej vasi Griblje / ATLAS raziskave

> Kurirana izhodiščna točka je `research/griblje-web-viri-2026.md` (2026-12-01).
> Ta mapa vsebuje DEJANSKE pobire tistih virov, ki so bili 2. 12. 2026 dosegljivi
> prek platformnega fetch orodja. Kurirani dokument NI bil spreminjan — popravki
> in statusi so spodaj; urejanje starejših datotek je naslednja faza.
>
> **Metoda:** `fetch_page` (platformni prevzemnik strani v markdown), 2. 12. 2026.
> **Konvencija:** vsaka datoteka = vir z URL, datumom pobira, metodo, statusom in
> izvlečki/fakti. Polni besedili se ne kopirata dobesedno (avtorske pravice
> založnikov/muzejev) — kjer je treba, so navedeni citirani izvlečki in URL
> celote, skladno z metodološko opombo §7 kuriranega dokumenta.
> **Ne podvojujem** obstoječih snapshotov (`wiki-griblje.json`, `wiki-vid.json`,
> `matricula.json`, `podzemelj*.json`, `griblje-*.json` …).

## Kazalo pobirov

| # | Datoteka | Vir | Status |
|---|---|---|---|
| 01 | `01-matricula-podzemelj-22-knjig.md` | Matricula Online — župnija Podzemelj | ✅ POBRANO (register 22 knjig, 1:1 preverjen) |
| 02 | `02-sem-griblje-zbirka-fotografij.md` | SEM — lokacija Griblje + 5 predmetov | ✅ POBRANO (metapodatki vseh 5) |
| 03 | `03-zupanic-sopek-etnolog-1937-1939-izvlecki.md` | Etnolog 10/11 (K. Zupanič): Šopek poljskih cvetlic | ✅ POBRANO + **INTEGRIRANO (PR #33)**: rodovinski lists, footnotes, Hajde/Dragoš, Brinci/Brinj |
| 04 | `04-zupanic-150-let-belokranjski-muzej.md` | Belokranjski muzej — dr. Niko Županič 150 let | ✅ POBRANO (biografija + rokopisa 2026) |
| 05 | `05-zupanic-bibliografija-poiaskanje.md` | COBISS/WorldCat/FE-UNI — Županičevi viri | ✅ POBRANO (iskanje; globoka bibliografija odprta) |
| 06 | `06-rnpd-esd-griblje.md` | JavniPodatki.si (RNPD zrcalo) — EŠD 10094 + cerkev 2122 | ✅ POBRANO (opisa celoti) |
| 07 | `07-obcina-crnomelj-zgodovina.md` | Občina Črnomelj — Zgodovina (+ Weiss) | ✅ POBRANO |
| 08 | `08-podzemelj-av-71-2020-popravek.md` | AV 71 (2020) Grahek/Kovač — Popravek citata | ✅ POBRANO (pravilen URL + povzetek) |
| 09 | `09-griblje-netlify-app-terciarno.md` | griblje.netlify.app (AI-generirana stran) | ⚠️ POBRANO, NIZKA ZANLJIVOST (lead-i, ne dokaz) |
| 10 | `10-mestni-muzej-crnomelj.md` | Mestna muzejska zbirka Črnomelj | ✅ POBRANO (kontekst razstave) |
| 11 | `11-ne-dosegljivi-in-odprti-viri.md` | — | 📋 SEZAM nedosegljivih/odprtih virov |
| 12 | `12-osloka-ps-griblje-zgodovina.md` | OŠ Loka Črnomelj — ZGODOVINA šole (+ LDN) | ✅ POBRANO (**verifikacija lead-a 09/6**: 1889/90, Kambič, NOB, 66 učiteljev) |
| 13 | `13-dolenjski-list-brinc-plosca-spomini.md` | Dolenjski list (Svet24) — Brinc: plošča + spomini | ✅ POBRANO (**polno besedilo**: razčlenitev 200k + pričevanje + šport 1953) |
| 14 | `14-uskok-delo-odeon-fotografija-1908.md` | Uskoki: Delo (2017) na Radiu Odeon + lead 1908 | ✅ POBRANO (uskalno; korpus `uskoki-in-vojna-krajina` popravljen) |
| 15 | `15-okupacijskemeje-postojanki-podzemelj-griblje.md` | INZ Okupacijske meje — postojanki Podzemelj + Griblje | ✅ POBRANO (iskalno; **lead »Podzemelj postojanka« VERIFIKACIJA**: 28. 5. 1941 + 2. 4. 1942) |
| 16 | `16-moja-dolenjska-pgd-kombi-brinc-rojstvo.md` | Moja Dolenjska — kombi PGD Griblje + biografija Brinca | ✅ POBRANO (**lead »radio.brezice.eu kombi« REŠEN**; rojstvo 8. 4. 1935) |
| 17 | `17-bojanja-vas-pozig-1942-verifikacija.md` | Požig Bojanje vasi 7. 8. 1942 — verifikacija lead-a #22/A1 | ✅ VERIFIKACIJA (**DEJANSKO, a NE Griblje** — integracija zavrnjena; netlify »travma za Griblje« = zmotna) |
| 18 | `18-radio-odeon-plesi-zupanic-monografija.md` | Radio Odeon — plesi Bele krajine + monografija N. Županiča | ✅ POBRANO (**lead plesov REŠEN** — pravi URL + RTVSLO 174675391; **monografija Jezernika integrirana**, PR #34) |
| 19 | `19-ljudje-ob-kolpi-indeks-19-episod.md` | Radio Odeon — serija Ljudje ob Kolpi (indeks) + Županič | ✅ POBRANO (19 oseb/3 strani; **brez integracije** — ni gribeljskih postaj; monografija NEPOTRJEBENO) |
| 20 | `20-ric-mestni-muzej-crnomelj-preimenovan.md` | RIC — Mestna muzejska zbirka → Mestni muzej Črnomelj | ✅ POBRANO + **INTEGRIRANO** (`petstoletnica-2026`: pomoč ob obletnici cerkve; Védenja = muzejska serija) |
| 21 | `21-pozig-bojanje-vasi-dodatek-koccevar.md` | Požig Bojanje vasi 1942 — DODATEK k pobiru 17 (Kočevarjeva izpoved) | ✅ DODATEK (44/50 hiš + 101 poslopij; letaki; Mačkovec/Hrast; 4 tradicije števil) — **sklep pobira 17 OHRANJEN: brez integracije**; A3 ponovno potrjen |

> **Dopolnjen 2. 12. 2026 (isti dan):** datoteki 12 in 13 — sledita verifikaciji
> lead-a »šolstvo 1889« (09/6) in so nastali ob integraciji lead-ov #22 v korpus
> (PR #24/#25). Status lead-a 09/6 v datoteki 09 posodobljen.

## Ključni popravki (ugotovljeni ob pobiranju) — za fazo urejanja

1. **EŠD cerkve sv. Vida = 2122**, ne 1772, kot trdi `griblje-web-viri-2026.md` §2/§3.
   Dokazi: fototeka RNPD na javnipodatki.si (`kf_1_02122.jpg`), griblje.netlify.app
   («RKD št. 2122») in lastna zbirka (PR #24: «stavba 18. stoletje, EŠD 2122, zvon 2008»).
2. **Citata AV 8854 v dokumentu je napačna.** 8854 = Dular 1998, »Halštatski gomili v
   Vidmarjevem gozdu pri Dobovem« (AV 49). Pravi članek = **Grahek/Kovač 2020,
   AV 71, 435–467, DOI 10.3986/AV.71.15, ojs view/8799** (datoteka 08).
3. **Tabela matičnih knjig v dokumentu §1 je od signature 01732 naprej sistematično
   napačna** (mezana vrsta/obdobja; »01739+« ne obstaja). Avtoritativni register je
   v datoteki 01 — in se **1:1 ujema z `PARISH_BOOKS` v `src/data/atlas/parish.ts`**
   (22 knjig), torej korpus ni treba popravljati; popravi se samo kurirani dokument.
4. **RTVSLO povezava 174584631 je neutemeljena** — dejanska vsebina je Dnevnik
   23. 12. 2018 »Pritiski podjetja Ascent Resources« (2 min), ne »Slovenski ljudski
   plesi: Bela Krajina«.
5. **`zupnija-podzemelj.rkc.si` ne obstaja več** — preusmerja na katoliska-cerkev.si
   (nationalni portal); ločene župnijske strani ni bilo mogoče najti.
6. **Nadškofija Ljubljana (maticne-knjige-in-statusi-animarum)** — fetch ni uspel
   (2×); dLib iskanje HTTP 500 (JS aplikacija); eid.gov.si JS aplikacija (#! routing);
   radio-odeon.com ni odgovoril. Vsi kot odprti v datoteki 11.
7. **KLD 1937 (sistory.si PDF)** — orodje obdela samo prvih 30 strani; geslo Griblje
   (črko G) ni dosegljivo → izvleček ostaja odprt (ročno/targeted PDF orodje).

## Novih lead-ov (še nepreverjenih) iz pobirov

- **Bojanja vas, 7. 8. 1942:** italijanska vojska požgala 41 hiš + 150 gospodarskih
  poslopij (griblje.netlify.app/zgodovina) — preveriti v višjerazinih virih, potem
  možno okrepiti vojni zapis korpusa.
- **Šola Griblje:** podružnična šola (del OŠ Loka Črnomelj) praznovala 2019 130-letnico
  → začetki 1889 (isten vir; preveriti z uradnimi viri OŠ).
- **II. sv. vojna:** 11 padlih partizankov + 2 ubiti talca = 13 žrtev; spomenik NOB
  pred šolo, odkrit 10. 9. 1961 (EŠD 19326 — že v zbirki PR #24).
- **Župnijska UVP：** Griblje = župnija Podzemelj → **dekanija Črnomelj → škofija
  Novo mesto** (isten vir; Matricula potrjuje samo župnijo/NŠAL).
- **Kamp Pezdirc** v Gribljah (turistična ponudba, isti vir) — toponimski stik z
  raziskovalno niti PEZDIRC (sam po sebi nič dokaznega, zabeleženo za toponimastiko).
- **SEM RSS feedi** za Griblje: `taxonomy/term/10081/feed` in `term/8249/feed` —
  možen vir samodejnih posodobitev (naslednja faza).
- **Zupaničevi rokopisi (2026 digitalizirani, BMM):** fliphtml5 ROKOPIS_1 (Pobrežje
  1957/58) + ROKOPIS_2 (»Vse umre …« 1895) — za polno besedilo potrebna flipbook
  orodja ali BMM.
