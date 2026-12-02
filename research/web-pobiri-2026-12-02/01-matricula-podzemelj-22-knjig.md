# Matricula Online — Župnija Podzemelj: overjen register vseh 22 matičnih knjig

- **URL:** https://data.matricula-online.eu/sl/slovenia/ljubljana/podzemelj/
- **Pobrano:** 2. 12. 2026 · **Metoda:** fetch_page (celotna stran, 1 kos)
- **Status:** ✅ POBRANO — naloga §6.1 kuriranega dokumenta (»neposredna potrditev
  tabele 01723–01745“) S tem POBRANA in rešena.

## Glava župnije (prevzeto s strani)

- **Zavetnik:** sv. Martin
- **Podružnice (filialne cerkve):** 1. sv. Anton Puščavnik, Krasinec; 2. sv. Helena,
  Zemelj; **3. sv. Vid, Griblje**; 4. Žalostna Mati Božja, Klošter; 5. Devica Marija
  rožnega venca, Dobravice.
- **Historično matično območje (22 krajev):** Boginja vas, Boršt, Cerkvišče,
  Dobravice, Dragoši, Geršiči, Gradac, **Griblje**, Grm, Kapljišče, Klošter, Krasinec,
  Krivoglavice, Mlake, Otok, Pavičiči pri Zastavi, Podzemelj, Prilozje, Primostek,
  Škrilje, Vranoviči, Zemelj.
- **Staro ime župnije:** Podsemel
- **Matične knjige:** 22 vse, 1669–1947 (naslov fonda); zvezki sami do 1924/1922.

## Register 22 knjig (kot na strani; signatura | vrsta | letnica | detaljni datumi)

### Krstne knjige (Taufbuch) — 11

| Signatura | Od | Do | Opomba (detajli na Matricula) |
|---|---|---|---|
| 01723 | 1. 1. 1675 | 31. 12. 1703 | details-643735 |
| 01724 | 18. 9. 1719 | 31. 12. 1725 | details-463860 |
| 01725 | 30. 4. 1726 | 25. 3. 1740 | details-463861 |
| 01726 | 28. 3. 1740 | 17. 3. 1756 | details-463862 |
| 01727 | 18. 3. 1756 | 28. 1. 1797 | details-463863 |
| 01728 | 3. 7. 1784 | 17. 9. 1795 | details-463864 |
| 01729 | 1. 1. 1797 | 31. 12. 1828 | details-463865 |
| 01730 | 1. 1. 1829 | 31. 12. 1847 | details-835303 — ⚠️ detajlni niz na strani navaja »Do datuma 31. december 1947« (kvirkus samega vira; tabelarični stolpec = 1829-1847) |
| 01731 | 1. 1. 1848 | 31. 12. 1870 | details-463867 |
| 04104 | 1. 1. 1871 | 31. 12. 1885 | details-561441 (v korpusu: P234/P235 krstna 1871–1874) |
| 04105 | 1. 1. 1886 | 31. 12. 1919 | details-561442 |

### Mrliške knjige (Sterbebuch) — 6

| Signatura | Od | Do | Opomba |
|---|---|---|---|
| 01732 | 1. 1. 1725 | 31. 12. 1768 | details-463868 |
| 01733 | 1. 1. 1728 | 31. 12. 1803 | details-463869 — Mrliška knjiga **Nemškega viteškega reda** (Deutscher Orden) |
| 01734 | 1. 1. 1771 | 31. 12. 1828 | details-463870 |
| 01735 | 1. 1. 1829 | 31. 12. 1856 | details-463871 |
| 04106 | 1. 1. 1857 | 31. 12. 1885 | details-561444 |
| 04894 | 1. 1. 1886 | 31. 12. 1924 | details-830777 (v korpusu: mrliška linija P179–P192, 1911–1924) |

### Poročne knjige (Trauungsbuch) — 5

