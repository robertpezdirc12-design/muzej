# Radio Odeon — plesi Bele krajine (lead REŠEN) + monografija o Niku Županiču (NOVO)

- **Pobrano:** 2. 12. 2026 · **Metoda:** web_search + fetch_page (obe strani
  uspešno; prva po treh poskusih — ključ je bil PRAVEN URL brez `-2`)
- **Status:** ✅ POBRANO — (1) lead iz datoteke 11 §A **REŠEN** (napačen URL v
  kuriranem dokumentu), (2) nov fakt integriran v `niko-zupanic` (PR #34).

## 1) »Slovenski ljudski plesi: Bela krajina (Adlešiči, Stari trg, Predgrad)«

- **URL (PRAVEN):** https://www.radio-odeon.com/novice/slovenski-ljudski-plesi-bela-krajina-adlesici-stari-trg-predgrad/
  — datoteka 11 in kurirani dokument sta imela URL s sufiksom **`-2`**, ki ne
  obstaja → zato dosedanji fetch-i niso uspeli.
- **Datum:** torka, 3. 3. 2020 ob 14:00 · **Vir prispevka:** RTV SLO.
- **Vsebina:** serija »Slovenski ljudski plesi« = **29 oddaj** v arhivu TS; tri
  so nastale s filmskih snemanj v Beli krajini. Plesi:
  - **Adlešiči:** Hruške, jabuke, slive, **Tribučko kolo**, Lipa moja gora zelena,
    Lepa Anka;
  - **Stari trg (ob Kolpi):** Ki za kolo, Dober večer stara majko, Majka čeru,
    Smiljaniče;
  - **Predgrad:** Most, Vrečo šivat.
  - Strokovno vodstvo **Mirko Ramovš**, filmski snemalec **Slavo Vajt**,
    režiserka **Marija Šeme Baričevič**.
- **PRAVEN RTVSLO arhiv:** https://4d.rtvslo.si/arhiv/plesne-oddaje-domaca-produkcija/**174675391**
  (oddaja »Plesne oddaje – domača produkcija«, 1. 3. 2020). Kurirani dokument je
  citiral **174584631** — to je Dnevnik 23. 12. 2018 o pritiskih podjetja
  Ascent Resources (ugotovitev datoteke 11 §B potrjena; popravek zgoraj).

### Povezava s korpusom (kontekst — BREZ integracije)

- **Predgrad** = največja vas Poljanske doline = središče **Poljcev** — po
  poročilu 1894–95 (Šopek, Etnolog 1937/39) je bilo Griblje »velika vas ob
  Kolpi« prav belokranjskih **Poljcev** (postaja `griblje-v-stevilkah` [1894–95]).
- **Tribučko kolo** = ples sosednje **Tribuče** (občini Adlešiči sta bili
  priključeni Griblje + Tribuče + Zuniči, komasacija 11. 9. 1933 — postaja v
  korpusu).
- Sklep: vir je **konteksten, ne nuj** (kako že datoteka 11) — v korpusu ni
  plesne/folklorne zgodbe, ki bi postaja naravno pripadala; izvirnik je
  dokumentiran tukaj.

## 2) »Iz Gribelj v svet: Ob 150-letnici rojstva Nika Zupaniča predstavili monografijo«

- **URL:** https://www.radio-odeon.com/novice/iz-gribelj-v-svet-ob-150-letnici-rojstva-nika-zupanica-predstavili-monografijo/
- **Datum:** sreda, 2. 12. 2026 ob 16:00 · **Avtor:** Božidar Flajšman · galerija 16 slik.
- **Fakti (1:1):**
  - V **Slovenskem etnografskem muzeju** obeležili 150-letnico rojstva prof. dr.
    Nika Županiča (1876–1961);
  - predstavljena **nova monografija: »Prof. dr. Niko Županič med jugoslovansko
    idejo in slovensko etnologijo«, avtor dr. Božidar Jezernik** (Založba
    Znanstvene založbe Filozofske fakultete — vodja **Jure Preglau**);
  - monografija odpira vprašanje, »zakaj je bil eden od utemeljiteljev slovenske
    etnologije sčasoma potisnjen na rob njenega zgodovinskega spomina«;
  - nagovorila: pomočnica direktorja SEM mag. **Maja Kostric Grubišić** in dekanja
    FF dr. **Mojca Schlamberger Brezar**; spregovorili: **Božidar Jezernik**,
    dr. **Rajko Muršič**, predstojnica OEKA dr. **Mateja Habinc**, **Jure
    Preglau**; povezovala: mag. **Eva Vrbnjak**;
  - »posebno simbolično noto je dogodku dala tudi **udeležba nekaterih
    Zupaničevih sovaščanov iz Gribelj**«;
  - potrditve (že v korpusu): rojen 1. 12. 1876 v Gribljah; prvi profesor
    etnologije na UL; prvi ravnatelj SEM; ustanovitelj revije Etnolog; pot
    Bela krajina → Dunaj/Beograd → Rim/Pariz/London.
- **Integracija (PR #34):** `niko-zupanic` + postaja **[2. december 2026]**,
  `stage=objava`, `evidence=dokumentirano` — MED [2026] (BMM digitalizacija) in
  [3. december 2026] (BMM razstava Metlika). Jezernik/monografija prej v
  korpusu ni bila (grep Jezernik = 0).

## 3) Lead NEOBIČAJNA VÉDENJA #38 — POBRAN (2. poskus, isti dan)

- **Odeon dogodek:** https://www.radio-odeon.com/koledar-dogodkov/neobicajna-vedenja-38-2-drugo-predavanje-ob-150-letnici-rojstva-dr-nika-zupanica/
  (2. 12. ob 18:00; »Vabljeni v Mestni muzej Črnomelj«; banner RIC BK).
- **Pravi organizator — RIC Bela krajina:**
  https://ric-belakrajina.si/sl/aktualno/neobicajna-vedenja-38-predavanji-ob-150-letnici-rojstva-dr-nika-zupanica/
  (objavljeno torka, 24. 11. 2026; **obe predavanji**, sredo 25. 11. in 2. 12.
  2026, ob 18. uri, **Mestni muzej Črnomelj**):
  - **25. 11. — dr. Božidar Jezernik:** življenje in delo Nika Županiča
    (1876–1961) — prvi profesor etnologije na UL, prvi ravnatelj SEM,
    ustanovitelj revije *Etnolog*, antropolog, raziskovalec etnogeneze,
    dejaven zagovornik jugoslovanske ideje; pot Bela krajina → Dunaj, Beograd,
    Rim, Pariz, London, Ljubljana; vprašanje, kako in zakaj je slovenska
    etnologija ustanovitelja potisnila na obrobje lastne zgodovine.
  - **2. 12. — dr. Rajko Muršič:** sodobna antropologija na Slovenskem v
    luči Županičevih nastavkov; preplet znanstvenega dela s političnim,
    strokovnim in družbenim; biografske/bibliografske točke; družbena
    odgovornost sodobnih antropoloških sintez.
- **Integracija (ta PR):** `niko-zupanic` + postaja **[25. november in 2.
  december 2026]** (`raziskava`), vir: RIC Bela krajina — pred [2. december
  2026] (SEM/monografija). Serija VÉDENJA prej v korpusu ni bila (grep = 0).
