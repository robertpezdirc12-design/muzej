#!/usr/bin/env python3
"""P1065: neodvisna verifikacija spletne objave matrik 1797–1885.

Ponovno izračuna ključne številke neposredno iz registrov CSV
(research/issue17/p269, p267, p272) in jih primerja z generiranima
TS-moduloma (src/data/atlas/parish-full-1797.ts, parish-full-records.ts),
ne da bi uvozila generator p1051. Izhodna koda 0 = vse zeleno.

Uporaba: python3 scripts/p1065_verify_parish_full.py
"""
import csv
import collections
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = ROOT / 'research' / 'issue17'
TS1 = ROOT / 'src' / 'data' / 'atlas' / 'parish-full-1797.ts'
TS2 = ROOT / 'src' / 'data' / 'atlas' / 'parish-full-records.ts'

errors = []


def check(label, actual, expected):
    if actual != expected:
        errors.append(f'{label}: {actual!r} != {expected!r}')
    print(f'{"OK " if actual == expected else "FAIL"} {label}: {actual!r}')


def load_ts(path, name, _pattern=None):
    txt = path.read_text(encoding='utf-8')
    i = txt.find(name)
    if i < 0:
        errors.append(f'{name}: ni najden v {path.name}')
        return None
    eq = txt.find('=', i)
    start = min(j for j in (txt.find('{', eq), txt.find('[', eq)) if j >= 0)
    try:
        obj, _ = json.JSONDecoder().raw_decode(txt[start:])
        return obj
    except Exception as e:  # noqa: BLE001
        errors.append(f'{name}: JSON napaka {e}')
        return None


def year_of(datum):
    m = re.search(r'(17|18)\d\d', datum or '')
    return int(m.group(0)) if m else None


MONTH_NAMES = {'januar': 1, 'februar': 2, 'marec': 3, 'april': 4, 'maj': 5, 'junij': 6,
               'julij': 7, 'avgust': 8, 'september': 9, 'oktober': 10, 'november': 11,
               'december': 12, 'jan': 1, 'feb': 2, 'mar': 3, 'apr': 4, 'mai': 5, 'jun': 6,
               'jul': 7, 'aug': 8, 'sep': 9, 'sept': 9, 'okt': 10, 'nov': 11, 'dec': 12, 'dez': 12}


def age_group(starost):
    x = (starost or '').replace('[~]', '').strip(' .;')
    if x in ('', '—', '-'):
        return 'neznano'
    low = x.lower()
    if any(k in low for k in ('mes', 'dni', 'dan', 'tedn', 'wochen', 'ur', 'nekaj')):
        return '<1'
    frac = {'¼': 0.25, '½': 0.5, '¾': 0.75, '⅙': 1 / 6, '⅔': 2 / 3, '⅓': 1 / 3}
    m = re.fullmatch(r'(\d+)\s*([¼½¾⅙⅔⅓])', x)
    if m:
        v = int(m.group(1)) + frac[m.group(2)]
    elif x in frac:
        v = frac[x]
    elif re.fullmatch(r'\d+/\d+', x):
        a, b = x.split('/')
        v = int(a) / int(b)
    elif re.fullmatch(r'\d+([.,]\d+)?', x):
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


def month_of(datum):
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


kr = list(csv.DictReader(open(BASE / 'p269-griblje-krsti-register.csv', encoding='utf-8')))
mr = list(csv.DictReader(open(BASE / 'p272-griblje-mrlici-register.csv', encoding='utf-8')))
po = list(csv.DictReader(open(BASE / 'p267-griblje-register.csv', encoding='utf-8')))

totals = load_ts(TS1, r'export const FULL_TOTALS')
if totals:
    check('krsti', totals['baptisms'], len(kr))
    check('poroke', totals['marriages'], len(po))
    check('mrliči', totals['deaths'], len(mr))
    houses = set()
    for r in kr + mr:
        if r['hisa'].isdigit():
            houses.add(r['hisa'])
    for r in po:
        for k in ('zenin_hisa_griblje', 'nevesta_hisa_griblje'):
            if (r[k] or '').isdigit():
                houses.add(r[k])
    check('hiše', totals['houses'], len(houses))

