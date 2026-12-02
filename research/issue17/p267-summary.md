# P267 — zaključni povzetek serije (2. 12. 2026)

**Kaj je P267:** prepis in katalogizacija poročnih vpisov iz matične knjige (skeni
s23–s61) z metodo: grobi prepis vsakega skena v `p267-sNN-facts.json` → programska
ekstrakcija parov (naselje, hišna številka) v `p267-houses-catalog.md` → ciljni
1:1 paleografski passi za odprta vprašanja (X-OPEN) v `p267-pilot-notes.md` (§1–§47).

## Obseg (preverjeno, P275)

| Del | Skeni | Vrstice | Leta | Folio | Pari (ekstrakcija) | Unikatni v katalogu |
|---|---|---|---|---|---|---|
| A: pilot + s25–s37 | 15 | 125 | 1839–1845 | — | 238 | 187 |
| B: s38–s49 | 12 | 102 | 1845–1850 | 71–94 | 179 | 159 |
| C: s50–s61 | 12 | 109 | 1851–1856 | 95–118 | 198 | 142 |
| **Skupaj** | **39** | **336** | **1839–1856** | | **615** | **488** |

## Razmejitev do prejšnjih faz iste knjige (revizija P290)

Knjiga 01738 (Podzemelj, poroke 1828–1873) je bila v repoju obdelovana že pred P267
— **P267 ne podvaja** teh faz; pokritost je verižna:

| Faza | Skeni | Obdobje |
|---|---|---|
| P258 in prej | …–s10 | …–1833 |
| P259 | s11–s13 | 1833–1834 |
| P260 | s14–s16 | 1834–1836 |
| P261 | s17 | 1836–1837 |
| P262 | s18 | 1837 |
| P263 (+ P264 s20, P265 s21, P266 s22) | s19–s23 | 1837–1839 |
| **P267 pilot** | **s23–s24** | **1839–1840 (namerna ponovna 1:1 potrditev pilota; navzkrižna kontinuiteta s P266 je v pilot-facts izrecno zabeležena)** |
| P267 | s25–s61 | 1840–1856 |

Edino prekrivanje je torej **s23 (pilot)** — namerno in dokumentirano, ne podvajanje.
Skenov s62+ (slike 0062–0147, 1856–1873) v repoju **ni** (preverjeno po imenih in
vsebini, P290); poznejše datoteke `parish-marriage-1873-*` (04455) so **naslednja knjiga**, ne dvojnik.

## Razrešena krajevna imena (1:1 passi, P276–P284)

| Grobo branje | Razrešitev | Dokaz |
|---|---|---|
| Prstli? / Pristaj / Pristaja | **Prilosje = Priložje** (obč. Metlika) | s37 »Prilosje«; s57 deljeno »Prilo-/sje« |
| Krafing? | **Krasinz = Krasinec** (obč. Metlika) | s35 črko za črko »Krasinz« |
| M?lling (podnapisi) | **Möttling = Metlika** | s56 podnapis »Möttling« + zunanji vir |
| Primošt? | **Primostek** | s37 nevestin kraj berljiv |
| Gruble/Grubli?/Grubi? | Griblje (»Grüblen«) | večkrat berljivo v izrezih |

Priložje po združitvi treh branj: **33 hišnih številk** v uniji delov A+B+C;
hiši 28 in 30 se pojavita v vseh treh obdobjih (a brez potrjene rodovne kontinuitete, P285).

## Odprto (z merili za razrešitev)

| Postavka | Stanje | Kaj manjka |
|---|---|---|
| Prunf…? (prej Prunfing?/Prvn?l?) | skelet potrjen, eno naselje verjetno, identiteta neznana | seznam nemških oblik franciscejskega katastra (okraj Möttling) |
| Zablna? → »Duben…zij« | skelet popravljen, identiteta neznana | berljiv primerek / vzporedni vir |
| ZALAR? (priimek, ≥6 pojav) | skelet dokumentiran; kandidati Zalar?/Kozar?/Žagar? | večja ločljivost skena ali krstne knjige iste župnije |
| Pf?r?…? (~34/109 ženinov) | sum sistematičnega branja; NE rodbinska nit | en berljiv primerek s potrjeno vrstico |
| hišne/družine posamezno | poročna knjiga ne dokaže kontinuitete hiš | krstne/mrliške knjige iste župnije |

## Metodne ugotovitve (veljajo za naprej)

1. Vrstični izrezi `p267-work/sNN_L_rN.jpg` so mestoma zamaknjeni za ±1 vrstico
   (§40, §41, §47) — zoome vedno potrdi po imenu + starosti, ali delaj iz izvirnih
   skenov `sNN.jpg` (2114–2126 × 1500).
2. Groba branja krajev se zaradi kurenta drobijo v navidez različne oblike
   (»-losje« → »-stli/-staj«; »Krasinz« → »Krafing«) — združevanje šele po zoomu.
3. Skeni 1500 px so meja: kar ni berljivo v 3–4× zoomu, ostane X-OPEN z
   zabeleženim skeletom; ugibanja se ne vpisujejo v facts.
4. matricula-online je TRAJNO blokirana; večje ločljivosti ni na voljo.

## Datoteke

- `p267-pilot-facts.json`, `p267-s25…s61-facts.json` — vir resnice (grobi prepisi, [~] = negotovo)
- `p267-houses-catalog.md` — katalog hišnih številk (indeks, ne nadomestek facts)
- `p267-pilot-notes.md` — dnevnik §1–§47 (sken za skenom + vsi 1:1 passi z dokazi)
- `p267-work/` — skeni in vrstični izrezi (820 datotek)
- ta povzetek: `p267-summary.md`

Commits: P267–P289 na veji `arena/a9760a4b-muzej` (PR #63).

**Vir in nadaljevanje:** župnija Podzemelj, poročna knjiga 1828–1873 (matricula 01738),
147 slik; lokalno prenešeno do s61 (1856). Slik 0062–0147 (~1856–1873) ni mogoče
prenesti — matricula-online je iz tega okolja TRAJNO blokirana (glej notes §48).
