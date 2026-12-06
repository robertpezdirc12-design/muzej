# Griblje — krsti in mrliči 1797–1885 (povzetek za muzej Gribelj)

*Izdelano iz imenskih prepisov krstnih in mrliških knjig župnije Podzemelj (Matricula Online). Vključeni so vsi vpisi s krajem Griblje. Imena in hišne številke so prepisani, kot so zapisani v viru; negotova branja so označena [~]. Podatki so prepis vira — brez rodoslovnih sklepov.*

## Ključne številke

- **Krsti: 1586 vpisov** (1797–1885) — knjige 01729 (516), 01730 (352), 01731 (425), 04104 (293); 81 različnih hišnih številk.
- **Mrliči: 1374 vpisov** (1797–1885) — knjige 01734 (342), 01735 (602), 04106 (430); 79 različnih hišnih številk; po spolu 683 žensk in 663 moških (pri preostalih spol v viru ni enoznačno zapisan).
- Skupaj s porokami (242 porok 1828–1873, gl. `p267-griblje-muzej-povzetek.md`) gradivo pokriva vse tri matične serije za Griblje.

## Vpisi po desetletjih

| Desetletje | Krsti | Mrliči |
|---|---:|---:|
| 1790. | 55 | 42 |
| 1800. | 165 | 114 |
| 1810. | 162 | 93 |
| 1820. | 147 | 103 |
| 1830. | 168 | 154 |
| 1840. | 238 | 241 |
| 1850. | 183 | 240 |
| 1860. | 159 | 122 |
| 1870. | 180 | 170 |
| 1880. (do 1885) | 129 | 95 |

*Števili sta števili vpisanih dogodkov v župnijskih knjigah, ne oceni dejanskega števila rojstev ali smrti.*

## Hiše z največ vpisi

- Krsti: h. 24 (56), h. 1 (42), h. 6 (41), h. 20 (38), h. 18 (37).
- Mrliči: h. 28 (42), h. 24 (41), h. 34 (33), h. 3, 20 in 19 (po 30).

Popolne časovnice po hišah za krste so v `p270-griblje-krsti-hise-casovnica.md`; mrliški register je v `p272-griblje-mrlici-register.csv`.

## Zanimivosti iz mrliške knjige

- Najstarejša zapisana starost: **Maria Krisan, 100 let** (31. 7. 1808, h. 21).
- 143 mrliških vpisov ima starost, zapisano v mesecih ali dneh (dojenčki).
- Val vpisov z vzrokom »Cholera« jeseni 1873 (knjiga 04106) in »Blattern« spomladi 1874 — v prepisu zabeleženo kot opažanje, brez epidemioloških sklepov.
- Priimek, ki ga vir skozi desetletja zapisuje različno (Pesdirz, Peddirz, Pedvirz, Pezdirc, Pezdirc …), je povsod ohranjen v zapisani obliki; oblike niso združene.

## Zaključni QA (2026)

- Krstna serija: pregledi staršev, botrov, otrok in datumov ter zaključni QA (gl. `p267`, §437).
- Mrliška serija: razrešene domnevne podvojitve (Eva 1852 — kraj Krasinec, ni gribljska; Georg 1873 — podvojitev v viru z navzkrižno referenco), kronologija 1815–1821 (dve zaporedji v vezani knjigi, brez podvojenih vpisov) ter **celoten ponovni pregled 1845–1856** (348 vpisov, `p267` §587–§599). Po QA skupni števili nespremenjeni.

## Viri

- `p268-griblje-krsti-1to1.md` — krsti 1:1; register: `p269-griblje-krsti-register.csv`, kazalo: `p269-griblje-krsti-kazalo.md`
- `p271-griblje-mrlici-1to1.md` — mrliči 1:1; register: `p272-griblje-mrlici-register.csv` (generator: `p272_build_mrlici_csv.py`)
- Delovni dnevnik: `p267-pilot-notes.md`

---

## Spletna objava (P1051–P1154, 2026-12-06)

Vse zgornje vsebine so objavljene v spletnem muzeju (zavihek **Matrike** → »Polni prepis matrik Gribelj 1797–1885«, dopolnjeno v zavihku **Hiše**): kazalo enajstih pododsekov (tudi Letni potek) z gladkim pomikom in gumba »Na vrh brskalnika« in »Nazaj na kazalo pododsekov« na koncu brskalnika, števci po knjigah, desetletja in sezonskost (z deleži serij), letni grafikon 1797–1885, demografija mrličev (starost z deleži, spol po desetletjih z vsotami), izvor zakoncev pri porokah, 82 hiš (sortiranje, filter vseh treh serij in vsote prikazanega izbora), kazali priimkov in krstnih imen (prikaz vseh oblik, vsaka oblika z deležem), klikljive povzetne kartice serij z deleži vseh vpisov, zanimivosti, pregled negotovih branj `[~]` z deleži vpisov pri vsakem polju ter brskalnik vseh 3202 vpisov s filtri (serija, leto, desetletje, mesec, starost in spol ob smrti, hiša, knjiga, samo negotova branja `[~]`, samo brez hišne številke, samo dvojni krsti, samo oba zakonca iz Gribelj, besedilo; žetoni aktivnih filtrov in gumb »počisti vse filtre«), kamor vodijo kliki iz vseh agregatnih prikazov in iz posameznih zapisov (serija, leto, hiša, knjiga, `[~]`, dvojni krst, oba iz Gribelj, starost in spol pri mrličih, mesec), povezavami na skene Matricula Online in izvozom CSV (ime datoteke iz aktivnih filtrov). Podatke generira `scripts/p1051_build_parish_full.py`; skladnost preverjata kontrola `qa-p1051` (263 kontrol QA) in neodvisna skripta `scripts/p1065_verify_parish_full.py` (42 kontrol).
