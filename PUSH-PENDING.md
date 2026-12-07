# Push čaka — potekel GitHub token

**Stanje:** lokalni repozitorij je **čist** (`git status` brez sprememb).
Zadnji uspešno pushan commit: **d03948f** (P1166).
Nepushani commit: **416e01b** (P1167).

## Kaj je treba narediti

Nov fine-grained/classic token za `robertpezdirc12-design/muzej` z pravico `contents: write`, nato:

```bash
cd /home/user/muzej
git push https://<NOV_TOKEN>@github.com/robertpezdirc12-design/muzej.git HEAD:main
```

## Kaj vsebuje 416e01b

- `research/issue17/p271-griblje-mrlici-1to1.md` — 3 popravki datumov b121
  (Dorothea 1. 5. → **7. 5.**, Vurich 11. 9. → **17. 9.**, Kambisch `2da Junii` zapisan v opombo)
- `research/issue17/p272-griblje-mrlici-register.csv` — regeneriran
- `research/issue17/p274-griblje-mrlici-negotova-branja.md` — regeneriran
- `research/issue17/p273-griblje-mrlici-{hise-casovnica,kazalo}.md` — regenerirana
- `research/issue17/p277-griblje-mrlici-preverba-negotovih-branj.md` — prepisan razdelek b121
  (zgodovina obeh napačnih analiz + dokazi), statistika **236 / 29 / 36**, seznam **29 popravkov**
- `research/issue17/p277-work2/` — 80 novih izrezov z dokazi (79 MB)
- `worklog.md` — vnos P1167
