#!/usr/bin/env python3
"""P1051: agregati polnih prepisov matrik Griblje za spletni muzej.

Viri (research/issue17):
- p269-griblje-krsti-register.csv   krsti 1797-1885 (1586)
- p267-griblje-register.csv         poroke 1828-1873 (242; hiša = omemba pri ženinu/nevesti)
- p272-griblje-mrlici-register.csv  mrliči 1797-1885 (1375)

Izhod: src/data/atlas/parish-full-1797.ts
POZOR: štejejo se samo omembe hišnih številk; brez sklepov o istovetnosti
oseb/rodbin. Deterministično: ponovni zagon brez ročnih popravkov izhoda.
"""
import csv, collections, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = ROOT / 'research' / 'issue17'
OUT = ROOT / 'src' / 'data' / 'atlas' / 'parish-full-1797.ts'
OUT_RECORDS = ROOT / 'src' / 'data' / 'atlas' / 'parish-full-records.ts'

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

def clean_person(s):
    s = (s or '').replace('**', '')
    import re as _re
    s = _re.sub(r'\([^)]*\)', '', s)
    return s.strip(' .;')


def surname_baptism(person):
    """Metodologija p270: priimek = zadnja beseda očiščenega zapisa očeta."""
    import re as _re
    p = clean_person(person)
    if p in ('—', '-', '[~]', '') or not p:
        return None
    p = p.replace('[~]', '').replace('[', '').replace(']', '').strip()
    parts = p.split()
    return parts[-1].strip('.,;') if len(parts) >= 2 else None


def surname_death(name):
    """Metodologija p273: priimek pokojnega = zadnja beseda zapisa imena."""
    import re as _re
    n = _re.sub(r'\[~\]|\[priimek ~\]|\[ime ~\]', '', name or '')
    n = _re.sub(r'\(.*?\)', '', n).replace('**', '').strip(' .;')
    p = n.split()
    return p[-1] if len(p) >= 2 else None


def surname_index(rows, fn, name_key, year_fn):
    idx = collections.defaultdict(list)
    for r in rows:
        s = fn(r[name_key])
        if s:
            y = year_fn(r)
            if y:
                idx[s].append(y)
    return [
        {'surname': s, 'count': len(ys), 'from': min(ys), 'to': max(ys)}
        for s, ys in sorted(idx.items(), key=lambda kv: (-len(kv[1]), kv[0].lower()))
    ]


surnames_death = surname_index(mr, surname_death, 'pokojni', lambda r: year_of(r['datum']))
surnames_father = surname_index(kr, surname_baptism, 'oce', lambda r: year_of(r['datum']))
totals['deathSurnameEntries'] = sum(s['count'] for s in surnames_death)
totals['deathSurnameForms'] = len(surnames_death)
totals['fatherSurnameEntries'] = sum(s['count'] for s in surnames_father)
totals['fatherSurnameForms'] = len(surnames_father)


AGE_GROUPS = ['<1', '1-4', '5-14', '15-29', '30-49', '50-69', '70-89', '90+', 'neznano']


def age_group(starost):
    """Starostna skupina iz zapisa starosti; neberljivo/nejasno = 'neznano'.
    Pravila: omemba mesecev/dni/tednov/ur => <1; ulomek leta => cel del let;
    stevilo => leta. Brez ugibanja pri nejasnih zapisih."""
    import re as _re
    x = (starost or '').replace('[~]', '').strip(' .;')
    if x in ('', '—', '-'):
        return 'neznano'
    low = x.lower()
    if any(k in low for k in ('mes', 'dni', 'dan', 'tedn', 'wochen', 'ur', 'nekaj')):
        return '<1'
    frac = {'¼': 0.25, '½': 0.5, '¾': 0.75, '⅙': 1 / 6, '⅔': 2 / 3, '⅓': 1 / 3}
    m = _re.fullmatch(r'(\d+)\s*([¼½¾⅙⅔⅓])', x)
    if m:
        v = int(m.group(1)) + frac[m.group(2)]
    elif x in frac:
        v = frac[x]
    elif _re.fullmatch(r'\d+/\d+', x):
        a, b = x.split('/')
        v = int(a) / int(b)
    elif _re.fullmatch(r'\d+([.,]\d+)?', x):
        v = float(x.replace(',', '.'))
    else:
        return 'neznano'
    if v < 1:
        return '<1'
    y = int(v)
    if y <= 4: return '1-4'
    if y <= 14: return '5-14'
    if y <= 29: return '15-29'
    if y <= 49: return '30-49'
    if y <= 69: return '50-69'
    if y <= 89: return '70-89'
    return '90+'


