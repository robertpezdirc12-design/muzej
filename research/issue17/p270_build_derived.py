#!/usr/bin/env python3
"""Iz p268 (imenski prepis krstov) zgradi izpeljane datoteke:
- p269-griblje-krsti-register.csv
- p269-griblje-krsti-kazalo.md
- p270-griblje-krsti-hise-casovnica.md
- p270-griblje-krsti-negotova-branja.md
Priimki se stejejo tako, kot so zapisani (brez zdruzevanja oblik).
"""
import re, csv, collections, pathlib

BASE = pathlib.Path(__file__).parent
SRC = BASE / 'p268-griblje-krsti-1to1.md'
BOOKS = ['01729', '01730', '01731', '04104']
PERIOD = {'01729': '1797–1828', '01730': '1829–1847', '01731': '1848–1870', '04104': '1871–1885'}
MONTHS = {'januar': 1, 'februar': 2, 'marec': 3, 'april': 4, 'maj': 5, 'junij': 6,
          'julij': 7, 'avgust': 8, 'september': 9, 'oktober': 10, 'november': 11, 'december': 12}

def parse():
    book, rows = None, []
    for line in SRC.read_text(encoding='utf-8').splitlines():
        m = re.match(r'## Knjiga (\d+)', line)
        if m:
            book = m.group(1); continue
        if line.startswith('| b') and book:
            cells = [c.strip() for c in line.strip().strip('|').split('|')]
            if len(cells) != 7:
                raise SystemExit(f'Nepričakovana vrstica: {line[:100]}')
            slika, datum, otrok, hisa, oce, mati, botri = cells
            hm = re.search(r'(\d+)', hisa)
            rows.append(dict(knjiga=book, slika=slika, datum=datum, otrok=otrok.replace('**', ''),
                             hisa=hm.group(1) if hm else '', oce=oce, mati=mati, botri=botri))
    return rows

def clean(s):
    s = (s or '').replace('**', '')
    s = re.sub(r'\([^)]*\)', '', s)
    return s.strip(' .;')

def surname(person):
    p = clean(person)
    if p in ('—', '-', '[~]', '') or not p:
        return None
    p = p.replace('[~]', '').replace('[', '').replace(']', '').strip()
    parts = p.split()
    return parts[-1].strip('.,;') if len(parts) >= 2 else None

def persons_of(r):
    out = []
    for role in ('oce', 'mati'):
        s = surname(r[role])
        if s: out.append(s)
    for g in clean(r['botri']).split(','):
        s = surname(g)
        if s: out.append(s)
    return out

def is_pez(s):
    return bool(s) and s[0] in 'PpBb' and re.search(r'(?i)d(ir|er|ic|ič|ri)', s)

def sortkey(r):
    d = r['datum'].lower()
    nums = [int(x) for x in re.findall(r'\d+', d)]
    year = nums[-1] if nums else 9999
    month = next((n for name, n in MONTHS.items() if name in d), None)
    day = nums[0] if nums else 1
    if month is None:
        month = nums[-2] if len(nums) >= 3 else 1
    return (year, month, day, r['knjiga'], r['slika'])

