# Požig Bojanje vasi 7. 8. 1942 — verifikacija lead-a #22/A1: DEJANSKO, a NE Griblje

- **Lead (issue #22, točka A1):** »Požig Bojanje vasi, 7. 8. 1942 (italijanska
  vojska: 41 hiš + 150 gospodarskih poslopij; begunci/dim = travma za Griblje)«
  — vir naveden kot griblje.netlify.app/zgodovina (**terciarno, »najprej
  preveriti«**).
- **Pobrano:** 2. 12. 2026 · **Metoda:** web_search (4 neodvisna vira) +
  fetch_page (griblje.netlify.app/zgodovina, celotna stran) + geokontrolla
- **Status:** ✅ VERIFIKACIJA KONČANA — **požig je DEJANSKO in dokumentiran,
  a ni gribeljski dogodek; integracija v korpus Griblje ZAVRNJENA (sklep).**

## 1) Kaj pravi terciarni vir (griblje.netlify.app/zgodovina)

> »Sosednja Bojanja vas je bila 7. avgusta 1942 skoraj popolnoma požgana s
> strani italijanske vojske (41 hiš in 150 gospodarskih poslopij). **Dim
> požgane sosednje vasi in begunci so bili za prebivalce Gribelj neposredna
> in travmatična izkušnja.**«

Stran je nedatirana »monografska študija« (slike tuji — zgodovina.si), torej
terciarnega ranga; trditev o »sosednosti« in gribeljski travmi ni nobarila.

## 2) Geokok — Bojanja vas NI sosedinja Gribelj (trditev netlify = zmotna)

| | Bojanja vas | Griblje |
|---|---|---|
| Občina | **Metlika** | **Črnomelj** |
| Koordinate | 45°41′41″N 15°19′41″E | ≈45°33′N 15°13′E |
| Razdalja | — | **≈17 km južno-jugozahodno** |
| Župnija | **Podzemelj? NE — farna Radovica** | Podzemelj |
| Krajevna cerkev | sv. Marjeta (18. st., barok) | sv. Vid (EŠD 2122) |

Bojanja vas je vas ob meji s Hrvaško **nad Metliko** (Poštar 8331; nem.
*Bojansdorf*; Wikipedija/Geopedia). Dim iz goreče vasi z 407 m nadmorske
višine **ni bil vid niti slišal** v Gribljah, begunci pa so po Zavezi tekli
**v Metliko**, ne v Griblje. Povezava »travma za Griblje« = **izmišljanje
terciarnega vira**; ni je ni v enem primerarnem viru.

## 3) Dejanje samo je resnično in dobro dokumentirano (4 neodvisni viri)

- **Kamra.si** (vir: Arhiv ZZB Metlika): »V jutranjih urah **7. 8. 1942** je
  italijanska vojska **iz postojanke v bližnjih Radatovičih** vdrla v vas in
  jo skoraj celo požgala. Požganih je bilo **41 hiš s 150-timi gospodarskimi
  poslopji**. Plameni so uničili tudi vse orodje in živež.« Pomnik požgane
  vasi: zamisel **Milan Bajec**, skulptura iz starega orožja **Tone Svetina**,
  odkrit **22. 7. 1977** + plošča z imeni padlih borcev. (Opomba: Kamra
  navaja »30. 6. 1941« 14 prostovoljcev v Belokranjskem odreda — Polič pravi
  »14 fantov, nedelja **14. 6. 1942**«; verjetno tiskovna napaka pri Kamri,
  vzročna veriaga usklajena spodaj.)
- **Vogrič, *Boj Belokranjcev* (1973), str. 203** (prek Družine, 11. 11. 2025):
  »Zaradi povračilnih akcij so Italijani **jeseni 1942** požgali Bojanjo vas
  (**46 hiš** z vsemi gospodarskimi poslopji, **živino so odgnali**).«
- **Ferdo Godina** (prek Zaveze): požgana **7. avgusta 1942**; »tistega dne
  zgorelo **159 poslopij**; bilo je **62 številk in samo 6 jih je po naključju
  ostalo**«; **podružna cerkvica sv. Marjete je ostala** (kasneje »mitinge«);
  »Italijani so bili razdraženi zaradi odhoda domačih fantov k partizanom.«
- **Zaveza, situacijsko poročilo 22. 8. 1942** (kontekst): italijanska
  ofenziva od 15. 7. 1942 (60–70 tisoč vojakov), »požganih preko 800 kmečkih
  domov in blizu 2000 gospodarskih poslopij«.
- **Vzročna veriga (Zaveza + Polič, *Belokranjski odred*, str. 206):** junija
  1942 iz Bojanje vasi odide **14 fantov k partizanom** (Lojze Babič, Janez
  Matašič — kasneje izseljenca v Kanadi) → italijanska kaznovalna akcija
  7. 8. 1942.
- **Radio Odeon** (2022, 80-letnica): »leta 1942 italijanska vojska iz
  obmejne postojanke v bližnjih Radatovićih vdrla v Bojanjo vas in jo skoraj
  celo požgala« — potrjuje postojanko Radatoviči.

## 4) Sklep za korpus

1. **Ne integriram** požiga kot gribeljskega dogodek — vir zanesljivo izključi
   vez na Griblje (geografija + župnija + smer begunskega gibanja).
2. Korpus je **čist**: grep `Božja|Bojanje|požig` → 0 zadetkov (zmotna trditev
   se ni razširila v `extra.json`).
3. Tercierni netlify vir označiti kot **nematerialno vir** (zmotovalne
   trditve): dodati opombo v pobire, če bo kdaj potrpebna revizija.
4. Podatek je koristen **le** kot kontekst Bele krajine 1942 (npr. za
   razširitev konteksta `uskoki-in-vojna-krajina`/`zaseda-1941`, če bi kdaj
   želeli belokranjski okvirc — TRENUTNO NE, sklep: brez integracije).

## 5) Povezani statusi (#22, točka A3)

»11 padlih + 2 talca = 13 žrtev« — **že v korpusu**: `spomenik-padlim`
[1941–1945] »vojna iz vasi vzame trinajst ljudi: enajst padlih borcev in dve
žrtvi fašističnega nasilja« (vir: Kamra/Črnomeljska knjižnica, EŠD 19326).
Netlifyjeva različica (11 partizanskih borcev + 2 talca) se numeralno ujema —
brez sprememb.