age_counts = collections.Counter(age_group(r['starost']) for r in mr)
demo_age = [{'group': g, 'count': age_counts.get(g, 0)} for g in AGE_GROUPS]
demo_dec = collections.defaultdict(lambda: {'male': 0, 'female': 0, 'unknown': 0})
for r in mr:
    y = year_of(r['datum'])
    if not y:
        continue
    d = demo_dec[decade(y)]
    if r['spol'] == 'm':
        d['male'] += 1
    elif r['spol'] == 'ž':
        d['female'] += 1
    else:
        d['unknown'] += 1
demo_decades = [{'decade': d, **demo_dec[d]} for d in sorted(demo_dec)]
death_demo = {'ageGroups': demo_age, 'decades': demo_decades,
              'ageUnknown': age_counts.get('neznano', 0)}

MONTH_NAMES = {'januar': 1, 'februar': 2, 'marec': 3, 'april': 4, 'maj': 5, 'junij': 6,
               'julij': 7, 'avgust': 8, 'september': 9, 'oktober': 10, 'november': 11,
               'december': 12, 'jan': 1, 'feb': 2, 'mar': 3, 'apr': 4, 'mai': 5, 'jun': 6,
               'jul': 7, 'aug': 8, 'sep': 9, 'sept': 9, 'okt': 10, 'nov': 11, 'dec': 12, 'dez': 12}


def month_of(datum):
    """Mesec iz zapisa datuma; dvoumni zapisi (npr. '30. 7./1. 8.') in zapisi
    brez meseca vrnejo None (steti posebej kot neznano, brez ugibanja)."""
    x = (datum or '').replace('[~]', '').lower()
    p = x.split()
    if len(p) >= 2:
        m = p[1].strip('.,')
        if m.isdigit() and 1 <= int(m) <= 12:
            return int(m)
        if m in MONTH_NAMES:
            return MONTH_NAMES[m]
    for w in x.replace('.', ' ').split():
        if w in MONTH_NAMES:
            return MONTH_NAMES[w]
    return None


def monthly(rows):
    c = collections.Counter(month_of(r['datum']) for r in rows)
    return {'months': [c.get(m, 0) for m in range(1, 13)], 'unknown': c.get(None, 0)}


monthly_data = {'baptism': monthly(kr), 'marriage': monthly(po), 'death': monthly(mr)}


def uncertainty(rows, fields):
    per = [{'field': f, 'count': sum(1 for r in rows if '[~]' in (r[f] or ''))} for f in fields]
    return {'total': len(rows),
            'withUncertain': sum(1 for r in rows if any('[~]' in (r[f] or '') for f in fields)),
            'fields': per}


year_counts = collections.defaultdict(lambda: {'baptism': 0, 'marriage': 0, 'death': 0})
for r in kr:
    y = year_of(r['datum'])
    if y: year_counts[y]['baptism'] += 1
for r in mr:
    y = year_of(r['datum'])
    if y: year_counts[y]['death'] += 1
for r in po:
    if r['leto'].isdigit(): year_counts[int(r['leto'])]['marriage'] += 1
year_rows = [{'y': y, **year_counts[y]} for y in sorted(year_counts)]

