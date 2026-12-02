# Nedosegljivi in odprti viri (stanje: 2. 12. 2026)

Vir: `research/griblje-web-viri-2026.md` + issue #15. Seznam tistega, kar tokrat NI
bilo mogoče pobrati — z razlogom in predlogom naslednjega koraka.

## A. Tehnično nedosegljivo prek fetch orodja

| Vir | URL | Težava | Predlog |
|---|---|---|---|
| NŠAL — matične knjige in statusi animarum | https://nadskofija-ljubljana.si/nadskofija/nadskofijski-arhiv-ljubljana/maticne-knjige-in-statusi-animarum/ | fetch ni uspel **2×** (2. 12.) — stran mogoče blokira botom/down | poskusiti z brskalnikom/proxy; vsebini se ni dalo preveriti |
| dLib.si — iskanje »Griblje« | https://www.dlib.si/results/?query=%27keywords%3dGriblje%27&pageSize=25 | HTTP 500 (JS aplikacija) | dLib API (ali brskalnik); nato: Sapač 2010 gradova Črnomelj/Metlika |
| eid.gov.si — RNPD enoti | https://ised.gov.si/#!/enota/10094 , #!/enota/2122 | JS aplikacija (#! routing ni fetch-abilen) | javnipodatki.si zrcalo je POBRANO (datoteka 06); celotne varstvene dokumente/pogoje preveriti na eid |
| COBISS/NUK katalog (globoka bibliografija) | https://plus.cobiss.net/cobiss/si/sl/bib/search?q=Griblje+… | JS aplikacija; osnovni zadetki so pobrani prek iskanja (datoteka 05) | COBISS API/brskalnik za celoten seznam |
| KLD Dravske banovine 1937 (geslo Griblje) | https://www.sistory.si/cdn/publikacije/1-1000/762/1937_Krajevni_leksikon_dravske_banovine.pdf | PDF cele leksikonske knjige; orodje obdela samo prvih 30 strani (črko A–…), geslo G ni dosegljivo | targetirano PDF orodje/ročno branje; nato citat + stran v korpus |
| fliphtml5 rokopisi (ROKOPIS_1/2, letak 1972) | https://online.fliphtml5.com/liyxu/ROKOPIS_1/ … | flipbook JS — besedilo ni fetch-abilo | BMM (belokranjski.muzej@guest.arnes.si) za digitalizirane PDF-je |
| Radio Odeon — Slovenski ljudski plesi | ~~…predgrad-2/~~ **PRAVEN URL: …/predgrad/** (brez `-2`) | ~~fetch ni uspel~~ ✅ **REŠENO 2. 12. (3. poskus, pravi URL)** — vsebina v datoteki 18; RTVSLO popravek spodaj | datoteka 18; konteksten, ne nuj (brez integracije) |

## B. Neveljavne/preusmerjene povezave (ugotovljene ob pobiranju)

| Vir v dokumentu | Ugotovitev |
|---|---|
| RTVSLO arhiv 174584631 »Slovenski ljudski plesi: Bela Krajina« | Povezava je neutemeljena — dejanska vsebina: **Dnevnik, 23. 12. 2018, »Pritiski podjetja Ascent Resources«** (2 min). **POPRAVEK 2. 12. (datoteka 18): pravi arhiv = 174675391 »Plesne oddaje – domača produkcija« (1. 3. 2020).** |
| Župnija Podzemelj — https://zupnija-podzemelj.rkc.si/ | **Ne obstaja več** — preusmerja na katoliska-cerkev.si (nationalni portal). Pravi vir = Matricula (datoteka 01) + NŠAL (zgoraj). |

## C. Issue #15 (VIRI — pridobitev)

- **SI AS 749** — davčni vpisniki 1851–1853 (ARS): **ni digitaliziran** (kako je
  že v issueju) → fizični ogled/kopija v ARS čitalnici; spletno ni kaj pobrati.
- **SI AS 1138** — katastrski načrt 1952: TO_COLLECT — preveriti ARS/fond + GURS
  (zgodovinski načrti); spletnih digitalnih kopij v pobirih ni bilo.
- Statusi animarum (SA) župnije Podzemelj: so v čitalnici NŠAL (kako potrjuje
  dokument §2) — za Griblje relevantni SA bi bili za ogled pri NŠAL.

## D. Po pobirih ostajajo odprti (kurirani dokument §6)

- §6.2 Celoten prepis s23 (01738, Pag. 43/44) — to NI spletno pobiranje, ampak
  paleografsko delo na skenih (P267 transcript draft že v teku; ročna potrditev
  issue #12).
- §6.5 Belokranjski muzej — inventarne knjige/fototeka/etnološke mape za Griblje:
  javna iskalnik ni na voljo; Zapuščina N. Županiča je popisana (datoteka 04),
  ostalo poizvedati muzejsko.
- §6.7 ARS — urbarji, franciscejski kataster: fondsi/signed; za ATLAS 1825 korektno
  vira nista spletno dosegljiva (glej tudi issue #13).
