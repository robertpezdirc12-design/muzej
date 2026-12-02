# -*- coding: utf-8 -*-
"""P271: PIL-nadomestje za make_scan_rows.ps1 — cropi skena sNN.jpg po istem receptu.

Geometrija (1:1 iz PS1): landscape razpon ~2120×1500; leva/desna stran na
mid=w/2; 8 vrsticnih pasov y0=140, bandH=170 (L_r1..L_r8, R_r1..R_r8);
dates_top (0,140,300×700) in dates_bot (0,800,300×700) — stolpec datumov.

Uporaba:  python3 make_scan_rows.py 38 39 40   (iz mape p267-work)
Izhod:    sNN_L_rK.jpg, sNN_R_rK.jpg, sNN_dates_top.jpg, sNN_dates_bot.jpg
"""
import sys, os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
Y0, BAND_H, ROWS = 140, 170, 8


def crop_scan(n: int) -> None:
    src_path = os.path.join(HERE, f"s{n:02d}.jpg")
    im = Image.open(src_path)
    w, h = im.size
    mid = w // 2

    def save(name: str, x: int, y: int, cw: int, ch: int) -> None:
        cw = min(cw, w - x)
        ch = min(ch, h - y)
        if cw <= 0 or ch <= 0:
            return
        im.crop((x, y, x + cw, y + ch)).save(os.path.join(HERE, f"s{n:02d}_{name}.jpg"), quality=90)

    for i in range(ROWS):
        y = Y0 + i * BAND_H
        save(f"L_r{i+1}", 0, y, mid, BAND_H)
        save(f"R_r{i+1}", mid, y, w - mid, BAND_H)
    save("dates_top", 0, 140, 300, 700)
    save("dates_bot", 0, 800, 300, 700)
    print(f"ok s{n:02d} {w}x{h}")


if __name__ == "__main__":
    for arg in sys.argv[1:]:
        crop_scan(int(arg))