def numeric_age(s):
    import re as _re
    x = (s or '').replace('[~]', '').strip()
    return float(x.replace(',', '.')) if _re.fullmatch(r'\d+([.,]\d+)?', x) else None


_oldest = sorted(
    ((numeric_age(r['starost']), r) for r in mr if numeric_age(r['starost']) is not None),
    key=lambda t: -t[0])[:5]
highlights_oldest = [
    {'name': r['pokojni'], 'year': year_of(r['datum']), 'age': int(a) if a == int(a) else a,
     'house': r['hisa'], 'book': r['knjiga'], 'img': r['slika']}
    for a, r in _oldest
]


def word_years(word):
    c = collections.Counter()
    for r in mr:
        if word.lower() in (r['vzrok_opomba'] or '').lower():
            y = year_of(r['datum'])
            if y: c[y] += 1
    return [{'y': y, 'count': c[y]} for y in sorted(c)]


_death_groups = collections.defaultdict(list)
for r in mr:
    _death_groups[(r['knjiga'], r['slika'], r['datum'])].append(r)
multiple_deaths = [
    {'date': k[2], 'names': [r['pokojni'] for r in v], 'house': v[0]['hisa'],
     'book': k[0], 'img': k[1]}
    for k, v in _death_groups.items()
    if len(v) >= 3 and len({r['hisa'] for r in v}) == 1 and v[0]['hisa']
]
_bapt_groups = collections.defaultdict(list)
for r in kr:
    if r['oce']:
        _bapt_groups[(r['datum'], r['oce'], r['mati'])].append(r)
highlights = {
    'oldest': highlights_oldest,
    'cholera': word_years('Cholera'),
    'blattern': word_years('Blattern'),
    'multipleDeaths': multiple_deaths,
    'twinBaptismGroups': sum(1 for v in _bapt_groups.values() if len(v) == 2),
}

def first_name(s):
    import re as _re
    n = (s or '').replace('**', '')
    n = _re.sub(r'\(.*?\)', '', n).replace('[~]', '').strip(' .;')
    p = n.split()
    return p[0].strip('.,;') if p else None


_name_years = collections.defaultdict(list)
for r in kr:
    n = first_name(r['otrok'])
    if n:
        y = year_of(r['datum'])
        if y: _name_years[n].append(y)
baptism_names = [
    {'name': n, 'count': len(ys), 'from': min(ys), 'to': max(ys)}
    for n, ys in sorted(_name_years.items(), key=lambda kv: (-len(kv[1]), kv[0].lower()))
]
names_data = {'names': baptism_names, 'counted': sum(len(v) for v in _name_years.values()),
              'unnamed': len(kr) - sum(len(v) for v in _name_years.values()),
              'distinct': len(baptism_names)}


def _has_house(v):
    return bool((v or '').strip())


_mdec = collections.defaultdict(lambda: {'total': 0, 'both': 0})
for r in po:
    if r['leto'].isdigit():
        d = _mdec[decade(int(r['leto']))]
        d['total'] += 1
        if _has_house(r['zenin_hisa_griblje']) and _has_house(r['nevesta_hisa_griblje']):
            d['both'] += 1
marriage_stats = {
    'total': len(po),
    'bothVillage': sum(1 for r in po if r['znotraj_gribelj'] == 'da'),
    'groomWithHouse': sum(1 for r in po if _has_house(r['zenin_hisa_griblje'])),
    'brideWithHouse': sum(1 for r in po if _has_house(r['nevesta_hisa_griblje'])),
    'bothWithHouse': sum(1 for r in po if _has_house(r['zenin_hisa_griblje']) and _has_house(r['nevesta_hisa_griblje'])),
    'neitherWithHouse': sum(1 for r in po if not _has_house(r['zenin_hisa_griblje']) and not _has_house(r['nevesta_hisa_griblje'])),
    'decades': [{'decade': d, **_mdec[d]} for d in sorted(_mdec)],
}

