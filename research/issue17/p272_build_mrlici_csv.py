#!/usr/bin/env python3
"""Iz p271 (mrliški prepis 1:1) izpelje strojno berljiv register CSV.
Prepis se ne spreminja; oblike in oznake [~] se ohranijo dobesedno."""
import csv, re
SRC='research/issue17/p271-griblje-mrlici-1to1.md'
OUT='research/issue17/p272-griblje-mrlici-register.csv'
book=None; rows=[]
for l in open(SRC,encoding='utf-8'):
    m=re.search(r'Knjiga (017\d\d|041\d\d)',l)
    if l.startswith('##') and m: book=m.group(1)
    if l.startswith('| b'):
        c=[x.strip() for x in l.rstrip('\n').split('|')[1:-1]]
        if len(c)>=7: rows.append([book]+c[:7])
with open(OUT,'w',newline='',encoding='utf-8') as f:
    w=csv.writer(f); w.writerow(['knjiga','slika','datum','pokojni','hisa','spol','starost','vzrok_opomba']); w.writerows(rows)
print(OUT, len(rows))
