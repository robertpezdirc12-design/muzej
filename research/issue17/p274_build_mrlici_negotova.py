#!/usr/bin/env python3
"""Iz registra p272 zgradi p274-griblje-mrlici-negotova-branja.md:
pregled vrstic z oznako [~] po knjigah in po poljih (delovni pripomocek, prepisa ne spreminja)."""
import csv, re, collections, pathlib
BASE = pathlib.Path(__file__).parent
rows = list(csv.DictReader(open(BASE/'p272-griblje-mrlici-register.csv', encoding='utf-8')))
FIELDS = [('datum','datum'),('pokojni','ime/priimek'),('hisa','hisa'),('spol','spol'),('starost','starost'),('vzrok_opomba','vzrok/opomba')]
unc = [r for r in rows if any('[~]' in (r[k] or '') for k,_ in FIELDS)]
bybook = collections.Counter(r['knjiga'] for r in unc)
totbook = collections.Counter(r['knjiga'] for r in rows)
byfield = {label: sum(1 for r in rows if '[~]' in (r[k] or '')) for k,label in FIELDS}
out = ["# Griblje — mrliči: pregled negotovih branj [~] (P1048)", "",
"Pregled je izpeljan iz registra `p272-griblje-mrlici-register.csv` (prepis `p271-griblje-mrlici-1to1.md`, skripta `p274_build_mrlici_negotova.py`). Znak [~] v prepisu pomeni, da branja iz slike ni bilo mogoče zanesljivo razbrati. Seznam **ne spreminja prepisa** — je delovni pripomoček za morebitno poznejšo preverbo na povečanih izrezih slik (`death-work/<knjiga>/bNNN.jpg`).", "",
"Opomba: obseg 1845–1856 (knjiga 01735, slike b086–b143) je bil v zaključnem QA že v celoti ponovno pregledan (§587–§599); tamkajšnje oznake [~] pri priimkih in vzrokih so po ponovnem branju zavestno ohranjene, ker kurziva ni enoznačna.", "",
f"## Obseg negotovih branj po knjigah", "",
"| Knjiga | Vseh vpisov | Z [~] | Delež |", "|---|---:|---:|---:|"]
for b in sorted(totbook): out.append(f"| {b} | {totbook[b]} | {bybook.get(b,0)} | {bybook.get(b,0)/totbook[b]:.0%} |")
out += ["", f"Skupaj: {len(unc)} od {len(rows)} vpisov ima vsaj eno oznako [~]. Največ jih je pri vzroku smrti (798) — nemški kurzivni nazivi bolezni so pogosto le delno berljivi; pri imenu/priimku je negotovih 229 vrstic.", "", "Datumskih [~] je le še 5 in so vse vsebinsko utemeljene (ostanejo): 01734 b162 (10. 3. 1822) in b173 (3. 5. 1826) ter 04106 b183 (1. 6. 1882) — dan/mesec v viru negotov; 04106 b059 (1866) in b084 (1870) — mrtvorojena otroka, v viru zapisan samo datum pokopa.", "", "## Negotova branja po poljih", "", "| Polje | Vrstic z [~] |", "|---|---:|"]
for _,label in FIELDS: out.append(f"| {label} | {byfield[label]} |")
out += ["", "## Vrstice z negotovim priimkom ali imenom (izsek, prvih 100)", ""]
cnt=0
for r in unc:
    if '[~]' in r['pokojni'] and cnt<100:
        out.append(f"- {r['datum']} — {r['pokojni']} (h. {r['hisa'] or '—'}) [{r['knjiga']} {r['slika']}]"); cnt+=1
out.append("")
(BASE/'p274-griblje-mrlici-negotova-branja.md').write_text("\n".join(out), encoding='utf-8')
print('negotovih:', len(unc), dict(bybook), byfield)