uncertainty_data = {
    'baptism': uncertainty(kr, ['datum', 'otrok', 'hisa', 'oce', 'mati', 'botri']),
    'marriage': uncertainty(po, ['datum', 'zenin', 'nevesta']),
    'death': uncertainty(mr, ['datum', 'pokojni', 'hisa', 'spol', 'starost', 'vzrok_opomba']),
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
    'export interface FullSurname { surname: string; count: number; from: number; to: number }',
    '',
    f'export const FULL_SURNAMES_DEATH: FullSurname[] = {ts(surnames_death)};',
    '',
    f'export const FULL_SURNAMES_FATHER: FullSurname[] = {ts(surnames_father)};',
    '',
    'export interface FullDeathDemo {',
    '  ageGroups: { group: string; count: number }[];',
    '  decades: { decade: number; male: number; female: number; unknown: number }[];',
    '  ageUnknown: number;',
    '}',
    '',
    f'export const FULL_DEATH_DEMO: FullDeathDemo = {ts(death_demo)};',
    '',
    'export interface FullMonthly { months: number[]; unknown: number }',
    '',
    f'export const FULL_MONTHLY: Record<"baptism" | "marriage" | "death", FullMonthly> = {ts(monthly_data)};',
    '',
    'export interface FullUncertainty { total: number; withUncertain: number; fields: { field: string; count: number }[] }',
    '',
    f'export const FULL_UNCERTAINTY: Record<"baptism" | "marriage" | "death", FullUncertainty> = {ts(uncertainty_data)};',
    '',
    'export interface FullYear { y: number; baptism: number; marriage: number; death: number }',
    '',
    f'export const FULL_YEARS: FullYear[] = {ts(year_rows)};',
    '',
    'export interface FullHighlights {',
    '  oldest: { name: string; year: number | null; age: number; house: string; book: string; img: string }[];',
    '  cholera: { y: number; count: number }[];',
    '  blattern: { y: number; count: number }[];',
    '  multipleDeaths: { date: string; names: string[]; house: string; book: string; img: string }[];',
    '  twinBaptismGroups: number;',
    '}',
    '',
    f'export const FULL_HIGHLIGHTS: FullHighlights = {ts(highlights)};',
    '',
    'export interface FullNames {',
    '  names: { name: string; count: number; from: number; to: number }[];',
    '  counted: number; unnamed: number; distinct: number;',
    '}',
    '',
    f'export const FULL_NAMES: FullNames = {ts(names_data)};',
    '',
    'export interface FullMarriageStats {',
    '  total: number; bothVillage: number; groomWithHouse: number; brideWithHouse: number;',
    '  bothWithHouse: number; neitherWithHouse: number;',
    '  decades: { decade: number; total: number; both: number }[];',
    '}',
    '',
    f'export const FULL_MARRIAGE_STATS: FullMarriageStats = {ts(marriage_stats)};',
    '',
]
# --- posamezni vpisi (P1053: brskalnik vpisov) ---
records = []
for r in kr:
    detail = ' · '.join(x for x in (
        f"oče: {r['oce']}" if r['oce'] else '',
        f"mati: {r['mati']}" if r['mati'] else '',
        f"botri: {r['botri']}" if r['botri'] else '') if x)
    records.append({'s': 'b', 'y': year_of(r['datum']), 'date': r['datum'], 'book': r['knjiga'],
                    'img': r['slika'], 'house': r['hisa'], 'hs': [r['hisa']] if r['hisa'].isdigit() else [],
                    'title': r['otrok'], 'detail': detail,
                    'u': any('[~]' in (r[f] or '') for f in ('datum', 'otrok', 'hisa', 'oce', 'mati', 'botri')),
                    'tw': bool(r['oce']) and len(_bapt_groups.get((r['datum'], r['oce'], r['mati']), [])) == 2,
                    'mo': month_of(r['datum']), 'ag': None, 'sx': None, 'bo': False, 'gh': False, 'bh': False})