books = load_ts(TS1, r'export const FULL_BOOKS: FullBookCount[]')
if books:
    exp = {}
    for rows in (kr, mr):
        for sig, n in collections.Counter(r['knjiga'] for r in rows).items():
            exp[sig] = n
    check('knjige', {b['signature']: b['entries'] for b in books}, exp)

decades_ts = load_ts(TS1, r'export const FULL_DECADES: FullDecade[]')
if decades_ts:
    exp = collections.defaultdict(lambda: {'baptism': 0, 'marriage': 0, 'death': 0})
    for r in kr:
        y = year_of(r['datum'])
        if y: exp[y // 10 * 10]['baptism'] += 1
    for r in mr:
        y = year_of(r['datum'])
        if y: exp[y // 10 * 10]['death'] += 1
    for r in po:
        if r['leto'].isdigit(): exp[int(r['leto']) // 10 * 10]['marriage'] += 1
    got = {d['decade']: {'baptism': d['baptism'], 'marriage': d['marriage'], 'death': d['death']} for d in decades_ts}
    check('desetletja (FULL_DECADES)', got, dict(exp))

monthly_ts = load_ts(TS1, r'export const FULL_MONTHLY')
if monthly_ts:
    def _monthly(rows):
        c = collections.Counter(month_of(r['datum']) for r in rows)
        return {'months': [c.get(m, 0) for m in range(1, 13)], 'unknown': c.get(None, 0)}
    exp = {'baptism': _monthly(kr), 'marriage': _monthly(po), 'death': _monthly(mr)}
    check('sezonskost (FULL_MONTHLY)', monthly_ts, exp)

demo_ts = load_ts(TS1, r'export const FULL_DEATH_DEMO')
if demo_ts:
    ag = collections.Counter(age_group(r['starost']) for r in mr)
    exp_age = [{'group': g, 'count': ag.get(g, 0)} for g in ('<1', '1-4', '5-14', '15-29', '30-49', '50-69', '70-89', '90+', 'neznano')]
    check('demografija starost (FULL_DEATH_DEMO)', demo_ts['ageGroups'], exp_age)
    dec = collections.defaultdict(lambda: {'male': 0, 'female': 0, 'unknown': 0})
    for r in mr:
        y = year_of(r['datum'])
        if not y: continue
        d = dec[y // 10 * 10]
        if r['spol'] == 'm': d['male'] += 1
        elif r['spol'] == 'ž': d['female'] += 1
        else: d['unknown'] += 1
    exp_dec = [{'decade': d, **dec[d]} for d in sorted(dec)]
    check('demografija spol (FULL_DEATH_DEMO)', demo_ts['decades'], exp_dec)

houses_ts = load_ts(TS1, r'export const FULL_HOUSES: FullHouse[]')
if houses_ts:
    hh = collections.defaultdict(lambda: {'baptism': 0, 'marriage': 0, 'death': 0, 'years': []})
    for r in kr:
        if r['hisa'].isdigit():
            hh[r['hisa']]['baptism'] += 1
            y = year_of(r['datum'])
            if y: hh[r['hisa']]['years'].append(y)
    for r in mr:
        if r['hisa'].isdigit():
            hh[r['hisa']]['death'] += 1
            y = year_of(r['datum'])
            if y: hh[r['hisa']]['years'].append(y)
    for r in po:
        for k in ('zenin_hisa_griblje', 'nevesta_hisa_griblje'):
            v = (r[k] or '')
            if v.isdigit():
                hh[v]['marriage'] += 1
                if r['leto'].isdigit(): hh[v]['years'].append(int(r['leto']))
    exp = []
    for no in sorted(hh, key=lambda x: int(x)):
        h = hh[no]
        exp.append({'houseNo': no, 'baptisms': h['baptism'], 'marriages': h['marriage'],
                    'deaths': h['death'], 'total': h['baptism'] + h['marriage'] + h['death'],
                    'series': sum(1 for k in ('baptism', 'marriage', 'death') if h[k]),
                    'firstYear': min(h['years']) if h['years'] else None,
                    'lastYear': max(h['years']) if h['years'] else None})
    check('hiše (FULL_HOUSES)', houses_ts, exp)

records = load_ts(TS2, r'export const FULL_RECORDS: FullRecord[]')
if records:
    check('zapisi skupaj', len(records), len(kr) + len(po) + len(mr))
    by = collections.Counter(r['s'] for r in records)
    check('zapisi b/m/d', (by['b'], by['m'], by['d']), (len(kr), len(po), len(mr)))
    check('zapisi leto min/max', (min(r['y'] for r in records), max(r['y'] for r in records)), (1797, 1885))
    # hiša 24 se šteje neposredno iz registrov (trda koda 103 je zastarela:
    # popravek b118 Pozderz hiša 24 -> 21 zniža število na 102)
    exp_h24 = (sum(1 for r in kr if (r['hisa'] or '').strip() == '24')
               + sum(1 for r in po for k in ('zenin_hisa_griblje', 'nevesta_hisa_griblje')
                       if (r[k] or '').strip() == '24')
               + sum(1 for r in mr if (r['hisa'] or '').strip() == '24'))
    h24 = sum(1 for r in records if '24' in r['hs'])
    check('zapisi h24', h24, exp_h24)
    kr_f = [r for r in records if r['title'] == 'Maria Krisan' and r['y'] == 1808]
    check('Maria Krisan', len(kr_f), 1)
    # P1073: zastavica u (negotova branja) in zapisi brez hišne številke
    check('zapisi u ključ', sum(1 for r in records if 'u' in r), len(records))
    exp_u = (
        sum(1 for r in kr if any('[~]' in (r[k] or '') for k in ('datum', 'otrok', 'hisa', 'oce', 'mati', 'botri'))),
        sum(1 for r in po if any('[~]' in (r[k] or '') for k in ('datum', 'zenin', 'nevesta'))),
        sum(1 for r in mr if any('[~]' in (r[k] or '') for k in ('datum', 'pokojni', 'hisa', 'spol', 'starost', 'vzrok_opomba'))),
    )
    got_u = tuple(sum(1 for r in records if r['s'] == s and r.get('u')) for s in 'bmd')
    check('zapisi u b/m/d', got_u, exp_u)
    exp_nh = (
        sum(1 for r in kr if not r['hisa'].isdigit()),
        sum(1 for r in po if not any((r[k] or '').isdigit() for k in ('zenin_hisa_griblje', 'nevesta_hisa_griblje'))),
        sum(1 for r in mr if not r['hisa'].isdigit()),
    )
    got_nh = tuple(sum(1 for r in records if r['s'] == s and not r['hs']) for s in 'bmd')
    check('zapisi brez hiše b/m/d', got_nh, exp_nh)
    # P1082: dvojni krsti isti dan istemu paru (skupine po datum+oče+mati, natanko 2)
    groups = collections.Counter((r['datum'], r['oce'], r['mati']) for r in kr if r['oce'])
    exp_tw = 2 * sum(1 for v in groups.values() if v == 2)
    check('zapisi dvojni krsti (tw)', sum(1 for r in records if r.get('tw')), exp_tw)
    # P1085: mesec zapisa (mo) po serijah, iz CSV (neznan = None)
    got_mo = {
        s: ([sum(1 for r in records if r['s'] == s and r.get('mo') == m) for m in range(1, 13)],
            sum(1 for r in records if r['s'] == s and r.get('mo') is None))
        for s in 'bmd'
    }
    exp_mo = {
        s: ([sum(1 for r in rows if month_of(r['datum']) == m) for m in range(1, 13)],
            sum(1 for r in rows if month_of(r['datum']) is None))
        for s, rows in (('b', kr), ('m', po), ('d', mr))
    }
    check('zapisi meseci (mo) b/m/d', got_mo, exp_mo)
    # P1087: starostna skupina mrličev (ag)
    got_ag = collections.Counter(r.get('ag') for r in records if r['s'] == 'd')
    exp_ag = collections.Counter(age_group(r['starost']) for r in mr)
    check('zapisi starostne skupine (ag)', dict(got_ag), dict(exp_ag))
    check('zapisi ag samo mrliči', sum(1 for r in records if r['s'] != 'd' and r.get('ag') is not None), 0)
    # P1088: spol mrličev (sx: m/f/neznan)
    got_sx = (sum(1 for r in records if r['s'] == 'd' and r.get('sx') == 'm'),
              sum(1 for r in records if r['s'] == 'd' and r.get('sx') == 'f'),
              sum(1 for r in records if r['s'] == 'd' and r.get('sx') is None))
    exp_sx = (sum(1 for r in mr if r['spol'] == 'm'),
              sum(1 for r in mr if r['spol'] == 'ž'),
              sum(1 for r in mr if r['spol'] not in ('m', 'ž')))
    check('zapisi spol (sx) m/f/neznan', got_sx, exp_sx)
    # P1091: poroke, kjer imata oba zakonca vpisano gribljevsko hišo (bo)
    exp_bo = sum(1 for r in po if (r['zenin_hisa_griblje'] or '').strip() and (r['nevesta_hisa_griblje'] or '').strip())
    check('zapisi oba iz Gribelj (bo)', sum(1 for r in records if r.get('bo')), exp_bo)
    check('zapisi bo samo poroke', sum(1 for r in records if r['s'] != 'm' and r.get('bo')), 0)
    # P1158: zastavici ženina/neveste z gribljevsko hišo (gh/bh) neposredno iz CSV
    check('zapisi ženin z gribljevsko hišo (gh)', sum(1 for r in records if r.get('gh')),
          sum(1 for r in po if (r['zenin_hisa_griblje'] or '').strip()))
    check('zapisi nevesta z gribljevsko hišo (bh)', sum(1 for r in records if r.get('bh')),
          sum(1 for r in po if (r['nevesta_hisa_griblje'] or '').strip()))
    check('zapisi gh/bh samo poroke', sum(1 for r in records if r['s'] != 'm' and (r.get('gh') or r.get('bh'))), 0)
    check('zapisi gh&bh = bo', sum(1 for r in records if r.get('gh') and r.get('bh')), exp_bo)

years = load_ts(TS1, r'export const FULL_YEARS: FullYear[]')
if years:
    check('leta', (len(years), years[0]['y'], years[-1]['y']), (89, 1797, 1885))
    check('leta vsote', (sum(y['baptism'] for y in years), sum(y['marriage'] for y in years), sum(y['death'] for y in years)),
          (len(kr), len(po), len(mr)))

unc = load_ts(TS1, r'export const FULL_UNCERTAINTY: Record')
if unc:
    check('[~] mrliči', unc['death']['withUncertain'],
          sum(1 for r in mr if any('[~]' in (r[k] or '') for k in ('datum', 'pokojni', 'hisa', 'spol', 'starost', 'vzrok_opomba'))))
    check('[~] krsti', unc['baptism']['withUncertain'],
          sum(1 for r in kr if any('[~]' in (r[k] or '') for k in ('datum', 'otrok', 'hisa', 'oce', 'mati', 'botri'))))

names = load_ts(TS1, r'export const FULL_NAMES: FullNames')
if names:
    check('imena top', (names['names'][0]['name'], names['names'][0]['count']), ('Maria', 247))

ms = load_ts(TS1, r'export const FULL_MARRIAGE_STATS: FullMarriageStats')
if ms:
    check('poroke oboje', ms['bothVillage'], sum(1 for r in po if r['znotraj_gribelj'] == 'da'))

# P1099: preostali agregati — kazala, imena, negotovosti po poljih, poroke, leta, zanimivosti
def _clean_person(s):
    s = re.sub(r'\([^)]*\)', '', (s or '').replace('**', ''))
    return s.strip(' .;')


def _surname_father(person):
    p = _clean_person(person)
    if p in ('—', '-', '[~]', ''):
        return None
    p = p.replace('[~]', '').replace('[', '').replace(']', '').strip()
    parts = p.split()
    return parts[-1].strip('.,;') if len(parts) >= 2 else None


def _surname_death(name):
    n = re.sub(r'\[~\]|\[priimek ~\]|\[ime ~\]', '', name or '')
    n = re.sub(r'\(.*?\)', '', n).replace('**', '').strip(' .;')
    p = n.split()
    return p[-1] if len(p) >= 2 else None


def _surname_index(rows, fn, key):
    idx = collections.defaultdict(list)
    for r in rows:
        s = fn(r[key])
        y = year_of(r['datum'])
        if s and y:
            idx[s].append(y)
    return [{'surname': s, 'count': len(ys), 'from': min(ys), 'to': max(ys)}
            for s, ys in sorted(idx.items(), key=lambda kv: (-len(kv[1]), kv[0].lower()))]


sd_ts = load_ts(TS1, r'export const FULL_SURNAMES_DEATH: FullSurname[]')
if sd_ts:
    check('kazalo priimkov pokojnih (FULL_SURNAMES_DEATH)', sd_ts, _surname_index(mr, _surname_death, 'pokojni'))
sf_ts = load_ts(TS1, r'export const FULL_SURNAMES_FATHER: FullSurname[]')
if sf_ts:
    check('kazalo priimkov očetov (FULL_SURNAMES_FATHER)', sf_ts, _surname_index(kr, _surname_father, 'oce'))

if names:
    def _first_name(s):
        n = re.sub(r'\(.*?\)', '', (s or '').replace('**', '')).replace('[~]', '').strip(' .;')
        p = n.split()
        return p[0].strip('.,;') if p else None
    _ny = collections.defaultdict(list)
    for r in kr:
        n = _first_name(r['otrok'])
        y = year_of(r['datum'])
        if n and y:
            _ny[n].append(y)
    exp_names = {'names': [{'name': n, 'count': len(ys), 'from': min(ys), 'to': max(ys)}
                           for n, ys in sorted(_ny.items(), key=lambda kv: (-len(kv[1]), kv[0].lower()))],
                 'counted': sum(len(v) for v in _ny.values()),
                 'unnamed': len(kr) - sum(len(v) for v in _ny.values()),
                 'distinct': len(_ny)}
    check('krstna imena (FULL_NAMES)', names, exp_names)

if unc:
    def _unc(rows, fields):
        return {'total': len(rows),
                'withUncertain': sum(1 for r in rows if any('[~]' in (r[f] or '') for f in fields)),
                'fields': [{'field': f, 'count': sum(1 for r in rows if '[~]' in (r[f] or ''))} for f in fields]}
    exp_unc = {'baptism': _unc(kr, ['datum', 'otrok', 'hisa', 'oce', 'mati', 'botri']),
               'marriage': _unc(po, ['datum', 'zenin', 'nevesta']),
               'death': _unc(mr, ['datum', 'pokojni', 'hisa', 'spol', 'starost', 'vzrok_opomba'])}
    check('negotova branja po poljih (FULL_UNCERTAINTY)', unc, exp_unc)

if ms:
    def _has(v):
        return bool((v or '').strip())
    _md = collections.defaultdict(lambda: {'total': 0, 'both': 0})
    for r in po:
        if r['leto'].isdigit():
            d = _md[int(r['leto']) // 10 * 10]
            d['total'] += 1
            if _has(r['zenin_hisa_griblje']) and _has(r['nevesta_hisa_griblje']):
                d['both'] += 1
    exp_ms = {'total': len(po),
              'bothVillage': sum(1 for r in po if r['znotraj_gribelj'] == 'da'),
              'groomWithHouse': sum(1 for r in po if _has(r['zenin_hisa_griblje'])),
              'brideWithHouse': sum(1 for r in po if _has(r['nevesta_hisa_griblje'])),
              'bothWithHouse': sum(1 for r in po if _has(r['zenin_hisa_griblje']) and _has(r['nevesta_hisa_griblje'])),
              'neitherWithHouse': sum(1 for r in po if not _has(r['zenin_hisa_griblje']) and not _has(r['nevesta_hisa_griblje'])),
              'decades': [{'decade': d, **_md[d]} for d in sorted(_md)]}
    check('poroke izvor zakoncev (FULL_MARRIAGE_STATS)', ms, exp_ms)

if years:
    _yc = collections.defaultdict(lambda: {'baptism': 0, 'marriage': 0, 'death': 0})
    for r in kr:
        y = year_of(r['datum'])
        if y: _yc[y]['baptism'] += 1
    for r in mr:
        y = year_of(r['datum'])
        if y: _yc[y]['death'] += 1
    for r in po:
        if r['leto'].isdigit(): _yc[int(r['leto'])]['marriage'] += 1
    check('letni potek po letih (FULL_YEARS)', years, [{'y': y, **_yc[y]} for y in sorted(_yc)])

hl = load_ts(TS1, r'export const FULL_HIGHLIGHTS: FullHighlights')
if hl:
    def _num_age(s):
        x = (s or '').replace('[~]', '').strip()
        return float(x.replace(',', '.')) if re.fullmatch(r'\d+([.,]\d+)?', x) else None
    _old = sorted(((a, r) for r in mr if (a := _num_age(r['starost'])) is not None), key=lambda t: -t[0])[:5]
    exp_old = [{'name': r['pokojni'], 'year': year_of(r['datum']),
                'age': int(a) if a == int(a) else a, 'house': r['hisa'],
                'book': r['knjiga'], 'img': r['slika']} for a, r in _old]
    check('zanimivosti najstarejši (FULL_HIGHLIGHTS.oldest)', hl['oldest'], exp_old)

    def _word_years(word):
        c = collections.Counter()
        for r in mr:
            if word.lower() in (r['vzrok_opomba'] or '').lower():
                y = year_of(r['datum'])
                if y: c[y] += 1
        return [{'y': y, 'count': c[y]} for y in sorted(c)]
    check('zanimivosti Cholera (FULL_HIGHLIGHTS)', hl['cholera'], _word_years('Cholera'))
    check('zanimivosti Blattern (FULL_HIGHLIGHTS)', hl['blattern'], _word_years('Blattern'))
    _dg = collections.defaultdict(list)
    for r in mr:
        _dg[(r['knjiga'], r['slika'], r['datum'])].append(r)
    exp_multi = [{'date': k[2], 'names': [r['pokojni'] for r in v], 'house': v[0]['hisa'],
                  'book': k[0], 'img': k[1]}
                 for k, v in _dg.items()
                 if len(v) >= 3 and len({r['hisa'] for r in v}) == 1 and v[0]['hisa']]
    check('zanimivosti večkratni zapisi (FULL_HIGHLIGHTS)', hl['multipleDeaths'], exp_multi)
    _bg = collections.Counter((r['datum'], r['oce'], r['mati']) for r in kr if r['oce'])
    check('zanimivosti dvojni krsti (FULL_HIGHLIGHTS)', hl['twinBaptismGroups'],
          sum(1 for v in _bg.values() if v == 2))

print()
if errors:
    print('NAPAKE:')
    for e in errors:
        print(' -', e)
    sys.exit(1)
print('P1065: vse kontrole zelene.')
