# Moja Dolenjska — gasilski kombi PGD Griblje (dar dr. Brinca) + rojstni datum

- **URL (izvirnik):** https://moja-dolenjska.si/velika-pridobitev-za-pgd-griblje/
  (Moja Dolenjska, **14. 11. 2026, 9:27**, 2 min branja)
- **Ponatisi:** nova24tv.si (preverjeno chunk 0 — polno besedilo + biografija),
  radio.brezice.eu (krajša različica; **to je bil izvirni lead** iz segmenta
  Dolenjskega lista — »nov gasilski kombi PGD Griblje, dar dr. Brinca«).
- **Pobrano:** 2. 12. 2026 · **Metoda:** web_search + fetch_page (nova24tv, chunk 0)
- **Status:** ✅ POBRANO — **lead »radio.brezice.eu kombi« REŠEN** (vir najden +
  verificirano polno besedilo).

## Dejstva (1:1 iz članka)

### Kombi (novica)
- **Prispel je nov gasilski kombi** — »včeraj« = **13. 11. 2026**, okoli **17:30**
  (posnetek KS predsednice **Rome Husič**; vozilo **Toyota Proace Verso**).
- Nakup je omogočil **dr. Franc Brinc** (»veliki gribeljski dobrotnik«).
- PGD Griblje: »Pa smo le dočakali. Novo moštveno vozilo. **Potem še nadgradnja**
  in bo v celoti opremljeno vozilo.« (torej: zdaj moštveno, nadgradnja sledi).
- **Romana Husič** (KS): »Takšna dejanja dokazujejo, kako veliko lahko naredi
  človek, ki ima rad svoj domači kraj in ljudi v njem… Naj vam novi kombi dobro
  služi in naj vas vedno varno pripelje domov.«
- **Valči Plut** (domačin): »Bravo, čestitke vsem, ki ste sodelovali pri pridobitvi
  te pomembne pridobitve za našo KS. Prisrčna hvala donatorju.«

### PGD Griblje (stanje 2026)
- Priprava na **stoletnico 2027**.
- Oprema: vozilo **GVC s 700 litri vode**, **16 dihalnih aparatov**, okoli
  **140 članov** (od tega **18 operativnih**).
- Kombi je bil med željami, ki so ga želeli uresničiti ob jubileju.
- Poveljnik **Matija Štrucelj** (maja 2026): rojak dr. Brinc je v zadnjih štirih
  letih doniral **več deset tisoč evrov**; uredili operativno sobo, zamenjali
  streho + izolacijo, prenovili gasilski dom.

### Biografija dr. Franc Brinca (NOVO — rojstni datum)
- **Rojen 8. aprila 1935 v Gribljah** — konkreten datum (korpus je imel ~1935).
  Skladno z »91. rojstni dan« (april 2026, DL) in »89-letni« (september 2024).
- Slovenski **pravnik, kriminolog in penolog**; diplomiral/magistriral/doktoriral
  na **Pravni fakulteti UL**; raziskovalec na **Inštitutu za kriminologijo PF**;
  **izredni profesor** za kriminologijo.
- Kljub livingu v Ljubljani tesno povezan z rodnimi Gribljami; v zadnjih letih
  **> 200.000 € za šolo, gasilce, športno društvo, KS, javno razsvetljavo, ceste
  in obnovo cerkve**; »krajani ga imenujejo za velikega dobrotnika in mecena
  Gribelj.«
- **April 2026** (ob 91. rojstnem dnevu): spominska plošča na podružnični šoli
  (potrjuje obstoječo postajo `franc-brinc` [10. april → junij 2026]).

## Integracija v korpus (2. 12., ta PR)

- **`pgd-griblje-1927`**: nova postaja **[13. november 2026]** — kombi (Toyota
  Proace Verso, dar Brinca, stoletnica 2027; GVC 700 L / 16 DA / ~140 članov /
  18 operativnih; poveljnik Štrucelj; citati Husič/Plut/PGD). Vir: Moja Dolenjska.
- **`franc-brinc`**: nova postaja **[8. april 1935]** (rojstvo, `stage=nastanek`)
  — rojstvo v Gribljah + vez na rojinski kraj. Vir: isti članek (biografija).
- Obe postaji: `evidence=dokumentirano`, `sourceName=Moja Dolenjska (14. 11. 2026)`.

## Opomba o viru

»radio.brezice.eu« iz izvirnega lead-a je **pravi vir** (lokalni radio), a je
različica krajša; polno besedilo z biografijo in PGD podatki je na **Moja
Dolenjska** (izvirnik) in **nova24tv** (ponatis). Citiran je izvirnik
(moja-dolenjska.si). Vse tri ponavljajo isto vsebino → skladno.

## Negative result: iskanje Odeon »Brinc« (2. 12. 2026, zaključeno)

- Iskanje `radio-odeon.com/iskanje/?q=Brinc` (3 strani; prebrani chunki 0–2):
  **ni članka o Francu Brincu iz Gribelj**. Zadeti so: Uroš Brinc (kolesar KK
  Metliška črnina — dirke 2016), Katja Brinc (cvetličarna Brinc, Metlika),
  Danijel Brinc (učenec, tehnika), Matic Brinc (podpredsednik KUD Plac).
- **Sklep:**vir za `franc-brinc` ostaja Moja Dolenjska (rojstvo 8. 4. 1935) +
  Dolenjski list (plošča/spomini, datoteka 13). Lead ZAPRT brez nova vsebina.
