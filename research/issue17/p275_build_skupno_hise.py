#!/usr/bin/env python3
"""Zdruzen pregled his cez vse tri serije (krsti p269, poroke p267-register, mrlici p272).
Steje omembe hisnih stevilk v registrih; brez rodoslovnih sklepov."""
import csv, collections, pathlib
BASE = pathlib.Path(__file__).parent
kr = list(csv.DictReader(open(BASE/'p269-griblje-krsti-register.csv', encoding='utf-8')))
mr = list(csv.DictReader(open(BASE/'p272-griblje-mrlici-register.csv', encoding='utf-8')))
po = list(csv.DictReader(open(BASE/'p267-griblje-register.csv', encoding='utf-8')))
ck = collections.Counter(r['hisa'] for r in kr if r['hisa'].isdigit())
cm = collections.Counter(r['hisa'] for r in mr if r['hisa'].isdigit())
cp = collections.Counter()
for r in po:
    for k in ('zenin_hisa_griblje','nevesta_hisa_griblje'):
        if (r[k] or '').isdigit(): cp[r[k]] += 1
houses = sorted(set(ck)|set(cm)|set(cp), key=lambda x: int(x))
out = ["# Griblje — hiše skozi vse tri matične serije (krsti, poroke, mrliči)", "",
"Izpeljano programsko iz registrov `p269-griblje-krsti-register.csv` (krsti 1797–1885), `p267-griblje-register.csv` (poroke 1828–1873; število = omembe hiše pri ženinu ali nevesti iz Gribelj) in `p272-griblje-mrlici-register.csv` (mrliči 1797–1885), skripta `p275_build_skupno_hise.py`.", "",
"**Opozorilo:** tabela šteje zgolj omembe hišnih številk v prepisih. Ista hišna številka skozi desetletja sama po sebi ne dokazuje iste rodbine, sorodstva ali neprekinjenega bivanja — brez rodoslovnih sklepov.", "",
f"Skupaj {len(houses)} hišnih številk, ki se pojavijo v vsaj eni seriji; v vseh treh serijah se pojavi {sum(1 for h in houses if ck[h] and cm[h] and cp[h])} hiš.", "",
"| Hiša | Krsti | Poroke (ombe) | Mrliči | Skupaj |", "|---|---:|---:|---:|---:|"]
for h in houses: out.append(f"| {h} | {ck.get(h,0)} | {cp.get(h,0)} | {cm.get(h,0)} | {ck.get(h,0)+cp.get(h,0)+cm.get(h,0)} |")
out.append("")
(BASE/'p275-griblje-hise-vse-serije.md').write_text("\n".join(out), encoding='utf-8')
print('his:', len(houses), 'v vseh treh:', sum(1 for h in houses if ck[h] and cm[h] and cp[h]))
print('top skupaj:', sorted(((ck[h]+cp[h]+cm[h], h) for h in houses), reverse=True)[:8])
