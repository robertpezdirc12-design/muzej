#!/usr/bin/env python3
"""P1051: agregati polnih prepisov matrik Griblje za spletni muzej.

Viri (research/issue17):
- p269-griblje-krsti-register.csv   krsti 1797-1885 (1586)
- p267-griblje-register.csv         poroke 1828-1873 (242; hiša = omemba pri ženinu/nevesti)
- p272-griblje-mrlici-register.csv  mrliči 1797-1885 (1374)

Izhod: src/data/atlas/parish-full-1797.ts
POZOR: štejejo se samo omembe hišnih številk; brez sklepov o istovetnosti
oseb/rodbin. Deterministično: ponovni zagon brez ročnih popravkov izhoda.
"""
import csv, collections, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = ROOT / 'research' / 'issue17'
OUT = ROOT / 'src' / 'data' / 'atlas' / 'parish-full-1797.ts'

kr = list(csv.DictReader(open(BASE / 'p269-griblje-krsti-register.csv', encoding='utf-8')))
mr = list(csv.DictReader(open(BASE / 'p272-griblje-mrlici-register.csv', encoding='utf-8')))
po = list(csv.DictReader(open(BASE / 'p267-griblje-register.csv', encoding='utf-8')))


def year_of(datum):
    parts = (datum or '').replace('[~]', '').split()
    for p in reversed(parts):
        p = p.strip('.,')
        if p.isdigit() and len(p) == 4:
            return int(p)
    return None


def decade(y):
    return (y // 10) * 10


# --- po knjigah ---
books = []
for rows, kind in ((kr, 'baptism'), (mr, 'death')):
    for sig, n in sorted(collections.Counter(r['knjiga'] for r in rows).items()):
        ys = [year_of(r['datum']) for r in rows if r['knjiga'] == sig]
        ys = [y for y in ys if y]
        books.append({'signature': sig, 'type': kind, 'entries': n,
                      'from': min(ys), 'to': max(ys)})

# --- desetletja ---
decades = collections.defaultdict(lambda: {'baptism': 0, 'marriage': 0, 'death': 0})
for r in kr:
    y = year_of(r['datum'])
    if y: decades[decade(y)]['baptism'] += 1
for r in mr:
    y = year_of(r['datum'])
    if y: decades[decade(y)]['death'] += 1
for r in po:
    if r['leto'].isdigit(): decades[decade(int(r['leto']))]['marriage'] += 1
decade_rows = [{'decade': d, **decades[d]} for d in sorted(decades)]

# --- hiše ---
houses = collections.defaultdict(lambda: {'baptism': 0, 'marriage': 0, 'death': 0, 'years': []})
for r in kr:
    if r['hisa'].isdigit():
        h = houses[r['hisa']]; h['baptism'] += 1
        y = year_of(r['datum'])
        if y: h['years'].append(y)
for r in mr:
    if r['hisa'].isdigit():
        h = houses[r['hisa']]; h['death'] += 1
        y = year_of(r['datum'])
        if y: h['years'].append(y)
for r in po:
    for k in ('zenin_hisa_griblje', 'nevesta_hisa_griblje'):
        v = (r[k] or '')
        if v.isdigit():
            h = houses[v]; h['marriage'] += 1
            if r['leto'].isdigit(): h['years'].append(int(r['leto']))

house_rows = []
for no in sorted(houses, key=lambda x: int(x)):
    h = houses[no]
    series = sum(1 for k in ('baptism', 'marriage', 'death') if h[k])
    house_rows.append({
        'houseNo': no, 'baptisms': h['baptism'], 'marriages': h['marriage'],
        'deaths': h['death'], 'total': h['baptism'] + h['marriage'] + h['death'],
        'series': series,
        'firstYear': min(h['years']) if h['years'] else None,
        'lastYear': max(h['years']) if h['years'] else None,
    })

totals = {
    'baptisms': len(kr), 'marriages': len(po), 'deaths': len(mr),
    'houses': len(house_rows),
    'housesAllSeries': sum(1 for h in house_rows if h['series'] == 3),
    'baptismHouses': sum(1 for h in house_rows if h['baptisms']),
    'deathHouses': sum(1 for h in house_rows if h['deaths']),
    'entriesNoHouseBaptism': sum(1 for r in kr if not r['hisa'].isdigit()),
    'entriesNoHouseDeath': sum(1 for r in mr if not r['hisa'].isdigit()),
}

def ts(obj):
    return json.dumps(obj, ensure_ascii=False, indent=2)

lines = [
    '// P1051 — POLNI PREPISI MATRIK GRIBLJE 1797–1885 (agregati za muzej).',
    '// GENERIRANO: scripts/p1051_build_parish_full.py iz registrov',
    '// research/issue17/p269 (krsti), p267 (poroke 1828–1873), p272 (mrliči).',
    '// NE UREJAJ ROČNO. Štejejo se omembe hišnih številk — brez rodoslovnih sklepov.',
    '',
    'export interface FullBookCount { signature: string; type: "baptism" | "death"; entries: number; from: number; to: number }',
    'export interface FullDecade { decade: number; baptism: number; marriage: number; death: number }',
    'export interface FullHouse {',
    '  houseNo: string; baptisms: number; marriages: number; deaths: number;',
    '  total: number; series: number; firstYear: number | null; lastYear: number | null;',
    '}',
    '',
    f'export const FULL_TOTALS = {ts(totals)} as const;',
    '',
    f'export const FULL_BOOKS: FullBookCount[] = {ts(books)};',
    '',
    f'export const FULL_DECADES: FullDecade[] = {ts(decade_rows)};',
    '',
    f'export const FULL_HOUSES: FullHouse[] = {ts(house_rows)};',
    '',
]
OUT.write_text('\n'.join(lines), encoding='utf-8')
print('books:', books)
print('totals:', totals)
print('decades:', decade_rows)
print('houses:', len(house_rows), 'all3:', totals['housesAllSeries'])
print('top:', sorted(((h['total'], h['houseNo']) for h in house_rows), reverse=True)[:5])