def build(rows):
    # CSV
    with (BASE / 'p269-griblje-krsti-register.csv').open('w', newline='', encoding='utf-8') as f:
        w = csv.DictWriter(f, fieldnames=['knjiga', 'slika', 'datum', 'otrok', 'hisa', 'oce', 'mati', 'botri'])
        w.writeheader(); w.writerows(rows)

    father = {b: collections.Counter() for b in BOOKS}
    mention = {b: collections.Counter() for b in BOOKS}
    houses = {b: collections.Counter() for b in BOOKS}
    pez = {b: collections.Counter() for b in BOOKS}
    unknown_father = collections.Counter()
    for r in rows:
        b = r['knjiga']
        s = surname(r['oce'])
        if s: father[b][s] += 1
        else: unknown_father[b] += 1
        if r['hisa']: houses[b][r['hisa']] += 1
        for s in persons_of(r):
            mention[b][s] += 1
            if is_pez(s): pez[b][s] += 1
    allfather = sum(father.values(), collections.Counter())
    allmention = sum(mention.values(), collections.Counter())
    allpez = sum(pez.values(), collections.Counter())

    def table(counter, n=20):
        return '\n'.join(f'| {s} | {c} |' for s, c in counter.most_common(n))

    md = ['# Griblje — krsti 1797–1885: register in kazalo priimkov (P588)\n',
          'Izpeljano programsko iz imenskega prepisa `p268-griblje-krsti-1to1.md` (skripta `p270_build_derived.py`). Strojno berljiv register vseh vpisov je v `p269-griblje-krsti-register.csv` (en vpis = ena vrstica: knjiga, slika, datum, otrok, hiša, oče, mati, botri — tako, kot so zapisani v prepisu).\n',
          '**Metodologija:** priimki so šteti **tako, kot so zapisani** — različne oblike (npr. Šimec/Šimic, Krišan/Križan, Pedirz/Pesdirz/Pezdirc/Pezdirec) **niso združene** in iz štetja ne sledi noben sklep o istovetnosti oseb ali družin. Priimki otrok v viru niso zapisani; kazalo zato šteje samo izrecno imenovane osebe (očete, matere, botre). Negotova branja so v prepisu označena z [~], v registru pa so ohranjena.\n',
          '## Pregled po knjigah\n',
          '| Knjiga | Obdobje | Vpisov | Vpisov brez berljivega očetovega priimka | Različnih hišnih številk |',
          '|---|---|---:|---:|---:|']
    for b in BOOKS:
        n = sum(1 for r in rows if r['knjiga'] == b)
        md.append(f'| {b} | {PERIOD[b]} | {n} | {unknown_father[b]} | {len(houses[b])} |')
    md.append(f'| **Skupaj** | **1797–1885** | **{len(rows)}** | **{sum(unknown_father.values())}** | — |')
    md.append('\n## Najpogostejši priimki očetov (v vseh knjigah, oblike ločeno)\n\n| Priimek (kot zapisan) | Vpisov |\n|---|---:|')
    md.append(table(allfather, 25))
    for b in BOOKS:
        md.append(f'\n### Knjiga {b} ({PERIOD[b]}) — očetje\n\n| Priimek (kot zapisan) | Vpisov |\n|---|---:|')
        md.append(table(father[b], 15))
    md.append('\n## Najpogosteje omenjene osebe po priimku (očetje + matere + botri)\n\n| Priimek (kot zapisan) | Omemb |\n|---|---:|')
    md.append(table(allmention, 25))
    md.append('\n## Oblike zapisa priimka Pezdir* — omembe oseb po knjigah\n')
    md.append('Šteje vse izrecno imenovane osebe (očete, matere, botre), katerih zapisani priimek se začne s P-/B- in vsebuje -dir-/-der-/-dic-/-dri-. Oblike so navedene ločeno, brez združevanja.\n')
    md.append('| Oblika | 01729 | 01730 | 01731 | 04104 | Skupaj |\n|---|---:|---:|---:|---:|---:|')
    for s, c in allpez.most_common():
        md.append(f'| {s} | {pez["01729"][s]} | {pez["01730"][s]} | {pez["01731"][s]} | {pez["04104"][s]} | {c} |')
    md.append(f'| **Skupaj** | **{sum(pez["01729"].values())}** | **{sum(pez["01730"].values())}** | **{sum(pez["01731"].values())}** | **{sum(pez["04104"].values())}** | **{sum(allpez.values())}** |')
    md += ['\n## Opombe\n',
           '- Otrok je v knjigah zapisan samo s krstnim imenom; priimek otroka v kazalu ni pripisan.',
           '- Botri so v registru v enem polju, ločeni z vejico; pri štetju omemb je vsak boter štet posebej.',
           '- Vpisi brez Gribelj v posameznih slikah so zabeleženi v prepisu p268 in niso del registra.',
           '- Za osebne povezave in preverbo posameznih branj glej prepis p268 (po slikah bNNN) in dnevnik p267.']
    (BASE / 'p269-griblje-krsti-kazalo.md').write_text('\n'.join(md) + '\n', encoding='utf-8')

    # časovnica hiš
    byhouse, nohouse = collections.defaultdict(list), []
    for r in sorted(rows, key=sortkey):
        (byhouse[r['hisa']] if r['hisa'] else nohouse).append(r)
    out = ['# Griblje — časovnica hiš: krsti po hišah 1797–1885 (muzej Gribelj)\n',
           'Za vsako gribljsko hišno številko so kronološko navedeni vsi krsti iz krstne serije župnije Podzemelj (knjige 01729, 01730, 01731, 04104; Matricula Online), pri katerih je vpisana ta hiša. Imena so prepisana, kot so zapisana v viru (prepis `p268-griblje-krsti-1to1.md`, register `p269-griblje-krsti-register.csv`); negotova branja [~]. Omemba iste hiše skozi desetletja sama po sebi ne dokazuje sorodstva ali neprekinjenega bivanja iste rodbine — gre za prepis vira, brez rodoslovnih sklepov.\n',
           f'Skupaj {len(rows)} vpisov; {len(byhouse)} različnih hišnih številk (1–88, ne vse so zasedene); {len(nohouse)} vpisov je brez berljive hišne številke (navedeni na koncu).\n']
    def house_table(sel):
        t = ['| Datum | Otrok | Oče | Mati | Knjiga / slika |\n|---|---|---|---|---|']
        for r in sel:
            t.append(f"| {r['datum']} | {r['otrok']} | {r['oce']} | {r['mati']} | {r['knjiga']} / {r['slika']} |")
        return t
    for h in sorted(byhouse, key=int):
        out.append(f'\n## Griblje {h} — {len(byhouse[h])} krstov\n')
        out += house_table(byhouse[h])
    if nohouse:
        out.append(f'\n## Brez berljive hišne številke — {len(nohouse)} krstov\n')
        out += house_table(nohouse)
    (BASE / 'p270-griblje-krsti-hise-casovnica.md').write_text('\n'.join(out) + '\n', encoding='utf-8')

    # negotova branja
    fields = ['oce', 'mati', 'botri', 'otrok', 'datum']
    stat, check = [], []
    for b in BOOKS:
        sel = [r for r in rows if r['knjiga'] == b]
        c = {f: sum(1 for r in sel if '[~]' in r[f]) for f in fields}
        stat.append((b, len(sel), sum(1 for r in sel if any('[~]' in r[f] for f in fields)), c))
        for r in sel:
            reasons = []
            if '[~]' in r['oce'] or not surname(r['oce']): reasons.append('očetov priimek')
            if '[~]' in r['mati'] or not surname(r['mati']): reasons.append('materin priimek')
            if reasons: check.append((b, r, reasons))
    o = ['# Griblje — krsti: pregled negotovih branj [~] in kontrolni seznam za preverbo (P589)\n',
         'Pregled je izpeljan iz registra `p269-griblje-krsti-register.csv` (prepis p268, skripta `p270_build_derived.py`). Znak [~] v prepisu pomeni, da branja iz slike ni bilo mogoče zanesljivo razbrati. Spodnji seznam **ne spreminja prepisa** — je delovni pripomoček za poznejšo preverbo na povečanih izrezih slik (`baptism-work/<knjiga>/bNNN.jpg`).\n',
         '## Obseg negotovih branj po knjigah\n',
         '| Knjiga | Vpisov | Vpisov z vsaj enim [~] | [~] pri očetu | [~] pri materi | [~] pri botrih | [~] pri otroku/datumu |\n|---|---:|---:|---:|---:|---:|---:|']
    for b, n, anyu, c in stat:
        o.append(f'| {b} | {n} | {anyu} | {c["oce"]} | {c["mati"]} | {c["botri"]} | {c["otrok"] + c["datum"]} |')
    o.append(f'\nKontrolni seznam (očetov ali materin priimek negotov/manjka): **{len(check)} vpisov**. Pri preverbi ima prednost očetov priimek, ker nosi družinsko pripadnost otroka v poznejših virih.\n')
    o.append('## Kontrolni seznam\n')
    o.append('| Knjiga / slika | Datum | Otrok | Hiša | Oče (kot prepisan) | Mati (kot prepisana) | Kaj preveriti |\n|---|---|---|---|---|---|---|')
    for b, r, rs in check:
        o.append(f"| {b} / {r['slika']} | {r['datum']} | {r['otrok']} | {r['hisa']} | {r['oce']} | {r['mati']} | {', '.join(rs)} |")
    (BASE / 'p270-griblje-krsti-negotova-branja.md').write_text('\n'.join(o) + '\n', encoding='utf-8')
    print(f'OK: {len(rows)} vpisov; hiš {len(byhouse)}; kontrolni seznam {len(check)}')

if __name__ == '__main__':
    build(parse())
