#!/usr/bin/env python3
"""Iz registra p272 (mrlici) zgradi:
- p273-griblje-mrlici-hise-casovnica.md  (mrlici po hisah, kronolosko)
- p273-griblje-mrlici-kazalo.md         (kazalo priimkov pokojnih, oblike dobesedno)
Priimki se stejejo tako, kot so zapisani (brez zdruzevanja oblik, brez sklepov)."""
import csv, re, collections, pathlib
BASE = pathlib.Path(__file__).parent
rows = list(csv.DictReader(open(BASE/'p272-griblje-mrlici-register.csv', encoding='utf-8')))
def ykey(r):
    m = re.search(r'(17|18)\d\d', r['datum']); return int(m.group(0)) if m else 9999
rows.sort(key=ykey)
# --- casovnica his ---
houses = collections.defaultdict(list); nohouse=[]
for r in rows:
    (houses[r['hisa']].append(r) if r['hisa'].isdigit() else nohouse.append(r))
out = ["# Griblje — časovnica hiš: mrliči po hišah 1797–1885 (muzej Gribelj)", "",
"Za vsako gribljsko hišno številko so kronološko navedeni vsi mrliči iz mrliških knjig župnije Podzemelj (01734, 01735, 04106; Matricula Online), pri katerih je vpisana ta hiša. Imena so prepisana, kot so zapisana v viru (prepis `p271-griblje-mrlici-1to1.md`, register `p272-griblje-mrlici-register.csv`); negotova branja [~]. Omemba iste hiše skozi desetletja sama po sebi ne dokazuje sorodstva ali neprekinjenega bivanja iste rodbine — gre za prepis vira, brez rodoslovnih sklepov.", "",
f"Skupaj {len(rows)} vpisov; {len(houses)} različnih hišnih številk; {len(nohouse)} vpisov je brez berljive hišne številke (navedeni na koncu).", ""]
for h in sorted(houses, key=lambda x: int(x)):
    out.append(f"## Hiša {h} ({len(houses[h])})"); out.append("")
    for r in houses[h]:
        out.append(f"- {r['datum']} — {r['pokojni']} ({r['spol']}, {r['starost']}) [{r['knjiga']} {r['slika']}]")
    out.append("")
if nohouse:
    out.append(f"## Brez hišne številke ({len(nohouse)})"); out.append("")
    for r in nohouse: out.append(f"- {r['datum']} — {r['pokojni']} ({r['spol']}, {r['starost']}) [{r['knjiga']} {r['slika']}]")
    out.append("")
(BASE/'p273-griblje-mrlici-hise-casovnica.md').write_text("\n".join(out), encoding='utf-8')
# --- kazalo priimkov ---
def surname(name):
    n = re.sub(r'\[~\]|\[priimek ~\]|\[ime ~\]', '', name)
    n = re.sub(r'\(.*?\)', '', n).replace('**','').strip(' .;')
    p = n.split()
    return p[-1] if len(p) >= 2 else None
idx = collections.defaultdict(list)
for r in rows:
    s = surname(r['pokojni'])
    if s: idx[s].append(r)
out = ["# Griblje — mrliči 1797–1885: kazalo priimkov pokojnih", "",
"Izpeljano programsko iz registra `p272-griblje-mrlici-register.csv` (prepis `p271-griblje-mrlici-1to1.md`, skripta `p273_build_mrlici_derived.py`).", "",
"**Metodologija:** priimki so šteti **tako, kot so zapisani** — različne oblike (npr. Brinz/Brine, Krishan/Križan, Pesdirz/Peddirz/Pedvirz/Pezdirc) **niso združene** in iz štetja ne sledi noben sklep o istovetnosti oseb ali družin. Šteje se priimek pokojnega, kot je zapisan v stolpcu z imenom; pri otrocih brez zapisanega priimka (»sin/hči …«) vpis v kazalu ni štet. Negotova branja [~] so ohranjena.", "",
f"Skupaj {len(rows)} vpisov; v kazalu {sum(len(v) for v in idx.values())} vpisov pod {len(idx)} zapisi priimkov.", ""]
for s in sorted(idx, key=lambda x: (-len(idx[x]), x.lower())):
    v = idx[s]
    leta = [ykey(r) for r in v]
    out.append(f"- **{s}** — {len(v)}× ({min(leta)}–{max(leta)})")
out.append("")
(BASE/'p273-griblje-mrlici-kazalo.md').write_text("\n".join(out), encoding='utf-8')
print('hise:', len(houses), 'brez hise:', len(nohouse), 'priimkov:', len(idx), 'v kazalu:', sum(len(v) for v in idx.values()))