| Signatura | Od | Do | Opomba |
|---|---|---|---|
| 04795 | 1. 1. 1669 | 31. 12. 1679 | details-830778 |
| 01736 | 1. 1. 1723 | 31. 12. 1770 | details-463872 |
| 01737 | 1. 1. 1771 | 31. 12. 1827 | details-463873 |
| **01738** | 1. 1. 1828 | 31. 12. 1873 | details-463874 — **knjiga trenutne linije NOTRANJOST-01738 (P256–P267)** |
| 04455 | 1. 1. 1873 | 31. 12. 1922 | details-580090 (v korpusu: P251+ poročna linija) |

URL vzorec zvezka: `https://data.matricula-online.eu/sl/slovenia/ljubljana/podzemelj/<signatura>/`

## Usklajevanje s korpusom (`src/data/atlas/parish.ts`, PARISH_BOOKS)

**1:1 ujemajo se vse 22 signatur, vrste in letnici** (krstne 01723–04105, mrliške
01732–04894, poročne 04795–04455). Korpusa ni treba popravljati. Edini odhodek:
detajlni »do 1947« za 01730 je kvirkus vira (zvezek se konča 1847; 1947 je naslov
fonda na Matricula) — v korpusu je pravilno 1829–1847.

## Popravek citatov `matice-podzemelj` (2. 12., PR #29)

Vseh 6 postaj življenja `matice-podzemelj` je navajalo **isto** knjigo — mrliško
01733 (1728–1803, »Nemški viteški red«) — in URL `/en/slovenia/ljubljana/` (državni
landing, ne zbirka). Citati razpršeni na pravilne vire po registeru zgoraj:

| Postaja | Nov vir | Signatura/URL |
|---|---|---|
| [1669] »prvi vpisi« | **poročna knjiga 04795** (1669–1679, najstarejša) | `…/sl/…/podzemelj/04795/` |
| [1728] »vzporedni mrliški zvezek viteškega reda« | mrliška **01733** (1728–1803) — edina pravilna | `…/sl/…/podzemelj/01733/` |
| [1669 → 1947], [1947], [digitalizacija], [danes] | **zbirka** (fond 22 knjig 1669–1947) | `…/sl/…/podzemelj/` |

Vsi URL-ji usklajeni na `/sl/` (po vzorcu, ki ga potrjuje fetch zgoraj). Vsebina
opisov ni spremenjena — popravljeni samo `sourceName`/`sourceUrl`.

## Popravki tabele v `research/griblje-web-viri-2026.md` §1

Tabela v kuriranem dokumentu je **delno rekonstruirana iz spletnih zadetkov** (kako
sama opozarja) in je ob dejanskem ogledu napačna na več mestih:

| Signatura | Dokument (napačno) | Dejanost (pravilno) |
|---|---|---|
| 01727 | 1757–1773 | **1756–1797** |
| 01728 | 1774–1790 | **1784–1795** |
| 01729 | 1791–1822 (+mrliške 1730–1796?) | **1797–1828** (mrliške so ločene knjige 01732/01733/01734) |
| 01730 | 1823–1847 | **1829–1847** |
| 01732 | krstna 1890–1902 | **mrliška 1725–1768** |
| 01733 | krstna 1903–1918 | **mrliška (viteški red) 1728–1803** |
| 01734 | krstna 1919–1935 | **mrliška 1771–1828** |
| 01735 | krstna 1936–1947 | **mrliška 1829–1856** |
| 01737 | poročna 1797?–1827 | **poročna 1771–1827** |
| »01739+ …« | mrliške/poročne/indeksi 18.–20. stol. | **ne obstaja**; kasnejše knjige = 04104/04105 (krstni), 04106/04894 (mrliške), 04795/04455 (poročne) |

**Sklep za fazo urejanja:** tabelo v kuriranem dokumentu zamenjati z zgornjim
registrov (ali kazati na to datoteko); `parish.ts` ostane nespremenjen.