for r in po:
    houses = ' · '.join(x for x in (
        f"ženin h. {r['zenin_hisa_griblje']}" if (r['zenin_hisa_griblje'] or '').isdigit() else '',
        f"nevesta h. {r['nevesta_hisa_griblje']}" if (r['nevesta_hisa_griblje'] or '').isdigit() else '') if x)
    mhs = [r[k] for k in ('zenin_hisa_griblje', 'nevesta_hisa_griblje') if (r[k] or '').isdigit()]
    records.append({'s': 'm', 'y': int(r['leto']) if r['leto'].isdigit() else None, 'date': r['datum'],
                    'book': '', 'img': '', 'house': '', 'hs': sorted(set(mhs)),
                    'title': f"{r['zenin']} — {r['nevesta']}", 'detail': houses,
                    'u': any('[~]' in (r[f] or '') for f in ('datum', 'zenin', 'nevesta')), 'tw': False,
                    'mo': month_of(r['datum']), 'ag': None, 'sx': None,
                    'bo': bool((r['zenin_hisa_griblje'] or '').strip()) and bool((r['nevesta_hisa_griblje'] or '').strip()),
                    'gh': bool((r['zenin_hisa_griblje'] or '').strip()), 'bh': bool((r['nevesta_hisa_griblje'] or '').strip())})
for r in mr:
    detail = ' · '.join(x for x in (
        r['spol'], f"{r['starost']} let".replace(' let let', ' let') if r['starost'] else '',
        r['vzrok_opomba']) if x)
    records.append({'s': 'd', 'y': year_of(r['datum']), 'date': r['datum'], 'book': r['knjiga'],
                    'img': r['slika'], 'house': r['hisa'], 'hs': [r['hisa']] if r['hisa'].isdigit() else [],
                    'title': r['pokojni'], 'detail': detail,
                    'u': any('[~]' in (r[f] or '') for f in ('datum', 'pokojni', 'hisa', 'spol', 'starost', 'vzrok_opomba')), 'tw': False,
                    'mo': month_of(r['datum']), 'ag': age_group(r['starost']),
                    'sx': 'm' if r['spol'] == 'm' else ('f' if r['spol'] == 'ž' else None), 'bo': False, 'gh': False, 'bh': False})
records = [r for r in records if r['y']]
records.sort(key=lambda r: (r['y'], r['s'], r['date'], r['title']))

rlines = [
    '// P1053 — POSAMEZNI VPISI polnih prepisov matrik Gribelj (brskalnik vpisov).',
    '// GENERIRANO: scripts/p1051_build_parish_full.py iz registrov p269/p267/p272.',
    '// NE UREJAJ ROČNO. Zapisi so dobesedni (negotova branja [~]); brez rodoslovnih sklepov.',
    '',
    'export interface FullRecord {',
    '  s: "b" | "m" | "d"; y: number; date: string; book: string; img: string;',
    '  house: string; hs: string[]; title: string; detail: string; u: boolean; tw: boolean; mo: number | null; ag: string | null; sx: "m" | "f" | null; bo: boolean; gh: boolean; bh: boolean;',
    '}',
    '',
    f'export const FULL_RECORDS: FullRecord[] = {ts(records)};',
    '',
]
OUT_RECORDS.write_text('\n'.join(rlines), encoding='utf-8')
print('records:', len(records),
      {k: sum(1 for r in records if r['s'] == k) for k in 'bmd'})

OUT.write_text('\n'.join(lines), encoding='utf-8')
print('books:', books)
print('totals:', totals)
print('decades:', decade_rows)
print('houses:', len(house_rows), 'all3:', totals['housesAllSeries'])
print('top:', sorted(((h['total'], h['houseNo']) for h in house_rows), reverse=True)[:5])
