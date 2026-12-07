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
| `p271-griblje-mrlici-1to1.md` | Mrliči 1:1: **1375 vpisov** (01734, 01735, 04106), z zaključnim QA in preverbo 01735 (P1166–P1169) |
| `p272-griblje-mrlici-register.csv` | Strojno berljiv register mrličev (generator `p272_build_mrlici_csv.py`) |
| `p273-griblje-mrlici-hise-casovnica.md` / `p273-griblje-mrlici-kazalo.md` | Mrliči po hišah kronološko in kazalo priimkov pokojnih (generator `p273_build_mrlici_derived.py`) |
| `p274-griblje-mrlici-negotova-branja.md` | Pregled negotovih branj [~] pri mrličih po knjigah in poljih (generator `p274_build_mrlici_negotova.py`) |
| `p275-griblje-hise-vse-serije.md` | Združena tabela hiš čez krste, poroke in mrliče (generator `p275_build_skupno_hise.py`) |

Zaključni QA obeh serij je dokumentiran v `p267-pilot-notes.md` (krsti §437, mrliči §585–§599); po njem sta števili 1586 in 1374 potrjeni.

---

## Spletni muzej (integracija P1051–P1156)

Vsi zgornji prepisi so zdaj objavljeni tudi v spletnem muzeju (zavihek **Matrike** → odsek »Polni prepis matrik Gribelj 1797–1885«, dopolnjeno v zavihku **Hiše**). Dolgi odsek ima pod uvodom navigacijsko kazalo enajstih pododsekov (tudi Letni potek) z gladkim pomikom do sidrnih naslovov, na koncu brskalnika pa gumba »Na vrh brskalnika« in »Nazaj na kazalo pododsekov«:

- povzetek serij s klikljivimi števnimi karticami z deleži vseh vpisov (kartica hiš navede hiše v vseh treh serijah) in števci po knjigah z deleži serij in žetonom poročnega registra (klik odpre vpise), vpisi po desetletjih in mesecih z vsotami in deleži serij (klik na oznako za vse serije ali stolpec za izbrano serijo), letni grafikon 1797–1885 s krsti, porokami (1828–1873) in mrliči (klik na leto filtrira vpise),
- demografski pregled mrličev (starostne skupine z deleži in spol po desetletjih s seštevno vrstico ter vsotami desetletij in skupno vsoto — stolpci in celice so klikljivi do zapisov) — opis prepisov, ne rekonstrukcija prebivalstva,
- izvor zakoncev pri porokah (koliko vpisov ima gribljevsko hišno številko ženina/neveste; kartici »oboje iz Gribelj« in »brez obeh« ter desetletni žetoni so klikljivi, kartice in žetoni pa pokažejo tudi deleže porok),
- zanimivosti iz prepisov (vse klikljive do zapisov): najstarejši pokojni, omembe Cholera in Blattern po letih in skupaj, trojni mrliški zapis (Stukler 1836), dvojni krsti isti dan istemu paru,
- kazalo krstnih imen otrok (oblike dobesedno, brez združevanja; vsaka oblika z deležem krstov z imenom) in kazali priimkov pokojnih ter očetov (klik na priimek filtrira zapise; vsaka oblika z deležem vpisov svojega kazala; gumba prikažeta vse oblike — 75 imen, 254 + 271 priimkov),
- tabela 82 hiš skozi tri serije (sortiranje po številki, številu omemb ali prvem letu omembe; filter »samo v vseh treh serijah«; povzetek in vsote prikazanega izbora; gumb »vpisi« odpre zapise hiše); v zavihku Hiše ima tabela protokola 1825 stolpec omemb v matrikah 1797–1885 (prekrivanje številk 62 od 82; klik na štetje odpre zapise hiše — enaka številka ne pomeni iste stavbe/rodbine),
- pregled negotovih branj `[~]` po serijah in poljih z deleži vpisov serije pri vsakem polju (gumb »prikaži v brskalniku« pri vsaki seriji),
- **brskalnik vseh 3202 vpisov** s filtri (serija, leto, desetletje, mesec, starostna skupina in spol ob smrti, hiša, knjiga, samo negotova branja `[~]`, samo brez hišne številke, samo dvojni krsti isti dan, samo oba zakonca iz Gribelj, besedilo), žetoni aktivnih filtrov in gumbom »počisti vse filtre«, razčlenitvijo zadetkov po serijah z obdobjem zadetkov in deležem vseh vpisov, sortiranjem (starejši/novejši najprej) in gumboma »Prikaži več«/»Prikaži vse«, oznakami `[~]`, »dvojni krst«, »oba iz Gribelj« ter starostjo in spolom ob mrliških zapisih in mesecem ob vseh zapisih, povezavo na izvirni sken na Matricula Online ter izvozom izbora v CSV (stolpci tudi mesec, starostna skupina, spol, dvojni krst, oba iz Gribelj, negotovo; ime datoteke odraža aktivne filtre). Vanj vodijo kliki iz vseh agregatov zgoraj (knjige, leta, desetletja, meseci, demografija, poroke, hiše, priimki, imena, negotova branja, zanimivosti), vsak posamezen zapis pa je izhodišče za filtriranje po seriji, letu, hiši, knjigi, negotovih branjih in dvojnih krstih.

Podatke za spletno objavo generira `scripts/p1051_build_parish_full.py` iz registrov CSV (izhod: `src/data/atlas/parish-full-1797.ts` in `parish-full-records.ts`); skladnost številk preverjata kontrola `qa-p1051` v `src/lib/qa-parish-full.ts` (del nabora 263 kontrol QA) in neodvisna skripta `scripts/p1065_verify_parish_full.py` (42 kontrol neposredno iz CSV, brez uvoza generatorja; teče tudi v CI kot opravilo `parish-verifier` v `build-check.yml`).
