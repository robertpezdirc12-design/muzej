// P1053 — POSAMEZNI VPISI polnih prepisov matrik Gribelj (brskalnik vpisov).
// GENERIRANO: scripts/p1051_build_parish_full.py iz registrov p269/p267/p272.
// NE UREJAJ ROČNO. Zapisi so dobesedni (negotova branja [~]); brez rodoslovnih sklepov.

export interface FullRecord {
  s: "b" | "m" | "d"; y: number; date: string; book: string; img: string;
  house: string; hs: string[]; title: string; detail: string; u: boolean; tw: boolean; mo: number | null;
}

export const FULL_RECORDS: FullRecord[] = [
  {
    "s": "b",
    "y": 1797,
    "date": "11. 11. 1797",
    "book": "01729",
    "img": "b009",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus Križan · mati: (samo priimek) Felich · botri: Georgius Poderz, Dorothea Princz",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1797,
    "date": "11. 5. 1797",
    "book": "01729",
    "img": "b005",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Joannes",
    "detail": "oče: Joannes Straus · mati: Barbara Pederz · botri: Stanislaus Krishan, Maria Pederez",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1797,
    "date": "14. 10. 1797 [~]",
    "book": "01729",
    "img": "b009",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Anna",
    "detail": "oče: Andreas Princz [~] · mati: Dorothea, roj. Paulichich [~] · botri: Marcus Pederer, Dorothea Simec",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1797,
    "date": "14. 12. 1797",
    "book": "01729",
    "img": "b010",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Joannes Evangelista",
    "detail": "oče: Joannes Brinc · mati: Anna Križan · botri: Georgius Šimec, Marina ... [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1797,
    "date": "14. 2. 1797",
    "book": "01729",
    "img": "b003",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Ana",
    "detail": "oče: Georgius Leparez · mati: Catharina Vupar · botri: Joanes Pederz, Anna Pederz",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1797,
    "date": "14. 7. 1797",
    "book": "01729",
    "img": "b006",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Barbara",
    "detail": "oče: Georgius Jutkovich [~] · mati: Catharina Papchich · botri: Georgius Pederz, Catharina Simez",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1797,
    "date": "2. 11. 1797",
    "book": "01729",
    "img": "b009",
    "house": "",
    "hs": [],
    "title": "Martinus",
    "detail": "oče: Nicolaus ... [~] · mati: Maria Kreimannin [~] · botri: ... [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1797,
    "date": "2. 5. 1797",
    "book": "01729",
    "img": "b004",
    "house": "",
    "hs": [],
    "title": "Johanna",
    "detail": "oče: Michael Brankal · mati: Margaretha Stichite [~] · botri: [~], Rosalia Pille... [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1797,
    "date": "25. 3. 1797",
    "book": "01729",
    "img": "b004",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Georgius",
    "detail": "oče: Georgius Jastlevich · mati: Ana Vranesich · botri: Mathias Klepetz, Barbara Klepetz",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1797,
    "date": "26. 2. 1797",
    "book": "01729",
    "img": "b003",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Georgius",
    "detail": "oče: Matthias Jurich · mati: Margaretha Simich · botri: Georgius Paderz, Dorothea Paderz",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1797,
    "date": "28. 1. 1797",
    "book": "01729",
    "img": "b004",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Punitich · mati: Dorothea Horvath · botri: Michael Jakovchich, Anna Jakovchich",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1797,
    "date": "28. 3. 1797",
    "book": "01729",
    "img": "b004",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Michael",
    "detail": "oče: Georgius Šimec · mati: Catharina Felich · botri: Joannes Gelich, Anna Jakovchich",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1797,
    "date": "29. 12. 1797",
    "book": "01729",
    "img": "b010",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Filak · mati: Anna Staresinich · botri: Nicolaus Jakovchich, Maria Jurich",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1797,
    "date": "3. 8. 1797",
    "book": "01729",
    "img": "b006",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Mathias",
    "detail": "oče: Georgius Šimec · mati: Anna Šimec · botri: Joanes Pederz, Dorothea Pederez",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1797,
    "date": "30. 8. 1797",
    "book": "01729",
    "img": "b007",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Joannes",
    "detail": "oče: Georgius Šimec · mati: Catharina · botri: Georgius Šimec, Maria Poseg",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1797,
    "date": "4. 5. 1797",
    "book": "01729",
    "img": "b005",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Dorothea",
    "detail": "oče: Stanislaus Millek · mati: Maria Jastovshich · botri: Michael Poseg, Anna Jastovshich",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1797,
    "date": "4. 7. 1797",
    "book": "01729",
    "img": "b006",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Petrus",
    "detail": "oče: Michael Segina · mati: Anna Hombitsch [~] · botri: Petrus Horvath, Barbara Hobanich",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1797,
    "date": "4. 8. 1797",
    "book": "01729",
    "img": "b006",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Brinc · mati: Catharina Posseg · botri: Mathias Križan, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1797,
    "date": "5. 10. 1797 [~]",
    "book": "01729",
    "img": "b008",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Joannes",
    "detail": "oče: Joannes Shimez · mati: Anna, roj. Vefastitich · botri: Nicolaus Jakovchich, Catharina Shimez",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1797,
    "date": "5. 10. 1797 [~]",
    "book": "01729",
    "img": "b008",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Marcus",
    "detail": "oče: Mathias Jastovshich · mati: Dora, roj. Luzovich · botri: Michael Jakovchich, Catharina Filich",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1797,
    "date": "januar 1797 [~]",
    "book": "01729",
    "img": "b003",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Georgius",
    "detail": "oče: Stanislaus Pederz · mati: Barbara Posegg · botri: Michael Posegg, Maria Pederz",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1797,
    "date": "22. 11. 1797",
    "book": "01734",
    "img": "b100",
    "house": "",
    "hs": [],
    "title": "Dorothea Bederz [~]",
    "detail": "ž · 42 [~] let · pokop pri sv. Martinu [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1797,
    "date": "30. 12. 1797",
    "book": "01734",
    "img": "b100",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "Anna Drinez [~]",
    "detail": "ž · 12 let",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1798,
    "date": "11. 6. 1798",
    "book": "01729",
    "img": "b014",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Petrus",
    "detail": "oče: Michael Jasovchich · mati: Anna, roj. Horvatchich · botri: Joannes ... [~], Anna Krishan",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1798,
    "date": "12. 2. 1798",
    "book": "01729",
    "img": "b011",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Marcus",
    "detail": "oče: Joannes Shimez · mati: Maria Poteg · botri: Joanes Pederez, Ana Pederez",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1798,
    "date": "13. 1. 1798",
    "book": "01729",
    "img": "b010",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Marcus",
    "detail": "oče: Mathias Filak · mati: Anna Post... [~] · botri: Georgius Post, Anna Simez",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1798,
    "date": "17. 7. 1798",
    "book": "01729",
    "img": "b014",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Mathias",
    "detail": "oče: Nicolaus Brincz · mati: Dora Klepez · botri: Michael Boscheg, Catharina Krishan",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1798,
    "date": "17. 7. 1798",
    "book": "01729",
    "img": "b014",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Peter",
    "detail": "oče: Jure Pederz · mati: Ana Šimec · botri: Mathias Filak, Catharina Klobuchar",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1798,
    "date": "20. 11. 1798",
    "book": "01729",
    "img": "b019",
    "house": "",
    "hs": [],
    "title": "Georgius",
    "detail": "oče: Stanez Pederz · mati: Barbara Posheg · botri: Ivan Pewenz [~], Maria Posheg",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1798,
    "date": "22. 3. 1798",
    "book": "01729",
    "img": "b012",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Dorothea",
    "detail": "oče: Joanes Pederz · mati: Maria Simonich · botri: Marcus Rust, Margaretha Olich",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1798,
    "date": "22. 9. 1798",
    "book": "01729",
    "img": "b017",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Catharina",
    "detail": "oče: Mathe Dehlich · mati: Catharina Maleshich · botri: Mathe Krishan, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1798,
    "date": "24. 4. 1798",
    "book": "01729",
    "img": "b013",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Petrus",
    "detail": "oče: Joannes Krishan · mati: Catharina, roj. Musz · botri: Nicolaus Brincz, Margaretha ... [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1798,
    "date": "26./27. 12. 1798",
    "book": "01729",
    "img": "b019",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Catharina",
    "detail": "oče: Nicolaus Jurojevchich · mati: Catharina Krijchan · botri: Mathias Jaslichich [~], Dora Kral",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1798,
    "date": "27. 9. 1798",
    "book": "01729",
    "img": "b017",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Jure",
    "detail": "oče: Mathe Jaslevich · mati: Ana Pederz · botri: Stane Klepez, Maria Klepez",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1798,
    "date": "28. 8. 1798",
    "book": "01729",
    "img": "b016",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Mathias",
    "detail": "oče: Ivan Hlebez · mati: Catharina Krijchan · botri: Jure Shimez, Mare Kral",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1798,
    "date": "29. 7. 1798",
    "book": "01729",
    "img": "b015",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Anna",
    "detail": "oče: Michael Jorgevchich · mati: Barbara, roj. Brincz · botri: Mathias Jastovshich, Barbara Stareshinich",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1798,
    "date": "30. 11. 1798",
    "book": "01729",
    "img": "b019",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Nicolaus",
    "detail": "oče: Michael Krijchan · mati: Catharina Strube · botri: Nicolaus Fillak, Catharina Pederz",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1798,
    "date": "30. 3. 1798",
    "book": "01729",
    "img": "b012",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Catharina",
    "detail": "oče: Paulus Maletich [~] · mati: Catharina Križan · botri: Marcus Pederz, Catharina Križan",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1798,
    "date": "4. 12. 1798",
    "book": "01729",
    "img": "b019",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Mathias",
    "detail": "oče: Nicolaus Shimaz · mati: Maria Klepez · botri: Gregorius Pederz, Ana Krijchan",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1798,
    "date": "7. 11. 1798",
    "book": "01729",
    "img": "b018",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Georgius",
    "detail": "oče: Joannes Filič · mati: Maria, roj. Križan · botri: Joannes Vith, Anna Jakovchich",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1798,
    "date": "1. 7. 1798",
    "book": "01734",
    "img": "b101",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Mathia Bosheg [~]",
    "detail": "m · 2 let",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1798,
    "date": "10. 5. 1798",
    "book": "01734",
    "img": "b101",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Catharina [~]",
    "detail": "ž · 12 [~] let",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1798,
    "date": "12. 5. 1798",
    "book": "01734",
    "img": "b101",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Joannes [~]",
    "detail": "m · 7 [~] let · v viru tudi rdeča številka 39 [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1798,
    "date": "12. 7. 1798",
    "book": "01734",
    "img": "b101",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Ana [~]",
    "detail": "ž · 1 let",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1798,
    "date": "16. 6. 1798",
    "book": "01734",
    "img": "b101",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Mathias Schimegh [~]",
    "detail": "m · 2 let",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1798,
    "date": "17. 7. 1798",
    "book": "01734",
    "img": "b101",
    "house": "9 (tudi 16) [~]",
    "hs": [],
    "title": "Michael Fellak [~]",
    "detail": "m · 2½ let",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1798,
    "date": "21. 11. 1798",
    "book": "01734",
    "img": "b102",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Georgius [~]",
    "detail": "m · 14 [~] let · vpis zelo zbledel",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1798,
    "date": "22. 4. 1798",
    "book": "01734",
    "img": "b100",
    "house": "",
    "hs": [],
    "title": "Dorothea ... [~]",
    "detail": "ž · 72 let · hectica",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1798,
    "date": "23. 9. 1798",
    "book": "01734",
    "img": "b102",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Mathe Filak [~]",
    "detail": "m · 3 let",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1798,
    "date": "24. 3. 1798",
    "book": "01734",
    "img": "b100",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Maria Simez",
    "detail": "ž · 60 let · phthisis [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1798,
    "date": "24. 4. 1798",
    "book": "01734",
    "img": "b100",
    "house": "23 [~]",
    "hs": [],
    "title": "Georgius Kristian",
    "detail": "m · 38 [~] let",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1798,
    "date": "25. 8. 1798",
    "book": "01734",
    "img": "b101",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Joannes [~]",
    "detail": "m · 6 let",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1798,
    "date": "26. 11. 1798",
    "book": "01734",
    "img": "b102",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Jure Shimuz [~]",
    "detail": "m · 15 let",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1798,
    "date": "26. 4. 1798",
    "book": "01734",
    "img": "b100",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Anna Krishan",
    "detail": "ž · 4 let",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1798,
    "date": "26. 5. 1798",
    "book": "01734",
    "img": "b101",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Maria Lukinich [~]",
    "detail": "ž · 5 let",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1798,
    "date": "3. 4. 1798",
    "book": "01734",
    "img": "b100",
    "house": "",
    "hs": [],
    "title": "Michael Simech",
    "detail": "m · 1 let",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1798,
    "date": "3. 6. 1798",
    "book": "01734",
    "img": "b101",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Catharina [~]",
    "detail": "ž · 9 let",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1798,
    "date": "30. 5. 1798",
    "book": "01734",
    "img": "b101",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Joannes [~]",
    "detail": "m · 5 [~] let · kraj zapisan »Drible«",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1798,
    "date": "4. 10. 1798",
    "book": "01734",
    "img": "b102",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Dora Krishan",
    "detail": "ž · 54 let",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1798,
    "date": "5. 4. 1798",
    "book": "01734",
    "img": "b100",
    "house": "7 [~]",
    "hs": [],
    "title": "Catharina Savab [~]",
    "detail": "ž · 31 let · phrenosis [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1798,
    "date": "6. 3. 1798",
    "book": "01734",
    "img": "b100",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Marcus Paderz",
    "detail": "m · 14 [~] let",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1798,
    "date": "6. 7. 1798",
    "book": "01734",
    "img": "b101",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Michael Schimez",
    "detail": "m · 1 let",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1798,
    "date": "9. 3. 1798",
    "book": "01734",
    "img": "b100",
    "house": "5 [~]",
    "hs": [],
    "title": "Michael Paderz",
    "detail": "m · 8 [~] let · pokop pri sv. Vidu [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1799,
    "date": "10. 3. 1799",
    "book": "01729",
    "img": "b021",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Marcus",
    "detail": "oče: Jure Strufs · mati: Dora Pederz · botri: Marco Rufs, Mare Pederz",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1799,
    "date": "10. 6. 1799",
    "book": "01729",
    "img": "b023",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Maria",
    "detail": "oče: Mathe Shimaz · mati: Catharina Jurjevchich · botri: Marco Rufs, Ana Shimaz",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1799,
    "date": "15. 1. 1799",
    "book": "01729",
    "img": "b020",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Maria",
    "detail": "oče: Marco Pederz · mati: Dora Chomitsch [~] · botri: Jure Krijchan, Ana Urich",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1799,
    "date": "16. 6. 1799",
    "book": "01729",
    "img": "b023",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Peter",
    "detail": "oče: Michael Bosheg · mati: Mare Priyanovich · botri: Jure Shimaz, Dora ... [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1799,
    "date": "18. 5. 1799",
    "book": "01729",
    "img": "b022",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Maria",
    "detail": "oče: Moriz Shimez · mati: Ana Kambitch · botri: Nicloy Jarofchich, Catharina Fillak",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1799,
    "date": "20. 7. 1799",
    "book": "01729",
    "img": "b023",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Maria",
    "detail": "oče: Micha Brincz · mati: Ana Jankovich · botri: Michael Postheg, Catharina Krishan",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1799,
    "date": "20. 8. 1799",
    "book": "01729",
    "img": "b024",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Anna",
    "detail": "oče: Mico Postheg · mati: Catharina ... [~] · botri: Ivan ... [~], ... [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1799,
    "date": "22. 3. 1799",
    "book": "01729",
    "img": "b021",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Georgius",
    "detail": "oče: Ivan Schimez · mati: Mare Bosheg · botri: Ivan Pestan, Ana Pestan",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1799,
    "date": "22. 5. 1799",
    "book": "01729",
    "img": "b023",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Catharina",
    "detail": "oče: Ivan Besderz · mati: Marinna ... [~] · botri: Ivan ... [~], Dora ... [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1799,
    "date": "23. 5. 1799",
    "book": "01729",
    "img": "b023",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Maria",
    "detail": "oče: Mathe Tillak · mati: Ana Josefchich · botri: Nicola Josefchich, Mare Vurh",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1799,
    "date": "24. 2. 1799",
    "book": "01729",
    "img": "b020",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Vith · mati: Maria, roj. ... [~] · botri: Martinus Prodan, Maria ... [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1799,
    "date": "24. 2. 1799 [~]",
    "book": "01729",
    "img": "b021",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Georgius",
    "detail": "oče: Nicolaus Filak · mati: Catharina, roj. Pederz · botri: Mathias Vith, Dora Stareshimez",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1799,
    "date": "25. 8. 1799",
    "book": "01729",
    "img": "b024",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Mathias",
    "detail": "oče: Jure Shimez · mati: Catharina Fillak · botri: Mathe Fillak, Ane Jakofchich",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1799,
    "date": "27. 11. 1799",
    "book": "01729",
    "img": "b026",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Maria",
    "detail": "oče: Ivan Cuzinich · mati: Ana Zachorich · botri: Jure Gersin, Ana Vinkovich",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1799,
    "date": "29. 1. 1799",
    "book": "01729",
    "img": "b020",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Mathe",
    "detail": "oče: Mathe Josefchich · mati: Dora Burlovich [~] · botri: Michael Josefchich, Ana Fillak",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1799,
    "date": "5. 8. 1799",
    "book": "01729",
    "img": "b024",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria",
    "detail": "oče: Mico Sunitch · mati: Maria Horvath · botri: Mico Josefchich, Ana Josefchich",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1799,
    "date": "9. 12. 1799",
    "book": "01729",
    "img": "b026",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Brinz · mati: Catharina Bosheg · botri: Mathe Krishan, Mare Russ",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1799,
    "date": "10. 8. 1799",
    "book": "01734",
    "img": "b103",
    "house": "17 [~]",
    "hs": [],
    "title": "Ivan Shimaz [~]",
    "detail": "m · 1 let",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1799,
    "date": "11. 8. 1799",
    "book": "01734",
    "img": "b103",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Georg Pezdirc",
    "detail": "m · 4½ mes. [~] let",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1799,
    "date": "14. 12. 1799",
    "book": "01734",
    "img": "b105",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Ana Kralj [~]",
    "detail": "ž · 7 let",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1799,
    "date": "14. 12. 1799",
    "book": "01734",
    "img": "b105",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Ivan Krishan",
    "detail": "m · 6 let · vermes",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1799,
    "date": "16. 2. 1799",
    "book": "01734",
    "img": "b103",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Maria Krishan",
    "detail": "ž · 45 let",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1799,
    "date": "16. 7. 1799",
    "book": "01734",
    "img": "b103",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Ivan [~]",
    "detail": "m · 4 let",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1799,
    "date": "18. 3. 1799",
    "book": "01734",
    "img": "b103",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Mathe [~]",
    "detail": "m · 2 mes. [~] let",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1799,
    "date": "20. 3. 1799",
    "book": "01734",
    "img": "b103",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Mathe Vurih [~]",
    "detail": "m · 50 let",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1799,
    "date": "22. 9. 1799",
    "book": "01734",
    "img": "b104",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Mathe Brinz",
    "detail": "m · 24 let",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1799,
    "date": "25. 12. 1799",
    "book": "01734",
    "img": "b105",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Chatharina Pezdirc",
    "detail": "ž · 80 let · senectus",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1799,
    "date": "25. 9. 1799",
    "book": "01734",
    "img": "b104",
    "house": "",
    "hs": [],
    "title": "Mare Schimaz",
    "detail": "ž · 60 let",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1799,
    "date": "27. 8. 1799",
    "book": "01734",
    "img": "b104",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Dora [~]",
    "detail": "ž · 2 let · dysenteria",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1799,
    "date": "28. 10. 1799",
    "book": "01734",
    "img": "b104",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Dora Shimez",
    "detail": "ž · 14 let",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1799,
    "date": "29. 12. 1799",
    "book": "01734",
    "img": "b105",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Anna Brinz",
    "detail": "ž · 30 let · febres",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1799,
    "date": "29. 4. 1799",
    "book": "01734",
    "img": "b103",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Mare Shimaz [~]",
    "detail": "ž · 54 let",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1799,
    "date": "29. 7. 1799",
    "book": "01734",
    "img": "b103",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Peter Pezdirc",
    "detail": "m · 1 let",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1799,
    "date": "4. 7. 1799",
    "book": "01734",
    "img": "b103",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Peter [~]",
    "detail": "m · 2 let",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1800,
    "date": "10. 3. 1800",
    "book": "01729",
    "img": "b028",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Georgius",
    "detail": "oče: Georgius Leparec · mati: Catharina Zainar · botri: Joan Buzlia [~], Maria Pederz",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1800,
    "date": "10. 6. 1800",
    "book": "01729",
    "img": "b030",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus Feliak · mati: Anna Kambitsch · botri: Joan Vuteri [~], Ana Jakovchich",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1800,
    "date": "11. 9. 1800",
    "book": "01729",
    "img": "b031",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Catharina",
    "detail": "oče: Michael Jakovchich · mati: Anna Galovez · botri: Joan Millek, Anna Simich",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1800,
    "date": "16. 2. 1800",
    "book": "01729",
    "img": "b027",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Dorothea (dvojčica)",
    "detail": "oče: Joannes Filak · mati: Maria Križan · botri: Nicolaus Jasovchich, Maria Vasej [~]",
    "u": true,
    "tw": true,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1800,
    "date": "16. 2. 1800",
    "book": "01729",
    "img": "b027",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Georgius (dvojček)",
    "detail": "oče: Joannes Filak · mati: Maria Križan · botri: Nicolaus Jasovchich, Maria Vasej [~]",
    "u": true,
    "tw": true,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1800,
    "date": "18. 1. 1800",
    "book": "01729",
    "img": "b027",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Maria",
    "detail": "oče: Stanislaus Millek · mati: Maria, roj. Jakovchich · botri: Michael Perek, Anna Jakovchich",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1800,
    "date": "2. 9. 1800",
    "book": "01729",
    "img": "b031",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Anna",
    "detail": "oče: Thomas Pederz · mati: Maria Boshek · botri: Gregorius Pederz, Ana Pederz",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1800,
    "date": "20. 2. 1800",
    "book": "01729",
    "img": "b027",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Jakovchich · mati: Dorothea Bushovez · botri: Nicolaus Bushovez, Maria Felliak",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1800,
    "date": "25. 2. 1800",
    "book": "01729",
    "img": "b028",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Georgius",
    "detail": "oče: Mathe Križan · mati: Catharina Mihelič · botri: Marko Simetz, Anna Feliak",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1800,
    "date": "27. 11. 1800",
    "book": "01729",
    "img": "b032",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Joannes",
    "detail": "oče: Nicolaus Jakovčič · mati: Ana Brinc · botri: Joannes Feliak, Ana Shimec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1800,
    "date": "27. 5. 1800",
    "book": "01729",
    "img": "b030",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Peter",
    "detail": "oče: Joan Simez · mati: Anna Delebitsch · botri: Nicolaus Jalovchich [~], Anna Simez",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1800,
    "date": "28. 9. 1800",
    "book": "01729",
    "img": "b031",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Michael",
    "detail": "oče: Mathias Dehlich · mati: Catharina Malleshich · botri: Mathias Krishan, Ana Krishan",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1800,
    "date": "4. 8. 1800",
    "book": "01729",
    "img": "b030",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Anna",
    "detail": "oče: Georgius Šimec · mati: Anna Šimec · botri: Marko Pederz, Anna Pederz",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1800,
    "date": "7. 10. 1800 [~]",
    "book": "01729",
    "img": "b032",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Nicolaus",
    "detail": "oče: Michael Juritsch · mati: Maria Horvat · botri: Nicolaus Jakovčič, Dorothea Jakovčič",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1800,
    "date": "12. 1. 1800",
    "book": "01734",
    "img": "b105",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Dorothea Millik [~]",
    "detail": "ž · 63 let · senectus",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1800,
    "date": "13. 2. 1800",
    "book": "01734",
    "img": "b105",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Michael Brinz",
    "detail": "m · 32 let · febres",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1800,
    "date": "14. 3. 1800",
    "book": "01734",
    "img": "b105",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Georgius [~]",
    "detail": "m · 56 let · hekticus [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1800,
    "date": "18. 10. 1800",
    "book": "01734",
    "img": "b107",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Ana Krishan",
    "detail": "ž · 71 let · Mich. Ost... [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1800,
    "date": "18. 5. 1800",
    "book": "01734",
    "img": "b106",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Maria Brinz",
    "detail": "ž · ½ let · vermes",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1800,
    "date": "19. 8. 1800",
    "book": "01734",
    "img": "b107",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Georgius Krissan",
    "detail": "m · ½ let · Joan Kokall, coop.",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1800,
    "date": "2. 6. 1800",
    "book": "01734",
    "img": "b106",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Mare Shimez",
    "detail": "ž · 1 let",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1800,
    "date": "21. 11. 1800",
    "book": "01734",
    "img": "b107",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Mathia Malesitsch [~]",
    "detail": "m · 70 let · Joan Kokall, coop.",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1800,
    "date": "22. 8. 1800",
    "book": "01734",
    "img": "b107",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Maria Maletsh [~]",
    "detail": "ž · 60 let · Joan Kokall, coop.",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1800,
    "date": "3. 3. 1800",
    "book": "01734",
    "img": "b105",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Anna Simmez",
    "detail": "ž · 6 let · febres",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1800,
    "date": "3. 3. 1800",
    "book": "01734",
    "img": "b105",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Osvaldus Jerman [~]",
    "detail": "m · 60 let · senectus",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1801,
    "date": "1. 11. 1801",
    "book": "01729",
    "img": "b038",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Barbara",
    "detail": "oče: Georgius Križan · mati: Margaretha Peris · botri: Gregorius Pederz, Anna Jepat [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1801,
    "date": "1. 8. 1801",
    "book": "01729",
    "img": "b036",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Nicolaus",
    "detail": "oče: Nicolaus Feliak · mati: Catharina Bahor · botri: Peter Simez, Ana Theresia Bahor",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1801,
    "date": "15. 8. 1801",
    "book": "01729",
    "img": "b036",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Fyljak · mati: Ana Jakovchich · botri: Joanes Urih, Ane Jakovchich",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1801,
    "date": "2. 4. 1801",
    "book": "01729",
    "img": "b034",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Barbara",
    "detail": "oče: Nicolaus Šimec · mati: Maria Klepec · botri: Stanislaus Krisan, Dorothea Pederz",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1801,
    "date": "2. 8. 1801",
    "book": "01729",
    "img": "b036",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Catharina",
    "detail": "oče: Stanislaus Pederz · mati: Barbar Peteg · botri: Marko Ruus, Maria Pederz",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1801,
    "date": "20. 7. 1801",
    "book": "01729",
    "img": "b035",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Peter",
    "detail": "oče: Johan Milek · mati: Barbara ... [~] · botri: Michael Poseg, Anna Jakovchich",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1801,
    "date": "20. 9. 1801",
    "book": "01729",
    "img": "b037",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Catharina",
    "detail": "oče: Matheus Krisan · mati: Dorothea Vunich · botri: Johan Pederz, Dorothea Pederz",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1801,
    "date": "21. 5. 1801",
    "book": "01729",
    "img": "b035",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Urh · mati: Maria Pederz · botri: Marcus Pederz, Maria Pederez",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1801,
    "date": "22. 2. 1801",
    "book": "01729",
    "img": "b034",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Catharina",
    "detail": "oče: Marcus Pederz · mati: Dorothea Zhernich · botri: Mathias Krishan, Margaretha Urich",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1801,
    "date": "23. 3. 1801",
    "book": "01729",
    "img": "b034",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Joannes",
    "detail": "oče: Joan Brinz · mati: Anna Juraseschich · botri: Mathe Krisan, Maria Ruus",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1801,
    "date": "25. 6. 1801",
    "book": "01729",
    "img": "b035",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Catharina",
    "detail": "oče: Micael Pereg · mati: Maria Vranovich · botri: Joan Millek, Anne Simetz",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1801,
    "date": "28. 2. 1801",
    "book": "01729",
    "img": "b034",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Anna",
    "detail": "oče: Joan Straus · mati: Barbara Pederz · botri: Joan Pederz, Maria Krisan",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1801,
    "date": "31. 5. 1801",
    "book": "01729",
    "img": "b035",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Joannes",
    "detail": "oče: Joanis Kraal · mati: Chatharina Klepez · botri: Mathe Simetz, Catharina Hlebez",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1801,
    "date": "5. 7. 1801",
    "book": "01729",
    "img": "b035",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Michael",
    "detail": "oče: Georgius Krisan · mati: Catharina Busalia · botri: Nicolaus Brinz, Maria Urih",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1801,
    "date": "6. 11. 1801",
    "book": "01729",
    "img": "b038",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria",
    "detail": "oče: Mathe Krisan · mati: Chatharina Dehlich · botri: Johan Felich, Anna Simetz",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1801,
    "date": "7. 3. 1801",
    "book": "01729",
    "img": "b034",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus Waleschich · mati: Catharina Krisan · botri: Marcus Pederz, Catharina Krisan",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1801,
    "date": "7. 5. 1801",
    "book": "01729",
    "img": "b035",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Dorothea",
    "detail": "oče: Joannes Urh · mati: Maria Klepec · botri: Joanes Feliak, Catharina Pederz",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1801,
    "date": "9. 1. 1801",
    "book": "01729",
    "img": "b033",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Dorothea",
    "detail": "oče: Joan Lukemitch · mati: Anna Bahenitsch · botri: Jure Simez, Anna Pederz",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1801,
    "date": "1. 8. 1801",
    "book": "01734",
    "img": "b110",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Johan Brinz",
    "detail": "m · 70 let",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1801,
    "date": "10. 3. 1801",
    "book": "01734",
    "img": "b108",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Anna Simez",
    "detail": "ž · 36 let",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1801,
    "date": "11. 9. 1801",
    "book": "01734",
    "img": "b110",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Joanes Kirishan [~]",
    "detail": "m · 7 let",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1801,
    "date": "12. 8. 1801",
    "book": "01734",
    "img": "b110",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Maria Brinz",
    "detail": "ž · 7 let · Johan Kokall, coop.",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1801,
    "date": "14. 6. 1801",
    "book": "01734",
    "img": "b109",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Maria Feliak [~]",
    "detail": "ž · 1 let · Joan Kokall, coop.",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1801,
    "date": "15. 7. 1801",
    "book": "01734",
    "img": "b110",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Georg Brulla [~]",
    "detail": "m · 7 let · Mich. Ostronich [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1801,
    "date": "19. 7. 1801",
    "book": "01734",
    "img": "b110",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Anna Jakofschich [~]",
    "detail": "ž · 3 let · »eodem die«",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1801,
    "date": "19. 7. 1801",
    "book": "01734",
    "img": "b110",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Catharina Brulia [~]",
    "detail": "ž · 1½ let · »eodem die«",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1801,
    "date": "2. 7. 1801",
    "book": "01734",
    "img": "b109",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Joanes Shimez",
    "detail": "m · 4 let",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1801,
    "date": "20. 2. 1801",
    "book": "01734",
    "img": "b108",
    "house": "38 [~]",
    "hs": [],
    "title": "Dorothea Brinz",
    "detail": "ž · 40 let",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1801,
    "date": "23. 1. 1801",
    "book": "01734",
    "img": "b107",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Mathe Loporoz [~]",
    "detail": "m · 53¾ [~] let · Joan Kokall, coop.",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1801,
    "date": "23. 6. 1801",
    "book": "01734",
    "img": "b109",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Georg Febiak [~]",
    "detail": "m · 1 let · »eodem die«",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1801,
    "date": "23. 6. 1801",
    "book": "01734",
    "img": "b109",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Joan Jakofschich [~]",
    "detail": "m · ½ let · »eodem die«",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1801,
    "date": "23. 7. 1801",
    "book": "01734",
    "img": "b110",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Anna Brinz",
    "detail": "ž · 4 let · »eodem die«",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1801,
    "date": "23. 7. 1801",
    "book": "01734",
    "img": "b110",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Johan Brinz",
    "detail": "m · ½ let · »eodem die«",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1801,
    "date": "23. 7. 1801",
    "book": "01734",
    "img": "b110",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Mathe Maletsich [~]",
    "detail": "m · 3½ let · »ut supra«",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1801,
    "date": "23. 8. 1801",
    "book": "01734",
    "img": "b110",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Ana Pezdirc",
    "detail": "ž · 11 let · Joanes Kokall, coop.",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1801,
    "date": "24. 6. 1801",
    "book": "01734",
    "img": "b109",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Mathe Brinz",
    "detail": "m · 3 let",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1801,
    "date": "26. 7. 1801",
    "book": "01734",
    "img": "b110",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Joanes Straus [~]",
    "detail": "m · 5 let · Johan Kokall, coop.",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1801,
    "date": "27. 6. 1801",
    "book": "01734",
    "img": "b109",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Anna Vukamich [~]",
    "detail": "ž · 5 let",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1801,
    "date": "27. 8. 1801",
    "book": "01734",
    "img": "b110",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Cath. Deklarich [~]",
    "detail": "ž · 2½ let",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1801,
    "date": "6. 2. 1801",
    "book": "01734",
    "img": "b108",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Ana Grisin [~]",
    "detail": "ž · 15 let · Mich. Ost... [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1801,
    "date": "6. 8. 1801",
    "book": "01734",
    "img": "b110",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Barbara Millek",
    "detail": "ž · 2 [~] let · Michal Ostronich [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1801,
    "date": "9. 2. 1801",
    "book": "01734",
    "img": "b108",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Marko Krisan",
    "detail": "m · 40 [~] let · Joan Kokall, coop.",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1801,
    "date": "9. 3. 1801",
    "book": "01734",
    "img": "b108",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Maria Kraal",
    "detail": "ž · 56 let",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1801,
    "date": "9. 7. 1801",
    "book": "01734",
    "img": "b109",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Ana [~]",
    "detail": "ž · 4 let",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1802,
    "date": "16. 10. 1802",
    "book": "01729",
    "img": "b043",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Joannes",
    "detail": "oče: Georgius Klobučar · mati: Catharina · botri: Joannes Pederz, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1802,
    "date": "18. 11. 1802",
    "book": "01729",
    "img": "b044",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Joannes",
    "detail": "oče: Joanes Urih · mati: Maria ... [~] · botri: Joanes Shtraus, Ana Filijak",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1802,
    "date": "19. 6. 1802",
    "book": "01729",
    "img": "b040",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Dehlich · mati: Catharina Malleshirk · botri: Stanislaus Kirishan, Catharina Kirishan",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1802,
    "date": "24. 9. 1802",
    "book": "01729",
    "img": "b042",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Brintz · mati: Catharina Poscheg · botri: Mathias Križan, Ana Križan",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1802,
    "date": "24. 9. 1802",
    "book": "01729",
    "img": "b042",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Dorothea",
    "detail": "oče: Mathias Schimety · mati: Catharina Jurajefschitsch · botri: Georgig Schimetz, Ana Krischan",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1802,
    "date": "25. 10. 1802",
    "book": "01729",
    "img": "b044",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Mathias",
    "detail": "oče: Nicolaus Jakovčič · mati: Anna Brinc · botri: Joannes Filak, Catharina Šimec",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1802,
    "date": "28. 11. 1802",
    "book": "01729",
    "img": "b045",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Maria",
    "detail": "oče: Joannes Pefsdiertz · mati: Maria Poscheg · botri: Joanes Pefsdierz, Anna Pefsdierz",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1802,
    "date": "28. 5. 1802",
    "book": "01729",
    "img": "b040",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Joannes",
    "detail": "oče: Joannes Drulla · mati: Maria Pedierz · botri: Petro Schimetz, Catharina Loparz",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1802,
    "date": "28. 9. 1802",
    "book": "01729",
    "img": "b043",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Milleg · mati: Ana Malefitsch · botri: Michael Posheg, Ana Janofeschitsch",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1802,
    "date": "4. 8. 1802",
    "book": "01729",
    "img": "b041",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Georgius",
    "detail": "oče: Nicolaus Brinc · mati: Catharina Križan · botri: Michael Poschek, Catharina Krischan",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1802,
    "date": "9. 11. 1802",
    "book": "01729",
    "img": "b044",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Mathias",
    "detail": "oče: Petrus Kralj · mati: Helena · botri: Mathias Schimetz, Catharina Hebetz",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1802,
    "date": "12. 11. 1802",
    "book": "01734",
    "img": "b111",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Ana Brintz",
    "detail": "ž · 60 [~] let",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1802,
    "date": "12. 12. 1802",
    "book": "01734",
    "img": "b111",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Georgius Lukanitsch",
    "detail": "m · 60 let · Michael Ostronitsch",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1802,
    "date": "24. 12. 1802",
    "book": "01734",
    "img": "b111",
    "house": "",
    "hs": [],
    "title": "Ana Pozderz [~]",
    "detail": "ž · 1½ let",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1802,
    "date": "8. 2. 1802",
    "book": "01734",
    "img": "b111",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Chatarina Pezdirc",
    "detail": "ž · 60 let",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1803,
    "date": "1. 1. 1803",
    "book": "01729",
    "img": "b045",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Ana (dvojčica)",
    "detail": "oče: Nicolaus Požek · mati: Catharina Klobučar · botri: Stanislaus Mileg, Ana Zwilleg",
    "u": false,
    "tw": true,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1803,
    "date": "1. 1. 1803",
    "book": "01729",
    "img": "b045",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Maria (dvojčica)",
    "detail": "oče: Nicolaus Požek · mati: Catharina Klobučar · botri: Stanislaus Mileg, Ana Zwilleg",
    "u": false,
    "tw": true,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1803,
    "date": "11. 1. 1803",
    "book": "01729",
    "img": "b045",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Dorothea",
    "detail": "oče: Nicolaus Feljak · mati: Ana Kambič · botri: Joannes Urih, Ana Jakovchich",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1803,
    "date": "11. 11. 1803",
    "book": "01729",
    "img": "b051",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Mathias",
    "detail": "oče: Nicolaus Mallefitsch · mati: Catharina Križan · botri: Joannes Straus, Dora Križan",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1803,
    "date": "14. 1. 1803",
    "book": "01729",
    "img": "b045",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Mathias",
    "detail": "oče: Marcus Kukinich · mati: Barbara Horvath · botri: Georgius Shimez, Dorothea Shimez",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1803,
    "date": "17. 10. 1803",
    "book": "01729",
    "img": "b050",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Mathias",
    "detail": "oče: Joannes Straus · mati: Barbara Pefsdierz · botri: Martin Rufs, Maria Pefsdierz",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1803,
    "date": "18. 10. 1803",
    "book": "01729",
    "img": "b051",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Joannes",
    "detail": "oče: Joannes Luxanitsch · mati: Anna Bahoritsch · botri: Michael Janofschich, Maria Rufs",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1803,
    "date": "18. 11. 1803",
    "book": "01729",
    "img": "b051",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Filak · mati: Maria Križan · botri: Nicolaus Jakovčič, Maria Urh",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1803,
    "date": "18. 2. 1803",
    "book": "01729",
    "img": "b046",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Mathias",
    "detail": "oče: Stanislaus Millek · mati: Maria Jakovčič · botri: Michael Jakovčič, Maria Požek",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1803,
    "date": "18. 2. 1803",
    "book": "01729",
    "img": "b046",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Mathias",
    "detail": "oče: Michael Brinc · mati: Anna Jurajefschich · botri: Nicolag Brintz, Barbara Pefsdierz",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1803,
    "date": "20. 2. 1803",
    "book": "01729",
    "img": "b046",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Joannes",
    "detail": "oče: Nicolaus Schunitsch · mati: Maria Hervath · botri: Michael Jakofschich, Anna Jakofschich",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1803,
    "date": "21. 1. 1803",
    "book": "01729",
    "img": "b045",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Jakovčič · mati: Dorothea Dukovec · botri: Joannes Filak, Ana Jakovčič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1803,
    "date": "22. 10. 1803",
    "book": "01729",
    "img": "b051",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Maria",
    "detail": "oče: Georgius Šimec · mati: Dorothea Berkopez · botri: Georgius Šimec, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1803,
    "date": "25. 11. 1803",
    "book": "01729",
    "img": "b051",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Pefsdiertz · mati: Dorothea Dragosch · botri: Petru Dragosch, Maria Pefsdiertz",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1803,
    "date": "29. 12. 1803",
    "book": "01729",
    "img": "b052",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Marcus",
    "detail": "oče: Mathias Filak · mati: Ana Jakovčič · botri: Joannes Urh, Ana Jakovčič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1803,
    "date": "3. 8. 1803",
    "book": "01729",
    "img": "b049",
    "house": "",
    "hs": [],
    "title": "Michael",
    "detail": "oče: Marcus Schimetz · mati: Anna Pefsdierz · botri: Nicolaus Jakovčič, Ana Filak",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1803,
    "date": "30. 12. 1803",
    "book": "01729",
    "img": "b052",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Johann",
    "detail": "oče: Juri Šimec · mati: Katharina Filak · botri: Miho Jakofschich, Anne Fillak",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1803,
    "date": "4. 8. 1803",
    "book": "01729",
    "img": "b049",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Catharina",
    "detail": "oče: Georgius Šimec · mati: Anna Pefsdierz · botri: Georgius Pefsdierz, Dorothea Pefsdierz",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1803,
    "date": "6. 12. 1803",
    "book": "01729",
    "img": "b052",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Brinc · mati: Catharina Požek · botri: Georgius Križan, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1803,
    "date": "9. 12. 1803",
    "book": "01729",
    "img": "b052",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Joannes",
    "detail": "oče: Georgius Pefsdiertz · mati: Catharina Filak · botri: Nicolaus Jakovčič, Ana Filak",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1803,
    "date": "12. 12. 1803",
    "book": "01734",
    "img": "b112",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Mathias Brintz",
    "detail": "m · 25 let",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1803,
    "date": "15. 3. 1803",
    "book": "01734",
    "img": "b112",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Ana Pezdirc",
    "detail": "ž · 60 let · M. Starika, parochus",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1803,
    "date": "20. 1. 1803",
    "book": "01734",
    "img": "b111",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Georgig Krishan",
    "detail": "m · 55 let",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1803,
    "date": "27. 10./11. 1803",
    "book": "01734",
    "img": "b112",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Mathias Strebz [~]",
    "detail": "m · 5½ let · Mich. Ostronich [~]",
    "u": true,
    "tw": false,
    "mo": null
  },
  {
    "s": "d",
    "y": 1803,
    "date": "30. 8. 1803",
    "book": "01734",
    "img": "b112",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Dorothea Fillak",
    "detail": "ž · 2 let",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1803,
    "date": "5. 3. 1803",
    "book": "01734",
    "img": "b112",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Mathias Lukinirk [~]",
    "detail": "m · 2 let",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1804,
    "date": "11. 11. 1804",
    "book": "01729",
    "img": "b059",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Mathias",
    "detail": "oče: Nicolaus Požek · mati: Catharina Klobučar · botri: Stanislaus Millek, Ana Šimec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1804,
    "date": "11. 12. 1804",
    "book": "01729",
    "img": "b060",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Margareta",
    "detail": "oče: Joannes Kraelgel · mati: Katharina Križan · botri: Joannes ... [~], Katharina Kambič",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1804,
    "date": "12. 1. 1804",
    "book": "01729",
    "img": "b053",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Anna",
    "detail": "oče: Marcus Pederz · mati: Dorothea Černič · botri: Nicolaus Vurich, Dorothea Križan",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1804,
    "date": "12. 10. 1804",
    "book": "01729",
    "img": "b058",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Joannes",
    "detail": "oče: Mathias Križan · mati: Dorothea Vurič · botri: Joannes Pederz, Dora Pefsdiertz",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1804,
    "date": "17. 10. 1804",
    "book": "01729",
    "img": "b058",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Maria",
    "detail": "oče: Michael Brinc · mati: Anna Jurajevčič · botri: Nicolaus Brinc, Dora Pefsdiertz",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1804,
    "date": "2. 12. 1804",
    "book": "01729",
    "img": "b060",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Petrus",
    "detail": "oče: Marcus Šimec · mati: Ana Filak · botri: Georgius Šimec, Margareta Klobučar",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1804,
    "date": "2. 4. 1804",
    "book": "01729",
    "img": "b054",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Fillak · mati: Dorothea Šimec · botri: Petrus Šimec, Ana Teresia Lohner [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1804,
    "date": "23. 1. 1804",
    "book": "01729",
    "img": "b053",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Mathias",
    "detail": "oče: Marcus Lobutschar · mati: Dorothea Križan · botri: Georgius Rus, Ana Pederz",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1804,
    "date": "25. 11. 1804",
    "book": "01729",
    "img": "b059",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Marcus",
    "detail": "oče: Marcus Pefsdiertz · mati: Anna Tvitkovitsch · botri: Marcus Rus, Maria Pefsdiertz",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1804,
    "date": "25. 6. 1804",
    "book": "01729",
    "img": "b056",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Petrus",
    "detail": "oče: Petrus Brinc · mati: Dorothea Malešič · botri: Marcus Pefsdiertz, Dora Šimec",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1804,
    "date": "25. 9. 1804",
    "book": "01729",
    "img": "b058",
    "house": "",
    "hs": [],
    "title": "Michael",
    "detail": "oče: Mathias Jurajevčič · mati: Maria Jagscha · botri: Marcus Jaglitsch, Maria Jurajefschitsch",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1804,
    "date": "26. 12. 1804",
    "book": "01729",
    "img": "b060",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Joannes",
    "detail": "oče: Nicolaus Feliak · mati: Ana Starešinič · botri: Joannes ... [~], Ana Jakov... [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1804,
    "date": "28. 11. 1804",
    "book": "01729",
    "img": "b059",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Nicolaus",
    "detail": "oče: Michael Šimec · mati: Dorothea Luzanič · botri: Petrus Pefsdiertz, Dora Pefsdiertz",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1804,
    "date": "29. 5. 1804",
    "book": "01729",
    "img": "b055",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Catharina (dvojčica)",
    "detail": "oče: Stanislaus Pefsdiertz · mati: Barbara Požek · botri: Marcus Rus, Dora Pefsdiertz",
    "u": false,
    "tw": true,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1804,
    "date": "29. 5. 1804",
    "book": "01729",
    "img": "b055",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Dorothea (dvojčica)",
    "detail": "oče: Stanislaus Pefsdiertz · mati: Barbara Požek · botri: Marcus Rus, Dora Pefsdiertz",
    "u": false,
    "tw": true,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1804,
    "date": "3. 8. 1804",
    "book": "01729",
    "img": "b056",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Mathias",
    "detail": "oče: Michael Požek · mati: Maria Pefsdiertz · botri: Stanislaus Milek, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1804,
    "date": "30. 5. 1804",
    "book": "01729",
    "img": "b055",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Catharina",
    "detail": "oče: Nicolaus Šimec · mati: Maria Klepec · botri: Joannes Pederz, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1804,
    "date": "5. 3. 1804",
    "book": "01729",
    "img": "b054",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus Vurich · mati: Maria Pefsdiertz · botri: Petrus Pefsdiertz, Dora Pefsdiertz",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1804,
    "date": "6. 10. 1804",
    "book": "01729",
    "img": "b058",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Georgius",
    "detail": "oče: Nicolaus Šunič · mati: Maria Hervath · botri: Michael Jakovčič, Anna Jakovčič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1804,
    "date": "7. 4. 1804",
    "book": "01729",
    "img": "b054",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Georgius",
    "detail": "oče: Michael Jakovčič · mati: Ana Galovec · botri: Joannes Luzanič, Maria Mellek",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1804,
    "date": "9. 11. 1804",
    "book": "01729",
    "img": "b059",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Joannes",
    "detail": "oče: Joannes Pefsdiertz · mati: Maria Požek · botri: Joannes Pefsdiertz, Ana Pefsdiertz",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1804,
    "date": "12. 3. 1804",
    "book": "01734",
    "img": "b113",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Catharina Fillak",
    "detail": "ž · 65 let · Staricha, parochus [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1804,
    "date": "19. 6. 1804",
    "book": "01734",
    "img": "b113",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Georgius Jakofzhich [~]",
    "detail": "m · ⅙ [~] let",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1804,
    "date": "21. 1. 1804",
    "book": "01734",
    "img": "b113",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Anna Millek",
    "detail": "ž · 1 let",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1804,
    "date": "21. 4. 1804",
    "book": "01734",
    "img": "b113",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Georgius Shimez",
    "detail": "m · 68 let",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1804,
    "date": "22. 6. 1804",
    "book": "01734",
    "img": "b113",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Catharina Pezdirc",
    "detail": "ž · 14 dni let · v viru starost »14/365«",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1804,
    "date": "7. 2. 1804",
    "book": "01734",
    "img": "b113",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Anna Poscheg",
    "detail": "ž · 1 let",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1805,
    "date": "11. 3. 1805",
    "book": "01729",
    "img": "b062",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Joannes",
    "detail": "oče: Joannes Jakovčič · mati: Anna Kambič · botri: Joannes Filak, Dorothea Jakovčič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1805,
    "date": "11. 5. 1805",
    "book": "01729",
    "img": "b063",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Brinz · mati: Catharina Križan · botri: Georgius Križan, Maria Poshek",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1805,
    "date": "12. 11. 1805",
    "book": "01729",
    "img": "b067",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Nicolaus",
    "detail": "oče: Stanislaus Millek · mati: Maria Jakovčič · botri: Michael Jakovčič, Maria Požek",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1805,
    "date": "12. 2. 1805",
    "book": "01729",
    "img": "b061",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Dehlich · mati: Catharina Malešič · botri: Marcus Rus, Dorothea Križan",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1805,
    "date": "14. 11. 1805",
    "book": "01729",
    "img": "b065",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Nicolaus",
    "detail": "oče: Michael Poseg · mati: Margaritha G... [~] · botri: Joannes Milek, Anna Šimec",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1805,
    "date": "19. 8. 1805",
    "book": "01729",
    "img": "b064",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Matheus",
    "detail": "oče: Peter Pezdirc · mati: Anna Starešinič · botri: Michael Vurič, Anna Križan",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1805,
    "date": "21. 1. 1805",
    "book": "01729",
    "img": "b061",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Georgius Malešič · mati: Catharina Berkopez · botri: Mathias Križan, Maria Šimec",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1805,
    "date": "22. 11. 1805",
    "book": "01729",
    "img": "b067",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Mathias",
    "detail": "oče: Matthias Poderzau · mati: Dorothea Dragoš · botri: Matheus Dragoš, Margaritha Pezdirc",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1805,
    "date": "22. 4. 1805",
    "book": "01729",
    "img": "b063",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Anna",
    "detail": "oče: Matheus Križan · mati: Catharina Cuerich · botri: Joanes Simec, Maria Fielak",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1805,
    "date": "23. 12. 1805",
    "book": "01729",
    "img": "b068",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Georgius",
    "detail": "oče: Georgius Klobučar · mati: Catharina Jalecka · botri: Joannes Pedersou, Margaritha Rust",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1805,
    "date": "23. 12. 1805",
    "book": "01729",
    "img": "b068",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Joannes",
    "detail": "oče: Marin Nessar · mati: Barbara Peris · botri: Mathias ... [~], Elisabeth ... [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1805,
    "date": "25. 11. 1805",
    "book": "01729",
    "img": "b066",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Brula · mati: Margaritha Peheroch · botri: Joannes Pederz, Dorothea Simon",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1805,
    "date": "26. 11. 1805",
    "book": "01729",
    "img": "b066",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Mathias",
    "detail": "oče: Nicolaus Križan · mati: Dorothea Felak · botri: Nicolaus Brinc, Anna Pezdirc",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1805,
    "date": "26. 7. 1805",
    "book": "01729",
    "img": "b063",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Michael",
    "detail": "oče: Michael Jakovčič · mati: Anna Kovačič · botri: Joannes Millek, Mathias ... [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1805,
    "date": "28. 11. 1805",
    "book": "01729",
    "img": "b067",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Catharina",
    "detail": "oče: Marcus Dehlich · mati: Margaritha Zainer · botri: Stanislaus Krischan, Margaritha Križan",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1805,
    "date": "30. 11. 1805",
    "book": "01729",
    "img": "b067",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Nicolaus",
    "detail": "oče: Georgius Poderz · mati: Anna Križan · botri: Joannes Poderz, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1805,
    "date": "4. 12. 1805",
    "book": "01729",
    "img": "b065",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Marcus",
    "detail": "oče: Joannes Vov... [~] · mati: Margaritha Klepec · botri: Joannes Felak, Barbara ... [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1805,
    "date": "6. 4. 1805",
    "book": "01729",
    "img": "b062",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Georgius",
    "detail": "oče: Georgius Križan · mati: Anna Križan · botri: Mathias Klobučar, Dorothea Križan",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1805,
    "date": "7. 9. 1805",
    "book": "01729",
    "img": "b064",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Catharina",
    "detail": "oče: Matheus Križan · mati: Maria Dragoš · botri: Joannes Felak, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1805,
    "date": "8. 12. 1805",
    "book": "01729",
    "img": "b065",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Nicolaus",
    "detail": "oče: Nicolaus Jakovčič · mati: Anna Brinc · botri: Nicolaus Felak, Catharina Šimec",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1805,
    "date": "8. 2. 1805",
    "book": "01729",
    "img": "b061",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Catharina",
    "detail": "oče: Joannes Millek · mati: Ana Malešič · botri: Michael Poshek, Ana Jakovčič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1805,
    "date": "1. 12. 1805",
    "book": "01734",
    "img": "b115",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Maria Pehlitz [~]",
    "detail": "ž · 24 let · Fran. Bogovich, coop.",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1805,
    "date": "1. 12. 1805",
    "book": "01734",
    "img": "b115",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Nikol Millig [~]",
    "detail": "m · 8 let · Joan. Kure, parochus loci",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1805,
    "date": "17. 9. 1805",
    "book": "01734",
    "img": "b114",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Matheus Suab [~]",
    "detail": "m · 58 let · Franciscus Bogovich",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1805,
    "date": "2. 1. 1805",
    "book": "01734",
    "img": "b114",
    "house": "",
    "hs": [],
    "title": "Anna Trafschich [~]",
    "detail": "ž · 64 let · Dragosevich, cop. [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1805,
    "date": "9. 10. 1805",
    "book": "01734",
    "img": "b114",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Anna Filak",
    "detail": "ž · 11½ let · »Nicolai Filak filia«",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1806,
    "date": "12. 11. 1806",
    "book": "01729",
    "img": "b071",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Maria",
    "detail": "oče: Joannes Millek · mati: Anna Malešič · botri: Michael Jakovčič, Maria Požek",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1806,
    "date": "12. 9. 1806",
    "book": "01729",
    "img": "b071",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Marcus",
    "detail": "oče: Marcus Pezdirc · mati: Dorothea Zhaunich · botri: Matheus Križan, Margaritha Urih",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1806,
    "date": "18. 11. 1806",
    "book": "01729",
    "img": "b070",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Michael",
    "detail": "oče: Matheus Tomas · mati: Catharina Juragevich · botri: Marcus ... [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1806,
    "date": "18. 12. 1806",
    "book": "01729",
    "img": "b072",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Požek · mati: Catharina Klobučar · botri: Stanislaus Millek, Catharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1806,
    "date": "19. 11. 1806",
    "book": "01729",
    "img": "b072",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Stepanich · mati: Maria Kondizh · botri: Antonius ... [~], Margaritha ... [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1806,
    "date": "22. 11. 1806",
    "book": "01729",
    "img": "b072",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Anna",
    "detail": "oče: Michael Požek · mati: Maria Pezdirc · botri: Joannes ... [~], Maria ... [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1806,
    "date": "24. 7. 1806",
    "book": "01729",
    "img": "b070",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Michael in Anna (dvojčka)",
    "detail": "oče: Michael Brinz · mati: Anna Juragevich · botri: Nicolaus Brinc, Barbara Pezdirc",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1806,
    "date": "25. 7. 1806",
    "book": "01729",
    "img": "b070",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Georgius",
    "detail": "oče: Nicolaus Malešič · mati: Catharina Križan · botri: Marcus Pezdirc, Dorothea Križan",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1806,
    "date": "26. 1. 1806",
    "book": "01729",
    "img": "b068",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Anna",
    "detail": "oče: Mathaeus Jakovčič · mati: Dorothea Bukovsen · botri: Michael Jakovčič, Anna Filak",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1806,
    "date": "31. 7. 1806",
    "book": "01729",
    "img": "b070",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus Filak · mati: Catharina Bahor · botri: Petrus Simez, Maria Jurih",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1806,
    "date": "4. 5. 1806",
    "book": "01729",
    "img": "b069",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Maria",
    "detail": "oče: Matheus Filak · mati: Anna Jakovčič · botri: Joannes Pezdirc, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1806,
    "date": "9. 4. 1806",
    "book": "01729",
    "img": "b069",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Georgius",
    "detail": "oče: Joannes Lukinitsch · mati: Anna Bahoritsch · botri: Michael Jakovčič, Anna Rus",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1806,
    "date": "1. 1. 1806",
    "book": "01734",
    "img": "b115",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Barbara Kass [~]",
    "detail": "ž · 24 let · Fran. Bogovich, coop. loci",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1806,
    "date": "10. 5. 1806",
    "book": "01734",
    "img": "b117",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Georgius Lukinich [~]",
    "detail": "m · 1 mes. let · v viru starost »1/12«",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1806,
    "date": "14. 8. 1806",
    "book": "01734",
    "img": "b118",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Joannes [~]",
    "detail": "m · 2 let · »Nicolai … f.« [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1806,
    "date": "19. 7. 1806",
    "book": "01734",
    "img": "b118",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Catharina Kral",
    "detail": "ž · 30 let · Fran. Bogovich, coop. loci",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1806,
    "date": "2. 1. 1806",
    "book": "01734",
    "img": "b115",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Georgius Jakovich [~]",
    "detail": "m · 8 let",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1806,
    "date": "2. 4. 1806",
    "book": "01734",
    "img": "b117",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Margaritha Brinz [~]",
    "detail": "ž · 1½ let · »Michaelis Brinz f.« [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1806,
    "date": "2. 7. 1806",
    "book": "01734",
    "img": "b118",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Joannes Pozderz [~]",
    "detail": "m · 2 let · »Joannis Pozderz filius« [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1806,
    "date": "21. 5. 1806",
    "book": "01734",
    "img": "b118",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Georgius Klobuchar [~]",
    "detail": "m · ¼ let · »Georgi … f.l.«",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1806,
    "date": "21. 7. 1806",
    "book": "01734",
    "img": "b118",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Anna Kral",
    "detail": "ž · 2 let · »Joannis Kral f.l.«",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1806,
    "date": "21. 7. 1806",
    "book": "01734",
    "img": "b116",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Dorothea Vurich",
    "detail": "ž · 1½ let · Mathias Staricha, parochus",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1806,
    "date": "21. 9. 1806",
    "book": "01734",
    "img": "b118",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Mathias Krall",
    "detail": "m · 5 let",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1806,
    "date": "24. 12. 1806",
    "book": "01734",
    "img": "b118",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Catharina Poseg",
    "detail": "ž · 35 let",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1806,
    "date": "26. 9. 1806",
    "book": "01734",
    "img": "b116",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Anna Schimetz",
    "detail": "ž · 1½ let",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1806,
    "date": "27. 5. 1806",
    "book": "01734",
    "img": "b118",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Gregorius Pozderoz [~]",
    "detail": "m · 94 let",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1806,
    "date": "27. 8. 1806",
    "book": "01734",
    "img": "b116",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Joanes Krall",
    "detail": "m · 1 let",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1806,
    "date": "28. 5. 1806",
    "book": "01734",
    "img": "b118",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Petrus Jakovich [~]",
    "detail": "m · 3 let · »Petri f.« [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1806,
    "date": "3. 3. 1806",
    "book": "01734",
    "img": "b117",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Mathias Poseg [~]",
    "detail": "m · 2 let · Fran. Bogovich, coop. loci",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1806,
    "date": "4. 8. 1806",
    "book": "01734",
    "img": "b118",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Petrus Kral",
    "detail": "m · 60 let",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1806,
    "date": "6. 9. 1806",
    "book": "01734",
    "img": "b118",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Anna Krall",
    "detail": "ž · 30 let · vrstni red datumov kot v viru",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1807,
    "date": "12. 12. 1807",
    "book": "01729",
    "img": "b078",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Matheus",
    "detail": "oče: Nicolaus Filak · mati: Anna Staresinič · botri: Joannes Tomas, Anna Jakovčič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1807,
    "date": "16. 12. 1807",
    "book": "01729",
    "img": "b078",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Peter",
    "detail": "oče: Georgius Klebushar · mati: Catharina Horvath · botri: Joannes Pedierz, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1807,
    "date": "17. 10. 1807",
    "book": "01729",
    "img": "b077",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Dorothea",
    "detail": "oče: ... Križan [~] · mati: Catharina Mihelič · botri: Georgius Tomas, Maria Filak",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1807,
    "date": "17. 4. 1807",
    "book": "01729",
    "img": "b073",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Georgius",
    "detail": "oče: Joannes Vukanich · mati: Anna Bohonich · botri: Michael Jakovčič, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1807,
    "date": "2. 5. 1807",
    "book": "01729",
    "img": "b074",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Klebez · mati: Maria Brinc · botri: Matheus Jakoščič, Gertrud Krall",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1807,
    "date": "23. 2. 1807",
    "book": "01729",
    "img": "b073",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Georgius",
    "detail": "oče: Nicolaus Jakovčič · mati: Anna Brinc · botri: Joannes Filak, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1807,
    "date": "24. 5. 1807",
    "book": "01729",
    "img": "b074",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Millek · mati: Maria Šimec · botri: Michael Jakovčič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1807,
    "date": "26. 10. 1807",
    "book": "01729",
    "img": "b076",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Matheus",
    "detail": "oče: Georgius Križan · mati: Dorothea Križan · botri: Joannes Šimec, Dorothea Pezdirc",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1807,
    "date": "29. 10. 1807",
    "book": "01729",
    "img": "b077",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Mathaeus",
    "detail": "oče: ... Pederz · mati: Maria Porhey · botri: Petrus Pedierz, Anna Grisin",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1807,
    "date": "29. 4. 1807",
    "book": "01729",
    "img": "b074",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Joannes",
    "detail": "oče: Jakobus Stipanich · mati: Anna · botri: Petrus Pezdirc, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1807,
    "date": "3. 11. 1807",
    "book": "01729",
    "img": "b076",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Catharina",
    "detail": "oče: Matheus Jaklitsch · mati: Catharina Malešič · botri: Stanislaus Križan, Dorothea Križan",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1807,
    "date": "31. 3. 1807",
    "book": "01729",
    "img": "b073",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Dorothea",
    "detail": "oče: Stanislaus Pezdirc · mati: Barbara Požek · botri: Marcus Rus, Maria Pezdirc",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1807,
    "date": "februar 1807",
    "book": "01729",
    "img": "b073",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Georgius",
    "detail": "oče: Matheus Križan · mati: Dorothea Urikh · botri: Marcus Pezdirc, Anna Pezdirc",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1807,
    "date": "10. 5. 1807",
    "book": "01734",
    "img": "b119",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Nicolaus [~]",
    "detail": "m · 8 let · »Nicolai … f.l.«",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1807,
    "date": "13. 5. 1807",
    "book": "01734",
    "img": "b119",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Michael Jakovich",
    "detail": "m · 2 let · »Michaelis Jakovich filius legitimus«",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1807,
    "date": "14. 4. 1807",
    "book": "01734",
    "img": "b119",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Mathias Jakovich",
    "detail": "m · 8 let · »Mathiae Jakovich f.l.«",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1807,
    "date": "14. 5. 1807",
    "book": "01734",
    "img": "b119",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Nicolaus Posegh",
    "detail": "m · 1 let · »Nicolai Posegh f.l.«",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1807,
    "date": "16. 3. 1807",
    "book": "01734",
    "img": "b119",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Marcus Jakovich [~]",
    "detail": "m · 40 let · Fran. Bogovich, coop. loci",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1807,
    "date": "16. 8. 1807",
    "book": "01734",
    "img": "b120",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Georg Fillak",
    "detail": "m · 8 let · Joan. Kure, parochus loci",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1807,
    "date": "24. 4. 1807",
    "book": "01734",
    "img": "b119",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Maria Jakovich",
    "detail": "ž · 3 let · »Michaelis Jakovich f.l.«",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1807,
    "date": "26. 10. 1807",
    "book": "01734",
    "img": "b120",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Catharina Klepaz",
    "detail": "ž · 90 let · Fran. Bogovich, coop. loci",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1807,
    "date": "30. 8. 1807",
    "book": "01734",
    "img": "b119",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Georgius [~]",
    "detail": "m · 60 let · Fran. Bogovich, coop.",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1807,
    "date": "31. 3. 1807",
    "book": "01734",
    "img": "b119",
    "house": "",
    "hs": [],
    "title": "Anna Hunich [~]",
    "detail": "ž · 6 let · »Joannis Hunich filia« [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1807,
    "date": "31. 3. 1807",
    "book": "01734",
    "img": "b119",
    "house": "",
    "hs": [],
    "title": "Joannes Hunich [~]",
    "detail": "m · 5 let · »Joannis Hunich filius« [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1808,
    "date": "10. 4. 1808",
    "book": "01729",
    "img": "b081",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Marcus",
    "detail": "oče: Mathaeus Pezdirc · mati: Dorothea Dragoš · botri: Petrus Dragoš, Anna Pezdirc",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1808,
    "date": "10. 7. 1808",
    "book": "01729",
    "img": "b083",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Maria",
    "detail": "oče: Georgius Simacz · mati: Catharina Filak · botri: Nicolaus Jakovčič, Anna Filak",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1808,
    "date": "11. 10. 1808",
    "book": "01729",
    "img": "b085",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Franciscus",
    "detail": "oče: Mathaeus Besdirz · mati: Maria Masich · botri: Martinus Pasdirz [~], Anna Malešič [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1808,
    "date": "12. 7. 1808",
    "book": "01729",
    "img": "b082",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Petrus",
    "detail": "oče: Joannes Urich · mati: Maria Klepec · botri: Joannes Straus, Maria Filak",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1808,
    "date": "14. 9. 1808",
    "book": "01729",
    "img": "b085",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Maria",
    "detail": "oče: Joannes Jakovčič · mati: Anna Kambiž · botri: Michael Jakovčič, Anna Filak",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1808,
    "date": "15. 10. 1808",
    "book": "01729",
    "img": "b085",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Nicolaus",
    "detail": "oče: Matheus Filak · mati: Anna Panz · botri: Joannes Pezdirc, Maria Kusan [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1808,
    "date": "17. 10. 1808",
    "book": "01729",
    "img": "b086",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Mathias",
    "detail": "oče: ... Šimec [~] · mati: Anna Pezdirc · botri: Joannes Fillak, Catharina Kral",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1808,
    "date": "17. 2. 1808",
    "book": "01729",
    "img": "b079",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Dorothea",
    "detail": "oče: Nicolaus Šimec · mati: Maria Klepec · botri: Stanislaus ... [~], Maria Pezderz",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1808,
    "date": "19. 10. 1808",
    "book": "01729",
    "img": "b085",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Matheus",
    "detail": "oče: Michael Požek · mati: Maria Pezdirc · botri: Marcus Križan, Anna Simacz",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1808,
    "date": "20. 8. 1808",
    "book": "01729",
    "img": "b084",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Michael",
    "detail": "oče: Nicolaus Sunich · mati: Maria Jamcinich · botri: Michael Jakovčič, Maria Filak",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1808,
    "date": "22. 11. 1808",
    "book": "01729",
    "img": "b087",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Nicolaus",
    "detail": "oče: Peter Seselirz · mati: Anna Staresinič · botri: Nicolaus Vurich, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1808,
    "date": "23. 5. 1808",
    "book": "01729",
    "img": "b082",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Georgius in Mattheus (dvojčka)",
    "detail": "oče: Michael Brinc · mati: Anna Jurajepshich · botri: Nicolaus Brinc, Barbara Pezdirc",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1808,
    "date": "25. 3. 1808",
    "book": "01729",
    "img": "b081",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Anna",
    "detail": "oče: Marcus Pezdirc · mati: Anna Citkovich · botri: Marcus Rus, Anna Pezdirc",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1808,
    "date": "25. 5. 1808",
    "book": "01729",
    "img": "b082",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Matheus",
    "detail": "oče: Georgius Križan · mati: Anna Križan · botri: Nicolaus Križan, Dorothea Klobučar",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1808,
    "date": "28. 11. 1808",
    "book": "01729",
    "img": "b086",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Georgius",
    "detail": "oče: Joannes Millek · mati: Anna Malešič · botri: Michael Jakovčič, Maria Požek",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1808,
    "date": "28. 4. 1808",
    "book": "01729",
    "img": "b081",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Joannes",
    "detail": "oče: Nicolaus Kambiž · mati: Catharina Požek · botri: Matheus Križan, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1808,
    "date": "29. 11. 1808",
    "book": "01729",
    "img": "b086",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Joannes",
    "detail": "oče: Joannes Besdirz · mati: Maria Požek · botri: Joannes Pezdirc, Maria Pezdirc",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1808,
    "date": "3. 5. 1808",
    "book": "01729",
    "img": "b081",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Maria",
    "detail": "oče: Matheus Jakovčič · mati: Dorothea Dragoš · botri: Joannes Millek, Dorothea Jakovčič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1808,
    "date": "5. 2. 1808",
    "book": "01729",
    "img": "b079",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Matheus",
    "detail": "oče: Nicolaus Hurich · mati: Maria Pezdirc · botri: Petrus Pezdirc, Dorothea Pezdirc",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1808,
    "date": "1. 5. 1808",
    "book": "01734",
    "img": "b121",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Dorothea Shimez",
    "detail": "ž · 65 let",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1808,
    "date": "11. 4. 1808",
    "book": "01734",
    "img": "b120",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Anna Filak",
    "detail": "ž · 4 let · »Joannis Filak f.l.«",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1808,
    "date": "11. 9. 1808",
    "book": "01734",
    "img": "b121",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Mathe Vurich",
    "detail": "m · ½ [~] let",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1808,
    "date": "13. 9. 1808",
    "book": "01734",
    "img": "b121",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Anna [~]",
    "detail": "ž · ½ let · »filia legitima …« [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1808,
    "date": "2. 6. 1808",
    "book": "01734",
    "img": "b121",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Joan Kambisch [~]",
    "detail": "m · 5 dni let · v viru »5 dies«",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1808,
    "date": "20. 3. 1808",
    "book": "01734",
    "img": "b120",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Joannes Krisan",
    "detail": "m · 65 let",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1808,
    "date": "24. 9. 1808",
    "book": "01734",
    "img": "b121",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Catharina Jakofschich",
    "detail": "ž · 70 let · Joan. Kure, parochus loci",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1808,
    "date": "27. 5. 1808",
    "book": "01734",
    "img": "b121",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Matheus Krisan",
    "detail": "m · 2 dni let · v viru »2 die«",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1808,
    "date": "31. 5. 1808",
    "book": "01734",
    "img": "b121",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Maria [~]",
    "detail": "ž · 4 let · »Nicolai … filia legitima«",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1808,
    "date": "31. 7. 1808",
    "book": "01734",
    "img": "b121",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Maria Krisan",
    "detail": "ž · 100 let · Fran. Bogovich, coop. loci",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1808,
    "date": "4. 6. 1808",
    "book": "01734",
    "img": "b121",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Martin Brinz",
    "detail": "m · nekaj dni [~] let",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1808,
    "date": "7. 6. 1808",
    "book": "01734",
    "img": "b121",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Anna Brinz",
    "detail": "ž · 30 let · Fran. Bogovich, coop. loci",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1809,
    "date": "1. 4. 1809",
    "book": "01729",
    "img": "b089",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Johann",
    "detail": "oče: Joannes Straus · mati: Maria Pezdirc · botri: Petrus Pezdirc, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1809,
    "date": "14. 9. 1809",
    "book": "01729",
    "img": "b092",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Matheus",
    "detail": "oče: Georgius Križan · mati: Anna Križan · botri: Marcus Klobučar, Dorothea Križan",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1809,
    "date": "15. 10. 1809",
    "book": "01729",
    "img": "b093",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Malešič · mati: Maria Filak · botri: Matheus Križan, Maria Straus",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1809,
    "date": "15. 9. 1809",
    "book": "01729",
    "img": "b092",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Mathias",
    "detail": "oče: Petrus Križan · mati: Maria Millek · botri: Mathias Dechlitsch, Dora Pezdirc",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1809,
    "date": "16. 1. 1809",
    "book": "01729",
    "img": "b088",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Anna",
    "detail": "oče: Martinus Šimec · mati: Anna Filak · botri: Joannes Pedierz, Maria Klebušar",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1809,
    "date": "17. 5. 1809",
    "book": "01729",
    "img": "b090",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Catharina",
    "detail": "oče: Joannes Lukenitsch · mati: Anna Bauritsch · botri: Marcus Rus, Catharina Schin... [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1809,
    "date": "21. 1. 1809",
    "book": "01729",
    "img": "b088",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Mathias in Maria (dvojčka)",
    "detail": "oče: Nicolaus Brinc · mati: Catharina Križan · botri: Nicolaus Križan, Maria Požek",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1809,
    "date": "22. 12. 1809",
    "book": "01729",
    "img": "b094",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Catharina",
    "detail": "oče: Joannes Millek · mati: Maria Šimec · botri: Matheus Jakovčič, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1809,
    "date": "22. 2. 1809",
    "book": "01729",
    "img": "b089",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Georgius",
    "detail": "oče: Marcus Pezdirc · mati: Dorothea Tschernitsch · botri: Matheus Križan, Maria Urik",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1809,
    "date": "25. 1. 1809",
    "book": "01729",
    "img": "b088",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Mathias",
    "detail": "oče: Marcus Sunenitsch · mati: Barbara Horvath · botri: Michael Jakovčič, Anna Schinitsch",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1809,
    "date": "25. 4. 1809",
    "book": "01729",
    "img": "b089",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Anna",
    "detail": "oče: Marco Felezh · mati: Dora Križan · botri: Matheus Križan",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1809,
    "date": "27. 2. 1809",
    "book": "01729",
    "img": "b089",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Maria",
    "detail": "oče: Marcus Klebušar · mati: Dorothea Križan · botri: Joannes Besdirz, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1809,
    "date": "27. 7. 1809",
    "book": "01729",
    "img": "b091",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Anna",
    "detail": "oče: Matheus Križan · mati: Dora Urik · botri: Marcus Pezdirc, Anna Pezdirc",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1809,
    "date": "28. 1. 1809",
    "book": "01729",
    "img": "b088",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Mathias",
    "detail": "oče: Michael Schimetz · mati: Dora Kusaritsch · botri: Mathias Pezdirc, Maria Pezdirc",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1809,
    "date": "8. 11. 1809",
    "book": "01729",
    "img": "b093",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Peter",
    "detail": "oče: Matheus Križan · mati: Maria Fragosch · botri: Joannes Filak, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1809,
    "date": "februar 1809",
    "book": "01729",
    "img": "b088",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Anna",
    "detail": "oče: Daniel Millek · mati: Maria Jakovčič · botri: Nicolaus Jakovčič, Maria Požek",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1809,
    "date": "1. 4. 1809",
    "book": "01734",
    "img": "b122",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Maria Pahor [~]",
    "detail": "ž · 51 let · Joan Kure, parochus",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1809,
    "date": "13. 8. 1809",
    "book": "01734",
    "img": "b122",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Marco Desdiz [~]",
    "detail": "m · [~] let",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1809,
    "date": "17. 11. 1809",
    "book": "01734",
    "img": "b122",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Maria Brinz",
    "detail": "ž · 80 let",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1809,
    "date": "18. 9. 1809",
    "book": "01734",
    "img": "b122",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Mathia Krischan",
    "detail": "m · 2 dni [~] let",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1809,
    "date": "20. 8. 1809",
    "book": "01734",
    "img": "b122",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Mathe Schimetz",
    "detail": "m · 1 let",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1809,
    "date": "21. 1. 1809",
    "book": "01734",
    "img": "b122",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Mathia et Catharina Brinz",
    "detail": "m/ž · 8 dni let · v eni vrstici vpisana oba (v viru »8 dies«)",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1809,
    "date": "21. 4. 1809",
    "book": "01734",
    "img": "b122",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Maria Galatia [~]",
    "detail": "ž · 35 let",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1809,
    "date": "21. 9. 1809",
    "book": "01734",
    "img": "b122",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Jorra Schimetz",
    "detail": "ž · 2 let",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1809,
    "date": "22. 5. 1809",
    "book": "01734",
    "img": "b122",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Catharina Krischann",
    "detail": "ž · 48 let",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1809,
    "date": "23. 7. 1809",
    "book": "01734",
    "img": "b122",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Michael Boscheg",
    "detail": "m · 80 let · Vincenz Brajer, coop.",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1809,
    "date": "5. 4. 1809",
    "book": "01734",
    "img": "b122",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Joan Lukinitsch [~]",
    "detail": "m · 5 let · v viru datum pred vpisom 10. 4. (Krasinec)",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1809,
    "date": "6. 5. 1809",
    "book": "01734",
    "img": "b122",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Dorothea Pezdirc",
    "detail": "ž · 80 let · v viru »Dorothea Pezdirc«",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1809,
    "date": "7. 11. 1809",
    "book": "01734",
    "img": "b122",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Margaretha Schlager",
    "detail": "ž · 60 let",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1809,
    "date": "7. 6. 1809",
    "book": "01734",
    "img": "b122",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Catharina Luxenitsch",
    "detail": "ž · 14 dni let · v viru »14 dies«",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1810,
    "date": "15. 10. 1810",
    "book": "01729",
    "img": "b099",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Catharina",
    "detail": "oče: Martinus Brinc · mati: Dorothea Jurajevčič · botri: Stanislaus Križan, Catharina Požek",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1810,
    "date": "16. 8. 1810",
    "book": "01729",
    "img": "b098",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Mathias",
    "detail": "oče: Nicolaus Brinc · mati: Catharina Križan · botri: Nicolaus Križan, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1810,
    "date": "18. 6. 1810",
    "book": "01729",
    "img": "b097",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Joannes",
    "detail": "oče: Georgius Križan · mati: Dora Križan · botri: Nicolaus Šimec, Dorothea Pezdirc",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1810,
    "date": "19. 6. 1810",
    "book": "01729",
    "img": "b097",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Joannes",
    "detail": "oče: Nicolaus Šimec · mati: Maria Klepec · botri: Petrus Pezdirc, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1810,
    "date": "2. 12. 1810",
    "book": "01729",
    "img": "b101",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Joannes",
    "detail": "oče: Nicolaus Brinc · mati: Maria Klebec · botri: Nicolaus Brinc, Maria Pezdirc",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1810,
    "date": "20. 6. 1810 [~]",
    "book": "01729",
    "img": "b097",
    "house": "",
    "hs": [],
    "title": "Joannes",
    "detail": "oče: Joannes ... [~] · mati: Anna ... [~] · botri: Marcus ... [~], Anna Šimec",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1810,
    "date": "21. 2. 1810",
    "book": "01729",
    "img": "b095",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Mathias",
    "detail": "oče: Matheus Jakovčič · mati: Dora Dragoš · botri: Stanislaus Milek, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1810,
    "date": "22. 6. 1810",
    "book": "01729",
    "img": "b097",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Joannes",
    "detail": "oče: Joannes Millek · mati: Maria Brinc · botri: Georgius Pezdirc, Barbara Jakovčič",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1810,
    "date": "22. 9. 1810",
    "book": "01729",
    "img": "b099",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Michael",
    "detail": "oče: Joannes Jakovčič · mati: Dorothea Jakovčič · botri: Stanislaus Millek, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1810,
    "date": "23. 2. 1810",
    "book": "01729",
    "img": "b095",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Anna",
    "detail": "oče: Georgius Milach · mati: Catharina · botri: Nicolaus Urik, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1810,
    "date": "24. 12. 1810",
    "book": "01729",
    "img": "b101",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Joannes",
    "detail": "oče: Nicolaus Kambiž · mati: Catharina Požek · botri: Georgius Križan, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1810,
    "date": "24. 6. 1810",
    "book": "01729",
    "img": "b097",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Joannes",
    "detail": "oče: Michael Požek · mati: Maria Pezdirc · botri: Joannes Šimec, Maria Mileg",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1810,
    "date": "25. 11. 1810",
    "book": "01729",
    "img": "b100",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Catharina",
    "detail": "oče: Matheus Pezdirc · mati: Maria Jaklič · botri: Joannes Pezdirc, Dorothea Pezdirc",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1810,
    "date": "26. 11. 1810",
    "book": "01729",
    "img": "b100",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Catharina",
    "detail": "oče: Joannes Pezdirc · mati: Maria Požek · botri: Matheus Pezdirc, Anna Pezdirc",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1810,
    "date": "26. 12. 1810",
    "book": "01729",
    "img": "b101",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Mathias",
    "detail": "oče: Matheus ... [~] · mati: Barbara Gerdeschitsch · botri: Georgius Klebušar, Dorothea Jakovčič",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1810,
    "date": "26. 7. 1810",
    "book": "01729",
    "img": "b097",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Jakovčič · mati: Anna Brinc · botri: Joannes Filak, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1810,
    "date": "26. 7. 1810 [~]",
    "book": "01729",
    "img": "b097",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Maria",
    "detail": "oče: Matheus Križan · mati: Catharina Mihelič · botri: Petrus Filak, Anna Filak",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1810,
    "date": "26. 9. 1810",
    "book": "01729",
    "img": "b099",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Catharina",
    "detail": "oče: Mathaeus Jakovčič · mati: Dorothea Bukovez · botri: Joannes Klebec, Anna Filak",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1810,
    "date": "27. 11. 1810",
    "book": "01729",
    "img": "b100",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Barbara",
    "detail": "oče: Jakobus Stipanič · mati: Anna Kambič · botri: Petrus Pezdirc, Anna Klepec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1810,
    "date": "28. 11. 1810",
    "book": "01729",
    "img": "b100",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Catharina",
    "detail": "oče: Nicolaus Šimec · mati: Maria Horvath · botri: Matheus Jakovčič, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1810,
    "date": "28. 12. 1810",
    "book": "01729",
    "img": "b101",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Mathias",
    "detail": "oče: Martinus Galathin · mati: Maria Ott · botri: Georgius Šimec, Dora Filak",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1810,
    "date": "4. 12. 1810",
    "book": "01729",
    "img": "b101",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Nicolaus in Barbara (dvojčka)",
    "detail": "oče: Matheus Šimec · mati: Catharina Jurajevčič · botri: Stanislaus Križan, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1810,
    "date": "5. 10. 1810",
    "book": "01729",
    "img": "b099",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Catharina",
    "detail": "oče: Georgius Zwitkovitsch · mati: Maria Schona · botri: Joannes Jurajevčič, Maria Tomas",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1810,
    "date": "7. 10. 1810",
    "book": "01729",
    "img": "b099",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Catharina",
    "detail": "oče: Joannes Brula · mati: Maria Pezdirc · botri: Georgius Lapauz, Maria Šimec",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1810,
    "date": "7. 11. 1810",
    "book": "01729",
    "img": "b100",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Catharina",
    "detail": "oče: Petrus Križan · mati: Maria Adleritsch · botri: Matheus ... [~], Dora Pezderka",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1810,
    "date": "8. 5. 1810",
    "book": "01729",
    "img": "b096",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Marcus",
    "detail": "oče: Michael Brinc · mati: Dorothea Steier · botri: Georgius Križan, Barbara Besdirz",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1810,
    "date": "9. 2. 1810",
    "book": "01729",
    "img": "b095",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Marcus",
    "detail": "oče: Nicolaus Urik · mati: Maria Pezdirc · botri: Joannes Pezdirc",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1810,
    "date": "september 1810",
    "book": "01729",
    "img": "b098",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Maria",
    "detail": "oče: Stanislaus Kral · mati: Catharina Lukinič · botri: Joannes Lukinič, Maria Kral",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1810,
    "date": "10. 4. 1810",
    "book": "01734",
    "img": "b123",
    "house": "",
    "hs": [],
    "title": "Marco Urch",
    "detail": "m · 2 mes. let · v viru »2 menses«; hišna št. ni vpisana",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1810,
    "date": "13. 5. 1810",
    "book": "01734",
    "img": "b123",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Maria Malleschitsch",
    "detail": "ž · 21 let · Vincenz Brajer, coop.",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1810,
    "date": "17. 3. 1810",
    "book": "01734",
    "img": "b123",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Catharina Chitleg [~]",
    "detail": "ž · 2 mes. let · v viru »2 menses«",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1810,
    "date": "20. 8. 1810",
    "book": "01734",
    "img": "b123",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Anna Fesdiz",
    "detail": "ž · 4 let · v viru »Anna Fesdiz«; Vincenz Brajer, coop.",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1810,
    "date": "22. 6. 1810",
    "book": "01734",
    "img": "b123",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Anna Malleschitsch",
    "detail": "ž · 1½ let",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1810,
    "date": "23. 10. 1810",
    "book": "01734",
    "img": "b124",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Nicol Fillak",
    "detail": "m · 45 let · Michael Mallitsch, coop.",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1810,
    "date": "25. 10. 1810",
    "book": "01734",
    "img": "b124",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Dorothea Jachlitsch [~]",
    "detail": "ž · 35 let · Joan Kure, parochus",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1810,
    "date": "3. 3. 1810",
    "book": "01734",
    "img": "b123",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Dorothea Schimez",
    "detail": "ž · 45 let",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1811,
    "date": "1. 12. 1811",
    "book": "01729",
    "img": "b108",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Joannes",
    "detail": "oče: ... Križan · mati: Anna Križan · botri: Nicolaus Križan, Dora Klobučar",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1811,
    "date": "12. 9. 1811",
    "book": "01729",
    "img": "b106",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Michael (mortuus)",
    "detail": "oče: Georgius Šimec · mati: Margaretha Marentič · botri: Petrus Klobučar, Maria Pezdirc",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1811,
    "date": "15. 4. 1811",
    "book": "01729",
    "img": "b104",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Šimec · mati: Anna Pezdirc · botri: Petrus Pezdirc, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1811,
    "date": "15. 9. 1811",
    "book": "01729",
    "img": "b106",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Leparec · mati: Maria Brinc · botri: Petrus Pezdirc, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1811,
    "date": "16. 9. 1811",
    "book": "01729",
    "img": "b106",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Catharina",
    "detail": "oče: Josephus Shupkitsch · mati: Maria ... [~] · botri: Paulus Pozman [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1811,
    "date": "18. 3. 1811",
    "book": "01729",
    "img": "b103",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Georgius",
    "detail": "oče: Nicolaus Križan · mati: Dorothea Filak · botri: Nicolaus Brinc, Maria Pezdirc",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1811,
    "date": "19. 9. 1811",
    "book": "01729",
    "img": "b106",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Michael",
    "detail": "oče: Marcus Lukinič · mati: Dora Horvat · botri: Michael Jakovčič, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1811,
    "date": "2. 9. 1811",
    "book": "01729",
    "img": "b106",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Nicolaus",
    "detail": "oče: Nicolaus Brula · mati: Anna Jurajevčič · botri: Joannes Pezdirc, Maria Šimec",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1811,
    "date": "21. 1. 1811",
    "book": "01729",
    "img": "b102",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Georgius",
    "detail": "oče: Marius Filak · mati: Maria Starešinič · botri: Nicolaus Jakovčič, Maria Urik",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1811,
    "date": "22. 3. 1811",
    "book": "01729",
    "img": "b103",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Maria",
    "detail": "oče: Georgius Klobučar · mati: Catharina Fald · botri: Joannes Pezdirc, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1811,
    "date": "24. 11. 1811",
    "book": "01729",
    "img": "b107",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Joannes",
    "detail": "oče: Marcus Pezdirc · mati: Dorothea Tschernitsch · botri: Matheus Križan, Maria Pezdirc",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1811,
    "date": "24. 11. 1811",
    "book": "01729",
    "img": "b107",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Nicolaus",
    "detail": "oče: Matheus Križan · mati: Dora Urik · botri: Matheus Pezdirc, Maria Šimonič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1811,
    "date": "27. 10. 1811",
    "book": "01729",
    "img": "b106",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Maria",
    "detail": "oče: Marcus Šimec · mati: Anna Kral · botri: Marcus Šimec, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1811,
    "date": "27. 4. 1811",
    "book": "01729",
    "img": "b104",
    "house": "59",
    "hs": [
      "59"
    ],
    "title": "Maria",
    "detail": "oče: Marcus Šimec · mati: Anna Filak · botri: Petrus Klobučar, Maria Pezdirc",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1811,
    "date": "28. 12. 1811",
    "book": "01729",
    "img": "b108",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Anna",
    "detail": "oče: ... Jakovčič · mati: Dora Dragoš · botri: Stanislaus Millek, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1811,
    "date": "28. 3. 1811",
    "book": "01729",
    "img": "b103",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Marcus",
    "detail": "oče: Joannes Millek · mati: Anna Malešič · botri: Michael Požek, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1811,
    "date": "3. 5. 1811",
    "book": "01729",
    "img": "b104",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Maria",
    "detail": "oče: Georgius Malešič · mati: Catharina Muorin · botri: Petrus Šimec, Dora Križan",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1811,
    "date": "30. 3. 1811",
    "book": "01729",
    "img": "b103",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Catharina",
    "detail": "oče: Nicolaus Urik · mati: Maria Pezdirc · botri: Petrus Pezdirc, Maria Pezdirc",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1811,
    "date": "31. 8. 1811",
    "book": "01729",
    "img": "b105",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Nicolaus",
    "detail": "oče: Nicolaus Požek · mati: Catharina Šimec · botri: Joannes Šimec, Anna Millek",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1811,
    "date": "5. 7. 1811",
    "book": "01729",
    "img": "b105",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Georgius",
    "detail": "oče: Joannes Wurich · mati: Maria Klepec · botri: Georgius Straus, Maria Filak",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1811,
    "date": "9. 2. 1811",
    "book": "01729",
    "img": "b102",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Georgius",
    "detail": "oče: Matheus Filak · mati: Anna Jakovčič · botri: Joannes Pezdirc, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1811,
    "date": "1. 3. 1811",
    "book": "01734",
    "img": "b124",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Marcus Filak",
    "detail": "m · 7 let",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1811,
    "date": "10. 5. 1811",
    "book": "01734",
    "img": "b124",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Mihal Jakouschitsch",
    "detail": "m · 1 let",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1811,
    "date": "10. 6. 1811",
    "book": "01734",
    "img": "b125",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Catharina Klobuscheg [~]",
    "detail": "ž · 40 let",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1811,
    "date": "12. 3. 1811",
    "book": "01734",
    "img": "b124",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Marko Filak",
    "detail": "m · 28 let",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1811,
    "date": "15. 5. 1811",
    "book": "01734",
    "img": "b125",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Joan Brinz",
    "detail": "m · 6 mes. let · Michael Mallitsch, coop.",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1811,
    "date": "20. 3. 1811",
    "book": "01734",
    "img": "b124",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Ivan Pezdirc",
    "detail": "m · 2½ let · v viru »Ivan Pezdirc«",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1811,
    "date": "23. 4. 1811",
    "book": "01734",
    "img": "b124",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Ivan Strausch [~]",
    "detail": "m · 1½ let · Joan Kure, parochus",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1811,
    "date": "24. 4. 1811",
    "book": "01734",
    "img": "b124",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Ivan Schimez",
    "detail": "m · 1 let",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1811,
    "date": "25. 3. 1811",
    "book": "01734",
    "img": "b124",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Mare Krall",
    "detail": "ž · 1 let",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1811,
    "date": "25. 5. 1811",
    "book": "01734",
    "img": "b125",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Catharina Pezdirc",
    "detail": "ž · ½ let · v viru »Cathy PesdorZ«",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1811,
    "date": "25. 5. 1811",
    "book": "01734",
    "img": "b125",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Ivan Kambitsch",
    "detail": "m · ½ let",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1811,
    "date": "29. 4. 1811",
    "book": "01734",
    "img": "b124",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Mathe Jakouschitsch",
    "detail": "m · 1½ let",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1811,
    "date": "29. 7. 1811",
    "book": "01734",
    "img": "b125",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Georg Brinz",
    "detail": "m · 2½ let",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1811,
    "date": "3. 12. 1811",
    "book": "01734",
    "img": "b125",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Marko Pezdirc",
    "detail": "m · 70 let · v viru »Marko Pezdirc«",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1811,
    "date": "3. 5. 1811",
    "book": "01734",
    "img": "b124",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Mathe Brinz",
    "detail": "m · 6 [~] let · enota starosti v viru nečitljiva",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1811,
    "date": "4. 3. 1811",
    "book": "01734",
    "img": "b124",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Mare Filak",
    "detail": "ž · ½ let",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1811,
    "date": "7. 9. 1811",
    "book": "01734",
    "img": "b125",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Joannes Tillak",
    "detail": "m · 50 let",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1811,
    "date": "8. 2. 1811",
    "book": "01734",
    "img": "b124",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Nicolaus Filak",
    "detail": "m · 2½ let",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1812,
    "date": "10. 11. 1812",
    "book": "01729",
    "img": "b114",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Maria",
    "detail": "oče: Stanislaus Kraill · mati: Catharina Lukinič · botri: Joannes Lukinič, Catharina Šimec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1812,
    "date": "14. 10. 1812",
    "book": "01729",
    "img": "b114",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Catharina",
    "detail": "oče: Stanislaus Millek · mati: Maria Jakovčič · botri: Matheus Jakovčič, Catharina Požek",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1812,
    "date": "14. 6. 1812",
    "book": "01729",
    "img": "b110",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Anna",
    "detail": "oče: Georgius Klobučar · mati: Catharina Urik · botri: Joannes Pezdirc, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1812,
    "date": "16. 11. 1812",
    "book": "01729",
    "img": "b114",
    "house": "59",
    "hs": [
      "59"
    ],
    "title": "Maria",
    "detail": "oče: Matheus Pezdirc · mati: Dorothea Dragoš · botri: Petrus Dragoš, Dorothea Ulich",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1812,
    "date": "17. 6. 1812",
    "book": "01729",
    "img": "b110",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Petrus",
    "detail": "oče: Nicolaus Brinc · mati: Maria Klebec · botri: Nicolaus Brinc, Dora Pezdirc",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1812,
    "date": "18. 6. 1812",
    "book": "01729",
    "img": "b111",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Petrus",
    "detail": "oče: Petrus Pezdirc · mati: Anna Marešinič · botri: Nicolaus Urik, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1812,
    "date": "19. 4. 1812",
    "book": "01729",
    "img": "b110",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Georgius",
    "detail": "oče: Joannes Križan · mati: Anna Tašič · botri: Georgius Šimec, Anna Filak",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1812,
    "date": "21. 10. 1812",
    "book": "01729",
    "img": "b114",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Joannes",
    "detail": "oče: Michael Šimec · mati: Dorothea Lukinič · botri: Petrus Pezdirc, Dorothea Pezdirc",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1812,
    "date": "21. 5. 1812",
    "book": "01729",
    "img": "b110",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus Brinc · mati: Catharina Križan · botri: Nicolaus Križan, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1812,
    "date": "23. 2. 1812",
    "book": "01729",
    "img": "b109",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Marcus",
    "detail": "oče: ... Filak · mati: Anna Kambič · botri: Nicolaus Jakovčič, Catharina Šimec",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1812,
    "date": "27. 1. 1812",
    "book": "01729",
    "img": "b108",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Marcus",
    "detail": "oče: ... Brinc · mati: Dorothea Jurajevčič · botri: Marcus Rus, Catharina Požek",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1812,
    "date": "27. 2. 1812",
    "book": "01729",
    "img": "b109",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Catharina",
    "detail": "oče: ... Millek · mati: Maria Šimec · botri: Michael Požek, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1812,
    "date": "29. 11. 1812",
    "book": "01729",
    "img": "b114",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Mathaeus",
    "detail": "oče: Matheus Pezdirc · mati: Maria Saklarič · botri: Marcus Pezdirc, Maria Pezdirc",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1812,
    "date": "5. 12. 1812",
    "book": "01729",
    "img": "b114",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Jakovčič · mati: Anna Kambiž · botri: Michael Jakovčič, Maria Filak",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1812,
    "date": "6. 7. 1812",
    "book": "01729",
    "img": "b111",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Jankovič · mati: Dorothea Jakovčič · botri: Stanislaus Millek, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1812,
    "date": "9. 5. 1812",
    "book": "01729",
    "img": "b110",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Petrus",
    "detail": "oče: Nicolaus Šunič · mati: Maria Horvat · botri: Joannes Jakovčič, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1812,
    "date": "9. 6. 1812",
    "book": "01729",
    "img": "b110",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Petrus",
    "detail": "oče: Matheus Križan · mati: Catharina Purič · botri: Nicolaus Filak, Anna Filak",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1812,
    "date": "junij 1812",
    "book": "01729",
    "img": "b110",
    "house": "",
    "hs": [],
    "title": "Joannes",
    "detail": "oče: Ignatius Lipp · mati: Gertrud Magyar · botri: Antonius Ott, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1812,
    "date": "14. 6. 1812",
    "book": "01734",
    "img": "b126",
    "house": "31 [~]",
    "hs": [],
    "title": "Catharina Krischan",
    "detail": "ž · 2 let",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1812,
    "date": "17. 4. 1812",
    "book": "01734",
    "img": "b126",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Georg Krischan",
    "detail": "m · 50 let",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1812,
    "date": "20. 10. 1812",
    "book": "01734",
    "img": "b128",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Maria Schimez",
    "detail": "ž · 17 let · »Portans aquam cecidit et post … obiit« [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1812,
    "date": "21. 1. 1812",
    "book": "01734",
    "img": "b126",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Catharina Lubinitz [~]",
    "detail": "ž · 65 let",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1812,
    "date": "26. 11. 1812",
    "book": "01734",
    "img": "b128",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Georg Lukinitsch",
    "detail": "m · 6 let · hydropicus",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1812,
    "date": "27. 6. 1812",
    "book": "01734",
    "img": "b126",
    "house": "31 [~]",
    "hs": [],
    "title": "Maria Krischan",
    "detail": "ž · 70 let",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1812,
    "date": "28. 12. 1812",
    "book": "01734",
    "img": "b128",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Anna Millek",
    "detail": "ž · 3½ let · hydropicus [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1812,
    "date": "3. 12. 1812",
    "book": "01734",
    "img": "b128",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Matthäus Pezdirc",
    "detail": "m · 5 dni let · Debilitas; v viru »Matthaus Pezdirc«",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1812,
    "date": "3. 4. 1812",
    "book": "01734",
    "img": "b126",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Dorothea Sakofschitsch",
    "detail": "ž · 80 let",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1812,
    "date": "30. 10. 1812",
    "book": "01734",
    "img": "b128",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Joan Lukinitsch",
    "detail": "m · 2½ let · hydropicus",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1812,
    "date": "5. 6. 1812",
    "book": "01734",
    "img": "b126",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Nicol Posheg",
    "detail": "m · 1 let",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1812,
    "date": "5. 7. 1812",
    "book": "01734",
    "img": "b126",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Anna Jakofschitsch",
    "detail": "ž · ¾ let",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1812,
    "date": "8. 2. 1812",
    "book": "01734",
    "img": "b126",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Anna Jakofschitsch",
    "detail": "ž · 1½ let",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1813,
    "date": "10. 11. 1813",
    "book": "01729",
    "img": "b120",
    "house": "",
    "hs": [],
    "title": "Catharina",
    "detail": "oče: Nicolaus Požek · mati: Catharina Šimec · botri: Stanislaus Millek, Maria Urik",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1813,
    "date": "11. 4. 1813",
    "book": "01729",
    "img": "b117",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Catharina",
    "detail": "oče: Matheus Jakovčič · mati: Dora Dragoš · botri: Stanislaus Millek, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1813,
    "date": "11. 5. 1813",
    "book": "01729",
    "img": "b117",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Michael",
    "detail": "oče: Michael Požek · mati: Maria Pezdirc · botri: Stanislaus Millek, Maria Millek",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1813,
    "date": "14. 4. 1813",
    "book": "01729",
    "img": "b117",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Catharina",
    "detail": "oče: Georgius Klobučar · mati: Catharina Urik · botri: Marcus Rus, Dora Urik",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1813,
    "date": "15. 1. 1813",
    "book": "01729",
    "img": "b115",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Mathias",
    "detail": "oče: Georgius Šimec · mati: Maria Marentič · botri: Joannes Pezdirc, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1813,
    "date": "15. 2. 1813",
    "book": "01729",
    "img": "b116",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Joannes",
    "detail": "oče: Joannes Pezdirc · mati: Maria Požek · botri: Matheus Pezdirc, Dorothea Purič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1813,
    "date": "16. 11. 1813",
    "book": "01729",
    "img": "b121",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Nicolaus",
    "detail": "oče: Marcus Lukinič · mati: Dora Horvat · botri: Nicolaus Šunič, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1813,
    "date": "17. 3. 1813",
    "book": "01729",
    "img": "b116",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Maria",
    "detail": "oče: Jakobus Stipanič · mati: Anna Kambiž · botri: Marcus Rus, Anna Pezdirc",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1813,
    "date": "19. 7. 1813",
    "book": "01729",
    "img": "b118",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Nicolaus",
    "detail": "oče: Matheus Filak · mati: Anna Jakovčič · botri: Joannes Pezdirc, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1813,
    "date": "2. 3. 1813",
    "book": "01729",
    "img": "b116",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Brinc · mati: Maria Straus · botri: Nicolaus Križan, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1813,
    "date": "22. 3. 1813",
    "book": "01729",
    "img": "b116",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Malešič · mati: Catharina Jakovčič · botri: Matheus Križan, Anna Straus",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1813,
    "date": "24. 3. 1813",
    "book": "01729",
    "img": "b117",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Hellena",
    "detail": "oče: Thomas Oswald · mati: Lucia Rusec · botri: Matheus Filak, Maria Urik",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1813,
    "date": "26. 11. 1813",
    "book": "01729",
    "img": "b121",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria",
    "detail": "oče: Joannes Križan · mati: Anna Tašič · botri: Petrus Filak, Catharina Šimec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1813,
    "date": "30. 5. 1813",
    "book": "01729",
    "img": "b118",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Barbara",
    "detail": "oče: Georgius Cvitkovič · mati: Maria Šunič · botri: Matheus Jurajevčič, Maria Tomas",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1813,
    "date": "5. 2. 1813",
    "book": "01729",
    "img": "b115",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Anna",
    "detail": "oče: Georgius Šimec · mati: Catharina Filak · botri: Nicolaus Jakovčič, Anna Filak",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1813,
    "date": "6. 11. 1813",
    "book": "01729",
    "img": "b120",
    "house": "59",
    "hs": [
      "59"
    ],
    "title": "Catharina",
    "detail": "oče: Marcus Šimec · mati: Anna Filak · botri: Marcus Klobučar, Dora Pezdirc",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1813,
    "date": "7. 9. 1813",
    "book": "01729",
    "img": "b119",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Mathias",
    "detail": "oče: Matheus Križan · mati: Dorothea Urik · botri: Marcus Pezdirc, Maria Pezdirc",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1813,
    "date": "8. 1. 1813",
    "book": "01729",
    "img": "b115",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Mathias",
    "detail": "oče: Michael Brinc · mati: Barbara Steier · botri: Nicolaus Brinc, Barbara Pezdirc",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1813,
    "date": "9. 5. 1813",
    "book": "01729",
    "img": "b117",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Anna",
    "detail": "oče: Georgius Križan · mati: Dorothea Križan · botri: Nicolaus Šimec, Dorothea Pezdirc",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1813,
    "date": "1. 8. 1813",
    "book": "01734",
    "img": "b130",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Georgius Brinz",
    "detail": "m · 6 mes. let · Debilitas",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1813,
    "date": "10. 4. 1813",
    "book": "01734",
    "img": "b129",
    "house": "",
    "hs": [],
    "title": "Anna Krischan",
    "detail": "ž · 70 let · Senectus; hišna št. ni vpisana",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1813,
    "date": "15. 2. 1813",
    "book": "01734",
    "img": "b128",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Stanislaus Pezdirc",
    "detail": "m · 52 let · Debilitas; v viru »Stanislaus Pezdirc«; Joan Kure, parochus",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1813,
    "date": "20. 7. 1813",
    "book": "01734",
    "img": "b130",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Michaël Posheg",
    "detail": "m · 2 mes. let · Debilitas",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1813,
    "date": "21. 5. 1813",
    "book": "01734",
    "img": "b130",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Maria Brulla",
    "detail": "ž · 41 let · Debilitas",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1813,
    "date": "29. 6. 1813",
    "book": "01734",
    "img": "b130",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria Keishan [~]",
    "detail": "ž · 80 let · Senectus",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1813,
    "date": "5. 3. 1813",
    "book": "01734",
    "img": "b129",
    "house": "",
    "hs": [],
    "title": "Clara Dozhkovitsch [~]",
    "detail": "ž · 42 let · Cancrena; hišna št. ni vpisana",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1814,
    "date": "11. 8. 1814",
    "book": "01729",
    "img": "b124",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Maria",
    "detail": "oče: Michael Brinc · mati: Barbara Steier · botri: Nicolaus Brinc, Dora Pezdirc",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1814,
    "date": "17. 2. 1814",
    "book": "01729",
    "img": "b122",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Maria",
    "detail": "oče: Joannes Klebec · mati: Maria Brinc · botri: Georgius Pezdirc, Dora Jakovčič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1814,
    "date": "2. 4. 1814",
    "book": "01729",
    "img": "b123",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Marcus",
    "detail": "oče: Nicolaus Urik · mati: Maria Pezdirc · botri: Petrus Urik, Dora Pezdirc",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1814,
    "date": "20. 5. 1814",
    "book": "01729",
    "img": "b123",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Petrus",
    "detail": "oče: Marcus Klobučar · mati: Dora Križan · botri: Marcus Rus, Anna Pezdirc",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1814,
    "date": "21. 10. 1814",
    "book": "01729",
    "img": "b125",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Anna",
    "detail": "oče: Matheus Pezdirc · mati: Maria Jakovčič · botri: Joannes Pezdirc, Dora Pezdirc",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1814,
    "date": "25. 10. 1814",
    "book": "01729",
    "img": "b126",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Maria",
    "detail": "oče: Marcus Brinc · mati: Dora Cvitkovič · botri: Michael Požek, Maria Kraill",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1814,
    "date": "26. 9. 1814",
    "book": "01729",
    "img": "b125",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Catharina",
    "detail": "oče: Petrus Filak · mati: Maria Šimec · botri: Marcus Rus, Dorothea Urik",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1814,
    "date": "27. 2. 1814",
    "book": "01729",
    "img": "b122",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Georgius",
    "detail": "oče: Georgius Straus · mati: Anna Dragoš · botri: Petrus Pezdirc, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1814,
    "date": "5. 10. 1814",
    "book": "01729",
    "img": "b125",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Michael",
    "detail": "oče: Georgius Križan · mati: Anna Križan · botri: Nicolaus Križan, Maria Kraill",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1814,
    "date": "6. 2. 1814",
    "book": "01729",
    "img": "b122",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Joannes",
    "detail": "oče: Joannes Šimec · mati: Anna Pezdirc · botri: Petrus Pezdirc, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1814,
    "date": "7. 1. 1814",
    "book": "01729",
    "img": "b122",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Georgius",
    "detail": "oče: Matheus Šunič · mati: Dora Gerdešič · botri: Michael Jakovčič, Catharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1814,
    "date": "9. 10. 1814",
    "book": "01729",
    "img": "b125",
    "house": "59",
    "hs": [
      "59"
    ],
    "title": "Antonius",
    "detail": "oče: Blasius Rezar · mati: Maria Požek · botri: Joannes Hočevar, Maria Hočevar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1814,
    "date": "10. 6. 1814",
    "book": "01734",
    "img": "b133",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Mathias Keishan",
    "detail": "m · 60 let · Senectus",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1814,
    "date": "20. 5. 1814",
    "book": "01734",
    "img": "b133",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Maria Dehlitsch",
    "detail": "ž · 32 let · hectica",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1814,
    "date": "24. 8. 1814",
    "book": "01734",
    "img": "b134",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Maria Wurich",
    "detail": "ž · 47 let · Calores",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1814,
    "date": "26. 1. 1814",
    "book": "01734",
    "img": "b132",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Georgius Millek",
    "detail": "m · 4 let · hydropi; Michael Mallitsch, coop.",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1814,
    "date": "7. 10. 1814",
    "book": "01734",
    "img": "b134",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Anna Krischan",
    "detail": "ž · 28 let · in partu",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1814,
    "date": "9. 10. 1814",
    "book": "01734",
    "img": "b135",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Nicolaus Shunitsch [~]",
    "detail": "m · 50 let · febres; Michael Mallitsch, coop.",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1815,
    "date": "14. 12. 1815",
    "book": "01729",
    "img": "b130",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Maria",
    "detail": "oče: Matheus Križan · mati: Dora Urik · botri: Matheus Pezdirc, Anna Pezdirc",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1815,
    "date": "17. 1. 1815",
    "book": "01729",
    "img": "b127",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Joannes",
    "detail": "oče: Joannes Millek · mati: Anna Malešič · botri: Michael Požek, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1815,
    "date": "17. 2. 1815",
    "book": "01729",
    "img": "b127",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Barbara",
    "detail": "oče: Matheus Hudič · mati: Dora Klepec · botri: Matheus Križan, Anna Jakovčič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1815,
    "date": "22. 10. 1815",
    "book": "01729",
    "img": "b130",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Nicolaus",
    "detail": "oče: Matheus Jakovčič · mati: Dora Dragoš · botri: Stanislaus Millek, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1815,
    "date": "29. 10. 1815",
    "book": "01729",
    "img": "b130",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Nicolaus",
    "detail": "oče: Georgius Križan · mati: Catharina Jaklič · botri: Nicolaus Križan, Maria Kraill",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1815,
    "date": "5. 12. 1815",
    "book": "01729",
    "img": "b130",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Brinc · mati: Maria Straus · botri: Nicolaus Križan, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1815,
    "date": "5. 9. 1815",
    "book": "01729",
    "img": "b129",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Catharina",
    "detail": "oče: Nicolaus Brinc · mati: Catharina Križan · botri: Nicolaus Križan, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1815,
    "date": "9. 4. 1815",
    "book": "01729",
    "img": "b128",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Maria",
    "detail": "oče: Petrus Križan · mati: Maria Millek · botri: Matheus Dehlič, Dora Pezdirc",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1815,
    "date": "17. 2. 1815",
    "book": "01734",
    "img": "b150",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Anna Brinz",
    "detail": "ž · 70 let · Senectus",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1815,
    "date": "17. 9. 1815",
    "book": "01734",
    "img": "b152",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Dorothea Pezdirc",
    "detail": "ž · 73 let · Senectus; v viru »Dorothea Pezdirc«",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1815,
    "date": "19. 1. 1815",
    "book": "01734",
    "img": "b149",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Marcus Millek",
    "detail": "m · 4 let · hydropicus",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1815,
    "date": "24. 6. 1815",
    "book": "01734",
    "img": "b151",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Anna Pesdirz",
    "detail": "ž · 50 let · Senectus; v viru »Anna Pesdirz«",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1815,
    "date": "8. 2. 1815",
    "book": "01734",
    "img": "b150",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Georgius Wurich",
    "detail": "m · 31½ [~] let · hectica",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1816,
    "date": "12. 6. 1816",
    "book": "01729",
    "img": "b132",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus Leparec · mati: Maria Brinc · botri: Joannes Pezdirc, Maria Pezdirc",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1816,
    "date": "14. 8. 1816",
    "book": "01729",
    "img": "b133",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Georgius",
    "detail": "oče: Joannes Pezdirc · mati: Maria Požek · botri: Joannes Pezdirc, Maria Pezdirc",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1816,
    "date": "15. 7. 1816",
    "book": "01729",
    "img": "b133",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Mathaeus",
    "detail": "oče: Joannes Jakovčič · mati: Anna Kambiž · botri: Michael Jakovčič, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1816,
    "date": "21. 5. 1816",
    "book": "01729",
    "img": "b131",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Anna",
    "detail": "oče: Georgius Klobučar · mati: Catharina Urik · botri: Petrus Urik, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1816,
    "date": "22. 6. 1816",
    "book": "01729",
    "img": "b132",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Joannes",
    "detail": "oče: Nicolaus Šimec · mati: Maria Klepec · botri: Stanislaus Križan, Dora Urik",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1816,
    "date": "25. 8. 1816",
    "book": "01729",
    "img": "b134",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Maria",
    "detail": "oče: Georgius Križan · mati: Dorothea Križan · botri: Marcus Pezdirc, Maria Šimec",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1816,
    "date": "31. 10. 1816",
    "book": "01729",
    "img": "b135",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Petrus",
    "detail": "oče: Joannes Jakovčič · mati: Dorothea Jakovčič · botri: Marcus Dragoš, Anna Pezdirc",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1816,
    "date": "6. 11. 1816",
    "book": "01729",
    "img": "b135",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Georgius",
    "detail": "oče: Georgius Pezdirc · mati: Anna Križan · botri: Petrus Pezdirc, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1816,
    "date": "6. 9. 1816",
    "book": "01729",
    "img": "b134",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Anna",
    "detail": "oče: Stanislaus Millek · mati: Maria Jakovčič · botri: Michael Jakovčič, Anna Požek",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1816,
    "date": "7. 12. 1816",
    "book": "01729",
    "img": "b136",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Joannes",
    "detail": "oče: Petrus Pezdirc · mati: Anna Starešinič · botri: Nicolaus Urik, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1816,
    "date": "7. 7. 1816",
    "book": "01729",
    "img": "b132",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Anna",
    "detail": "oče: Georgius Šimec · mati: Margaretha Marentič · botri: Joannes Pezdirc, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1816,
    "date": "10. 10. 1816",
    "book": "01734",
    "img": "b156",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Maria Millik",
    "detail": "ž · 38 let · In partu",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1816,
    "date": "21. 3. 1816",
    "book": "01734",
    "img": "b153",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Catharina Jakoftschitsch",
    "detail": "ž · 1 let · debilitas",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1816,
    "date": "22. 9. 1816",
    "book": "01734",
    "img": "b155",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Petrus Jakofschitsch",
    "detail": "m · 60 let · Senectus",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1816,
    "date": "23. 11. 1816",
    "book": "01734",
    "img": "b156",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Barbara Krishan",
    "detail": "ž · 82 let · Senectus",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1816,
    "date": "26. 8. 1816",
    "book": "01734",
    "img": "b155",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Dorothea Krishan",
    "detail": "ž · 42 let · febres",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1816,
    "date": "30. 8. 1816",
    "book": "01734",
    "img": "b155",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Anna Krishan",
    "detail": "ž · 4 let · debilitas",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1816,
    "date": "31. 1. 1816",
    "book": "01734",
    "img": "b153",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Joannes Strauss",
    "detail": "m · 60 let · debilitas",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1816,
    "date": "31. 10. 1816",
    "book": "01734",
    "img": "b156",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Petrus Schunitsch",
    "detail": "m · 2 let · Vermes",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1816,
    "date": "8. 3. 1816",
    "book": "01734",
    "img": "b153",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Mathias Gallovez",
    "detail": "m · 14 let · »A natura hecticus« [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1817,
    "date": "15. 9. 1817",
    "book": "01729",
    "img": "b140",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus Brula · mati: Anna Jurajevčič · botri: Nicolaus Šimec, Maria Pesdirz",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1817,
    "date": "17. 11. 1817",
    "book": "01729",
    "img": "b142",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Joannes",
    "detail": "oče: Michael Brinc · mati: Barbara Steier · botri: Matheus Križan, Barbara Pesdirz",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1817,
    "date": "17. 3. 1817",
    "book": "01729",
    "img": "b137",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Georgius",
    "detail": "oče: Michael Šimec · mati: Dorothea Kopez [~] · botri: Joannes Pesdirz, Dora Pesdirz",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1817,
    "date": "20. 1. 1817",
    "book": "01729",
    "img": "b137",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Mathias",
    "detail": "oče: Michael Kune · mati: Barbara Jankovitsch · botri: Michael Jakovčič, Catharina Malešič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1817,
    "date": "20. 8. 1817",
    "book": "01729",
    "img": "b139",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Maria",
    "detail": "oče: Michael Posseg · mati: Maria Pesdirz · botri: Petrus Klobučar, Maria Millek",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1817,
    "date": "22. 3. 1817",
    "book": "01729",
    "img": "b137",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Anna",
    "detail": "oče: Stanislaus Kral · mati: Catharina Luxenitsch · botri: Michael Šimec, Dora Jakovčič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1817,
    "date": "24. 9. 1817",
    "book": "01729",
    "img": "b140",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Georgius",
    "detail": "oče: Georgius Strauss · mati: Anna Dragoš · botri: Joannes Pesdirz, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1817,
    "date": "28. 6. 1817",
    "book": "01729",
    "img": "b139",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Anna",
    "detail": "oče: Marcus Križan · mati: Catharina Brinc · botri: Petrus Filak, Maria Wurich",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1817,
    "date": "5. 6. 1817",
    "book": "01729",
    "img": "b138",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Petrus",
    "detail": "oče: Joannes Šimec · mati: Anna Pesdirz · botri: Petrus Pesdirz, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1817,
    "date": "5. 8. 1817",
    "book": "01729",
    "img": "b139",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Georgius",
    "detail": "oče: Nicolaus Brinc · mati: Maria Klebec · botri: Matheus Pesdirz, Barbara Pesdirz",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1817,
    "date": "1. 5. 1817",
    "book": "01734",
    "img": "b158",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Joanes Brulla",
    "detail": "m · 56 let · Senectus",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1817,
    "date": "19. 8. 1817",
    "book": "01734",
    "img": "b159",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Chatarina Schunitsch",
    "detail": "ž · 67 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1817,
    "date": "20. 6. 1817",
    "book": "01734",
    "img": "b158",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Maria Deithlbich [~]",
    "detail": "ž · 24 let · Ptisis",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1817,
    "date": "24. 12. 1817",
    "book": "01734",
    "img": "b137",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Georg Fillak",
    "detail": "m · 79 let · Senectus",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1817,
    "date": "24. 9. 1817",
    "book": "01734",
    "img": "b159",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Nicolaus Krishan",
    "detail": "m · 42 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1817,
    "date": "29. 9. 1817",
    "book": "01734",
    "img": "b137",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Anna Hlebaz",
    "detail": "ž · 60 let · Senectus",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1817,
    "date": "30. 10. 1817",
    "book": "01734",
    "img": "b137",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Catharina Krishan",
    "detail": "ž · 57 let · Senectus",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1817,
    "date": "4. 9. 1817",
    "book": "01734",
    "img": "b159",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Dorothea Dragosh",
    "detail": "ž · 3 dni [~] let · vzrok [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1817,
    "date": "7. 11. 1817",
    "book": "01734",
    "img": "b137",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Joannes Schimez",
    "detail": "m · 57 let · Asma",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1817,
    "date": "7. 6. 1817",
    "book": "01734",
    "img": "b158",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Marcus Krishan",
    "detail": "m · 20 let · Hectic",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1817,
    "date": "8. 7. 1817",
    "book": "01734",
    "img": "b158",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria Krishan",
    "detail": "ž · 24 let · Ptisis [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1818,
    "date": "10. 2. 1818",
    "book": "01729",
    "img": "b142",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Marcus",
    "detail": "oče: Nicolaus Križan · mati: Catharina Mihelčič · botri: Nicolaus Brinc, Anna Pesdirz",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1818,
    "date": "10. 7. 1818",
    "book": "01729",
    "img": "b144",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Anna",
    "detail": "oče: Georgius Križan · mati: Maria Jaklič · botri: Michael Križan, Anna Stipanič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1818,
    "date": "11. 6. 1818",
    "book": "01729",
    "img": "b143",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Anna",
    "detail": "oče: Michael Pousheg · mati: Catharina Šimec · botri: Stanislaus Millek, Maria Urik",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1818,
    "date": "13. 12. 1818",
    "book": "01729",
    "img": "b148",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Maria",
    "detail": "oče: Matheus Pezdirc · mati: Maria Jaklovič · botri: Joannes Pezdirc, Catharina Pezdirc",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1818,
    "date": "14. 6. 1818",
    "book": "01729",
    "img": "b144",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Petrus",
    "detail": "oče: Joannes Millek · mati: Anna Malešič · botri: Georgius Malešič, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1818,
    "date": "14. 9. 1818",
    "book": "01729",
    "img": "b146",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Maria",
    "detail": "oče: Petrus Filak · mati: Maria Šimec · botri: Petrus Pezdirc, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1818,
    "date": "15. 12. 1818",
    "book": "01729",
    "img": "b148",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Dorothea",
    "detail": "oče: Petrus Križan · mati: Maria Millek · botri: Michael Dehlič, Catharina Pezdirc",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1818,
    "date": "18. 10. 1818",
    "book": "01729",
    "img": "b147",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Nicolaus",
    "detail": "oče: Nicolaus Strauss · mati: Anna Brinc · botri: Marcus Russ, Dorothea Urik",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1818,
    "date": "18. 9. 1818",
    "book": "01729",
    "img": "b146",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Barbara",
    "detail": "oče: Marcus Šimec · mati: Anna Filak · botri: Joannes Pezdirc, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1818,
    "date": "19. 12. 1818",
    "book": "01729",
    "img": "b148",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Joannes",
    "detail": "oče: Stanislaus Millek · mati: Anna Urbas · botri: Michael Jakovčič, Catharina Požek",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1818,
    "date": "19. 2. 1818",
    "book": "01729",
    "img": "b142",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria",
    "detail": "oče: Matheus Šunič · mati: Barbara Jenderšič · botri: Georgius Klobučar, Dorothea Jakovčič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1818,
    "date": "2. 5. 1818",
    "book": "01729",
    "img": "b143",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Maria",
    "detail": "oče: Joannes Brinc · mati: Maria Strauss · botri: Nicolaus Križan, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1818,
    "date": "2. 7. 1818",
    "book": "01729",
    "img": "b144",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Joannes",
    "detail": "oče: Joannes Malešič · mati: Catharina Sajovitz · botri: Georgius Strauss, Dorothea Križan",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1818,
    "date": "22. 9. 1818",
    "book": "01729",
    "img": "b146",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Mathaeus",
    "detail": "oče: Georgius Klobučar · mati: Catharina Urik · botri: Joannes Pezdirc, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1818,
    "date": "23. 11. 1818",
    "book": "01729",
    "img": "b148",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Nicolaus",
    "detail": "oče: Georgius Šimec · mati: Margaretha Marenčič · botri: Joannes Pezdirc, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1818,
    "date": "26. 9. 1818",
    "book": "01729",
    "img": "b146",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Catharina",
    "detail": "oče: Mathias Verbič · mati: Anna Šimec · botri: Georgius Šimec, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1818,
    "date": "31. 10. 1818",
    "book": "01729",
    "img": "b147",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Pezdirc · mati: Maria Požeg · botri: Mathaeus Pezdirc, Anna Pezdirc",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1818,
    "date": "4. 5. 1818",
    "book": "01729",
    "img": "b143",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Anna",
    "detail": "oče: Matheus Filak · mati: Anna Jakovčič · botri: Joannes Pesdirz, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1818,
    "date": "9. 9. 1818",
    "book": "01729",
    "img": "b146",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Georgius",
    "detail": "oče: Georgius Požeg · mati: Dorothea Brinc · botri: Georgius Malešič, Dorothea Pezdirc",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1818,
    "date": "februar 1818",
    "book": "01729",
    "img": "b142",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Anna",
    "detail": "oče: Matheus Jakovčič · mati: Dorothea Dragoš · botri: Petrus Dragoš, Catharina Dragoš",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1818,
    "date": "12. 4. 1818",
    "book": "01734",
    "img": "b139",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Dorothea Philak",
    "detail": "ž · 60 let · vzrok nemško, nečitljivo [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1818,
    "date": "19. 11. 1818",
    "book": "01734",
    "img": "b140",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Mathias Lukanitsch",
    "detail": "m · 9 let · vzrok nemško [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1818,
    "date": "27. 6. 1818",
    "book": "01734",
    "img": "b139",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Georgius Pesdirz",
    "detail": "m · 1½ let · »Frais« (nem.); v viru »Georgius Pesdirz«",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1818,
    "date": "29. 1. 1818",
    "book": "01734",
    "img": "b138",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Joan Burghart",
    "detail": "m · 67 let · Senectus",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1818,
    "date": "4. 4. 1818",
    "book": "01734",
    "img": "b138",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Catharina Shimez",
    "detail": "ž · 60 let · Debilitas",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1818,
    "date": "5. 9. 1818",
    "book": "01734",
    "img": "b139",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Georgius Klobutshar",
    "detail": "m · 6 let · vzrok nemško [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1818,
    "date": "8. 1. 1818",
    "book": "01734",
    "img": "b138",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Maria Mullig",
    "detail": "ž · 52 let · Febris Catharhalis; Carl Kuhn, coop.",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1819,
    "date": "1. 10. 1819",
    "book": "01729",
    "img": "b152",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Catharina",
    "detail": "oče: Nicolaus Križan · mati: Catharina Malešič · botri: Nicolaus Brinc, Dorothea Urik",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1819,
    "date": "1. 5. 1819",
    "book": "01729",
    "img": "b150",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Joannes",
    "detail": "oče: Marcus Brinc · mati: Dorothea Jurajevčič · botri: Michael Požeg, Catharina Požek",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1819,
    "date": "10. 2. 1819",
    "book": "01729",
    "img": "b149",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Marcus",
    "detail": "oče: Matheus Križan · mati: Dorothea Urik · botri: Petrus Pezdirc, Dora Pezdirc",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1819,
    "date": "11. 10. 1819",
    "book": "01729",
    "img": "b153",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Georgius",
    "detail": "oče: Petrus Pesdirz · mati: Anna Starešinič · botri: Georgius Vurič, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1819,
    "date": "12. 5. 1819",
    "book": "01729",
    "img": "b151",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Marcus",
    "detail": "oče: Marcus Klobučar · mati: Dorothea Križan · botri: Petrus Pezdirc, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1819,
    "date": "20. 5. 1819",
    "book": "01729",
    "img": "b151",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Marcus",
    "detail": "oče: Georgius Križan · mati: Dorothea Križan · botri: Nicolaus Šimec, Dorothea Pezdirc",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1819,
    "date": "22. 4. 1819",
    "book": "01729",
    "img": "b150",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Margaretha",
    "detail": "oče: Nicolaus Kral · mati: Anna Filak · botri: Petrus Filak, Catharina Šimec",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1819,
    "date": "24. 12. 1819",
    "book": "01729",
    "img": "b153",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Georgius",
    "detail": "oče: Joannes Šimec · mati: Anna Pesdirz · botri: Petrus Pesdirz, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1819,
    "date": "26. 11. 1819",
    "book": "01729",
    "img": "b153",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Catharina",
    "detail": "oče: Georgius Strauss · mati: Anna Dragoš · botri: Marcus Russ, Dorothea Urik",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1819,
    "date": "28. 6. 1819",
    "book": "01729",
    "img": "b151",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Maria",
    "detail": "oče: Matheus Jakovčič · mati: Dorothea Dragoš · botri: Marcus Dragoš, Maria Dragoš",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1819,
    "date": "5. 7. 1819",
    "book": "01729",
    "img": "b151",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Nicolaus",
    "detail": "oče: Nicolaus Vurič · mati: Maria Pezdirc · botri: Joannes Pezdirc, Dora Pezdirc",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1819,
    "date": "5. 8. 1819",
    "book": "01729",
    "img": "b152",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Marcus",
    "detail": "oče: Michael Šimec · mati: Dorothea Lukinič · botri: Joannes Pezdirc, Dora Pezdirc",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1819,
    "date": "6. 5. 1819",
    "book": "01729",
    "img": "b150",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Michael",
    "detail": "oče: Michael Kurre · mati: Barbara Jankovič · botri: Michael Jakovčič, Catharina Malešič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1819,
    "date": "7. 5. 1819",
    "book": "01729",
    "img": "b151",
    "house": "59",
    "hs": [
      "59"
    ],
    "title": "Franciscus",
    "detail": "oče: Franz Pichler · mati: Hellena Janklin · botri: Sebastian Leitner, Magdalena ... [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1819,
    "date": "7. 9. 1819",
    "book": "01729",
    "img": "b152",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Maria",
    "detail": "oče: Marcus Strauss · mati: Maria Malešič · botri: Marcus Russ, Dorothea Vurič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1819,
    "date": "17. 7. 1819",
    "book": "01734",
    "img": "b142",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Georg Malleshitsch",
    "detail": "m · 40 let · vzrok nemško (pljučna bolezen) [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1819,
    "date": "19. 12. 1819",
    "book": "01734",
    "img": "b143",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Michael Shunitsch",
    "detail": "m · 9 let · vzrok nemško [~]; Carolus Kuhn, coop.",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1819,
    "date": "20. 2. 1819",
    "book": "01734",
    "img": "b141",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Catharina Brinz",
    "detail": "ž · 78 let · vzrok nemško [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1819,
    "date": "22. 5. 1819",
    "book": "01734",
    "img": "b142",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Anna Brinz",
    "detail": "ž · 10 let · vzrok nemško [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1819,
    "date": "26. 2. 1819",
    "book": "01734",
    "img": "b141",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Catharina Pilla",
    "detail": "ž · 40 let · »Ex Vet… Parochio Podzemelj« [~]; vzrok nemško [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1819,
    "date": "26. 3. 1819",
    "book": "01734",
    "img": "b141",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Maria Philak",
    "detail": "ž · 56 let · vzrok nemško [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1819,
    "date": "4. 12. 1819",
    "book": "01734",
    "img": "b142",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "[brez imena]",
    "detail": "v viru »Von Marko … ein Kind« [~]; »tott geboren« (mrtvorojen)",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1819,
    "date": "9. 1. 1819",
    "book": "01734",
    "img": "b140",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Jochan Milley",
    "detail": "m · 13 dni let · »Frais« (nem.)",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1819,
    "date": "9. 2. 1819",
    "book": "01734",
    "img": "b141",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Mathe Shimitz",
    "detail": "m · 84 let · vzrok nemško [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1820,
    "date": "1. 12. 1820",
    "book": "01729",
    "img": "b160",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Georgius",
    "detail": "oče: Josephus Šelko · mati: Anna Šimec · botri: Marcus Pesdirz, Dora Pesdirz",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1820,
    "date": "13. 2. 1820",
    "book": "01729",
    "img": "b155",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Catharina",
    "detail": "oče: Michael Pošeg · mati: Maria Pesdirz · botri: Petrus Klobučar, Anna Millek",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1820,
    "date": "13. 3. 1820",
    "book": "01729",
    "img": "b156",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Georgius",
    "detail": "oče: Marcus Lukenič · mati: Barbara Jarnevič · botri: Matheus Jakovčič, Dorothea Jakovčič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1820,
    "date": "16. 11. 1820",
    "book": "01729",
    "img": "b160",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Georgius",
    "detail": "oče: Martin Novak · mati: Anna Stubler · botri: Matheus Stubler, Maria Stubler",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1820,
    "date": "17. 2. 1820",
    "book": "01729",
    "img": "b155",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Maria",
    "detail": "oče: Stanislaus Millek · mati: Anna Urbas · botri: Joannes Jakovčič, Catharina Pošeg",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1820,
    "date": "17. 9. 1820",
    "book": "01729",
    "img": "b158",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Michael",
    "detail": "oče: Mathias Jakovčič · mati: Dorothea Dragoš · botri: Marcus Dragoš, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1820,
    "date": "18. 11. 1820",
    "book": "01729",
    "img": "b160",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Barbara",
    "detail": "oče: Nicolaus Strauss · mati: Anna Brinc · botri: Petrus Urik, Barbara Kušič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1820,
    "date": "19. 3. 1820",
    "book": "01729",
    "img": "b156",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Georgius",
    "detail": "oče: Joannes Jakovčič · mati: Anna Kambič · botri: Petrus Dragoš, Dorothea Jakovčič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1820,
    "date": "25. 10. 1820",
    "book": "01729",
    "img": "b159",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Catharina",
    "detail": "oče: Nicolaus Brinc · mati: Maria Klebec · botri: Matheus Pesdirz, Barbara Pesdirz",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1820,
    "date": "27. 1. 1820",
    "book": "01729",
    "img": "b154",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Anna",
    "detail": "oče: Matheus Šunič · mati: Barbara Gerdešič · botri: Georgius Klobučar, Dora Jakovčič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1820,
    "date": "27. 2. 1820",
    "book": "01729",
    "img": "b155",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Barbara",
    "detail": "oče: Joannes Brinc · mati: Maria Strauss · botri: Nicolaus Križan, Catharina Kambič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1820,
    "date": "29. 2. 1820",
    "book": "01729",
    "img": "b155",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Catharina",
    "detail": "oče: Nicolaus Leparec · mati: Maria Brinc · botri: Petrus Pederz, Maria Verbič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1820,
    "date": "30. 1. 1820",
    "book": "01729",
    "img": "b154",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Georgius",
    "detail": "oče: Michael Brinc · mati: Barbara Steier · botri: Georgius Križan, Maria Pesdirz",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1820,
    "date": "31. 10. 1820",
    "book": "01729",
    "img": "b159",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Brula · mati: Anna Jurajevčič · botri: Nicolaus Šimec, Maria Pesdirz",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1820,
    "date": "6. 7. 1820",
    "book": "01729",
    "img": "b157",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Nicolaus",
    "detail": "oče: Georgius Klobučar · mati: Catharina Urik · botri: Petrus Urik, Barbara Kušič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1820,
    "date": "7. 2. 1820",
    "book": "01729",
    "img": "b154",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Maria",
    "detail": "oče: Petrus Urik · mati: Dorothea Pesdirz · botri: Matheus Filak, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1820,
    "date": "15. 6. 1820",
    "book": "01734",
    "img": "b144",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Catharina Krishan",
    "detail": "ž · 8 mes. let · vzrok nemško [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1820,
    "date": "21. 7. 1820",
    "book": "01734",
    "img": "b144",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Margaretha Krall",
    "detail": "ž · 1½ let · »Frais« (nem.)",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1820,
    "date": "28. 9. 1820",
    "book": "01734",
    "img": "b146",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Maria Jakofschitsch",
    "detail": "ž · 7 let · »Frais« (nem.)",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1820,
    "date": "5. 12. 1820",
    "book": "01734",
    "img": "b147",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Georgius Selko",
    "detail": "m · 4 dni let · »Frais« (nem.)",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1820,
    "date": "7. 12. 1820",
    "book": "01734",
    "img": "b147",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Catharina Selko",
    "detail": "ž · 22 let · vzrok nemško [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1820,
    "date": "9. 9. 1820",
    "book": "01734",
    "img": "b146",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Marcus Russ",
    "detail": "m · 50 let · vzrok nemško [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1821,
    "date": "15. 9. 1821",
    "book": "01729",
    "img": "b165",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Matheus",
    "detail": "oče: Mathaeus Pesdirz · mati: Maria Jaklevič · botri: Joannes Pesdirz, Anna Pesdirz",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1821,
    "date": "22. 5. 1821",
    "book": "01729",
    "img": "b163",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Petrus",
    "detail": "oče: Matheus Križan · mati: Dorothea Urik · botri: Petrus Urik, Catharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1821,
    "date": "23. 3. 1821",
    "book": "01729",
    "img": "b162",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Marcus",
    "detail": "oče: Georgius Požeg · mati: Dorothea Brinc · botri: Matheus Stubler, Dora Pesdirz",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1821,
    "date": "24. 11. 1821",
    "book": "01729",
    "img": "b167",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Joannes Evang.",
    "detail": "oče: Stanislaus Kral · mati: Catharina Lukinič · botri: Nicolaus Šimec, Dora Jakovčič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1821,
    "date": "25. 3. 1821",
    "book": "01729",
    "img": "b162",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Marcus",
    "detail": "oče: Marcus Šimec · mati: Anna Filak · botri: Joannes Pesdirz, Barbara Pesdirz",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1821,
    "date": "25. 4. 1821",
    "book": "01729",
    "img": "b162",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Catharina",
    "detail": "oče: Georgius Križan · mati: Margaretha Jaklič · botri: Marcus Klobučar, Anna Stipanič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1821,
    "date": "25. 5. 1821",
    "book": "01729",
    "img": "b163",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Joannes Bapt.",
    "detail": "oče: Nicolaus Križan · mati: Catharina Malešič · botri: Nicolaus Brinc, Dora Urik",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1821,
    "date": "26. 3. 1821",
    "book": "01729",
    "img": "b162",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Anna",
    "detail": "oče: Petrus Filak · mati: Maria Šimec · botri: Nicolaus Kušič, Dorothea Urik",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1821,
    "date": "27. 8. 1821",
    "book": "01729",
    "img": "b165",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Matheus",
    "detail": "oče: Marcus Brinc · mati: Dorothea Jurajevčič · botri: Michael Pošeg, Catharina Pošeg",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1821,
    "date": "6. 5. 1821",
    "book": "01729",
    "img": "b163",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Anna",
    "detail": "oče: Matheus Verbič · mati: Anna Šimec · botri: Josephus Šelko, Barbara Hufič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1821,
    "date": "8. 7. 1821",
    "book": "01729",
    "img": "b164",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Joannes",
    "detail": "oče: Nicolaus Pošeg · mati: Catharina Šimec · botri: Stanislaus Millek, Maria Vurič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1821,
    "date": "9. 10. 1821",
    "book": "01729",
    "img": "b166",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Catharina",
    "detail": "oče: Georgius Šimec · mati: Margaretha Marenčič · botri: Michael Šimec, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1821,
    "date": "11. 8. 1821",
    "book": "01734",
    "img": "b160",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Barbara Strauss",
    "detail": "ž · ⅔ [~] let · »fraiß« [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1821,
    "date": "13. 10. 1821",
    "book": "01734",
    "img": "b161",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Maria Strauss",
    "detail": "ž · 2 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1821,
    "date": "17. 3. 1821",
    "book": "01734",
    "img": "b148",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Joanes Jankel",
    "detail": "m · ¼ let · debilitas",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1821,
    "date": "21. 4. 1821",
    "book": "01734",
    "img": "b148",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Catarina Malleschitsch",
    "detail": "ž · 51 let · febris Catharhalis",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1821,
    "date": "7. 7. 1821",
    "book": "01734",
    "img": "b160",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria Shunitsch",
    "detail": "ž · 3½ let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1822,
    "date": "14. 10. 1822",
    "book": "01729",
    "img": "b171",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Maria",
    "detail": "oče: Josephus Šelko · mati: Maria Jurajevčič · botri: Petrus Pesdirz, Dorothea Pesdirz",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1822,
    "date": "15. 4. 1822",
    "book": "01729",
    "img": "b168",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Georgius",
    "detail": "oče: Mathaeus Brinc · mati: Maria Veselič · botri: Marcus Šimec, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1822,
    "date": "17. 5. 1822",
    "book": "01729",
    "img": "b168",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Peter",
    "detail": "oče: Michael Šimec · mati: Dorothea Lukinič · botri: Joannes Pesdirz, Dorothea Pesdirz",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1822,
    "date": "17. 9. 1822",
    "book": "01729",
    "img": "b171",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Maria",
    "detail": "oče: Georgius Vurič · mati: Anna Jakovčič · botri: Joannes Pederz, Catharina Pederz",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1822,
    "date": "19. 11. 1822",
    "book": "01729",
    "img": "b172",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Nicolaus",
    "detail": "oče: Michael Brinc · mati: Barbara Steuer · botri: Georgius Križan, Catharina Pesderz",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1822,
    "date": "19. 7. 1822",
    "book": "01729",
    "img": "b170",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Marcus in Joannes (dvojčka)",
    "detail": "oče: Nicolaus Strauss · mati: Anna Brinc · botri: Nicolaus Hufič, Dorothea Vurič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1822,
    "date": "2. 11. 1822",
    "book": "01729",
    "img": "b172",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Šunič · mati: Barbara Gerdešič · botri: Matheus Jakovčič, Catharina Vurič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1822,
    "date": "20. 9. 1822",
    "book": "01729",
    "img": "b171",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Maria",
    "detail": "oče: Georgius Strauss · mati: Anna Dragoš · botri: Joannes Pesdirz, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1822,
    "date": "24. 5. 1822",
    "book": "01729",
    "img": "b169",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Dorothea",
    "detail": "oče: Joannes Brinc · mati: Maria Strauss · botri: Nicolaus Križan, Catharina Kambič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1822,
    "date": "27. 12. 1822",
    "book": "01729",
    "img": "b173",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Catharina",
    "detail": "oče: Georgius Križan · mati: Dorothea Križan · botri: Nicolaus Šimec, Dorothea Pesdirz",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1822,
    "date": "3. 7. 1822",
    "book": "01729",
    "img": "b170",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Hellena",
    "detail": "oče: Franz Dichner · mati: Hellena Jankiel · botri: Josephus Kromajer, Hellena ... [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1822,
    "date": "31. 5. 1822",
    "book": "01729",
    "img": "b169",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Petrus",
    "detail": "oče: Georgius Klobučar · mati: Katarina Urik · botri: Joannes Pesterz, Barbara Hufič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1822,
    "date": "5. 12. 1822",
    "book": "01729",
    "img": "b172",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Nicolaus",
    "detail": "oče: Joannes Šimec · mati: Anna Pesderz · botri: Nicolaus Vurič, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1822,
    "date": "8. 8. 1822",
    "book": "01729",
    "img": "b170",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Anna",
    "detail": "oče: Petrus Križan · mati: Maria Millek · botri: Mathias Pesdirz, Catharina Dehlič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1822,
    "date": "9. 4. 1822",
    "book": "01729",
    "img": "b168",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Marcus",
    "detail": "oče: Nicolaus Hušič · mati: Barbara Petech · botri: Marcus Pesdirz, Dorothea Pesdirz",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1822,
    "date": "10. 3. 1822 [~]",
    "book": "01734",
    "img": "b162",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Nicolaus Jakoftschitsch",
    "detail": "m · 6½ let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1822,
    "date": "12. 2. 1822",
    "book": "01734",
    "img": "b162",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Catharina Brinz",
    "detail": "ž · 26 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1822,
    "date": "16. 8. 1822",
    "book": "01734",
    "img": "b163",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Dorothea Krissann",
    "detail": "ž · 5 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1822,
    "date": "18. 8. 1822",
    "book": "01734",
    "img": "b163",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Catharina Krischam",
    "detail": "ž · 1½ let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1822,
    "date": "27. 7. 1822",
    "book": "01734",
    "img": "b163",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Marcus Strauss",
    "detail": "m · 8 dni let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1822,
    "date": "5. 1. 1822",
    "book": "01734",
    "img": "b161",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Dorothea Krishan",
    "detail": "ž · 78 let · vzrok (nem.) [~]; spol po imenu",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1823,
    "date": "15. 12. 1823",
    "book": "01729",
    "img": "b177",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Georgius",
    "detail": "oče: Georgius Šimec · mati: Maria Marenčič · botri: Matheus Klobučar, Dorothea Šimec",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1823,
    "date": "17. 1. 1823",
    "book": "01729",
    "img": "b173",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Georgius",
    "detail": "oče: Michael Kurre · mati: Barbara Jankovič · botri: Michael Jakovčič, Catharina Malešič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1823,
    "date": "17. 8. 1823",
    "book": "01729",
    "img": "b175",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Dorothea",
    "detail": "oče: Nicolaus Loparz · mati: Maria Brinc · botri: Joannes Pesdirz, Maria Pesdirz",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1823,
    "date": "18. 8. 1823",
    "book": "01729",
    "img": "b175",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Marcus",
    "detail": "oče: Georgius Križan · mati: Maria Jaklič · botri: Marcus Klobučar, Anna Stipanič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1823,
    "date": "2. 11. 1823",
    "book": "01729",
    "img": "b177",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Brinc · mati: Maria Veselič · botri: Marcus Šimec, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1823,
    "date": "2. 3. 1823",
    "book": "01729",
    "img": "b174",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Petrus",
    "detail": "oče: Petrus Vurič · mati: Dorothea Pesderz · botri: Mathias Filak, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1823,
    "date": "2. 6. 1823",
    "book": "01729",
    "img": "b175",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Matheus",
    "detail": "oče: Matheus Stubler · mati: Anna Malešič · botri: Nicolaus Šimec, Dorothea Križan",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1823,
    "date": "20. 10. 1823",
    "book": "01729",
    "img": "b176",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Barbara",
    "detail": "oče: Petrus Filak · mati: Maria Šimec · botri: Nicolaus Hufič, Dorothea Vurič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1823,
    "date": "21. 10. 1823",
    "book": "01729",
    "img": "b176",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Marcus",
    "detail": "oče: Mathias Pesdirz · mati: Catharina Muc · botri: Matheus Pesdirz, Barbara Hufič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1823,
    "date": "24. 9. 1823",
    "book": "01729",
    "img": "b176",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Maria",
    "detail": "oče: Matheus Filak · mati: Catharina Pesdirz · botri: Petrus Vurič, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1823,
    "date": "28. 10. 1823",
    "book": "01729",
    "img": "b176",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Barbara",
    "detail": "oče: Matheus Jakovčič · mati: Dorothea Dragoš · botri: Maria Dragoš, Anna Jakovčič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1823,
    "date": "30. 12. 1823",
    "book": "01729",
    "img": "b178",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Anna",
    "detail": "oče: Stanislaus Millek · mati: Anna Urbas · botri: Nicolaus Pošeg, Catharina Malešič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1823,
    "date": "6. 9. 1823",
    "book": "01729",
    "img": "b176",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Anna",
    "detail": "oče: Petrus Pesdirz · mati: Anna Starešinič · botri: Nicolaus Hufič, Anna Vurič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1823,
    "date": "9. 2. 1823",
    "book": "01729",
    "img": "b173",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Dorothea",
    "detail": "oče: Mathias Križan · mati: Dorothea Urik · botri: Joannes Pesderz, Catharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1823,
    "date": "10. 3. 1823",
    "book": "01734",
    "img": "b164",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Petrus Shimez",
    "detail": "m · ½ let · Frais",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1823,
    "date": "11. 4. 1823",
    "book": "01734",
    "img": "b164",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Maria Shimez",
    "detail": "ž · 11 let · Abzehrung [~]; spol po imenu",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1823,
    "date": "16. 9. 1823",
    "book": "01734",
    "img": "b165",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Mathias Pesdirz",
    "detail": "m · 2 let · vzrok (nem.) [~]; v viru »Mathias Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1823,
    "date": "16. 9. 1823",
    "book": "01734",
    "img": "b165",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Peter Klobushar",
    "detail": "m · 1½ let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1823,
    "date": "18. 4. 1823",
    "book": "01734",
    "img": "b164",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Joannes Strauss",
    "detail": "m · ¾ let · Frais",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1823,
    "date": "19. 4. 1823",
    "book": "01734",
    "img": "b165",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Catharina Krishan",
    "detail": "ž · 60 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1823,
    "date": "23. 3. 1823",
    "book": "01734",
    "img": "b164",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Anna Krishan",
    "detail": "ž · ½ let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1823,
    "date": "25. 3. 1823",
    "book": "01734",
    "img": "b164",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Marcus Pesdirz",
    "detail": "m · 88 let · vzrok (nem.) [~]; v viru »Marcus Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1823,
    "date": "30. 1. 1823",
    "book": "01734",
    "img": "b164",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Stanislaus Krishan",
    "detail": "m · 74 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1823,
    "date": "30. 7. 1823",
    "book": "01734",
    "img": "b165",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Jacob Lipanizh [~]",
    "detail": "m · 72 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1823,
    "date": "4. 11. 1823",
    "book": "01734",
    "img": "b165",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Anna Jakovzhizh",
    "detail": "ž · 62 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1823,
    "date": "7. 11. 1823",
    "book": "01734",
    "img": "b165",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Petrus Shimez",
    "detail": "m · 83 [~] let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1824,
    "date": "11. 11. 1824",
    "book": "01729",
    "img": "b183",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Georgius",
    "detail": "oče: Mathaeus Pesdirz · mati: Maria Jaklevič · botri: Joannes Pesdirz, Dorothea Pesdirz",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1824,
    "date": "11. 2. 1824",
    "book": "01729",
    "img": "b179",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Barbara",
    "detail": "oče: Michael Pošeg · mati: Maria Pesderz · botri: Petrus Klobučar, Anna Millek",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1824,
    "date": "13. 10. 1824",
    "book": "01729",
    "img": "b182",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Maria",
    "detail": "oče: Joannes Strucelj · mati: Anna Jakovčič · botri: Joannes Klebec, Anna Filak",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1824,
    "date": "13. 4. 1824",
    "book": "01729",
    "img": "b179",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Georgius",
    "detail": "oče: Petrus Križan · mati: Maria Millek · botri: Michael Dehlič, Catharina Pesderz",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1824,
    "date": "17. 10. 1824",
    "book": "01729",
    "img": "b182",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus Pošeg · mati: Catharina Šimec · botri: ... [~], Maria Urik",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1824,
    "date": "17. 5. 1824",
    "book": "01729",
    "img": "b180",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Maria",
    "detail": "oče: Michael Šimec · mati: Dorothea Lukinič · botri: Maria Pesderz, Dorothea Pesderz",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1824,
    "date": "19. 5. 1824",
    "book": "01729",
    "img": "b180",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Joannes",
    "detail": "oče: Matheus Verbič · mati: Anna Šimec · botri: Nicolaus Hufič, Catharina Šelko",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1824,
    "date": "25. 11. 1824",
    "book": "01729",
    "img": "b183",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Georgius",
    "detail": "oče: Marcus Brinc · mati: Dorothea Jurajevčič · botri: Michael Pošeg, Dorothea Pošek",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1824,
    "date": "25. 2. 1824",
    "book": "01729",
    "img": "b179",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus Križan · mati: Catharina Malešič · botri: Petrus Urik, Catharina Brinc",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1824,
    "date": "25. 5. 1824",
    "book": "01729",
    "img": "b180",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Maria",
    "detail": "oče: Georgius Pošeg · mati: Dorothea Brinc · botri: Matheus Stubler, Dorothea Pesderz",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1824,
    "date": "26. 12. 1824",
    "book": "01729",
    "img": "b183",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Dorothea",
    "detail": "oče: Georgius Klobučar · mati: Catharina Urik · botri: Petrus Urik, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1824,
    "date": "28. 9. 1824",
    "book": "01729",
    "img": "b182",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Joannes",
    "detail": "oče: Joannes Brinc · mati: Catharina Strauss · botri: Nicolaus Kambič, Catharina Obernak",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1824,
    "date": "5. 9. 1824",
    "book": "01729",
    "img": "b181",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Marcus",
    "detail": "oče: Georgius Strauss · mati: Anna Dragoš · botri: Nicolaus Hufič, Dorothea Urik",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1824,
    "date": "6. 7. 1824",
    "book": "01729",
    "img": "b180",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Peter",
    "detail": "oče: Stanislaus Kral · mati: Catharina Lukanič · botri: Nicolaus Šimec, Dorothea Jurajevčič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1824,
    "date": "12. 4. 1824",
    "book": "01734",
    "img": "b166",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Marcus Klobushar",
    "detail": "m · 2 dni let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1824,
    "date": "14. 2. 1824",
    "book": "01734",
    "img": "b166",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Joannes Hlebez",
    "detail": "m · 1½ dne let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1824,
    "date": "15. 11. 1824",
    "book": "01734",
    "img": "b168",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Johann des Joh. Shimz",
    "detail": "m · 9 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1824,
    "date": "16. 12. 1824",
    "book": "01734",
    "img": "b168",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Maria Urih",
    "detail": "ž · 48 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1824,
    "date": "19. 2. 1824",
    "book": "01734",
    "img": "b166",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Joannes Shimez",
    "detail": "m · 62 [~] let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1824,
    "date": "19. 9. 1824",
    "book": "01734",
    "img": "b167",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Nicolaus des Georg Klobushar",
    "detail": "m · 4 let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1824,
    "date": "25. 7. 1824",
    "book": "01734",
    "img": "b167",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Maria Brinz",
    "detail": "ž · 9/12 let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1824,
    "date": "26. 1. 1824",
    "book": "01734",
    "img": "b166",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Joannes Brinz",
    "detail": "m · 42 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1824,
    "date": "29. 9. 1824",
    "book": "01734",
    "img": "b167",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Anna Jakofzhizh",
    "detail": "ž · 44 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1824,
    "date": "30. 8. 1824",
    "book": "01734",
    "img": "b167",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Anna Jakofzhizh",
    "detail": "ž · 60 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1824,
    "date": "4. 9. 1824",
    "book": "01734",
    "img": "b167",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Georg des Mathias Brinz",
    "detail": "m · 2 let · Ruhr [~]; oblika zapisa z »des« kot v viru",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1824,
    "date": "5. 1. 1824",
    "book": "01734",
    "img": "b166",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Anna Willik",
    "detail": "ž · 7 dni let · Frais",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1825,
    "date": "11. 7. 1825",
    "book": "01729",
    "img": "b186",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Anna",
    "detail": "oče: Mihael Brinc · mati: Barbara Štajer · botri: Georgius Križan, Barbara Pesdirz",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1825,
    "date": "12. 12. 1825",
    "book": "01729",
    "img": "b189",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Urik · mati: Maria Pesdirz · botri: Mathias Pesdirz, Catharina Pesdirz",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1825,
    "date": "18. 10. 1825",
    "book": "01729",
    "img": "b188",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Joannes",
    "detail": "oče: Mihael Hufič · mati: Barbara Peleh · botri: Peter Urik, Dorothea Pesdirz",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1825,
    "date": "18. 9. 1825",
    "book": "01729",
    "img": "b187",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "(ime neberljivo)",
    "detail": "oče: Mathe Šunič · mati: Barbara Križan · botri: —",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1825,
    "date": "19. 11. 1825",
    "book": "01729",
    "img": "b189",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Georgius",
    "detail": "oče: Georgius Verih · mati: Anna Jakovčič · botri: Mathe Pesdirz, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1825,
    "date": "23. 10. 1825",
    "book": "01729",
    "img": "b188",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Dorothea",
    "detail": "oče: Mathias Jakovčič · mati: Dorothea Dragoš · botri: Joannes Jakovčič, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1825,
    "date": "23. 4. 1825",
    "book": "01729",
    "img": "b185",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Maria",
    "detail": "oče: Josephus Šelko · mati: Maria Šunič · botri: Marcus [~], Maria Pesdirz",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1825,
    "date": "24. 12. 1825",
    "book": "01729",
    "img": "b190",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Catharina",
    "detail": "oče: Mathe Brinc · mati: Maria Veselič · botri: Nicolaus Loparz, Barbara Hufič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1825,
    "date": "24. 9. 1825",
    "book": "01729",
    "img": "b187",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Ivan",
    "detail": "oče: Peter Urik · mati: Dorothea Pesdirz · botri: Mathe Filak, Maria Krišan",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1825,
    "date": "27. 12. 1825",
    "book": "01729",
    "img": "b190",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Marko in Michael (dvojčka)",
    "detail": "oče: Jure Klobučar · mati: Catharina Urik · botri: Peter Urik, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1825,
    "date": "29. 1. 1825",
    "book": "01729",
    "img": "b184",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Maria",
    "detail": "oče: Joannes Šimec · mati: Anna Pesdirz · botri: Nicolaus Hufič, Maria Urik",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1825,
    "date": "3. 2. 1825",
    "book": "01729",
    "img": "b184",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Mathias",
    "detail": "oče: Nicolaus Strauss · mati: Anna Brinc · botri: Petrus Urik, Barbara Hufič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1825,
    "date": "31. 10. 1825",
    "book": "01729",
    "img": "b188",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Georgius",
    "detail": "oče: Georgius Križan · mati: Dorothea Križan · botri: Nicolaus Šimec, Dorothea Pesdirz",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1825,
    "date": "7. 1. 1825",
    "book": "01729",
    "img": "b184",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Anna",
    "detail": "oče: Marcus Strauss · mati: Maria Malešič · botri: Petrus Urik, Barbara Hufič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1825,
    "date": "7. 9. 1825",
    "book": "01729",
    "img": "b187",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Joannes",
    "detail": "oče: Mihael Kure · mati: Barbara Jankovič · botri: Ivan ... [~], Anna Malešič",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1825,
    "date": "10. 5. 1825",
    "book": "01734",
    "img": "b170",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Anna Krishan",
    "detail": "ž · 8 let · vzrok (nem.) [~]; spol po imenu",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1825,
    "date": "14. 1. 1825",
    "book": "01734",
    "img": "b168",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Anna Pesdirz",
    "detail": "ž · 45 let · Abzehrung [~]; v viru »Anna Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1825,
    "date": "14. 12. 1825",
    "book": "01734",
    "img": "b171",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Stane Krajl [~]",
    "detail": "m · 40 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1825,
    "date": "17. 10. 1825",
    "book": "01734",
    "img": "b171",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Peter Klobushar",
    "detail": "m · 50 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1825,
    "date": "17. 11. 1825",
    "book": "01734",
    "img": "b171",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Maria Shimz",
    "detail": "ž · 24 let · Geschwulst [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1825,
    "date": "2. 3. 1825",
    "book": "01734",
    "img": "b169",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Johann Poshek",
    "detail": "m · 14 let · vzrok (nem.) [~]; kraj v viru popravljen v Griblje",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1825,
    "date": "21. 3. 1825",
    "book": "01734",
    "img": "b169",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Anna Butala",
    "detail": "ž · 22 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1825,
    "date": "22. 12. 1825",
    "book": "01734",
    "img": "b171",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Anna Wurich [~]",
    "detail": "ž · 2 [~] let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1825,
    "date": "24. 12. 1825",
    "book": "01734",
    "img": "b171",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Michael Klobushar",
    "detail": "m · 1 dan let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1825,
    "date": "25. 4. 1825",
    "book": "01734",
    "img": "b169",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Georg Shimz",
    "detail": "m · 47 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1825,
    "date": "28. 12. 1825",
    "book": "01734",
    "img": "b171",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Marko Klobushar",
    "detail": "m · 2 dni let · vzrok ni vpisan",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1825,
    "date": "30. 4. 1825",
    "book": "01734",
    "img": "b169",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Dorothea Klobushar",
    "detail": "ž · ½ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1825,
    "date": "30. 7. 1825",
    "book": "01734",
    "img": "b170",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Nicolaus Huszizh [~]",
    "detail": "m · 26 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1825,
    "date": "4. 11. 1825",
    "book": "01734",
    "img": "b171",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Georg Brinz",
    "detail": "m · 4 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1825,
    "date": "6. 5. 1825",
    "book": "01734",
    "img": "b170",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Barbara Fillak",
    "detail": "ž · 1½ let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1825,
    "date": "7. 7. 1825",
    "book": "01734",
    "img": "b170",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Catharina Brinz",
    "detail": "ž · 58 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1825,
    "date": "8. 4. 1825",
    "book": "01734",
    "img": "b169",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Anna Lipanizh",
    "detail": "ž · 36 let · vzrok (nem.) [~]; spol po imenu",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1826,
    "date": "1. 1. 1826",
    "book": "01729",
    "img": "b190",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Jakovčič · mati: Barbara Šimec · botri: Mathias Pesdirz, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1826,
    "date": "1. 7. 1826",
    "book": "01729",
    "img": "b193",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Bara",
    "detail": "oče: Mathe Križan · mati: Dora Vreh · botri: Joannes Pesdirz, Catharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1826,
    "date": "1. 7. 1826",
    "book": "01729",
    "img": "b193",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Johann",
    "detail": "oče: Mathe Stubler · mati: Anna Malešič · botri: Jure Križan, Maria Šimec",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1826,
    "date": "11. 5. 1826",
    "book": "01729",
    "img": "b192",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Anna",
    "detail": "oče: Peter Krišan · mati: Anna Adlešič · botri: Mathias Šimec, Maria Filak",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1826,
    "date": "12. 3. 1826",
    "book": "01729",
    "img": "b191",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Marko",
    "detail": "oče: Peter Pesdirz · mati: Anna Starešinič · botri: Jure Urik, Barbara Struzel",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1826,
    "date": "12. 8. 1826",
    "book": "01729",
    "img": "b194",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Peter",
    "detail": "oče: Peter Križan · mati: Maria Millek · botri: Marko Pesdirz, Catharina Dehlič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1826,
    "date": "14. 10. 1826",
    "book": "01729",
    "img": "b195",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Georg",
    "detail": "oče: Georg Brinc · mati: Maria Pesdirz · botri: Miko Križan, Maria Pesdirz",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1826,
    "date": "17. 2. 1826",
    "book": "01729",
    "img": "b191",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Dora",
    "detail": "oče: Peter Filak · mati: Maria Šimec · botri: Joannes Pesdirz, Maria Šugel",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1826,
    "date": "18. 9. 1826",
    "book": "01729",
    "img": "b195",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Bara",
    "detail": "oče: Miko Loparz · mati: Maria Brinc · botri: Joannes Pesdirz, Maria Pesdirz",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1826,
    "date": "20. 10. 1826",
    "book": "01729",
    "img": "b195",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Katarina",
    "detail": "oče: Johann Brinc · mati: Maria Šimec · botri: Miko Kambič, Katra Križan",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1826,
    "date": "20. 11. 1826",
    "book": "01729",
    "img": "b196",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Anna",
    "detail": "oče: Jure Pošeg · mati: Dora Brinc · botri: Marko Pesdirz, Anna Stubler",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1826,
    "date": "20. 12. 1826",
    "book": "01729",
    "img": "b196",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Maria",
    "detail": "oče: Miko Šimec · mati: Maria Jakovčič · botri: Mathe Pesdirz, Maria Šelko",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1826,
    "date": "25. 8. 1826",
    "book": "01729",
    "img": "b194",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Miko",
    "detail": "oče: Jure Križan · mati: Margaretha Jaklič · botri: Josephus Šelko, Dora Klobučar",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1826,
    "date": "30. 9. 1826",
    "book": "01729",
    "img": "b195",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Cathe",
    "detail": "oče: Mathe Filak · mati: Catharina Pesdirz · botri: Mathe Stunzel, Dora Urik",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1826,
    "date": "31. 5. 1826",
    "book": "01729",
    "img": "b193",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Johann",
    "detail": "oče: Nicolaus Brula · mati: Anna Jurajevčič · botri: Nicolaus Šimec, Maria Brinc",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1826,
    "date": "9. 10. 1826",
    "book": "01729",
    "img": "b195",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Carl",
    "detail": "oče: Johann Jamnik · mati: Maria ... [~] · botri: Mathe Šimec, Anna Šimec",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1826,
    "date": "1. 12. 1826",
    "book": "01734",
    "img": "b176",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Anne Krishan",
    "detail": "ž · 76 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1826,
    "date": "15. 9. 1826",
    "book": "01734",
    "img": "b174",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Catharina Hlebez",
    "detail": "ž · 10 let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1826,
    "date": "17. 7. 1826",
    "book": "01734",
    "img": "b174",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Georg Schinitz [~]",
    "detail": "m · 2½ let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1826,
    "date": "18. 6. 1826",
    "book": "01734",
    "img": "b173",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Peter Krishan",
    "detail": "m · 42 [~] let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1826,
    "date": "2. 6. 1826",
    "book": "01734",
    "img": "b173",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Mathias Laissen [~]",
    "detail": "m · 17 [~] let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1826,
    "date": "2. 9. 1826",
    "book": "01734",
    "img": "b174",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Anna Imbischitsch [~]",
    "detail": "ž · 35 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1826,
    "date": "20. 9. 1826",
    "book": "01734",
    "img": "b174",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Bare Kurre",
    "detail": "ž · 45 let · Auszehrung [~]; ime »Bare« kot v viru",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1826,
    "date": "21. 6. 1826",
    "book": "01734",
    "img": "b173",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Johann Rinn [~]",
    "detail": "m · 9 mes. let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1826,
    "date": "23. 10. 1826",
    "book": "01734",
    "img": "b175",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Georg Urich",
    "detail": "m · 11 mes. let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1826,
    "date": "28. 7. 1826",
    "book": "01734",
    "img": "b174",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Marko Pezdirc",
    "detail": "m · 4 mes. let · Auszehrung [~]; v viru »Marko Pezdirc«; spol po imenu",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1826,
    "date": "3. 5. 1826 [~]",
    "book": "01734",
    "img": "b173",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "mrtvorojeno dete (brez imena)",
    "detail": "m · — let · v viru »tott geboren«",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1826,
    "date": "30. 6. 1826",
    "book": "01734",
    "img": "b173",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Catharina Joschek [~]",
    "detail": "ž · 36 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1826,
    "date": "4. 4. 1826",
    "book": "01734",
    "img": "b173",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Anna Wurich [~]",
    "detail": "ž · 1 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1826,
    "date": "6. 11. 1826",
    "book": "01734",
    "img": "b175",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Georg Krishan",
    "detail": "m · 2½ let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1826,
    "date": "6. 5. 1826",
    "book": "01734",
    "img": "b173",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Maria Mernukitsch [~]",
    "detail": "ž · 28 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1826,
    "date": "9. 2. 1826",
    "book": "01734",
    "img": "b172",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Georg Klobushar",
    "detail": "m · 49 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1827,
    "date": "12. 10. 1827",
    "book": "01729",
    "img": "b200",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Anna",
    "detail": "oče: Jure Vireth · mati: Anna Jakovčič · botri: Mathe Šimec, Anna Pesdirz",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1827,
    "date": "13. 5. 1827",
    "book": "01729",
    "img": "b198",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Anna",
    "detail": "oče: Mathe Brinc · mati: Maria Veselič · botri: Miko Loparz, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1827,
    "date": "16. 12. 1827",
    "book": "01729",
    "img": "b201",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Anna",
    "detail": "oče: Josephus Šelko · mati: Maria Jurajevčič · botri: Mathe Peddirz, Maria Peddirz",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1827,
    "date": "16. 9. 1827",
    "book": "01729",
    "img": "b199",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Maria",
    "detail": "oče: Mathe Verbič · mati: Anna Hofman · botri: Mathe Stunzel, Maria Šelko",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1827,
    "date": "17. 11. 1827",
    "book": "01729",
    "img": "b200",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Jure",
    "detail": "oče: Michal Brinc · mati: Barbara Štajer · botri: Jure Križan, Catharina Peddirz",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1827,
    "date": "18. 3. 1827",
    "book": "01729",
    "img": "b198",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Maria",
    "detail": "oče: Marko Strauss · mati: Maria Malešič · botri: Peter Urik, Barbara Struzel",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1827,
    "date": "19. 5. 1827",
    "book": "01729",
    "img": "b198",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Anna",
    "detail": "oče: Johann Ziegler · mati: Ursula ... [~] · botri: Josephus Šelko, Dora Klobučar",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1827,
    "date": "20. 4. 1827",
    "book": "01729",
    "img": "b198",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Marko",
    "detail": "oče: Mathe Šunič · mati: Barbara Gerdešič · botri: Mihal Jakovčič, Dora Jakovčič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1827,
    "date": "21. 11. 1827",
    "book": "01729",
    "img": "b201",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Bara",
    "detail": "oče: Miko Pošeg · mati: Catharina Kotojc · botri: Miko Urik, Anna Milek",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1827,
    "date": "22. 12. 1827",
    "book": "01729",
    "img": "b201",
    "house": "59",
    "hs": [
      "59"
    ],
    "title": "Agnes",
    "detail": "oče: Mathias Handler · mati: Theresia Pesher · botri: Petrus Starešinič, Catharina Staudacher",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1827,
    "date": "22. 12. 1827",
    "book": "01729",
    "img": "b201",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Maria",
    "detail": "oče: Mathe Šimec · mati: Anna Jaklevič · botri: Mathe Jakovčič, Dora Urek",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1827,
    "date": "23. 4. 1827",
    "book": "01729",
    "img": "b198",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Anna",
    "detail": "oče: Miko Križan · mati: Catharina (brez priimka v viru) · botri: Peter Urik, Maria Brinc",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1827,
    "date": "24. 3. 1827",
    "book": "01729",
    "img": "b198",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Anna",
    "detail": "oče: Pane Milek · mati: Anna Urbas · botri: Miko Pošek, Catharina Malešič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1827,
    "date": "26. 10. 1827",
    "book": "01729",
    "img": "b200",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Jure",
    "detail": "oče: Jure Pesdirz · mati: Anna Dragoš · botri: Joannes Peddirz, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1827,
    "date": "26. 2. 1827",
    "book": "01729",
    "img": "b197",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Mathe",
    "detail": "oče: Mathe Pesdirz · mati: Catharina Muc · botri: Mathe Pesdirz, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1827,
    "date": "1. 10. 1827",
    "book": "01734",
    "img": "b178",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Johann Verbitsch [~]",
    "detail": "m · 3½ let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1827,
    "date": "13. 3. 1827",
    "book": "01734",
    "img": "b177",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Ive Peddirz",
    "detail": "m · 48 let · Auszehrung [~]; v viru »Ive Peddirz«",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1827,
    "date": "16. 1. 1827",
    "book": "01734",
    "img": "b176",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Bara des Mathias Laissen [~]",
    "detail": "ž · ½ let · Fraisen [~]; oblika zapisa z »des« kot v viru",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1827,
    "date": "2. 5. 1827",
    "book": "01734",
    "img": "b177",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Catharina Brinz",
    "detail": "ž · ½ let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1827,
    "date": "25. 5. 1827",
    "book": "01734",
    "img": "b177",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Jure Brinz",
    "detail": "m · ½ let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1827,
    "date": "29. 12. 1827",
    "book": "01734",
    "img": "b179",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Marc Shelko",
    "detail": "m · 3 tedne let · Würmer [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1827,
    "date": "30. 11. 1827",
    "book": "01734",
    "img": "b178",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Anna Shelko",
    "detail": "ž · 24 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1827,
    "date": "6. 5. 1827",
    "book": "01734",
    "img": "b177",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Ive Brinz",
    "detail": "m · 26 [~] let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1827,
    "date": "7. 12. 1827",
    "book": "01734",
    "img": "b179",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Peter Kralj",
    "detail": "m · 69 [~] let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1827,
    "date": "9. 5. 1827",
    "book": "01734",
    "img": "b177",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Barbara Jakofzhizh",
    "detail": "ž · 36 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1828,
    "date": "11. 8. 1828",
    "book": "01729",
    "img": "b206",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Catharina",
    "detail": "oče: Jure Šelko · mati: Maria Jaklevič · botri: Anton Malešič, Catharina Peddirz",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1828,
    "date": "11. 9. 1828",
    "book": "01729",
    "img": "b206",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Mathe",
    "detail": "oče: Mathe Jakovčič · mati: Dora Hajde · botri: Ivan Jakovčič, Anna Hajde",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1828,
    "date": "12. 3. 1828",
    "book": "01729",
    "img": "b203",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Joannes",
    "detail": "oče: Joannes Brinc · mati: Maria Strauss · botri: Miko Kambič, Catharina Križan",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1828,
    "date": "12. 3. 1828",
    "book": "01729",
    "img": "b203",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Maria",
    "detail": "oče: Joannes Janovčič · mati: Catharina Šimec · botri: Peter Šimec, Dora Janovčič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1828,
    "date": "13. 1. 1828",
    "book": "01729",
    "img": "b202",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Anna",
    "detail": "oče: Peter Šimec · mati: Maria Sterbenz · botri: Peter Peddirz, Barbara Jakovčič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1828,
    "date": "13. 5. 1828",
    "book": "01729",
    "img": "b204",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Maria",
    "detail": "oče: Mathe Stubel · mati: Barbara Adlešič · botri: Marko Peddirz, Dora Pesdirz",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1828,
    "date": "15. 10. 1828",
    "book": "01729",
    "img": "b207",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Ivan",
    "detail": "oče: Mathe Pesdirz · mati: Maria Jaklevič · botri: Marko Pesdirz, Maria Brinc",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1828,
    "date": "19. 10. 1828",
    "book": "01729",
    "img": "b207",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Nikola",
    "detail": "oče: Miko Peddirz · mati: Catharina Jakovčič · botri: Peter Peddirz, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1828,
    "date": "2. 1. 1828",
    "book": "01729",
    "img": "b202",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Mathe in Joan (dvojčka)",
    "detail": "oče: Nikola Vrek · mati: Maria Peddirz · botri: Nikola Pošek, Dora Peddirz",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1828,
    "date": "20. 12. 1828",
    "book": "01729",
    "img": "b208",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Anna",
    "detail": "oče: Ivan Strucelj · mati: Anna Jakovčič · botri: Ivan ... [~], Anna Filak",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1828,
    "date": "26. 4. 1828",
    "book": "01729",
    "img": "b204",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Ivan",
    "detail": "oče: Michael Kurre · mati: Barbara Pesderz · botri: Michael Jakovčič, Catharina Malešič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1828,
    "date": "30. 4. 1828",
    "book": "01729",
    "img": "b204",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Mathe",
    "detail": "oče: Mathe Milek · mati: Anna Zajner · botri: Miko Pošek, Dora Pošek",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1828,
    "date": "30. 7. 1828",
    "book": "01729",
    "img": "b205",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Mathias",
    "detail": "oče: Peter Urik · mati: Dora Peddirz · botri: Mathe Filak, Maria Krišan",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1828,
    "date": "4. 4. 1828",
    "book": "01729",
    "img": "b204",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Jure",
    "detail": "oče: Jure Brinc · mati: Maria Pesderz · botri: Mathe Pesdirz, Anna Križan",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1828,
    "date": "5. 1. 1828",
    "book": "01729",
    "img": "b202",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Anna",
    "detail": "oče: Marko Peddirz · mati: Anna Pošek · botri: Marko Klobučar, Catharina Milek",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1828,
    "date": "7. 12. 1828",
    "book": "01729",
    "img": "b207",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Maria",
    "detail": "oče: Joannes Fischer · mati: Johanna Šunič · botri: Johanna ... [~], Aloysia Richter",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1828,
    "date": "8. 4. 1828",
    "book": "01729",
    "img": "b204",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Marko",
    "detail": "oče: Mathe Peddirz · mati: Maria Filak · botri: Josephus Šelko, Dora Križan",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1828,
    "date": "1. 7. 1828",
    "book": "01734",
    "img": "b181",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Anna Millek",
    "detail": "ž · 24 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1828,
    "date": "13. 10. 1828",
    "book": "01734",
    "img": "b183",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Michael Jakofzhizh",
    "detail": "m · 70 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1828,
    "date": "14. 8. 1828",
    "book": "01734",
    "img": "b181",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Catharina Shelko",
    "detail": "ž · 1 dan let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1828,
    "date": "16. 2. 1828",
    "book": "01734",
    "img": "b180",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Johann Milek",
    "detail": "m · 50 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1828,
    "date": "22. 1. 1828",
    "book": "01734",
    "img": "b180",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Anne Filak",
    "detail": "ž · 25 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1828,
    "date": "28. 2. 1828",
    "book": "01734",
    "img": "b180",
    "house": "59",
    "hs": [
      "59"
    ],
    "title": "Agnes Handlinger",
    "detail": "ž · 12 mes. let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1828,
    "date": "4. 1. 1828",
    "book": "01734",
    "img": "b179",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Maria Peddirz",
    "detail": "ž · 66 [~] let · vzrok (nem.) [~]; v viru »Maria Peddirz«",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1828,
    "date": "6. 9. 1828",
    "book": "01734",
    "img": "b182",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Mathe Millek",
    "detail": "m · 4 mes. let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1828,
    "date": "9. 4. 1828",
    "book": "01734",
    "img": "b181",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Mathe Uurech [~]",
    "detail": "m · ½ [~] let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "m",
    "y": 1828,
    "date": "27. 5. 1828",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "22",
      "61"
    ],
    "title": "Miko Tillak [~] (61, 27, vdovec) — Catra Miller (Griblje 22, 26) — znotraj Gribelj",
    "detail": "ženin h. 61 · nevesta h. 22",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1829,
    "date": "10. 10. 1829",
    "book": "01730",
    "img": "b008",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Mathe",
    "detail": "oče: Mathe Filak · mati: **Catharina Pesdirz** · botri: Peter Ulich, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1829,
    "date": "10. 9. 1829",
    "book": "01730",
    "img": "b007",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Miko",
    "detail": "oče: Nikola Fillak · mati: Catharina Millik · botri: Marko Krišan, Anne Šimic",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1829,
    "date": "11. 2. 1829",
    "book": "01730",
    "img": "b002",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Georgius",
    "detail": "oče: Jure Cvitkovič · mati: Catharina Rosmann · botri: Andreas Pidirz, Maria Tomc",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1829,
    "date": "12. 11. 1829",
    "book": "01730",
    "img": "b009",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Joannes",
    "detail": "oče: Stanislaus Millek · mati: Anna Urbaš · botri: Nicolaus Pošek, Catharina Malešič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1829,
    "date": "17. 6. 1829",
    "book": "01730",
    "img": "b005",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "(brez imena — mrtvorojen [~])",
    "detail": "oče: — · mati: — · botri: —",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1829,
    "date": "19. 10. 1829",
    "book": "01730",
    "img": "b008",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Joannes",
    "detail": "oče: Nicolaus Strauss · mati: Anna Milič · botri: **Joannes Pesdirz** (boter), Barbara Kruzel",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1829,
    "date": "2. 4. 1829",
    "book": "01730",
    "img": "b003",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Mathe",
    "detail": "oče: Jure Pošek · mati: Dora Brinc · botri: **Mathias Pesdirz** (boter), Anna Malešič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1829,
    "date": "20. 10. 1829",
    "book": "01730",
    "img": "b009",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Georgius",
    "detail": "oče: Joseph Šelko · mati: Maria Jurajevčič · botri: **Marcus Pesdirz**, **Maria Pesdirz**",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1829,
    "date": "20. 9. 1829",
    "book": "01730",
    "img": "b007",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Mathe",
    "detail": "oče: Jure Krišan · mati: Margaretha Jaklič · botri: Joseph Šelko, Anne Klobučar",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1829,
    "date": "23. 1. 1829",
    "book": "01730",
    "img": "b002",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Peter",
    "detail": "oče: Peter Krišan · mati: Anna Adlešič · botri: Michael Šimic, Maria Filak",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1829,
    "date": "26. 1. 1829",
    "book": "01730",
    "img": "b002",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Mathe",
    "detail": "oče: Mathe Brinz · mati: Maria Dehlič · botri: Georgius Krišan, **Catharina Pesdirz** (botra)",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1829,
    "date": "28. 4. 1829",
    "book": "01730",
    "img": "b004",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Mare",
    "detail": "oče: Mathe Jakoščič · mati: Bara Šimic · botri: Mathe Šimic, **Mare Pesdirz** (botra)",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1829,
    "date": "4. 10. 1829",
    "book": "01730",
    "img": "b008",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Miko",
    "detail": "oče: Michael Kurre · mati: Catharina Pidirz · botri: Ivan Malešič, Dora Jakoščič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1829,
    "date": "12. 10. 1829",
    "book": "01735",
    "img": "b005",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Miha Kurre",
    "detail": "m · 8 dni let · Fraisen [~]; ime »Miha« kot v viru",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1829,
    "date": "12. 11. 1829",
    "book": "01735",
    "img": "b006",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Mathe Jakofshizh",
    "detail": "m · 4 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1829,
    "date": "12. 8. 1829",
    "book": "01735",
    "img": "b004",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Johann Brinz",
    "detail": "m · 1½ let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1829,
    "date": "15. 9. 1829",
    "book": "01735",
    "img": "b005",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Peter Krishan",
    "detail": "m · 9 mes. let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1829,
    "date": "17. 5. 1829",
    "book": "01735",
    "img": "b003",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Mare Jakofzhizh",
    "detail": "m · 1 [~] let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1829,
    "date": "2. 9. 1829",
    "book": "01735",
    "img": "b005",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Anne Krishan",
    "detail": "ž · 4 let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1829,
    "date": "28. 7. 1829",
    "book": "01735",
    "img": "b004",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Peter Krishan",
    "detail": "m · 3 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1829,
    "date": "29. 1. 1829",
    "book": "01735",
    "img": "b002",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Johann Millek",
    "detail": "m · 72 [~] let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1829,
    "date": "31. 5. 1829",
    "book": "01735",
    "img": "b003",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Tom Jakofzhizh [~]",
    "detail": "m · 60 [~] let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1829,
    "date": "4. 12. 1829",
    "book": "01735",
    "img": "b006",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Anna Urich",
    "detail": "ž · 2 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "m",
    "y": 1829,
    "date": "1. 3. 1829",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "22",
      "62"
    ],
    "title": "Mathe Krišan (62, 25) — Mare Milek (Griblje 22, 20) — znotraj Gribelj",
    "detail": "ženin h. 62 · nevesta h. 22",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "m",
    "y": 1829,
    "date": "17. 2. 1829",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "19",
      "5"
    ],
    "title": "Mathe Millox [~] (5, 26) — Maria Šimek (Griblje 19, 21) — znotraj Gribelj",
    "detail": "ženin h. 5 · nevesta h. 19",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1829,
    "date": "4. 2. 1829",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "20",
      "37"
    ],
    "title": "Michael Schlich (37, 28) — Maria Maleščič [~] (Griblje 20, 18) — znotraj Gribelj",
    "detail": "ženin h. 37 · nevesta h. 20",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1830,
    "date": "1. 9. 1830",
    "book": "01730",
    "img": "b014",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Brinc · mati: Maria Veselič · botri: Mathias Strucelj, Anna Loparz",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1830,
    "date": "10. 3. 1830",
    "book": "01730",
    "img": "b012",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Barbara",
    "detail": "oče: Peter Filak · mati: Maria Šinc · botri: Mathias Strucelj, Dorothea Vith",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1830,
    "date": "12. 4. 1830",
    "book": "01730",
    "img": "b012",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "(mrtvorojen)",
    "detail": "oče: Michael Husič · mati: Catharina Krišan · botri: —",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1830,
    "date": "13. 6. 1830",
    "book": "01730",
    "img": "b013",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Johann Baptist",
    "detail": "oče: Johann Brinc · mati: Maria Strauss · botri: Nicolaus Krišan, Catharina Kambič",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1830,
    "date": "13. 9. 1830",
    "book": "01730",
    "img": "b014",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Klobučar · mati: Anna Horvat · botri: Mathias Pedirz, Barbara Krišan",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1830,
    "date": "15. 1. 1830",
    "book": "01730",
    "img": "b011",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Mathias",
    "detail": "oče: Michael Deklič · mati: Maria Malešič · botri: Mathias Krišan, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1830,
    "date": "15. 3. 1830",
    "book": "01730",
    "img": "b012",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Georgius",
    "detail": "oče: **Mathias Pidirz** · mati: Catharina Muc · botri: Mathias Strucelj, **Maria Pidirz**",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1830,
    "date": "15. 6. 1830",
    "book": "01730",
    "img": "b013",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Johann Baptist",
    "detail": "oče: Johann Wittrich · mati: Josepha Vetahnik · botri: [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1830,
    "date": "20./21. 3. 1830",
    "book": "01730",
    "img": "b012",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Marcus",
    "detail": "oče: **Marcus Pidirz** · mati: Anna Pinko · botri: Mathias Klobučar, Catharina Filak",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1830,
    "date": "23. 1. 1830",
    "book": "01730",
    "img": "b011",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Šimic · mati: Maria Jakoščič · botri: **Georg Pesdirz** (boter), Maria Šelko",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1830,
    "date": "25. 6. 1830",
    "book": "01730",
    "img": "b013",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Catharina",
    "detail": "oče: Marcus Jurajščič · mati: Margaretha Jurajščič [~] · botri: [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1830,
    "date": "26. 12. 1830",
    "book": "01730",
    "img": "b015",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Catharina",
    "detail": "oče: Marcus Strac · mati: Maria Malešič · botri: Mathias Strucelj, Dora Vuk",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1830,
    "date": "27. 8. 1830",
    "book": "01730",
    "img": "b014",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Dorothea",
    "detail": "oče: Georg Strauss · mati: Anna Dragoš · botri: Mathias Strucelj, Dorothea Vuk",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1830,
    "date": "27./28. 2. 1830",
    "book": "01730",
    "img": "b012",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Mathias",
    "detail": "oče: Nicolaus Pošek · mati: Catharina Hotujc · botri: Nicolaus Vurič, Anna Millek",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1830,
    "date": "28. 5. 1830",
    "book": "01730",
    "img": "b013",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Anna",
    "detail": "oče: Georgius Cvitkovič · mati: Katharina Rosmann · botri: **Andreas Pidirz** (boter), Anna Tomz",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1830,
    "date": "28. 9. 1830",
    "book": "01730",
    "img": "b014",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Mathias",
    "detail": "oče: Georg Vuk · mati: Anna Jakoščič · botri: Mathias Šimic, Maria Pedirz",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1830,
    "date": "30. 7./1. 8. 1830",
    "book": "01730",
    "img": "b014",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Catharina",
    "detail": "oče: Michael Brinc · mati: Barbara Stojer · botri: Georg Krišan, Anna Milk",
    "u": false,
    "tw": false,
    "mo": null
  },
  {
    "s": "b",
    "y": 1830,
    "date": "7. 11. 1830",
    "book": "01730",
    "img": "b015",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Struber · mati: Anna Malešič · botri: Mathias Šimic, Dora Krišan",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1830,
    "date": "7. 9. 1830",
    "book": "01730",
    "img": "b014",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Jakoščič · mati: Barbara Šimic · botri: Mathias Šimic, **Maria Pidirz** (botra)",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1830,
    "date": "10. 4. 1830",
    "book": "01735",
    "img": "b007",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Johann Urih",
    "detail": "m · 24 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1830,
    "date": "10. 6. 1830",
    "book": "01735",
    "img": "b008",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Maria Strauss",
    "detail": "ž · 3 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1830,
    "date": "14. 12. 1830",
    "book": "01735",
    "img": "b010",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Anna Pesdirz",
    "detail": "ž · 24 let · Brand [~]; v viru »Anna Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1830,
    "date": "14. 5. 1830",
    "book": "01735",
    "img": "b007",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Georg Krishan",
    "detail": "m · 44 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1830,
    "date": "19. 5. 1830",
    "book": "01735",
    "img": "b007",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Nicolaus Peddirz",
    "detail": "m · 25 let · Auszehrung [~]; v viru »Nicolaus Peddirz«",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1830,
    "date": "2. 6. 1830",
    "book": "01735",
    "img": "b008",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Nicolaus Flok [~]",
    "detail": "m · 2½ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1830,
    "date": "30. 5. 1830",
    "book": "01735",
    "img": "b008",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Anna Kashan [~]",
    "detail": "ž · 32 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1830,
    "date": "31. 3. 1830",
    "book": "01735",
    "img": "b007",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Marcus Dohligt [~]",
    "detail": "m · 35 let · Kollik [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1830,
    "date": "4. 6. 1830",
    "book": "01735",
    "img": "b008",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Anna Poshek",
    "detail": "ž · 32 let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1830,
    "date": "5. 8. 1830",
    "book": "01735",
    "img": "b009",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Matthias Poshek",
    "detail": "m · 2 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1830,
    "date": "8. 7. 1830",
    "book": "01735",
    "img": "b008",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Anna Brinz",
    "detail": "ž · 3 let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "m",
    "y": 1830,
    "date": "17. 2. 1830",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "15",
      "22"
    ],
    "title": "Georg Movrin [~] (15, 19) — Anna Milek (Griblje 22, 22)",
    "detail": "ženin h. 15 · nevesta h. 22",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1831,
    "date": "10. 6. 1831",
    "book": "01730",
    "img": "b017",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Johann Baptist",
    "detail": "oče: Nicolaus Loparz · mati: Maria Brinc · botri: **Johann Pidirz**, **Maria Pidirz**",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1831,
    "date": "11./12. 4. 1831",
    "book": "01730",
    "img": "b016",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Marcus",
    "detail": "oče: Michael Kurre · mati: **Catharina Pidirz** · botri: Johann Malešič, Dorothea Jakoščič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1831,
    "date": "13. 11. 1831",
    "book": "01730",
    "img": "b020",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Johann",
    "detail": "oče: Georg Pošek · mati: Dorothea Brinc · botri: **Maria Pidirz** (botra), Anna Stubler",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1831,
    "date": "14. 3. 1831",
    "book": "01730",
    "img": "b016",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "(krst v sili)",
    "detail": "oče: Georg Brinc · mati: **Maria Pesdirz** · botri: —",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1831,
    "date": "17. 10. 1831",
    "book": "01730",
    "img": "b019",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Catharina",
    "detail": "oče: Josue Munzal · mati: Anna Jakoščič · botri: Mathe Filak, Anna Klobučar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1831,
    "date": "24. 4. 1831",
    "book": "01730",
    "img": "b016",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Georgius",
    "detail": "oče: Peter Šimic · mati: Maria Šterbenc · botri: **Mathias Pidirz** (boter), Barbara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1831,
    "date": "29. 10. 1831",
    "book": "01730",
    "img": "b019",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Marcus",
    "detail": "oče: Mathias Skala · mati: Catharina Muc · botri: **Mathias Pidirz** (boter), Catharina Palčič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1831,
    "date": "3. 2. 1831",
    "book": "01730",
    "img": "b016",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Maria",
    "detail": "oče: **Mathias Pesdirz** · mati: Maria Filak · botri: Joseph Šelko, Catharina Krišan",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1831,
    "date": "4. 11. 1831",
    "book": "01730",
    "img": "b020",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Catharina",
    "detail": "oče: Mathias Šimic · mati: Anna Jaklevič · botri: Mathias Jakoščič, Maria Milek",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1831,
    "date": "4. 4. 1831",
    "book": "01730",
    "img": "b016",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Filak · mati: Catharina Milič · botri: Johann Šimic, Catharina Krišan",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1831,
    "date": "6. 8. 1831",
    "book": "01730",
    "img": "b017",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Michael",
    "detail": "oče: Peter Vrik · mati: **Dorothea Pidirz** · botri: Mathias Filak, Maria Rus",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1831,
    "date": "6./7. 1. 1831",
    "book": "01730",
    "img": "b016",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Barbara",
    "detail": "oče: Mathias Verbičar · mati: Anna Rosmann · botri: Joseph Šelko, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1831,
    "date": "7. 1. 1831",
    "book": "01730",
    "img": "b016",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Maria",
    "detail": "oče: Peter Krišan · mati: Anna Adlešič · botri: Michael Šimic, Maria Filak",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1831,
    "date": "9. 1. 1831",
    "book": "01730",
    "img": "b016",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Dorothea",
    "detail": "oče: Nicolaus Veith · mati: **Maria Pesdirz** · botri: Nicolaus Pošek, Dorothea Pesdirz",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1831,
    "date": "10. 4. 1831",
    "book": "01735",
    "img": "b011",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Magdalena Veseligh [~]",
    "detail": "ž · 96 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1831,
    "date": "12. 2. 1831",
    "book": "01735",
    "img": "b010",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Michael Kurre",
    "detail": "m · 37 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1831,
    "date": "13. 11. 1831",
    "book": "01735",
    "img": "b016",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Catharina Strauss",
    "detail": "ž · 11 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1831,
    "date": "14. 8. 1831",
    "book": "01735",
    "img": "b012",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Johann Pesdirz",
    "detail": "m · 79 let · Entkräftung [~]; v viru »Johann Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1831,
    "date": "17. 8. 1831",
    "book": "01735",
    "img": "b012",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Maria Krishan",
    "detail": "ž · 2 mes. let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1831,
    "date": "18. 2. 1831",
    "book": "01735",
    "img": "b010",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Michael Krishan",
    "detail": "m · 61 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1831,
    "date": "18. 3. 1831",
    "book": "01735",
    "img": "b011",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Marco Krishan",
    "detail": "m · 6 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1831,
    "date": "2. 10. 1831",
    "book": "01735",
    "img": "b014",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Dorothea Lopanz [~]",
    "detail": "ž · 7 let · Scharlachfieber [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1831,
    "date": "20. 11. 1831",
    "book": "01735",
    "img": "b016",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria Shunizh",
    "detail": "ž · 62 let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1831,
    "date": "20. 5. 1831",
    "book": "01735",
    "img": "b011",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Cath. Brinz",
    "detail": "ž · 10 dni let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1831,
    "date": "20. 7. 1831",
    "book": "01735",
    "img": "b012",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Georg Pesdirz",
    "detail": "m · 1½ let · Fraisen [~]; v viru »Georg Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1831,
    "date": "21. 8. 1831",
    "book": "01735",
    "img": "b013",
    "house": "59",
    "hs": [
      "59"
    ],
    "title": "Susana Kramer",
    "detail": "ž · 45 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1831,
    "date": "21. 8. 1831",
    "book": "01735",
    "img": "b012",
    "house": "59",
    "hs": [
      "59"
    ],
    "title": "Valentin Kramer",
    "detail": "m · 49 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1831,
    "date": "25. 8. 1831",
    "book": "01735",
    "img": "b013",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Anna Shimez",
    "detail": "ž · 54 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1831,
    "date": "26. 9. 1831",
    "book": "01735",
    "img": "b014",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Georg Pesdirz",
    "detail": "m · 54 let · Wassersucht [~]; v viru »Georg Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1831,
    "date": "29. 5. 1831",
    "book": "01735",
    "img": "b011",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Johann Pesdirz",
    "detail": "m · 3 let · Fraisen [~]; v viru »Johann Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1831,
    "date": "29. 8. 1831",
    "book": "01735",
    "img": "b013",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Georg Lukinizh",
    "detail": "m · 10 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1831,
    "date": "3. 11. 1831",
    "book": "01735",
    "img": "b016",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Barbara Strauss",
    "detail": "ž · 62 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1831,
    "date": "3. 12. 1831",
    "book": "01735",
    "img": "b017",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Michael Brinz",
    "detail": "m · 55 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1831,
    "date": "3. 6. 1831",
    "book": "01735",
    "img": "b011",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Marco Pesdirz",
    "detail": "m · 1 let · Abzehrung [~]; v viru »Marco Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1831,
    "date": "30. 3. 1831",
    "book": "01735",
    "img": "b011",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Anna Klobushar",
    "detail": "ž · 25 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1831,
    "date": "30. 3. 1831",
    "book": "01735",
    "img": "b011",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Mathias Krishan",
    "detail": "m · 2 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1831,
    "date": "31. 8. 1831",
    "book": "01735",
    "img": "b013",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Nicol. Peddirz",
    "detail": "m · 22 let · vzrok (nem.) [~]; v viru »Nicol. Peddirz«",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1831,
    "date": "5. 12. 1831",
    "book": "01735",
    "img": "b017",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Anna Shimiz",
    "detail": "ž · 66 let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1831,
    "date": "8. 4. 1831",
    "book": "01735",
    "img": "b011",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Nicolaus Krishan",
    "detail": "m · 4 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "m",
    "y": 1831,
    "date": "1. 2. 1831",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "34",
      "50"
    ],
    "title": "Georg Pesdirz (50, 21) — Anna Lopar (Griblje 34, 19) — znotraj Gribelj",
    "detail": "ženin h. 50 · nevesta h. 34",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1831,
    "date": "14. 2. 1831",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "47"
    ],
    "title": "Marco Jurajščič (Škrilje 1, 19) — Maria Klobučar (Griblje 47, 20)",
    "detail": "nevesta h. 47",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1831,
    "date": "24. 8. 1831",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "2",
      "48"
    ],
    "title": "Johann Klobučar (48, 29) — Anna Klepec (Griblje 2, 24) — znotraj Gribelj",
    "detail": "ženin h. 48 · nevesta h. 2",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "m",
    "y": 1831,
    "date": "24. 8. 1831",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "46",
      "8"
    ],
    "title": "Mathias Klobučar (46, 27, vdovec) — Catharina Klobučar [~] (Griblje 8, 18) — znotraj Gribelj",
    "detail": "ženin h. 46 · nevesta h. 8",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "m",
    "y": 1831,
    "date": "26. 1. 1831",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "3",
      "33"
    ],
    "title": "Peter Krišan (3, 21) — Anna Schlich (Griblje 33, 21) — znotraj Gribelj",
    "detail": "ženin h. 3 · nevesta h. 33",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1831,
    "date": "9. 2. 1831",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "22"
    ],
    "title": "Anton Galovz [~] (22, 29) — Cath. Mušič (Krasinec 14, 20) — Griblje × Krasinec",
    "detail": "ženin h. 22",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1831,
    "date": "9. 2. 1831",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "20",
      "27"
    ],
    "title": "Marco Pesdirz (20, 26, vdovec) — Anna Male… [~] (Griblje 27, 18) — znotraj Gribelj",
    "detail": "ženin h. 20 · nevesta h. 27",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1831,
    "date": "9. 2. 1831",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "56"
    ],
    "title": "Math. Šimic (56, 32) — Maria Pesdirz (Podzemelj 3, 25)",
    "detail": "ženin h. 56",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1831,
    "date": "9. 2. 1831",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "1",
      "11"
    ],
    "title": "Math. Šunig (1, 20) — Catharina Pesdirz (Griblje 11, 24, vdova) — znotraj Gribelj",
    "detail": "ženin h. 1 · nevesta h. 11",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1831,
    "date": "9. 2. 1831",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "65"
    ],
    "title": "Nicol Milčik [~] (65, 25) — Margaretha Brodarič (Podzemelj 2, 19)",
    "detail": "ženin h. 65",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1832,
    "date": "1. 12. 1832",
    "book": "01730",
    "img": "b024",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Barbara",
    "detail": "oče: Marcus Strauss · mati: Maria Malešič · botri: Mathias Strucelj, Dorothea Vuk",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1832,
    "date": "15. 12. 1832",
    "book": "01730",
    "img": "b024",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Peter",
    "detail": "oče: Nicolaus Strauss · mati: Anna Brinc · botri: Mathias Strucelj, Dorothea Vuk",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1832,
    "date": "17. 2. 1832",
    "book": "01730",
    "img": "b021",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Mathias",
    "detail": "oče: Joseph Jakoščič · mati: Katharina [~] · botri: Johann [~], [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1832,
    "date": "18. 8. 1832",
    "book": "01730",
    "img": "b022",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Peter",
    "detail": "oče: Peter Šimic · mati: Maria Butala · botri: Mathias Stubler, Dorothea Krišan",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1832,
    "date": "19. 10. 1832",
    "book": "01730",
    "img": "b023",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Johann",
    "detail": "oče: Mathias Filak · mati: **Catharina Pesdirz** · botri: Mathias Strucelj, Dorothea Vurič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1832,
    "date": "2. 11. 1832",
    "book": "01730",
    "img": "b023",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Nicolaus",
    "detail": "oče: Joseph Šelko · mati: Maria Jurajevčič · botri: **Johann Pidirz**, **Anna Pesdirz**",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1832,
    "date": "30. 9. 1832",
    "book": "01730",
    "img": "b022",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Johann",
    "detail": "oče: Johann Klobučar · mati: Anna Klebec · botri: Mathias Strucelj, Dorothea Pedirz",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1832,
    "date": "31. 1. 1832",
    "book": "01730",
    "img": "b020",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Anna",
    "detail": "oče: Michael Husič · mati: Catharina Krišan · botri: **Johann Pidirz** (boter), Maria Deklič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1832,
    "date": "4. 10. 1832",
    "book": "01730",
    "img": "b023",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Klobučar · mati: Catharina Jakoščič · botri: **Peter Pidirz** (boter), Barbara Kruzel",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1832,
    "date": "5. 10. 1832",
    "book": "01730",
    "img": "b023",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Catharina",
    "detail": "oče: Nicolaus Šimic · mati: Maria Jakoščič · botri: Joseph Šelko, Catharina Petric",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1832,
    "date": "6. 4. 1832",
    "book": "01730",
    "img": "b021",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Georgius",
    "detail": "oče: Mathias Šimic · mati: **Maria Pesdirz** · botri: Mathias Stubler, Dorothea Krišan",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1832,
    "date": "7. 1. 1832",
    "book": "01730",
    "img": "b020",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "(mrtvorojen)",
    "detail": "oče: Georg Brinc · mati: **Maria Pesdirz** · botri: —",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1832,
    "date": "7./8. 4. 1832",
    "book": "01730",
    "img": "b021",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Marcus",
    "detail": "oče: **Mathias Pidirz** · mati: Maria Jaklevič · botri: **Marco Pidirz**, Maria Brinc",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1832,
    "date": "8. 10. 1832",
    "book": "01730",
    "img": "b023",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Johann",
    "detail": "oče: Michael Deklič · mati: Maria Malešič · botri: Mathias Strucelj, Catharina Husič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1832,
    "date": "10. 1. 1832",
    "book": "01735",
    "img": "b018",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Catharina Dohligt",
    "detail": "ž · [~] let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1832,
    "date": "10. 3. 1832",
    "book": "01735",
    "img": "b019",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Nicol. Jakofzhizh",
    "detail": "m · 68 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1832,
    "date": "11. 2. 1832",
    "book": "01735",
    "img": "b019",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Marco Klobushar",
    "detail": "m · 57 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1832,
    "date": "12. 11. 1832",
    "book": "01735",
    "img": "b023",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Anna Shimiz",
    "detail": "ž · 23 let · Würmer [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1832,
    "date": "12. 12. 1832",
    "book": "01735",
    "img": "b024",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Mathias Pesdirz",
    "detail": "m · 73 let · Wassersucht [~]; v viru »Mathias Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1832,
    "date": "15. 5. 1832",
    "book": "01735",
    "img": "b020",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Cath. Krishan",
    "detail": "ž · 61 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1832,
    "date": "17. 10. 1832",
    "book": "01735",
    "img": "b022",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Margareth Urih",
    "detail": "ž · 76 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1832,
    "date": "17. 9. 1832",
    "book": "01735",
    "img": "b022",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Anna Filak",
    "detail": "ž · 1½ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1832,
    "date": "2. 9. 1832",
    "book": "01735",
    "img": "b022",
    "house": "59",
    "hs": [
      "59"
    ],
    "title": "Georg Holzel",
    "detail": "m · 38 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1832,
    "date": "21. 11. 1832",
    "book": "01735",
    "img": "b023",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Cath. Filak",
    "detail": "ž · 6 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1832,
    "date": "23. 8. 1832",
    "book": "01735",
    "img": "b021",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Maria Shemiz",
    "detail": "ž · 2 let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1832,
    "date": "24. 2. 1832",
    "book": "01735",
    "img": "b019",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Nicol. Shimiz",
    "detail": "m · 28 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1832,
    "date": "25. 12. 1832",
    "book": "01735",
    "img": "b024",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Cath. Krishan",
    "detail": "ž · 57 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1832,
    "date": "26. 10. 1832",
    "book": "01735",
    "img": "b023",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Peter Shimoz",
    "detail": "m · 2 mes. let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1832,
    "date": "29. 2. 1832",
    "book": "01735",
    "img": "b019",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Margareth Krishan",
    "detail": "ž · 24 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1832,
    "date": "30. 10. 1832",
    "book": "01735",
    "img": "b023",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Mathias Dohlig",
    "detail": "m · 70 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1832,
    "date": "30. 10. 1832",
    "book": "01735",
    "img": "b023",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Mathias Dohlig",
    "detail": "m · 2 let · Würmer [~]; drugi vpis istega dne in hiše, brez sklepa",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1832,
    "date": "6. 1. 1832",
    "book": "01735",
    "img": "b018",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Georg Lopanz",
    "detail": "m · 78 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1832,
    "date": "6. 6. 1832",
    "book": "01735",
    "img": "b021",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Josepha Wältrich [~]",
    "detail": "ž · 46 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1832,
    "date": "7. 4. 1832",
    "book": "01735",
    "img": "b020",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Maria Klobushar",
    "detail": "ž · 56 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1832,
    "date": "9. 10. 1832",
    "book": "01735",
    "img": "b022",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Dorothea Strauss",
    "detail": "ž · 2 let · Würmer [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "m",
    "y": 1832,
    "date": "15. 2. 1832",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "22",
      "35"
    ],
    "title": "Johann Milčik (22, 18) — Anna Šimic (Griblje 35, 21) — znotraj Gribelj",
    "detail": "ženin h. 22 · nevesta h. 35",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1832,
    "date": "20. 6. 1832",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "56",
      "61"
    ],
    "title": "Peter Šimic (56, 36, vdovec) — Anna Filak (Griblje 61, 22) — znotraj Gribelj",
    "detail": "ženin h. 56 · nevesta h. 61",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "m",
    "y": 1832,
    "date": "29. 2. 1832",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "2",
      "42"
    ],
    "title": "Johann Klepec (2, 21) — Anna Pesdirz (Griblje 42, 17) — znotraj Gribelj",
    "detail": "ženin h. 2 · nevesta h. 42",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1832,
    "date": "29. 2. 1832",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "25",
      "36"
    ],
    "title": "Nicol Krišan (36, 20) — Catharina Filak (Griblje 25, 17) — znotraj Gribelj",
    "detail": "ženin h. 36 · nevesta h. 25",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1833,
    "date": "1. 6. 1833",
    "book": "01730",
    "img": "b026",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Anna",
    "detail": "oče: **Georg Pesdirz** · mati: Catharina Starošinič · botri: Marcus Strauss, Maria Krišan",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1833,
    "date": "10./11. 2. 1833",
    "book": "01730",
    "img": "b024",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Anna",
    "detail": "oče: **Mathias Pesdirz** · mati: Maria Filak · botri: Joseph Šelko, Anna Krišan",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1833,
    "date": "2. 11. 1833",
    "book": "01730",
    "img": "b027",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Georg",
    "detail": "oče: Peter Krišan · mati: Anna Ablašič · botri: Georg Šimic, Dorothea Šimic",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1833,
    "date": "20. 11. 1833",
    "book": "01730",
    "img": "b027",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Katarina",
    "detail": "oče: Johann Brinc · mati: Maria Strauss · botri: Nicolaus Krišan, Catharina Brinc",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1833,
    "date": "22. 5. 1833",
    "book": "01730",
    "img": "b026",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Strucelj · mati: Bara Petek · botri: **Maria Pidirz**, **Dorothea Pidirz**",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1833,
    "date": "24. 8. 1833",
    "book": "01730",
    "img": "b026",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Mathias",
    "detail": "oče: **Georg Pidirz** · mati: Anna Lopan · botri: Georg Johann Pedirz, **Maria Pidirz**",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1833,
    "date": "27. 7. 1833",
    "book": "01730",
    "img": "b026",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Michael",
    "detail": "oče: Mathe Brinc · mati: Maria Veselič · botri: Mathias Strucelj, **Anna Pidirz**",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1833,
    "date": "30. 11. 1833",
    "book": "01730",
    "img": "b028",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria",
    "detail": "oče: Peter Kišan [Krišan] · mati: Nona Deklič · botri: Mathias Munič, Catharina Filak",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1833,
    "date": "1. 3. 1833",
    "book": "01735",
    "img": "b026",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Barbara Lukinigh",
    "detail": "ž · 51 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1833,
    "date": "1. 9. 1833",
    "book": "01735",
    "img": "b027",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Mathias Pesdirz [~]",
    "detail": "m · 10 dni let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1833,
    "date": "11. 4. 1833",
    "book": "01735",
    "img": "b026",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Johann Dohlig",
    "detail": "m · 64 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1833,
    "date": "12. 1. 1833",
    "book": "01735",
    "img": "b024",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Nicolaus Vich",
    "detail": "m · 87 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1833,
    "date": "17. 1. 1833",
    "book": "01735",
    "img": "b025",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Maria Brinz",
    "detail": "ž · 20 let · vzrok (nem.) [~]; ime v viru popravljeno iz Nicolaus",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1833,
    "date": "19. 7. 1833",
    "book": "01735",
    "img": "b027",
    "house": "59",
    "hs": [
      "59"
    ],
    "title": "Dorothea Pebdirz",
    "detail": "ž · 62 let · Entkräftung [~]; v viru »Dorothea Pebdirz«",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1833,
    "date": "2. 12. 1833",
    "book": "01735",
    "img": "b028",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria Krishan",
    "detail": "ž · 59 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1833,
    "date": "20. 10. 1833",
    "book": "01735",
    "img": "b028",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Katarina Malezhizh [~]",
    "detail": "ž · 60 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1833,
    "date": "24. 1. 1833",
    "book": "01735",
    "img": "b025",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Catharina Lopanz",
    "detail": "ž · 72 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1833,
    "date": "28. 8. 1833",
    "book": "01735",
    "img": "b027",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Marcus Filak",
    "detail": "m · 21 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1833,
    "date": "30. 10. 1833",
    "book": "01735",
    "img": "b028",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Nicol. Shimiz",
    "detail": "m · 63 let · Entkräftung [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1833,
    "date": "30. 12. 1833",
    "book": "01735",
    "img": "b028",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Anna Pebdirz",
    "detail": "ž · 5 mes. let · Auszehrung [~]; v viru »Anna Pebdirz«",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1833,
    "date": "5. 2. 1833",
    "book": "01735",
    "img": "b025",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Barbara Burghard",
    "detail": "ž · 68 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1833,
    "date": "6. 12. 1833",
    "book": "01735",
    "img": "b028",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Georg Krishan",
    "detail": "m · 7 tednov [~] let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1833,
    "date": "6. 2. 1833",
    "book": "01735",
    "img": "b025",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Maria Lopanz",
    "detail": "ž · 41 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1833,
    "date": "7. 4. 1833",
    "book": "01735",
    "img": "b026",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Catharina Filak",
    "detail": "ž · 59 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "m",
    "y": 1833,
    "date": "12. 10. 1833",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "60"
    ],
    "title": "Georg Šimic (60, 59, vdovec) — Katarina Jurajščič (Krasinec 21, 58, vdova) — starostni par [prepis]",
    "detail": "ženin h. 60",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "m",
    "y": 1833,
    "date": "12. 2. 1833",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "10"
    ],
    "title": "Mathias Mravinc [~] (Otok 18, 20) — Catharina Kurre, roz. Pesdirz (Griblje 10, 31, vdova)",
    "detail": "nevesta h. 10",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1833,
    "date": "27. 11. 1833",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "28"
    ],
    "title": "Georg Brinc (28, 31, vdovec) — Anna Filak (Krasinec 22, 30)",
    "detail": "ženin h. 28",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1833,
    "date": "6. 2. 1833",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "24",
      "53"
    ],
    "title": "Joh. Pesdirz (53, 19) — Maria Brinc (Griblje 24, 19) — znotraj Gribelj",
    "detail": "ženin h. 53 · nevesta h. 24",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1833,
    "date": "6. 2. 1833",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "49",
      "50"
    ],
    "title": "Johann Pesdirz (50, 21) *(stolpec Griblje)* — Maria Šimic (Griblje 49, 25, vdova) — znotraj Gribelj",
    "detail": "ženin h. 50 · nevesta h. 49",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1834,
    "date": "1. 11. 1834",
    "book": "01730",
    "img": "b033",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Georg",
    "detail": "oče: **Mathias Pesdirz** · mati: Catharina Muc · botri: Mathias Strucelj, **Maria Pidirz**",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1834,
    "date": "1. 11. 1834",
    "book": "01730",
    "img": "b032",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Mathias",
    "detail": "oče: **Mathias Perdirz** [Pesdirz] · mati: Maria Filak · botri: Johann Klobučar, Dorothea Krišan",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1834,
    "date": "12. 10. 1834",
    "book": "01730",
    "img": "b032",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Pesdirz · mati: Maria Husič · botri: Georg Vuk, Bartolomej Strucelj",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1834,
    "date": "16./17. 2. 1834",
    "book": "01730",
    "img": "b028",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Mathias",
    "detail": "oče: Nicolaus Filak · mati: Catharina Milič · botri: Mario Krišan, Anna Brinc",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1834,
    "date": "19. 7. 1834",
    "book": "01730",
    "img": "b031",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Nicolaus",
    "detail": "oče: Mathias Mrasing · mati: **Catharina Pidirz** · botri: Johann Malešič, Dorothea Jakoščič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1834,
    "date": "19. 9. 1834",
    "book": "01730",
    "img": "b031",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Marcus",
    "detail": "oče: Georg Brinc · mati: Anna Filak · botri: Mathias Krišan, **Maria Pidirz**",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1834,
    "date": "22. 5. 1834",
    "book": "01730",
    "img": "b030",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Peter",
    "detail": "oče: Peter Šimic · mati: Maria Sterbenc · botri: **Mathias Pidirz** (boter), Barbara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1834,
    "date": "22./23. 10. 1834",
    "book": "01730",
    "img": "b032",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus Milič · mati: Margaretha Brdanič · botri: Nicolaus Pošek, **Anna Pesdirz**",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1834,
    "date": "24. 8. 1834",
    "book": "01730",
    "img": "b031",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Mathias",
    "detail": "oče: Johann Strucelj · mati: Anna Jakoščič · botri: Mathias Strucelj, Anna Klebec",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1834,
    "date": "26. 11. 1834",
    "book": "01730",
    "img": "b033",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Catharina",
    "detail": "oče: Mathias Klobučar · mati: Catharina Jakoščič · botri: **Peter Pedirz** (boter), Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1834,
    "date": "26. 4. 1834",
    "book": "01730",
    "img": "b029",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Georg",
    "detail": "oče: Nicolaus Krišan · mati: Catharina Filak · botri: Nicolaus Milič, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1834,
    "date": "28. 1. 1834",
    "book": "01730",
    "img": "b028",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Stubler · mati: Anna Malešič · botri: Peter Šimic, Dorothea Krišan",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1834,
    "date": "29. 10. 1834",
    "book": "01730",
    "img": "b032",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Catharina",
    "detail": "oče: Mathias Jakoščič · mati: Barbara Šimic · botri: Mathias Šimic, **Anna Pidirz**",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1834,
    "date": "30. 10. 1834",
    "book": "01730",
    "img": "b032",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Anna",
    "detail": "oče: **Johann Pesdirz** · mati: Maria Jakoščič · botri: **Mathias Pidirz**, Maria Filak",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1834,
    "date": "4. 5. 1834",
    "book": "01730",
    "img": "b030",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Peter",
    "detail": "oče: Mathias Brinc · mati: Maria Deklič · botri: Georg Krišan, Catharina Munič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1834,
    "date": "4. 6. 1834",
    "book": "01730",
    "img": "b030",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Maria",
    "detail": "oče: **Johann Pesdirz** · mati: Maria Brinc · botri: **Mathias Pidirz**, Catharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1834,
    "date": "7. 12. 1834",
    "book": "01730",
    "img": "b033",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Peter",
    "detail": "oče: Mathias Šunič · mati: Catharina Jakoščič · botri: **Mathias Pedirz** (boter), Catharina Dragoš",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1834,
    "date": "7. 3. 1834",
    "book": "01730",
    "img": "b029",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Mathias",
    "detail": "oče: Georg Strauss · mati: Anna Dragoš · botri: Peter Vuk, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1834,
    "date": "7. 6. 1834",
    "book": "01730",
    "img": "b030",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Anna",
    "detail": "oče: Michael Deklič · mati: Maria Malešič · botri: Michael Husič, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1834,
    "date": "7. 9. 1834",
    "book": "01730",
    "img": "b031",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Johann",
    "detail": "oče: Johann Milič · mati: Anna Šimic · botri: Michael Husič, Maria Pošek",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1834,
    "date": "9. 3. 1834",
    "book": "01730",
    "img": "b029",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Maria",
    "detail": "oče: — · mati: Hellena [~] · botri: Mathias Kohan, Anna Kral",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1834,
    "date": "9. 3. 1834",
    "book": "01730",
    "img": "b029",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Peter",
    "detail": "oče: Georg Pošek · mati: Dorothea Brinc · botri: Mathias Pidirz, Anna Malešič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1834,
    "date": "9./10. 12. 1834",
    "book": "01730",
    "img": "b033",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Maria",
    "detail": "oče: Johann Krišan · mati: Anna Krišan · botri: **Johann Pedirz** (boter), Dorothea Klobučar",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1834,
    "date": "12. 3. 1834",
    "book": "01735",
    "img": "b029",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Maria Milik",
    "detail": "ž · 15 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1834,
    "date": "19. 6. 1834",
    "book": "01735",
    "img": "b031",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Peter Poshek",
    "detail": "m · 2 mes. let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1834,
    "date": "19. 7. 1834",
    "book": "01735",
    "img": "b031",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Peter Strauss",
    "detail": "m · 12 let · Scharlachfieber [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1834,
    "date": "2. 8. 1834",
    "book": "01735",
    "img": "b031",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Anna Augel [~]",
    "detail": "ž · 11 dni let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1834,
    "date": "20. 6. 1834",
    "book": "01735",
    "img": "b031",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Anna Dohligt",
    "detail": "ž · 20 [~] let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1834,
    "date": "20. 8. 1834",
    "book": "01735",
    "img": "b031",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Marius Pesdirz",
    "detail": "m · 3 let · Bräune [~]; v viru »Marius Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1834,
    "date": "24. 1. 1834",
    "book": "01735",
    "img": "b029",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Anna Filak",
    "detail": "ž · 60 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1834,
    "date": "25. 3. 1834",
    "book": "01735",
    "img": "b029",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Catharina Novak",
    "detail": "ž · 62 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1834,
    "date": "25. 5. 1834",
    "book": "01735",
    "img": "b030",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Maria Popizh",
    "detail": "ž · 18 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1834,
    "date": "27. 9. 1834",
    "book": "01735",
    "img": "b032",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Nicol. Krishan",
    "detail": "m · 60 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1834,
    "date": "28. 10. 1834",
    "book": "01735",
    "img": "b032",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Mathias Shunzhizh [~]",
    "detail": "m · 70 let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1834,
    "date": "29. 4. 1834",
    "book": "01735",
    "img": "b030",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Georg Krishan",
    "detail": "m · [~] let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1834,
    "date": "3. 1. 1834",
    "book": "01735",
    "img": "b028",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Nicolaus Kambizh",
    "detail": "m · 52 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1834,
    "date": "30. 5. 1834",
    "book": "01735",
    "img": "b030",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Peter Shimiz",
    "detail": "m · 8 dni let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1834,
    "date": "30. 7. 1834",
    "book": "01735",
    "img": "b031",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Nicolaus Mraoving [~]",
    "detail": "m · 1 let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1834,
    "date": "30. 8. 1834",
    "book": "01735",
    "img": "b032",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Dorothea Peddirz",
    "detail": "ž · 64 let · Ruhr [~]; v viru »Dorothea Peddirz«",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1834,
    "date": "30. 9. 1834",
    "book": "01735",
    "img": "b032",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Nicol. Maleshizh",
    "detail": "m · 40 let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1834,
    "date": "4. 10. 1834",
    "book": "01735",
    "img": "b032",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Anna Shimiz",
    "detail": "ž · 73 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1834,
    "date": "7. 12. 1834",
    "book": "01735",
    "img": "b033",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Ursula Koll",
    "detail": "ž · 49 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1834,
    "date": "9. 6. 1834",
    "book": "01735",
    "img": "b030",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Maria Pesdirz",
    "detail": "ž · 5 dni let · Schwäche [~]; v viru »Maria Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "m",
    "y": 1834,
    "date": "5. 2. 1834",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "51",
      "68"
    ],
    "title": "Marcus Vork [~] (68, 19) — Maria Starašinič (Griblje 51, 19) — znotraj Gribelj",
    "detail": "ženin h. 68 · nevesta h. 51",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1835,
    "date": "1. 2. 1835",
    "book": "01730",
    "img": "b035",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Mathias",
    "detail": "oče: Johann Klobučar · mati: Anna Klebec · botri: Mathias Strucelj, **Catharina Pedirz**",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1835,
    "date": "14./15. 10. 1835",
    "book": "01730",
    "img": "b039",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Maria",
    "detail": "oče: **Marcus Pesdirz** · mati: Anna Malešič · botri: Mathias Klobučar, Margaretha Filak",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1835,
    "date": "16. 1. 1835",
    "book": "01730",
    "img": "b034",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Verbičar · mati: Anna Hofmann · botri: Joseph Kelko, Barbara Krišan",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1835,
    "date": "16. 3. 1835",
    "book": "01730",
    "img": "b035",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Johann",
    "detail": "oče: Peter Krišan · mati: Anna Ablašič · botri: Peter Filak, Dorothea Šimic",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1835,
    "date": "16. 7. 1835",
    "book": "01730",
    "img": "b038",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Maria",
    "detail": "oče: Michael Deklič · mati: Maria Malešič · botri: Michael Husič, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1835,
    "date": "17. 6. 1835",
    "book": "01730",
    "img": "b037",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Anna",
    "detail": "oče: Johann Pedirz · mati: Maria Brinc · botri: **Mathias Pedirz**, Catharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1835,
    "date": "17. 6. 1835",
    "book": "01730",
    "img": "b037",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Peter",
    "detail": "oče: Mathias Mrasing · mati: **Katharina Pesdirz** · botri: Johann Malešič, Dorothea Jakoščič",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1835,
    "date": "18. 3. 1835",
    "book": "01730",
    "img": "b035",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Marcus",
    "detail": "oče: Marcus Strauss · mati: Maria Malešič · botri: Peter Vuk, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1835,
    "date": "19. 10. 1835",
    "book": "01730",
    "img": "b039",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Barbara",
    "detail": "oče: Mathias Filak · mati: **Katharina Pesdirz** · botri: Peter Vuk, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1835,
    "date": "2. 4. 1835",
    "book": "01730",
    "img": "b035",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Georg",
    "detail": "oče: Georg Vuk · mati: Anna Jakoščič · botri: Mathias Šimic, Maria Pedirz",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1835,
    "date": "20. 12. 1835",
    "book": "01730",
    "img": "b040",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Brinc · mati: Maria Deklič · botri: Georg Munič, Dorothea Krišan",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1835,
    "date": "21. 12. 1835",
    "book": "01730",
    "img": "b040",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Maria",
    "detail": "oče: **Georg Pesdirz** · mati: Katharina Starošinič · botri: Mathias Straz, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1835,
    "date": "23. 9. 1835",
    "book": "01730",
    "img": "b039",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Johann",
    "detail": "oče: Joseph Kelko · mati: Maria Jurajevčič · botri: **Johann Pedirz**, **Catharina Pedirz**",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1835,
    "date": "24. 6. 1835",
    "book": "01730",
    "img": "b037",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Maria",
    "detail": "oče: Peter Šimic · mati: Maria Sterbenc · botri: **Peter Pidirz**, Barbara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1835,
    "date": "26. 7. 1835",
    "book": "01730",
    "img": "b038",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Georg",
    "detail": "oče: Nicolaus Strauss · mati: Anna Princ [Brinc] · botri: Peter Vuk, Maria Russ",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1835,
    "date": "27. 1. 1835",
    "book": "01730",
    "img": "b034",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Šimic · mati: Anna Jaklevič · botri: Mathias Jakoščič, Maria Millek",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1835,
    "date": "28. 9. 1835",
    "book": "01730",
    "img": "b039",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Michael",
    "detail": "oče: Michael Husič · mati: Katharina Krišan · botri: **Marcus Pedirz**, Maria Deklič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1835,
    "date": "3. 7. 1835",
    "book": "01730",
    "img": "b037",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Anna",
    "detail": "oče: Peter Vrik · mati: **Dorothea Pesdirz** · botri: Mathias Filak, Maria Krišan",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1835,
    "date": "6. 1. 1835",
    "book": "01730",
    "img": "b034",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Catharina",
    "detail": "oče: Johann Jakoščič · mati: Catharina Šinic · botri: Marcus Dragoš, Dorothea Jakoščič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1835,
    "date": "11. 10. 1835",
    "book": "01735",
    "img": "b038",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Nicolaus Poshek",
    "detail": "m · 56 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1835,
    "date": "14. 6. 1835",
    "book": "01735",
    "img": "b035",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Karl Janeshizh [~]",
    "detail": "m · 50 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1835,
    "date": "15. 2. 1835",
    "book": "01735",
    "img": "b034",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Katharina Strauss",
    "detail": "ž · 61 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1835,
    "date": "18. 11. 1835",
    "book": "01735",
    "img": "b038",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Kath. Jakofzhizh",
    "detail": "ž · 17 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1835,
    "date": "23. 1. 1835",
    "book": "01735",
    "img": "b034",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Mathias Kadishar [~]",
    "detail": "m · 7 dni let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1835,
    "date": "24. 8. 1835",
    "book": "01735",
    "img": "b038",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Matthias Peddirz",
    "detail": "m · 1½ let · Ruhr [~]; v viru »Matthias Peddirz«",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1835,
    "date": "25. 7. 1835",
    "book": "01735",
    "img": "b037",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Georg Urih",
    "detail": "m · [~] mes. let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1835,
    "date": "28. 1. 1835",
    "book": "01735",
    "img": "b034",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Johann Klobushar",
    "detail": "m · 26 [~] let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1835,
    "date": "28. 10. 1835",
    "book": "01735",
    "img": "b038",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Katharina Shimiz",
    "detail": "ž · 60 let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1835,
    "date": "31. 7. 1835",
    "book": "01735",
    "img": "b037",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Kath. Jakofzhizh",
    "detail": "ž · 2½ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1835,
    "date": "8. 4. 1835",
    "book": "01735",
    "img": "b035",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Michael Brinz",
    "detail": "m · 1½ let · Bräune [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1835,
    "date": "9. 6. 1835",
    "book": "01735",
    "img": "b035",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Michael Shimiz",
    "detail": "m · 20 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1836,
    "date": "1. 8. 1836",
    "book": "01730",
    "img": "b044",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Margareth",
    "detail": "oče: Johann Brinc · mati: Maria Franz · botri: Mathias Brinc, Maria Milch",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1836,
    "date": "11. 6. 1836",
    "book": "01730",
    "img": "b043",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Krišan · mati: Maria Milich · botri: Johann Brinc, Dorothea Vuk",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1836,
    "date": "13. 8. 1836",
    "book": "01730",
    "img": "b044",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Bartholomaeus",
    "detail": "oče: Georg Brinc · mati: Anna Filak · botri: Nicolaus Filak, **Maria Pedirz**",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1836,
    "date": "14. 1. 1836",
    "book": "01730",
    "img": "b040",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Brinc · mati: Maria Veselič · botri: Nicolaus Lopan, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1836,
    "date": "14. 11. 1836",
    "book": "01730",
    "img": "b046",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Nicolaus in Bartholoma (dvojčka)",
    "detail": "oče: Nicolaus Filak · mati: Catharina Milch · botri: Marcus Krišan, Anna Šimic",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1836,
    "date": "15. 3. 1836",
    "book": "01730",
    "img": "b042",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Margaretha",
    "detail": "oče: Mathias Stubler · mati: Anna Malešič · botri: Mathias Krišan, Anna Šimic",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1836,
    "date": "23. 1. 1836",
    "book": "01730",
    "img": "b041",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Anna",
    "detail": "oče: **Georg Pedirz** · mati: Anna Loparz · botri: **Mathias Pedirz**, Dorothea Vuk",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1836,
    "date": "26. 9. 1836",
    "book": "01730",
    "img": "b045",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Michael",
    "detail": "oče: Johann Jakoščič · mati: Catharina Šimic · botri: Marcus Dragoš, Dorothea Jakoščič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1836,
    "date": "26. 9. 1836",
    "book": "01730",
    "img": "b045",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Theresia",
    "detail": "oče: Georg Pošek · mati: Dorothea Brinc · botri: Johann Staudacher, **Catharina Pedirz**",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1836,
    "date": "29. 5. 1836",
    "book": "01730",
    "img": "b043",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Margaretha",
    "detail": "oče: Mathias Verbičar · mati: Anna Rožman · botri: Mathias Strucelj, Maria Šelko",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1836,
    "date": "4. 8. 1836",
    "book": "01730",
    "img": "b044",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Clara",
    "detail": "oče: **Mathias Pedirz** · mati: Maria Filak · botri: Johann Klobučar, Anna Krišan",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1836,
    "date": "5. 1. 1836",
    "book": "01730",
    "img": "b040",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Mathias",
    "detail": "oče: Peter Krišan · mati: Anna Deklič · botri: Miko Krišan, **Catharina Pedirz**",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1836,
    "date": "5. 7. 1836",
    "book": "01730",
    "img": "b044",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Anna",
    "detail": "oče: (oče ni vpisan) · mati: Anna Šimič · botri: Johann Malešič, Anna Milch",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1836,
    "date": "6. 12. 1836",
    "book": "01730",
    "img": "b046",
    "house": "73",
    "hs": [
      "73"
    ],
    "title": "Maria",
    "detail": "oče: Hijeronimus von Thianich · mati: Anna Strauss · botri: Georg Gerdešič, Maria von Thianich",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1836,
    "date": "6. 5. 1836",
    "book": "01730",
    "img": "b043",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Katharina",
    "detail": "oče: Nicolaus Krišan · mati: Katharina Filak · botri: Mathias Strucelj, Anna Milich",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1836,
    "date": "11. 8. 1836",
    "book": "01735",
    "img": "b042",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Cath. Pesdirz",
    "detail": "ž · 24 let · vzrok (nem.) [~]; v viru »Cath. Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1836,
    "date": "13. 8. 1836",
    "book": "01735",
    "img": "b043",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Maria Brinz",
    "detail": "ž · ½ let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1836,
    "date": "14. 10. 1836",
    "book": "01735",
    "img": "b045",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Mathias Shimiz",
    "detail": "m · 1½ let · Würmer [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1836,
    "date": "14. 8. 1836",
    "book": "01735",
    "img": "b043",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Anna Pesdirz",
    "detail": "ž · 2 let · vzrok (nem.) [~]; v viru »Anna Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1836,
    "date": "15. 8. 1836",
    "book": "01735",
    "img": "b043",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Anna Milek",
    "detail": "ž · 20 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1836,
    "date": "16. 1. 1836",
    "book": "01735",
    "img": "b039",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Maria Brinz",
    "detail": "ž · 26 let · Kindbettfieber [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1836,
    "date": "16. 3. 1836",
    "book": "01735",
    "img": "b040",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Margareth Stukler [~]",
    "detail": "ž · 1 dan let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1836,
    "date": "16. 8. 1836",
    "book": "01735",
    "img": "b043",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Maria Stukler",
    "detail": "ž · 26 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1836,
    "date": "18. 2. 1836",
    "book": "01735",
    "img": "b040",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Nicolaus Brinz",
    "detail": "m · 74 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1836,
    "date": "19. 8. 1836",
    "book": "01735",
    "img": "b043",
    "house": "7 [~]",
    "hs": [],
    "title": "Cath. Strauss",
    "detail": "ž · 48 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1836,
    "date": "20. 8. 1836",
    "book": "01735",
    "img": "b044",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Mathias Filak",
    "detail": "m · 71 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1836,
    "date": "23. 7. 1836",
    "book": "01735",
    "img": "b041",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Mathias Krishan",
    "detail": "m · 35 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1836,
    "date": "28. 7. 1836",
    "book": "01735",
    "img": "b041",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Georg Shimiz",
    "detail": "m · 65 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1836,
    "date": "31. 7. 1836",
    "book": "01735",
    "img": "b041",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Anna Pesdirz",
    "detail": "ž · 32 let · vzrok (nem.) [~]; v viru »Anna Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1836,
    "date": "31. 7. 1836",
    "book": "01735",
    "img": "b041",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Mathias Krishan",
    "detail": "m · 29 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1836,
    "date": "31. 8. 1836",
    "book": "01735",
    "img": "b044",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Maria Perdirz",
    "detail": "ž · 7 let · vzrok (nem.) [~]; v viru »Maria Perdirz«",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1836,
    "date": "5. 12. 1836",
    "book": "01735",
    "img": "b046",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Joseph Stukler",
    "detail": "m · ½ ure let · »Frühzeitige Geburt« [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1836,
    "date": "5. 12. 1836",
    "book": "01735",
    "img": "b046",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Maria Stukler",
    "detail": "ž · ½ ure let · »Frühzeitige Geburt« [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1836,
    "date": "5. 12. 1836",
    "book": "01735",
    "img": "b046",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Nicolaus Stukler",
    "detail": "m · ½ ure let · »Frühzeitige Geburt« [~]; v viru v enem zapisu tri imena (Nicolaus, Joseph, Maria) Stukler, šteto kot trije vpisi",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1836,
    "date": "5. 8. 1836",
    "book": "01735",
    "img": "b042",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Anna Pesdirz",
    "detail": "ž · 21 let · vzrok (nem.) [~]; v viru »Anna Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1836,
    "date": "6. 8. 1836",
    "book": "01735",
    "img": "b042",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Stanislaus Milek",
    "detail": "m · 39 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1836,
    "date": "7. 8. 1836",
    "book": "01735",
    "img": "b042",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Maria Poshek",
    "detail": "ž · 57 let · vzrok (nem.) [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "m",
    "y": 1836,
    "date": "10. 2. 1836",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "63",
      "9"
    ],
    "title": "Mathias Krišan (63, 28) — Anna Jakoščič (Griblje 9, 23) — vzajemno hiši 9 × 63, isti dan",
    "detail": "ženin h. 63 · nevesta h. 9",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1836,
    "date": "10. 2. 1836",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "25"
    ],
    "title": "Peter Brinc (25, 29) — Maria Jaklevič (Priložje 31, 22) — Griblje × Priložje",
    "detail": "ženin h. 25",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1836,
    "date": "10. 2. 1836",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "63",
      "9"
    ],
    "title": "Peter Jakoščič (9, 19) — Maria Krišan (Griblje 63, 19) — znotraj Gribelj",
    "detail": "ženin h. 9 · nevesta h. 63",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1836,
    "date": "12. 4. 1836",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "29",
      "39"
    ],
    "title": "Mathias Brinc (29, 36, vdovec) — Anna Šimic (Griblje 39, 27) — znotraj Gribelj",
    "detail": "ženin h. 29 · nevesta h. 39",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "m",
    "y": 1836,
    "date": "16. 5. 1836",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "67",
      "7"
    ],
    "title": "Hyeronimus von Trianich [~] (67, 25) — plemiški/podčastniški zapis [~] — Anna Stravs [~] (Griblje 7, 20)",
    "detail": "ženin h. 67 · nevesta h. 7",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "m",
    "y": 1836,
    "date": "23. 11. 1836",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "20",
      "63"
    ],
    "title": "Marcus Devig [~] (20, 22) — Anna Krišan, roz. Jakoščič (Griblje 63, 24, vdova)",
    "detail": "ženin h. 20 · nevesta h. 63",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1836,
    "date": "3. 11. 1836",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "26",
      "41"
    ],
    "title": "Georg Peddirz (41, 38, vdovec) — Anna Brinc (Griblje 26, 20) — znotraj Gribelj",
    "detail": "ženin h. 41 · nevesta h. 26",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1837,
    "date": "11. 11. 1837",
    "book": "01730",
    "img": "b054",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Martin",
    "detail": "oče: Mathias Brinc · mati: Maria Deklič · botri: Mathias Šunič, Anna Krischan",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1837,
    "date": "14. 7. 1837",
    "book": "01730",
    "img": "b051",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Anna",
    "detail": "oče: Johann Krischan · mati: Anna Krischan · botri: Mathias Klobučar, **Maria Pedirz**",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1837,
    "date": "15. 4. 1837",
    "book": "01730",
    "img": "b049",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Johann",
    "detail": "oče: Johann Strucelj · mati: Katharina Agnič · botri: Mathias Filak, Maria Klebec",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1837,
    "date": "18. 9. 1837",
    "book": "01730",
    "img": "b052",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Matthaeus",
    "detail": "oče: Peter Krischan · mati: Anna Deklič · botri: Mathias Filak, Maria Filak",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1837,
    "date": "19. 10. 1837",
    "book": "01730",
    "img": "b053",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Martin",
    "detail": "oče: Mathias Mrasing · mati: **Catharina Pedirz** · botri: Johann Malešič, Dorothea Jakoščič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1837,
    "date": "19. 4. 1837",
    "book": "01730",
    "img": "b049",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Johann",
    "detail": "oče: Johann Tošer · mati: Hellena Strauss · botri: [~], [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1837,
    "date": "24. 9. 1837",
    "book": "01730",
    "img": "b052",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Michael",
    "detail": "oče: **Mathias Pesdirz** · mati: Katharina Muz · botri: Mathias Strucelj, **Maria Pedirz**",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1837,
    "date": "25. 10. 1837",
    "book": "01730",
    "img": "b053",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Catharina",
    "detail": "oče: Mathias Jakoščič · mati: Barbara Šimic · botri: **Peter Pedirz**, Anna Šimic",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1837,
    "date": "28. 9. 1837",
    "book": "01730",
    "img": "b052",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Michael",
    "detail": "oče: Nicolaus Milch · mati: Margaretha Prodarič · botri: Johann Malešič, **Anna Pesdirz**",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1837,
    "date": "28. 9. 1837",
    "book": "01730",
    "img": "b052",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Michael",
    "detail": "oče: **Mathias Pedirz** · mati: Maria Husič · botri: Georg Vuk, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1837,
    "date": "4. 3. 1837",
    "book": "01730",
    "img": "b048",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Joseph",
    "detail": "oče: Mathias Krišan · mati: Anna Jakoščič · botri: Nicolaus Milch, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1837,
    "date": "7. 1. 1837",
    "book": "01730",
    "img": "b047",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Agnes",
    "detail": "oče: Mathias Klobučar · mati: Katharina Jakoščič · botri: **Mathias Pedirz**, Barbara Kruzel",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1837,
    "date": "8. 10. 1837",
    "book": "01730",
    "img": "b053",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Nicolaus",
    "detail": "oče: **Georg Pedirz** · mati: Anna Brinc · botri: Mathias Strucelj, Maria Strauss",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1837,
    "date": "8. 4. 1837",
    "book": "01730",
    "img": "b049",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Anna",
    "detail": "oče: Johann Milch · mati: Anna Šimic · botri: Michael Pošek, Katharina Husič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1837,
    "date": "9. 2. 1837",
    "book": "01730",
    "img": "b048",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Mathias",
    "detail": "oče: **Johann Peddirz** · mati: Maria Jakoščič · botri: Joseph Kelko, Katharina Filak",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1837,
    "date": "10. 7. 1837",
    "book": "01735",
    "img": "b048",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Joseph Krishan",
    "detail": "m · 16 let · Keuchhusten [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1837,
    "date": "12. 8. 1837",
    "book": "01735",
    "img": "b048",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Maria Pesdirz",
    "detail": "ž · 16 let · Abzehrung [~]; v viru »Maria Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1837,
    "date": "13. 12. 1837",
    "book": "01735",
    "img": "b050",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Dorothea Shimiz",
    "detail": "ž · 56 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1837,
    "date": "14. 2. 1837",
    "book": "01735",
    "img": "b046",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Maria Shimiz",
    "detail": "ž · 68 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1837,
    "date": "15. 9. 1837",
    "book": "01735",
    "img": "b049",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Margareth Brinz",
    "detail": "ž · 1 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1837,
    "date": "17. 3. 1837",
    "book": "01735",
    "img": "b047",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Mathias Pesdirz",
    "detail": "m · 1 mes. let · Schwäche [~]; v viru »Mathias Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1837,
    "date": "20. 12. 1837",
    "book": "01735",
    "img": "b050",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Jana Matuziz [~]",
    "detail": "ž · 32 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1837,
    "date": "24. 9. 1837",
    "book": "01735",
    "img": "b049",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Michael Pesdirz",
    "detail": "m · 4 ure let · Schwäche [~]; v viru »Michael Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1837,
    "date": "3. 4. 1837",
    "book": "01735",
    "img": "b047",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Barbara Pesdirz",
    "detail": "ž · 70 let · Abzehrung [~]; v viru »Barbara Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1837,
    "date": "8. 7. 1837",
    "book": "01735",
    "img": "b048",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Dorothea Brinz",
    "detail": "ž · 54 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "m",
    "y": 1837,
    "date": "1. 2. 1837",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "36"
    ],
    "title": "Georg Krišan (Krasinec 25, 35, vdovec) — Anna Krišan (Griblje 36, 27)",
    "detail": "nevesta h. 36",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1837,
    "date": "1. 2. 1837",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "34",
      "63"
    ],
    "title": "Johann Krišan (63, 20) — Anna Filak (Griblje 34, 18) — znotraj Gribelj",
    "detail": "ženin h. 63 · nevesta h. 34",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1837,
    "date": "11. 9. 1837",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "11"
    ],
    "title": "Georg Perdoščič [~] (11, 30) — Maria Kaas [~] (Griblje 11, 25; opomba o Möttlingu št. 132)",
    "detail": "ženin h. 11 · nevesta h. 11",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "m",
    "y": 1837,
    "date": "6. 2. 1837",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "17"
    ],
    "title": "Martin Papič (Cerkovice 33, 33, vdovec) — Maria Kralj (Griblje 17, 24)",
    "detail": "nevesta h. 17",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1837,
    "date": "8. 5. 1837",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "29",
      "60"
    ],
    "title": "Georg Šimic (60, 62, vdovec) — Anna Milič, roz. Brodarič [~] (Griblje 29, 45, vdova) — znotraj Gribelj",
    "detail": "ženin h. 60 · nevesta h. 29",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1838,
    "date": "1. 12. 1838",
    "book": "01730",
    "img": "b061",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Margareth",
    "detail": "oče: Johann Brinc · mati: Maria Strauss · botri: Mathias Krischan, Maria Brinc",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1838,
    "date": "12. 12. 1838",
    "book": "01730",
    "img": "b061",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Georg",
    "detail": "oče: Mathias Kubleš · mati: Anna Malešič · botri: Peter Šimic, Dorothea Krischan",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1838,
    "date": "12./13. 4. 1838",
    "book": "01730",
    "img": "b057",
    "house": "73",
    "hs": [
      "73"
    ],
    "title": "Hyeronimus",
    "detail": "oče: Hyeronimus von Thianich · mati: Anna Strauss · botri: [~] (organist), [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1838,
    "date": "14. 2. 1838",
    "book": "01730",
    "img": "b056",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Mathias",
    "detail": "oče: Peter Brinc · mati: Maria Jaklevič · botri: **Marcus Pedirz**, Maria Milch",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1838,
    "date": "15. 12. 1838",
    "book": "01730",
    "img": "b061",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Maria",
    "detail": "oče: Marcus Strauss · mati: Maria Malešič · botri: Mathias Strucelj, Dorothea Vuk",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1838,
    "date": "19. 1. 1838",
    "book": "01730",
    "img": "b055",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Johann",
    "detail": "oče: **Johann Peddirz** · mati: Maria Brinc · botri: **Mathias Pedirz**, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1838,
    "date": "19. 12. 1838",
    "book": "01730",
    "img": "b061",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Maria",
    "detail": "oče: Georg Brinc · mati: Anna Filak · botri: Nicolaus Filak, **Maria Pedirz**",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1838,
    "date": "20. 1. 1838",
    "book": "01730",
    "img": "b056",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Mathias",
    "detail": "oče: Michael Deklič · mati: Maria Malešič · botri: Mathias Strucelj, Katharina Husič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1838,
    "date": "21. 1. 1838",
    "book": "01730",
    "img": "b056",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Brinc · mati: Anna Šimic · botri: Mathias Strucelj, **Anna Pedirz**",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1838,
    "date": "21./22. 3. 1838",
    "book": "01730",
    "img": "b057",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Georg",
    "detail": "oče: Johann Klobučar · mati: Anna Klebec · botri: Mathias Strucelj, **Katharina Pedirz**",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1838,
    "date": "22. 1. 1838",
    "book": "01730",
    "img": "b056",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Maria",
    "detail": "oče: Marcus Vuk · mati: Maria Starošinič · botri: **Marcus Pedirz**, Anna Pošek",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1838,
    "date": "22. 3. 1838",
    "book": "01730",
    "img": "b057",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Anna",
    "detail": "oče: Joseph Kelko · mati: Maria Jurajščič · botri: **Johann Pedirz**, Katharina Pedirz",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1838,
    "date": "24. 11. 1838",
    "book": "01730",
    "img": "b060",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Nicolaus",
    "detail": "oče: Marcus Brinc · mati: Dorothea Šimic · botri: Michael Pošek, Maria Pošek",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1838,
    "date": "24. 2. 1838",
    "book": "01730",
    "img": "b057",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Strucelj · mati: Barbara Peteh · botri: Peter Vuk, **Katharina Pedirz**",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1838,
    "date": "3. 10. 1838",
    "book": "01730",
    "img": "b060",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Michael",
    "detail": "oče: Mathias Šimic · mati: Anna Jakoščič · botri: Mathias Jakoščič, Maria Milch",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1838,
    "date": "30. 6. 1838",
    "book": "01730",
    "img": "b058",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Peter",
    "detail": "oče: **Marcus Pedirz** · mati: Anna Jakoščič · botri: Nicolaus Milch, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1838,
    "date": "31. 10. 1838",
    "book": "01730",
    "img": "b060",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Catharina",
    "detail": "oče: Mathias Filak · mati: **Catharina Pedirz** · botri: Peter Vuk, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1838,
    "date": "31. 10. 1838",
    "book": "01730",
    "img": "b060",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Nicolaus",
    "detail": "oče: Mathias Munič · mati: Catharina Jakoščič · botri: **Peter Pedirz**, Catharina Dragoš",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1838,
    "date": "6./7. 3. 1838",
    "book": "01730",
    "img": "b057",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Dorothea",
    "detail": "oče: **Johann Pedirz** · mati: Maria Jakoščič · botri: Joseph Kelko, Katharina Filak",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1838,
    "date": "9. 9. 1838",
    "book": "01730",
    "img": "b059",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Catharina",
    "detail": "oče: Michael Husič · mati: Catharina Krischan · botri: **Marcus Pedirz**, Maria Deklič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1838,
    "date": "1. 5. 1838",
    "book": "01735",
    "img": "b051",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Katharina Shimiz",
    "detail": "ž · 64 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1838,
    "date": "16. 9. 1838",
    "book": "01735",
    "img": "b053",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Margarett Verbizha [~]",
    "detail": "ž · 24 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1838,
    "date": "2. 6. 1838",
    "book": "01735",
    "img": "b051",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Johann Stenzel [~]",
    "detail": "m · 1 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1838,
    "date": "20. 9. 1838",
    "book": "01735",
    "img": "b053",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Nicolaus Filak",
    "detail": "m · 1½ let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1838,
    "date": "25. 12. 1838",
    "book": "01735",
    "img": "b053",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "sin Johanna Stotveya [~] (brez imena)",
    "detail": "m · — let · Rothgelauft [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1838,
    "date": "25. 3. 1838",
    "book": "01735",
    "img": "b051",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Anna Milek",
    "detail": "ž · 57 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1838,
    "date": "26. 1. 1838",
    "book": "01735",
    "img": "b050",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Anna Shimiz",
    "detail": "ž · 16 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1838,
    "date": "26. 10. 1838",
    "book": "01735",
    "img": "b053",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Catharina Hrassizh [~]",
    "detail": "ž · 6 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1838,
    "date": "28. 11. 1838",
    "book": "01735",
    "img": "b053",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Nicolaus Mavrovigh [~]",
    "detail": "m · 59 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1838,
    "date": "6. 6. 1838",
    "book": "01735",
    "img": "b052",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "sin Petra Krishana (brez imena)",
    "detail": "m · — let · v viru »Sohn des Peter Krishan«, todtgeboren",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1838,
    "date": "7. 4. 1838",
    "book": "01735",
    "img": "b051",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Nicolaus Filak",
    "detail": "m · 70 let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1838,
    "date": "9. 7. 1838",
    "book": "01735",
    "img": "b052",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Johann Jakofzhizh",
    "detail": "m · 54 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "m",
    "y": 1838,
    "date": "14. 2. 1838",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "64",
      "67"
    ],
    "title": "Marius Brinc (67, 30, vdovec) — Dorothea Šimic (Griblje 64, 35, vdova) — znotraj Gribelj",
    "detail": "ženin h. 67 · nevesta h. 64",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1838,
    "date": "21. 11. 1838",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "24"
    ],
    "title": "Marcus Brinc (24, 27) — Dorothea Bukovc (Cerkovice 4, 25)",
    "detail": "ženin h. 24",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1839,
    "date": "12. 2. 1839",
    "book": "01730",
    "img": "b062",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Katharina",
    "detail": "oče: Peter Šimic · mati: Maria Sterbenc · botri: **Mathias Pedirz**, Barbara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1839,
    "date": "13. 9. 1839",
    "book": "01730",
    "img": "b067",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Michael",
    "detail": "oče: Mathias Brinc · mati: Maria Deklič · botri: Mathias Munic, Anna Krischan",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1839,
    "date": "14. 9. 1839",
    "book": "01730",
    "img": "b067",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Michael",
    "detail": "oče: Johann Krischan · mati: Anna Krischan · botri: **Johann Pedirz**, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1839,
    "date": "16. 4. 1839",
    "book": "01730",
    "img": "b063",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Margareth",
    "detail": "oče: Johann Strucelj · mati: Katharina Agnič · botri: Mathias Filak, Anna Klebec",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1839,
    "date": "17. 11. 1839",
    "book": "01730",
    "img": "b069",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Nicolaus",
    "detail": "oče: Peter Vuk · mati: **Dorothea Pedirz** · botri: Mathias Strucelj, Katharina Filak",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1839,
    "date": "17. 4. 1839",
    "book": "01730",
    "img": "b063",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Strauss · mati: Anna Brinc · botri: Marcus Strucelj, Dorothea Vuk",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1839,
    "date": "19. 10. 1839",
    "book": "01730",
    "img": "b068",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Nicolaus",
    "detail": "oče: Nicolaus Milch · mati: Margaretha Brodarec · botri: **Marcus Pedirz**, Catharina Malešič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1839,
    "date": "20. 4. 1839",
    "book": "01730",
    "img": "b064",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Anna",
    "detail": "oče: Marcus Brinc · mati: Dorothea Bukovz · botri: Georg Munič, **Anna Pedirz**",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1839,
    "date": "21. 1. 1839",
    "book": "01730",
    "img": "b062",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Marcus",
    "detail": "oče: Mathias Klobučar · mati: Katharina Jakoščič · botri: **Peter Pedirz**, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1839,
    "date": "21. 1. 1839",
    "book": "01730",
    "img": "b062",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Mathias",
    "detail": "oče: Peter Jakoščič · mati: Maria Krischan · botri: Mathias Šunič, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1839,
    "date": "22. 12. 1839",
    "book": "01730",
    "img": "b069",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Johann",
    "detail": "oče: Peter Šimic · mati: Anna Jakoščič · botri: Marcus Strauss, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1839,
    "date": "26. 9. 1839",
    "book": "01730",
    "img": "b067",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Katharina",
    "detail": "oče: **Mathias Pedirz** · mati: Maria Filak · botri: Mathias Krischan, Anna Klobučar",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1839,
    "date": "27. 11. 1839",
    "book": "01730",
    "img": "b069",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Maria",
    "detail": "oče: Michael Husič · mati: Katharina Krischan · botri: **Mathias Pedirz**, Maria Deklič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1839,
    "date": "28. 10. 1839",
    "book": "01730",
    "img": "b068",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Maria",
    "detail": "oče: **Georg Pedirz** · mati: Anna Lopary · botri: Peter Vuk, **Maria Pedirz**",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1839,
    "date": "29. 6. 1839",
    "book": "01730",
    "img": "b065",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Peter",
    "detail": "oče: Johann Milch · mati: Anna Šimic · botri: Michael Pošek, Anna Krischan",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1839,
    "date": "30. 10. 1839",
    "book": "01730",
    "img": "b068",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Milch · mati: Maria Šimic · botri: Georg Pošek, Maria Brinc",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1839,
    "date": "30. 12. 1839",
    "book": "01730",
    "img": "b069",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Verbičar · mati: Anna Rožman · botri: Joseph Kelko, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1839,
    "date": "31. 7. 1839",
    "book": "01730",
    "img": "b066",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Krischan · mati: Katharina Filak · botri: Mathias Strucelj, Maria Milch",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1839,
    "date": "5. 10. 1839",
    "book": "01730",
    "img": "b067",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias Mrasing · mati: **Katharina Pedirz** · botri: Anton Lušar, Dorothea Jakoščič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1839,
    "date": "5. 9. 1839",
    "book": "01730",
    "img": "b067",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Anna",
    "detail": "oče: Johann Jakoščič · mati: Katharina Šimic · botri: Marcus Dragoš, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1839,
    "date": "7. 4. 1839",
    "book": "01730",
    "img": "b063",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Georg (nezakonski)",
    "detail": "oče: (oče ni vpisan) · mati: Anna [~] · botri: Johann Malešič, Katharina Malešič",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1839,
    "date": "12. 9. 1839",
    "book": "01735",
    "img": "b057",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Anna Milich [~]",
    "detail": "ž · 28 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1839,
    "date": "13. 2. 1839",
    "book": "01735",
    "img": "b055",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Katharina Filak",
    "detail": "ž · 2 mes. let · Keuchhusten [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1839,
    "date": "14. 1. 1839",
    "book": "01735",
    "img": "b054",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Matthias Hobuzhan [~]",
    "detail": "m · 6 let · Scharlach [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1839,
    "date": "15. 2. 1839",
    "book": "01735",
    "img": "b055",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "sin Matthiasa Pesdirza (brez imena)",
    "detail": "m · — let · v viru »Sohn d. Matthias Pesdirz«, todtgeboren",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1839,
    "date": "22. 7. 1839",
    "book": "01735",
    "img": "b056",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Johann Maloshizh [~]",
    "detail": "m · 48 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "m",
    "y": 1839,
    "date": "30. 1. 1839",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "27"
    ],
    "title": "Johann Malešič [~] (27, 20) — Anna Šegina (Priložje 27, 19) — Griblje × Priložje",
    "detail": "ženin h. 27",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1839,
    "date": "30. 1. 1839",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "29",
      "32"
    ],
    "title": "Johann Peddirz (32, 20) — Katharina Milič (Griblje 29, 27) — znotraj Gribelj",
    "detail": "ženin h. 32 · nevesta h. 29",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1839,
    "date": "30. 1. 1839",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "39",
      "8"
    ],
    "title": "Michael Jakoščič (8, 18) — Barbara Šimic (Griblje 39, 20) — vzajemno hiši 39 × 8, isti dan",
    "detail": "ženin h. 8 · nevesta h. 39",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1839,
    "date": "30. 1. 1839",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "22",
      "45"
    ],
    "title": "Nicolaus Kralav [~] (45, 27) — Katharina Milič (Griblje 22, 26) — znotraj Gribelj",
    "detail": "ženin h. 45 · nevesta h. 22",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1839,
    "date": "30. 1. 1839",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "39",
      "8"
    ],
    "title": "Peter Šimic (39, 34) — Anna Jakoščič (Griblje 8, 21) — znotraj Gribelj",
    "detail": "ženin h. 39 · nevesta h. 8",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1839,
    "date": "6. 2. 1839",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "67"
    ],
    "title": "Georg Pošek (67, 20) — Maria Šmajce [~] (Otok 23, 19)",
    "detail": "ženin h. 67",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1839,
    "date": "6. 2. 1839",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "55",
      "67"
    ],
    "title": "Peter Šimic (55, 21) — Maria Pošek (Griblje 67, 15) — znotraj Gribelj",
    "detail": "ženin h. 55 · nevesta h. 67",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1840,
    "date": "10. 10. 1840",
    "book": "01730",
    "img": "b075",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Katharina",
    "detail": "oče: Peter Krischan · mati: Anna Šimic · botri: **Johann Pedirz**, Katharina Krischan",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1840,
    "date": "11. 5. 1840",
    "book": "01730",
    "img": "b072",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria",
    "detail": "oče: Peter Krischan · mati: Anna Deklič · botri: Mathias Filak, Katharina Krischan",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1840,
    "date": "11. 6. 1840",
    "book": "01730",
    "img": "b072",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Peter",
    "detail": "oče: Mathias Filak · mati: **Katharina Pedirz** · botri: Peter Vuk, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1840,
    "date": "15. 11. 1840",
    "book": "01730",
    "img": "b076",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Martin",
    "detail": "oče: Georg Vuk · mati: Anna Jakoščič · botri: Mathias Šimic, **Maria Pedirz**",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1840,
    "date": "15. 3. 1840",
    "book": "01730",
    "img": "b071",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Maria",
    "detail": "oče: **Marcus Pedirz** · mati: Anna Krischan · botri: Mathias Klobučar, Margaretha Milch",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1840,
    "date": "16. 11. 1840",
    "book": "01730",
    "img": "b076",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Maria",
    "detail": "oče: Johann Krischan · mati: Anna Filak · botri: **Mathias Pedirz**, Anna Šimic",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1840,
    "date": "21. 7. 1840",
    "book": "01730",
    "img": "b073",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Anna",
    "detail": "oče: **Mathias Pedirz** · mati: Maria Husič · botri: Georg Vuk, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1840,
    "date": "23. 11. 1840",
    "book": "01730",
    "img": "b076",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Barbara",
    "detail": "oče: **Johann Pedirz** · mati: Maria Jakoščič · botri: Johann Klobučar, Maria Kelko",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1840,
    "date": "26. 7. 1840",
    "book": "01730",
    "img": "b073",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Bula · mati: Katharina Milch · botri: Peter Šimic, Katharina Filak",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1840,
    "date": "27. 11. 1840",
    "book": "01730",
    "img": "b076",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Maria",
    "detail": "oče: Georg Pošek · mati: Maria Šmajgl · botri: Mathias Klobučar, Margaretha Milch",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1840,
    "date": "28. 1. 1840",
    "book": "01730",
    "img": "b070",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Hellena",
    "detail": "oče: Johann Tošer · mati: Hellena Strauss · botri: [~], [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1840,
    "date": "4. 6. 1840",
    "book": "01730",
    "img": "b072",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Katharina",
    "detail": "oče: Michael Deklič · mati: Maria Malešič · botri: Michael Husič, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1840,
    "date": "5. 8. 1840",
    "book": "01730",
    "img": "b074",
    "house": "73",
    "hs": [
      "73"
    ],
    "title": "Anna",
    "detail": "oče: Hijeronimus von Thianich · mati: Anna Strauss · botri: Joseph [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1840,
    "date": "6. 2. 1840",
    "book": "01730",
    "img": "b070",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Peter",
    "detail": "oče: Mathias Brinc · mati: Anna Šimic · botri: Mathias Šimic, Maria Lopary",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1840,
    "date": "6. 8. 1840",
    "book": "01730",
    "img": "b074",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Maria",
    "detail": "oče: Peter Jakoščič · mati: Maria Krischan · botri: Marcus Dragoš, Barbara Šunič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1840,
    "date": "7. 12. 1840",
    "book": "01730",
    "img": "b077",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Šunič · mati: Catharina Jakoščič · botri: Marcus Dragoš, **Catharina Pedirz**",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1840,
    "date": "9. 11. 1840",
    "book": "01730",
    "img": "b076",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Josepha (nezakonska)",
    "detail": "oče: Christian [~] · mati: Theresia Ziegler · botri: [~], [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1840,
    "date": "9. 8. 1840",
    "book": "01730",
    "img": "b074",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Krischan · mati: Maria Milch · botri: Peter Vuk, Maria Brinc",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1840,
    "date": "9. 8. 1840",
    "book": "01730",
    "img": "b074",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Peter",
    "detail": "oče: Peter Brinc · mati: Maria Jakoščič · botri: **Marcus Pedirz**, Maria Milch",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1840,
    "date": "1. 10. 1840",
    "book": "01735",
    "img": "b063",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Nicolaus Brinz",
    "detail": "m · 61 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1840,
    "date": "1. 7. 1840",
    "book": "01735",
    "img": "b061",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Martin Zhizhek [~]",
    "detail": "m · 28 [~] let · Entzündliche Kolik [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1840,
    "date": "14. 9. 1840",
    "book": "01735",
    "img": "b062",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Georg Stukler [~]",
    "detail": "m · 2 let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1840,
    "date": "15. 4. 1840",
    "book": "01735",
    "img": "b060",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Maria Rush [~]",
    "detail": "ž · 64 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1840,
    "date": "19. 7. 1840",
    "book": "01735",
    "img": "b061",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Anna Dragoshe [~]",
    "detail": "ž · 81 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1840,
    "date": "19. 9. 1840",
    "book": "01735",
    "img": "b063",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Matthias Jakofzhizh",
    "detail": "m · 12 let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1840,
    "date": "20. 4. 1840",
    "book": "01735",
    "img": "b060",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Katharina Kral [~]",
    "detail": "ž · 55 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1840,
    "date": "20. 8. 1840",
    "book": "01735",
    "img": "b062",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Peter Shunizh [~]",
    "detail": "m · 6 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1840,
    "date": "21. 5. 1840",
    "book": "01735",
    "img": "b060",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Maria Petriz [~]",
    "detail": "ž · 2 mes. let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1840,
    "date": "24. 1. 1840",
    "book": "01735",
    "img": "b058",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Katharina Miszing [~]",
    "detail": "ž · 14 let · [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1840,
    "date": "27. 3. 1840",
    "book": "01735",
    "img": "b059",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Michael Shimiz",
    "detail": "m · 61 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1840,
    "date": "28. 9. 1840",
    "book": "01735",
    "img": "b063",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 20 ur let · Rothsucht [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1840,
    "date": "3. 7. 1840",
    "book": "01735",
    "img": "b061",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Katharina Filak",
    "detail": "ž · 39 let · Kindbettfieber [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1840,
    "date": "30. 7. 1840",
    "book": "01735",
    "img": "b062",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Matthias Milich",
    "detail": "m · 10 mes. let · Dünnen [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1840,
    "date": "5. 8. 1840",
    "book": "01735",
    "img": "b062",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Nicolaus Shunizh [~]",
    "detail": "m · 1 [~] let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1840,
    "date": "6. 2. 1840",
    "book": "01735",
    "img": "b058",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Marcus Pesdirz",
    "detail": "m · 70 let · Altersschwäche [~]; v viru »Marcus Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1840,
    "date": "7. 10. 1840",
    "book": "01735",
    "img": "b063",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Nicolaus Petriz [~]",
    "detail": "m · 3 let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1840,
    "date": "9. 7. 1840",
    "book": "01735",
    "img": "b061",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Maria Brinz",
    "detail": "ž · 5 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1840,
    "date": "9. 9. 1840",
    "book": "01735",
    "img": "b062",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Katharina Shimiz",
    "detail": "ž · 1½ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "m",
    "y": 1840,
    "date": "14. 2. 1840",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "47"
    ],
    "title": "Peter Klobučar (47, 26) — Dorothea Dragoš (Dragoše 3, 16)",
    "detail": "ženin h. 47",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1840,
    "date": "24. 8. 1840",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "74"
    ],
    "title": "Marcus Dragoš (74, 42, vdovec) — Katharina Dragoš (Dragoše 5, 34) — enak priimek obeh",
    "detail": "ženin h. 74",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "m",
    "y": 1840,
    "date": "26. 8. 1840",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "34",
      "45"
    ],
    "title": "Mathias Tilak (34, 29) — Anna Strauß (Griblje 45, 22) — znotraj Gribelj",
    "detail": "ženin h. 34 · nevesta h. 45",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "m",
    "y": 1840,
    "date": "8. 7. 1840",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "36"
    ],
    "title": "Johann Starošinič (Krasinec 23, 42, vdovec) — Maria Krišan (Griblje 36, 24)",
    "detail": "nevesta h. 36",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1841,
    "date": "10. 12. 1841",
    "book": "01730",
    "img": "b085",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Nicolaus",
    "detail": "oče: Peter Jakoščič · mati: Maria Krischan · botri: Georg Šunič, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1841,
    "date": "12. 11. 1841",
    "book": "01730",
    "img": "b084",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Johann",
    "detail": "oče: Johann Strucelj · mati: Katharina Agnič · botri: Mathias Strucelj, Anna Klebec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1841,
    "date": "12. 3. 1841",
    "book": "01730",
    "img": "b079",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Margareth",
    "detail": "oče: Mathias Klobučar · mati: Katharina Jakoščič · botri: **Peter Pedirz**, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1841,
    "date": "13. 8. 1841",
    "book": "01730",
    "img": "b082",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Michael",
    "detail": "oče: Marcus Dragoš · mati: Katharina Dragoš · botri: Peter Jakoščič, Barbara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1841,
    "date": "14. 11. 1841",
    "book": "01730",
    "img": "b085",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Kubleš · mati: Anna Malešič · botri: Georg Krischan, Anna Šimic",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1841,
    "date": "18. 1. 1841",
    "book": "01730",
    "img": "b077",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Filak · mati: Anna Gregorič · botri: **Mathias Pedirz**, Katharina Starošinič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1841,
    "date": "18. 2. 1841",
    "book": "01730",
    "img": "b078",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Maria",
    "detail": "oče: **Johann Pedirz** · mati: Maria Brinc · botri: Peter Klobučar, Anna Klepec",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1841,
    "date": "19. 12. 1841",
    "book": "01730",
    "img": "b086",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Johann",
    "detail": "oče: **Mathias Pedirz** · mati: Maria Filak · botri: Johann Klobučar, Dorothea Krischan",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1841,
    "date": "19. 5. 1841",
    "book": "01730",
    "img": "b081",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Mrasing · mati: Catharina Jakoščič · botri: **Mathias Pedirz**, Anna Jakoščič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1841,
    "date": "20. 12. 1841",
    "book": "01730",
    "img": "b086",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Mathias",
    "detail": "oče: Nicolaus Milch · mati: Margaretha Brodarec · botri: **Marcus Pedirz**, Katharina Malešič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1841,
    "date": "21. 3. 1841",
    "book": "01730",
    "img": "b079",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Maria",
    "detail": "oče: **Johann Pedirz** · mati: Katharina Milch · botri: Mathias Strucelj, Anna Vuk",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1841,
    "date": "22. 2. 1841",
    "book": "01730",
    "img": "b078",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Dorothea",
    "detail": "oče: Mathias Jakoščič · mati: Barbara Šimic · botri: **Mathias Pedirz**, Anna Šimic",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1841,
    "date": "22. 4. 1841",
    "book": "01730",
    "img": "b080",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Anna",
    "detail": "oče: **Georg Pedirz** · mati: Anna Brinc · botri: Mathias Strauss, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1841,
    "date": "25. 1. 1841",
    "book": "01730",
    "img": "b078",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Paulus",
    "detail": "oče: Nicolaus Filak · mati: Catharina Milch · botri: Marcus Krischan, Anna Šimic",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1841,
    "date": "25. 4. 1841",
    "book": "01730",
    "img": "b080",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Anna",
    "detail": "oče: Johann Klobučar · mati: Anna Klepec · botri: Mathias Strucelj, **Katharina Pedirz**",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1841,
    "date": "25. 5. 1841",
    "book": "01730",
    "img": "b081",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Margareth",
    "detail": "oče: Peter Šimic · mati: Maria Sterbenc · botri: **Johann Pedirz**, Barbara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1841,
    "date": "26. 6. 1841",
    "book": "01730",
    "img": "b081",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "Margareth",
    "detail": "oče: Marcus Brinc · mati: Dorothea Bukovec · botri: Mathias Šunič, **Anna Pedirz**",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1841,
    "date": "29. 11. 1841",
    "book": "01730",
    "img": "b085",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Nicolaus",
    "detail": "oče: Nicolaus Krischan · mati: Katharina Filak · botri: Mathias Strucelj, Margaretha Milch",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1841,
    "date": "3. 11. 1841",
    "book": "01730",
    "img": "b084",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Nicolaus",
    "detail": "oče: Marcus Pošek · mati: Katharina Brodarec · botri: Mathias Milch, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1841,
    "date": "30. 8. 1841",
    "book": "01730",
    "img": "b083",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Filak · mati: Anna Strauss · botri: Peter Vuk, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1841,
    "date": "7. 4. 1841",
    "book": "01730",
    "img": "b079",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Maria",
    "detail": "oče: Johann Malešič · mati: Anna Štegina · botri: Georg Krischan, Margaretha Milch",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1841,
    "date": "9. 10. 1841",
    "book": "01730",
    "img": "b084",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Nicolaus",
    "detail": "oče: Mathias Brinc · mati: Maria Deklič · botri: Georg Krischan, Maria Šunič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1841,
    "date": "10. 8. 1841",
    "book": "01735",
    "img": "b068",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Matthias Krishan",
    "detail": "m · 55 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1841,
    "date": "11. 8. 1841",
    "book": "01735",
    "img": "b068",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Katharina Pehlizh [~]",
    "detail": "ž · 1 let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1841,
    "date": "14. 7. 1841",
    "book": "01735",
    "img": "b067",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Katharina Krishan",
    "detail": "ž · ¾ [~] let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1841,
    "date": "15. 10. 1841",
    "book": "01735",
    "img": "b070",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Margarete Brinz",
    "detail": "ž · 3 let · Keuchhusten [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1841,
    "date": "15. 8. 1841",
    "book": "01735",
    "img": "b068",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Anna Pesdirz",
    "detail": "ž · 1 let · Ruhr [~]; v viru »Anna Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1841,
    "date": "17. 1. 1841",
    "book": "01735",
    "img": "b064",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Catharina Brinz",
    "detail": "ž · 14 let · Gehirn-Entzündung [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1841,
    "date": "18. 8. 1841",
    "book": "01735",
    "img": "b068",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Peter Brinz",
    "detail": "m · 1 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1841,
    "date": "18. 9. 1841",
    "book": "01735",
    "img": "b069",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Maria Krall [~]",
    "detail": "ž · 4½ let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1841,
    "date": "20. 3. 1841",
    "book": "01735",
    "img": "b065",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Katharina Pesdirz",
    "detail": "ž · 29 let · [~]; v viru »Katharina Pesdirz«",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1841,
    "date": "20. 8. 1841",
    "book": "01735",
    "img": "b068",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Maria Jakofzhizh",
    "detail": "ž · 1 let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1841,
    "date": "24. 3. 1841",
    "book": "01735",
    "img": "b065",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Georg Novak [~]",
    "detail": "m · 20 let · galligte Kolik [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1841,
    "date": "24. 9. 1841",
    "book": "01735",
    "img": "b069",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Maria Filak",
    "detail": "ž · 52 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1841,
    "date": "26. 7. 1841",
    "book": "01735",
    "img": "b067",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Matthias Krishan",
    "detail": "m · 61 let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1841,
    "date": "3. 10. 1841",
    "book": "01735",
    "img": "b069",
    "house": "79",
    "hs": [
      "79"
    ],
    "title": "Josepha Zoiren [~]",
    "detail": "ž · 1 let · Dünnen [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1841,
    "date": "3. 2. 1841",
    "book": "01735",
    "img": "b064",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Theresia Petshek [~]",
    "detail": "ž · 45 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1841,
    "date": "4. 5. 1841",
    "book": "01735",
    "img": "b066",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Anna Klobuzhar [~]",
    "detail": "ž · 24 let · Kindbettfieber [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1841,
    "date": "6. 4. 1841",
    "book": "01735",
    "img": "b066",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Maria Orh [~]",
    "detail": "ž · 3 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1841,
    "date": "6. 5. 1841",
    "book": "01735",
    "img": "b066",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Anna Shimiz",
    "detail": "ž · 60 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1841,
    "date": "7. 11. 1841",
    "book": "01735",
    "img": "b070",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Johann Gluzizh [~]",
    "detail": "m · 15 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1841,
    "date": "8. 8. 1841",
    "book": "01735",
    "img": "b067",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Anna Bruella [~]",
    "detail": "ž · 1 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "m",
    "y": 1841,
    "date": "10. 1. 1841",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "26",
      "44"
    ],
    "title": "Marko Husič [~] (44, 19) — Katharina Brinc (Griblje 26, 26) — znotraj Gribelj",
    "detail": "ženin h. 44 · nevesta h. 26",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1841,
    "date": "12. 5. 1841",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "17"
    ],
    "title": "Johann Kral (17, 20) — Margareta Jakša (Vranovice 14, 23)",
    "detail": "ženin h. 17",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "m",
    "y": 1841,
    "date": "21. 6. 1841",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "42",
      "48"
    ],
    "title": "Johann Klobučar (48, 29, vdovec) — Maria Peddirz (Griblje 42, 23) — znotraj Gribelj",
    "detail": "ženin h. 48 · nevesta h. 42",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "m",
    "y": 1841,
    "date": "22. 2. 1841",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "63"
    ],
    "title": "Johann Hernič [~] (Obran… [~] 10, 28) — Katharina Krišan (Griblje 63, 18)",
    "detail": "nevesta h. 63",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1841,
    "date": "29. 6. 1841",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "21",
      "52"
    ],
    "title": "Johann Peddirz (52, 23, vdovec) — Anna Pošek (Griblje 21, 23) — znotraj Gribelj",
    "detail": "ženin h. 52 · nevesta h. 21",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "m",
    "y": 1841,
    "date": "3. 1. 1841",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "52"
    ],
    "title": "Nicolaus Gregorič (Gradac 8, 26) — Anna Peddiz (Griblje 52, 18)",
    "detail": "nevesta h. 52",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1842,
    "date": "16. 7. 1842",
    "book": "01730",
    "img": "b090",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Georg",
    "detail": "oče: Nicolaus Bula · mati: Katharina Milch · botri: Peter Šimic, Maria Filak",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1842,
    "date": "17. 9. 1842",
    "book": "01730",
    "img": "b091",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Nicolaus",
    "detail": "oče: Michael Husič · mati: Katharina Krischan · botri: **Mathias Pedirz**, Maria Deklič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1842,
    "date": "2. 11. 1842",
    "book": "01730",
    "img": "b092",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Martin",
    "detail": "oče: Marcus Brinc · mati: Dorothea Šimic · botri: Marcus Pošek, Maria Šimic",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1842,
    "date": "20. 10. 1842",
    "book": "01730",
    "img": "b092",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Johann",
    "detail": "oče: Johann Klobučar · mati: **Maria Pedirz** · botri: Mathias Strucelj, **Katharina Pedirz**",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1842,
    "date": "23. 1. 1842",
    "book": "01730",
    "img": "b087",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Michael (nezakonski)",
    "detail": "oče: (oče ni vpisan) · mati: Katharina Kralj · botri: Peter Vuk, Dorothea Pošek",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1842,
    "date": "24. 11. 1842",
    "book": "01730",
    "img": "b093",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Andreas",
    "detail": "oče: Mathias Verbičar · mati: Anna Rožman · botri: Mathias Strucelj, [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1842,
    "date": "25. 2. 1842",
    "book": "01730",
    "img": "b087",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Maria",
    "detail": "oče: Johann Milch · mati: Anna Šimic · botri: Michael Husič, Barbara Pošek",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1842,
    "date": "26. 10. 1842",
    "book": "01730",
    "img": "b092",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Šunič · mati: **Katharina Pedirz** · botri: Marcus Dragoš, **Anna Pedirz**",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1842,
    "date": "28. 3. 1842",
    "book": "01730",
    "img": "b088",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Georg",
    "detail": "oče: Mathias Šimic · mati: Anna Jakoščič · botri: Mathias Milch, Barbara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1842,
    "date": "28. 4. 1842",
    "book": "01730",
    "img": "b089",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Maria",
    "detail": "oče: Marcus Husič · mati: Katharina Brinc · botri: Johann Klobučar, Anna Strauss",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1842,
    "date": "28. 5. 1842",
    "book": "01730",
    "img": "b089",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Johann",
    "detail": "oče: Marcus Vuk · mati: Maria Starošinič · botri: **Mathias Pedirz**, Anna Pošek",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1842,
    "date": "29. 8. 1842",
    "book": "01730",
    "img": "b091",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Mathias",
    "detail": "oče: Johann Klebec · mati: **Anna Pedirz** · botri: Peter Jakoščič, Katharina Šunič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1842,
    "date": "4. 3. 1842",
    "book": "01730",
    "img": "b088",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Johann",
    "detail": "oče: **Mathias Pedirz** · mati: Katharina Muz · botri: Mathias Strucelj, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1842,
    "date": "4. 3. 1842",
    "book": "01730",
    "img": "b087",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Peter",
    "detail": "oče: Peter Šimic · mati: Anna Jakoščič · botri: Mathias Klobučar, Maria Strauss",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1842,
    "date": "4. 6. 1842",
    "book": "01730",
    "img": "b089",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Johann",
    "detail": "oče: Michael Jakoščič · mati: Barbara Šimic · botri: Marcus Dragoš, Katharina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1842,
    "date": "6. 12. 1842",
    "book": "01730",
    "img": "b093",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Nicolaus",
    "detail": "oče: Peter Brinc · mati: Maria Jakoščič · botri: Mathias Milch, Katharina Pošek",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1842,
    "date": "7. 7. 1842",
    "book": "01730",
    "img": "b090",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Anna",
    "detail": "oče: Georg Šimonig · mati: Katharina Pošek · botri: Peter Jakoščič, Dorothea Jakoščič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1842,
    "date": "7./8. 4. 1842",
    "book": "01730",
    "img": "b088",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Anna",
    "detail": "oče: Johann Kralj · mati: Margaretha Jakša · botri: Johann Milch, Katharina Pošek",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1842,
    "date": "10. 11. 1842",
    "book": "01735",
    "img": "b076",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Maria Brinz",
    "detail": "ž · 48 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1842,
    "date": "10. 7. 1842",
    "book": "01735",
    "img": "b074",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Maria Pedvirz",
    "detail": "ž · 1¼ let · Abzehrung [~]; v viru »Maria Pedvirz«",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1842,
    "date": "11. 10. 1842",
    "book": "01735",
    "img": "b075",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Maria Brinz",
    "detail": "ž · 62 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1842,
    "date": "11. 2. 1842",
    "book": "01735",
    "img": "b071",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Nicolaus Jakofzhizh",
    "detail": "m · 46 let · [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1842,
    "date": "13. 8. 1842",
    "book": "01735",
    "img": "b074",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Anna Pedvirz",
    "detail": "ž · 1¼ let · Fraisen [~]; v viru »Anna Pedvirz«",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1842,
    "date": "15. 10. 1842",
    "book": "01735",
    "img": "b076",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Maria Brinz",
    "detail": "ž · 10 [~] let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1842,
    "date": "16. 10. 1842",
    "book": "01735",
    "img": "b076",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Georg Krishan",
    "detail": "m · 35 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1842,
    "date": "16. 5. 1842",
    "book": "01735",
    "img": "b073",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Anna Brinz",
    "detail": "ž · 24 let · [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1842,
    "date": "16. 6. 1842",
    "book": "01735",
    "img": "b073",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Peter Brinz",
    "detail": "m · 31 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1842,
    "date": "16. 6. 1842",
    "book": "01735",
    "img": "b073",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "hči Marije Alle-[~] (brez imena)",
    "detail": "ž · — let · v viru zapisana le kot hči; todt gefunden [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1842,
    "date": "20. 8. 1842",
    "book": "01735",
    "img": "b074",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Matthias Brinz",
    "detail": "m · 12¾ [~] let · [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1842,
    "date": "22. 10. 1842",
    "book": "01735",
    "img": "b076",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Dorothea Brinz",
    "detail": "ž · 20 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1842,
    "date": "22. 11. 1842",
    "book": "01735",
    "img": "b076",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Anna Petriz [~]",
    "detail": "ž · 62 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1842,
    "date": "23. 10. 1842",
    "book": "01735",
    "img": "b076",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Michael Krishan",
    "detail": "m · 3 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1842,
    "date": "23. 4. 1842",
    "book": "01735",
    "img": "b073",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Marius Lukanizh [~]",
    "detail": "m · 60 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1842,
    "date": "25. 7. 1842",
    "book": "01735",
    "img": "b074",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Nicolaus Pakshek [~]",
    "detail": "m · 9 mes. let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1842,
    "date": "26. 11. 1842",
    "book": "01735",
    "img": "b077",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Barbara Shunizh",
    "detail": "ž · 40 let · Asthma [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1842,
    "date": "26. 7. 1842",
    "book": "01735",
    "img": "b074",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Anna Klobuzhar",
    "detail": "ž · 1¼ let · Keuchhusten [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1842,
    "date": "28. 12. 1842",
    "book": "01735",
    "img": "b077",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Nicolaus Beula [~]",
    "detail": "m · 36 let · Asthma [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1842,
    "date": "3. 5. 1842",
    "book": "01735",
    "img": "b073",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Katharina Angizh [~]",
    "detail": "ž · 29 let · Kindbettfieber [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1842,
    "date": "30. 8. 1842",
    "book": "01735",
    "img": "b075",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Maria Stukler [~]",
    "detail": "ž · ¾ let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1842,
    "date": "4. 9. 1842",
    "book": "01735",
    "img": "b075",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Margareth Klobuzhar",
    "detail": "ž · 1¼ let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1842,
    "date": "7. 1. 1842",
    "book": "01735",
    "img": "b071",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Marius Shimiz",
    "detail": "m · 66 let · Asthma [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1842,
    "date": "16. 5. 1842",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "28"
    ],
    "title": "Mathias Novak (… [~], 34) — Katharina Brinc (Griblje 28, 27)",
    "detail": "nevesta h. 28",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "m",
    "y": 1842,
    "date": "2. 2. 1842",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "1"
    ],
    "title": "Georg Dragoš [~] (Dragoše 5, 19) — Maria Šunig (Griblje 1, 19)",
    "detail": "nevesta h. 1",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1842,
    "date": "27. 8. 1842",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "41"
    ],
    "title": "Marcus Husič [~] (41, 20, vdovec) — Maria Stubler (Zastave [~] 21, 23)",
    "detail": "ženin h. 41",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "m",
    "y": 1842,
    "date": "3. 8. 1842",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "29"
    ],
    "title": "Peter Šimič (29, 28, vdovec) — Anna Milik (Semel 26, 25)",
    "detail": "ženin h. 29",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1843,
    "date": "1. 5. 1843",
    "book": "01730",
    "img": "b096",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Anna",
    "detail": "oče: Peter Jakoščič · mati: Maria Krischan · botri: Marcus Dragoš, Katharina Šunič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1843,
    "date": "1. 8. 1843",
    "book": "01730",
    "img": "b097",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Marcus",
    "detail": "oče: Marcus Pošek · mati: Katharina Brodarec · botri: Peter Klobučar, Margaretha Milch",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1843,
    "date": "10. 11. 1843",
    "book": "01730",
    "img": "b099",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Katharina",
    "detail": "oče: Johann Milch · mati: Anna Šimic · botri: Michael Husič, Barbara Pošek",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1843,
    "date": "12. 8. 1843",
    "book": "01730",
    "img": "b097",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Johann",
    "detail": "oče: Peter Krischan · mati: Anna Deklič · botri: Nicolaus Krischan, Anna Filak",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1843,
    "date": "18. 5. 1843",
    "book": "01730",
    "img": "b096",
    "house": "73",
    "hs": [
      "73"
    ],
    "title": "Johann",
    "detail": "oče: Hijeronimus von Thianich · mati: Anna Strauss · botri: Joseph [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1843,
    "date": "20. 2. 1843",
    "book": "01730",
    "img": "b095",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Georg",
    "detail": "oče: Michael Deklič · mati: Maria Malešič · botri: Michael Husič, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1843,
    "date": "24. 10. 1843",
    "book": "01730",
    "img": "b099",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Johann",
    "detail": "oče: Mathias Brinc · mati: Maria Deklič · botri: Georg Šimonig, Dorothea Krischan",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1843,
    "date": "25. 4. 1843",
    "book": "01730",
    "img": "b095",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias Filak · mati: Anna Strauss · botri: Mathias Strucelj, Dorothea Vuk",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1843,
    "date": "27. 9. 1843",
    "book": "01730",
    "img": "b099",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Michael",
    "detail": "oče: Peter Šimic · mati: Anna Milch · botri: Peter Klobučar, Maria Strauss",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1843,
    "date": "28. 4. 1843",
    "book": "01730",
    "img": "b096",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Johann",
    "detail": "oče: Johann Krischan · mati: Anna Krischan · botri: Mathias Klobučar, **Maria Pedirz**",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1843,
    "date": "30. 4. 1843",
    "book": "01730",
    "img": "b096",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Maria",
    "detail": "oče: **Mathias Pedirz** · mati: Maria Husič · botri: Mathias Strucelj, Barbara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1843,
    "date": "31. 10. 1843",
    "book": "01730",
    "img": "b099",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Anna",
    "detail": "oče: Johann Pošek · mati: Anna Šunič · botri: Mathias Milch, Maria Vuk",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1843,
    "date": "4. 9. 1843",
    "book": "01730",
    "img": "b098",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Maria",
    "detail": "oče: **Marcus Pedirz** · mati: Anna Krischan · botri: Mathias Klobučar, Margaretha Milch",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1843,
    "date": "5. 11. 1843",
    "book": "01730",
    "img": "b099",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Johann",
    "detail": "oče: Mathias Klobučar · mati: Katharina Jakoščič · botri: Mathias Strucelj, **Anna Pedirz**",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1843,
    "date": "9./10. 3. 1843",
    "book": "01730",
    "img": "b095",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Margareth",
    "detail": "oče: **Johann Pedirz** · mati: Maria Jakoščič · botri: Johann Klobučar, Maria Kelko",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1843,
    "date": "1. 8. 1843",
    "book": "01735",
    "img": "b079",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Georg Dohlitsch [~]",
    "detail": "m · ½ [~] let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1843,
    "date": "10. 7. 1843",
    "book": "01735",
    "img": "b079",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Maria Petriz",
    "detail": "ž · 3½ let · Fraisen [~]; v viru »Maria Petriz«",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1843,
    "date": "11. 4. 1843",
    "book": "01735",
    "img": "b078",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Anna Filak",
    "detail": "ž · 12 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1843,
    "date": "12. 3. 1843",
    "book": "01735",
    "img": "b078",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Matthias Stukler",
    "detail": "m · 42 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1843,
    "date": "12. 8. 1843",
    "book": "01735",
    "img": "b080",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Bartholome Filak",
    "detail": "m · 7 let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1843,
    "date": "16. 8. 1843",
    "book": "01735",
    "img": "b080",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Matthias Shunizh",
    "detail": "m · 52 let · [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1843,
    "date": "19. 6. 1843",
    "book": "01735",
    "img": "b079",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Agnes Shimiz",
    "detail": "ž · 27 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1843,
    "date": "2. 3. 1843",
    "book": "01735",
    "img": "b078",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Anna Stukler",
    "detail": "ž · 29 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1843,
    "date": "23. 5. 1843",
    "book": "01735",
    "img": "b078",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Matthias Allez [~]",
    "detail": "m · 25 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1843,
    "date": "23. 9. 1843",
    "book": "01735",
    "img": "b080",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Anna Pedvirz",
    "detail": "ž · 72 let · Altersschwäche [~]; v viru »Anna Pedvirz«",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1843,
    "date": "24. 8. 1843",
    "book": "01735",
    "img": "b080",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Maria Rushe [~]",
    "detail": "ž · 15 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1843,
    "date": "25. 2. 1843",
    "book": "01735",
    "img": "b078",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Peter Filak",
    "detail": "m · 25 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1843,
    "date": "27. 7. 1843",
    "book": "01735",
    "img": "b079",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Nicolaus Milek",
    "detail": "m · 4 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1843,
    "date": "5. 10. 1843",
    "book": "01735",
    "img": "b080",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "sin Johanna [priimek ~] (brez imena)",
    "detail": "m · — let · todtgeboren",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1843,
    "date": "7. 10. 1843",
    "book": "01735",
    "img": "b080",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Katharina Jakofzhizh",
    "detail": "ž · 29 let · Kindbettfieber [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "m",
    "y": 1843,
    "date": "10. 5. 1843",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "30"
    ],
    "title": "Mathias Stubler (30, 20) — Maria Grabrijan [~] (Cerkovice 6, 19)",
    "detail": "ženin h. 30",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "m",
    "y": 1843,
    "date": "22. 10. 1843",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "45"
    ],
    "title": "Andreas … [~] (… 1, 36) — Maria … [~] (Griblje 45, 29)",
    "detail": "nevesta h. 45",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "m",
    "y": 1843,
    "date": "22. 11. 1843",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "6",
      "75"
    ],
    "title": "Johann Jakoščič (6, 38, vdovec) — Anna Dragoš (Griblje 75, 25) — znotraj Gribelj",
    "detail": "ženin h. 6 · nevesta h. 75",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1843,
    "date": "23. 2. 1843",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "36",
      "44"
    ],
    "title": "Marcus Krišan (36, 24) — Maria Šturel [~] (Griblje 44, 16) — znotraj Gribelj",
    "detail": "ženin h. 36 · nevesta h. 44",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1843,
    "date": "27. 2. 1843",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "26",
      "48"
    ],
    "title": "Johann Brinc (26, 50, vdovec) — Maria Klobučar (Griblje 48, 32) — znotraj Gribelj",
    "detail": "ženin h. 26 · nevesta h. 48",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1843,
    "date": "27. 2. 1843",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "20"
    ],
    "title": "Mathias Dukovc [~] (Zinkovče 4, 18) — Catharina Pošek (Griblje 20, 23)",
    "detail": "nevesta h. 20",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1843,
    "date": "3. 2. 1843",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "25"
    ],
    "title": "Michael Jurajščič (Kapluše 6, 30) — Maria Brinc (Griblje 25, 30, vdova)",
    "detail": "nevesta h. 25",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1843,
    "date": "feb. 1843",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "42"
    ],
    "title": "Georg Pesdirz (42, 19) — Catharina Starašinič (Krasinec 25, 19)",
    "detail": "ženin h. 42",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1844,
    "date": "1. 6. 1844",
    "book": "01730",
    "img": "b104",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Johann",
    "detail": "oče: Mathias Brinc · mati: Anna Šimic · botri: **Georg Pedirz**, Anna Pedirz",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1844,
    "date": "10. 11. 1844",
    "book": "01730",
    "img": "b107",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Filak · mati: Anna Strauss · botri: Michael Husič, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1844,
    "date": "10. 11. 1844",
    "book": "01730",
    "img": "b107",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Maria",
    "detail": "oče: Johann Klobučar · mati: **Maria Pedirz** · botri: **Mathias Pedirz**, Barbara Strauss",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1844,
    "date": "12. 1. 1844",
    "book": "01730",
    "img": "b100",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Mathias",
    "detail": "oče: **Johann Pedirz** · mati: Maria Brinc · botri: **Georg Pedirz**, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1844,
    "date": "15. 3. 1844",
    "book": "01730",
    "img": "b102",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Maria",
    "detail": "oče: Wenzel Prajs · mati: Barbara Batinick · botri: [~], [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1844,
    "date": "16. 9. 1844",
    "book": "01730",
    "img": "b106",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Peter",
    "detail": "oče: Peter Klobučar · mati: Dorothea Dragoš · botri: Marcus Pošek, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1844,
    "date": "2. 5. 1844",
    "book": "01730",
    "img": "b103",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Maria (nezakonska)",
    "detail": "oče: (oče ni vpisan) · mati: Katharina Kralj · botri: [~], [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1844,
    "date": "2. 7. 1844",
    "book": "01730",
    "img": "b104",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Johann",
    "detail": "oče: Johann Klepec · mati: **Anna Pedirz** · botri: Peter Jakoščič, Catharina Šimonig",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1844,
    "date": "2. 9. 1844",
    "book": "01730",
    "img": "b106",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Marcus",
    "detail": "oče: Marcus Dragoš · mati: Catharina Dragoš · botri: Peter Jakoščič, Barbara [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1844,
    "date": "22. 7. 1844",
    "book": "01730",
    "img": "b105",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Georg",
    "detail": "oče: **Georg Pedirz** · mati: Anna Lopary · botri: **Georg Pedirz**, Maria Vuk",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1844,
    "date": "23. 2. 1844",
    "book": "01730",
    "img": "b101",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Anna",
    "detail": "oče: Johann Krischan · mati: Anna Filak · botri: **Mathias Pedirz**, Anna Šimic",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1844,
    "date": "25. 3. 1844",
    "book": "01730",
    "img": "b102",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria",
    "detail": "oče: Georg Šimonig · mati: Katharina Pošek · botri: Michael Jakoščič, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1844,
    "date": "28. 5. 1844",
    "book": "01730",
    "img": "b103",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Johann",
    "detail": "oče: Johann Kralj · mati: Margaretha Jakša · botri: Johann Milch, Katharina Pošek",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1844,
    "date": "29. 9. 1844",
    "book": "01730",
    "img": "b106",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Johann",
    "detail": "oče: Johann Jakoščič · mati: Anna Dragoš · botri: Johann Dragoš, Sara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1844,
    "date": "30. 1. 1844",
    "book": "01730",
    "img": "b101",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Georg",
    "detail": "oče: **Georg Pedirz** · mati: Anna Brinc · botri: Marcus Strauss, Anna Strauss",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1844,
    "date": "30. 8. 1844",
    "book": "01730",
    "img": "b106",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Anna",
    "detail": "oče: Johann Strucelj · mati: Catharina Agnič · botri: Mathias Strauss, Anna Klebec",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1844,
    "date": "4. 1. 1844",
    "book": "01730",
    "img": "b100",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Maria",
    "detail": "oče: Marcus Husič · mati: Maria Stubler · botri: Nicolaus Strauss, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1844,
    "date": "4. 3. 1844",
    "book": "01730",
    "img": "b102",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "Maria",
    "detail": "oče: Marcus Brinc · mati: Dorothea Bukovz · botri: Georg Šimonig, Anna Pošek",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1844,
    "date": "5. 9. 1844",
    "book": "01730",
    "img": "b106",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Catharina",
    "detail": "oče: Michael Deklič · mati: Maria Malešič · botri: Michael Husič, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1844,
    "date": "7. 8. 1844",
    "book": "01730",
    "img": "b105",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus Muz · mati: Catharina Tomz · botri: Peter Šimic, Catharina Pošek",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1844,
    "date": "8. 8. 1844",
    "book": "01730",
    "img": "b105",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Nicolaus",
    "detail": "oče: Nicolaus Filak · mati: Catharina Milch · botri: Marcus Krischan, Maria Šimic",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1844,
    "date": "9. 5. 1844",
    "book": "01730",
    "img": "b103",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Jakoščič · mati: Barbara Šimic · botri: Mathias Šimic, **Anna Pedirz**",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1844,
    "date": "10. 4. 1844",
    "book": "01735",
    "img": "b083",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Johann Maloshizh [~]",
    "detail": "m · 26 let · Lungengeschwür [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1844,
    "date": "2. 2. 1844",
    "book": "01735",
    "img": "b082",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Peter Jakofzhizh",
    "detail": "m · 44 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1844,
    "date": "21. 8. 1844",
    "book": "01735",
    "img": "b085",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Dorothea Klobuzhar",
    "detail": "ž · 68 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1844,
    "date": "22. 5. 1844",
    "book": "01735",
    "img": "b083",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Maria Krishan",
    "detail": "ž · 57 let · Abzehrung [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1844,
    "date": "22. 7. 1844",
    "book": "01735",
    "img": "b084",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Math. Pedvirz",
    "detail": "m · ½ let · Zehrfieber [~]; v viru »Math. Pedvirz«",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1844,
    "date": "25. 5. 1844",
    "book": "01735",
    "img": "b084",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Anna Krishan",
    "detail": "ž · 4 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1844,
    "date": "25. 7. 1844",
    "book": "01735",
    "img": "b084",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Ernestine Pirshnizka [~]",
    "detail": "ž · 26½ let · [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1844,
    "date": "26. 6. 1844",
    "book": "01735",
    "img": "b084",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Catharina Filak",
    "detail": "ž · 1 1/6 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1844,
    "date": "26. 8. 1844",
    "book": "01735",
    "img": "b085",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "sin Georga Brinza (brez imena)",
    "detail": "m · — let · todtgeboren",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1844,
    "date": "28. 10. 1844",
    "book": "01735",
    "img": "b085",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Nicolaus Musizh [~]",
    "detail": "m · 2½ let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1844,
    "date": "28. 3. 1844",
    "book": "01735",
    "img": "b083",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Dorothea Shimiz",
    "detail": "ž · 72 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1844,
    "date": "5. 12. 1844",
    "book": "01735",
    "img": "b085",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Nicol. Brinz",
    "detail": "m · 2½ let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1844,
    "date": "5. 8. 1844",
    "book": "01735",
    "img": "b084",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Martin Brinz",
    "detail": "m · 1 9/12 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "m",
    "y": 1844,
    "date": "14. 2. 1844",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "45"
    ],
    "title": "Georg Kral (Boršt 22, 25) — Maria Strauß (Griblje 45, 22)",
    "detail": "nevesta h. 45",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1844,
    "date": "14. 2. 1844",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "7"
    ],
    "title": "Johann Brodarih [~] (7, 19) — Anna Tomšič [~] (Primostek 3, 18)",
    "detail": "ženin h. 7",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1844,
    "date": "14. 2. 1844",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "50"
    ],
    "title": "Marcus Peddirz (50, 20) — Anna Šveigar (Vranovice 13, 21)",
    "detail": "ženin h. 50",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1844,
    "date": "14. 2. 1844",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "32"
    ],
    "title": "Mathias Starostinih [~] (32, 20) — Anna [~] (Semelj [~] 24, 19)",
    "detail": "ženin h. 32",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1844,
    "date": "14. 2. 1844",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "10"
    ],
    "title": "Mathias Tramarih [~] (10, 18) — Katharina Tomšič [~] (Primostek 19, 25)",
    "detail": "ženin h. 10",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1844,
    "date": "14. 2. 1844",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "8"
    ],
    "title": "Peter Klepec (Boršt 16, 21) — Dorothea Jakoščič (Griblje 8, 18)",
    "detail": "nevesta h. 8",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1844,
    "date": "14. 2. 1844",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "24",
      "51"
    ],
    "title": "Peter Vrk [~] (51, 21) — Maria Filak (Griblje 24, 20) — znotraj Gribelj",
    "detail": "ženin h. 51 · nevesta h. 24",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1844,
    "date": "2. 11. 1844 [~]",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "34"
    ],
    "title": "Georg Krišan (34, 27) — Anna Plut [~] (Prvoglave [~] 29, 31)",
    "detail": "ženin h. 34",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1844,
    "date": "22. 2. 1844",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "35"
    ],
    "title": "Marcus Krišan (35, 23) — Maria [~] (Bošt [~] 18, 26)",
    "detail": "ženin h. 35",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1844,
    "date": "24. 1. 1844",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "17"
    ],
    "title": "Miko Berko [~] (Otok 23, 26, vdovec) — Anna Kral (Griblje 17, 27)",
    "detail": "nevesta h. 17",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1845,
    "date": "10. 1. 1845",
    "book": "01730",
    "img": "b108",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Maria",
    "detail": "oče: (oče ni vpisan) · mati: Anna Krischan · botri: Johann Kralj, Maria Pošek",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1845,
    "date": "12. 1. 1845",
    "book": "01730",
    "img": "b108",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus Bula · mati: Catharina Milch · botri: Nicolaus Krischan, Anna Šimic",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1845,
    "date": "12. 1. 1845",
    "book": "01730",
    "img": "b108",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Peter",
    "detail": "oče: Mathias Milch · mati: Maria Šimic · botri: Michael Jurajčič, Maria Pošek",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1845,
    "date": "12. 8. 1845",
    "book": "01730",
    "img": "b113",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Maria",
    "detail": "oče: Johann Jakoščič · mati: Maria Weiß · botri: Marcus Dragoš, Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1845,
    "date": "15. 12. 1845",
    "book": "01730",
    "img": "b117",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Anton",
    "detail": "oče: Johann Tošer · mati: Helena Strauss · botri: [~], [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1845,
    "date": "17. 11. 1845",
    "book": "01730",
    "img": "b116",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "Katharina",
    "detail": "oče: Martin Brinc · mati: Dorothea Lieberig · botri: Georg [~], [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1845,
    "date": "17. 6. 1845",
    "book": "01730",
    "img": "b112",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Anton",
    "detail": "oče: Johann Lirič · mati: Maria Klobučar · botri: Mathias Krischan, Anna Lirič",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1845,
    "date": "2. 12. 1845",
    "book": "01730",
    "img": "b116",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Johann",
    "detail": "oče: Mathias Šimic · mati: Catharina Pedirz · botri: Mathias [~], Catharina [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1845,
    "date": "2. 4. 1845",
    "book": "01730",
    "img": "b110",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Peter",
    "detail": "oče: Peter Šimic · mati: Maria Sterbenc · botri: **Johann Pedirz**, Barbara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1845,
    "date": "20. 2. 1845",
    "book": "01730",
    "img": "b109",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Catharina",
    "detail": "oče: Nicolaus Milch · mati: Margaretha Brodarec · botri: **Marcus Pedirz**, Catharina Malešič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1845,
    "date": "20. 7. 1845",
    "book": "01730",
    "img": "b112",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Andreas",
    "detail": "oče: **Andreas Pedirz** · mati: Maria Filak · botri: **Markus Pedirz**, Martin Krischan",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1845,
    "date": "25. 10. 1845",
    "book": "01730",
    "img": "b115",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Martin",
    "detail": "oče: **Marcus Pedirz** · mati: Anna Krischan · botri: Michael Milch [~], [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1845,
    "date": "27. 3. 1845",
    "book": "01730",
    "img": "b110",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Johann",
    "detail": "oče: **Johann Pedirz** · mati: Maria Jakoščič · botri: Joseph Kelko, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1845,
    "date": "27. 4. 1845",
    "book": "01730",
    "img": "b111",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Georg",
    "detail": "oče: Georg Pošek · mati: Maria Šmajgl · botri: Mathias Klobučar, Margaretha Milch",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1845,
    "date": "31. 1. 1845",
    "book": "01730",
    "img": "b109",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Georg",
    "detail": "oče: **Georg Pedirz** · mati: Catharina Starošinič · botri: **Mathias Pedirz**, **Maria Pedirz**",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1845,
    "date": "31. 1. 1845",
    "book": "01730",
    "img": "b109",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Mathias (nezakonski)",
    "detail": "oče: N. N. (neznan) · mati: Maria Ochwalt · botri: [~], [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1845,
    "date": "31. 10. 1845",
    "book": "01730",
    "img": "b115",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Nikolaus",
    "detail": "oče: Georg Brinc · mati: Anna Filak · botri: Georg [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1845,
    "date": "31. 8. 1845",
    "book": "01730",
    "img": "b113",
    "house": "",
    "hs": [],
    "title": "Anna",
    "detail": "oče: [~] · mati: Anna [~] · botri: Georg [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1845,
    "date": "4. 1. 1845",
    "book": "01730",
    "img": "b108",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Michael",
    "detail": "oče: Michael Jurajčič · mati: Maria Jaklevič · botri: Mathias Milch, **Anna Pedirz**",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1845,
    "date": "4. 8. 1845",
    "book": "01730",
    "img": "b113",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Jakob",
    "detail": "oče: — (oče ni vpisan) · mati: Barbara Lirič · botri: Joseph [~], Maria Klobučar",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1845,
    "date": "5. 3. 1845",
    "book": "01730",
    "img": "b110",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Georg",
    "detail": "oče: Marcus Pošek · mati: Catharina Brodarec · botri: Mathias Milch, Dorothea Klobučar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1845,
    "date": "7. 3. 1845",
    "book": "01730",
    "img": "b110",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus Krischan · mati: Catharina Filak · botri: Mathias Milch, Barbara Strucelj",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1845,
    "date": "9. 5. 1845",
    "book": "01730",
    "img": "b111",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Johann",
    "detail": "oče: **Johann Pedirz** · mati: Anna Pošek · botri: Mathias Strucelj, Catharina Pošek",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1845,
    "date": "10. 2. 1845",
    "book": "01735",
    "img": "b086",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Johann Klobuzhar",
    "detail": "m · 1¼ let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1845,
    "date": "15. 5. 1845",
    "book": "01735",
    "img": "b087",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "[ime ~]",
    "detail": "[~] · 0 [~] let · [~]; rokopis na tej strani zelo težko berljiv",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1845,
    "date": "18. 10. 1845",
    "book": "01735",
    "img": "b089",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Martin Maloshizh [~]",
    "detail": "m · 66 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1845,
    "date": "21. 12. 1845",
    "book": "01735",
    "img": "b089",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 14 dni let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1845,
    "date": "24. 7. 1845",
    "book": "01735",
    "img": "b088",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Mihael [priimek ~]",
    "detail": "m · ½ [~] let · Keuchhusten [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1845,
    "date": "25. 7. 1845",
    "book": "01735",
    "img": "b088",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Nikolas Filak",
    "detail": "m · 1 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1845,
    "date": "28. 2. 1845",
    "book": "01735",
    "img": "b086",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Anna Shimiz",
    "detail": "ž · 60 let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1845,
    "date": "29. 12. 1845",
    "book": "01735",
    "img": "b089",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Jakob [priimek ~]",
    "detail": "m · ½ [~] let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1845,
    "date": "30. 4. 1845",
    "book": "01735",
    "img": "b087",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "hči Math. [priimek ~] (brez imena)",
    "detail": "ž · — let · todtgeboren",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1845,
    "date": "4. 2. 1845",
    "book": "01735",
    "img": "b086",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Matthias Jakofzhizh",
    "detail": "m · 58 let · Gedärmbrand",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1845,
    "date": "8. 11. 1845",
    "book": "01735",
    "img": "b089",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 60 let · Gallenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1845,
    "date": "8. 6. 1845",
    "book": "01735",
    "img": "b087",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Ignaz [priimek ~]",
    "detail": "m · 3 mes. let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1845,
    "date": "8. 8. 1845",
    "book": "01735",
    "img": "b088",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 1 let · [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "m",
    "y": 1845,
    "date": "13. 6. 1845",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "11"
    ],
    "title": "Nicolaus Peter Vranešič [~] (11, 35) — Anna Ferdič (Sastava [~] 10, 26, vdova)",
    "detail": "ženin h. 11",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "m",
    "y": 1845,
    "date": "16. 6. 1845",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "14"
    ],
    "title": "Martin Šutl [~] (14, 24) — Anna Bajuk [~] (Primostek 2, 25)",
    "detail": "ženin h. 14",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "m",
    "y": 1845,
    "date": "21. 7. 1845",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "3",
      "64"
    ],
    "title": "Georg [~] (64, 47, vdovec) — Maria Oswald [~] (Griblje 3, 22) — znotraj Gribelj",
    "detail": "ženin h. 64 · nevesta h. 3",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "m",
    "y": 1845,
    "date": "27. 2. 1845 [~]",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "7"
    ],
    "title": "Miko Brodarih [~] (7, 27) — Anna Starošinič (Krasinec 12, 18)",
    "detail": "ženin h. 7",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1845,
    "date": "27. 2. 1845 [~]",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "12"
    ],
    "title": "Peter Tašič [~] (12, 21) — Maria Starošinič (Krasinec 12, 21)",
    "detail": "ženin h. 12",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1845,
    "date": "29. 6. 1845",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "60"
    ],
    "title": "Jakob Tomašinčič [~] (60, 48) — Katharina Zhernich [~] (Krasinec 11, 36)",
    "detail": "ženin h. 60",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "m",
    "y": 1845,
    "date": "29. 6. 1845",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "35"
    ],
    "title": "Joh. Zhernik [~] (Krasinec 11, 19) — Dorothea Filak (Griblje 35, 19) — nevesta iz Gribelj",
    "detail": "nevesta h. 35",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "m",
    "y": 1845,
    "date": "29. 6. 1845",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "28"
    ],
    "title": "Johann Stegina [~] (28, 25) — Katharina Pesdirz (Krasinec 2, 17)",
    "detail": "ženin h. 28",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "m",
    "y": 1845,
    "date": "29. 6. 1845",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "27"
    ],
    "title": "Mathias Stegina [~] (27, 23) — Katharina Nemanich (Priložje 25, 24)",
    "detail": "ženin h. 27",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1846,
    "date": "1. 9. 1846",
    "book": "01730",
    "img": "b125",
    "house": "88",
    "hs": [
      "88"
    ],
    "title": "Michael",
    "detail": "oče: **Marcus Pedirz** · mati: Katharina [~] · botri: Mathias Milch, Dorothea Klobučar",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1846,
    "date": "11. 7. 1846",
    "book": "01730",
    "img": "b123",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Anna",
    "detail": "oče: Johann Krischan · mati: Anna Krischan · botri: Joseph [~], Katharina Klobučar",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1846,
    "date": "13. 9. 1846",
    "book": "01730",
    "img": "b125",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Katharina",
    "detail": "oče: Johann [~] · mati: Maria [~] · botri: **Marcus Pedirz**, [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1846,
    "date": "15. 11. 1846",
    "book": "01730",
    "img": "b127",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Nikolaus (nezakonski)",
    "detail": "oče: — (nezakonski) · mati: Katharina [~] · botri: [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1846,
    "date": "16. 11. 1846",
    "book": "01730",
    "img": "b127",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Nikolaus",
    "detail": "oče: Anton Šimic · mati: Anna Milch · botri: Mathias Stubler, Maria Urih",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1846,
    "date": "17. 9. 1846",
    "book": "01730",
    "img": "b125",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Anna",
    "detail": "oče: Martin [~] · mati: Katharina [~] · botri: [~], [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1846,
    "date": "18. 10. 1846",
    "book": "01730",
    "img": "b126",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Lukas (nezakonski)",
    "detail": "oče: — (nezakonski) · mati: Anna [~] · botri: Georg [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1846,
    "date": "18. 3. 1846",
    "book": "01730",
    "img": "b121",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Georg",
    "detail": "oče: Mathias [~] · mati: Maria [~] · botri: Nicolaus Milch, [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1846,
    "date": "18. 7. 1846",
    "book": "01730",
    "img": "b124",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Anna",
    "detail": "oče: Michael Husič · mati: Katharina Krischan · botri: **Mathias Pedirz**, Maria Deklič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1846,
    "date": "19. 6. 1846",
    "book": "01730",
    "img": "b123",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Anna",
    "detail": "oče: Johann Strucelj · mati: Katharina Agnič · botri: Michael [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1846,
    "date": "20. 11. 1846",
    "book": "01730",
    "img": "b127",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias [~] · mati: Maria [~] · botri: Mathias [~], [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1846,
    "date": "22. 1. 1846",
    "book": "01730",
    "img": "b118",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Georg",
    "detail": "oče: Johann Jakoščič · mati: Anna Dragoš · botri: Johann [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1846,
    "date": "24. 1. 1846",
    "book": "01730",
    "img": "b119",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria",
    "detail": "oče: Georg Ludwig · mati: Maria [~] · botri: [~], [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1846,
    "date": "24. 12. 1846",
    "book": "01730",
    "img": "b129",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Johann",
    "detail": "oče: Georg Šimic · mati: Katharina Pošek · botri: Johann [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1846,
    "date": "28. 12. 1846",
    "book": "01730",
    "img": "b130",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Kaspar (nezakonski) [~]",
    "detail": "oče: — (nezakonski) · mati: Anna Leljak · botri: Jakob [~], Anna [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1846,
    "date": "3. 2. 1846",
    "book": "01730",
    "img": "b119",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Dorothea",
    "detail": "oče: Mathias Klobučar · mati: Katharina Jakoščič · botri: Andreas Pedirz, Anna Pošek",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1846,
    "date": "3. 3. 1846",
    "book": "01730",
    "img": "b121",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Anna",
    "detail": "oče: Marcus Vuk · mati: Maria Starošinič · botri: **Mathias Pedirz**, Anna Pošek",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1846,
    "date": "31. 5. 1846",
    "book": "01730",
    "img": "b122",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Maria in Anna (dvojčici)",
    "detail": "oče: Michael Jakoščič · mati: Barbara [~] · botri: Johann Jakoščič, [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1846,
    "date": "31. 8. 1846",
    "book": "01730",
    "img": "b124",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Josepha",
    "detail": "oče: Hijeronimus von Thianich · mati: Anna Strauss · botri: Georg [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1846,
    "date": "4. 10. 1846",
    "book": "01730",
    "img": "b126",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Maria",
    "detail": "oče: Johann Bull · mati: Margaretha [~] · botri: Peter Šimic, Anna Milch",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1846,
    "date": "6. 1. 1846",
    "book": "01730",
    "img": "b118",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Filak · mati: Anna Gregorič · botri: Mathias [~], [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1846,
    "date": "6. 10. 1846",
    "book": "01730",
    "img": "b126",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Maria",
    "detail": "oče: Michael Jurajščič · mati: Maria [~] · botri: Mathias Milch, Anna Pedirz",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1846,
    "date": "7. 11. 1846",
    "book": "01730",
    "img": "b127",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Anna",
    "detail": "oče: Mathias **Šimic** · mati: Anna Jaklevič · botri: Mathias Milch, Barbara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1846,
    "date": "8. 12. 1846",
    "book": "01730",
    "img": "b128",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Anna",
    "detail": "oče: Martin Filak · mati: Anna Strauß · botri: **Mathias Pedirz** [~], [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1846,
    "date": "8. 12. 1846",
    "book": "01730",
    "img": "b129",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Maria",
    "detail": "oče: Mathias [~] · mati: Margaretha [~] · botri: **Michael Pedirz**, Maria Starašinič",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1846,
    "date": "10. 5. 1846",
    "book": "01735",
    "img": "b091",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Nikolaus Pedvirz",
    "detail": "m · ½ let · Zehrfieber [~]; v viru »Niklas Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1846,
    "date": "11. 7. 1846",
    "book": "01735",
    "img": "b092",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Peter [priimek ~]",
    "detail": "m · 1½ let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1846,
    "date": "12. 5. 1846",
    "book": "01735",
    "img": "b091",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Barbara Jakofzhizh [~]",
    "detail": "ž · 24 let · Kindbettfieber [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1846,
    "date": "13. 4. 1846",
    "book": "01735",
    "img": "b090",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Mihael [priimek ~]",
    "detail": "m · 2½ let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1846,
    "date": "15. 5. 1846",
    "book": "01735",
    "img": "b091",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Matthias [priimek ~]",
    "detail": "m · 60 let · Schlagfluss [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1846,
    "date": "15. 7. 1846",
    "book": "01735",
    "img": "b092",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 6 let · [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1846,
    "date": "15. 8. 1846",
    "book": "01735",
    "img": "b092",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "[ime ~]",
    "detail": "[~] · 37 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1846,
    "date": "15. 8. 1846",
    "book": "01735",
    "img": "b093",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "[ime ~]",
    "detail": "m · 66 let · Febris spasmodica [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1846,
    "date": "17. 8. 1846",
    "book": "01735",
    "img": "b093",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 19 let · Schlagfluss [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1846,
    "date": "18. 3. 1846",
    "book": "01735",
    "img": "b090",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 3½ let · Lungenauszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1846,
    "date": "19. 10. 1846",
    "book": "01735",
    "img": "b094",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Lukas [priimek ~]",
    "detail": "m · nekaj ur let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1846,
    "date": "20. 5. 1846",
    "book": "01735",
    "img": "b091",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Joseph [priimek ~]",
    "detail": "m · [~] let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1846,
    "date": "21. 4. 1846",
    "book": "01735",
    "img": "b090",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 4 let · Keuchhusten [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1846,
    "date": "22. 12. 1846",
    "book": "01735",
    "img": "b095",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 53 let · [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1846,
    "date": "22. 12. 1846",
    "book": "01735",
    "img": "b095",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Matthias [priimek ~]",
    "detail": "m · 68 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1846,
    "date": "23. 5. 1846",
    "book": "01735",
    "img": "b091",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 2 dni let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1846,
    "date": "24. 1. 1846",
    "book": "01735",
    "img": "b090",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 43 let · Brustkrebs [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1846,
    "date": "24. 7. 1846",
    "book": "01735",
    "img": "b092",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Maria Pedvirz",
    "detail": "ž · 34 let · Ruhr [~]; v viru »Maria Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1846,
    "date": "25. 10. 1846",
    "book": "01735",
    "img": "b094",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Maria Pedvirz",
    "detail": "ž · 31 let · Nervenfieber [~]; v viru »Maria Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1846,
    "date": "25. 6. 1846",
    "book": "01735",
    "img": "b092",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · ½ let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1846,
    "date": "29. 7. 1846",
    "book": "01735",
    "img": "b092",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Maria Krishan",
    "detail": "ž · 1¾ let · Keuchhusten [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1846,
    "date": "3. 1. 1846",
    "book": "01735",
    "img": "b089",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Dorothea [priimek ~]",
    "detail": "ž · 28 let · Lungenbrand [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1846,
    "date": "4. 11. 1846",
    "book": "01735",
    "img": "b094",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "sin [oče ~] (brez imena)",
    "detail": "m · — let · todtgeboren",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1846,
    "date": "5. 7. 1846",
    "book": "01735",
    "img": "b092",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 5 dni let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1846,
    "date": "6. 10. 1846",
    "book": "01735",
    "img": "b093",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 2 let · Bauchfell-[~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1846,
    "date": "7. 4. 1846",
    "book": "01735",
    "img": "b090",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 24 let · Magenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "m",
    "y": 1846,
    "date": "14. 6. 1846",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "37"
    ],
    "title": "Mathias Plut (37, 26) — Anna Marentič (Gradac [~] 14, 23)",
    "detail": "ženin h. 37",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "m",
    "y": 1846,
    "date": "20. 3. 1846",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "61",
      "73"
    ],
    "title": "Johann Kraševec [~] (61, 44) — Maria [~] (Griblje 73, 25) — znotraj Gribelj",
    "detail": "ženin h. 61 · nevesta h. 73",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "m",
    "y": 1846,
    "date": "20. 8. 1846",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "8"
    ],
    "title": "Markus [~] (8, 29) — Anna Galovič [~] (13, 20) — znotraj Gribelj [~]",
    "detail": "ženin h. 8",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "m",
    "y": 1846,
    "date": "22. 2. 1846",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "36"
    ],
    "title": "Johann Zinich [~] (Griblje 36, 29) — Maria [~] (Gradac [~] 2, 19)",
    "detail": "ženin h. 36",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1846,
    "date": "23. 11. 1846",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "8"
    ],
    "title": "Misael [~] (8, 26) — Katharina [~] (Perlicha [~] 6, 21)",
    "detail": "ženin h. 8",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1846,
    "date": "23. 2. 1846",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "16"
    ],
    "title": "Mathias Škubec [~] (16, 17) — Maria Pribec [~] (Dolenja vas [~] 42, 31)",
    "detail": "ženin h. 16",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1846,
    "date": "25. 1. 1846",
    "book": "",
    "img": "",
    "house": "",
    "hs": [],
    "title": "Martin [~] (41) — Anna Galovič [~] (Gradac [~] 13, 34)",
    "detail": "",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1846,
    "date": "26. 3. 1846",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "56"
    ],
    "title": "Mathias Vunderl [~] (56, 47, vdovec) — Margareta [~] (Gradac 3, 40)",
    "detail": "ženin h. 56",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "m",
    "y": 1846,
    "date": "27. 5. 1846",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "30"
    ],
    "title": "Georg Lužan [~] (30, vdovec) — Katharina [~] (Krasinec 12, 24)",
    "detail": "ženin h. 30",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "m",
    "y": 1846,
    "date": "3. 5. 1846",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "67",
      "75"
    ],
    "title": "[~] (75, 30) — Agnes Martinčič [~] (Griblje 67, 27) — znotraj Gribelj",
    "detail": "ženin h. 75 · nevesta h. 67",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "m",
    "y": 1846,
    "date": "8. 8. 1846",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "52"
    ],
    "title": "Mathias [~] (52, 39) — Katharina Pesdirz [~] (Gradac [~] 27, 20)",
    "detail": "ženin h. 52",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1847,
    "date": "10. 2. 1847",
    "book": "01730",
    "img": "b132",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Katharina",
    "detail": "oče: Andreas Jakoščič · mati: Maria Krischan · botri: Georg Jakoščič, Barbara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1847,
    "date": "12. 10. 1847",
    "book": "01730",
    "img": "b138",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Thomas",
    "detail": "oče: Jakob [~] · mati: Maria [~] · botri: Georg [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1847,
    "date": "13. 3. 1847",
    "book": "01730",
    "img": "b133",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Maria",
    "detail": "oče: Joseph Plut · mati: Maria [~] · botri: Joseph [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1847,
    "date": "14. 10. 1847",
    "book": "01730",
    "img": "b138",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Mathias",
    "detail": "oče: Georg Pedirz · mati: Katharina [~] · botri: Mathias Pedirz, Maria Pedirz",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1847,
    "date": "14. 3. 1847",
    "book": "01730",
    "img": "b133",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Maria",
    "detail": "oče: **Markus Pedirz** · mati: Anna [~] · botri: Michael [~], Katharina Pedirz",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1847,
    "date": "15. 11. 1847",
    "book": "01730",
    "img": "b140",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Katharina",
    "detail": "oče: Johann [~] · mati: Katharina [~] · botri: Joseph **Plat**, Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1847,
    "date": "15. 12. 1847",
    "book": "01730",
    "img": "b141",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Katharina",
    "detail": "oče: Johann Krischan · mati: Anna Filak · botri: Johann [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1847,
    "date": "15. 2. 1847",
    "book": "01730",
    "img": "b132",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Markus",
    "detail": "oče: Martin Husič · mati: Maria Stubler · botri: Mathias [~], Anna [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1847,
    "date": "15. 5. 1847",
    "book": "01730",
    "img": "b134",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Anton",
    "detail": "oče: Johann [~] · mati: Anna Pedirz · botri: Mathias Šunič, Maria Jakoščič",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1847,
    "date": "16. 8. 1847",
    "book": "01730",
    "img": "b137",
    "house": "",
    "hs": [],
    "title": "Johann",
    "detail": "oče: Georg Stubler · mati: Anna Stubler · botri: Johann [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1847,
    "date": "17. 7. 1847",
    "book": "01730",
    "img": "b136",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Anna",
    "detail": "oče: Lorenz [~] · mati: Agnes Strauß · botri: Johann [~], [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1847,
    "date": "19. 10. 1847",
    "book": "01730",
    "img": "b138",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Johann",
    "detail": "oče: Joseph [~] · mati: Anna [~] · botri: Jakob [~], Katharina Štrucelj",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1847,
    "date": "2. 3. 1847",
    "book": "01730",
    "img": "b132",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria (nezakonska)",
    "detail": "oče: — (nezakonski) · mati: Antonia Novak · botri: Mathias [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1847,
    "date": "20. 5. 1847",
    "book": "01730",
    "img": "b134",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Anton",
    "detail": "oče: Martin Rogančič · mati: Katharina [~] · botri: Georg [~], [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1847,
    "date": "21. 10. 1847",
    "book": "01730",
    "img": "b138",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Nikolaus",
    "detail": "oče: Nicolaus Milch · mati: Katharina [~] · botri: Anton [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1847,
    "date": "21. 4. 1847",
    "book": "01730",
    "img": "b134",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Georg (pripis: †14. 8. 1925)",
    "detail": "oče: Georg Lustik · mati: Katharina Puja · botri: Joseph Švab, Katharina Novak",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1847,
    "date": "21. 6. 1847",
    "book": "01730",
    "img": "b135",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Milch · mati: Margaretha Ludwig · botri: **Markus Pedirz**, Anna Ruban",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1847,
    "date": "25. 1. 1847",
    "book": "01730",
    "img": "b131",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Mathias",
    "detail": "oče: Anton Pštirč · mati: Maria Filak · botri: **Marcus Pedirz**, Maria Krischan",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1847,
    "date": "25. 12. 1847",
    "book": "01730",
    "img": "b142",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Johann",
    "detail": "oče: Michael [~] · mati: Maria [~] · botri: Johann [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1847,
    "date": "27. 11. 1847",
    "book": "01730",
    "img": "b141",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Johann",
    "detail": "oče: Mathias **Šimic** · mati: Katharina **Pedirz** · botri: Johann **Plat**, Aloysia [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1847,
    "date": "27. 8. 1847",
    "book": "01730",
    "img": "b137",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Mathias",
    "detail": "oče: Markus Krischan · mati: Maria [~] · botri: Mathias Klobučar, Katharina Pošek",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1847,
    "date": "28. 12. 1847",
    "book": "01730",
    "img": "b142",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Maria",
    "detail": "oče: Nicolaus [~] · mati: Maria [~] · botri: Mathias Novak, Maria [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1847,
    "date": "29. 10. 1847",
    "book": "01730",
    "img": "b138",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Katharina",
    "detail": "oče: Johann Jakoščič · mati: Anna Dragoš · botri: Johann [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1847,
    "date": "3. 6. 1847",
    "book": "01730",
    "img": "b135",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Maria",
    "detail": "oče: Markus [~] · mati: Anna [~] · botri: Anton [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1847,
    "date": "7. 2. 1847",
    "book": "01730",
    "img": "b131",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Katharina",
    "detail": "oče: **Marcus Pedirz** · mati: Katharina [~] · botri: Johann [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1847,
    "date": "7. 7. 1847",
    "book": "01730",
    "img": "b135",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Ludwig · mati: Katharina Pošek · botri: Markus Jakoščič, Maria Stubler",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1847,
    "date": "8. 12. 1847",
    "book": "01730",
    "img": "b141",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Agnes",
    "detail": "oče: Markus Simonič · mati: Maria [~] · botri: Jakob [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1847,
    "date": "1. 1. 1847",
    "book": "01735",
    "img": "b095",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Jakob [priimek ~]",
    "detail": "m · 8 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1847,
    "date": "10. 9. 1847",
    "book": "01735",
    "img": "b100",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 12 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1847,
    "date": "11. 4. 1847",
    "book": "01735",
    "img": "b098",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Martin [priimek ~]",
    "detail": "m · 62 let · [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1847,
    "date": "12. 11. 1847",
    "book": "01735",
    "img": "b100",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 52 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1847,
    "date": "12. 2. 1847",
    "book": "01735",
    "img": "b096",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 6 let · [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1847,
    "date": "15. 3. 1847",
    "book": "01735",
    "img": "b098",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 24 ur let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1847,
    "date": "16. 4. 1847",
    "book": "01735",
    "img": "b098",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 43 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1847,
    "date": "17. 10. 1847",
    "book": "01735",
    "img": "b100",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 37 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1847,
    "date": "18. 11. 1847",
    "book": "01735",
    "img": "b100",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 42 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1847,
    "date": "18. 9. 1847",
    "book": "01735",
    "img": "b100",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Mihael [priimek ~]",
    "detail": "m · 1 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1847,
    "date": "1847",
    "book": "01735",
    "img": "b096",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 2½ let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": null
  },
  {
    "s": "d",
    "y": 1847,
    "date": "1847",
    "book": "01735",
    "img": "b096",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Joseph [priimek ~]",
    "detail": "m · 4½ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": null
  },
  {
    "s": "d",
    "y": 1847,
    "date": "1847",
    "book": "01735",
    "img": "b100",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 70 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": null
  },
  {
    "s": "d",
    "y": 1847,
    "date": "19. 1. 1847",
    "book": "01735",
    "img": "b096",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 4½ let · Entzündung [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1847,
    "date": "20. 5. 1847",
    "book": "01735",
    "img": "b099",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Dorothea [priimek ~]",
    "detail": "ž · 49 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1847,
    "date": "21. 6. 1847",
    "book": "01735",
    "img": "b099",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Maria Jakofzhizh [~]",
    "detail": "ž · 1 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1847,
    "date": "22. 4. 1847",
    "book": "01735",
    "img": "b098",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · ¾ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1847,
    "date": "23. 12. 1847",
    "book": "01735",
    "img": "b101",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "[ime ~]",
    "detail": "ž · 5 [~] let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1847,
    "date": "23. 8. 1847",
    "book": "01735",
    "img": "b099",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 14 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1847,
    "date": "24. 7. 1847",
    "book": "01735",
    "img": "b099",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Matthias [priimek ~]",
    "detail": "m · 1 let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1847,
    "date": "25. 2. 1847",
    "book": "01735",
    "img": "b097",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 24 let · Kindbettfieber [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1847,
    "date": "25. 8. 1847",
    "book": "01735",
    "img": "b099",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Barbara [priimek ~]",
    "detail": "ž · 14 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1847,
    "date": "3. 5. 1847",
    "book": "01735",
    "img": "b098",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Andreas [priimek ~]",
    "detail": "m · 39 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1847,
    "date": "3. 5. 1847",
    "book": "01735",
    "img": "b098",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 78 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1847,
    "date": "30. 9. 1847",
    "book": "01735",
    "img": "b100",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 41 let · [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1847,
    "date": "5. 3. 1847",
    "book": "01735",
    "img": "b097",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 1 dan let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1847,
    "date": "6. 1. 1847",
    "book": "01735",
    "img": "b095",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 53 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1847,
    "date": "6. 4. 1847",
    "book": "01735",
    "img": "b098",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Peter [priimek ~]",
    "detail": "m · 65 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1847,
    "date": "7. 3. 1847",
    "book": "01735",
    "img": "b097",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Dorothea [priimek ~]",
    "detail": "ž · 61 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1847,
    "date": "8. 9. 1847",
    "book": "01735",
    "img": "b100",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 19 let · Kindbettfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1847,
    "date": "9. 6. 1847",
    "book": "01735",
    "img": "b099",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "[ime ~]",
    "detail": "[~] · 58 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "m",
    "y": 1847,
    "date": "10. 2. 1847",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "2"
    ],
    "title": "Johann [~] (2, 39) — Katharina Pesdirz (Krasinec 28, 24, vdova)",
    "detail": "ženin h. 2",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1847,
    "date": "10. 2. 1847",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "6"
    ],
    "title": "Peter Gzubni [~] (6, 21) — Maria [~] (Gradac [~] 17, 19) — znotraj Gribelj [~]",
    "detail": "ženin h. 6",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1847,
    "date": "14. 2. 1847",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "32"
    ],
    "title": "Jusip Valenta [~] (32, 20) — Maria Luštig [~] (Aloster [~] 38, 19)",
    "detail": "ženin h. 32",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1847,
    "date": "14. 2. 1847",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "4"
    ],
    "title": "Niklas Milč [~] (4, 26) — Barbara Horvay [~] (Primostek 19, 24)",
    "detail": "ženin h. 4",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1847,
    "date": "19. 5. 1847",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "21",
      "75"
    ],
    "title": "Johann [~] (21, 28) — Barbara Dervy [~] (Griblje 75, 19) — znotraj Gribelj",
    "detail": "ženin h. 21 · nevesta h. 75",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "m",
    "y": 1847,
    "date": "2. 2. 1847",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "28"
    ],
    "title": "Mathias Tomaž [~] (28, 28) — Margaretha Steurer [~] (Gradac [~] 25, 24)",
    "detail": "ženin h. 28",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1847,
    "date": "3. 2. 1847",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "21"
    ],
    "title": "Mathias [~] (21, 18) — Anna Mallešič [~] (Gradac 21, 21)",
    "detail": "ženin h. 21",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1847,
    "date": "5. 2. 1847",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "35"
    ],
    "title": "Martin Vojinč [~] (35, 20) — Katharina Horvay [~] (Bošt [~] 3, 19)",
    "detail": "ženin h. 35",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1847,
    "date": "5. 2. 1847",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "2"
    ],
    "title": "Mathias Novak (2, 20) — Katharina [~] (Otok 18, 20)",
    "detail": "ženin h. 2",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1847,
    "date": "5. 2. 1847",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "16"
    ],
    "title": "Misael Novak (16, 35) — Barbara [~] (Oblok [~] 17, 23)",
    "detail": "ženin h. 16",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1847,
    "date": "6. 10. 1847",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "31",
      "34"
    ],
    "title": "Joseph [~] (34, 30) — Maria Moltinger [~] (Griblje 31, 23) — znotraj Gribelj",
    "detail": "ženin h. 34 · nevesta h. 31",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "m",
    "y": 1847,
    "date": "6. 2. 1847",
    "book": "",
    "img": "",
    "house": "",
    "hs": [],
    "title": "Georg Plut [~] (37) — Anna Hanig [~] (Primostek [~] 19, 30)",
    "detail": "",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1848,
    "date": "1. 10. 1848",
    "book": "01731",
    "img": "b006",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Michael",
    "detail": "oče: Jakob Klobučar · mati: [~] Kovač [~] · botri: Joseph Kovač, Regina [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1848,
    "date": "1. 11. 1848",
    "book": "01731",
    "img": "b007",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Johann",
    "detail": "oče: Anton Jakoščič · mati: Anna Štegina · botri: Georg Jakoščič, Anna Jakoščič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1848,
    "date": "10. 1. 1848",
    "book": "01731",
    "img": "b003",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Maria",
    "detail": "oče: Joseph Šimic · mati: Maria Jakoščič · botri: Johann Krischan, Maria [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1848,
    "date": "11. 1. 1848",
    "book": "01731",
    "img": "b003",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Maria",
    "detail": "oče: Jakob Ruban · mati: Maria Leljak · botri: Jakob Klobučar, Anna [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1848,
    "date": "11. 9. 1848",
    "book": "01731",
    "img": "b006",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Michael",
    "detail": "oče: Anton Jakoščič · mati: Maria Krischan · botri: Georg Švenig, Katharina Dragoš",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1848,
    "date": "12. 11. 1848",
    "book": "01731",
    "img": "b007",
    "house": "78",
    "hs": [
      "78"
    ],
    "title": "Katharina",
    "detail": "oče: Markus Jakoščič · mati: Katharina Pošek · botri: Johann [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1848,
    "date": "13. 2. 1848",
    "book": "01731",
    "img": "b003",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Katharina",
    "detail": "oče: **Mathias Pedirz** · mati: Maria Husič · botri: Mathias [~], Barbara Jakoščič",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1848,
    "date": "16. 10. 1848",
    "book": "01731",
    "img": "b006",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Maria",
    "detail": "oče: Markus [~] · mati: Katharina [~] · botri: Mathias Milch, Dorothea Klobučar",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1848,
    "date": "17. 2. 1848",
    "book": "01731",
    "img": "b003",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Mathias",
    "detail": "oče: Markus Mihelič · mati: Katharina Mihelič · botri: Georg [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1848,
    "date": "20. 11. 1848",
    "book": "01731",
    "img": "b007",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Nikolaus",
    "detail": "oče: **Markus Pedirz** · mati: Anna Jakoščič · botri: Nikolaus Milch, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1848,
    "date": "21. 5. 1848",
    "book": "01731",
    "img": "b005",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Georg",
    "detail": "oče: **Johann Pedirz** · mati: Maria Lerinc · botri: **Georg Pedirz**, Dorothea Klobučar",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1848,
    "date": "24. 1. 1848",
    "book": "01731",
    "img": "b003",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Klobučar · mati: Maria Šulbe · botri: Georg [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1848,
    "date": "24. 11. 1848",
    "book": "01731",
    "img": "b007",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Agnes",
    "detail": "oče: Hieronymus von Thianich · mati: Anna Strauss · botri: Joseph [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1848,
    "date": "24. 6. 1848",
    "book": "01731",
    "img": "b005",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Mathias",
    "detail": "oče: Johann Lirič · mati: Maria Klobučar · botri: Mathias Krischan, Maria Pedirz",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1848,
    "date": "25. 11. 1848",
    "book": "01731",
    "img": "b007",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Nikolaus",
    "detail": "oče: Georg Jakoščič · mati: Anna Husič · botri: Anton Jakoščič, Anna [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1848,
    "date": "28. 1. 1848",
    "book": "01731",
    "img": "b003",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Katharina",
    "detail": "oče: Jakob Anders · mati: Anna [~] · botri: Johann Krischan, Margaretha Milch",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1848,
    "date": "28. 5. 1848",
    "book": "01731",
    "img": "b005",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Maria",
    "detail": "oče: Johann Pošek · mati: Barbara Dragoš · botri: Mathias Milch, Eva [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1848,
    "date": "3. 1. 1848",
    "book": "01731",
    "img": "b003",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Katharina",
    "detail": "oče: Georg Šulbe · mati: Maria Švenig · botri: Markus Jakoščič, Maria [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1848,
    "date": "3. 1. 1848",
    "book": "01731",
    "img": "b003",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Mathias",
    "detail": "oče: Peter Klobučar · mati: Dorothea Dragoš · botri: Joseph [~], Katharina Pošek",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1848,
    "date": "3. 4. 1848",
    "book": "01731",
    "img": "b004",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Georg",
    "detail": "oče: Anton Šimic · mati: Anna Milch · botri: Mathias Klobučar, Maria Strauß",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1848,
    "date": "5. 5. 1848",
    "book": "01731",
    "img": "b004",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Dorothea",
    "detail": "oče: Nikolaus Krischan · mati: Katharina Filak · botri: Mathias [~], Maria Milch",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1848,
    "date": "5. 9. 1848",
    "book": "01731",
    "img": "b006",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Katharina",
    "detail": "oče: Georg [~] · mati: Helena [~] · botri: Anton [~], Anna [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1848,
    "date": "8. 6. 1848",
    "book": "01731",
    "img": "b005",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Klobučar · mati: Katharina Jakoščič · botri: Mathias Pošek, **Anna Pedirz**",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1848,
    "date": "9. 2. 1848",
    "book": "01731",
    "img": "b003",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Mathias",
    "detail": "oče: Peter Novak · mati: Anna [~] · botri: Mathias Mamutič, Maria [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1848,
    "date": "9. 3. 1848",
    "book": "01731",
    "img": "b004",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias Novak · mati: Katharina [~] · botri: Mathias Mamutič, Maria Gregorič",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1848,
    "date": "9. 4. 1848",
    "book": "01731",
    "img": "b004",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Georg in Markus (dvojčka)",
    "detail": "oče: **Johann Pedirz** · mati: Maria Jakoščič · botri: Johann Klobučar, Maria Šulbe",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1848,
    "date": "9. 4. 1848",
    "book": "01731",
    "img": "b004",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Markus",
    "detail": "oče: Georg [~] · mati: Anna Tonc · botri: Michael Pedirz, Eva Milch",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1848,
    "date": "9. 5. 1848",
    "book": "01731",
    "img": "b004",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Johann",
    "detail": "oče: Mathias [~] · mati: Maria Jakoščič · botri: Nikolaus Gregorič, Katharina Mihalič",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1848,
    "date": "9. 6. 1848",
    "book": "01731",
    "img": "b005",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Anna",
    "detail": "oče: **Johann Pedirz** · mati: Anna Pošek · botri: Mathias Schwab, Maria Šimic",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1848,
    "date": "9. 9. 1848",
    "book": "01731",
    "img": "b006",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Michael",
    "detail": "oče: Georg Jakoščič · mati: Barbara Jakoščič · botri: Markus Jakoščič, Anna Mihalič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1848,
    "date": "1. 12. 1848",
    "book": "01735",
    "img": "b104",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 7 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1848,
    "date": "1. 5. 1848",
    "book": "01735",
    "img": "b102",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 34 let · [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1848,
    "date": "1. 5. 1848",
    "book": "01735",
    "img": "b102",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Markus Pedvirz [~]",
    "detail": "m · 2 ted. let · Schwäche [~]; v viru »Markus Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1848,
    "date": "10. 5. 1848",
    "book": "01735",
    "img": "b102",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Georg Pedvirz [~]",
    "detail": "m · ½ [~] let · Schwäche [~]; v viru »Georg Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1848,
    "date": "12. 6. 1848",
    "book": "01735",
    "img": "b103",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · ¼ let · [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1848,
    "date": "13. 2. 1848",
    "book": "01735",
    "img": "b101",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 44 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1848,
    "date": "14. 9. 1848",
    "book": "01735",
    "img": "b104",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 6 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1848,
    "date": "16. 5. 1848",
    "book": "01735",
    "img": "b102",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 67 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1848,
    "date": "18. 2. 1848",
    "book": "01735",
    "img": "b101",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 54 let · [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1848,
    "date": "18. 2. 1848",
    "book": "01735",
    "img": "b102",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "hči N. Michala [~] (brez imena)",
    "detail": "ž · — let · todtgeboren",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1848,
    "date": "19. 1. 1848",
    "book": "01735",
    "img": "b101",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "[ime ~]",
    "detail": "[~] · 2 mes. let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1848,
    "date": "19. 5. 1848",
    "book": "01735",
    "img": "b102",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Margareta [priimek ~]",
    "detail": "ž · 1 [~] let · Scharlach [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1848,
    "date": "21. 8. 1848",
    "book": "01735",
    "img": "b103",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 22 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1848,
    "date": "22. 1. 1848",
    "book": "01735",
    "img": "b101",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 67 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1848,
    "date": "24. 11. 1848",
    "book": "01735",
    "img": "b104",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 65 let · [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1848,
    "date": "26. 8. 1848",
    "book": "01735",
    "img": "b103",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 2½ let · [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1848,
    "date": "27. 1. 1848",
    "book": "01735",
    "img": "b101",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 34 let · [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1848,
    "date": "29. 5. 1848",
    "book": "01735",
    "img": "b103",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 3 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1848,
    "date": "29. 6. 1848",
    "book": "01735",
    "img": "b103",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 46 let · Apoplexie [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1848,
    "date": "29. 8. 1848",
    "book": "01735",
    "img": "b103",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 1 let · [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1848,
    "date": "3. 9. 1848",
    "book": "01735",
    "img": "b103",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Michel [priimek ~]",
    "detail": "m · 48 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1848,
    "date": "31. 12. 1848",
    "book": "01735",
    "img": "b104",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 31 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1848,
    "date": "5. 5. 1848",
    "book": "01735",
    "img": "b102",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 2 let · [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1848,
    "date": "5. 9. 1848",
    "book": "01735",
    "img": "b103",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · ½ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1848,
    "date": "6. 6. 1848",
    "book": "01735",
    "img": "b103",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · ½ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1848,
    "date": "6. 9. 1848",
    "book": "01735",
    "img": "b103",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Agnes [priimek ~]",
    "detail": "ž · ½ let · [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1848,
    "date": "7. 10. 1848",
    "book": "01735",
    "img": "b104",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Peter [priimek ~]",
    "detail": "m · 2 mes. let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1848,
    "date": "9. 10. 1848",
    "book": "01735",
    "img": "b104",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 43 let · Delirium tremens [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "m",
    "y": 1848,
    "date": "13. 11. 1848",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "20",
      "29"
    ],
    "title": "Georg [~] (29, 27) — Anna Pridrig (Griblje 20, 20) — znotraj Gribelj",
    "detail": "ženin h. 29 · nevesta h. 20",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1848,
    "date": "13. 11. 1848",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "10"
    ],
    "title": "Joseph Predrig [~] (10, 39) — Theresia [~] (Gradac [~] 33, 24)",
    "detail": "ženin h. 10",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1848,
    "date": "5. 3. 1848 [~]",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "12",
      "23"
    ],
    "title": "Martin [~] (12, 45, vdovec) — Maria Filak (Griblje 23, 29) — znotraj Gribelj",
    "detail": "ženin h. 12 · nevesta h. 23",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "m",
    "y": 1848,
    "date": "9. 2. 1848",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "3"
    ],
    "title": "Georg [~] (3, 21) — Maria [~] (Pobrežje [~] 22, 22)",
    "detail": "ženin h. 3",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1848,
    "date": "9. 2. 1848",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "36"
    ],
    "title": "Markus Krišan (36, 29, vdovec) — Anna [~] (Priložje 28, 24)",
    "detail": "ženin h. 36",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1848,
    "date": "9. 2. 1848",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "43"
    ],
    "title": "Markus [~] (43, 23) — Barbara [~] (Krasinec 42, 27)",
    "detail": "ženin h. 43",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1849,
    "date": "1. 9. 1849",
    "book": "01731",
    "img": "b013",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Peter (nezakonski)",
    "detail": "oče: — (nezakonski) · mati: Katharina Libong · botri: Georg Husič, Anna Stubler",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1849,
    "date": "11. 7. 1849",
    "book": "01731",
    "img": "b012",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Georg",
    "detail": "oče: Markus Urik · mati: Maria Tomašič · botri: **Markus Pedirz**, Barbara Pošek",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1849,
    "date": "11. 9. 1849",
    "book": "01731",
    "img": "b014",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Michael",
    "detail": "oče: — (nezakonski) · mati: Anna Leljak · botri: Mathias Švenig, Maria Mihalič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1849,
    "date": "13. 3. 1849",
    "book": "01731",
    "img": "b009",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Katharina",
    "detail": "oče: Nikolaus [~] · mati: Katharina Milch · botri: Peter Šimic, Katharina Filak",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1849,
    "date": "13. 7. 1849",
    "book": "01731",
    "img": "b012",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Anton",
    "detail": "oče: **Johann Pedirz** · mati: Maria Jakoščič · botri: Johann Klobučar, Maria Šulbe",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1849,
    "date": "14. 4. 1849",
    "book": "01731",
    "img": "b009",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Anna",
    "detail": "oče: Anton Jakoščič · mati: Katharina Jakoščič · botri: Anton [~], Margaretha Starašinič",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1849,
    "date": "14. 4. 1849",
    "book": "01731",
    "img": "b009",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "Markus in Georg (dvojčka)",
    "detail": "oče: Markus Lirič · mati: Dorothea Ludwig · botri: Georg [~], Eva Pošek",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1849,
    "date": "16. 12. 1849",
    "book": "01731",
    "img": "b016",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Georg",
    "detail": "oče: Mathias Šimic · mati: **Katharina Pedirz** · botri: **Johann Pedirz**, Katharina Dragoš",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1849,
    "date": "16. 5. 1849",
    "book": "01731",
    "img": "b010",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias Ludwig · mati: Katharina Pošek · botri: Markus Jakoščič, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1849,
    "date": "17. 10. 1849",
    "book": "01731",
    "img": "b014",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "N. Klobučar (mrtvorojen)",
    "detail": "oče: [~] Klobučar · mati: [~] · botri: — (mrtvorojen)",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1849,
    "date": "17. 11. 1849",
    "book": "01731",
    "img": "b015",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Anna",
    "detail": "oče: Michael Jurajščič · mati: Maria [~] · botri: Mathias Milch, **Anna Pedirz**",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1849,
    "date": "18. 4. 1849",
    "book": "01731",
    "img": "b009",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Anna",
    "detail": "oče: Markus Strauß · mati: Barbara [~] · botri: Mathias [~], Katharina **Padirz**",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1849,
    "date": "18. 6. 1849",
    "book": "01731",
    "img": "b011",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Anna",
    "detail": "oče: Johann Krischan · mati: Anna Paul · botri: Georg Jakoščič, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1849,
    "date": "2. 4. 1849",
    "book": "01731",
    "img": "b009",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Anna (nezakonska)",
    "detail": "oče: — (nezakonski) · mati: Barbara Lerinc · botri: Georg Šimic, Barbara [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1849,
    "date": "20. 11. 1849",
    "book": "01731",
    "img": "b016",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Maria",
    "detail": "oče: Anton Šimic · mati: Anna Milch · botri: Anton Klobučar, Maria Strauß",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1849,
    "date": "21. 12. 1849",
    "book": "01731",
    "img": "b016",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias [~] · mati: Maria [~] · botri: Mathias [~], Eva [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1849,
    "date": "24. 4. 1849",
    "book": "01731",
    "img": "b010",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Johann",
    "detail": "oče: Johann Krischan · mati: Anna Filak · botri: **Markus Padirz**, Eva Milch",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1849,
    "date": "24. 5. 1849",
    "book": "01731",
    "img": "b011",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Barbara",
    "detail": "oče: Markus Mihalič · mati: Anna [~] · botri: Mathias Novak, Eva [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1849,
    "date": "24. 5. 1849",
    "book": "01731",
    "img": "b011",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Margaretha",
    "detail": "oče: Mathias Tonc · mati: Margaretha [~] · botri: Johann Tomašič, Eva Milch",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1849,
    "date": "25. 1. 1849",
    "book": "01731",
    "img": "b008",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Gregor",
    "detail": "oče: Anton Tonc · mati: Maria Filak · botri: **Markus Pedirz**, Maria Krischan",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1849,
    "date": "25. 10. 1849",
    "book": "01731",
    "img": "b015",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Maria",
    "detail": "oče: Markus Krischan · mati: Anna [~] · botri: Mathias Klobučar, **Maria Pedirz**",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1849,
    "date": "25. 9. 1849",
    "book": "01731",
    "img": "b014",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Mathias",
    "detail": "oče: Martin Rogančič · mati: Katharina Leisig · botri: Jakob Klobučar, Eva [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1849,
    "date": "26. 1. 1849",
    "book": "01731",
    "img": "b008",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Anna",
    "detail": "oče: Michael Husič · mati: Katharina Krischan · botri: **Markus Pedirz**, Eva Milch",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1849,
    "date": "27. 1. 1849",
    "book": "01731",
    "img": "b008",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Joseph",
    "detail": "oče: Mathias Lustik · mati: Maria Gregorič · botri: Jakob Klobučar, Anna [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1849,
    "date": "27. 3. 1849",
    "book": "01731",
    "img": "b009",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Georg",
    "detail": "oče: Johann Paul · mati: Margaretha Jakoščič · botri: Mathias Pošek, Eva Milch",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1849,
    "date": "28. 9. 1849",
    "book": "01731",
    "img": "b014",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Barbara",
    "detail": "oče: Martin Plažič · mati: Katharina Šugelj · botri: Markus [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1849,
    "date": "29. 7. 1849",
    "book": "01731",
    "img": "b012",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Maria",
    "detail": "oče: — (nezakonski) · mati: Maria Šulbe · botri: Joseph **Pedirz**, Eva Jakoščič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1849,
    "date": "29. 8. 1849",
    "book": "01731",
    "img": "b013",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Barbara",
    "detail": "oče: Nikolaus Milch · mati: Margaretha Prodarič · botri: Jakob Ruban, Eva **Pedirz**",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1849,
    "date": "3. 9. 1849",
    "book": "01731",
    "img": "b013",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Michael",
    "detail": "oče: Johann Klobučar · mati: **Maria Pedirz** · botri: Mathias [~], Maria Pedirz",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1849,
    "date": "30. 5. 1849",
    "book": "01731",
    "img": "b011",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Markus in Anna (dvojčka)",
    "detail": "oče: Georg Pošek · mati: Maria Šunič · botri: Mathias Klobučar, Maria Milch",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1849,
    "date": "4. 1. 1849",
    "book": "01731",
    "img": "b008",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Katharina",
    "detail": "oče: Georg Šunič · mati: Katharina Pošek · botri: Anton Jakoščič, Katharina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1849,
    "date": "4. 9. 1849",
    "book": "01731",
    "img": "b013",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Mathias",
    "detail": "oče: Georg [~] · mati: Anna Milch · botri: Joseph [~], Katharina Jakoščič",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1849,
    "date": "5. 1. 1849",
    "book": "01731",
    "img": "b008",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Dorothea",
    "detail": "oče: Mathias Filak · mati: Anna Strauß · botri: Michael [~], Barbara [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1849,
    "date": "5. 2. 1849",
    "book": "01731",
    "img": "b008",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Mathias (nezakonski)",
    "detail": "oče: — (nezakonski) · mati: Maria [~] · botri: Martin Simonič, Anna Novak",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1849,
    "date": "7. 5. 1849",
    "book": "01731",
    "img": "b010",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Johann",
    "detail": "oče: Johann Jakoščič · mati: Anna Dragoš · botri: Michael Jakoščič, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1849,
    "date": "8. 11. 1849",
    "book": "01731",
    "img": "b015",
    "house": "69",
    "hs": [
      "69"
    ],
    "title": "Agnes",
    "detail": "oče: [~] · mati: Maria [~] · botri: Georg [~], Gertrud [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1849,
    "date": "9. 6. 1849",
    "book": "01731",
    "img": "b011",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Nikolaus",
    "detail": "oče: Johann Krischan · mati: Anna Krischan · botri: **Johann Pedirz**, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1849,
    "date": "1. 3. 1849",
    "book": "01735",
    "img": "b105",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Joseph [priimek ~]",
    "detail": "m · 74 let · Apoplexie [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1849,
    "date": "1. 7. 1849",
    "book": "01735",
    "img": "b108",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · ⅓ let · [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1849,
    "date": "10. 11. 1849",
    "book": "01735",
    "img": "b112",
    "house": "43 [~]",
    "hs": [],
    "title": "Maria [priimek ~]",
    "detail": "ž · 18 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1849,
    "date": "10. 6. 1849",
    "book": "01735",
    "img": "b107",
    "house": "32 [~]",
    "hs": [],
    "title": "Mathias [priimek ~]",
    "detail": "m · 3 let · Masern [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1849,
    "date": "10. 9. 1849",
    "book": "01735",
    "img": "b110",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 24 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1849,
    "date": "11. 5. 1849",
    "book": "01735",
    "img": "b106",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 4 let · Masern [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1849,
    "date": "12. 8. 1849",
    "book": "01735",
    "img": "b109",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Eva Pedvirz [~]",
    "detail": "ž · 1 let · Fraisen [~]; v viru »Eva Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1849,
    "date": "13. 6. 1849",
    "book": "01735",
    "img": "b108",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 2 dni let · [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1849,
    "date": "13. 6. 1849",
    "book": "01735",
    "img": "b107",
    "house": "34 [~]",
    "hs": [],
    "title": "Georg [priimek ~]",
    "detail": "m · 6 let · [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1849,
    "date": "14. 4. 1849",
    "book": "01735",
    "img": "b106",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 3 dni let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1849,
    "date": "14. 5. 1849",
    "book": "01735",
    "img": "b106",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 1½ let · [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1849,
    "date": "14. 5. 1849",
    "book": "01735",
    "img": "b106",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Stefan [priimek ~]",
    "detail": "m · 1¼ let · [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1849,
    "date": "14. 6. 1849",
    "book": "01735",
    "img": "b108",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Jakob [priimek ~]",
    "detail": "m · 3 dni let · [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1849,
    "date": "14. 9. 1849",
    "book": "01735",
    "img": "b110",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 6 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1849,
    "date": "15. 3. 1849",
    "book": "01735",
    "img": "b105",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · ¾ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1849,
    "date": "15. 5. 1849",
    "book": "01735",
    "img": "b107",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 2 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1849,
    "date": "16. 8. 1849",
    "book": "01735",
    "img": "b110",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Margareta [priimek ~]",
    "detail": "ž · 45 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1849,
    "date": "18. 10. 1849",
    "book": "01735",
    "img": "b111",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "N. Klobuzhar (brez imena)",
    "detail": "[~] · — let · todtgeboren",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1849,
    "date": "18. 10. 1849",
    "book": "01735",
    "img": "b111",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "[ime ~]",
    "detail": "ž · 29 let · Kindbettfieber [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1849,
    "date": "18. 5. 1849",
    "book": "01735",
    "img": "b107",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 2 let · [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1849,
    "date": "2. 6. 1849",
    "book": "01735",
    "img": "b107",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 2 let · [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1849,
    "date": "2. 7. 1849",
    "book": "01735",
    "img": "b108",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 2 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1849,
    "date": "2. 7. 1849",
    "book": "01735",
    "img": "b108",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 12 let · [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1849,
    "date": "2. 9. 1849",
    "book": "01735",
    "img": "b110",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Georg Pedvirz [~]",
    "detail": "m · 1 let · Nervenfieber [~]; v viru »Georg Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1849,
    "date": "20. 8. 1849",
    "book": "01735",
    "img": "b110",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 4 let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1849,
    "date": "22. 10. 1849",
    "book": "01735",
    "img": "b111",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Maria Pedvirz [~]",
    "detail": "ž · 75 let · Altersschwäche [~]; v viru »Maria Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1849,
    "date": "22. 9. 1849",
    "book": "01735",
    "img": "b110",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 9 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1849,
    "date": "24. 4. 1849",
    "book": "01735",
    "img": "b106",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · nekaj dni let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1849,
    "date": "24. 5. 1849",
    "book": "01735",
    "img": "b107",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · nekaj ur let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1849,
    "date": "24. 9. 1849",
    "book": "01735",
    "img": "b110",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 1½ let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1849,
    "date": "25. 5. 1849",
    "book": "01735",
    "img": "b107",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "[ime ~]",
    "detail": "[~] · 52 let · Masern [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1849,
    "date": "25. 6. 1849",
    "book": "01735",
    "img": "b108",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · ⅔ let · [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1849,
    "date": "25. 7. 1849",
    "book": "01735",
    "img": "b109",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Georg Pedvirz [~]",
    "detail": "m · 3 let · [~]; v viru »Georg Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1849,
    "date": "26. 12. 1849",
    "book": "01735",
    "img": "b112",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 67 let · Apoplexie [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1849,
    "date": "26. 5. 1849",
    "book": "01735",
    "img": "b107",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 7 let · [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1849,
    "date": "26. 7. 1849",
    "book": "01735",
    "img": "b109",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 1 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1849,
    "date": "28. 1. 1849",
    "book": "01735",
    "img": "b105",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Gregor [priimek ~]",
    "detail": "m · 3 dni let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1849,
    "date": "28. 11. 1849",
    "book": "01735",
    "img": "b112",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 46¾ let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1849,
    "date": "28. 12. 1849",
    "book": "01735",
    "img": "b112",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Agnes [priimek ~]",
    "detail": "ž · 1 dan let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1849,
    "date": "28. 5. 1849",
    "book": "01735",
    "img": "b107",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 1 let · [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1849,
    "date": "29. 9. 1849",
    "book": "01735",
    "img": "b111",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Michel [priimek ~]",
    "detail": "m · 1 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1849,
    "date": "3. 8. 1849",
    "book": "01735",
    "img": "b109",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 1½ let · [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1849,
    "date": "31. 10. 1849",
    "book": "01735",
    "img": "b112",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Margareta [priimek ~]",
    "detail": "ž · 40 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1849,
    "date": "4. 3. 1849",
    "book": "01735",
    "img": "b105",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Agnes [priimek ~]",
    "detail": "ž · 3 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1849,
    "date": "4. 9. 1849",
    "book": "01735",
    "img": "b110",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Mathias Pedvirz [~]",
    "detail": "m · 2 let · Masern [~]; v viru »Mathias Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1849,
    "date": "5. 9. 1849",
    "book": "01735",
    "img": "b110",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 8 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1849,
    "date": "6. 1. 1849",
    "book": "01735",
    "img": "b104",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 44 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1849,
    "date": "6. 7. 1849",
    "book": "01735",
    "img": "b108",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Johanna [priimek ~]",
    "detail": "ž · ½ let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1849,
    "date": "7. 5. 1849",
    "book": "01735",
    "img": "b106",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 31 let · Kindbettfieber [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1849,
    "date": "7. 6. 1849",
    "book": "01735",
    "img": "b107",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 65 let · [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1849,
    "date": "8. 10. 1849",
    "book": "01735",
    "img": "b111",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 30½ let · [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1849,
    "date": "8. 4. 1849",
    "book": "01735",
    "img": "b105",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 64 let · [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1849,
    "date": "8. 9. 1849",
    "book": "01735",
    "img": "b110",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 41 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "m",
    "y": 1849,
    "date": "14. 2. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "13",
      "7"
    ],
    "title": "Georg Jakoščič (13, 42) — Anna Jakoščič [~] (Griblje 7, 33, vdova) — znotraj Gribelj (preverjeno ob povečanem izrezu s46, P427)",
    "detail": "ženin h. 13 · nevesta h. 7",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1849,
    "date": "14. 2. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "19"
    ],
    "title": "Georg [~] (19, 20) — Katharina [~] (Krasinec 4, 20)",
    "detail": "ženin h. 19",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1849,
    "date": "14. 2. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "30"
    ],
    "title": "Georg [~] (30, 28) — Maria [~] (Krasinec 6, 36)",
    "detail": "ženin h. 30",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1849,
    "date": "14. 2. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "49",
      "63"
    ],
    "title": "Johann Krišan (63, 29, vdovec) — Maria Šinič [~] (Griblje 49, 22) — znotraj Gribelj (preverjeno ob povečanem izrezu s46, P427)",
    "detail": "ženin h. 63 · nevesta h. 49",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1849,
    "date": "14. 2. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "24",
      "64"
    ],
    "title": "Mathias Lužan [~] (24, 46, vdovec) — Katharina [~] (Griblje 64, 30) — znotraj Gribelj",
    "detail": "ženin h. 24 · nevesta h. 64",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1849,
    "date": "14. 2. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [],
    "title": "Misael [~] (19) — Katharina [~] (Gradac [~] 25, 17)",
    "detail": "",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1849,
    "date": "14. 2. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "19"
    ],
    "title": "Niklas Milč (19, 28, vdovec) — Barbara Vojinč [~] (Krasinec 35, 24)",
    "detail": "ženin h. 19",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1849,
    "date": "14. 2. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [],
    "title": "Niklas [~] (37) — Maria [~] (Krasinec 40, 19)",
    "detail": "",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1849,
    "date": "19. 6. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "22"
    ],
    "title": "Mathias Plut [~] (22, 38) — Maria [~] (Priložje 29, 21)",
    "detail": "ženin h. 22",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "m",
    "y": 1849,
    "date": "2. 5. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [],
    "title": "Mathias [~] (42) — Margaretha [~] (Krasinec 18, 46)",
    "detail": "",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "m",
    "y": 1849,
    "date": "28. 11. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "7"
    ],
    "title": "Georg [~] (7, 34) — Anna [~] (Gradac 29, 35)",
    "detail": "ženin h. 7",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1849,
    "date": "4. 11. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [],
    "title": "Johann Novak [~] (23) — Anna Mihelič (Gradac 10, 23)",
    "detail": "",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1849,
    "date": "4. 11. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "31",
      "34"
    ],
    "title": "Joseph [~] (34, 30) — Maria [~] (Griblje 31, 23) — znotraj Gribelj",
    "detail": "ženin h. 34 · nevesta h. 31",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1849,
    "date": "4. 11. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "29"
    ],
    "title": "Mathias [~] (29, 53, vdovec) — Anna Krišan (Oblok [~] 16, 27)",
    "detail": "ženin h. 29",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1849,
    "date": "4. 11. 1849",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "3"
    ],
    "title": "Niklas Lužan [~] (3, 23) — Anna [~] (Gradac [~] 13, 26)",
    "detail": "ženin h. 3",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1850,
    "date": "1. 1. 1850",
    "book": "01731",
    "img": "b016",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Katharina",
    "detail": "oče: Michael Jakoščič · mati: Katharina Jurajščič · botri: Johann Jakoščič, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1850,
    "date": "1. 10. 1850",
    "book": "01731",
    "img": "b025",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Maria",
    "detail": "oče: Anton Weiß · mati: Maria Filak · botri: Markus Pedirz, Eva [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1850,
    "date": "1. 4. 1850",
    "book": "01731",
    "img": "b019",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Georg",
    "detail": "oče: Johann Klebec · mati: Anna Pedirz · botri: Anton Jakoščič, Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1850,
    "date": "10. 3. 1850",
    "book": "01731",
    "img": "b018",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Joseph",
    "detail": "oče: Georg Lustik · mati: Katharina Puja · botri: Joseph Kovač, Maria Novak",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1850,
    "date": "12. 7. 1850",
    "book": "01731",
    "img": "b023",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Peter",
    "detail": "oče: Anton Šimic · mati: Maria Pošek · botri: Markus Husič, Maria Stubler",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1850,
    "date": "12. 8. 1850",
    "book": "01731",
    "img": "b024",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Anna",
    "detail": "oče: Nikolaus Milch · mati: Katharina Tonc · botri: Johann Novak, Katharina Milch",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1850,
    "date": "14. 1. 1850",
    "book": "01731",
    "img": "b017",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Johann",
    "detail": "oče: Johann Pošek · mati: Barbara Dragoš · botri: Markus [~], Margaretha Milch",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1850,
    "date": "15. 5. 1850",
    "book": "01731",
    "img": "b020",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Peter",
    "detail": "oče: Georg Husič · mati: Anna Pedirz · botri: Markus Jakoščič, Anna Mihalič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1850,
    "date": "15. 6. 1850",
    "book": "01731",
    "img": "b023",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "N. (mrtvorojen)",
    "detail": "oče: Markus Leisig · mati: Anna Maria Ludwig · botri: — (mrtvorojen)",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1850,
    "date": "16. 10. 1850",
    "book": "01731",
    "img": "b025",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Maria",
    "detail": "oče: **Johann Pedirz** · mati: Anna Pošek · botri: Mathias Stubler, Maria Šimic",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1850,
    "date": "16. 5. 1850",
    "book": "01731",
    "img": "b020",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Jakob",
    "detail": "oče: Martin Simonič · mati: Agnes [~] · botri: Georg [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1850,
    "date": "17. 12. 1850",
    "book": "01731",
    "img": "b026",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Joseph",
    "detail": "oče: Georg Skala · mati: Helena [~] · botri: Anton Plat, [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1850,
    "date": "17. 12. 1850",
    "book": "01731",
    "img": "b026",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias Filak · mati: Katharina [~] · botri: Nikolaus Tonc, Eva [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1850,
    "date": "18. 6. 1850",
    "book": "01731",
    "img": "b023",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Maria",
    "detail": "oče: Nikolaus Krischan · mati: Katharina Filak · botri: Nikolaus [~], Barbara Štrucelj",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1850,
    "date": "2. 8. 1850",
    "book": "01731",
    "img": "b024",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Anna",
    "detail": "oče: Johann Šimic · mati: Maria Jakoščič · botri: Johann Krischan, Maria Stubler",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1850,
    "date": "20. 1. 1850",
    "book": "01731",
    "img": "b017",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Lirič · mati: Katharina [~] · botri: Georg [~], Katharina Milch",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1850,
    "date": "20. 4. 1850",
    "book": "01731",
    "img": "b019",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "N. Milch (mrtvorojen)",
    "detail": "oče: [~] Milch · mati: [~] · botri: — (mrtvorojen)",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1850,
    "date": "21. 3. 1850",
    "book": "01731",
    "img": "b018",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Maria",
    "detail": "oče: Johann Michalič · mati: Anna Rambich · botri: Georg Jakoščič, [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1850,
    "date": "22. 11. 1850",
    "book": "01731",
    "img": "b026",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Jakob",
    "detail": "oče: Jakob Ruban · mati: Maria Leljak · botri: Jakob Klobučar, Anna [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1850,
    "date": "22. 3. 1850",
    "book": "01731",
    "img": "b018",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Maria",
    "detail": "oče: **Georg Pedirz** · mati: Katharina Starašinič · botri: **Markus Pedirz**, **Maria Pedirz**",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1850,
    "date": "23. 4. 1850",
    "book": "01731",
    "img": "b019",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Georg",
    "detail": "oče: Mathias Klobučar · mati: Margaretha Šulbe · botri: Markus Milch, Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1850,
    "date": "24. 12. 1850",
    "book": "01731",
    "img": "b026",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Dorothea",
    "detail": "oče: Markus Dragoš · mati: Katharina Dragoš · botri: Michael Jakoščič, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1850,
    "date": "24. 5. 1850",
    "book": "01731",
    "img": "b020",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Johann",
    "detail": "oče: **Georg Pedirz** · mati: Anna Brinc · botri: Nikolaus Strauß, Maria Strauß",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1850,
    "date": "24. 8. 1850",
    "book": "01731",
    "img": "b024",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Maria",
    "detail": "oče: Joseph [~] · mati: Maria Krischan · botri: Jakob [~], Maria Anna [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1850,
    "date": "25. 11. 1850",
    "book": "01731",
    "img": "b026",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Maria",
    "detail": "oče: Michael Michalič · mati: Anna [~] · botri: Mathias Novak, Maria [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1850,
    "date": "26. 10. 1850",
    "book": "01731",
    "img": "b025",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Nikolaus",
    "detail": "oče: **Johann Pedirz** · mati: Maria Leisig · botri: Anton Klobučar, **Katharina Pedirz**",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1850,
    "date": "27. 12. 1850",
    "book": "01731",
    "img": "b027",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Georg",
    "detail": "oče: Markus Strauß · mati: Barbara Rambich · botri: **Georg Pedirz**, Barbara Štrucelj",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1850,
    "date": "28. 4. 1850",
    "book": "01731",
    "img": "b019",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Markus",
    "detail": "oče: **Markus Pedirz** · mati: Anna Šunič · botri: Georg Pedirz, Katharina Husič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1850,
    "date": "29. 11. 1850",
    "book": "01731",
    "img": "b026",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Barbara",
    "detail": "oče: Johann Tomašič · mati: Margaretha Gregorič · botri: Georg Jakoščič, Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1850,
    "date": "3. 11. 1850",
    "book": "01731",
    "img": "b025",
    "house": "83",
    "hs": [
      "83"
    ],
    "title": "Markus",
    "detail": "oče: Martin Michalič · mati: Katharina Michalič · botri: Joseph Plat, Maria Michalič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1850,
    "date": "6. 12. 1850",
    "book": "01731",
    "img": "b026",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Maria",
    "detail": "oče: Anton Jakoščič · mati: Katharina Pedirz · botri: Anton [~], Margaretha [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1850,
    "date": "6. 2. 1850",
    "book": "01731",
    "img": "b017",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Georg",
    "detail": "oče: Georg Jakoščič · mati: Katharina Lubrinc · botri: Georg [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1850,
    "date": "6. 6. 1850",
    "book": "01731",
    "img": "b020",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Katharina",
    "detail": "oče: **Georg Pedirz** · mati: Anna Loparz · botri: **Georg Pedirz**, Katharina Novak",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1850,
    "date": "9. 7. 1850",
    "book": "01731",
    "img": "b023",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Peter",
    "detail": "oče: Anton Jakoščič · mati: Maria Šulbe · botri: Mathias Husič, Margaretha Starašinič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1850,
    "date": "1. 11. 1850",
    "book": "01735",
    "img": "b116",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 3 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1850,
    "date": "1. 11. 1850",
    "book": "01735",
    "img": "b116",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Michel [priimek ~]",
    "detail": "m · 12 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1850,
    "date": "10. 11. 1850",
    "book": "01735",
    "img": "b117",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 41 let · Cholera; vpis v viru prečrtan [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1850,
    "date": "10. 7. 1850",
    "book": "01735",
    "img": "b115",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 3½ let · [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1850,
    "date": "11. 11. 1850",
    "book": "01735",
    "img": "b117",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Martin [priimek ~]",
    "detail": "m · 53 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1850,
    "date": "11. 12. 1850",
    "book": "01735",
    "img": "b117",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Dorothea [priimek ~]",
    "detail": "ž · 66 let · Entkräftung [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1850,
    "date": "12. 7. 1850",
    "book": "01735",
    "img": "b115",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 6 ted. let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1850,
    "date": "12. 8. 1850",
    "book": "01735",
    "img": "b115",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · nekaj ur let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1850,
    "date": "12. 8. 1850",
    "book": "01735",
    "img": "b115",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 67 let · Leberentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1850,
    "date": "13. 12. 1850",
    "book": "01735",
    "img": "b117",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 23 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1850,
    "date": "14. 10. 1850",
    "book": "01735",
    "img": "b116",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 8 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1850,
    "date": "14. 7. 1850",
    "book": "01735",
    "img": "b115",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 13 dni let · [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1850,
    "date": "15. 6. 1850",
    "book": "01735",
    "img": "b115",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Dorothea [priimek ~]",
    "detail": "ž · [~] let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1850,
    "date": "17. 4. 1850",
    "book": "01735",
    "img": "b114",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 24 let · [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1850,
    "date": "17. 6. 1850",
    "book": "01735",
    "img": "b115",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 6 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1850,
    "date": "18. 10. 1850",
    "book": "01735",
    "img": "b116",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 1 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1850,
    "date": "18. 11. 1850",
    "book": "01735",
    "img": "b117",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · ⅓ let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1850,
    "date": "1850",
    "book": "01735",
    "img": "b112",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 29 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": null
  },
  {
    "s": "d",
    "y": 1850,
    "date": "2. 6. 1850",
    "book": "01735",
    "img": "b114",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 29 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1850,
    "date": "2. 6. 1850",
    "book": "01735",
    "img": "b114",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 1 let · Entzündung [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1850,
    "date": "21. 10. 1850",
    "book": "01735",
    "img": "b116",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 11 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1850,
    "date": "21. 12. 1850",
    "book": "01735",
    "img": "b118",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 58 let · Gallenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1850,
    "date": "21. 2. 1850",
    "book": "01735",
    "img": "b113",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Barbara [priimek ~]",
    "detail": "ž · ½ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1850,
    "date": "21. 2. 1850",
    "book": "01735",
    "img": "b113",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Joseph [priimek ~]",
    "detail": "m · 38 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1850,
    "date": "23. 9. 1850",
    "book": "01735",
    "img": "b116",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 23 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1850,
    "date": "24. 3. 1850",
    "book": "01735",
    "img": "b113",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 47 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1850,
    "date": "24. 7. 1850",
    "book": "01735",
    "img": "b115",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Joseph [priimek ~]",
    "detail": "m · 1½ let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1850,
    "date": "26. 3. 1850",
    "book": "01735",
    "img": "b114",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · ½ let · [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1850,
    "date": "27. 7. 1850",
    "book": "01735",
    "img": "b115",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Margareta [priimek ~]",
    "detail": "ž · ½ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1850,
    "date": "29. 1. 1850",
    "book": "01735",
    "img": "b113",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 9 dni let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1850,
    "date": "29. 10. 1850",
    "book": "01735",
    "img": "b116",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 66 let · [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1850,
    "date": "29. 10. 1850",
    "book": "01735",
    "img": "b116",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 1½ let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1850,
    "date": "30. 7. 1850",
    "book": "01735",
    "img": "b115",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "[ime ~] Milek [~]",
    "detail": "[~] · 1 let · [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1850,
    "date": "31. 10. 1850",
    "book": "01735",
    "img": "b116",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 29 let · Brustsucht [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1850,
    "date": "9. 3. 1850",
    "book": "01735",
    "img": "b113",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Nikolaus Filak",
    "detail": "m · 34 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "m",
    "y": 1850,
    "date": "12. 5. 1850",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "13"
    ],
    "title": "Mathias [~] (13, 19) — Maria Pesdirz (Otok 40, 19)",
    "detail": "ženin h. 13",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "m",
    "y": 1850,
    "date": "15. 9. 1850",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "8"
    ],
    "title": "Joseph Falix [~] (8, 26) — Katharina Pesdirz (Gradac [~] 6, 25)",
    "detail": "ženin h. 8",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "m",
    "y": 1850,
    "date": "15. 9. 1850",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "29"
    ],
    "title": "Mathias Filak (29, 20) — Katharina [~] (Križevska vas [~] 29, 24)",
    "detail": "ženin h. 29",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "m",
    "y": 1850,
    "date": "20. 1. 1850 [~]",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "3"
    ],
    "title": "Georg [~] (3, 21) — Maria [~] (Pobrežje [~] 22, 22)",
    "detail": "ženin h. 3",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1850,
    "date": "3. 11. 1850",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "52"
    ],
    "title": "Mathias [~] (52, 43, vdovec) — Maria [~] (Gradac 31, 24)",
    "detail": "ženin h. 52",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1850,
    "date": "6. 2. 1850 [~]",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "36"
    ],
    "title": "Markus Krišan (36, 29, vdovec) — Anna [~] (Priložje 28, 24)",
    "detail": "ženin h. 36",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1850,
    "date": "6. 2. 1850 [~]",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "43"
    ],
    "title": "Markus [~] (43, 22) — Barbara Stanberg [~] (Krasinec 42, 27)",
    "detail": "ženin h. 43",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1851,
    "date": "1. 5. 1851",
    "book": "01731",
    "img": "b029",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Joseph",
    "detail": "oče: Mathias [~] · mati: Maria Novak · botri: Mathias Plat, Anna Mamutič",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1851,
    "date": "10. 10. 1851",
    "book": "01731",
    "img": "b031",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Nikolaus",
    "detail": "oče: Markus Strauß · mati: Maria Filak · botri: Anton Šimic, Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1851,
    "date": "10. 9. 1851",
    "book": "01731",
    "img": "b031",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Johann",
    "detail": "oče: Johann [~] · mati: Maria Michalič · botri: Mathias Novak, Anna Michalič",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1851,
    "date": "11. 10. 1851",
    "book": "01731",
    "img": "b031",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Maria",
    "detail": "oče: Johann Jakoščič · mati: Anna Dragoš · botri: Mathias Dragoš, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1851,
    "date": "12. 2. 1851",
    "book": "01731",
    "img": "b028",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Johann",
    "detail": "oče: Anton Klobučar · mati: Maria Jakoščič · botri: **Johann Pedirz**, Eva [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1851,
    "date": "12. 7. 1851",
    "book": "01731",
    "img": "b030",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Anna",
    "detail": "oče: [~] · mati: Maria [~] · botri: Joseph [~], Eva [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1851,
    "date": "2. 6. 1851",
    "book": "01731",
    "img": "b029",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Maria",
    "detail": "oče: Georg Jakoščič · mati: Katharina Lubrinc · botri: Georg [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1851,
    "date": "20. 3. 1851",
    "book": "01731",
    "img": "b028",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Anna",
    "detail": "oče: Johann Paul · mati: Margaretha Jakoščič · botri: Anton [~], Anna Milch",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1851,
    "date": "20. 4. 1851",
    "book": "01731",
    "img": "b029",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Georg",
    "detail": "oče: Jakob Ruban · mati: Anna Štegina · botri: Mathias Pošek, Margaretha Milch",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1851,
    "date": "21. 6. 1851",
    "book": "01731",
    "img": "b030",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Margaretha",
    "detail": "oče: Mathias [~] · mati: Maria [~] · botri: Markus Mihalič, Maria Gregorič",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1851,
    "date": "3. 3. 1851",
    "book": "01731",
    "img": "b028",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Katharina",
    "detail": "oče: Georg Pošek · mati: Maria Strucelj · botri: Mathias Milch, Maria Stubler",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1851,
    "date": "3. 8. 1851",
    "book": "01731",
    "img": "b030",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Anna",
    "detail": "oče: Peter Wablen · mati: Anna Klobučar · botri: Mathias Jakoščič, Maria Šulbe",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1851,
    "date": "6. 2. 1851",
    "book": "01731",
    "img": "b027",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Anna",
    "detail": "oče: Markus Husič · mati: Maria Stubler · botri: Johann Klobučar, Eva [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1851,
    "date": "1. 1. 1851",
    "book": "01735",
    "img": "b118",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 47 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1851,
    "date": "1. 8. 1851",
    "book": "01735",
    "img": "b120",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 38½ let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1851,
    "date": "1. 8. 1851",
    "book": "01735",
    "img": "b121",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · ½ let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1851,
    "date": "11. 5. 1851",
    "book": "01735",
    "img": "b120",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 70 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1851,
    "date": "12. 7. 1851",
    "book": "01735",
    "img": "b120",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 3 mes. let · [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1851,
    "date": "13. 3. 1851",
    "book": "01735",
    "img": "b119",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 39 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1851,
    "date": "16. 1. 1851",
    "book": "01735",
    "img": "b118",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Nikolaus Pedvirz [~]",
    "detail": "m · 2 let · Nervenfieber [~]; v viru »Nikolaus Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1851,
    "date": "16. 3. 1851",
    "book": "01735",
    "img": "b119",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Mathias Pedvirz [~]",
    "detail": "m · [~] let · Schwäche [~]; v viru »Mathias Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1851,
    "date": "17. 9. 1851",
    "book": "01735",
    "img": "b121",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Joseph [priimek ~]",
    "detail": "m · 12 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1851,
    "date": "19. 11. 1851",
    "book": "01735",
    "img": "b121",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 49 let · Leberentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1851,
    "date": "19. 7. 1851",
    "book": "01735",
    "img": "b120",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 1 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1851,
    "date": "20. 2. 1851",
    "book": "01735",
    "img": "b118",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 39 let · Magenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1851,
    "date": "21. 5. 1851",
    "book": "01735",
    "img": "b120",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 30 let · Gedärmbrand",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1851,
    "date": "21. 6. 1851",
    "book": "01735",
    "img": "b120",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 1 let · Bauchfellentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1851,
    "date": "22. 4. 1851",
    "book": "01735",
    "img": "b119",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 55 let · [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1851,
    "date": "22. 7. 1851",
    "book": "01735",
    "img": "b120",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 4 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1851,
    "date": "22. 9. 1851",
    "book": "01735",
    "img": "b121",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 53 let · Magenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1851,
    "date": "24. 11. 1851",
    "book": "01735",
    "img": "b121",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 48 let · [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1851,
    "date": "25. 2. 1851",
    "book": "01735",
    "img": "b119",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 80 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1851,
    "date": "26. 1. 1851",
    "book": "01735",
    "img": "b118",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 4 ted. let · [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1851,
    "date": "27. 12. 1851",
    "book": "01735",
    "img": "b122",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 34 let · Typhus [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1851,
    "date": "28. 6. 1851",
    "book": "01735",
    "img": "b120",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Jakob [priimek ~]",
    "detail": "m · ½ let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1851,
    "date": "3. 6. 1851",
    "book": "01735",
    "img": "b120",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Joseph [priimek ~]",
    "detail": "m · 5 let · Brustsucht [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1851,
    "date": "3. 9. 1851",
    "book": "01735",
    "img": "b121",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 1 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1851,
    "date": "30. 9. 1851",
    "book": "01735",
    "img": "b121",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 40 let · [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1851,
    "date": "8. 5. 1851",
    "book": "01735",
    "img": "b119",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Martin [priimek ~]",
    "detail": "m · 70 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1851,
    "date": "8. 7. 1851",
    "book": "01735",
    "img": "b120",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 1 let · [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1851,
    "date": "9. 4. 1851",
    "book": "01735",
    "img": "b119",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Joseph [priimek ~]",
    "detail": "m · 30 let · Apoplexie [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "m",
    "y": 1851,
    "date": "12. 2. 1851",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "10"
    ],
    "title": "Markus [~] (10, 20) — Anna Balio [~] (Podzemelj [~] 1, 21)",
    "detail": "ženin h. 10",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1851,
    "date": "19. 2. 1851",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "23"
    ],
    "title": "Georg Krišan (23, 24) — Anna Pesdirz (Lovrin [~] 23, 20)",
    "detail": "ženin h. 23",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1851,
    "date": "19. 2. 1851",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "41"
    ],
    "title": "Jakob Plut (41, 23) — Anna [~] (Otok 18, 20)",
    "detail": "ženin h. 41",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1851,
    "date": "19. 2. 1851",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "20",
      "47"
    ],
    "title": "Johann [~] (47, 21) — Anna Kublev [~] (Griblje 20, 20) — znotraj Gribelj",
    "detail": "ženin h. 47 · nevesta h. 20",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1851,
    "date": "19. 2. 1851",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "10"
    ],
    "title": "Joseph Oberman [~] (10, 24) — Barbara Malešič (Otok 4, 17)",
    "detail": "ženin h. 10",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1851,
    "date": "19. 2. 1851",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "30"
    ],
    "title": "Markus Grišec [~] (30, 18) — Maria Pesdirz (Otok 1, 19)",
    "detail": "ženin h. 30",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1851,
    "date": "19. 2. 1851",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "36"
    ],
    "title": "Markus Jozipuar [~] (36, 35, vdovec) — Anna Horvay [~] (Primostek [~] 18, 20)",
    "detail": "ženin h. 36",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1851,
    "date": "19. 2. 1851",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "34"
    ],
    "title": "Mathias Filak (34, 49, vdovec) — Katharina [~] (Male Loke [~] (Hrvaška) 1, 49)",
    "detail": "ženin h. 34",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1851,
    "date": "19. 2. 1851",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "17"
    ],
    "title": "Mathias Horvay [~] (17, 22) — Margaretha Horvay [~] (Križevska vas [~] 3, 19)",
    "detail": "ženin h. 17",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1851,
    "date": "19. 2. 1851",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "20"
    ],
    "title": "Mathias Vošeninč [~] (20, 29, vdovec) — Katharina Horvay [~] (Gradac [~] 38, 29)",
    "detail": "ženin h. 20",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1851,
    "date": "7. 1. 1851 [~]",
    "book": "",
    "img": "",
    "house": "",
    "hs": [],
    "title": "Mathias [~] (29) — Helena [~] (8, 21)",
    "detail": "",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1852,
    "date": "1. 8. 1852",
    "book": "01731",
    "img": "b035",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Anna",
    "detail": "oče: Georg Pošek · mati: Maria Strucelj · botri: Nikolaus Milch, Eva Milch",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1852,
    "date": "10. 1. 1852",
    "book": "01731",
    "img": "b032",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Markus",
    "detail": "oče: Markus Krischan · mati: Anna Štegina · botri: Mathias Klobučar, **Maria Pedirz**",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1852,
    "date": "15. 8. 1852",
    "book": "01731",
    "img": "b036",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Anna",
    "detail": "oče: Jakob Ruban · mati: Maria Leljak · botri: Jakob Klobučar, Anna [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1852,
    "date": "16. 3. 1852",
    "book": "01731",
    "img": "b033",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Anna",
    "detail": "oče: Johann Jakoščič · mati: Maria Krischan · botri: Georg Šunič, Eva Dragoš",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1852,
    "date": "16. 3. 1852",
    "book": "01731",
    "img": "b033",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Anna",
    "detail": "oče: Johann Klobučar · mati: **Maria Pedirz** · botri: Markus Krischan, Barbara Štrucelj",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1852,
    "date": "16. 3. 1852",
    "book": "01731",
    "img": "b034",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Anna",
    "detail": "oče: **Markus Pedirz** · mati: Anna Krischan · botri: Nikolaus Milch, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1852,
    "date": "16. 9. 1852",
    "book": "01731",
    "img": "b036",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Maria",
    "detail": "oče: Michael Jurajščič · mati: Maria Jaklič · botri: Mathias Milch, Anna Pošek",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1852,
    "date": "19. 5. 1852",
    "book": "01731",
    "img": "b035",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Peter",
    "detail": "oče: Georg Šimic · mati: Katharina Pošek · botri: Anton Jakoščič, Katharina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1852,
    "date": "21. 10. 1852",
    "book": "01731",
    "img": "b036",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Johann",
    "detail": "oče: Johann Krischan · mati: Katharina Tonc · botri: Georg [~], Barbara [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1852,
    "date": "22. 11. 1852",
    "book": "01731",
    "img": "b037",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Katharina",
    "detail": "oče: Markus Ruman · mati: Anna Bala · botri: Johann Paul, Katharina Šunič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1852,
    "date": "24. 10. 1852",
    "book": "01731",
    "img": "b036",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Barbara",
    "detail": "oče: Hieronymus von Thianich · mati: Anna Strauß · botri: Jakob [~], Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1852,
    "date": "25. 2. 1852",
    "book": "01731",
    "img": "b033",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Barbara",
    "detail": "oče: Nikolaus Milch · mati: Margaretha Lodarič · botri: **Markus Pedirz**, Anna [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1852,
    "date": "25. 6. 1852",
    "book": "01731",
    "img": "b035",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Katharina",
    "detail": "oče: Jakob Klobučar · mati: [~] · botri: Joseph Kovač, Eva [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1852,
    "date": "28. 10. 1852",
    "book": "01731",
    "img": "b037",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Maria",
    "detail": "oče: Johann Strauß · mati: Anna Stubler · botri: Johann Husič, Maria Husič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1852,
    "date": "28. 2. 1852",
    "book": "01731",
    "img": "b033",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Maria",
    "detail": "oče: Anton Šimic · mati: Maria Pošek · botri: Mathias Stubler, Barbara Štrucelj",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1852,
    "date": "29. 7. 1852",
    "book": "01731",
    "img": "b035",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Anna",
    "detail": "oče: Johann Leisig · mati: Maria Šimic · botri: Anton Weiß, Katharina Pedirz",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1852,
    "date": "5. 1. 1852",
    "book": "01731",
    "img": "b032",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Markus",
    "detail": "oče: Markus Strauß · mati: Barbara Rambich · botri: Michael Husič, Katharina Pedirz",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1852,
    "date": "6. 6. 1852",
    "book": "01731",
    "img": "b035",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Peter",
    "detail": "oče: Johann Pošek · mati: Barbara Dragoš · botri: Mathias Milch, Maria Weiß",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1852,
    "date": "1. 11. 1852",
    "book": "01735",
    "img": "b124",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 20 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1852,
    "date": "11. 4. 1852",
    "book": "01735",
    "img": "b122",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "N. [priimek ~] (brez imena)",
    "detail": "[~] · — let · todtgeboren",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1852,
    "date": "12. 4. 1852",
    "book": "01735",
    "img": "b122",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Jonathan [priimek ~]",
    "detail": "m · 68 let · [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1852,
    "date": "15. 1. 1852",
    "book": "01735",
    "img": "b122",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 20 let · Kindbettfieber [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1852,
    "date": "15. 11. 1852",
    "book": "01735",
    "img": "b124",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 60 let · Asthma [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1852,
    "date": "15. 4. 1852",
    "book": "01735",
    "img": "b122",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 2 dni let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1852,
    "date": "15. 4. 1852",
    "book": "01735",
    "img": "b122",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 3 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1852,
    "date": "16. 11. 1852",
    "book": "01735",
    "img": "b124",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Margareta [priimek ~]",
    "detail": "ž · 11 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1852,
    "date": "16. 4. 1852",
    "book": "01735",
    "img": "b122",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 21 let · Kindbettfieber [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1852,
    "date": "18. 8. 1852",
    "book": "01735",
    "img": "b123",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 47½ let · Gallenfieber [~]; dodano v QA (v prvem prepisu izpuščeno)",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1852,
    "date": "19. 12. 1852",
    "book": "01735",
    "img": "b124",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Maria Pedvirz [~]",
    "detail": "ž · 11 let · Auszehrung [~]; v viru »Maria Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1852,
    "date": "19. 8. 1852",
    "book": "01735",
    "img": "b123",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 1½ let · Lungenfieber [~]; dodano v QA (v prvem prepisu izpuščeno)",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1852,
    "date": "23. 7. 1852",
    "book": "01735",
    "img": "b123",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 34 let · Auszehrung [~]; QA-izrez: ime berljivo »Anna« (popravljeno iz »Eva«)",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1852,
    "date": "26. 4. 1852",
    "book": "01735",
    "img": "b123",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 41 let · Entkräftung [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1852,
    "date": "28. 2. 1852",
    "book": "01735",
    "img": "b122",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 63 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1852,
    "date": "29. 9. 1852",
    "book": "01735",
    "img": "b124",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 66 let · Asthma [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1852,
    "date": "3. 1. 1852",
    "book": "01735",
    "img": "b122",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 6 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1852,
    "date": "4. 9. 1852",
    "book": "01735",
    "img": "b123",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Anton Pedvirz [~]",
    "detail": "m · 2 let · Nervenfieber [~]; v viru »Anton Pedvirz« [~]; datum popravljen v QA (7. 9. → 4. 9.)",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1852,
    "date": "8. 7. 1852",
    "book": "01735",
    "img": "b123",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "N. [priimek ~] (brez imena)",
    "detail": "[~] · — let · v viru »ungetauft« [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1852,
    "date": "9. 11. 1852",
    "book": "01735",
    "img": "b124",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · nekaj ted. let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1852,
    "date": "9. 6. 1852",
    "book": "01735",
    "img": "b123",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 67 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1853,
    "date": "11. 3. 1853",
    "book": "01731",
    "img": "b039",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Joseph (nezakonski)",
    "detail": "oče: — (nezakonski) · mati: [~] · botri: Joseph [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1853,
    "date": "12. 5. 1853",
    "book": "01731",
    "img": "b040",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Barbara",
    "detail": "oče: Johann Jakoščič · mati: Anna Dragoš · botri: Johann Dragoš, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1853,
    "date": "12. 8. 1853",
    "book": "01731",
    "img": "b041",
    "house": "",
    "hs": [],
    "title": "Barbara (dvojčica)",
    "detail": "oče: Mathias Novak · mati: Katharina Šugelj · botri: Mathias Mamutič, Maria Gregorič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1853,
    "date": "12. 9. 1853",
    "book": "01731",
    "img": "b042",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Ludwig · mati: Katharina Pošek · botri: Johann Mihalič, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1853,
    "date": "16. 6. 1853",
    "book": "01731",
    "img": "b040",
    "house": "69",
    "hs": [
      "69"
    ],
    "title": "Barbara",
    "detail": "oče: Johann Krischan · mati: Maria Šimic · botri: Markus Pedirz, Maria Šimic",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1853,
    "date": "17. 4. 1853",
    "book": "01731",
    "img": "b039",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Barbara",
    "detail": "oče: Mathias Jakoščič · mati: Maria Pedirz · botri: **Anton Pedirz**, Maria Pošek",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1853,
    "date": "19. 2. 1853",
    "book": "01731",
    "img": "b038",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Mathias",
    "detail": "oče: **Markus Pedirz** · mati: Anna Šunič · botri: **Georg Pedirz**, Katharina Husič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1853,
    "date": "20. 3. 1853",
    "book": "01731",
    "img": "b039",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Johann (nezakonski)",
    "detail": "oče: — (nezakonski) · mati: Katharina Lubrinc · botri: Anton [~], Anna [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1853,
    "date": "21. 12. 1853",
    "book": "01731",
    "img": "b043",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Strauß · mati: Anna [~] · botri: [~], Margaretha [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1853,
    "date": "23. 9. 1853",
    "book": "01731",
    "img": "b042",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Johann",
    "detail": "oče: Johann Michalič · mati: Anna Rambich · botri: Georg Jakoščič, Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1853,
    "date": "24. 6. 1853",
    "book": "01731",
    "img": "b041",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Anna",
    "detail": "oče: Martin Simonič · mati: Agnes [~] · botri: Georg [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1853,
    "date": "25. 1. 1853",
    "book": "01731",
    "img": "b038",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Katharina",
    "detail": "oče: Anton Weiß · mati: Maria Filak · botri: Mathias Starašinič, Maria Husič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1853,
    "date": "25. 11. 1853",
    "book": "01731",
    "img": "b043",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Barbara",
    "detail": "oče: Anton Jakoščič · mati: Maria Krischan · botri: Johann Dragoš, Katharina Šimic",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1853,
    "date": "25. 7. 1853",
    "book": "01731",
    "img": "b041",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria",
    "detail": "oče: Nikolaus Ludwig · mati: Katharina Šulbe · botri: Anton Jakoščič, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1853,
    "date": "26. 7. 1853",
    "book": "01731",
    "img": "b041",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Jakob",
    "detail": "oče: Georg Lustik · mati: Katharina Puja · botri: Joseph [~], Maria Novak",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1853,
    "date": "29. 6. 1853",
    "book": "01731",
    "img": "b041",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Peter",
    "detail": "oče: Martin Strauß · mati: Maria Filak · botri: Martin [~], Eva [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1853,
    "date": "30. 8. 1853",
    "book": "01731",
    "img": "b042",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Rosalia (nezakonska)",
    "detail": "oče: — (nezakonski) · mati: Anna [~] · botri: Joseph [~], Margaretha [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1853,
    "date": "4. 11. 1853",
    "book": "01731",
    "img": "b043",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Mathias",
    "detail": "oče: Nikolaus Krischan · mati: Katharina Filak · botri: Nikolaus [~], Barbara [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1853,
    "date": "5. 1. 1853",
    "book": "01731",
    "img": "b037",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Markus",
    "detail": "oče: Markus Urik · mati: Maria Tomašič · botri: Johann Pošek, Maria Šimic",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1853,
    "date": "5. 2. 1853",
    "book": "01731",
    "img": "b038",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Anna",
    "detail": "oče: **Georg Pedirz** · mati: Katharina Tomašič · botri: **Markus Pedirz**, **Maria Pedirz**",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1853,
    "date": "7. 1. 1853",
    "book": "01731",
    "img": "b038",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Nikolaus",
    "detail": "oče: Nikolaus Milch · mati: Maria Jaklič · botri: Johann Paul, Maria Šimic",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1853,
    "date": "8. 8. 1853",
    "book": "01731",
    "img": "b041",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Johann",
    "detail": "oče: Joseph Janežič · mati: Maria Jakoščič · botri: Mathias Husič, Margaretha Starašinič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1853,
    "date": "9. 6. 1853",
    "book": "01731",
    "img": "b040",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Filak · mati: Anna Gregorič · botri: Johann Leisig, Katharina Leisig",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1853,
    "date": "1. 10. 1853",
    "book": "01735",
    "img": "b128",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Ursula [priimek ~]",
    "detail": "ž · 40 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1853,
    "date": "1. 12. 1853",
    "book": "01735",
    "img": "b129",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 25 let · [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1853,
    "date": "1. 3. 1853",
    "book": "01735",
    "img": "b125",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 68 let · Entkräftung [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1853,
    "date": "1. 9. 1853",
    "book": "01735",
    "img": "b127",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · ½ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1853,
    "date": "1. 9. 1853",
    "book": "01735",
    "img": "b127",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 1½ let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1853,
    "date": "12. 10. 1853",
    "book": "01735",
    "img": "b128",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 43 let · Gallenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1853,
    "date": "12. 12. 1853",
    "book": "01735",
    "img": "b130",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 22 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1853,
    "date": "12. 8. 1853",
    "book": "01735",
    "img": "b127",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · ¼ let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1853,
    "date": "12. 8. 1853",
    "book": "01735",
    "img": "b127",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 11 let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1853,
    "date": "12. 9. 1853",
    "book": "01735",
    "img": "b128",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 39 let · Gallenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1853,
    "date": "14. 7. 1853",
    "book": "01735",
    "img": "b126",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · ½ let · [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1853,
    "date": "15. 4. 1853",
    "book": "01735",
    "img": "b126",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · ¼ let · Zehrfieber [~]; vpis v viru prečrtan [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1853,
    "date": "16. 12. 1853",
    "book": "01735",
    "img": "b130",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Eva Pedvirz [~]",
    "detail": "ž · 48 let · [~]; v viru »Eva Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1853,
    "date": "17. 11. 1853",
    "book": "01735",
    "img": "b129",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 10 let · Typhus [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1853,
    "date": "17. 6. 1853",
    "book": "01735",
    "img": "b126",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Joseph [priimek ~]",
    "detail": "m · ¼ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1853,
    "date": "17. 8. 1853",
    "book": "01735",
    "img": "b127",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Magdalena [priimek ~]",
    "detail": "ž · 1½ let · Bauchfellentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1853,
    "date": "18. 1. 1853",
    "book": "01735",
    "img": "b125",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 3½ let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1853,
    "date": "19. 1. 1853",
    "book": "01735",
    "img": "b125",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Mathias Pedvirz [~]",
    "detail": "m · 48 let · Magenfieber [~]; v viru »Mathias Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1853,
    "date": "19. 10. 1853",
    "book": "01735",
    "img": "b129",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 1 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1853,
    "date": "19. 4. 1853",
    "book": "01735",
    "img": "b126",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 45 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1853,
    "date": "19. 9. 1853",
    "book": "01735",
    "img": "b128",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 2 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1853,
    "date": "2. 12. 1853",
    "book": "01735",
    "img": "b129",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 3 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1853,
    "date": "20. 8. 1853",
    "book": "01735",
    "img": "b127",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 54 let · Gallenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1853,
    "date": "20. 9. 1853",
    "book": "01735",
    "img": "b128",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 38 let · Gallenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1853,
    "date": "20. 9. 1853",
    "book": "01735",
    "img": "b128",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 55 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1853,
    "date": "21. 1. 1853",
    "book": "01735",
    "img": "b125",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 66 let · Gallenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1853,
    "date": "21. 10. 1853",
    "book": "01735",
    "img": "b129",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Martin [priimek ~]",
    "detail": "m · 52 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1853,
    "date": "23. 8. 1853",
    "book": "01735",
    "img": "b127",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 74 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1853,
    "date": "24. 1. 1853",
    "book": "01735",
    "img": "b125",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 3 mes. let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1853,
    "date": "24. 6. 1853",
    "book": "01735",
    "img": "b126",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "[ime ~]",
    "detail": "[~] · 80 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1853,
    "date": "25. 6. 1853",
    "book": "01735",
    "img": "b126",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 1 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1853,
    "date": "25. 8. 1853",
    "book": "01735",
    "img": "b127",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 42 let · Gallenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1853,
    "date": "26. 1. 1853",
    "book": "01735",
    "img": "b125",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 13 let · Magenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1853,
    "date": "26. 10. 1853",
    "book": "01735",
    "img": "b129",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 17 let · [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1853,
    "date": "28. 4. 1853",
    "book": "01735",
    "img": "b126",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Eva Pedvirz [~]",
    "detail": "ž · 40 let · Auszehrung [~]; v viru »Eva Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1853,
    "date": "30. 8. 1853",
    "book": "01735",
    "img": "b127",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 58 let · [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1853,
    "date": "4. 2. 1853",
    "book": "01735",
    "img": "b125",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 46 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1853,
    "date": "9. 6. 1853",
    "book": "01735",
    "img": "b126",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 60 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "m",
    "y": 1853,
    "date": "2. 2. 1853",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "6"
    ],
    "title": "Georg Novak (6, 24) — Helena Horvay [~] (Dragatuš [~] 3, 18)",
    "detail": "ženin h. 6",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1853,
    "date": "2. 2. 1853",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "22",
      "46"
    ],
    "title": "Georg [~] (22, 36, vdovec) — Katharina Malovrhain [~] (Griblje 46, 21) — znotraj Gribelj",
    "detail": "ženin h. 22 · nevesta h. 46",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1853,
    "date": "2. 2. 1853",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "29",
      "38"
    ],
    "title": "Mathias Milah [~] (29, 32, vdovec) — Katharina [~] (Griblje 38, 34) — znotraj Gribelj",
    "detail": "ženin h. 29 · nevesta h. 38",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1853,
    "date": "2. 2. 1853",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "21"
    ],
    "title": "Mathias Mutz [~] (21, 24) — Maria Grišec [~] (Otok 1, 24, vdova)",
    "detail": "ženin h. 21",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1853,
    "date": "2. 2. 1853",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "28"
    ],
    "title": "Mathias [~] (28, 29) — Gertrud [~] (Gradac 7, 49)",
    "detail": "ženin h. 28",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1853,
    "date": "23. 1. 1853",
    "book": "",
    "img": "",
    "house": "",
    "hs": [],
    "title": "Joseph Mlakar [~] (Gradac [~] 66, 45) — Maria [~] (Gradac [~] 1, 28)",
    "detail": "",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1853,
    "date": "6. 2. 1853 [~]",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "34"
    ],
    "title": "Mathias [~] (34, 30) — Anna [~] (Krasinec 33, 22)",
    "detail": "ženin h. 34",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1854,
    "date": "10. 11. 1854",
    "book": "01731",
    "img": "b050",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Nikolaus",
    "detail": "oče: Anton Šimic · mati: Maria Pošek · botri: Mathias Novak, Maria [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1854,
    "date": "10. 5. 1854",
    "book": "01731",
    "img": "b047",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Katharina",
    "detail": "oče: Markus Husič · mati: Maria Stubler · botri: Johann [~], Eva [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1854,
    "date": "12. 4. 1854",
    "book": "01731",
    "img": "b046",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Anna",
    "detail": "oče: [~] · mati: Maria Klobučar [~] · botri: Joseph [~], Anna [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1854,
    "date": "13. 9. 1854",
    "book": "01731",
    "img": "b049",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Maria",
    "detail": "oče: Mathias [~] · mati: Maria Jakoščič · botri: Martin Michalič, Maria Gregorič",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1854,
    "date": "18. 4. 1854",
    "book": "01731",
    "img": "b046",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Milch · mati: Maria [~] · botri: Johann Pošek, Maria Leisig",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1854,
    "date": "18. 6. 1854",
    "book": "01731",
    "img": "b047",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Markus",
    "detail": "oče: Johann Klebec · mati: **Anna Pedirz** · botri: Mathias Šunič, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1854,
    "date": "19. 2. 1854",
    "book": "01731",
    "img": "b045",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Maria",
    "detail": "oče: Markus Strauß · mati: Barbara Rambich · botri: Michael Husič, **Katharina Pedirz**",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1854,
    "date": "23. 1. 1854",
    "book": "01731",
    "img": "b044",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Margaretha",
    "detail": "oče: Anton [~] · mati: Maria [~] · botri: Michael [~], Eva [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1854,
    "date": "23. 4. 1854",
    "book": "01731",
    "img": "b047",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Markus",
    "detail": "oče: Georg Šulbe · mati: Maria Šunič · botri: Anton [~], Anna [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1854,
    "date": "23. 5. 1854",
    "book": "01731",
    "img": "b047",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Peter",
    "detail": "oče: **Johann Pedirz** · mati: Maria Leisig · botri: **Georg Pedirz**, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1854,
    "date": "23. 8. 1854",
    "book": "01731",
    "img": "b048",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Michael",
    "detail": "oče: Michael Michalič · mati: Anna [~] · botri: Mathias Novak, Maria [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1854,
    "date": "23. 8. 1854",
    "book": "01731",
    "img": "b048",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Nikolaus",
    "detail": "oče: Nikolaus Ludwig · mati: Katharina Šulbe · botri: Markus Jakoščič, Anna Jakoščič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1854,
    "date": "24. 2. 1854",
    "book": "01731",
    "img": "b045",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Maria",
    "detail": "oče: Johann Krischan · mati: Katharina Šimic · botri: Anton Krischan, Maria Milch",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1854,
    "date": "29. 11. 1854",
    "book": "01731",
    "img": "b050",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Maria",
    "detail": "oče: Markus Pošek · mati: Anna Leisig · botri: Georg [~], Maria Milch",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1854,
    "date": "3. 3. 1854",
    "book": "01731",
    "img": "b045",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Markus",
    "detail": "oče: Georg Pošek · mati: Maria Strucelj · botri: Nikolaus Milch, Maria Milch",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1854,
    "date": "30. 10. 1854",
    "book": "01731",
    "img": "b049",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Anna",
    "detail": "oče: **Johann Pedirz** · mati: Anna Pošek · botri: Mathias Pošek, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1854,
    "date": "30. 3. 1854",
    "book": "01731",
    "img": "b046",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Joseph",
    "detail": "oče: Joseph [~] · mati: Anna Strucelj · botri: Mathias Plat, Anna [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1854,
    "date": "9. 5. 1854",
    "book": "01731",
    "img": "b047",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Jakob",
    "detail": "oče: Mathias Tomašič · mati: Maria Novak · botri: Mathias Plat, Anna Tomašič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1854,
    "date": "9. 8. 1854",
    "book": "01731",
    "img": "b048",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Katharina",
    "detail": "oče: Georg Jakoščič · mati: Anna [~] · botri: Anton [~], Margaretha [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1854,
    "date": "10. 12. 1854",
    "book": "01735",
    "img": "b135",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 44 let · [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1854,
    "date": "10. 5. 1854",
    "book": "01735",
    "img": "b132",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "N. [priimek ~] (otrok brez imena)",
    "detail": "[~] · 1 dan let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1854,
    "date": "11. 5. 1854",
    "book": "01735",
    "img": "b132",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 63 let · Gallenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1854,
    "date": "12. 5. 1854",
    "book": "01735",
    "img": "b132",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · ½ let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1854,
    "date": "13. 4. 1854",
    "book": "01735",
    "img": "b131",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 1 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1854,
    "date": "14. 11. 1854",
    "book": "01735",
    "img": "b135",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 66 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1854,
    "date": "14. 2. 1854",
    "book": "01735",
    "img": "b131",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Gertrud [priimek ~]",
    "detail": "ž · 24 let · [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1854,
    "date": "16. 6. 1854",
    "book": "01735",
    "img": "b133",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 68 let · Asthma [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1854,
    "date": "2. 4. 1854",
    "book": "01735",
    "img": "b131",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · [~] let · [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1854,
    "date": "2. 5. 1854",
    "book": "01735",
    "img": "b132",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Eva Pedvirz [~]",
    "detail": "ž · 31 let · Gallenfieber [~]; v viru »Eva Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1854,
    "date": "20. 4. 1854",
    "book": "01735",
    "img": "b132",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · nekaj min. let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1854,
    "date": "21. 2. 1854",
    "book": "01735",
    "img": "b131",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Jakob [priimek ~]",
    "detail": "m · 32 let · Gallenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1854,
    "date": "21. 9. 1854",
    "book": "01735",
    "img": "b134",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 68 let · [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1854,
    "date": "22. 5. 1854",
    "book": "01735",
    "img": "b132",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 29 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1854,
    "date": "23. 5. 1854",
    "book": "01735",
    "img": "b133",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 31 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1854,
    "date": "24. 6. 1854",
    "book": "01735",
    "img": "b133",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · [~] let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1854,
    "date": "26. 6. 1854",
    "book": "01735",
    "img": "b133",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · [~] let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1854,
    "date": "28. 5. 1854",
    "book": "01735",
    "img": "b133",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 2 mes. let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1854,
    "date": "29. 5. 1854",
    "book": "01735",
    "img": "b133",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Margareta [priimek ~]",
    "detail": "ž · [~] let · Nervenfieber [~]; datum po viru med vpisi junija — kronologija v viru ni stroga",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1854,
    "date": "3. 10. 1854",
    "book": "01735",
    "img": "b134",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 40 let · Gallenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1854,
    "date": "7. 12. 1854",
    "book": "01735",
    "img": "b135",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Michael [priimek ~]",
    "detail": "m · 72 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1854,
    "date": "7. 5. 1854",
    "book": "01735",
    "img": "b132",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 49 let · [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1854,
    "date": "8. 6. 1854",
    "book": "01735",
    "img": "b133",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 20 let · [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "m",
    "y": 1854,
    "date": "1. 2. 1854",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "18"
    ],
    "title": "Michl [~] (18, 20) — Katharina [~] (Pobrežje [~] 14, 23)",
    "detail": "ženin h. 18",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1854,
    "date": "15. 2. 1854",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "19"
    ],
    "title": "Misael [~] (19, 22, vdovec) — Katharina Pesdirz (Podzemelj [~] 10, 25)",
    "detail": "ženin h. 19",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1854,
    "date": "22. 2. 1854",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "19"
    ],
    "title": "Joseph [~] (19, 19) — Anna [~] (Dolenja vas [~] 3, 18)",
    "detail": "ženin h. 19",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1854,
    "date": "26. 2. 1854",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "34",
      "35"
    ],
    "title": "Georg [~] (35, 20) — Anna Pesdirz (Griblje 34, 17) — znotraj Gribelj",
    "detail": "ženin h. 35 · nevesta h. 34",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1854,
    "date": "26. 2. 1854",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "9"
    ],
    "title": "Johann [~] (9, 22) — Anna Pesdirz (Aichel [~] 4, 23)",
    "detail": "ženin h. 9",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1854,
    "date": "26. 2. 1854",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "34",
      "44"
    ],
    "title": "Joseph [~] (34, 35) — Anna [~] (Griblje 44, 19) — znotraj Gribelj",
    "detail": "ženin h. 34 · nevesta h. 44",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1854,
    "date": "26. 2. 1854",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "8"
    ],
    "title": "Mathias Minz [~] (8, 31) — Maria Plut (Krasinec 41, 15)",
    "detail": "ženin h. 8",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1854,
    "date": "8. 2. 1854",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "11"
    ],
    "title": "Niklas [~] (11, 18) — Maria [~] (Oblok [~] 18, 18)",
    "detail": "ženin h. 11",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1854,
    "date": "8. 2. 1854",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "11"
    ],
    "title": "Peter [~] (11, 40, vdovec) — Maria [~] (Dragatuš [~] 19, 24)",
    "detail": "ženin h. 11",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1855,
    "date": "1. 5. 1855",
    "book": "01731",
    "img": "b053",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Johann",
    "detail": "oče: Johann Strauß · mati: Anna Wablen · botri: Markus [~], Barbara [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1855,
    "date": "1. 5. 1855",
    "book": "01731",
    "img": "b052",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Klebec · mati: Gertrud Golob · botri: Mathias Plat, Maria [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1855,
    "date": "10. 10. 1855",
    "book": "01731",
    "img": "b055",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Maria",
    "detail": "oče: Georg Šimic · mati: **Anna Pedirz** · botri: **Georg Pedirz**, Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1855,
    "date": "14. 3. 1855",
    "book": "01731",
    "img": "b052",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Maria",
    "detail": "oče: Georg Bala · mati: Katharina Gregorič · botri: Georg [~], [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1855,
    "date": "15. 10. 1855",
    "book": "01731",
    "img": "b056",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Maria",
    "detail": "oče: Georg Simić · mati: Theresia Klepec · botri: Mathias [~], **Anna Pedirz**",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1855,
    "date": "2. 8. 1855",
    "book": "01731",
    "img": "b054",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Maria",
    "detail": "oče: Johann Lirič · mati: Maria Šunič · botri: **Markus Pedirz**, Katharina Šunič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1855,
    "date": "21. 4. 1855",
    "book": "01731",
    "img": "b052",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Georg",
    "detail": "oče: Michael Jurajščič · mati: Maria [~] · botri: **Markus Pedirz**, Maria Milch",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1855,
    "date": "22. 1. 1855",
    "book": "01731",
    "img": "b050",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Mathias",
    "detail": "oče: Michael Husič · mati: Maria Stubler · botri: Markus Pedirz, Eva Milch",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1855,
    "date": "22. 4. 1855",
    "book": "01731",
    "img": "b052",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Markus",
    "detail": "oče: Markus Strauß · mati: Barbara Rambich · botri: **Georg Pedirz**, Maria Husič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1855,
    "date": "24. 5. 1855",
    "book": "01731",
    "img": "b053",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Katharina",
    "detail": "oče: Johann Šimic · mati: Maria Jakoščič · botri: Mathias Stubler, Maria Krischan",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1855,
    "date": "29. 8. 1855",
    "book": "01731",
    "img": "b055",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Barbara",
    "detail": "oče: Johann Klobučar · mati: **Maria Pedirz** · botri: Markus Husič, Katharina Pedirz",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1855,
    "date": "31. 12. 1855",
    "book": "01731",
    "img": "b057",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Maria",
    "detail": "oče: Michael Jakoščič · mati: Katharina Jurajščič · botri: Johann Dragoš, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1855,
    "date": "8. 12. 1855",
    "book": "01731",
    "img": "b057",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Johann",
    "detail": "oče: Peter Weiß · mati: Maria Filak · botri: Markus Husič, Barbara [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1855,
    "date": "1. 3. 1855",
    "book": "01735",
    "img": "b136",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 2 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1855,
    "date": "1. 9. 1855",
    "book": "01735",
    "img": "b139",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 2 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1855,
    "date": "10. 6. 1855",
    "book": "01735",
    "img": "b137",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · ½ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1855,
    "date": "12. 7. 1855",
    "book": "01735",
    "img": "b138",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 1 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1855,
    "date": "13. 1. 1855",
    "book": "01735",
    "img": "b135",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "[ime ~]",
    "detail": "m · 68 let · Gallenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1855,
    "date": "15. 11. 1855",
    "book": "01735",
    "img": "b140",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Dorothea [priimek ~]",
    "detail": "ž · 17 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1855,
    "date": "17. 10. 1855",
    "book": "01735",
    "img": "b140",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · ¾ let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1855,
    "date": "17. 8. 1855",
    "book": "01735",
    "img": "b139",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Dorothea [priimek ~]",
    "detail": "ž · 62 let · Asthma [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1855,
    "date": "17. 9. 1855",
    "book": "01735",
    "img": "b140",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 2½ let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1855,
    "date": "18. 12. 1855",
    "book": "01735",
    "img": "b140",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 41 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1855,
    "date": "20. 9. 1855",
    "book": "01735",
    "img": "b140",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 28 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1855,
    "date": "21. 8. 1855",
    "book": "01735",
    "img": "b139",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Agnes [priimek ~]",
    "detail": "ž · ½ let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1855,
    "date": "21. 8. 1855",
    "book": "01735",
    "img": "b139",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 2½ let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1855,
    "date": "22. 8. 1855",
    "book": "01735",
    "img": "b139",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 8½ let · [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1855,
    "date": "27. 8. 1855",
    "book": "01735",
    "img": "b139",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Michael [priimek ~]",
    "detail": "m · 76 let · Gallenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1855,
    "date": "28. 3. 1855",
    "book": "01735",
    "img": "b136",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Georg Pedvirz [~]",
    "detail": "m · 46 let · Lungenentzündung [~]; v viru »Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1855,
    "date": "29. 8. 1855",
    "book": "01735",
    "img": "b139",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 50 let · [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1855,
    "date": "3. 11. 1855",
    "book": "01735",
    "img": "b140",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Jakob [priimek ~]",
    "detail": "m · 2 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1855,
    "date": "3. 4. 1855",
    "book": "01735",
    "img": "b136",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Johan Pedvirz [~]",
    "detail": "m · 3 let · Nervenfieber [~]; v viru »Pedvirz« [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1855,
    "date": "3. 9. 1855",
    "book": "01735",
    "img": "b139",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 40 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1855,
    "date": "30. 1. 1855",
    "book": "01735",
    "img": "b135",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · ½ let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1855,
    "date": "6. 6. 1855",
    "book": "01735",
    "img": "b137",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Barbara [priimek ~]",
    "detail": "ž · 2 let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1855,
    "date": "6. 6. 1855",
    "book": "01735",
    "img": "b137",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 37 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1855,
    "date": "6. 6. 1855",
    "book": "01735",
    "img": "b137",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · ½ let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1855,
    "date": "6. 7. 1855",
    "book": "01735",
    "img": "b137",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Michael [priimek ~]",
    "detail": "m · 1 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1855,
    "date": "6. 8. 1855",
    "book": "01735",
    "img": "b138",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 43 let · Cholera; v viru vzrok berljiv »Cholera«",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "m",
    "y": 1855,
    "date": "14. 11. 1855",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "29"
    ],
    "title": "Niklas [~] (29, 23) — Barbara [~] (Primostek [~] 2, 16)",
    "detail": "ženin h. 29",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1855,
    "date": "14. 2. 1855",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "17"
    ],
    "title": "Georg [~] (17, 19) — Barbara [~] (Krasinec 40, 19)",
    "detail": "ženin h. 17",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1855,
    "date": "14. 2. 1855",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "18"
    ],
    "title": "Georg [~] (18, 23) — Theresia [~] (Krasinec 2, 18)",
    "detail": "ženin h. 18",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1855,
    "date": "14. 2. 1855",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "4"
    ],
    "title": "Georg [~] (4, 47, vdovec) — Barbara [~] (Oblok [~] 18, 40, vdova Pesdirz [~])",
    "detail": "ženin h. 4",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1855,
    "date": "14. 2. 1855",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "6"
    ],
    "title": "Georg [~] (6, 26) — Maria [~] (Gradac [~] 23, 24)",
    "detail": "ženin h. 6",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1855,
    "date": "14. 2. 1855",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "3"
    ],
    "title": "Markus Mihatelič [~] (3, 34) — Maria Plut (Krasinec 36, 34)",
    "detail": "ženin h. 3",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1855,
    "date": "14. 2. 1855",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "26"
    ],
    "title": "Mathias Millik [~] (26, 20) — Helena Horvay [~] (Primostek [~] 16, 18)",
    "detail": "ženin h. 26",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1855,
    "date": "14. 2. 1855",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "6"
    ],
    "title": "Mathias Podana [~] (6, 29) — Barbara [~] (Krasinec 19, 30)",
    "detail": "ženin h. 6",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1855,
    "date": "14. 2. 1855",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "18",
      "2"
    ],
    "title": "Mathias [~] (2, 41, vdovec) — Anna [~] (Griblje 18, 26) — znotraj Gribelj",
    "detail": "ženin h. 2 · nevesta h. 18",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1855,
    "date": "14. 2. 1855 [~ leto 1855]",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "17"
    ],
    "title": "Mathias Mulz [~] (17, 41, vdovec) — Maria Filak (Gradac [~] 3, 34)",
    "detail": "ženin h. 17",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1855,
    "date": "23. 11. 1855",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "10",
      "23"
    ],
    "title": "Andreas [~] (10, 30) — Anna [~] (Griblje 23, 26) — nevesta hči iz Gribelj [~]",
    "detail": "ženin h. 10 · nevesta h. 23",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1855,
    "date": "23. 11. 1855",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "12",
      "8"
    ],
    "title": "Georg [~] (8, 19) — Anna [~] (Griblje 12, 19) — znotraj Gribelj",
    "detail": "ženin h. 8 · nevesta h. 12",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1855,
    "date": "23. 11. 1855",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "1",
      "43"
    ],
    "title": "Johann [~] (43, 32) — Maria [~] (Griblje 1, 42) — znotraj Gribelj",
    "detail": "ženin h. 43 · nevesta h. 1",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1855,
    "date": "23. 11. 1855",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "4"
    ],
    "title": "Mathias [~] (4, 24) — Maria [~] (Krasinec 28, 16)",
    "detail": "ženin h. 4",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1856,
    "date": "1. 1. 1856",
    "book": "01731",
    "img": "b057",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Joseph",
    "detail": "oče: Johann Jakoščič · mati: Eva Dragoš · botri: Mathias Dragoš, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1856,
    "date": "1. 11. 1856",
    "book": "01731",
    "img": "b062",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Nicolaus",
    "detail": "oče: Markus Strauß · mati: Barbara Rambich · botri: Michael Husič, **Katharina Pedirz**",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1856,
    "date": "11. 7. 1856",
    "book": "01731",
    "img": "b059",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Mathias",
    "detail": "oče: Johann Milch · mati: Anna Šimic · botri: Michael Husič, **Anna Pedirz**",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1856,
    "date": "14. 4. 1856",
    "book": "01731",
    "img": "b058",
    "house": "80",
    "hs": [
      "80"
    ],
    "title": "Anna",
    "detail": "oče: **Markus Pedirz** · mati: Margaretha Klebec · botri: Michael Husič, **Katharina Pedirz**",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1856,
    "date": "18. 3. 1856",
    "book": "01731",
    "img": "b058",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Franziska",
    "detail": "oče: Johann [~] · mati: Maria Šimic · botri: Johann Šimic, **Margaretha Pedirz**",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1856,
    "date": "18. 8. 1856",
    "book": "01731",
    "img": "b060",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Maria",
    "detail": "oče: Johann Dragoš · mati: Anna Dragoš · botri: Peter Jakoščič, Katharina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1856,
    "date": "19. 7. 1856",
    "book": "01731",
    "img": "b059",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Pošek · mati: **Maria Pedirz** · botri: **Georg Pedirz**, Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1856,
    "date": "20. 9. 1856",
    "book": "01731",
    "img": "b061",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Katharina",
    "detail": "oče: Michael Husič · mati: Maria Stubler · botri: Johann Milch, Maria [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1856,
    "date": "24. 2. 1856",
    "book": "01731",
    "img": "b057",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Anna",
    "detail": "oče: Markus [~] · mati: Anna [~] · botri: Nikolaus Milch, Katharina [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1856,
    "date": "24. 8. 1856",
    "book": "01731",
    "img": "b060",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Jakoščič · mati: **Maria Pedirz** · botri: **Peter Pedirz**, Maria [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1856,
    "date": "29. 3. 1856",
    "book": "01731",
    "img": "b058",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Georg",
    "detail": "oče: Markus Strauß · mati: Anna Šimic · botri: Mathias Klobučar, Katharina Šimic",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1856,
    "date": "3. 7. 1856",
    "book": "01731",
    "img": "b059",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Maria",
    "detail": "oče: **Georg Pedirz** · mati: Anna Brinc · botri: **Georg Pedirz**, Anna [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1856,
    "date": "4. 10. 1856",
    "book": "01731",
    "img": "b061",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Johann",
    "detail": "oče: Jakob Ruban · mati: Maria Tomašič · botri: Nikolaus Milch, **Eva Pedirz**",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1856,
    "date": "5. 12. 1856",
    "book": "01731",
    "img": "b063",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias Milch · mati: Katharina Šimic · botri: Michael Jurajščič, Barbara [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1856,
    "date": "6. 8. 1856",
    "book": "01731",
    "img": "b060",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Georg",
    "detail": "oče: Nikolaus Milch · mati: Margaretha Lodarič · botri: Jakob [~], Anna [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1856,
    "date": "9. 11. 1856",
    "book": "01731",
    "img": "b062",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Katharina",
    "detail": "oče: Peter Klobučar · mati: Maria Jakoščič · botri: Mathias [~], **Maria Pedirz**",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1856,
    "date": "1. 10. 1856",
    "book": "01735",
    "img": "b143",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Tobias [priimek ~]",
    "detail": "m · 64 let · Asthma [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1856,
    "date": "1. 12. 1856",
    "book": "01735",
    "img": "b143",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 28 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1856,
    "date": "10. 4. 1856",
    "book": "01735",
    "img": "b141",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "[ime ~]",
    "detail": "m · 84 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1856,
    "date": "10. 8. 1856",
    "book": "01735",
    "img": "b142",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 4 let · [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1856,
    "date": "11. 11. 1856",
    "book": "01735",
    "img": "b143",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 47 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1856,
    "date": "11. 3. 1856",
    "book": "01735",
    "img": "b141",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Agnes [priimek ~]",
    "detail": "ž · 17 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1856,
    "date": "16. 9. 1856",
    "book": "01735",
    "img": "b142",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Ursula [priimek ~]",
    "detail": "ž · 40 let · [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1856,
    "date": "18. 9. 1856",
    "book": "01735",
    "img": "b143",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Agnes [priimek ~]",
    "detail": "ž · 3 let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1856,
    "date": "19. 3. 1856",
    "book": "01735",
    "img": "b141",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 42 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1856,
    "date": "2. 6. 1856",
    "book": "01735",
    "img": "b142",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Anton Posalle [~]",
    "detail": "m · 28 let · [~]; priimek v viru tujeroden [~], zapisan dobesedno",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1856,
    "date": "2. 9. 1856",
    "book": "01735",
    "img": "b142",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 1 let · [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1856,
    "date": "20. 11. 1856",
    "book": "01735",
    "img": "b143",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 7 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1856,
    "date": "20. 5. 1856",
    "book": "01735",
    "img": "b142",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 44 let · Magenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1856,
    "date": "21. 2. 1856",
    "book": "01735",
    "img": "b141",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 62 let · Asthma [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1856,
    "date": "26. 5. 1856",
    "book": "01735",
    "img": "b142",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Margareta [priimek ~]",
    "detail": "ž · 2 dni let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1856,
    "date": "27. 1. 1856",
    "book": "01735",
    "img": "b141",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 6 ted. let · Schwäche [~]; vpis v viru prečrtan [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1856,
    "date": "28. 7. 1856",
    "book": "01735",
    "img": "b142",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Barbara [priimek ~]",
    "detail": "ž · 1 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1856,
    "date": "28. 7. 1856",
    "book": "01735",
    "img": "b142",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 64 let · Entkräftung [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1856,
    "date": "30. 3. 1856",
    "book": "01735",
    "img": "b141",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 3 let · [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1856,
    "date": "31. 5. 1856",
    "book": "01735",
    "img": "b142",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Jakob [priimek ~]",
    "detail": "m · 10 let · [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1856,
    "date": "4. 11. 1856",
    "book": "01735",
    "img": "b143",
    "house": "73",
    "hs": [
      "73"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 1 ted. let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1856,
    "date": "4. 3. 1856",
    "book": "01735",
    "img": "b141",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 69 let · Entkräftung [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1856,
    "date": "4. 4. 1856",
    "book": "01735",
    "img": "b141",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 3½ let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1856,
    "date": "5. 3. 1856",
    "book": "01735",
    "img": "b141",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Eva [priimek ~]",
    "detail": "ž · 6 dni let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1856,
    "date": "8. 8. 1856",
    "book": "01735",
    "img": "b142",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 1 let · Fraisen [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1856,
    "date": "9. 11. 1856",
    "book": "01735",
    "img": "b143",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 10 let · Zehrfieber [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1856,
    "date": "22. 1. 1856",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "18"
    ],
    "title": "Mathias [~] (18, 23) — Katharina [~] (Krasinec 32, 17)",
    "detail": "ženin h. 18",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1856,
    "date": "23. 1. 1856",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "24",
      "6"
    ],
    "title": "Peter [~] (24, 21) — Barbara Gzuberin [~] (Griblje 6, 19) — znotraj Gribelj",
    "detail": "ženin h. 24 · nevesta h. 6",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1856,
    "date": "30. 1. 1856",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "42"
    ],
    "title": "Mathias Plut (42, 49) — Maria [~] (Gradac 19, 36)",
    "detail": "ženin h. 42",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1856,
    "date": "30. 1. 1856",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "8"
    ],
    "title": "Mathias [~] (8, 48, vdovec) — Maria [~] (Dragatuš [~] 3, 47, vdova)",
    "detail": "ženin h. 8",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1857,
    "date": "11. 10. 1857",
    "book": "01731",
    "img": "b069",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Nicolaus",
    "detail": "oče: Mathias Stubler · mati: **Anna Pedice** · botri: Georg Jakoščič, Eva [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1857,
    "date": "13. 8. 1857",
    "book": "01731",
    "img": "b068",
    "house": "79",
    "hs": [
      "79"
    ],
    "title": "Joannes",
    "detail": "oče: Johann Križe · mati: Katharina Simić · botri: Mathias Jakoščič, Maria Muc",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1857,
    "date": "13. 9. 1857",
    "book": "01731",
    "img": "b069",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Matthias",
    "detail": "oče: Johann Brinc · mati: Barbara Gabrijan · botri: Mathias [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1857,
    "date": "14. 5. 1857",
    "book": "01731",
    "img": "b067",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Anna",
    "detail": "oče: Johann Urik · mati: Maria Filak · botri: Mathias Strucel, Anna Križan",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1857,
    "date": "15. 8. 1857",
    "book": "01731",
    "img": "b068",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Catharina",
    "detail": "oče: Johann Štaus · mati: Anna Stubler · botri: Mathias Strucel, Maria [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1857,
    "date": "17. 10. 1857",
    "book": "01731",
    "img": "b069",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Michael",
    "detail": "oče: **Johann Padirec** · mati: Maria Brinc · botri: **Georg Padirec**, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1857,
    "date": "17. 12. 1857",
    "book": "01731",
    "img": "b071",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Anna",
    "detail": "oče: Johann Filak · mati: Anna Dehlič · botri: Johann Štraus, Katharina Zilko",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1857,
    "date": "2. 1. 1857",
    "book": "01731",
    "img": "b064",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Mathias",
    "detail": "oče: Markus Husič · mati: Anna Stubler · botri: Johann Klobučar, Anna [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1857,
    "date": "21. 3. 1857",
    "book": "01731",
    "img": "b065",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Margareth",
    "detail": "oče: Johann Jakoščič · mati: Maria Križan · botri: Georg Žunič, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1857,
    "date": "21. 8. 1857",
    "book": "01731",
    "img": "b068",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Georg",
    "detail": "oče: Georg Šimić · mati: Margaretha Klepec · botri: Mathias Peček, Ana Padirca",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1857,
    "date": "3. 11. 1857",
    "book": "01731",
    "img": "b070",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Andreas",
    "detail": "oče: — · mati: Maria Starašinič · botri: Janko [~], Maria [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1857,
    "date": "5. 4. 1857",
    "book": "01731",
    "img": "b065",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Joannes",
    "detail": "oče: Markus Pošek · mati: Anna Brinc · botri: Nikolaus Muc, Katharina Cajner",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1857,
    "date": "5. 6. 1857",
    "book": "01731",
    "img": "b067",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Anna",
    "detail": "oče: Jakob Simić · mati: Maria Požek · botri: Johann Husič, Maria Stubler",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1857,
    "date": "1. 12. 1857",
    "book": "04106",
    "img": "b006",
    "house": "[brez št. ~]",
    "hs": [],
    "title": "Maria [priimek ~]",
    "detail": "ž · 44 let · Magenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1857,
    "date": "10. 12. 1857",
    "book": "04106",
    "img": "b007",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Lorenza Križan [~]",
    "detail": "ž · 73 let · Lungenentzündung",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1857,
    "date": "11. 8. 1857",
    "book": "04106",
    "img": "b004",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Maria Dragač [~]",
    "detail": "ž · 1 let · Keuchhusten",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1857,
    "date": "15. 9. 1857",
    "book": "04106",
    "img": "b006",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 1 let · Abzehrung",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1857,
    "date": "24. 8. 1857",
    "book": "04106",
    "img": "b005",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Georg Križan [~]",
    "detail": "m · 1 let · Auszehrung",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1857,
    "date": "26. 1. 1857",
    "book": "04106",
    "img": "b002",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Ivan [priimek ~]",
    "detail": "m · 66 let · [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1857,
    "date": "26. 2. 1857",
    "book": "04106",
    "img": "b002",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 46 let · Asthma; priimek v viru podoben »Pedič« [~] — zapisan kot negotovo branje, brez sklepa",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1857,
    "date": "3. 9. 1857",
    "book": "04106",
    "img": "b005",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 66 let · Magenentzündung",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1857,
    "date": "31. 8. 1857",
    "book": "04106",
    "img": "b005",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Ana [priimek ~]",
    "detail": "ž · 3 mes. let · Keuchhusten",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1857,
    "date": "6. 2. 1857",
    "book": "04106",
    "img": "b002",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 60 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1857,
    "date": "1. 2. 1857",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "3",
      "7"
    ],
    "title": "Franc Totter [~] (7, 24) — Margaretha … [~] (Griblje 3, 17) — znotraj Gribelj",
    "detail": "ženin h. 7 · nevesta h. 3",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1857,
    "date": "18. 2. 1857",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "34"
    ],
    "title": "Johann Filak (34, 24) — Ana Diklić (Mala … na Hrvaškem 2, 19)",
    "detail": "ženin h. 34",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1857,
    "date": "18. 2. 1857",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "44"
    ],
    "title": "Mathias Kuncel (44, 19) — Anna Križan (Otok 34, 16)",
    "detail": "ženin h. 44",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1857,
    "date": "27. 5. 1857",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "49"
    ],
    "title": "Georg Stubler (Cerkovice 1, 43, vdovec) — Katharina Pesdirc Šimič (Griblje 49, 24)",
    "detail": "nevesta h. 49",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "m",
    "y": 1857,
    "date": "27. 5. 1857",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "32",
      "53"
    ],
    "title": "Mathias Urik [~] (32, 26) — Maria Dohleč (Griblje 53, 21) — znotraj Gribelj",
    "detail": "ženin h. 32 · nevesta h. 53",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1858,
    "date": "14. 2. 1858",
    "book": "01731",
    "img": "b073",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Barbara",
    "detail": "oče: Johann Tomić · mati: Maria Jakoščič · botri: Georg [~], Marina [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1858,
    "date": "14. 8. 1858",
    "book": "01731",
    "img": "b076",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Catharina",
    "detail": "oče: **Markus Perdirec** · mati: Margaretha Klepec · botri: **Georg Perdirec**, Ana Husič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1858,
    "date": "15. 2. 1858",
    "book": "01731",
    "img": "b073",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Mathias",
    "detail": "oče: Markus Krizan · mati: Anna Štegina · botri: Anton Urik, Stefan Klobučar",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1858,
    "date": "17. 1. 1858",
    "book": "01731",
    "img": "b072",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Peček · mati: **Maria Padirec** · botri: **Georg Padirec**, Urša Novak",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1858,
    "date": "18. 8. 1858",
    "book": "01731",
    "img": "b076",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Michael",
    "detail": "oče: Johann Pošek · mati: Barbara Dragos · botri: Michael Husič, Katharina Malešič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1858,
    "date": "19. 2. 1858",
    "book": "01731",
    "img": "b073",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Anna",
    "detail": "oče: — · mati: Maria Simić · botri: Anna Filak",
    "u": false,
    "tw": true,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1858,
    "date": "19. 2. 1858",
    "book": "01731",
    "img": "b073",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Maria",
    "detail": "oče: — · mati: Maria Simić · botri: Anna Filak",
    "u": false,
    "tw": true,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1858,
    "date": "19. 9. 1858",
    "book": "01731",
    "img": "b078",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Strucel · mati: Anna Krizan · botri: Anton Klobučar, Agnes Klobučar",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1858,
    "date": "23. 5. 1858",
    "book": "01731",
    "img": "b075",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Joannes",
    "detail": "oče: **Georg Perdirec** · mati: Katharina Starasinić · botri: **Markus Perdirec**, **Anna Perdirec**",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1858,
    "date": "23. 8. 1858",
    "book": "01731",
    "img": "b077",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Joannes",
    "detail": "oče: Johann Brinc · mati: Maria Simić · botri: Mathias Stubler, **Anna Padirec**",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1858,
    "date": "24. 5. 1858",
    "book": "01731",
    "img": "b075",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Matthias",
    "detail": "oče: Mathias Stubler · mati: Maria Gabrijan · botri: Josip Strucel, Barbara Brinc",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1858,
    "date": "28. 11. 1858",
    "book": "01731",
    "img": "b079",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Nicolaus",
    "detail": "oče: Mathias Mihelič · mati: Katharina Simić · botri: Johann Peček, Maria Brinc",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1858,
    "date": "3. 3. 1858",
    "book": "01731",
    "img": "b073",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Catharina",
    "detail": "oče: Michael Jurjefčič · mati: Maria Jaklovčič · botri: **Markus Padirec**, Katharina Milik",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1858,
    "date": "4. 3. 1858",
    "book": "01731",
    "img": "b074",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Maria",
    "detail": "oče: Georg Zilko · mati: Katharina Krizman · botri: **Markus Padirec**, Anna Filak",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1858,
    "date": "5. 4. 1858",
    "book": "01731",
    "img": "b074",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Milik · mati: Helena Tome · botri: Nikola Jaklič, Anna Kurc",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1858,
    "date": "9. 7. 1858",
    "book": "01731",
    "img": "b076",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "N. N.",
    "detail": "oče: Johann Krizan · mati: Anna Filak · botri: —",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1858,
    "date": "1. 8. 1858",
    "book": "04106",
    "img": "b010",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Margareth [priimek ~]",
    "detail": "ž · 3½ let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1858,
    "date": "13. 6. 1858",
    "book": "04106",
    "img": "b009",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Jakob [priimek ~]",
    "detail": "m · 60 let · Abzehrung",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1858,
    "date": "20. 2. 1858",
    "book": "04106",
    "img": "b008",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Maria Pezdirc [~]",
    "detail": "ž · 49 let · Zehrfieber; v viru branje priimka »Pezdirc« [~], vdova",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1858,
    "date": "21. 2. 1858",
    "book": "04106",
    "img": "b008",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 2 dni let · Frühgeburt",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1858,
    "date": "21. 2. 1858",
    "book": "04106",
    "img": "b008",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · [~] let · [~]; ločena vrstica iste hiše in datuma — šteta posebej, brez sklepa",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1858,
    "date": "21. 6. 1858",
    "book": "04106",
    "img": "b009",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "N. [priimek ~] (otrok brez imena)",
    "detail": "[~] · 0 let · Frühgeburt",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1858,
    "date": "26. 9. 1858",
    "book": "04106",
    "img": "b010",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 18 let · Kindbettfieber",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1858,
    "date": "30. 9. 1858",
    "book": "04106",
    "img": "b010",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Markus Pezdirc [~]",
    "detail": "m · 8 let · Durchfall; v viru branje priimka »Pezdirc« [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1858,
    "date": "9. 4. 1858",
    "book": "04106",
    "img": "b009",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 7 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1858,
    "date": "9. 7. 1858",
    "book": "04106",
    "img": "b010",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "N. Križan [~] (otrok brez imena)",
    "detail": "[~] · 0 let · težek porod (v viru »schwere Entbindung«)",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "m",
    "y": 1858,
    "date": "10. 2. 1858",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "34",
      "35"
    ],
    "title": "Mathias Dohlič (35, 20) — Maria Stevič (Griblje 34, 18)",
    "detail": "ženin h. 35 · nevesta h. 34",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1858,
    "date": "10. 2. 1858",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "37"
    ],
    "title": "Mihael Stevič (37, 22) — Anna Filak (Lemeš 20, 20)",
    "detail": "ženin h. 37",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1858,
    "date": "19. 5. 1858",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "14",
      "74"
    ],
    "title": "Misael Pezdirc (14, 20) — Anna Brina (Griblje 74, 19) — znotraj Gribelj",
    "detail": "ženin h. 14 · nevesta h. 74",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "m",
    "y": 1858,
    "date": "4. 8. 1858",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "26",
      "27"
    ],
    "title": "Mathias Malešič (27, 65) — Barbara Brina (Griblje 26, 38) — znotraj Gribelj",
    "detail": "ženin h. 27 · nevesta h. 26",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1859,
    "date": "1. 4. 1859",
    "book": "01731",
    "img": "b082",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Georg",
    "detail": "oče: Johann Klobučar · mati: **Maria Perdirec** · botri: Mathias Strucel, Anna Hlebec",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1859,
    "date": "10. 12. 1859",
    "book": "01731",
    "img": "b088",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Anna",
    "detail": "oče: Georg Simić · mati: Margaretha Klepec · botri: Mathias Peček, Katarina Šimić",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1859,
    "date": "10. 6. 1859",
    "book": "01731",
    "img": "b084",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Margareth",
    "detail": "oče: Josip Jakoščič · mati: Anna Dragos · botri: Mathias Dragos, Anna Dragos",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1859,
    "date": "11. 11. 1859",
    "book": "01731",
    "img": "b087",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Mathias",
    "detail": "oče: Anton Peček · mati: **Maria Perdirec** · botri: **Georg Perdirec**, Katarina Novak",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1859,
    "date": "14. 10. 1859",
    "book": "01731",
    "img": "b086",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Markus",
    "detail": "oče: Markus Strauß · mati: Barbara Žarkovič · botri: **Georg Perdirec**, **Maria Perdirec**",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1859,
    "date": "15. 4. 1859",
    "book": "01731",
    "img": "b082",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Georg",
    "detail": "oče: — · mati: Katharina Strucel · botri: Mathias Žunič, Maria Brinc",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1859,
    "date": "16. 9. 1859",
    "book": "01731",
    "img": "b085",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Johann",
    "detail": "oče: Johann Klobučar · mati: Maria Stabler · botri: Johann Klobučar, Anna Štraus",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1859,
    "date": "19. 9. 1859",
    "book": "01731",
    "img": "b086",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Catharina",
    "detail": "oče: Markus Peček · mati: Anna Brinc · botri: Georg Žunič, Maria Muc",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1859,
    "date": "21. 5. 1859",
    "book": "01731",
    "img": "b083",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Anna",
    "detail": "oče: Johann Križe · mati: Katharina Simić · botri: Mathias Jakoščič, Maria Muc",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1859,
    "date": "22. 7. 1859",
    "book": "01731",
    "img": "b084",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Barbara",
    "detail": "oče: Mathias Malešič · mati: Barbara Brinc · botri: Georg Simić, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1859,
    "date": "27. 4. 1859",
    "book": "01731",
    "img": "b083",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Peter",
    "detail": "oče: Anton Simić · mati: Maria Peček · botri: Mathias Strucel, Maria Stubler",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1859,
    "date": "28. 5. 1859",
    "book": "01731",
    "img": "b084",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "N.",
    "detail": "oče: Mathias Štraus · mati: Anna Pausic · botri: —",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1859,
    "date": "6. 10. 1859",
    "book": "01731",
    "img": "b086",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Catharina",
    "detail": "oče: Johann Filak · mati: Anna Dohlić · botri: Johann Štraus, Katharina Želko",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1859,
    "date": "6. 12. 1859",
    "book": "01731",
    "img": "b088",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria",
    "detail": "oče: Andreas Totter · mati: Margaretha Strucel · botri: Wenzel Jäger, Paula Jäger",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1859,
    "date": "7. 11. 1859",
    "book": "01731",
    "img": "b087",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Joanes",
    "detail": "oče: Georg Žunič · mati: Katarina Peček · botri: Georg Brinc, Katarina Filak",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1859,
    "date": "7. 3. 1859",
    "book": "01731",
    "img": "b081",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Johann",
    "detail": "oče: Georg Simić · mati: **Anna Perdirec** · botri: Mathias Novak, **Katharina Perdirec**",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1859,
    "date": "7. 3. 1859",
    "book": "01731",
    "img": "b081",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "N. Husič",
    "detail": "oče: Michael Husič · mati: Maria Stubler · botri: —",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1859,
    "date": "9. 10. 1859",
    "book": "01731",
    "img": "b086",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Nicolaus",
    "detail": "oče: Johann Krizan · mati: Maria Simić · botri: Josip Simić, **Margaretha Perdirec**",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1859,
    "date": "10. 10. 1859",
    "book": "04106",
    "img": "b017",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 3 let · Magenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1859,
    "date": "11. 5. 1859",
    "book": "04106",
    "img": "b013",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 1 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1859,
    "date": "12. 11. 1859",
    "book": "04106",
    "img": "b018",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 69 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1859,
    "date": "13. 2. 1859",
    "book": "04106",
    "img": "b012",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Barbara Dragač [~]",
    "detail": "ž · 30 let · Gallenfieber",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1859,
    "date": "14. 12. 1859",
    "book": "04106",
    "img": "b019",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 58 let · Magenkrampf",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1859,
    "date": "14. 8. 1859",
    "book": "04106",
    "img": "b016",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 28 let · Nervenfieber",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1859,
    "date": "16. 4. 1859",
    "book": "04106",
    "img": "b013",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 2 let · Abzehrung",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1859,
    "date": "18. 5. 1859",
    "book": "04106",
    "img": "b014",
    "house": "73",
    "hs": [
      "73"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 30 let · ob porodu (v viru »an der Entbindung«)",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1859,
    "date": "19. 4. 1859",
    "book": "04106",
    "img": "b013",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Ana Križan [~]",
    "detail": "ž · 63 let · Gallenfieber",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1859,
    "date": "21. 5. 1859",
    "book": "04106",
    "img": "b013",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Ana [priimek ~]",
    "detail": "ž · [~] let · Frühgeburt [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1859,
    "date": "23. 3. 1859",
    "book": "04106",
    "img": "b012",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 10 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1859,
    "date": "23. 8. 1859",
    "book": "04106",
    "img": "b016",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · [~] let · padec z drevesa (v viru »vom Baum gefallen«)",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1859,
    "date": "24. 10. 1859",
    "book": "04106",
    "img": "b018",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Peter Pezdirc",
    "detail": "m · 58 let · [~]; v viru priimek zapisan »Pezdirc«",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1859,
    "date": "27. 1. 1859",
    "book": "04106",
    "img": "b011",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 1 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1859,
    "date": "27. 8. 1859",
    "book": "04106",
    "img": "b016",
    "house": "76",
    "hs": [
      "76"
    ],
    "title": "Barbara [priimek ~]",
    "detail": "ž · 76 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1859,
    "date": "28. 5. 1859",
    "book": "04106",
    "img": "b014",
    "house": "75",
    "hs": [
      "75"
    ],
    "title": "N. [priimek ~] (otrok brez imena)",
    "detail": "[~] · — let · Frühgeburt",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1859,
    "date": "28. 8. 1859",
    "book": "04106",
    "img": "b016",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 5 let · Nervenfieber",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1859,
    "date": "30. 9. 1859",
    "book": "04106",
    "img": "b017",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Clara Pezdirc",
    "detail": "ž · 23 let · Lungensucht; v viru priimek zapisan »Pezdirc«",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1859,
    "date": "5. 12. 1859",
    "book": "04106",
    "img": "b019",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Johan Pezdirc",
    "detail": "m · 18 let · Nervenfieber; v viru priimek zapisan »Pezdirc«",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1859,
    "date": "7. 3. 1859",
    "book": "04106",
    "img": "b012",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "N. [priimek ~] (nedonošen otrok)",
    "detail": "[~] · ½ ure let · Frühgeburt",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1859,
    "date": "7. 8. 1859",
    "book": "04106",
    "img": "b015",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 34 let · Typhus [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1859,
    "date": "8. 8. 1859",
    "book": "04106",
    "img": "b015",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 3 mes. let · Abmagerung",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1859,
    "date": "9. 7. 1859",
    "book": "04106",
    "img": "b015",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Johan Pezdirc",
    "detail": "m · 47 let · Brustwassersucht [~]; v viru priimek zapisan »Pezdirc«",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "m",
    "y": 1859,
    "date": "20. 11. 1859",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "21",
      "64"
    ],
    "title": "Johann Peček (21, 38, vdovec) — Barbara Verbičan (Griblje 64, 28) — znotraj Gribelj",
    "detail": "ženin h. 21 · nevesta h. 64",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1859,
    "date": "9. 11. 1859",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "14"
    ],
    "title": "Johann Križa (14, 27, vdovec) — Katarina Jaklič (Lemeš 16, 21)",
    "detail": "ženin h. 14",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1860,
    "date": "11. 9. 1860",
    "book": "01731",
    "img": "b093",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Anna",
    "detail": "oče: **Michael Perdirec** · mati: Anna Brinc · botri: Mathias Peček, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1860,
    "date": "14. 3. 1860",
    "book": "01731",
    "img": "b089",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Maria",
    "detail": "oče: Markus Kure · mati: Anna Skala · botri: Georg Tasić, Margaretha Kralj",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1860,
    "date": "15. 4. 1860",
    "book": "01731",
    "img": "b090",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Georg",
    "detail": "oče: Johann Štraus · mati: Anna Stubler · botri: Mathias Stancel, Maria Husič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1860,
    "date": "18. 10. 1860",
    "book": "01731",
    "img": "b094",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Georg",
    "detail": "oče: Georg Želko · mati: Katharina Krizan · botri: Johann Filak, **Margaretha Pedirec**",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1860,
    "date": "19. 8. 1860",
    "book": "01731",
    "img": "b093",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Catharina",
    "detail": "oče: Peter Urik · mati: Maria Filak · botri: Mathias Strucel, Anna Krizan",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1860,
    "date": "22. 9. 1860",
    "book": "01731",
    "img": "b094",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Anna",
    "detail": "oče: Johann Klobučar · mati: Maria Jakoščič · botri: Johann Pezdirec, Agnes Strucel",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1860,
    "date": "25. 9. 1860",
    "book": "01731",
    "img": "b094",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Catharina",
    "detail": "oče: Johann Križe · mati: Katharina Jahlič · botri: Nikolaus Muc, Anna Kralj",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1860,
    "date": "28. 6. 1860",
    "book": "01731",
    "img": "b091",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Anna",
    "detail": "oče: Johann Jakoščič · mati: Maria Krizan · botri: Johann Dragos, Katarina Žunič",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1860,
    "date": "28. 9. 1860",
    "book": "01731",
    "img": "b094",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Peter",
    "detail": "oče: Johann Brinc · mati: Barbara Gabrijan · botri: Mathias Stubler, Maria Strucelj",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1860,
    "date": "3. 8. 1860",
    "book": "01731",
    "img": "b092",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Nicolaus",
    "detail": "oče: Michael Husič · mati: Maria Stubler · botri: Johann Milik, **Maria Pedirec**",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1860,
    "date": "4. 11. 1860",
    "book": "01731",
    "img": "b095",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Catharina",
    "detail": "oče: **Josip Perdirec** · mati: Maria Brinc · botri: Peter Klobučar, **Urša Perdirec**",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1860,
    "date": "4. 12. 1860",
    "book": "01731",
    "img": "b095",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Catharina",
    "detail": "oče: Mathias Strauß · mati: Katharina Klobučar · botri: Jakob Simić, Anna Simić",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1860,
    "date": "7. 1. 1860",
    "book": "01731",
    "img": "b088",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Mathias",
    "detail": "oče: Johann Simić · mati: Anna Milch · botri: Markus Štraus, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1860,
    "date": "1. 5. 1860",
    "book": "04106",
    "img": "b021",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Barbara [priimek ~]",
    "detail": "ž · 59 let · Entkräftung",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1860,
    "date": "1. 5. 1860",
    "book": "04106",
    "img": "b021",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Mathias Pezdirc",
    "detail": "m · 64 let · Lungenlähmung; v viru priimek zapisan »Pezdirc«, stan »Auszügler«",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1860,
    "date": "10. 10. 1860",
    "book": "04106",
    "img": "b024",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Barbara [priimek ~]",
    "detail": "ž · 23 let · Kindbettfieber",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1860,
    "date": "10. 12. 1860",
    "book": "04106",
    "img": "b025",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 6 dni let · Convulsionen",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1860,
    "date": "13. 12. 1860",
    "book": "04106",
    "img": "b025",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 37 let · Kindbettfieber",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1860,
    "date": "16. 5. 1860",
    "book": "04106",
    "img": "b022",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 8 mes. let · Würmer",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1860,
    "date": "24. 2. 1860",
    "book": "04106",
    "img": "b020",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Joseph [priimek ~]",
    "detail": "m · 40 let · Brustkrankheit [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1860,
    "date": "29. 1. 1860",
    "book": "04106",
    "img": "b020",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 27 let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1860,
    "date": "9. 11. 1860",
    "book": "04106",
    "img": "b024",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Mathias Pezdirc",
    "detail": "m · 54 let · Abzehrung [~]; v viru priimek zapisan »Pezdirc«",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1860,
    "date": "15. 2. 1860",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "44",
      "56"
    ],
    "title": "Mathias Strucelj (44, 21, vdovec) — Agnes Klobučar (Griblje 56, 22) — znotraj Gribelj",
    "detail": "ženin h. 44 · nevesta h. 56",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1860,
    "date": "30. 1. 1860",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "53",
      "64"
    ],
    "title": "Mathias Verbičan (64, 20) — Anna Posdirc (Griblje 53, 24) — znotraj Gribelj",
    "detail": "ženin h. 64 · nevesta h. 53",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1861,
    "date": "11. 1. 1861",
    "book": "01731",
    "img": "b096",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Johann",
    "detail": "oče: Markus Krizan · mati: Anna Štegina · botri: Mathias Klobučar, Maria Jakše",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1861,
    "date": "11. 12. 1861",
    "book": "01731",
    "img": "b103",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Georg",
    "detail": "oče: Mathias Peček · mati: **Maria Pezdirec** · botri: **Georg Pezdirec**, Katarina Novak",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1861,
    "date": "14. 3. 1861",
    "book": "01731",
    "img": "b097",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Verbiščar · mati: **Anna Pezdirec** · botri: **Peter Pezdirec**, Maria Požek",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1861,
    "date": "16. 5. 1861",
    "book": "01731",
    "img": "b098",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Nicolaus",
    "detail": "oče: Markus Peček · mati: Anna Brinc · botri: Anton Žilko, Maria Muc",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1861,
    "date": "17. 3. 1861",
    "book": "01731",
    "img": "b097",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Barbara",
    "detail": "oče: Johann Dragos · mati: Anna Dragos · botri: Anton Jakoščič, Katarina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1861,
    "date": "18. 4. 1861",
    "book": "01731",
    "img": "b098",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Marcus",
    "detail": "oče: **Georg Pezdirec** · mati: Katharina Starasinić · botri: **Markus Pezdirec**, **Maria Pezdirec**",
    "u": false,
    "tw": true,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1861,
    "date": "18. 4. 1861",
    "book": "01731",
    "img": "b098",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Michael",
    "detail": "oče: **Georg Pezdirec** · mati: Katharina Starasinić · botri: **Markus Pezdirec**, **Maria Pezdirec**",
    "u": false,
    "tw": true,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1861,
    "date": "19. 5. 1861",
    "book": "01731",
    "img": "b098",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Markus",
    "detail": "oče: **Markus Pezdirec** · mati: Margaretha Klepec · botri: **Georg Pezdirec**, Anna Husič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1861,
    "date": "25. 2. 1861",
    "book": "01731",
    "img": "b097",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Krucel · mati: Agnes Klobučar · botri: Peter Klobučar, Katarina Kralj",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1861,
    "date": "28. 12. 1861",
    "book": "01731",
    "img": "b103",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Brinc · mati: Maria Milch · botri: Mathias Peček, Maria Stabler",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1861,
    "date": "30. 10. 1861",
    "book": "01731",
    "img": "b102",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Maria",
    "detail": "oče: Ivan Filak · mati: Anna Dehlič · botri: Georg Želko, Anna Kraus",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1861,
    "date": "5. 12. 1861",
    "book": "01731",
    "img": "b103",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Katharina",
    "detail": "oče: Georg Simić · mati: Theresia Klepec · botri: Mathias Peček, **Anna Pezdirec**",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1861,
    "date": "10. 10. 1861",
    "book": "04106",
    "img": "b029",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 3 let · Ruhr",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1861,
    "date": "13. 7. 1861",
    "book": "04106",
    "img": "b028",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 57 let · Abzehrung",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1861,
    "date": "15. 3. 1861",
    "book": "04106",
    "img": "b026",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 47 let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1861,
    "date": "15. 8. 1861",
    "book": "04106",
    "img": "b029",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 12 let · Abzehrung",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1861,
    "date": "16. 12. 1861",
    "book": "04106",
    "img": "b030",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 2 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1861,
    "date": "19. 4. 1861",
    "book": "04106",
    "img": "b026",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Katharina Pezdirc",
    "detail": "ž · 74½ let · Altersschwäche [~]; v viru priimek zapisan »Pezdirc«",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1861,
    "date": "20. 4. 1861",
    "book": "04106",
    "img": "b026",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Michael Pezdirc",
    "detail": "m · 2 dni let · Schwäche; v viru priimek zapisan »Pezdirc«",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1861,
    "date": "23. 4. 1861",
    "book": "04106",
    "img": "b026",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Markus Pezdirc",
    "detail": "m · 5 dni let · Schwäche; v viru priimek zapisan »Pezdirc«",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1861,
    "date": "24. 7. 1861",
    "book": "04106",
    "img": "b028",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Katharina Klobučar [~]",
    "detail": "ž · 15 let · Abzehrung",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1861,
    "date": "27. 3. 1861",
    "book": "04106",
    "img": "b026",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 46 let · Lungenentzündung",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "m",
    "y": 1861,
    "date": "30. 1. 1861",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "72"
    ],
    "title": "Markus Straus (72, 26) — Katharina Dragoš (Dragoše 5, 24)",
    "detail": "ženin h. 72",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1861,
    "date": "30. 1. 1861",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "60",
      "7"
    ],
    "title": "Nicolaus Želko (60, 29) — Anna Žunič (Griblje 7, 19) — znotraj Gribelj",
    "detail": "ženin h. 60 · nevesta h. 7",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1861,
    "date": "6. 2. 1861",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "24",
      "71"
    ],
    "title": "Peter Brinc (24, 27, vdovec) — Anna Straus (Griblje 71, 22) — znotraj Gribelj",
    "detail": "ženin h. 24 · nevesta h. 71",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1862,
    "date": "1. 1. 1862",
    "book": "01731",
    "img": "b104",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Mathias",
    "detail": "oče: Marko Kraus · mati: Katharina Dragos · botri: Mathias Krucel, Maria Dragos",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1862,
    "date": "10. 8. 1862",
    "book": "01731",
    "img": "b108",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Georg",
    "detail": "oče: Johann Brinc · mati: Maria Simić · botri: **Marko Pezdirec**, Maria Stabler",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1862,
    "date": "12. 7. 1862",
    "book": "01731",
    "img": "b108",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Strucel · mati: Agnes Klobučar · botri: Peter Klobučar, Katarina Štraus",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1862,
    "date": "12. 9. 1862",
    "book": "01731",
    "img": "b109",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Mathias",
    "detail": "oče: Michael Husič · mati: Anna Filak · botri: Mathias Dehlič, Maria Urik",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1862,
    "date": "13. 2. 1862",
    "book": "01731",
    "img": "b105",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria",
    "detail": "oče: Miko Željko · mati: Anna Žunič · botri: Peter Jakoščič, Katarina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1862,
    "date": "16. 11. 1862",
    "book": "01731",
    "img": "b110",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Martin",
    "detail": "oče: Marko Kraus · mati: Barbara Žarkovič · botri: Michael Husič, **Katharina Pezdirec**",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1862,
    "date": "20. 2. 1862",
    "book": "01731",
    "img": "b105",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Mathias",
    "detail": "oče: Georg Simić · mati: **Anna Pezdirec** · botri: **Georg Pezdirec**, Katarina Novak",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1862,
    "date": "20. 3. 1862",
    "book": "01731",
    "img": "b105",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Johann",
    "detail": "oče: Peter Brinc · mati: Anna Kraus · botri: Josip Krucel, Anna Peček",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1862,
    "date": "24. 12. 1862",
    "book": "01731",
    "img": "b110",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Barbara",
    "detail": "oče: Mathias Milch · mati: Katarina Simić · botri: Michael Jurjefčič, Barbara Peček",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1862,
    "date": "27. 1. 1862",
    "book": "01731",
    "img": "b104",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Agnes",
    "detail": "oče: Michael Jakoščič · mati: Katarina Jurajščič · botri: Ivan Dragos, Katarina Klobučar",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1862,
    "date": "27. 1. 1862",
    "book": "01731",
    "img": "b104",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Joanes",
    "detail": "oče: Johann Simić · mati: Maria Jakoščič · botri: Johann Krizan, Maria Huber",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1862,
    "date": "29. 1. 1862",
    "book": "01731",
    "img": "b104",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Maria",
    "detail": "oče: Johann Peček · mati: Barbara Verbiščar · botri: Ivan Kralj, Katarina Milch",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1862,
    "date": "31. 7. 1862",
    "book": "01731",
    "img": "b108",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Jacobus",
    "detail": "oče: Andreas Totter · mati: Margaretha Krucelj · botri: [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1862,
    "date": "6. 1. 1862",
    "book": "01731",
    "img": "b104",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Katharina",
    "detail": "oče: Peter Simić · mati: Maria Peček · botri: Mathias Krucel, Maria Stabler",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1862,
    "date": "6. 10. 1862",
    "book": "01731",
    "img": "b109",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "N. (mrtvorojen)",
    "detail": "oče: Mathias Verbiščar · mati: **Anna Pezdirec** · botri: —",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1862,
    "date": "9. 9. 1862",
    "book": "01731",
    "img": "b109",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Michael",
    "detail": "oče: Mathias Jakoščič · mati: **Maria Pezdirec** · botri: **Michael Pezdirec**, Maria Peček",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1862,
    "date": "10. 4. 1862",
    "book": "04106",
    "img": "b031",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 10 let · Zahnfieber [~]; v viru opomba o nezakonskem otroku [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1862,
    "date": "13. 10. 1862",
    "book": "04106",
    "img": "b034",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Johann Štrucelj [~]",
    "detail": "m · 66 let · Abzehrung",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1862,
    "date": "14. 3. 1862",
    "book": "04106",
    "img": "b031",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 2 let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1862,
    "date": "16. 3. 1862",
    "book": "04106",
    "img": "b031",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 57 let · Lungenlähmung",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1862,
    "date": "17. 9. 1862",
    "book": "04106",
    "img": "b034",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Thomas [priimek ~]",
    "detail": "m · 28 let · Typhus",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1862,
    "date": "24. 4. 1862",
    "book": "04106",
    "img": "b031",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Anna Klobučar [~]",
    "detail": "ž · 1½ let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1862,
    "date": "28. 1. 1862",
    "book": "04106",
    "img": "b030",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Markus Križan [~]",
    "detail": "m · 72 let · Marasmus senilis",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1862,
    "date": "4. 9. 1862",
    "book": "04106",
    "img": "b034",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 4 let · Durchfall",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1862,
    "date": "6. 10. 1862",
    "book": "04106",
    "img": "b034",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "N. [priimek ~] (v sili krščen otrok brez imena)",
    "detail": "[~] · — let · v viru »nothgetauftes Kind« [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "m",
    "y": 1862,
    "date": "26. 11. 1862",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "28",
      "30"
    ],
    "title": "Johan Hubler (30, 36) — Maria Starašinić, vdova Požek (Griblje 28, 35) — znotraj Gribelj",
    "detail": "ženin h. 30 · nevesta h. 28",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1863,
    "date": "10. 4. 1863",
    "book": "01731",
    "img": "b112",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Anna",
    "detail": "oče: Johann Štraus · mati: Anna Stubler · botri: Mathias Kugelj, Maria Husič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1863,
    "date": "11. 10. 1863",
    "book": "01731",
    "img": "b116",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Markus",
    "detail": "oče: Markus Kraus · mati: Katarina Dragos · botri: Mathias Krucel, Maria Dragos",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1863,
    "date": "15. 10. 1863",
    "book": "01731",
    "img": "b116",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Michael",
    "detail": "oče: **Michael Pezdirec** · mati: Anna Brinc · botri: Mathias Peček, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1863,
    "date": "15. 11. 1863",
    "book": "01731",
    "img": "b117",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Peček · mati: **Maria Perdirec** · botri: **Georg Perdirec**, Katarina Novak",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1863,
    "date": "15. 6. 1863",
    "book": "01731",
    "img": "b114",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Maria",
    "detail": "oče: Peter Klobučar · mati: Maria Jakoščič · botri: **Johann Pezdirec**, Agnes Strucel",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1863,
    "date": "17. 10. 1863",
    "book": "01731",
    "img": "b116",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Barbara",
    "detail": "oče: Markus Peček · mati: Anna Brinc · botri: Nikolaus Muc, Anna Želko",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1863,
    "date": "18. 11. 1863",
    "book": "01731",
    "img": "b117",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Maria",
    "detail": "oče: Georg Jaklevič · mati: Maria Totter · botri: Georg Klepec, Margaretha Klepec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1863,
    "date": "18. 3. 1863",
    "book": "01731",
    "img": "b112",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Maria",
    "detail": "oče: — · mati: Maria Stipanič · botri: **Georg Pezdirec**, Maria Peček",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1863,
    "date": "18. 6. 1863",
    "book": "01731",
    "img": "b114",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Anna",
    "detail": "oče: — · mati: Anna Černič · botri: **Johann Pezdirec**, Anna Husič",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1863,
    "date": "25. 11. 1863",
    "book": "01731",
    "img": "b117",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Maria",
    "detail": "oče: Michael Husič · mati: Maria Stubler · botri: Johann Milek, **Margaretha Pezdirec**",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1863,
    "date": "29. 6. 1863",
    "book": "01731",
    "img": "b114",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Peter",
    "detail": "oče: Nikolaus Želko · mati: Anna Žunič · botri: Peter Jakoščič, Katarina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1863,
    "date": "29. 7. 1863",
    "book": "01731",
    "img": "b114",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Anna",
    "detail": "oče: Johann Križe · mati: Katharina Jahlič · botri: Nikolaus Muc, Maria Krucel",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1863,
    "date": "4. 9. 1863",
    "book": "01731",
    "img": "b115",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Barbara",
    "detail": "oče: Johann Filak · mati: Anna Dehlić · botri: Georg Želko, Maria Urh",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1863,
    "date": "7. 11. 1863",
    "book": "01731",
    "img": "b117",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Nicolaus",
    "detail": "oče: Peter Urik · mati: Maria Filak · botri: Mathias Strucel, Anna Krizan",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1863,
    "date": "13. 2. 1863",
    "book": "04106",
    "img": "b036",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 43 let · [~]; v opombi vira pripis, ki se bere »erhängt« [~] — zapisan kot negotovo branje, brez sklepa",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1863,
    "date": "13. 6. 1863",
    "book": "04106",
    "img": "b037",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Peter [priimek ~]",
    "detail": "m · 4 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1863,
    "date": "2. 5. 1863",
    "book": "04106",
    "img": "b037",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 5 let · Asthma [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1863,
    "date": "3. 1. 1863",
    "book": "04106",
    "img": "b035",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Joanes [priimek ~]",
    "detail": "m · 34 let · Gehirnentzündung",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1863,
    "date": "7. 3. 1863",
    "book": "04106",
    "img": "b036",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 65 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1863,
    "date": "7. 5. 1863",
    "book": "04106",
    "img": "b037",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Joanes [priimek ~]",
    "detail": "m · 33 let · Magenbrand [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1863,
    "date": "8. 7. 1863",
    "book": "04106",
    "img": "b037",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Michael [priimek ~]",
    "detail": "m · 3 let · Durchfall",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "m",
    "y": 1863,
    "date": "11. 2. 1863",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "40"
    ],
    "title": "Janez Pezdirc (40, 21) — Anna Jakoščič (Cerkovice 10, 21)",
    "detail": "ženin h. 40",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1863,
    "date": "4. 2. 1863",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "67",
      "68"
    ],
    "title": "Ivan Urh (68, 20) — Maria Požek (Griblje 67, 22) — znotraj Gribelj",
    "detail": "ženin h. 68 · nevesta h. 67",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1863,
    "date": "4. 2. 1863",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "5"
    ],
    "title": "Johan Strucelj (5, 21) — Maria Starašinić (Krasinec 32, 18)",
    "detail": "ženin h. 5",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1864,
    "date": "10. 8. 1864",
    "book": "01731",
    "img": "b123",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Barbara",
    "detail": "oče: Johann Peček · mati: Barbara Verbiščar · botri: Mathias Milek, Margaretha Kralj",
    "u": false,
    "tw": true,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1864,
    "date": "10. 8. 1864",
    "book": "01731",
    "img": "b123",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Mathias",
    "detail": "oče: Johann Peček · mati: Barbara Verbiščar · botri: Mathias Milek, Margaretha Kralj",
    "u": false,
    "tw": true,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1864,
    "date": "12. 10. 1864",
    "book": "01731",
    "img": "b124",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Maria",
    "detail": "oče: Johann Stabler · mati: Maria Harasinić · botri: Mathias Milch, Maria Stabler",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1864,
    "date": "15. 10. 1864",
    "book": "01731",
    "img": "b124",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Dehlić · mati: Maria Husič · botri: Anton Brodarič, Maria Stabler",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1864,
    "date": "16. 11. 1864",
    "book": "01731",
    "img": "b125",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Markus",
    "detail": "oče: Markus Kure · mati: Anna Skala · botri: Georg Tasić, Margaretha Kralj",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1864,
    "date": "16. 12. 1864",
    "book": "01731",
    "img": "b126",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Nicolaus",
    "detail": "oče: Peter Brinc · mati: Anna Štraus · botri: Josip Strucel, Anna Peček",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1864,
    "date": "16. 2. 1864",
    "book": "01731",
    "img": "b119",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Johann",
    "detail": "oče: Mathias Verbiščar · mati: **Anna Pezdirec** · botri: **Michael Pezdirec**, Maria Peček",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1864,
    "date": "18. 7. 1864",
    "book": "01731",
    "img": "b123",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Joanes",
    "detail": "oče: Joanes Krucelj · mati: Maria Harasinić · botri: Mathias Krucelj, Margaretha Totter",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1864,
    "date": "20. 2. 1864",
    "book": "01731",
    "img": "b119",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Katharina",
    "detail": "oče: Johann Urh · mati: Maria Peček · botri: Nikolaus Muc, Maria Peček",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1864,
    "date": "23. 4. 1864",
    "book": "01731",
    "img": "b121",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Georg",
    "detail": "oče: Mathias Jakoščič · mati: **Maria Pezdirec** · botri: **Michael Pezdirec**, Maria Peček",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1864,
    "date": "24. 2. 1864",
    "book": "01731",
    "img": "b119",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "N. (mrtvorojen)",
    "detail": "oče: Ivan Križan · mati: Maria Simić · botri: —",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1864,
    "date": "26. 11. 1864",
    "book": "01731",
    "img": "b125",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Katharina",
    "detail": "oče: Georg Želko · mati: Katarina Krizan · botri: Ivan Filak, **Margaretha Pezdirec**",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1864,
    "date": "26. 2. 1864",
    "book": "01731",
    "img": "b119",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Barbara",
    "detail": "oče: **Markus Pezdirec** · mati: Margaretha Klepec · botri: **Jure Pezdirec**, Maria Husič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1864,
    "date": "26. 2. 1864",
    "book": "01731",
    "img": "b119",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Peter",
    "detail": "oče: Markus Krizan · mati: Anna Štegina · botri: Peter Urik, Margaretha Klobučar",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1864,
    "date": "3. 1. 1864",
    "book": "01731",
    "img": "b118",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Agnes",
    "detail": "oče: Mathias Krucel · mati: Agnes Klobučar · botri: Martin Kraus, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1864,
    "date": "3. 1. 1864",
    "book": "01731",
    "img": "b118",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Joanes",
    "detail": "oče: Joanes Dragos · mati: Anna Dragos · botri: Peter Jakoščič, Katarina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1864,
    "date": "7. 1. 1864",
    "book": "01731",
    "img": "b118",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Brinc · mati: Maria Milch · botri: Mathias Stabler, Maria Peček",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1864,
    "date": "12. 9. 1864",
    "book": "04106",
    "img": "b044",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 1 mes. let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1864,
    "date": "16. 5. 1864",
    "book": "04106",
    "img": "b042",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 63 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1864,
    "date": "16. 5. 1864",
    "book": "04106",
    "img": "b042",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Peter [priimek ~]",
    "detail": "m · 64 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1864,
    "date": "17. 5. 1864",
    "book": "04106",
    "img": "b042",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Peter [priimek ~]",
    "detail": "m · 1 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1864,
    "date": "2. 12. 1864",
    "book": "04106",
    "img": "b045",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Anna Pezdirc",
    "detail": "ž · 17 [~] let · Abzehrung; v viru priimek zapisan »Pezdirc«",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1864,
    "date": "2. 9. 1864",
    "book": "04106",
    "img": "b044",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Joanes [priimek ~]",
    "detail": "m · 1½ mes. let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1864,
    "date": "22. 5. 1864",
    "book": "04106",
    "img": "b042",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 6 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1864,
    "date": "22. 6. 1864",
    "book": "04106",
    "img": "b042",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 1 let · Abzehrung",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1864,
    "date": "23. 3. 1864",
    "book": "04106",
    "img": "b040",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Maria Klepec [~]",
    "detail": "ž · 2 let · Wassersucht; kraj v viru »Griblje« z dodatkom [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1864,
    "date": "24. 2. 1864",
    "book": "04106",
    "img": "b040",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "N. [priimek ~] (v sili krščen otrok brez imena)",
    "detail": "[~] · — let · v viru »nothgetauftes Kind«",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1864,
    "date": "24. 4. 1864",
    "book": "04106",
    "img": "b041",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 70 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1864,
    "date": "26. 3. 1864",
    "book": "04106",
    "img": "b040",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 73 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1864,
    "date": "4. 12. 1864",
    "book": "04106",
    "img": "b045",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "N. [priimek ~] (v sili krščen otrok brez imena)",
    "detail": "[~] · ½ ure let · Frühgeburt",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1864,
    "date": "4. 5. 1864",
    "book": "04106",
    "img": "b041",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 22 let · Abzehrung",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1864,
    "date": "6. 3. 1864",
    "book": "04106",
    "img": "b040",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Maria Križan [~]",
    "detail": "ž · 57 let · Asthma",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1864,
    "date": "7. 3. 1864",
    "book": "04106",
    "img": "b040",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 63 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1864,
    "date": "7. 5. 1864",
    "book": "04106",
    "img": "b042",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 56 let · Gehirnentzündung",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1864,
    "date": "9. 4. 1864",
    "book": "04106",
    "img": "b041",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Michael Pezdirc",
    "detail": "m · 6 mes. let · Schwäche [~]; v viru priimek zapisan »Pezdirc«",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "m",
    "y": 1864,
    "date": "27. 4. 1864",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "33"
    ],
    "title": "Janez Pezdirc (33, 25) — Anna Ferdič (Desinec, župnija Črnomelj 13, 22)",
    "detail": "ženin h. 33",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "m",
    "y": 1864,
    "date": "3. 2. 1864",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "19"
    ],
    "title": "Anton Brodarič (Krasinec 7, 23) — Barbara Pezdirc (Griblje 19, 23)",
    "detail": "nevesta h. 19",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1864,
    "date": "7. 2. 1864",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "11",
      "12"
    ],
    "title": "Mathia Žunić (11, 21) — Katharina Dragoš (Griblje 12, 17) — znotraj Gribelj",
    "detail": "ženin h. 11 · nevesta h. 12",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1865,
    "date": "10. 11. 1865",
    "book": "01731",
    "img": "b133",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Nicolaus",
    "detail": "oče: Joanes Križe · mati: Katarina Jahlič · botri: Josef Strucel, Margaretha Muc",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1865,
    "date": "12. 2. 1865",
    "book": "01731",
    "img": "b127",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Anna",
    "detail": "oče: Johann Brinc · mati: Maria Simić · botri: Mathias Stabler, **Anna Pezdirec**",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1865,
    "date": "12. 9. 1865",
    "book": "01731",
    "img": "b132",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Michael",
    "detail": "oče: Markus Kraus · mati: Katarina Dragos · botri: Mathias Krucel, Maria Dragos",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1865,
    "date": "13. 1. 1865",
    "book": "01731",
    "img": "b127",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Anna",
    "detail": "oče: Michael Husič · mati: Anna Filak · botri: Mathias Urik, Maria Dehlić",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1865,
    "date": "13. 1. 1865",
    "book": "01731",
    "img": "b127",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Urik · mati: Maria Dehlić · botri: Michael Husič, Maria Stabler",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1865,
    "date": "15. 8. 1865",
    "book": "01731",
    "img": "b131",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Anna",
    "detail": "oče: Georg Simić · mati: **Anna Pezdirec** · botri: **Georg Pezdirec**, Katarina Novak",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1865,
    "date": "17. 11. 1865",
    "book": "01731",
    "img": "b133",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Anna",
    "detail": "oče: **Joan Pezdirec** · mati: Anna Jakoščič · botri: Johann Klobučar, Anna Simić",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1865,
    "date": "18. 9. 1865",
    "book": "01731",
    "img": "b132",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Nicolaus",
    "detail": "oče: Anton Brodarič · mati: **Barbara Pezdirec** · botri: **Peter Pezdirec**, Mara Dehlić",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1865,
    "date": "22. 12. 1865",
    "book": "01731",
    "img": "b134",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Nicolaus",
    "detail": "oče: Mathias Verbiščar · mati: **Anna Pezdirec** · botri: **Michael Pezdirec**, Maria Peček",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1865,
    "date": "23. 11. 1865",
    "book": "01731",
    "img": "b133",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Katarina",
    "detail": "oče: Mathias Jakoščič · mati: Anna Želko · botri: Mathias Žunič, Anna Dragos",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1865,
    "date": "26. 12. 1865",
    "book": "01731",
    "img": "b134",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Stefan",
    "detail": "oče: Johann Krucelj · mati: Maria Harasinić · botri: Mathias Krucel, Margaretha Totter",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1865,
    "date": "26. 3. 1865",
    "book": "01731",
    "img": "b128",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Anna",
    "detail": "oče: **Joanes Pezdirec** · mati: Anna Perdic · botri: **Jure Pezdirec**, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1865,
    "date": "27. 10. 1865",
    "book": "01731",
    "img": "b133",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Krucel · mati: Agnes Klobučar · botri: Marko Kraus, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1865,
    "date": "27. 3. 1865",
    "book": "01731",
    "img": "b128",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Nicolaus",
    "detail": "oče: Georg Simić · mati: Theresia Klepec · botri: Mathias Žunič, Maria Peček",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1865,
    "date": "28. 6. 1865",
    "book": "01731",
    "img": "b130",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Margareta",
    "detail": "oče: Andreas Totter · mati: Margaretha Krucelj · botri: Josip [~], [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1865,
    "date": "28. 8. 1865",
    "book": "01731",
    "img": "b131",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Johann",
    "detail": "oče: Johann Filak · mati: Anna Dehlić · botri: Georg Željko, Anna Štraus",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1865,
    "date": "3. 3. 1865",
    "book": "01731",
    "img": "b127",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Mathias",
    "detail": "oče: **Michael Pezdirec** · mati: Anna Brinc · botri: Mathias Jakoščič, Maria Peček",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1865,
    "date": "5. 9. 1865",
    "book": "01731",
    "img": "b131",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Katarina",
    "detail": "oče: Mathias Peček · mati: **Maria Pezdirec** · botri: **Jure Pezdirec**, Katarina Novak",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1865,
    "date": "10. 2. 1865",
    "book": "04106",
    "img": "b047",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Barbara Pezdirc [~]",
    "detail": "ž · 1 let · [~]; branje priimka »Pezdirc« negotovo [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1865,
    "date": "10. 3. 1865",
    "book": "04106",
    "img": "b047",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 43 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1865,
    "date": "11. 3. 1865",
    "book": "04106",
    "img": "b047",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 2 mes. let · [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1865,
    "date": "15. 2. 1865",
    "book": "04106",
    "img": "b047",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 27 let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1865,
    "date": "16. 1. 1865",
    "book": "04106",
    "img": "b046",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria Križan [~]",
    "detail": "ž · 81 let · Marasmus senilis",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1865,
    "date": "18. 9. 1865",
    "book": "04106",
    "img": "b050",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Michael [priimek ~]",
    "detail": "m · 6 dni let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1865,
    "date": "19. 3. 1865",
    "book": "04106",
    "img": "b047",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Jernej [priimek ~]",
    "detail": "m · 25 let · Lungensucht",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1865,
    "date": "2. 2. 1865",
    "book": "04106",
    "img": "b047",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 56 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1865,
    "date": "24. 4. 1865",
    "book": "04106",
    "img": "b048",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Barbara [priimek ~]",
    "detail": "ž · 3 dni let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1865,
    "date": "25. 11. 1865",
    "book": "04106",
    "img": "b050",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 2 let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1865,
    "date": "25. 5. 1865",
    "book": "04106",
    "img": "b049",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 26 let · Abzehrung",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1865,
    "date": "28. 12. 1865",
    "book": "04106",
    "img": "b051",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Maria Pezdirc",
    "detail": "ž · 66 let · Altersschwäche; v viru priimek zapisan »Pezdirc«",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1865,
    "date": "29. 1. 1865",
    "book": "04106",
    "img": "b047",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Katarina [priimek ~]",
    "detail": "ž · 51 let · Abzehrung",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1865,
    "date": "6. 4. 1865",
    "book": "04106",
    "img": "b048",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 46 let · Typhus",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "m",
    "y": 1865,
    "date": "15. 11. 1865",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "67",
      "8"
    ],
    "title": "Mathias Jakoščič (8, 37) — Maria, roz. Pezdirc, vdova Požek (Griblje 67, 32) — znotraj Gribelj",
    "detail": "ženin h. 8 · nevesta h. 67",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1865,
    "date": "15. 2. 1865",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "6",
      "60"
    ],
    "title": "Mathias Jakoščič (6, 33) — Anna Želko (Griblje 60, 26) — znotraj Gribelj; isti dan, hiši 1/6 × 60",
    "detail": "ženin h. 6 · nevesta h. 60",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1865,
    "date": "15. 2. 1865",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "1",
      "60"
    ],
    "title": "Miho Želko (1, 32, vdovec) — Anna Jakoščič (Griblje 60, 25) — znotraj Gribelj",
    "detail": "ženin h. 1 · nevesta h. 60",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1865,
    "date": "18. 2. 1865",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "20",
      "33"
    ],
    "title": "Peter Pezdirc (20, 26) — Katarina Dehlič (Griblje 33, 20) — znotraj Gribelj",
    "detail": "ženin h. 20 · nevesta h. 33",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1865,
    "date": "22. 11. 1865",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "37"
    ],
    "title": "Miha Hušič (37, 30, vdovec) — Katarina Kambič (Krasinec 40, 23)",
    "detail": "ženin h. 37",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1865,
    "date": "23. 7. 1865",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "52"
    ],
    "title": "Josip Pesdič [~ zapis »Pesdich«] (52, 20) — Monika Novak (Otok 14, 27)",
    "detail": "ženin h. 52",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "m",
    "y": 1865,
    "date": "26. 2. 1865",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "70"
    ],
    "title": "Miho Urih (70, 45) — Dora Jakoščič (Cerkovice 10, 26)",
    "detail": "ženin h. 70",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1865,
    "date": "28. 5. 1865",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "15"
    ],
    "title": "Miho Muc (15, 44, vdovec) — Margareta Jaklič (Lemeš 15, 28)",
    "detail": "ženin h. 15",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "m",
    "y": 1865,
    "date": "8. 2. 1865",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "27",
      "28"
    ],
    "title": "Jure Požek (28, 19) — Anna Kuhar (Griblje 27, 19) — znotraj Gribelj",
    "detail": "ženin h. 28 · nevesta h. 27",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1866,
    "date": "1. 11. 1866",
    "book": "01731",
    "img": "b144",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "mrtvorojeni otrok (Todtgeboren)",
    "detail": "oče: Markus Požek · mati: Anna Brinc · botri: — (brez krsta)",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1866,
    "date": "12. 10. 1866",
    "book": "01731",
    "img": "b143",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Margareta",
    "detail": "oče: Jure Pezdirec · mati: Katarina Starasinić · botri: Ivan Pezdirec, Margareta Pezdirec",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1866,
    "date": "12. 8. 1866",
    "book": "01731",
    "img": "b141",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Georg",
    "detail": "oče: Georg Peček · mati: Ana Kuthar · botri: Nikolaus Milch, Katarina Novak",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1866,
    "date": "15. 12. 1866",
    "book": "01731",
    "img": "b144",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Barbara",
    "detail": "oče: Miha Husič · mati: Katarina Kambič · botri: Matija Dehlič, Maria Urh",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1866,
    "date": "15. 6. 1866",
    "book": "01731",
    "img": "b139",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Joanes",
    "detail": "oče: Nikolaus Muc · mati: Margareta Jaklić · botri: Johann Kralj, Mara Peček",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1866,
    "date": "20. 1. 1866",
    "book": "01731",
    "img": "b135",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Margarita",
    "detail": "oče: **Marko Pezdirec** · mati: Margareta Klepec · botri: **Jure Pezdirec**, Maria Husič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1866,
    "date": "21. 2. 1866",
    "book": "01731",
    "img": "b136",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria",
    "detail": "oče: Nikola Želko · mati: Anna Jakoščič · botri: Janez Jakoščič, Katarina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1866,
    "date": "23. 10. 1866",
    "book": "01731",
    "img": "b143",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Peter",
    "detail": "oče: Peter Perdirec · mati: Katarina Dehlič · botri: Matija Milek, Margareta Klobučar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1866,
    "date": "25. 11. 1866",
    "book": "01731",
    "img": "b144",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "otrok, krščen v sili (Nothgetauft)",
    "detail": "oče: Janez Pezdirec · mati: Anna Perdirec · botri: —",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1866,
    "date": "25. 4. 1866",
    "book": "01731",
    "img": "b138",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Anna",
    "detail": "oče: Michael Jakoščič · mati: Katarina Jurajefčič · botri: Marko Klobučar, Anna Dragos",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1866,
    "date": "26. 7. 1866",
    "book": "01731",
    "img": "b141",
    "house": "69",
    "hs": [
      "69"
    ],
    "title": "Ana",
    "detail": "oče: Janez Hušić · mati: Barbara Prijanovič · botri: Janez Brinc, **Ana Pezdirec**",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1866,
    "date": "27. 4. 1866",
    "book": "01731",
    "img": "b138",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Maria",
    "detail": "oče: Ivan Urik · mati: Maria Peček · botri: Miko Muc, Mara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1866,
    "date": "28. 11. 1866",
    "book": "01731",
    "img": "b144",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Bara († 27. 5. 1919)",
    "detail": "oče: Markus Štraus · mati: Katarina Dragos · botri: Jure Dragos, Agnes Štrucelj",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1866,
    "date": "28. 2. 1866",
    "book": "01731",
    "img": "b136",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Jožef",
    "detail": "oče: Joan Dragos · mati: Anna Dragos · botri: Joan Jakoščič, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1866,
    "date": "4. 5. 1866",
    "book": "01731",
    "img": "b139",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Marko",
    "detail": "oče: Peter Urh · mati: Maria Filak · botri: Mathias Strucel, Anna Krizan",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1866,
    "date": "10. 3. 1866",
    "book": "04106",
    "img": "b052",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 64 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1866,
    "date": "12. 7. 1866",
    "book": "04106",
    "img": "b057",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 14 let · Abzehrung",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1866,
    "date": "12. 9. 1866",
    "book": "04106",
    "img": "b058",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Maria Klobučar [~]",
    "detail": "ž · 3½ let · Durchfall",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1866,
    "date": "15. 7. 1866",
    "book": "04106",
    "img": "b057",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Jure [priimek ~]",
    "detail": "m · 2 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1866,
    "date": "16. 9. 1866",
    "book": "04106",
    "img": "b058",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Maria Klobučar [~]",
    "detail": "ž · 47½ let · Abzehrung",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1866,
    "date": "17. 5. 1866",
    "book": "04106",
    "img": "b055",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Mathias Pezdirc",
    "detail": "m · 1 let · Fraisen; v viru priimek zapisan »Pezdirc«",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1866,
    "date": "17. 9. 1866",
    "book": "04106",
    "img": "b058",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Johan [priimek ~]",
    "detail": "m · 3 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1866,
    "date": "25. 11. 1866",
    "book": "04106",
    "img": "b060",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "N. Pezdirc (v sili krščen otrok brez imena)",
    "detail": "[~] · — let · Frühgeburt; priimek iz očetovega imena v viru (Janez Pezdirc) — dobesedno, brez sklepa",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1866,
    "date": "26. 3. 1866",
    "book": "04106",
    "img": "b053",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 22 let · Abzehrung",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1866,
    "date": "29. 6. 1866",
    "book": "04106",
    "img": "b056",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 3 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1866,
    "date": "6. 6. 1866",
    "book": "04106",
    "img": "b056",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Katarina [priimek ~]",
    "detail": "ž · 6½ let · Masern",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1866,
    "date": "8. 6. 1866",
    "book": "04106",
    "img": "b056",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Štefan [priimek ~]",
    "detail": "m · 3 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1866,
    "date": "[~] 1866 (pokop 2. 11. 1866)",
    "book": "04106",
    "img": "b059",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "N. [priimek ~] (mrtvorojeni otrok)",
    "detail": "[~] · — let · v viru »todtgeborenes Kind«",
    "u": true,
    "tw": false,
    "mo": null
  },
  {
    "s": "m",
    "y": 1866,
    "date": "28. 11. 1866",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "27"
    ],
    "title": "Johan Nemanič (Priložje 35, 28) — Maria Malešič (Griblje 27, 28) — Priložje × Griblje",
    "detail": "nevesta h. 27",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1866,
    "date": "7. 2. 1866",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "50",
      "70"
    ],
    "title": "Mathias Pezdirc (50, 38) — Dorothea, roz. Jakoščič, vdova Urh (Griblje 70, 27) — znotraj Gribelj",
    "detail": "ženin h. 50 · nevesta h. 70",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1866,
    "date": "7. 2. 1866",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "23",
      "26"
    ],
    "title": "Peter Brinc (23, 26) — Bara, roz. Brinc, vdova Malešič (Griblje 26, 45) — znotraj Gribelj",
    "detail": "ženin h. 23 · nevesta h. 26",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1867,
    "date": "14. 1. 1867",
    "book": "01731",
    "img": "b145",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Maria",
    "detail": "oče: Janez Perdirec · mati: Ana Jakoščič · botri: Janez Klobučar, Maria Šimić",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1867,
    "date": "16./17. 5. 1867",
    "book": "01731",
    "img": "b148",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Maria (nezakonska)",
    "detail": "oče: — · mati: Maria Rom · botri: Anton Brodarič, Dora Pezdirec",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1867,
    "date": "17. 12. 1867",
    "book": "01731",
    "img": "b153",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Pezdirec · mati: Dora Jakoščič · botri: Mathias Stubler, Anna Jakoščič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1867,
    "date": "2. 11. 1867",
    "book": "01731",
    "img": "b152",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Maria",
    "detail": "oče: Matija Jakoščič · mati: Maria Perdirec · botri: Jure Perdirec, Katarina Novak",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1867,
    "date": "2. 9. 1867",
    "book": "01731",
    "img": "b150",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Janez",
    "detail": "oče: Janez Jakoščič · mati: Maria Jakoščič · botri: Miko Želko, Ana Dragos",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1867,
    "date": "20. 1. 1867",
    "book": "01731",
    "img": "b145",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Agnes",
    "detail": "oče: Mathias Jakoščič · mati: Maria Pezdirec · botri: Mih. Pezdirec, Mara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1867,
    "date": "20. 7. 1867",
    "book": "01731",
    "img": "b149",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Margarita",
    "detail": "oče: Janez Filak · mati: Ana Dehlič · botri: Jure Želko, Ana Štraus",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1867,
    "date": "22. 4. 1867",
    "book": "01731",
    "img": "b147",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Jure",
    "detail": "oče: Nicol Želko · mati: Anna Jakoščič · botri: Mih. Jakoščič, Mara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1867,
    "date": "23. 11. 1867",
    "book": "01731",
    "img": "b152",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Marko",
    "detail": "oče: Janez Pezdirec · mati: Ana Judič · botri: Matija Dragoš, Maria Pezdirec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1867,
    "date": "24. 11. 1867",
    "book": "01731",
    "img": "b153",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Andreas",
    "detail": "oče: Janez Peček · mati: Bara Verbiščar · botri: Mathias Milek, Mara Kukar",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1867,
    "date": "24. 9. 1867",
    "book": "01731",
    "img": "b151",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Ana",
    "detail": "oče: Marko Kure · mati: Ana Skala · botri: Jure Tašič, Margareta Kralj",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1867,
    "date": "26. 10. 1867",
    "book": "01731",
    "img": "b152",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Andreas",
    "detail": "oče: Andreas Totter · mati: Margareta Štrucelj · botri: Jožef Štrucelj, Mara Štrucelj",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1867,
    "date": "27./28. 11. 1867",
    "book": "01731",
    "img": "b153",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Nikolaus († 17. 11. 1943)",
    "detail": "oče: Jure Želko · mati: Katarina Križan · botri: Jure Filak, Margareta Pezdirec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1867,
    "date": "3. 6. 1867",
    "book": "01731",
    "img": "b148",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Maria",
    "detail": "oče: Mich. Pezdirec · mati: Anna Brinc · botri: Mathe Jakoščič, Mara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1867,
    "date": "4. 12. 1867",
    "book": "01731",
    "img": "b153",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Joanes",
    "detail": "oče: Georg Pezdirec · mati: Margareta Pezdirec · botri: Jožef Štrucelj, Margareta Kralj",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1867,
    "date": "7./8. 8. 1867",
    "book": "01731",
    "img": "b150",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Maria",
    "detail": "oče: Janez Štrucelj · mati: Maria Harasinić · botri: Matija Štrucelj, Margarita Voltak",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1867,
    "date": "9. 9. 1867",
    "book": "01731",
    "img": "b151",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Katarina",
    "detail": "oče: Mathias Brinc · mati: Maria Milek · botri: Jožef Štrucelj, Maria Urh",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1867,
    "date": "14. 6. 1867",
    "book": "04106",
    "img": "b064",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 57 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1867,
    "date": "17. 2. 1867",
    "book": "04106",
    "img": "b063",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "Marcus [~] Brinz [~]",
    "detail": "m · 36 let · Asthma",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1867,
    "date": "18. 4. 1867",
    "book": "04106",
    "img": "b063",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Janez Klobučar",
    "detail": "m · 64 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1867,
    "date": "19. 1. 1867",
    "book": "04106",
    "img": "b062",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Ana Pezdirc",
    "detail": "ž · 1 let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1867,
    "date": "19. 1. 1867",
    "book": "04106",
    "img": "b061",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 57 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1867,
    "date": "27. 12. 1867",
    "book": "04106",
    "img": "b068",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Marko [priimek ~]",
    "detail": "m · 1½ let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1867,
    "date": "28. 1. 1867",
    "book": "04106",
    "img": "b062",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Barbara [priimek ~]",
    "detail": "ž · 68 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1867,
    "date": "28. 11. 1867",
    "book": "04106",
    "img": "b068",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Andrej [priimek ~]",
    "detail": "m · 1 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1867,
    "date": "29. 5. 1867",
    "book": "04106",
    "img": "b064",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 66 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1867,
    "date": "3. 2. 1867",
    "book": "04106",
    "img": "b062",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Katarina Pezdirc",
    "detail": "ž · 27 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1867,
    "date": "3. 6. 1867",
    "book": "04106",
    "img": "b064",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Matias [priimek ~]",
    "detail": "m · 1½ let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1867,
    "date": "30. 9. 1867",
    "book": "04106",
    "img": "b067",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 54½ let · Nerven- [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1867,
    "date": "5. 8. 1867",
    "book": "04106",
    "img": "b066",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Maria Pezdirc",
    "detail": "ž · 6 mes. let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1867,
    "date": "6. 11. 1867",
    "book": "04106",
    "img": "b067",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Nicolaus [priimek ~]",
    "detail": "m · 2½ let · Ruhr",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1867,
    "date": "9. 1. 1867",
    "book": "04106",
    "img": "b061",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 6 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1867,
    "date": "20. 2. 1867",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "22"
    ],
    "title": "Janez Milik (22, 32) — Anna Papic (Dobravice 33, 20)",
    "detail": "ženin h. 22",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1867,
    "date": "21. 7. 1867",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "44"
    ],
    "title": "Mathias Strucelj (44, 39, vdovec) — Mara Klobučar, vdova Kralj (Kapluše/Priložje 9, 36)",
    "detail": "ženin h. 44",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "m",
    "y": 1867,
    "date": "24. 2. 1867",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "50"
    ],
    "title": "Jure Pezdirc (50, 32) — Margareta Pezdirc (Podzemelj 10, 34) — enak priimek obeh",
    "detail": "ženin h. 50",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1868,
    "date": "1. 9. 1868",
    "book": "01731",
    "img": "b162",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Katharina",
    "detail": "oče: Marko Štraus · mati: Katharina Dragoš · botri: Mathias Štrucelj, Mare Dragoš",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1868,
    "date": "12. 11. 1868",
    "book": "01731",
    "img": "b164",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Andreas",
    "detail": "oče: Andreas Totter · mati: Margareta Štrucelj · botri: Josef Štrucelj, Maria Štrucelj",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1868,
    "date": "12. 5. 1868",
    "book": "01731",
    "img": "b160",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Dehlič · mati: Maria Husić · botri: Mathe Stubler, Meta Brodarič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1868,
    "date": "12. 6. 1868",
    "book": "01731",
    "img": "b161",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Joanes",
    "detail": "oče: Mathias Štrucelj · mati: Agnes Klobučar · botri: Peter Klobučar, Bara Kraus",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1868,
    "date": "16. 6. 1868",
    "book": "01731",
    "img": "b161",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Margareta",
    "detail": "oče: Joanes Pezdirec · mati: Anna Jakoščič · botri: Janez Klobučar, Maria Šimić",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1868,
    "date": "17. 8. 1868",
    "book": "01731",
    "img": "b162",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Milik · mati: Margaretha Klobučar · botri: Jakob Kukar, Katharina Pezdirec",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1868,
    "date": "17. 9. 1868",
    "book": "01731",
    "img": "b163",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Anna",
    "detail": "oče: Michael Husić · mati: Katharina Kambič · botri: Mathe Ulrih, Mare Dehlič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1868,
    "date": "21. 2. 1868",
    "book": "01731",
    "img": "b155",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Anna",
    "detail": "oče: Johann Brinc · mati: Anna Štraus · botri: Markus Pošek, Maria Štrucelj",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1868,
    "date": "22. 7. 1868",
    "book": "01731",
    "img": "b162",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Marjeta",
    "detail": "oče: Peter Klobučar · mati: Mare Jakoščič · botri: Miko Šimić, Neža Štrucelj",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1868,
    "date": "25. 12. 1868",
    "book": "01731",
    "img": "b166",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Maria",
    "detail": "oče: Mathe Žunić · mati: Katharina Dragoš · botri: Jure Šimić, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1868,
    "date": "27. 10. 1868",
    "book": "01731",
    "img": "b163",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Joanes",
    "detail": "oče: Anton Brodarič · mati: Bara Pezdirec · botri: Mathe Pehlič, Katarina Pezdirec",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1868,
    "date": "27. 12. 1868",
    "book": "01731",
    "img": "b166",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Barbara",
    "detail": "oče: Jure Šimić · mati: Theresia Klepec · botri: Jure Žunić, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1868,
    "date": "27. 12. 1868",
    "book": "01731",
    "img": "b166",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Joanes",
    "detail": "oče: Janez Milich · mati: Anna Papič · botri: Miha Husić, Mare Malešič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1868,
    "date": "27. 12. 1868",
    "book": "01731",
    "img": "b166",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Joanes",
    "detail": "oče: Marko Klobučar · mati: Katharina Melih · botri: Peter Pezdirec, Neža Štrucelj",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1868,
    "date": "29. 11. 1868",
    "book": "01731",
    "img": "b165",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Joanes",
    "detail": "oče: Janez Križan · mati: Katharina Jaklić · botri: Peter Klebec, Marjeta Muc",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1868,
    "date": "4. 6. 1868",
    "book": "01731",
    "img": "b160",
    "house": "69",
    "hs": [
      "69"
    ],
    "title": "Peter",
    "detail": "oče: Janez Husić · mati: Bara Prijanović · botri: Janez Brinc, Ana Pezdirec",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1868,
    "date": "6./7. 3. 1868",
    "book": "01731",
    "img": "b155",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Margaritha († 27. 11. 1938)",
    "detail": "oče: Johann Dragos · mati: Anna Dragos · botri: Johann Jakoščič, Katarina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1868,
    "date": "8. 10. 1868",
    "book": "01731",
    "img": "b163",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "otrok, krščen v sili (Nothgetauft)",
    "detail": "oče: Miko Muc · mati: Margareta Jaklić · botri: —",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1868,
    "date": "9. 10. 1868",
    "book": "01731",
    "img": "b163",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Verbiščar · mati: Anna Pezdirec · botri: Mathe Pezdirec, Mara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1868,
    "date": "9./10. 11. 1868",
    "book": "01731",
    "img": "b164",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Jakoščič · mati: Anna Želko · botri: Mathe Žunič, Anna Dragos",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1868,
    "date": "10. 5. 1868",
    "book": "04106",
    "img": "b071",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 68 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1868,
    "date": "10. 8. 1868",
    "book": "04106",
    "img": "b072",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Martha [priimek ~]",
    "detail": "ž · 16½ let · Gehirnentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1868,
    "date": "13. 12. 1868",
    "book": "04106",
    "img": "b075",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Marko [priimek ~]",
    "detail": "m · 46 let · Lungenentzündung",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1868,
    "date": "13. 12. 1868",
    "book": "04106",
    "img": "b075",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Miklo [~] Križan [~]",
    "detail": "m · 57 let · Lungenentzündung",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1868,
    "date": "20. 4. 1868",
    "book": "04106",
    "img": "b071",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 48 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1868,
    "date": "23. 5. 1868",
    "book": "04106",
    "img": "b071",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Johann Pezdirc",
    "detail": "m · 5½ mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1868,
    "date": "23. 8. 1868",
    "book": "04106",
    "img": "b073",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 6 dni let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1868,
    "date": "26. 12. 1868",
    "book": "04106",
    "img": "b075",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Agnes [priimek ~]",
    "detail": "ž · 1 let · [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1868,
    "date": "28. 10. 1868",
    "book": "04106",
    "img": "b074",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 63 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1868,
    "date": "29. 8. 1868",
    "book": "04106",
    "img": "b073",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 68 let · Altersschwäche [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1868,
    "date": "31. 8. 1868",
    "book": "04106",
    "img": "b073",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 3½ let · Durchfall",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1868,
    "date": "4. 12. 1868",
    "book": "04106",
    "img": "b074",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 1½ let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1868,
    "date": "8. 10. 1868",
    "book": "04106",
    "img": "b073",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "N. [priimek ~] (v sili krščen otrok)",
    "detail": "m · — let · v viru »nothgetauftes Kind«",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "m",
    "y": 1868,
    "date": "12. 2. 1868",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "48"
    ],
    "title": "Ivan Klobučar (48, 25) — Bara Pesdirč (Krasinec 2, 18)",
    "detail": "ženin h. 48",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1868,
    "date": "16. 2. 1868",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "28"
    ],
    "title": "Marko Brina (28, 33) — Katarina Jakša (Vranovice 8, 43)",
    "detail": "ženin h. 28",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1868,
    "date": "18. 11. 1868",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "35",
      "38"
    ],
    "title": "Jure Šimič (38, 26) — Anna Križan (Griblje 35, 29) — znotraj Gribelj",
    "detail": "ženin h. 38 · nevesta h. 35",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1868,
    "date": "19. 2. 1868",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "46",
      "65"
    ],
    "title": "Marko Klobučar (46, 29) — Katharina Milik (Griblje 65, 23) — znotraj Gribelj",
    "detail": "ženin h. 46 · nevesta h. 65",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1868,
    "date": "19. 2. 1868",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "46",
      "65"
    ],
    "title": "Mathia Milik (65, 26) — Margareta Klobučar (Griblje 46, 26) — vzajemno hiši 46 × 65, isti dan",
    "detail": "ženin h. 65 · nevesta h. 46",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1868,
    "date": "9. 2. 1868",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "26",
      "36"
    ],
    "title": "Peter Šimič (36, 71, vdovec) — Katarina Brina (Griblje 26, 34) — znotraj Gribelj; ženin star 71",
    "detail": "ženin h. 36 · nevesta h. 26",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1869,
    "date": "10. 1. 1869",
    "book": "01731",
    "img": "b166",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Anna (dvojčica)",
    "detail": "oče: Anton Kure · mati: Anna Križan · botri: Mathe Millik, Maria Stubler",
    "u": false,
    "tw": true,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1869,
    "date": "10. 1. 1869",
    "book": "01731",
    "img": "b166",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Maria (dvojčica, † 13. 9. 1938)",
    "detail": "oče: Anton Kure · mati: Anna Križan · botri: — (»do.«)",
    "u": false,
    "tw": true,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1869,
    "date": "12. 3. 1869",
    "book": "01731",
    "img": "b169",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Maria",
    "detail": "oče: Georg Pezdirec · mati: Margareta Pezdirec · botri: Mathias Urh, Mare Kralj",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1869,
    "date": "12. 8. 1869",
    "book": "01731",
    "img": "b173",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Joanes",
    "detail": "oče: Janez Klobučar · mati: Bara Pezdirec · botri: Anton Brodarič, Neža Štrucelj",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1869,
    "date": "12. 9. 1869",
    "book": "01731",
    "img": "b173",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Dora († 24. 7. 1940)",
    "detail": "oče: Janez Filak · mati: Anna Dehlič · botri: Jure Želko, Ana Štrans",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1869,
    "date": "13. 11. 1869",
    "book": "01731",
    "img": "b175",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Nicolaus",
    "detail": "oče: Janez Millik · mati: Mare Križan · botri: Mathe Stubler, Bara Brodarič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1869,
    "date": "15. 3. 1869",
    "book": "01731",
    "img": "b169",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Nicolaus",
    "detail": "oče: Mirko Želko · mati: Anna Jakoščič · botri: Janez Jakoščič, Katharina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1869,
    "date": "16. 9. 1869",
    "book": "01731",
    "img": "b173",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Maria",
    "detail": "oče: Peter Pezdirec · mati: Katarina Dehlič · botri: Mathe Millik, Katarina Klobučar",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1869,
    "date": "19. 5. 1869",
    "book": "01731",
    "img": "b171",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Anna",
    "detail": "oče: Jure Peček · mati: Anna Kukar · botri: Mathe Melih, Anna Križan",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1869,
    "date": "2. 10. 1869",
    "book": "01731",
    "img": "b174",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Katharina",
    "detail": "oče: Mathe Pezdirec · mati: Dora Jakoščič · botri: Anton Brodarič, Mare Stubler",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1869,
    "date": "2. 2. 1869",
    "book": "01731",
    "img": "b167",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Mathias († 21. 2. 1939)",
    "detail": "oče: Joanes Pezdirec · mati: Maria Novak · botri: Marko Klobučar, Mara Križan",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1869,
    "date": "20. 5. 1869",
    "book": "01731",
    "img": "b171",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Janez",
    "detail": "oče: Ivan Urh · mati: Mare Peček · botri: Miklo Muc, Mare Jakoščič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1869,
    "date": "21. 12. 1869",
    "book": "01731",
    "img": "b175",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "otrok, krščen v sili (Nothgetauft)",
    "detail": "oče: Martin Millik · mati: Marjeta Klobučar · botri: —",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1869,
    "date": "25./26. 3. 1869",
    "book": "01731",
    "img": "b169",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Georg",
    "detail": "oče: Janez Štrucelj · mati: Maria Starašinić · botri: Andreas Totter, Agnes Štrucelj",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1869,
    "date": "30. 12. 1869",
    "book": "01731",
    "img": "b175",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Maria",
    "detail": "oče: Jure Šimić · mati: Anna Križan · botri: Andreas Totter, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1869,
    "date": "8. 5. 1869",
    "book": "01731",
    "img": "b171",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Georgius",
    "detail": "oče: Peter Urh · mati: Maria Filak · botri: Mathe Štrucelj, Mare Križan",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1869,
    "date": "9. 2. 1869",
    "book": "01731",
    "img": "b168",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Barbara",
    "detail": "oče: Marko Pezdirec · mati: Marjeta Klepec · botri: Jure Pezdirec, Ana Husič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1869,
    "date": "1. 1. 1869",
    "book": "04106",
    "img": "b075",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 22 let · Gehirnentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1869,
    "date": "1. 5. 1869",
    "book": "04106",
    "img": "b077",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Mihael [priimek ~]",
    "detail": "m · 27 let · [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1869,
    "date": "11. 10. 1869",
    "book": "04106",
    "img": "b079",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 1 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1869,
    "date": "11. 3. 1869",
    "book": "04106",
    "img": "b076",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 62 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1869,
    "date": "13. 7. 1869",
    "book": "04106",
    "img": "b077",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Joanes [priimek ~]",
    "detail": "m · 3½ let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1869,
    "date": "16. 10. 1869",
    "book": "04106",
    "img": "b079",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 5 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1869,
    "date": "16. 10. 1869",
    "book": "04106",
    "img": "b079",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Maria Pezdirc",
    "detail": "ž · 2 let · Zahnfieber [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1869,
    "date": "2. 8. 1869",
    "book": "04106",
    "img": "b078",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Marko Pezdirc",
    "detail": "m · 24 let · [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1869,
    "date": "21. 12. 1869",
    "book": "04106",
    "img": "b080",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "N. [priimek ~] (v sili krščen otrok)",
    "detail": "m · — let · v viru »nothgetauftes Kind«",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1869,
    "date": "24. 2. 1869",
    "book": "04106",
    "img": "b076",
    "house": "—",
    "hs": [],
    "title": "Micula [~] [priimek ~]",
    "detail": "m · 60 let · Asthma",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1869,
    "date": "26. 9. 1869",
    "book": "04106",
    "img": "b079",
    "house": "73",
    "hs": [
      "73"
    ],
    "title": "Janez [priimek ~]",
    "detail": "m · 18 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1869,
    "date": "27. 6. 1869",
    "book": "04106",
    "img": "b077",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 44½ let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1869,
    "date": "30. 6. 1869",
    "book": "04106",
    "img": "b077",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 57 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1869,
    "date": "30. 9. 1869",
    "book": "04106",
    "img": "b079",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Marjeta [priimek ~]",
    "detail": "ž · 1 let · Keuchhusten [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "m",
    "y": 1869,
    "date": "3. 2. 1869",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "22",
      "63"
    ],
    "title": "Janez Millik (22, 34, vdovec) — Maria Križan (Griblje 63, 28) — znotraj Gribelj",
    "detail": "ženin h. 22 · nevesta h. 63",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1869,
    "date": "3. 2. 1869",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "39",
      "8"
    ],
    "title": "Miklo Šimič (39, 22) — Katharina Jakoščič (Griblje 8, 19) — znotraj Gribelj",
    "detail": "ženin h. 39 · nevesta h. 8",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1870,
    "date": "11. 8. 1870",
    "book": "01731",
    "img": "b181",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Mathias",
    "detail": "oče: Anton Kure · mati: Anna Križan · botri: Mathe Millik, Mare Stubler",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1870,
    "date": "14. 6. 1870",
    "book": "01731",
    "img": "b180",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Peter",
    "detail": "oče: Anton Brodarič · mati: Bara Pezdirec · botri: Mathias Pehlič, Katharina Pezdirec",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1870,
    "date": "15. 2. 1870",
    "book": "01731",
    "img": "b177",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Margareth",
    "detail": "oče: Nikolaus Muc · mati: Margareta Jaklić · botri: Ive Kralj, Mare Peček",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1870,
    "date": "19. 8. 1870",
    "book": "01731",
    "img": "b182",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Johann",
    "detail": "oče: Jure Peček · mati: Anna Kukar · botri: Mathe Millik, Anna Križan",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1870,
    "date": "20. 1. 1870",
    "book": "01731",
    "img": "b176",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Mathias",
    "detail": "oče: Johan Pezdirec · mati: Anna Jakoščič · botri: Miko Šimić, Barbara Klobučar",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1870,
    "date": "20. 12. 1870",
    "book": "01731",
    "img": "b185",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Peter",
    "detail": "oče: Peter Millik · mati: Anna Križan · botri: Janez Peček, Ana Jurajefčič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1870,
    "date": "23. 7. 1870",
    "book": "01731",
    "img": "b181",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "mrtvorojeni otrok",
    "detail": "oče: Marko Štraus · mati: Katerina Dragoš · botri: —",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1870,
    "date": "28. 7. 1870",
    "book": "01731",
    "img": "b181",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Nicolaus",
    "detail": "oče: Mitko Šimić · mati: Katarina Jakoščič · botri: Peter Klobučar, Ana Pezdirec",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1870,
    "date": "28. 8. 1870",
    "book": "01731",
    "img": "b182",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Barbara",
    "detail": "oče: Mathe Štrucelj · mati: Agnes Klobučar · botri: Marko Štraus, Mare Klobučar",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1870,
    "date": "3. 9. 1870",
    "book": "01731",
    "img": "b182",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Katharina",
    "detail": "oče: Mihael Husić · mati: Katharina Kambič · botri: Mathe Pehlič, Mare Urh",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1870,
    "date": "30. 9. 1870",
    "book": "01731",
    "img": "b183",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Joanes",
    "detail": "oče: Joanes Pezdirec · mati: Anna Perdirec · botri: Jure Pezdirec, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1870,
    "date": "4. 4. 1870",
    "book": "01731",
    "img": "b178",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Katarina",
    "detail": "oče: Michael Pezdirec · mati: Anna Brinc · botri: Mathe Jakoščič, Mara Jakoščič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1870,
    "date": "5. 8. 1870",
    "book": "01731",
    "img": "b181",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Anna († 3. 4. 1912)",
    "detail": "oče: Janez Križan · mati: Anna Stubler · botri: Jure Pezdirec, Mare Urh",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1870,
    "date": "6. 12. 1870",
    "book": "01731",
    "img": "b185",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Maria",
    "detail": "oče: Janez Totter · mati: Maria Brinc · botri: Andreas Totter, Anna Pezdirec",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1870,
    "date": "6. 3. 1870",
    "book": "01731",
    "img": "b177",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Maria",
    "detail": "oče: Peter Brinc · mati: Anna Štrans · botri: Marko Peček, Maria Štrucelj",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1870,
    "date": "7. 3. 1870",
    "book": "01731",
    "img": "b177",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Jakoščič · mati: Mare Pezdirec · botri: Jure Pezdirec, Katharina Novak",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1870,
    "date": "14. 11. 1870",
    "book": "04106",
    "img": "b085",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Peter [priimek ~]",
    "detail": "m · 76 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1870,
    "date": "18. 6. 1870",
    "book": "04106",
    "img": "b084",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Maria Pezdirc",
    "detail": "ž · 64 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1870,
    "date": "22. 10. 1870",
    "book": "04106",
    "img": "b085",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Janez [priimek ~]",
    "detail": "m · 1¾ let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1870,
    "date": "24. 4. 1870",
    "book": "04106",
    "img": "b083",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 55 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1870,
    "date": "3. 10. 1870",
    "book": "04106",
    "img": "b085",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Maria Pezdirc",
    "detail": "ž · 1 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1870,
    "date": "3. 12. 1870",
    "book": "04106",
    "img": "b086",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Janez Klobučar",
    "detail": "m · 2 let · Zahnfieber [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1870,
    "date": "31. 5. 1870",
    "book": "04106",
    "img": "b083",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Anna Klobučar",
    "detail": "ž · 18 let · Lungensucht",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1870,
    "date": "4. 4. 1870",
    "book": "04106",
    "img": "b082",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Janez [priimek ~]",
    "detail": "m · 2½ let · Wasserkopf [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1870,
    "date": "8. 9. 1870",
    "book": "04106",
    "img": "b084",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 58 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1870,
    "date": "9. 9. 1870",
    "book": "04106",
    "img": "b085",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · ½ mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1870,
    "date": "[~] 1870 (pokop 23. 7. 1870)",
    "book": "04106",
    "img": "b084",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "N. [priimek ~] (mrtvorojeni otrok)",
    "detail": "[~] · — let · v viru »todtgeborenes Kind«",
    "u": true,
    "tw": false,
    "mo": null
  },
  {
    "s": "m",
    "y": 1870,
    "date": "16. 2. 1870",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "7",
      "74"
    ],
    "title": "Janez Totter (Griblje 7, 32) — Maria Brinc (Griblje 74, 25) — znotraj Gribelj",
    "detail": "ženin h. 7 · nevesta h. 74",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1870,
    "date": "23. 2. 1870",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "29",
      "66"
    ],
    "title": "Peter Millik (Griblje 29, 25) — Anna Križan (Griblje 66, 23) — znotraj Gribelj",
    "detail": "ženin h. 29 · nevesta h. 66",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1871,
    "date": "11. 5. 1871",
    "book": "04104",
    "img": "b008",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Peter",
    "detail": "oče: Joanes Dragoš · mati: Anna Dragoš · botri: Peter Jakoščič, Katarina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1871,
    "date": "12./13. 2. 1871",
    "book": "04104",
    "img": "b005",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias Kambič · mati: Katarina Brinc · botri: Mathias Stubler, Bara Brodarič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1871,
    "date": "15. 11. 1871",
    "book": "04104",
    "img": "b012",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Johann",
    "detail": "oče: Johann Milih · mati: Mare Križan · botri: Marko Peček, Mare Stubler",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1871,
    "date": "15. 9. 1871",
    "book": "04104",
    "img": "b011",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Mathias",
    "detail": "oče: Joanes Klobučar · mati: Bara Pezdirec · botri: Anton Brodarič, Agnes Štrucelj",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1871,
    "date": "17. 3. 1871",
    "book": "04104",
    "img": "b006",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Joseph",
    "detail": "oče: Johann Štrucelj · mati: Maria Starašinić · botri: Mathias Žugelj, Marjeta Tutar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1871,
    "date": "18. 10. 1871",
    "book": "04104",
    "img": "b012",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "otrok, krščen v sili (Nothgetauft)",
    "detail": "oče: Mathias Milih · mati: Margareta Klobučar · botri: —",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1871,
    "date": "18. 4. 1871",
    "book": "04104",
    "img": "b007",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Maria",
    "detail": "oče: Marko Klobučar · mati: Katharina Milik · botri: Peter Perdirec, Neža Štrucelj",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1871,
    "date": "19. 9. 1871",
    "book": "04104",
    "img": "b011",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Joanes",
    "detail": "oče: Peter Pezdirec · mati: Katarina Pehlič · botri: Mathe Milih, Katarina Klobučar",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1871,
    "date": "20. 10. 1871",
    "book": "04104",
    "img": "b012",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Nicolaus",
    "detail": "oče: Marcus Štraus · mati: Katharina Dragoš · botri: Mathias Štrucelj, Maria Dragoš",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1871,
    "date": "21. 2. 1871",
    "book": "04104",
    "img": "b005",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Joanes",
    "detail": "oče: Mathias Brinc · mati: Maria Millik · botri: Marko Klobučar, Maria Urh",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1871,
    "date": "22. 12. 1871",
    "book": "04104",
    "img": "b013",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Barbara",
    "detail": "oče: Marius Kure · mati: Anna Skala · botri: Jure Tašič, Marjeta Kralj",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1871,
    "date": "25. 11. 1871",
    "book": "04104",
    "img": "b013",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Jakoščič · mati: Anna Želko · botri: Jure Žunič, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1871,
    "date": "25. 2. 1871",
    "book": "04104",
    "img": "b005",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Anna",
    "detail": "oče: Georg Želko · mati: Catharina Križan · botri: Janez Filak, Margareth Pezdirec",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1871,
    "date": "25. 7. 1871",
    "book": "04104",
    "img": "b010",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Johann",
    "detail": "oče: Nicolaus Želko · mati: Anna Jakoščič · botri: Peter Jakoščič, Catharina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1871,
    "date": "25. 9. 1871",
    "book": "04104",
    "img": "b011",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Maria",
    "detail": "oče: Georg Peček · mati: Anna Kukar · botri: Mate Millik, Mare Križan",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1871,
    "date": "8./9. 5. 1871",
    "book": "04104",
    "img": "b008",
    "house": "69",
    "hs": [
      "69"
    ],
    "title": "Mathias",
    "detail": "oče: Johann Husić · mati: Bara Prijanović · botri: Janez Brinc, Anna Perdirec",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1871,
    "date": "1. 6. 1871",
    "book": "04106",
    "img": "b089",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Markus [priimek ~]",
    "detail": "m · 72 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1871,
    "date": "18. 10. 1871",
    "book": "04106",
    "img": "b091",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "N. [priimek ~] (v sili krščen otrok)",
    "detail": "m · — let · v viru »nothgetauftes Kind«",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1871,
    "date": "25. 3. 1871",
    "book": "04106",
    "img": "b087",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 14 let · Lungensucht [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1871,
    "date": "25. 5. 1871",
    "book": "04106",
    "img": "b088",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Nicolaus [priimek ~]",
    "detail": "m · 65 let · Auszehrung [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1871,
    "date": "28. 10. 1871",
    "book": "04106",
    "img": "b091",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 54 let · Typhus [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1871,
    "date": "3. 4. 1871",
    "book": "04106",
    "img": "b088",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 74 let · Lungenlähmung [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1871,
    "date": "4. 2. 1871",
    "book": "04106",
    "img": "b087",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Catharina [priimek ~]",
    "detail": "ž · 49 let · Wassersucht [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1871,
    "date": "5. 12. 1871",
    "book": "04106",
    "img": "b091",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Dorothea [priimek ~]",
    "detail": "ž · 85 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1871,
    "date": "6. 3. 1871",
    "book": "04106",
    "img": "b087",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 60 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1871,
    "date": "9. 9. 1871",
    "book": "04106",
    "img": "b090",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 5½ let · Gehirnentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "m",
    "y": 1871,
    "date": "15. 2. 1871",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "8"
    ],
    "title": "Janez Jakoščič (Griblje 8, 28) — Anna Brodarič (Krasinec 7, 21)",
    "detail": "ženin h. 8",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1871,
    "date": "25. 10. 1871",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "13",
      "31"
    ],
    "title": "Mathe Jakoščič (Griblje 13, 41, vdovec) — Maria Filak (Griblje 31, 27) — znotraj Gribelj",
    "detail": "ženin h. 13 · nevesta h. 31",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "m",
    "y": 1871,
    "date": "29. 11. 1871",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "17"
    ],
    "title": "Jure Starašinič (Cerkovice 14, 37, vdovec) — Maria Kralj (Griblje 17, 25)",
    "detail": "nevesta h. 17",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1871,
    "date": "8. 2. 1871",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "3",
      "35"
    ],
    "title": "Peter Križan (Griblje 3, 23) — Dora Križan (Griblje 35, 22) — enak priimek, znotraj Gribelj",
    "detail": "ženin h. 3 · nevesta h. 35",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1872,
    "date": "11. 3. 1872",
    "book": "04104",
    "img": "b016",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Maria",
    "detail": "oče: Peter Križan · mati: Dora Križan · botri: Jure Šimić, Maria Štrucelj",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1872,
    "date": "11. 7. 1872",
    "book": "04104",
    "img": "b019",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Johann",
    "detail": "oče: Johann Pezdirec · mati: Maria Novak · botri: Marko Klobučar, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1872,
    "date": "13. 11. 1872",
    "book": "04104",
    "img": "b023",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Katharina",
    "detail": "oče: Janez Totter · mati: Maria Brinc · botri: Mathias Stubler, Anna Pezdirec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1872,
    "date": "14. 10. 1872",
    "book": "04104",
    "img": "b023",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Georg",
    "detail": "oče: Johann Urh · mati: Maria Peček · botri: Miklo Muc, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1872,
    "date": "14. 7. 1872",
    "book": "04104",
    "img": "b020",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Dehlič · mati: Maria Husić · botri: Anton Brodarič, Maria Stubler",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1872,
    "date": "16. 2. 1872",
    "book": "04104",
    "img": "b015",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Pezdirec · mati: Dora Jakoščič · botri: Mathias Stubler, Bara Brodarič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1872,
    "date": "17. 4. 1872",
    "book": "04104",
    "img": "b017",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Georg",
    "detail": "oče: Johan Jakoščič · mati: Maria Jakoščič · botri: Johan Dragoš, Anna Želko",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1872,
    "date": "2. 5. 1872",
    "book": "04104",
    "img": "b017",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Anna († 16. 3. 1935)",
    "detail": "oče: Georg Šimić · mati: Anna Križan · botri: Andreas Totter, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1872,
    "date": "22. 11. 1872",
    "book": "04104",
    "img": "b024",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Katharina",
    "detail": "oče: Nicolaus Šimić · mati: Katharina Jakoščič · botri: Peter Klobučar, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1872,
    "date": "23. 7. 1872",
    "book": "04104",
    "img": "b020",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Verbiščar · mati: Anna Pezdirec · botri: Michael Pezdirec, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1872,
    "date": "26./27. 12. 1872",
    "book": "04104",
    "img": "b025",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Maria",
    "detail": "oče: Johann Križan · mati: Katharina Milik · botri: Peter Brinc, Katharina Pezdirec",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1872,
    "date": "27./28. 3. 1872",
    "book": "04104",
    "img": "b017",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Margareth",
    "detail": "oče: Mathias Štrucelj · mati: Agnes Klobučar · botri: Marko Štraus, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1872,
    "date": "29. 12. 1872",
    "book": "04104",
    "img": "b025",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Maria",
    "detail": "oče: Peter Millik · mati: Anna Križan · botri: Matthias Brinc, Barbara Peček",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1872,
    "date": "29. 5. 1872",
    "book": "04104",
    "img": "b018",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Barbara",
    "detail": "oče: Peter Brinc · mati: Anna Štrans · botri: Marcus Peček, Maria Štrucelj",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1872,
    "date": "3./4. 9. 1872",
    "book": "04104",
    "img": "b021",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Katharina",
    "detail": "oče: Johann Pezdirec · mati: Anna Jakoščič · botri: Mitko Tomec, Mare Klobučar",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1872,
    "date": "5. 1. 1872",
    "book": "04104",
    "img": "b014",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Žunič · mati: Catharina Dragoš · botri: Georg Šimič, Anna Jakoščič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1872,
    "date": "9./10. 11. 1872",
    "book": "04104",
    "img": "b023",
    "house": "69",
    "hs": [
      "69"
    ],
    "title": "Barbara",
    "detail": "oče: Johann Brinc · mati: Katharina Adlešič · botri: Miho Pezdirec, Katharina Kambič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1872,
    "date": "1. 8. 1872",
    "book": "04106",
    "img": "b098",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Andreas [priimek ~]",
    "detail": "m · 3½ let · Ruhr",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1872,
    "date": "10. 4. 1872",
    "book": "04106",
    "img": "b095",
    "house": "0 [~]",
    "hs": [],
    "title": "Johann [priimek ~]",
    "detail": "m · 64 let · Asthma",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1872,
    "date": "10. 9. 1872",
    "book": "04106",
    "img": "b099",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 1½ let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1872,
    "date": "11. 2. 1872",
    "book": "04106",
    "img": "b093",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Barbara Pezdirc",
    "detail": "ž · 3 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1872,
    "date": "11. 8. 1872",
    "book": "04106",
    "img": "b098",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Mathias Pezdirc",
    "detail": "m · 83 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1872,
    "date": "16. 4. 1872",
    "book": "04106",
    "img": "b095",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Joseph Strucelj",
    "detail": "m · 1 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1872,
    "date": "17. 7. 1872",
    "book": "04106",
    "img": "b097",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Johann Pezdirc",
    "detail": "m · 10 mes. let · Ruhr",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1872,
    "date": "18. 2. 1872",
    "book": "04106",
    "img": "b093",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Anna Križan",
    "detail": "ž · 66 let · typhöse Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1872,
    "date": "2. 5. 1872",
    "book": "04106",
    "img": "b095",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Catharina [priimek ~]",
    "detail": "ž · 1½ let · Masern",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1872,
    "date": "20. 7. 1872",
    "book": "04106",
    "img": "b098",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 8 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1872,
    "date": "22. 3. 1872",
    "book": "04106",
    "img": "b094",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · [~] let · Lungenlähmung",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1872,
    "date": "25. 7. 1872",
    "book": "04106",
    "img": "b098",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 1 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1872,
    "date": "29. 3. 1872",
    "book": "04106",
    "img": "b094",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Margareth [priimek ~]",
    "detail": "ž · 2 dni let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1872,
    "date": "3. 3. 1872",
    "book": "04106",
    "img": "b094",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 2 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1872,
    "date": "5. 9. 1872",
    "book": "04106",
    "img": "b099",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "N. [priimek ~] (v sili krščen otrok)",
    "detail": "[~] · — let · v viru »nothgetauftes Kind«",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1872,
    "date": "6. 9. 1872",
    "book": "04106",
    "img": "b099",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 36 let · [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "m",
    "y": 1872,
    "date": "24. 11. 1872",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "57"
    ],
    "title": "Michael Ložar (Griblje 57, župnija Črnomelj, 27) — Barbara Starašinič (Krasinec 24, 22)",
    "detail": "ženin h. 57",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "m",
    "y": 1872,
    "date": "31. 1. 1872",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "22",
      "66"
    ],
    "title": "Johann Križan (Griblje 66, 28) — Katharina Milik (Griblje 22, 28) — znotraj Gribelj",
    "detail": "ženin h. 66 · nevesta h. 22",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1873,
    "date": "1. 5. 1873",
    "book": "04104",
    "img": "b029",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Johann",
    "detail": "oče: Marcus Pezdirec · mati: Margareta Klepec · botri: Michael Husić, Katharina Pezdirec",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1873,
    "date": "1. 8. 1873",
    "book": "04104",
    "img": "b032",
    "house": "69",
    "hs": [
      "69"
    ],
    "title": "Georgius",
    "detail": "oče: Joanes Husić · mati: Barbara Prijanović · botri: Joannes Brinc, Maria Pezdirec",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1873,
    "date": "10. 3. 1873",
    "book": "04104",
    "img": "b028",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Filak · mati: Anna Nemanič · botri: Georg Želko, Dora Križan",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1873,
    "date": "13. 4. 1873",
    "book": "04104",
    "img": "b029",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Marcus",
    "detail": "oče: Mathias Jakoščič · mati: Maria Filak · botri: Michael Pezdirec, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1873,
    "date": "14. 6. 1873",
    "book": "04104",
    "img": "b030",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Antonius",
    "detail": "oče: Antonius Brodarič · mati: Barbara Pezdirec · botri: Peter Pezdirec, Maria Pehlič",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1873,
    "date": "15. 1. 1873",
    "book": "04104",
    "img": "b026",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Muc · mati: Margareta Jaklić · botri: Georg Kralj, Maria Peček",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1873,
    "date": "18. 1. 1873",
    "book": "04104",
    "img": "b026",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Mathias",
    "detail": "oče: Johann Štrucelj · mati: Maria Starašinić · botri: Mathias Štrucelj, Maria Totter",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1873,
    "date": "2. 4. 1873",
    "book": "04104",
    "img": "b028",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Mathias",
    "detail": "oče: Johann Filak · mati: Anna Pehlič · botri: Georg Križan, Katharina Želko",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1873,
    "date": "20. 12. 1873",
    "book": "04104",
    "img": "b036",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Jakoščič · mati: Anna Želko · botri: Mathias Žunič, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1873,
    "date": "20. 9. 1873",
    "book": "04104",
    "img": "b033",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Michael",
    "detail": "oče: Johann Milek · mati: Maria Križan · botri: Anton Brodarič, Anna Križan",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1873,
    "date": "21. 12. 1873",
    "book": "04104",
    "img": "b036",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Barbara",
    "detail": "oče: Anton Kure · mati: Barbara Križan · botri: Mathias Milek, Maria Stubler",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1873,
    "date": "22. 7. 1873",
    "book": "04104",
    "img": "b031",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Georg († 12. 3. 1938)",
    "detail": "oče: Peter Pezdirec · mati: Katharina Pehlič · botri: Mathias Milik, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1873,
    "date": "25./26. 12. 1873",
    "book": "04104",
    "img": "b036",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias Žunič · mati: Katharina Dragoš · botri: Georg Šimić, Katharina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1873,
    "date": "27./28. 10. 1873",
    "book": "04104",
    "img": "b035",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Michael",
    "detail": "oče: Michael Lozar · mati: Barbara Starašinić · botri: Anton Brodarič, Barbara Klobučar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1873,
    "date": "3. 10. 1873",
    "book": "04104",
    "img": "b034",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Nicolaus",
    "detail": "oče: Johann Pezdirec · mati: Anna Perdirec · botri: Georg Pezdirec, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1873,
    "date": "3./4. 4. 1873",
    "book": "04104",
    "img": "b028",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Maria",
    "detail": "oče: Michael Husić · mati: Katharina Kambič · botri: Mathias Urh, Maria Pehlič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1873,
    "date": "4. 7. 1873",
    "book": "04104",
    "img": "b031",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Johann",
    "detail": "oče: Nicolaus Želko · mati: Anna Žunić · botri: Johann Jakoščič, Katharina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1873,
    "date": "5. 1. 1873",
    "book": "04104",
    "img": "b026",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Johann",
    "detail": "oče: Mathias Jakoščič · mati: Maria Pezdirec · botri: Jure Pezdirec, Katharina Novak",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1873,
    "date": "7. 2. 1873",
    "book": "04104",
    "img": "b027",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Mathias",
    "detail": "oče: Andreas Totter · mati: Margareta Štrucelj · botri: Johann Štrucelj, Anna Šimić",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1873,
    "date": "8. 9. 1873",
    "book": "04104",
    "img": "b033",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Maria",
    "detail": "oče: Johann Jakoščič · mati: Anna Brodarič · botri: Markus Klobučar, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1873,
    "date": "9. 8. 1873",
    "book": "04104",
    "img": "b032",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Kambič · mati: Katharina Brinc · botri: Mathias Stubler, Margareta Brodarič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1873,
    "date": "10. 1. 1873",
    "book": "04106",
    "img": "b102",
    "house": "73",
    "hs": [
      "73"
    ],
    "title": "Michael [priimek ~]",
    "detail": "m · 19 let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1873,
    "date": "11. 9. 1873",
    "book": "04106",
    "img": "b109",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Maria Požek",
    "detail": "ž · 2 let · Cholera",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1873,
    "date": "13. 7. 1873",
    "book": "04106",
    "img": "b106",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Johan Križan",
    "detail": "m · 1¼ let · [~]",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1873,
    "date": "14. 8. 1873",
    "book": "04106",
    "img": "b107",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Katharina Pezdirc",
    "detail": "ž · 1 let · Würmer [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1873,
    "date": "15. 11. 1873",
    "book": "04106",
    "img": "b118",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 3 mes. let · Husten [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1873,
    "date": "16. 12. 1873",
    "book": "04106",
    "img": "b119",
    "house": "23",
    "hs": [
      "23"
    ],
    "title": "Mathias Brine",
    "detail": "m · 94 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1873,
    "date": "17. 1. 1873",
    "book": "04106",
    "img": "b102",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 14 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1873,
    "date": "17. 9. 1873",
    "book": "04106",
    "img": "b111",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 87 let · Cholera",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1873,
    "date": "18. 6. 1873",
    "book": "04106",
    "img": "b106",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 4 dni let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1873,
    "date": "18. 9. 1873",
    "book": "04106",
    "img": "b111",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 5½ let · Cholera",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1873,
    "date": "19. 10. 1873",
    "book": "04106",
    "img": "b116",
    "house": "69",
    "hs": [
      "69"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 29 let · Cholera",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1873,
    "date": "19. 9. 1873",
    "book": "04106",
    "img": "b111",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Anna Brine",
    "detail": "ž · 51 let · Cholera",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1873,
    "date": "2. 11. 1873",
    "book": "04106",
    "img": "b116",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 63 let · Cholera; stolpca kraja in imena v viru zamenjana",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1873,
    "date": "2. 8. 1873",
    "book": "04106",
    "img": "b107",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 24 let · Schlagfluss [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1873,
    "date": "20. 9. 1873",
    "book": "04106",
    "img": "b112",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Peter Brine",
    "detail": "m · 39 let · Cholera",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1873,
    "date": "21. 10. 1873",
    "book": "04106",
    "img": "b116",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Nicolaus [priimek ~]",
    "detail": "m · 62 let · Cholera",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1873,
    "date": "22. 1. 1873",
    "book": "04106",
    "img": "b102",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Barbara Strucelj",
    "detail": "ž · 2¼ let · Gallen- [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1873,
    "date": "23. 4. 1873",
    "book": "04106",
    "img": "b105",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Marcus [priimek ~]",
    "detail": "m · 10 dni let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1873,
    "date": "24. 1. 1873",
    "book": "04106",
    "img": "b102",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "N. [priimek ~] (mrtvorojeni otrok)",
    "detail": "[~] · — let · v viru »todtgeborenes«",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1873,
    "date": "24. 10. 1873",
    "book": "04106",
    "img": "b116",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "Dorothea Brine",
    "detail": "ž · 60 let · Cholera",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1873,
    "date": "24. 10. 1873",
    "book": "04106",
    "img": "b116",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 1 let · Cholera",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1873,
    "date": "24. 12. 1873",
    "book": "04106",
    "img": "b119",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 64 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1873,
    "date": "24. 8. 1873",
    "book": "04106",
    "img": "b108",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 5 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1873,
    "date": "25. 9. 1873",
    "book": "04106",
    "img": "b113",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 13 let · Cholera",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1873,
    "date": "26. 4. 1873",
    "book": "04106",
    "img": "b105",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 28 let · in Folge der Entbindung",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1873,
    "date": "26. 9. 1873",
    "book": "04106",
    "img": "b113",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 52 let · Cholera",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1873,
    "date": "26. 9. 1873",
    "book": "04106",
    "img": "b113",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Maria Millek",
    "detail": "ž · 33 let · an der Entbindung [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1873,
    "date": "28. 9. 1873",
    "book": "04106",
    "img": "b113",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 50 let · Cholera",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1873,
    "date": "29. 7. 1873",
    "book": "04106",
    "img": "b107",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Georg Pezdirc",
    "detail": "m · 76 let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1873,
    "date": "30. 1. 1873",
    "book": "04106",
    "img": "b102",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Margaretha [priimek ~]",
    "detail": "ž · 32 let · in Folge der Entbindung",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1873,
    "date": "30. 9. 1873",
    "book": "04106",
    "img": "b113",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Marcus [priimek ~]",
    "detail": "m · 94 let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1873,
    "date": "31. 12. 1873",
    "book": "04106",
    "img": "b119",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Maria Brine",
    "detail": "ž · 52 let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1873,
    "date": "4. 3. 1873",
    "book": "04106",
    "img": "b103",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 46 let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1873,
    "date": "4. 7. 1873",
    "book": "04106",
    "img": "b105",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 1 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1873,
    "date": "4. 7. 1873",
    "book": "04106",
    "img": "b106",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 1 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1873,
    "date": "8. 1. 1873",
    "book": "04106",
    "img": "b102",
    "house": "52",
    "hs": [
      "52"
    ],
    "title": "Anna Pezdirc",
    "detail": "ž · 54 let · Zahnfieber [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1873,
    "date": "8. 8. 1873",
    "book": "04106",
    "img": "b107",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Kath. [priimek ~]",
    "detail": "ž · 72 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1873,
    "date": "8. 9. 1873",
    "book": "04106",
    "img": "b109",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Anna Požek",
    "detail": "ž · 28 let · Cholera",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1873,
    "date": "8. 9. 1873",
    "book": "04106",
    "img": "b109",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Kath. [priimek ~]",
    "detail": "ž · 2½ let · Auszehrung; kraj v viru »Grible/Krasinec« [~]",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1873,
    "date": "8. 9. 1873",
    "book": "04106",
    "img": "b109",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Maria Križan",
    "detail": "ž · 47 let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "m",
    "y": 1873,
    "date": "19. 2. 1873",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "73"
    ],
    "title": "Miklo Županič (Griblje 28/31, 31) — Maria Kambič (Griblje 73, 23) — znotraj Gribelj",
    "detail": "nevesta h. 73",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1873,
    "date": "19. 2. 1873",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "2"
    ],
    "title": "Peter Klebec (Griblje 2, 24) — Maria Jakoščič (Cerkovice 7, 18)",
    "detail": "ženin h. 2",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1873,
    "date": "29. 1. 1873",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "62",
      "63"
    ],
    "title": "Anton Kure (Griblje 62, 35, vdovec) — Barbara Križan (Griblje 63, 19) — znotraj Gribelj",
    "detail": "ženin h. 62 · nevesta h. 63",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "m",
    "y": 1873,
    "date": "5. 2. 1873",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "28"
    ],
    "title": "Mathias Brinc (Griblje 28, 35) — Maria Mavrin (Črnovice 15, 28)",
    "detail": "ženin h. 28",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "m",
    "y": 1873,
    "date": "6. 1873 (datum nepopoln)",
    "book": "",
    "img": "",
    "house": "",
    "hs": [
      "13",
      "62"
    ],
    "title": "Mathias Jakoščič (Griblje 13) — Maria Križan (Griblje 62) — znotraj Gribelj",
    "detail": "ženin h. 13 · nevesta h. 62",
    "u": false,
    "tw": false,
    "mo": null
  },
  {
    "s": "b",
    "y": 1874,
    "date": "1. 11. 1874",
    "book": "04104",
    "img": "b045",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Katharina",
    "detail": "oče: Johann Križan · mati: Katharina Milek · botri: Peter Pezdirec, Anna Brinc",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1874,
    "date": "10./11. 10. 1874",
    "book": "04104",
    "img": "b044",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Georg",
    "detail": "oče: Mathias Jakoščič · mati: Maria Križan · botri: Michael Pezdirec, Anna Jakoščič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1874,
    "date": "13. 3. 1874",
    "book": "04104",
    "img": "b039",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias Strucelj · mati: Agnes Klobučar · botri: Markus Strucelj, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1874,
    "date": "14. 1. 1874",
    "book": "04104",
    "img": "b037",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Anton",
    "detail": "oče: Johann Dragoš · mati: Anna Dragoš · botri: Johann Jakoščič, Anna Jakoščič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1874,
    "date": "15./16. 3. 1874",
    "book": "04104",
    "img": "b039",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Mathias",
    "detail": "oče: Georg Šimić · mati: Theresia Klepec · botri: Mathias Žunič, Anna Jakoščič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1874,
    "date": "15./16. 8. 1874",
    "book": "04104",
    "img": "b042",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Johann",
    "detail": "oče: Mathias Pezdirec · mati: Dora Jakoščič · botri: Anton Brodarič, Maria Milek",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1874,
    "date": "17. 2. 1874",
    "book": "04104",
    "img": "b038",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Brinc · mati: Maria Muvrin · botri: Peter Milek, Anna Hustar",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1874,
    "date": "19. 3. 1874",
    "book": "04104",
    "img": "b039",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Maria",
    "detail": "oče: Johann Klobučar · mati: Barbara Pezdirec · botri: Mathias Strucelj, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1874,
    "date": "20./21. 9. 1874",
    "book": "04104",
    "img": "b044",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Michael",
    "detail": "oče: Johann Jakoščič · mati: Maria Jakoščič · botri: Nicolaus Želko, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1874,
    "date": "21. 3. 1874",
    "book": "04104",
    "img": "b040",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Mathias",
    "detail": "oče: Miha Šimić · mati: Katharina Jakoščič · botri: Anton Brodarič, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1874,
    "date": "23./24. 11. 1874",
    "book": "04104",
    "img": "b046",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Nicolaus",
    "detail": "oče: Peter Križan · mati: Dorothea Križan · botri: Georg Šimec, Katharina Smuk",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1874,
    "date": "28. 11. 1874",
    "book": "04104",
    "img": "b046",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Nicolaus",
    "detail": "oče: Johann Perdirec · mati: Anna Jakoščič · botri: Mathias Pehlič, Barbara Klobučar",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1874,
    "date": "28. 12. 1874",
    "book": "04104",
    "img": "b047",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Maria",
    "detail": "oče: Johann Milek · mati: Maria Pezdirec · botri: Johann Milek, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1874,
    "date": "28./29. 12. 1874",
    "book": "04104",
    "img": "b047",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Milek · mati: Katharina Starašinič · botri: Peter Pezdirec, Anna Hustar",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1874,
    "date": "4. 9. 1874",
    "book": "04104",
    "img": "b043",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Dorothea",
    "detail": "oče: Georg Želko · mati: Katharina Križan · botri: Johann Filak, Margaretha Pezdirec",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1874,
    "date": "4./5. 9. 1874",
    "book": "04104",
    "img": "b043",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Maria",
    "detail": "oče: Anton Brodarič · mati: Barbara Perdirec · botri: Mathias Pehlič, Katharina Perdirec",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1874,
    "date": "7./8. 2. 1874",
    "book": "04104",
    "img": "b038",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Anna",
    "detail": "oče: Marcus Klobučar · mati: Katharina Milek · botri: Mathias Štrucelj, Anna Milek",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1874,
    "date": "8./9. 11. 1874",
    "book": "04104",
    "img": "b045",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Katharina",
    "detail": "oče: Johann Pezdirec · mati: Maria Novak · botri: Marcus Klobučar, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1874,
    "date": "10. 10. 1874",
    "book": "04106",
    "img": "b126",
    "house": "73",
    "hs": [
      "73"
    ],
    "title": "Maria Kambič",
    "detail": "ž · 52 let · Blut- [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1874,
    "date": "10. 11. 1874",
    "book": "04106",
    "img": "b126",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Michael [priimek ~]",
    "detail": "m · 1 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1874,
    "date": "12. 8. 1874",
    "book": "04106",
    "img": "b125",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 19 let · Nervenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1874,
    "date": "12. 9. 1874",
    "book": "04106",
    "img": "b126",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 73 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1874,
    "date": "16. 8. 1874",
    "book": "04106",
    "img": "b125",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Maria Klobučar",
    "detail": "ž · 2 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1874,
    "date": "16. 9. 1874",
    "book": "04106",
    "img": "b126",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 1 let · Ruhr",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1874,
    "date": "21. 2. 1874",
    "book": "04106",
    "img": "b120",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Maria Brine",
    "detail": "ž · 4 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1874,
    "date": "24. 11. 1874",
    "book": "04106",
    "img": "b127",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Catharina [priimek ~]",
    "detail": "ž · 46 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1874,
    "date": "24. 8. 1874",
    "book": "04106",
    "img": "b125",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 25 let · Typhus",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1874,
    "date": "25. 5. 1874",
    "book": "04106",
    "img": "b122",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Mitto [priimek ~]",
    "detail": "m · 8½ let · Fieber",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1874,
    "date": "25. 6. 1874",
    "book": "04106",
    "img": "b123",
    "house": "69",
    "hs": [
      "69"
    ],
    "title": "Joannes Brine",
    "detail": "m · 56 let · Lungenentzündung",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1874,
    "date": "25. 8. 1874",
    "book": "04106",
    "img": "b125",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Katharina Križan",
    "detail": "ž · 60 let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1874,
    "date": "26. 5. 1874",
    "book": "04106",
    "img": "b122",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "N. [priimek ~] (mrtvorojeni otrok)",
    "detail": "m · — let · v viru »todtgeborenes Kind«",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1874,
    "date": "27. 5. 1874",
    "book": "04106",
    "img": "b122",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Johann Pezdirc",
    "detail": "m · 17 let · Blattern; priimek iz očetovega imena v viru (Marcus Pezdirc) — dobesedno, brez sklepa",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1874,
    "date": "28. 11. 1874",
    "book": "04106",
    "img": "b127",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Mathias Millek",
    "detail": "m · 71 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1874,
    "date": "28. 3. 1874",
    "book": "04106",
    "img": "b120",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Maria Brine",
    "detail": "ž · 62 let · Lungenentzündung",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1874,
    "date": "28. 8. 1874",
    "book": "04106",
    "img": "b125",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 82 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1874,
    "date": "3. 6. 1874",
    "book": "04106",
    "img": "b123",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 1 let · Blattern",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1874,
    "date": "30. 4. 1874",
    "book": "04106",
    "img": "b121",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Michael [priimek ~]",
    "detail": "m · 62 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1874,
    "date": "9. 1. 1874",
    "book": "04106",
    "img": "b119",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Katharina Zunic",
    "detail": "ž · 16 dni let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1874,
    "date": "9. 4. 1874",
    "book": "04106",
    "img": "b121",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Mathias Brine",
    "detail": "m · 7 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1875,
    "date": "11./12. 2. 1875",
    "book": "04104",
    "img": "b049",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Michael",
    "detail": "oče: Michael Husič · mati: Katharina Kambič · botri: Mathias Urh, Anna Pezdirec",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1875,
    "date": "12. 2. 1875",
    "book": "04104",
    "img": "b049",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Kambič · mati: Katharina Brinc · botri: Johann Milek, Barbara Popovac",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1875,
    "date": "13. 1. 1875",
    "book": "04104",
    "img": "b048",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Mathias",
    "detail": "oče: — (oče ni vpisan) · mati: Anna Štraus · botri: Mathias Ulrih, Agnes Štrucelj",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1875,
    "date": "14./15. 6. 1875",
    "book": "04104",
    "img": "b053",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Johann",
    "detail": "oče: Marcus Strand · mati: Katharina Dragoš · botri: Georg Straus, Agnes Strucelj",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1875,
    "date": "18. 10. 1875",
    "book": "04104",
    "img": "b059",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Katarina",
    "detail": "oče: Joannes Klobučar · mati: Barbara Pezdirec · botri: Anton Brodarič, Agnes Strucelj",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1875,
    "date": "22./23. 5. 1875",
    "book": "04104",
    "img": "b052",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Catharina",
    "detail": "oče: Mathias Verbičar · mati: Anna Pezdirec · botri: Markus Požek, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1875,
    "date": "22./23. 7. 1875",
    "book": "04104",
    "img": "b054",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Margaretha",
    "detail": "oče: Georg Šimec · mati: Anna Križan · botri: Jakob Totter, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1875,
    "date": "24. 3. 1875",
    "book": "04104",
    "img": "b050",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Johann",
    "detail": "oče: Mathias Dehlič · mati: Maria Husič · botri: Johann Pezdirec, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1875,
    "date": "24./25. 1. 1875",
    "book": "04104",
    "img": "b048",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Anna",
    "detail": "oče: Johann Štrucelj · mati: Maria Starašinič · botri: Andrej Totter, Neža Štrucelj",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1875,
    "date": "26. 1. 1875",
    "book": "04104",
    "img": "b048",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Maria",
    "detail": "oče: Georg Požek · mati: Margaretha Kukar · botri: Mathias Milek, Anna Požek",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1875,
    "date": "26. 11. 1875",
    "book": "04104",
    "img": "b063",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Josef",
    "detail": "oče: Nicolaus Željko · mati: Anna Jakoščič · botri: Johann Jakoščič, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1875,
    "date": "26. 12. 1875",
    "book": "04104",
    "img": "b064",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Žunić · mati: Katarina Dragoš · botri: Jure Šimec, Anna Jakoščič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1875,
    "date": "28. 10. 1875",
    "book": "04104",
    "img": "b059",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Nicolaus",
    "detail": "oče: Johann Urh · mati: Maria Požek · botri: Michael Lozar, Anna Požek",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1875,
    "date": "28. 4. 1875",
    "book": "04104",
    "img": "b051",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Anna",
    "detail": "oče: Peter Milek · mati: Anna Križan · botri: Johann Adlešič, Anna Požek",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1875,
    "date": "28. 7. 1875",
    "book": "04104",
    "img": "b054",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Johann",
    "detail": "oče: Michael Lozar · mati: Barbara Starašinič · botri: Johann Klobučar, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1875,
    "date": "7./8. 2. 1875",
    "book": "04104",
    "img": "b049",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Catharina",
    "detail": "oče: Johann Filak · mati: Anna Dehlič · botri: Georg Željko, Maria Straus",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1875,
    "date": "7./9. 1. 1875",
    "book": "04104",
    "img": "b047",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Nicolaus (Mirko)",
    "detail": "oče: — (oče ni vpisan) · mati: Theresia Perkovac · botri: Nicolaus Križan, Rosa Križan",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1875,
    "date": "13. 5. 1875",
    "book": "04106",
    "img": "b130",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Maria Milek",
    "detail": "ž · 4½ let · [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1875,
    "date": "19. 6. 1875",
    "book": "04106",
    "img": "b131",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Joanes [priimek ~]",
    "detail": "m · 5 dni let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1875,
    "date": "2. 10. 1875",
    "book": "04106",
    "img": "b132",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Joanes [priimek ~]",
    "detail": "m · 34 let · [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1875,
    "date": "21. 3. 1875",
    "book": "04106",
    "img": "b129",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Anna Kralj",
    "detail": "ž · 24 let · Blattern",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1875,
    "date": "21. 3. 1875",
    "book": "04106",
    "img": "b129",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 24½ let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1875,
    "date": "24. 12. 1875",
    "book": "04106",
    "img": "b134",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Catharina Zunic (geb. Pezdirc)",
    "detail": "ž · 65 let · Asthma; oblika »Pezdirc« kot dekliški priimek v viru",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1875,
    "date": "26. 10. 1875",
    "book": "04106",
    "img": "b133",
    "house": "69",
    "hs": [
      "69"
    ],
    "title": "Georg [priimek ~]",
    "detail": "m · 27 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1875,
    "date": "6. 3. 1875",
    "book": "04106",
    "img": "b128",
    "house": "59",
    "hs": [
      "59"
    ],
    "title": "Georg Pezdirc",
    "detail": "m · 40 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1875,
    "date": "8. 3. 1875",
    "book": "04106",
    "img": "b128",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 2 mes. let · [~]",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1875,
    "date": "9. 3. 1875",
    "book": "04106",
    "img": "b128",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Catharina Kambič",
    "detail": "ž · 68 let · Schlagfluss",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1876,
    "date": "1. 12. 1876",
    "book": "04104",
    "img": "b077",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Nikolaus",
    "detail": "oče: Nikolaus Županić · mati: Katharina, roj. Pezdirec · botri: Johann Županič, Maria Starašinić",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1876,
    "date": "1. 8. 1876",
    "book": "04104",
    "img": "b071",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Katharina",
    "detail": "oče: Johann Milek · mati: Maria Pezdirec · botri: Anton Brodarič, Maria Milek",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1876,
    "date": "1./2. 5. 1876",
    "book": "04104",
    "img": "b068",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Mathias",
    "detail": "oče: Peter Perdirec · mati: Katarina Dehlič · botri: Mathias Milek, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1876,
    "date": "12./13. 4. 1876",
    "book": "04104",
    "img": "b068",
    "house": "39",
    "hs": [
      "39"
    ],
    "title": "Georg",
    "detail": "oče: Nicolaus Šimic · mati: Katarina Jakoščič · botri: Anton Brodarič, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1876,
    "date": "15. 9. 1876",
    "book": "04104",
    "img": "b073",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Maria",
    "detail": "oče: Joannes Pezdirec · mati: Anna Terdič · botri: Georg Pezdirec, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1876,
    "date": "16. 9. 1876",
    "book": "04104",
    "img": "b073",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Nicolaus",
    "detail": "oče: Anton Kure · mati: Barbara Križan · botri: Mathias Milek, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1876,
    "date": "18./19. 9. 1876",
    "book": "04104",
    "img": "b074",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Brinc · mati: Maria Mavrin · botri: Johann Požek, Anna Hustar",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1876,
    "date": "19. 10. 1876",
    "book": "04104",
    "img": "b075",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Catharina",
    "detail": "oče: Joannes Jakoščič · mati: Anna Brodarič · botri: Marcus Klobučar, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1876,
    "date": "19./20. 5. 1876",
    "book": "04104",
    "img": "b069",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Joannes",
    "detail": "oče: Mathias Filak · mati: Anna Nemanić · botri: Georg Željko, Dorothea Križan",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1876,
    "date": "21. 11. 1876",
    "book": "04104",
    "img": "b076",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Maria",
    "detail": "oče: Nikolaus Šimec · mati: Maria, roj. Pezdirec · botri: Markus Straus, Anna Pezdirec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1876,
    "date": "23. 11. 1876",
    "book": "04104",
    "img": "b076",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Barbara",
    "detail": "oče: Mathias Strucelj · mati: Agnes Klobučar · botri: Marcus Straus, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1876,
    "date": "25. 3. 1876",
    "book": "04104",
    "img": "b068",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Maria",
    "detail": "oče: Joannes Padirec · mati: Anna Jakoščič · botri: Mathias Dehlič, Barbara Klobučar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1876,
    "date": "25. 8. 1876",
    "book": "04104",
    "img": "b072",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "(brez imena, »Nothgetauft« ni vpisan — vpis brez krsta)",
    "detail": "oče: — (oče ni vpisan) · mati: Agnes Marin · botri: —",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1876,
    "date": "27./28. 1. 1876",
    "book": "04104",
    "img": "b066",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Michael",
    "detail": "oče: Mathias Jakoščič · mati: Maria Pezdirec · botri: Georg Perdirec, Catharina Novak",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1876,
    "date": "3. 7. 1876",
    "book": "04104",
    "img": "b070",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Anna",
    "detail": "oče: Joannes Totter · mati: Catharina Križan · botri: Anton Kure, Maria Totter",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1876,
    "date": "8. 7. 1876",
    "book": "04104",
    "img": "b070",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Nicolaus",
    "detail": "oče: Nicolaus Muc · mati: Margaretha Jaklič · botri: Johann Kralj, Maria Skrije",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1876,
    "date": "12. 4. 1876",
    "book": "04106",
    "img": "b136",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Anna Klobučar",
    "detail": "ž · 2 let · Masern",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1876,
    "date": "14. 12. 1876",
    "book": "04106",
    "img": "b142",
    "house": "75",
    "hs": [
      "75"
    ],
    "title": "Joannes [priimek ~]",
    "detail": "m · 50 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1876,
    "date": "14. 4. 1876",
    "book": "04106",
    "img": "b136",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Johann Brine",
    "detail": "m · 5 let · [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1876,
    "date": "14. 5. 1876",
    "book": "04106",
    "img": "b136",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Margaretha Filak",
    "detail": "ž · 9 let · Durchfall",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1876,
    "date": "15. 2. 1876",
    "book": "04106",
    "img": "b135",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Michael Lukanič",
    "detail": "m · 65 let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1876,
    "date": "17. 12. 1876",
    "book": "04106",
    "img": "b142",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 3 let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1876,
    "date": "17. 5. 1876",
    "book": "04106",
    "img": "b137",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Katarina Pezdirc",
    "detail": "ž · 6½ let · Wassersucht; priimek iz očetovega imena v viru (Mathias Pezdirc) — dobesedno, brez sklepa",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1876,
    "date": "17. 5. 1876",
    "book": "04106",
    "img": "b137",
    "house": "26",
    "hs": [
      "26"
    ],
    "title": "Peter Brine",
    "detail": "m · 36 let · Lungenentzündung",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1876,
    "date": "17. 9. 1876",
    "book": "04106",
    "img": "b140",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Katharina Pezdirc",
    "detail": "ž · 2 let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1876,
    "date": "18. 2. 1876",
    "book": "04106",
    "img": "b135",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 56 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1876,
    "date": "18. 6. 1876",
    "book": "04106",
    "img": "b137",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Peter [priimek ~]",
    "detail": "m · 6 let · Keuchhusten [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1876,
    "date": "23. 6. 1876",
    "book": "04106",
    "img": "b138",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Mathias Pezdirc",
    "detail": "m · 2 mes. let · Fraisen; priimek iz očetovega imena v viru (Peter Pezdirc) — dobesedno, brez sklepa",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1876,
    "date": "24. 11. 1876",
    "book": "04106",
    "img": "b142",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Barbara Strucelj",
    "detail": "ž · 2½ mes. let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1876,
    "date": "25. 10. 1876",
    "book": "04106",
    "img": "b141",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 72 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1876,
    "date": "25. 8. 1876",
    "book": "04106",
    "img": "b139",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "N. [priimek ~] (v sili krščen otrok)",
    "detail": "m · — let · in Folge schwerer Geburt",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1876,
    "date": "26. 10. 1876",
    "book": "04106",
    "img": "b141",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 27 let · Kindbettfieber [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1876,
    "date": "27. 5. 1876",
    "book": "04106",
    "img": "b137",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Mathias Klobučar",
    "detail": "m · 72 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1876,
    "date": "28. 5. 1876",
    "book": "04106",
    "img": "b137",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Anton [priimek ~]",
    "detail": "m · 2½ let · Keuchhusten [~]",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1876,
    "date": "28. 6. 1876",
    "book": "04106",
    "img": "b138",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Catharina [priimek ~]",
    "detail": "ž · 1 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1876,
    "date": "29. 3. 1876",
    "book": "04106",
    "img": "b136",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Maria Pezdirc",
    "detail": "ž · 62 let · Lungenlähmung",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1877,
    "date": "11. 10. 1877",
    "book": "04104",
    "img": "b088",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Križan · mati: Anna Požek · botri: Mathias Urh, Maria Željko",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1877,
    "date": "15. 8. 1877",
    "book": "04104",
    "img": "b086",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Johann",
    "detail": "oče: Andreas Totter · mati: Margaretha Strucelj · botri: Georg Šimec, Maria Strucelj",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1877,
    "date": "18. 11. 1877",
    "book": "04104",
    "img": "b090",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Katharina",
    "detail": "oče: Anton Brodarič · mati: Barbara Pezdirec · botri: Peter Pezdirec, Anna Hušič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1877,
    "date": "18. 12. 1877",
    "book": "04104",
    "img": "b092",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Nicolaus",
    "detail": "oče: Mathias Dehlič · mati: Maria Husič · botri: Anton Brodarič, Anna Pezdirec",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1877,
    "date": "22./23. 10. 1877",
    "book": "04104",
    "img": "b089",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Catharina",
    "detail": "oče: Peter Pezdirec · mati: Catharina Dehlič · botri: Anton Brodarič, Catharina Milek",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1877,
    "date": "23. 3. 1877",
    "book": "04104",
    "img": "b081",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Maria",
    "detail": "oče: Daniel Stua (vpis očeta v viru prečrtan, otrok naknadno pozakonjen) · mati: Anna Tomec · botri: Mathias Urh, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1877,
    "date": "23./24. 10. 1877",
    "book": "04104",
    "img": "b089",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Nicolaus",
    "detail": "oče: Johann Jakoščič · mati: Maria, roj. Jakoščič · botri: Nicolaus Željko, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1877,
    "date": "23./24. 7. 1877",
    "book": "04104",
    "img": "b085",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Katharina",
    "detail": "oče: Markus Klobučar · mati: Katharina, roj. Milek · botri: Johann Jakoščič, Agnes Strucelj",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1877,
    "date": "24. 2. 1877",
    "book": "04104",
    "img": "b080",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Jakoščič · mati: Anna, roj. Željko · botri: Georg Željko, Katharina Žunič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1877,
    "date": "27. 11. 1877",
    "book": "04104",
    "img": "b090",
    "house": "75",
    "hs": [
      "75"
    ],
    "title": "Maria",
    "detail": "oče: Michael Lozar · mati: Barbara Starašinič · botri: Anton Brodarič, Barbara Klobučar",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1877,
    "date": "28. 2./1. 3. 1877",
    "book": "04104",
    "img": "b080",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Josef",
    "detail": "oče: Mathias Jakoščič · mati: Maria, roj. Križan · botri: Mathias Kambič, Anna Pezdirec",
    "u": false,
    "tw": false,
    "mo": null
  },
  {
    "s": "b",
    "y": 1877,
    "date": "29./30. 3. 1877",
    "book": "04104",
    "img": "b081",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Milek · mati: Katharina, roj. Starašinić · botri: Peter Pezdirec, Anna Hustar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1877,
    "date": "3. 12. 1877",
    "book": "04104",
    "img": "b091",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Johann",
    "detail": "oče: Peter Križan · mati: Dorothea, roj. Križan · botri: Georg Šimec, Maria Strucelj",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1877,
    "date": "30. 4. 1877",
    "book": "04104",
    "img": "b082",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "Johann",
    "detail": "oče: Mathias Kambič · mati: Catharina Brinc · botri: Anton Brodarič, Maria Milek",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1877,
    "date": "30./31. 1. 1877",
    "book": "04104",
    "img": "b079",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Pezdirec · mati: Dorothea, roj. Jakoščič · botri: Johann Milek, Anna Pezdirec",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1877,
    "date": "31. 10./1. 11. 1877",
    "book": "04104",
    "img": "b089",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Johann",
    "detail": "oče: Johann Pezdirec · mati: Anna, roj. Jakoščič · botri: Mathias Dehlič, Barbara Klobučar",
    "u": false,
    "tw": false,
    "mo": null
  },
  {
    "s": "b",
    "y": 1877,
    "date": "31. 8./1. 9. 1877",
    "book": "04104",
    "img": "b086",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Barbara (dvojčica)",
    "detail": "oče: Michael Pezdirec · mati: Anna Brinc · botri: Mathias Jakoščič, Catharina Kambič",
    "u": false,
    "tw": true,
    "mo": null
  },
  {
    "s": "b",
    "y": 1877,
    "date": "31. 8./1. 9. 1877",
    "book": "04104",
    "img": "b086",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Margaretha (dvojčica)",
    "detail": "oče: Michael Pezdirec · mati: Anna Brinc · botri: Mathias Jakoščič, Catharina Kambič",
    "u": false,
    "tw": true,
    "mo": null
  },
  {
    "s": "b",
    "y": 1877,
    "date": "5./6. 10. 1877",
    "book": "04104",
    "img": "b088",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Johann",
    "detail": "oče: Peter Klebec · mati: Maria Jakoščič · botri: Mathias Žunič, Barbara Klobučar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1877,
    "date": "8. 12. 1877",
    "book": "04104",
    "img": "b091",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Nikolaus",
    "detail": "oče: Johann Filak · mati: Anna, roj. Dehlič · botri: Georg Željko, Maria Straus",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1877,
    "date": "8. 5. 1877",
    "book": "04104",
    "img": "b083",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Markus",
    "detail": "oče: Georg Požek · mati: Margaretha, roj. Kuhar · botri: Mathias Milek, Barbara Kure",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1877,
    "date": "1. 10. 1877",
    "book": "04106",
    "img": "b147",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Barbara [priimek ~]",
    "detail": "ž · 3 let · Keuchhusten [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1877,
    "date": "1. 11. 1877",
    "book": "04106",
    "img": "b148",
    "house": "12",
    "hs": [
      "12"
    ],
    "title": "Catharina Dragos",
    "detail": "ž · 71 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1877,
    "date": "15. 10. 1877",
    "book": "04106",
    "img": "b147",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Maria Pezdirc",
    "detail": "ž · 1 let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1877,
    "date": "17. 10. 1877",
    "book": "04106",
    "img": "b147",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 3 let · Keuchhusten [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1877,
    "date": "2. 8. 1877",
    "book": "04106",
    "img": "b146",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Catharina [priimek ~]",
    "detail": "ž · 9½ mes. let · Durchfall",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1877,
    "date": "22. 6. 1877",
    "book": "04106",
    "img": "b145",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 73 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1877,
    "date": "29. 4. 1877",
    "book": "04106",
    "img": "b145",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Catharina Pezdirc",
    "detail": "ž · 53 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1877,
    "date": "4. 10. 1877",
    "book": "04106",
    "img": "b147",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 2 let · Keuchhusten [~]",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1877,
    "date": "8. 5. 1877",
    "book": "04106",
    "img": "b145",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Barbara [priimek ~]",
    "detail": "ž · 85 let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1878,
    "date": "1. 5. 1878",
    "book": "04104",
    "img": "b097",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Maria",
    "detail": "oče: Johann Vlašič · mati: Maria, roj. Brula · botri: Marcus Straus, Catharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1878,
    "date": "11. 8. 1878",
    "book": "04104",
    "img": "b100",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Anna",
    "detail": "oče: Johann Klobučar · mati: Barbara, roj. Pezdirec · botri: Anton Brodarič, Agnes Strucelj",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1878,
    "date": "19./20. 8. 1878",
    "book": "04104",
    "img": "b100",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Petrus",
    "detail": "oče: Johann Pezdirec · mati: Anna, roj. Terdič · botri: Anton Brodarič, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1878,
    "date": "2. 12. 1878",
    "book": "04104",
    "img": "b104",
    "house": "67",
    "hs": [
      "67"
    ],
    "title": "Barbara",
    "detail": "oče: Mathias Jakoščič · mati: Maria Pezdirec · botri: Georg Pezdirec, Katharina Novak",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1878,
    "date": "2./3. 10. 1878",
    "book": "04104",
    "img": "b102",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Johann",
    "detail": "oče: — (oče ni vpisan) · mati: Maria Jakoščič · botri: Mathias Urh, Katharina Pezdirec",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1878,
    "date": "23. 10. 1878",
    "book": "04104",
    "img": "b102",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Johann",
    "detail": "oče: Georg Šimec · mati: Anna, roj. Križan · botri: Jakob Totar, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1878,
    "date": "25. 4. 1878",
    "book": "04104",
    "img": "b097",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "(brez imena, vpis brez botrov)",
    "detail": "oče: Mathias Strucelj · mati: Agnes, roj. Klobučar · botri: —",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1878,
    "date": "25. 4. 1878",
    "book": "04104",
    "img": "b096",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Johann",
    "detail": "oče: Peter Milek · mati: Anna Križan · botri: Johann Požek, Barbara Adlešič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1878,
    "date": "26. 4. 1878",
    "book": "04104",
    "img": "b097",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Joannes",
    "detail": "oče: Mathias Žunič · mati: Katharina, roj. Jakoščič · botri: Mathias Jakoščič, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1878,
    "date": "28./29. 4. 1878",
    "book": "04104",
    "img": "b097",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Anna",
    "detail": "oče: Nicolaus Željko · mati: Anna, roj. Jakoščič · botri: Johann Jakoščič, Agnes Jakoščič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1878,
    "date": "28./29. 9. 1878",
    "book": "04104",
    "img": "b101",
    "house": "77",
    "hs": [
      "77"
    ],
    "title": "Michael",
    "detail": "oče: Johann Duttar · mati: Katharina, roj. Križan · botri: Anton Kure, Margaretha Duttar",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1878,
    "date": "30. 6./1. 7. 1878",
    "book": "04104",
    "img": "b099",
    "house": "69",
    "hs": [
      "69"
    ],
    "title": "Margaretha",
    "detail": "oče: Nicolaus Perdič · mati: Katharina, roj. Adlešič · botri: Johann Pezdirec, Katharina Kambič",
    "u": false,
    "tw": false,
    "mo": null
  },
  {
    "s": "b",
    "y": 1878,
    "date": "4. 4. 1878",
    "book": "04104",
    "img": "b096",
    "house": "73",
    "hs": [
      "73"
    ],
    "title": "Georg",
    "detail": "oče: Nicolaus Županić · mati: Catharina, roj. Pezdirec · botri: Nicolaus Starašinić, Margaretha Županić",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1878,
    "date": "4./5. 4. 1878",
    "book": "04104",
    "img": "b096",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Anton",
    "detail": "oče: Johann Križ · mati: Maria Sodec · botri: Peter Klebec, Catharina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1878,
    "date": "7. 8. 1878",
    "book": "04104",
    "img": "b100",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Catharina",
    "detail": "oče: Johann Jakoščič · mati: Maria Urh · botri: Ive Dragoš, Catharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1878,
    "date": "9. 7. 1878",
    "book": "04104",
    "img": "b099",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Nicolaus",
    "detail": "oče: Nicolaus Šimec · mati: Maria Pezdirec · botri: Marko Straus, Ana Kukar",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1878,
    "date": "1. 11. 1878",
    "book": "04106",
    "img": "b157",
    "house": "77",
    "hs": [
      "77"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 41 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1878,
    "date": "1. 5. 1878",
    "book": "04106",
    "img": "b153",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Johann Filak",
    "detail": "m · 2 let · Masern",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1878,
    "date": "11. 3. 1878",
    "book": "04106",
    "img": "b150",
    "house": "48",
    "hs": [
      "48"
    ],
    "title": "Johann Klobučar",
    "detail": "m · 35 let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1878,
    "date": "12. 8. 1878",
    "book": "04106",
    "img": "b155",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Katharina Pezdirc",
    "detail": "ž · 10 mes. let · Masern",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1878,
    "date": "15. 11. 1878",
    "book": "04106",
    "img": "b157",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Maria Lozar [~]",
    "detail": "ž · 17 [~] let · Gehirnentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1878,
    "date": "16. 8. 1878",
    "book": "04106",
    "img": "b155",
    "house": "30",
    "hs": [
      "30"
    ],
    "title": "Marcus Pezdirc",
    "detail": "m · 55 let · Cholitis [~]; vpis v viru prečrtan",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1878,
    "date": "18. 4. 1878",
    "book": "04106",
    "img": "b153",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 2 [~] let · Schwäche [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1878,
    "date": "19. 1. 1878",
    "book": "04106",
    "img": "b149",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Mathias Pezdirc",
    "detail": "m · 6 let · Keuchhusten [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1878,
    "date": "2. 5. 1878",
    "book": "04106",
    "img": "b153",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Johann Pezdirc",
    "detail": "m · 9 [~] let · Auszehrung",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1878,
    "date": "20. 10. 1878",
    "book": "04106",
    "img": "b156",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Anna Muc [~]",
    "detail": "ž · 5 let · Fraisen",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1878,
    "date": "21. 2. 1878",
    "book": "04106",
    "img": "b149",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Marcus [priimek ~]",
    "detail": "m · 47 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1878,
    "date": "21. 4. 1878",
    "book": "04106",
    "img": "b153",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Anna Krizan [~]",
    "detail": "ž · 57 let · Asthma",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1878,
    "date": "23. 11. 1878",
    "book": "04106",
    "img": "b158",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Markus Pezdirc",
    "detail": "m · 41 let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1878,
    "date": "25. 4. 1878",
    "book": "04106",
    "img": "b153",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "[brez imena; v sili krščen otrok]",
    "detail": "[~] · — let · Schwäche; oče Mathias [priimek ~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1878,
    "date": "26. 6. 1878",
    "book": "04106",
    "img": "b155",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Barbara Pezdirc",
    "detail": "ž · 10 mes. let · Ruhr [~]",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1878,
    "date": "29. 6. 1878",
    "book": "04106",
    "img": "b155",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 3 let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1878,
    "date": "3. 5. 1878",
    "book": "04106",
    "img": "b153",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Johann Kralj [~]",
    "detail": "m · 36 let · Lungenentzündung",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1878,
    "date": "5. 1. 1878",
    "book": "04106",
    "img": "b149",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Theresia Simic",
    "detail": "ž · 41 let · Schlagfluss",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1878,
    "date": "5. 5. 1878",
    "book": "04106",
    "img": "b154",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Maria Simec",
    "detail": "ž · 37 let · Lungenentzündung",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1878,
    "date": "6. 5. 1878",
    "book": "04106",
    "img": "b154",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Anna Zeljko [~]",
    "detail": "ž · 37 let · In Folge der Entbindung",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1878,
    "date": "7. 4. 1878",
    "book": "04106",
    "img": "b152",
    "house": "66",
    "hs": [
      "66"
    ],
    "title": "Maria Krizan [~]",
    "detail": "ž · 39 [~] let · [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1878,
    "date": "8. 11. 1878",
    "book": "04106",
    "img": "b157",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Mathias Pezdirc",
    "detail": "m · 44 let · Typhus",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1878,
    "date": "9. 4. 1878",
    "book": "04106",
    "img": "b152",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Maria Simec [~]",
    "detail": "ž · 1½ let · Auszehrung",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1879,
    "date": "1. 6. 1879",
    "book": "04104",
    "img": "b110",
    "house": "25",
    "hs": [
      "25"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Brinc · mati: Maria, roj. Mavrin · botri: Johann Milek, Maria Požek",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1879,
    "date": "1. 9. 1879",
    "book": "04104",
    "img": "b115",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Catharina",
    "detail": "oče: Anton Kure · mati: Barbara, roj. Križan · botri: Mathias Milek, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1879,
    "date": "12./13. 5. 1879",
    "book": "04104",
    "img": "b110",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Johann",
    "detail": "oče: Johann Kralj · mati: Anna Jakoščič · botri: Georg Starašinić, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1879,
    "date": "13./14. 4. 1879",
    "book": "04104",
    "img": "b109",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Georg",
    "detail": "oče: Mathias Jakoščič · mati: Anna, roj. Željko · botri: Mathias Žunič, Katharina Željko",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1879,
    "date": "15. 4. 1879",
    "book": "04104",
    "img": "b109",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Georg",
    "detail": "oče: Johann Milek · mati: Maria Pezdirec · botri: Johann Milek, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1879,
    "date": "16. 6. 1879",
    "book": "04104",
    "img": "b111",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Nikolaus",
    "detail": "oče: Johann Husič · mati: Barbara Prijanović · botri: Miko Šimec, Anna Husič",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1879,
    "date": "17. 12. 1879",
    "book": "04104",
    "img": "b119",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Anna",
    "detail": "oče: Georg Pijek · mati: Margaretha Kuhar · botri: Mathias Milek, Barbara Kure",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1879,
    "date": "17. 7. 1879",
    "book": "04104",
    "img": "b113",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria",
    "detail": "oče: Nikolaus Željko · mati: Maria, roj. Križan · botri: Johann Jakoščič, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1879,
    "date": "19. 10. 1879",
    "book": "04104",
    "img": "b117",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias Milek · mati: Katharina, roj. Starašinič · botri: Peter Pezdirec, Anna Kuhar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1879,
    "date": "19./20. 4. 1879",
    "book": "04104",
    "img": "b109",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Georg",
    "detail": "oče: — (oče ni vpisan) · mati: Anna Filak · botri: Mathias Urh, Maria Pezdirec",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1879,
    "date": "22. 2. 1879",
    "book": "04104",
    "img": "b108",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Anna",
    "detail": "oče: Johann Urh · mati: Maria Požek · botri: Michael Lozar, Katharina Leitković",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1879,
    "date": "23. 11. 1879",
    "book": "04104",
    "img": "b118",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Johann",
    "detail": "oče: Miko Županič · mati: Katharina Perdirec · botri: Johann Županič, Maria Starašinič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1879,
    "date": "26. 9. 1879",
    "book": "04104",
    "img": "b116",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Johann",
    "detail": "oče: Peter Klobučar · mati: Katharina, roj. Brula · botri: Markus Straus, Maria Lasič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1879,
    "date": "27. 2. 1879",
    "book": "04104",
    "img": "b108",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Filak · mati: Anna Nemanić · botri: Mathias Križan, Dorothea Križan",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1879,
    "date": "28. 12. 1879",
    "book": "04104",
    "img": "b119",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Josef",
    "detail": "oče: Johann Pezdirec · mati: Anna, roj. Jakoščič · botri: Mathias Dehlič, Barbara Klobučar",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1879,
    "date": "29. 8. 1879",
    "book": "04104",
    "img": "b115",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Maria",
    "detail": "oče: Marco Straus · mati: Katharina Dragoš · botri: Jure Dragoš, Agnes Strucelj",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1879,
    "date": "3. 11. 1879",
    "book": "04104",
    "img": "b118",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Margaretha",
    "detail": "oče: Mathias Žunič · mati: Katharina Dragoš · botri: Mathias Jakoščič, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1879,
    "date": "3. 4. 1879",
    "book": "04104",
    "img": "b109",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Anna",
    "detail": "oče: Georg Šimec · mati: Anna Milek · botri: Mathias Žunič, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1879,
    "date": "4. 7. 1879",
    "book": "04104",
    "img": "b112",
    "house": "44",
    "hs": [
      "44"
    ],
    "title": "Dorothea",
    "detail": "oče: Mathias Strucelj · mati: Agnes, roj. Klobučar · botri: Markus Straus, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1879,
    "date": "4. 8. 1879",
    "book": "04104",
    "img": "b113",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Margaretha",
    "detail": "oče: Markus Klobučar · mati: Katharina, roj. Strucelj · botri: Mathias Strucelj, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1879,
    "date": "8./9. 1. 1879",
    "book": "04104",
    "img": "b106",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Urh · mati: Maria Brodarič · botri: Georg Pezdirec, Ana Filak",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1879,
    "date": "9. 10. 1879",
    "book": "04104",
    "img": "b116",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Anna",
    "detail": "oče: Mihael Lozar · mati: Barbara Starašinič · botri: Anton Brodarič, Barbara Klobučar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1879,
    "date": "10. 3. 1879",
    "book": "04106",
    "img": "b159",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Anna Kambič [~]",
    "detail": "ž · 33 let · In Folge der Entbindung",
    "u": true,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1879,
    "date": "12. 12. 1879",
    "book": "04106",
    "img": "b163",
    "house": "72",
    "hs": [
      "72"
    ],
    "title": "Maria Straus [~]",
    "detail": "ž · ½ let · Fraisen",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1879,
    "date": "13. 12. 1879",
    "book": "04106",
    "img": "b163",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Marko Krizan",
    "detail": "m · 60 let · Gelbsucht",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1879,
    "date": "22. 1. 1879",
    "book": "04106",
    "img": "b158",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Peter Simec",
    "detail": "m · 82 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1879,
    "date": "26. 1. 1879",
    "book": "04106",
    "img": "b158",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Anna Zeljko [~]",
    "detail": "ž · 2½ let · Fraisen",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1879,
    "date": "26. 5. 1879",
    "book": "04106",
    "img": "b160",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Maria Pezdirc",
    "detail": "ž · 37 let · Halsentzündung",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1879,
    "date": "26. 5. 1879",
    "book": "04106",
    "img": "b160",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Mathias Pezdirc",
    "detail": "m · 9 [~] let · Halsentzündung",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1879,
    "date": "29. 6. 1879",
    "book": "04106",
    "img": "b161",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Markus Pezdirc",
    "detail": "m · 74 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1879,
    "date": "6. 10. 1879",
    "book": "04106",
    "img": "b162",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "[brez imena; v sili krščen otrok]",
    "detail": "[~] · — let · brez vpisanega vzroka",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1879,
    "date": "6. 3. 1879",
    "book": "04106",
    "img": "b159",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Peter Pezdirc",
    "detail": "m · ½ let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1880,
    "date": "1./2. 12. 1880",
    "book": "04104",
    "img": "b134",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Barbara",
    "detail": "oče: — (oče ni vpisan) · mati: Maria Strucelj · botri: Jakob Totter, Dorothea Križan",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1880,
    "date": "10. 3. 1880",
    "book": "04104",
    "img": "b122",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Jakoščič · mati: Maria, roj. Križan · botri: Mathias Kambič, Anna Pezdirec",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1880,
    "date": "11. 6. 1880",
    "book": "04104",
    "img": "b127",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Joannes",
    "detail": "oče: Johann Požek · mati: Maria, roj. Brinc · botri: Johann Kuhar, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1880,
    "date": "12./13. 9. 1880",
    "book": "04104",
    "img": "b131",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Nicolaus",
    "detail": "oče: Nicolaus Kure · mati: Catharina Hušič · botri: Markus Škala, Margaretha Kralj",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1880,
    "date": "13. 5. 1880",
    "book": "04104",
    "img": "b126",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Anna",
    "detail": "oče: Johann Križe · mati: Maria Sodec · botri: Georg Šimec, Katharina Milek",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1880,
    "date": "15./16. 10. 1880",
    "book": "04104",
    "img": "b132",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Johann",
    "detail": "oče: Georg Šimec · mati: Anna Milek · botri: Mathias Žunič, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1880,
    "date": "19. 3. 1880",
    "book": "04104",
    "img": "b123",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Barbara",
    "detail": "oče: Georg Željko · mati: Katharina Križan · botri: Mathias Križan, Maria Željko",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1880,
    "date": "2. 5. 1880",
    "book": "04104",
    "img": "b125",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Kambič · mati: Katharina, roj. Brinc · botri: Joannes Milek, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1880,
    "date": "20. 7. 1880",
    "book": "04104",
    "img": "b129",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Anna",
    "detail": "oče: Jakob Kuhar · mati: Anna, roj. Križan · botri: Johann Požek, Katharina Milek",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1880,
    "date": "22. 5. 1880",
    "book": "04104",
    "img": "b126",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Maria",
    "detail": "oče: Michael Husič · mati: Katharina, roj. Kambič · botri: Mathias Urh, Katharina Jakoščič",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1880,
    "date": "22. 6. 1880",
    "book": "04104",
    "img": "b128",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Joannes",
    "detail": "oče: Mathias Porin · mati: Barbara, roj. Jakoščič · botri: Georg Kralj, Maria Stubler",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1880,
    "date": "23. 2. 1880",
    "book": "04104",
    "img": "b121",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Maria",
    "detail": "oče: Miko Šimec · mati: Katharina Jakoščič · botri: Anton Brodarič, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1880,
    "date": "23./24. 10. 1880",
    "book": "04104",
    "img": "b132",
    "house": "33",
    "hs": [
      "33"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias Dehlič · mati: Maria, roj. Husič · botri: Johann Pezdirec, Barbara Pezdirec",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1880,
    "date": "24. 9. 1880",
    "book": "04104",
    "img": "b131",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Anna",
    "detail": "oče: Johann Lasič · mati: Maria, roj. Brula · botri: Markus Straus, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1880,
    "date": "29. 10. 1880",
    "book": "04104",
    "img": "b132",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Katharina",
    "detail": "oče: Peter Milek · mati: Anna Križan · botri: Ivan Adlešič, Barbara Požek",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1880,
    "date": "29. 3. 1880",
    "book": "04104",
    "img": "b124",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Georg",
    "detail": "oče: Joannes Pezdirec · mati: Anna, roj. Terdič · botri: Anton Brodarič, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1880,
    "date": "29. 3. 1880",
    "book": "04104",
    "img": "b123",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Katharina",
    "detail": "oče: Johann Adlešič · mati: Barbara, roj. Milek · botri: Mathias Milek, Katharina Klobučar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1880,
    "date": "29./30. 5. 1880",
    "book": "04104",
    "img": "b127",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Peter",
    "detail": "oče: Andreas Totter · mati: Margaretha, roj. Strucelj · botri: Georg Šimec, Maria Strucelj",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1880,
    "date": "31. 3. 1880",
    "book": "04104",
    "img": "b124",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Križan · mati: Anna, roj. Požek · botri: Georg Željko, Maria Urh",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1880,
    "date": "4./5. 11. 1880",
    "book": "04104",
    "img": "b133",
    "house": "77",
    "hs": [
      "77"
    ],
    "title": "Maria",
    "detail": "oče: Georg Požek · mati: Katharina, roj. Križan · botri: Anton Kure, Maria Tutar",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1880,
    "date": "6./7. 2. 1880",
    "book": "04104",
    "img": "b121",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Anna",
    "detail": "oče: Peter Hlebec · mati: Maria Jakoščič · botri: Georg Klobučar, Katharina Žunič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1880,
    "date": "9. 2. 1880",
    "book": "04104",
    "img": "b121",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Maria",
    "detail": "oče: Johann Jakoščič · mati: Maria, roj. Jakoščič · botri: Jure Dragoš, Maria Željko",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1880,
    "date": "9. 7. 1880",
    "book": "04104",
    "img": "b128",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Anna",
    "detail": "oče: Georg Pezdirec · mati: Dorothea Križan · botri: Miko Križan, Maria Pezdirec",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1880,
    "date": "10. 1. 1880",
    "book": "04106",
    "img": "b164",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Mathias Novak",
    "detail": "m · 72 let · Gehirnschlag [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1880,
    "date": "15. 9. 1880",
    "book": "04106",
    "img": "b169",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Ana Pezdirc",
    "detail": "ž · 2 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1880,
    "date": "15. 9. 1880",
    "book": "04106",
    "img": "b169",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Nicolaus Kure",
    "detail": "m · 3 dni let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1880,
    "date": "16. 2. 1880",
    "book": "04106",
    "img": "b165",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Katharina Strucelj [~]",
    "detail": "ž · 70 let · [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1880,
    "date": "20. 10. 1880",
    "book": "04106",
    "img": "b170",
    "house": "18",
    "hs": [
      "18"
    ],
    "title": "Ana Simec",
    "detail": "ž · 1½ let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1880,
    "date": "25. 8. 1880",
    "book": "04106",
    "img": "b168",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Johann Klobučar",
    "detail": "m · 11 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1880,
    "date": "26. 3. 1880",
    "book": "04106",
    "img": "b166",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Anna Simec",
    "detail": "ž · 63 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1880,
    "date": "29. 8. 1880",
    "book": "04106",
    "img": "b169",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Georg Milek [~]",
    "detail": "m · 1 let · Fraisen",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1880,
    "date": "3. 1. 1880",
    "book": "04106",
    "img": "b164",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Anna Kure [~]",
    "detail": "ž · 50 let · Asthma",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1880,
    "date": "3. 4. 1880",
    "book": "04106",
    "img": "b166",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Jakob Gabrijan [~]",
    "detail": "m · 2½ let · Fraisen",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1880,
    "date": "3. 9. 1880",
    "book": "04106",
    "img": "b169",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Ana Klebec [~]",
    "detail": "ž · 7 mes. let · Fraisen",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1880,
    "date": "6. 1. 1880",
    "book": "04106",
    "img": "b164",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Johann Krizan",
    "detail": "m · 2 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1880,
    "date": "9. 10. 1880",
    "book": "04106",
    "img": "b170",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Jakob Kukar",
    "detail": "m · 70 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1881,
    "date": "1. 1. 1881",
    "book": "04104",
    "img": "b136",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Agnes",
    "detail": "oče: Nikolaus Šimec · mati: Maria, roj. Pezdirec · botri: Markus Straus, Anna Kuhar",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1881,
    "date": "1. 10. 1881",
    "book": "04104",
    "img": "b143",
    "house": "14",
    "hs": [
      "14"
    ],
    "title": "Dorothea",
    "detail": "oče: Michael Pezdirec · mati: Anna Brinc · botri: Mathias Jakoščič, Anna Kambič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1881,
    "date": "1. 8. 1881",
    "book": "04104",
    "img": "b141",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Anna",
    "detail": "oče: Peter Pezdirec · mati: Katharina, roj. Dehlič · botri: Anton Brodarič, Katharina Milek",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1881,
    "date": "10. 6. 1881",
    "book": "04104",
    "img": "b140",
    "house": "38",
    "hs": [
      "38"
    ],
    "title": "Georg",
    "detail": "oče: Georg Šimec · mati: Anna Križan · botri: Jakob Totter, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1881,
    "date": "10. 9. 1881",
    "book": "04104",
    "img": "b143",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Urh · mati: Maria Brodarič · botri: Mathias Križan, Anna Pezdirec",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1881,
    "date": "15. 11. 1881",
    "book": "04104",
    "img": "b146",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Anna",
    "detail": "oče: Johann Milek · mati: Maria Perdirec · botri: Johann Stubler, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1881,
    "date": "17. 4. 1881",
    "book": "04104",
    "img": "b138",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Mathias",
    "detail": "oče: — (oče ni vpisan) · mati: Anna Hušič · botri: Mathias Dehlič, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1881,
    "date": "17./18. 10. 1881",
    "book": "04104",
    "img": "b144",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Nikolaus",
    "detail": "oče: Peter Pezdirec · mati: Maria, roj. Županič · botri: Georg Brodarič, Maria Brinc",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1881,
    "date": "20. 8. 1881",
    "book": "04104",
    "img": "b142",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "mrtvorojeni (brez imena)",
    "detail": "oče: Anton Kure · mati: Barbara, roj. Križan · botri: —",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1881,
    "date": "24. 9. 1881",
    "book": "04104",
    "img": "b143",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Maria",
    "detail": "oče: Nikolaus Križan · mati: Katharina Pezdirec · botri: Jure Pezdirec, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1881,
    "date": "26. 7. 1881",
    "book": "04104",
    "img": "b141",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Georg",
    "detail": "oče: Anton Brodarič · mati: Barbara, roj. Pezdirec · botri: Mathias Dehlič, Katharina Šimec",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1881,
    "date": "29. 11. 1881",
    "book": "04104",
    "img": "b146",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Maria",
    "detail": "oče: Georg Pezdirec · mati: Dorothea, roj. Križan · botri: Mathias Urh, Katharina Križan",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1881,
    "date": "3. 8. 1881",
    "book": "04104",
    "img": "b142",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Maria",
    "detail": "oče: Johann Kralj · mati: Anna Jakoščič · botri: Georg Starašinič, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1881,
    "date": "30. 10. 1881",
    "book": "04104",
    "img": "b145",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Catharina",
    "detail": "oče: Mathias Brinc · mati: Barbara Jakoščič · botri: Johann Kralj, Maria Milek",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1881,
    "date": "4. 6. 1881",
    "book": "04104",
    "img": "b139",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Dorothea",
    "detail": "oče: Peter Križan · mati: Dorothea, roj. Križan · botri: Georg Šimec, Katharina Strucelj",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1881,
    "date": "6./7. 11. 1881",
    "book": "04104",
    "img": "b146",
    "house": "6",
    "hs": [
      "6"
    ],
    "title": "Johann",
    "detail": "oče: Mathias Jakoščič · mati: Anna, roj. Željko · botri: Georg Željko, Katharina Žunič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1881,
    "date": "9. 8. 1881",
    "book": "04104",
    "img": "b142",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Anna",
    "detail": "oče: Johann Jakoščič · mati: Maria Urh · botri: Marko Klobučar, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1881,
    "date": "11. 12. 1881",
    "book": "04106",
    "img": "b179",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Margaretha Milek",
    "detail": "ž · 71 let · Altersschwäche",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1881,
    "date": "13. 12. 1881",
    "book": "04106",
    "img": "b179",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Barbara Princ",
    "detail": "ž · 61 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1881,
    "date": "14. 5. 1881",
    "book": "04106",
    "img": "b174",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "Katharina Kambič",
    "detail": "ž · 35 let · Blattern",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1881,
    "date": "18. 4. 1881",
    "book": "04106",
    "img": "b173",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Mathias Plušič [~]",
    "detail": "m · 1 dan let · Schwäche",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1881,
    "date": "19. 4. 1881",
    "book": "04106",
    "img": "b174",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Anna Kušič [~]",
    "detail": "ž · 31 let · [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1881,
    "date": "20. 11. 1881",
    "book": "04106",
    "img": "b178",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Josef Strucelj [~]",
    "detail": "m · 64 let · Asthma",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1881,
    "date": "22. 11. 1881",
    "book": "04106",
    "img": "b178",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Johann Pezek",
    "detail": "m · 1 let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1881,
    "date": "22. 12. 1881",
    "book": "04106",
    "img": "b179",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Maria Klebec",
    "detail": "ž · 27 let · Lungenentzündung",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1881,
    "date": "23. 1. 1881",
    "book": "04106",
    "img": "b172",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Anna Princ [~]",
    "detail": "ž · 63 let · Wassersucht",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1881,
    "date": "27. 11. 1881",
    "book": "04106",
    "img": "b178",
    "house": "60",
    "hs": [
      "60"
    ],
    "title": "Katharina Tomažinčič [~]",
    "detail": "ž · 71 let · Altersschwäche",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1881,
    "date": "29. 11. 1881",
    "book": "04106",
    "img": "b178",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Michael [priimek ~]",
    "detail": "m · 19 let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1881,
    "date": "5. 1. 1881",
    "book": "04106",
    "img": "b171",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Margaretha Kralj",
    "detail": "ž · 59 let · Lungenentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1881,
    "date": "5. 8. 1881",
    "book": "04106",
    "img": "b176",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Barbara Princ",
    "detail": "ž · 8 mes. let · Ruhr",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1881,
    "date": "5. 9. 1881",
    "book": "04106",
    "img": "b177",
    "house": "78",
    "hs": [
      "78"
    ],
    "title": "Anna Logar",
    "detail": "ž · 1 let · Masern",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1881,
    "date": "7. 12. 1881",
    "book": "04106",
    "img": "b179",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Maria Klobučar",
    "detail": "ž · 31 let · Würmer [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1881,
    "date": "7. 2. 1881",
    "book": "04106",
    "img": "b172",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Maria Simec",
    "detail": "ž · 58 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1881,
    "date": "8. 8. 1881",
    "book": "04106",
    "img": "b176",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Mathias Krizan [~]",
    "detail": "m · 77 let · Wassersucht",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1881,
    "date": "9. 5. 1881",
    "book": "04106",
    "img": "b174",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Ana Simec",
    "detail": "ž · 33 let · Blattern",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1881,
    "date": "9. 7. 1881",
    "book": "04106",
    "img": "b175",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Barbara Pezek [~]",
    "detail": "ž · 50 let · Asthma",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1882,
    "date": "1. 12. 1882",
    "book": "04104",
    "img": "b159",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Johann",
    "detail": "oče: Johann Lasič · mati: Maria Brula · botri: Peter Klobučar, Katharina Straus",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1882,
    "date": "11./12. 10. 1882",
    "book": "04104",
    "img": "b156",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Barbara",
    "detail": "oče: Peter Brinc · mati: Maria Starašinič, vdova Strucelj · botri: Jakob Totter, Dora Križan",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1882,
    "date": "13./14. 6. 1882",
    "book": "04104",
    "img": "b153",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Maria",
    "detail": "oče: Joannes Požek · mati: Maria, roj. Brinc · botri: Anton Brodarič, Katharina Kuhar",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1882,
    "date": "14. 8. 1882",
    "book": "04104",
    "img": "b154",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Johann",
    "detail": "oče: Mathias Milek · mati: Catharina Starašinič · botri: Peter Perdirec, Barbara Adlešič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1882,
    "date": "15./16. 3. 1882",
    "book": "04104",
    "img": "b151",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Katharina",
    "detail": "oče: Nikolaus Željko · mati: Maria Križan · botri: Jure Željko, Katharina Željko",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1882,
    "date": "16. 12. 1882",
    "book": "04104",
    "img": "b159",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Barbara",
    "detail": "oče: Mathias Križan · mati: Anna, roj. Požek · botri: Georg Željko, Maria Urh",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1882,
    "date": "16. 12. 1882",
    "book": "04104",
    "img": "b160",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Catharina",
    "detail": "oče: Peter Klobučar · mati: Catharina Brula · botri: Johann Vlašič, Catharina Straus",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1882,
    "date": "20. 11. 1882",
    "book": "04104",
    "img": "b158",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Maria",
    "detail": "oče: Johann Požek · mati: Anna, roj. Dragoš · botri: Mathias Straus, Anna Pezdirec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1882,
    "date": "21. 1. 1882",
    "book": "04104",
    "img": "b148",
    "house": "15",
    "hs": [
      "15"
    ],
    "title": "Maria",
    "detail": "oče: Johann Krasovec · mati: Maria Butala · botri: Mathias Žunič, Anna Kralj",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1882,
    "date": "21. 11. 1882",
    "book": "04104",
    "img": "b158",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Barbara",
    "detail": "oče: Mathias Filak · mati: Anna, roj. Nemanič · botri: Ivan Jakoščič, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1882,
    "date": "22. 10. 1882",
    "book": "04104",
    "img": "b157",
    "house": "40",
    "hs": [
      "40"
    ],
    "title": "Georg",
    "detail": "oče: Johann Perdirec · mati: Anna Jakoščič · botri: Mathias Dehlič, Barbara Klobučar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1882,
    "date": "22. 4. 1882",
    "book": "04104",
    "img": "b152",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Barbara",
    "detail": "oče: Marko Klobučar · mati: Katarina Milek · botri: Janez Jakoščič, Agnes Strucelj",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1882,
    "date": "23. 12. 1882",
    "book": "04104",
    "img": "b160",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Jakoščič · mati: Maria, roj. Pezdirec · botri: Mathias Dehlič, Dorothea Križan",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1882,
    "date": "23. 3. 1882",
    "book": "04104",
    "img": "b151",
    "house": "78",
    "hs": [
      "78"
    ],
    "title": "Josef",
    "detail": "oče: Michael Lozar · mati: Barbara, roj. Starašinič · botri: Anton Brodarič, Barbara Klobučar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1882,
    "date": "23. 8. 1882",
    "book": "04104",
    "img": "b155",
    "house": "41",
    "hs": [
      "41"
    ],
    "title": "Maria",
    "detail": "oče: Mathias Hušič · mati: Agnes, roj. Jakoščič · botri: Johann Jakoščič, Maria Jakoščič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1882,
    "date": "24. 11. 1882",
    "book": "04104",
    "img": "b159",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Nikolaus",
    "detail": "oče: Mathias Jakoščič · mati: Maria, roj. Pezdirec · botri: Anton Kure, Maria Krasovec",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1882,
    "date": "26. 10. 1882",
    "book": "04104",
    "img": "b157",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Anton",
    "detail": "oče: Anton Kure · mati: Barbara Križan · botri: Markus Milek, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1882,
    "date": "27. 11. 1882",
    "book": "04104",
    "img": "b159",
    "house": "74",
    "hs": [
      "74"
    ],
    "title": "Nikolaus",
    "detail": "oče: Mathias Kambič · mati: Ana Perdirec · botri: Michael Perdirec, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1882,
    "date": "27./28. 2. 1882",
    "book": "04104",
    "img": "b150",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Agnes",
    "detail": "oče: Mathias Žunič · mati: Katharina, roj. Dragoš · botri: Georg Šimec, Anna Jakoščič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1882,
    "date": "28. 2. 1882",
    "book": "04104",
    "img": "b150",
    "house": "73",
    "hs": [
      "73"
    ],
    "title": "Mathias",
    "detail": "oče: Nikolaus Županič · mati: Katharina, roj. Pezdirec · botri: Johann Županič, Maria Starašinič",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1882,
    "date": "29. 1. 1882",
    "book": "04104",
    "img": "b149",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Johann",
    "detail": "oče: Johann Kuhar · mati: Catharina Klobučar · botri: Johann Požek, Maria Šimec",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1882,
    "date": "30. 11. 1882",
    "book": "04104",
    "img": "b159",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Josef",
    "detail": "oče: Mathias Strucelj · mati: Agnes, roj. Klobučar · botri: Markus Straus, Maria Klobučar",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1882,
    "date": "31. 12. 1882",
    "book": "04104",
    "img": "b161",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Barbara (dvojčica)",
    "detail": "oče: Ivan Urh · mati: Maria Požek · botri: Michael Lozar, Maria Jakoščič",
    "u": false,
    "tw": true,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1882,
    "date": "31. 12. 1882",
    "book": "04104",
    "img": "b161",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Mathias (dvojček)",
    "detail": "oče: Ivan Urh · mati: Maria Požek · botri: Michael Lozar, Maria Jakoščič",
    "u": false,
    "tw": true,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1882,
    "date": "8. 1. 1882",
    "book": "04104",
    "img": "b148",
    "house": "45",
    "hs": [
      "45"
    ],
    "title": "Anna",
    "detail": "oče: — (oče ni vpisan) · mati: Anna Straus · botri: Miha Hušič, Anna Milek",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1882,
    "date": "1. 6. 1882 [~]",
    "book": "04106",
    "img": "b183",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Katharina Zeljko",
    "detail": "ž · 2 mes. let · Fraisen",
    "u": true,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1882,
    "date": "1. 8. 1882",
    "book": "04106",
    "img": "b184",
    "house": "34",
    "hs": [
      "34"
    ],
    "title": "Mathias Simec",
    "detail": "m · 20 let · Tuberculose",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1882,
    "date": "10. 1. 1882",
    "book": "04106",
    "img": "b180",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Anna Pezdirc",
    "detail": "ž · 5 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1882,
    "date": "11. 12. 1882",
    "book": "04106",
    "img": "b185",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Nicolaus [priimek ~]",
    "detail": "m · 21 dni let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1882,
    "date": "13. 4. 1882",
    "book": "04106",
    "img": "b182",
    "house": "73",
    "hs": [
      "73"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 2 mes. let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1882,
    "date": "15. 7. 1882",
    "book": "04106",
    "img": "b183",
    "house": "10",
    "hs": [
      "10"
    ],
    "title": "Peter Mavrin [~]",
    "detail": "m · 45 let · Tuberculose",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1882,
    "date": "17. 9. 1882",
    "book": "04106",
    "img": "b184",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Nikolaus Urh [~]",
    "detail": "m · 7 let · Ruhr",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1882,
    "date": "20. 8. 1882",
    "book": "04106",
    "img": "b184",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Maria Milek",
    "detail": "ž · 7 let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1882,
    "date": "22. 3. 1882",
    "book": "04106",
    "img": "b181",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Maria Zeljko",
    "detail": "ž · 32 let · Lungenentzündung",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1882,
    "date": "23. 3. 1882",
    "book": "04106",
    "img": "b181",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Dorothea Krizan",
    "detail": "ž · 9 mes. let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1882,
    "date": "24. 12. 1882",
    "book": "04106",
    "img": "b185",
    "house": "50",
    "hs": [
      "50"
    ],
    "title": "Catharina Pezdirc",
    "detail": "ž · 83 let · Marasmus",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1882,
    "date": "25. 8. 1882",
    "book": "04106",
    "img": "b184",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Agnes Simec",
    "detail": "ž · 1½ let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1882,
    "date": "27. 3. 1882",
    "book": "04106",
    "img": "b181",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Anna Simec",
    "detail": "ž · 40 let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1882,
    "date": "3. 6. 1882",
    "book": "04106",
    "img": "b183",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Anna [priimek ~]",
    "detail": "ž · 10 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1882,
    "date": "3. 7. 1882",
    "book": "04106",
    "img": "b183",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Michael Kusic [~]",
    "detail": "m · 74 let · Wassersucht",
    "u": true,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1882,
    "date": "6. 4. 1882",
    "book": "04106",
    "img": "b181",
    "house": "69",
    "hs": [
      "69"
    ],
    "title": "Miko Pezdirc [~]",
    "detail": "m · 44 let · Gehirnentzündung [~]",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1883,
    "date": "11. 4. 1883",
    "book": "04104",
    "img": "b165",
    "house": "73",
    "hs": [
      "73"
    ],
    "title": "Maria",
    "detail": "oče: Miko Županič · mati: Catharina Perdirec · botri: Janez Županič, Katharina Cajner",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1883,
    "date": "12. 10. 1883",
    "book": "04104",
    "img": "b170",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Mathias",
    "detail": "oče: Johann Kuhar · mati: Catharina Klobučar · botri: Ivan Požek, Maria Perdirec",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1883,
    "date": "13. 6. 1883",
    "book": "04104",
    "img": "b167",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Anton",
    "detail": "oče: Nikolaus Šimec · mati: Maria Perdirec · botri: Marko Straus, Katarina Kuhar",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1883,
    "date": "13./16. 7. 1883",
    "book": "04104",
    "img": "b168",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Brinc · mati: Barbara, roj. Jakoščič · botri: Mathias Milek, Maria Milek",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1883,
    "date": "15./16. 11. 1883",
    "book": "04104",
    "img": "b171",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias Brinc · mati: Maria, roj. Mavrin · botri: Johann Milek, Maria Milek",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1883,
    "date": "17. 12. 1883",
    "book": "04104",
    "img": "b172",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Nikolaus",
    "detail": "oče: Mathias Žunič · mati: Katharina, roj. Dragoš · botri: Peter Hlebec, Anna Jakoščič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1883,
    "date": "17. 3. 1883",
    "book": "04104",
    "img": "b164",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Margaritha",
    "detail": "oče: Johann Jakoščič · mati: Maria Urh · botri: Marko Klobučar, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1883,
    "date": "2. 3. 1883",
    "book": "04104",
    "img": "b163",
    "house": "59",
    "hs": [
      "59"
    ],
    "title": "Anna",
    "detail": "oče: Nikolaus Šimec · mati: Katharina, roj. Jakoščič · botri: Peter Klobučar, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1883,
    "date": "21. 3. 1883",
    "book": "04104",
    "img": "b164",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Peter",
    "detail": "oče: Peter Perdirec · mati: Maria Županič · botri: Jure Brodarič, Maria Krucelj",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1883,
    "date": "21. 7. 1883",
    "book": "04104",
    "img": "b168",
    "house": "70",
    "hs": [
      "70"
    ],
    "title": "Maria",
    "detail": "oče: Martin Papič · mati: Maria Totar · botri: Jakob Totar, Katharina Požek",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1883,
    "date": "22./23. 1. 1883",
    "book": "04104",
    "img": "b161",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Katharina",
    "detail": "oče: Georg Požek · mati: Margaretha, roj. Pilkovič · botri: Anton Kure, Margaretha Kuhar",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1883,
    "date": "25. 12. 1883",
    "book": "04104",
    "img": "b172",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Anna",
    "detail": "oče: Nikolaus Križan · mati: Katharina, roj. Pezdirec · botri: Marko Pezdirec, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1883,
    "date": "26. 1. 1883",
    "book": "04104",
    "img": "b162",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Barbara",
    "detail": "oče: Peter Perdirec · mati: Katharina Dehlič · botri: Mathias Milek, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1883,
    "date": "26. 2. 1883",
    "book": "04104",
    "img": "b163",
    "house": "7",
    "hs": [
      "7"
    ],
    "title": "Josef",
    "detail": "oče: Andreas Totter · mati: Margaretha Strucelj · botri: Georg Šimec, Maria Strucelj",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1883,
    "date": "26./27. 12. 1883",
    "book": "04104",
    "img": "b172",
    "house": "29",
    "hs": [
      "29"
    ],
    "title": "Barbara",
    "detail": "oče: Peter Milek · mati: Anna Križan · botri: Ivan Adlešič, Maria Križan",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1883,
    "date": "5. 9. 1883",
    "book": "04104",
    "img": "b169",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Barbara",
    "detail": "oče: Miko Željko · mati: Catharina Kure · botri: Jure Željko, Katharina Željko",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1883,
    "date": "6./7. 5. 1883",
    "book": "04104",
    "img": "b166",
    "house": "77",
    "hs": [
      "77"
    ],
    "title": "Georg",
    "detail": "oče: Georg Požek · mati: Katharina, roj. Križan · botri: Georg Šimec, Barbara Kure",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1883,
    "date": "7. 10. 1883",
    "book": "04104",
    "img": "b170",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Katharina",
    "detail": "oče: — (oče ni vpisan) · mati: Barbara Šimec · botri: Johann [~], Maria Pezdirec",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1883,
    "date": "7. 7. 1883",
    "book": "04104",
    "img": "b167",
    "house": "19",
    "hs": [
      "19"
    ],
    "title": "Barbara",
    "detail": "oče: Johann Križe · mati: Maria Šodec · botri: Anton Kure, Anna Hlebec",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1883,
    "date": "10. 2. 1883",
    "book": "04106",
    "img": "b186",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Martin Klemenič [~]",
    "detail": "m · 13 let · Angina [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1883,
    "date": "12. 1. 1883",
    "book": "04106",
    "img": "b186",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Mathias Urh",
    "detail": "m · 12 dni let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1883,
    "date": "15. 12. 1883",
    "book": "04106",
    "img": "b192",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Peter Klobučar",
    "detail": "m · 69 let · Lungenentzündung",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1883,
    "date": "2. 1. 1883",
    "book": "04106",
    "img": "b186",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Barbara Urh",
    "detail": "ž · 2 dni let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1883,
    "date": "20. 1. 1883",
    "book": "04106",
    "img": "b186",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Anna Pezdirc",
    "detail": "ž · 70 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1883,
    "date": "21. 7. 1883",
    "book": "04106",
    "img": "b189",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Johann Krizan",
    "detail": "m · 79 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1883,
    "date": "24. 8. 1883",
    "book": "04106",
    "img": "b189",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Juraj Bordarič [~]",
    "detail": "m · 2 let · Halsentzündung",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1883,
    "date": "25. 11. 1883",
    "book": "04106",
    "img": "b192",
    "house": "78",
    "hs": [
      "78"
    ],
    "title": "Josef Logar",
    "detail": "m · 3 [~] let · Diphtheritis",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1883,
    "date": "25. 6. 1883",
    "book": "04106",
    "img": "b188",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Anton Simec",
    "detail": "m · 12 dni let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1883,
    "date": "5. 10. 1883",
    "book": "04106",
    "img": "b191",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Barbara Pezdirc",
    "detail": "ž · 1 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1883,
    "date": "9. 12. 1883",
    "book": "04106",
    "img": "b192",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Maria Kusic",
    "detail": "ž · 3 let · Diphtheritis",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1884,
    "date": "1. 1. 1884",
    "book": "04104",
    "img": "b173",
    "house": "37",
    "hs": [
      "37"
    ],
    "title": "Johann",
    "detail": "oče: Michael Hušič · mati: Katharina, roj. Kambič · botri: Johann Perdirec, Maria Urh",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1884,
    "date": "1. 8. 1884",
    "book": "04104",
    "img": "b180",
    "house": "69",
    "hs": [
      "69"
    ],
    "title": "Maria",
    "detail": "oče: — (oče ni vpisan) · mati: Maria Brinc · botri: Johann Požek, Anna Dragoš",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1884,
    "date": "1./2. 7. 1884",
    "book": "04104",
    "img": "b179",
    "house": "56",
    "hs": [
      "56"
    ],
    "title": "Anna",
    "detail": "oče: — (oče ni vpisan) · mati: Anna Šimec · botri: Mathias Urh, Maria Strucelj",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1884,
    "date": "11./12. 8. 1884",
    "book": "04104",
    "img": "b181",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Jakoščič · mati: Maria, roj. Pezdirec · botri: Mathias Dehlič, Dorothea Križan",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1884,
    "date": "11./12. 8. 1884",
    "book": "04104",
    "img": "b181",
    "house": "22",
    "hs": [
      "22"
    ],
    "title": "Mathias",
    "detail": "oče: Johann Milek · mati: Maria, roj. Pezdirec · botri: Johann Milek, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1884,
    "date": "15. 7. 1884",
    "book": "04104",
    "img": "b180",
    "house": "36",
    "hs": [
      "36"
    ],
    "title": "Anna",
    "detail": "oče: Mathias Križan · mati: Anna, roj. Milavec · botri: Mathias Križan, Barbara Straus",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1884,
    "date": "18. 12. 1884",
    "book": "04104",
    "img": "b185",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Agnes",
    "detail": "oče: Johann Jakoščič · mati: Maria, roj. Urh · botri: Marko Klobučar, Margaretha Dragoš",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1884,
    "date": "18. 7. 1884",
    "book": "04104",
    "img": "b180",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Barbara Margaretha",
    "detail": "oče: Johann Urh · mati: Maria, roj. Požek · botri: Mathias Križan, Maria Jakobčič",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1884,
    "date": "19. 9. 1884",
    "book": "04104",
    "img": "b182",
    "house": "51",
    "hs": [
      "51"
    ],
    "title": "Katharina",
    "detail": "oče: Mathias Urh · mati: Maria Brodarič · botri: Mathias Križan, Anna Pezdirec",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1884,
    "date": "19. 9. 1884",
    "book": "04104",
    "img": "b183",
    "house": "57",
    "hs": [
      "57"
    ],
    "title": "Maria",
    "detail": "oče: Peter Pezdirec · mati: Maria, roj. Županič · botri: Georg Brodarič, Maria Strucelj",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1884,
    "date": "2. 3. 1884",
    "book": "04104",
    "img": "b175",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Katharina",
    "detail": "oče: Georg Radanovič · mati: Katharina, roj. Milkovič · botri: Johann Jakoščič, Katharina Željko",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1884,
    "date": "20. 11. 1884",
    "book": "04104",
    "img": "b184",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Johann",
    "detail": "oče: Johann Jaklić · mati: Maria Brinc · botri: Marko Klobučar, Barbara Adlešič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1884,
    "date": "24./25. 3. 1884",
    "book": "04104",
    "img": "b176",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Anna",
    "detail": "oče: Johann Požek · mati: Anna, roj. Dragoš · botri: Johann Pezdirec, Katharina Straus",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1884,
    "date": "24./25. 5. 1884",
    "book": "04104",
    "img": "b178",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Anna",
    "detail": "oče: Peter Hlebec · mati: Anna Jakoščič · botri: Mathias Žunič, Barbara Klobučar",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1884,
    "date": "24./25. 9. 1884",
    "book": "04104",
    "img": "b183",
    "house": "32",
    "hs": [
      "32"
    ],
    "title": "Georg",
    "detail": "oče: Georg Sušteršič [~] · mati: Anna, roj. Jakoščič · botri: Georg Segina, Maria Jaklevič",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1884,
    "date": "28. 10. 1884",
    "book": "04104",
    "img": "b184",
    "house": "78",
    "hs": [
      "78"
    ],
    "title": "(v sili krščen, brez imena)",
    "detail": "oče: Michael Lozar · mati: Barbara, roj. Starašinič · botri: —",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1884,
    "date": "3./4. 9. 1884",
    "book": "04104",
    "img": "b182",
    "house": "20",
    "hs": [
      "20"
    ],
    "title": "Johann",
    "detail": "oče: Peter Pezdirec · mati: Katharina, roj. Dehlič · botri: Anton Brodarič, Margaretha Požek",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1884,
    "date": "30. 12. 1884",
    "book": "04104",
    "img": "b186",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Mathias",
    "detail": "oče: Johann Lasič · mati: Maria, roj. Brula · botri: Peter Klobučar, Katharina Straus",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1884,
    "date": "31. 10./1. 11. 1884",
    "book": "04104",
    "img": "b184",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Mathias",
    "detail": "oče: Anton Brodarič · mati: Barbara, roj. Pezdirec · botri: Mathias Dehlič, Anna Šimec",
    "u": false,
    "tw": false,
    "mo": null
  },
  {
    "s": "b",
    "y": 1884,
    "date": "7. 3. 1884",
    "book": "04104",
    "img": "b175",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Peter",
    "detail": "oče: Peter Brinc · mati: Maria, roj. Starašinič · botri: Peter Križan, Margaretha Totar",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1884,
    "date": "8./9. 12. 1884",
    "book": "04104",
    "img": "b185",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Johann",
    "detail": "oče: Anton Kure · mati: Barbara, roj. Križan · botri: Mathias Milek, Margaretha Brodarič",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1884,
    "date": "13. 4. 1884",
    "book": "04106",
    "img": "b194",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Anna Krizan",
    "detail": "ž · 4 mes. let · Würmer",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1884,
    "date": "15. 5. 1884",
    "book": "04106",
    "img": "b194",
    "house": "4",
    "hs": [
      "4"
    ],
    "title": "Barbara Dragoš [~]",
    "detail": "ž · 1 mes. let · Würmer",
    "u": true,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1884,
    "date": "16. 2. 1884",
    "book": "04106",
    "img": "b193",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 58 let · Lungenentzündung",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1884,
    "date": "17. 8. 1884",
    "book": "04106",
    "img": "b196",
    "house": "43",
    "hs": [
      "43"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 8 mes. let · Würmer",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1884,
    "date": "18. 3. 1884",
    "book": "04106",
    "img": "b193",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Anton Kure",
    "detail": "m · 1 let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1884,
    "date": "19. 12. 1884",
    "book": "04106",
    "img": "b198",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Agnes [priimek ~]",
    "detail": "ž · 1 dan let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1884,
    "date": "19. 8. 1884",
    "book": "04106",
    "img": "b196",
    "house": "64",
    "hs": [
      "64"
    ],
    "title": "Mathias [priimek ~]",
    "detail": "m · 23 let · Verunglückt [~]",
    "u": true,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1884,
    "date": "20. 1. 1884",
    "book": "04106",
    "img": "b192",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Johann Krizan",
    "detail": "m · 73 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1884,
    "date": "20. 5. 1884",
    "book": "04106",
    "img": "b194",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Katharina Klobučar",
    "detail": "ž · 33 let · Lungenentzündung",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "d",
    "y": 1884,
    "date": "20. 8. 1884",
    "book": "04106",
    "img": "b196",
    "house": "46",
    "hs": [
      "46"
    ],
    "title": "Barbara Klobučar",
    "detail": "ž · 2 let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1884,
    "date": "24. 1. 1884",
    "book": "04106",
    "img": "b192",
    "house": "27",
    "hs": [
      "27"
    ],
    "title": "Johann [priimek ~]",
    "detail": "m · 2 let · Keuchhusten",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1884,
    "date": "25. 3. 1884",
    "book": "04106",
    "img": "b193",
    "house": "8",
    "hs": [
      "8"
    ],
    "title": "Margaretha [priimek ~]",
    "detail": "ž · 1 let · Diphtheritis",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1884,
    "date": "27. 9. 1884",
    "book": "04106",
    "img": "b196",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Janez Milek",
    "detail": "m · 2 let · Ruhr",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1884,
    "date": "27. 9. 1884",
    "book": "04106",
    "img": "b196",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Katharina Klobučar",
    "detail": "ž · 1½ [~] let · Fraisen",
    "u": true,
    "tw": false,
    "mo": 9
  },
  {
    "s": "d",
    "y": 1884,
    "date": "28. 10. 1884",
    "book": "04106",
    "img": "b197",
    "house": "78",
    "hs": [
      "78"
    ],
    "title": "[brez imena; v sili krščen otrok]",
    "detail": "[~] · — let · brez vpisanega vzroka",
    "u": true,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1884,
    "date": "28. 12. 1884",
    "book": "04106",
    "img": "b198",
    "house": "76",
    "hs": [
      "76"
    ],
    "title": "Nikolaus [priimek ~]",
    "detail": "m · 5 let · Angina",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1884,
    "date": "29. 7. 1884",
    "book": "04106",
    "img": "b195",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Barbara [priimek ~]",
    "detail": "ž · 1½ let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1884,
    "date": "3. 3. 1884",
    "book": "04106",
    "img": "b193",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Katharina [priimek ~]",
    "detail": "ž · 1 dan let · Schwäche",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1884,
    "date": "5. 10. 1884",
    "book": "04106",
    "img": "b196",
    "house": "69",
    "hs": [
      "69"
    ],
    "title": "Maria Princ",
    "detail": "ž · 2 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1884,
    "date": "7. 11. 1884",
    "book": "04106",
    "img": "b197",
    "house": "49",
    "hs": [
      "49"
    ],
    "title": "Mathias Bordarič [~]",
    "detail": "m · 8 dni let · Schwäche",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1885,
    "date": "1. 1. 1885",
    "book": "04104",
    "img": "b186",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Mathias",
    "detail": "oče: Johann Požek · mati: Maria, roj. Brinc · botri: Anton Brodarič, Katharina Kuhar",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1885,
    "date": "10./11. 8. 1885",
    "book": "04104",
    "img": "b193",
    "house": "17",
    "hs": [
      "17"
    ],
    "title": "Georg",
    "detail": "oče: Janez Kralj · mati: Anna, roj. Jaklevič · botri: Ivan Pezdirec, Maria Jaklevič",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1885,
    "date": "12. 5. 1885",
    "book": "04104",
    "img": "b190",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Johann",
    "detail": "oče: — (oče ni vpisan) · mati: Anna Šimec · botri: Mathias Dehlič, Margaretha Šimec",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1885,
    "date": "14. 3. 1885",
    "book": "04104",
    "img": "b188",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Johan",
    "detail": "oče: Nikolaus Križan · mati: Katharina, roj. Pezdirec · botri: Markus Pezdirec, Barbara Brodarič",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1885,
    "date": "15. 8. 1885",
    "book": "04104",
    "img": "b194",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Janez",
    "detail": "oče: Janez Poček · mati: Anna, roj. Dragoš · botri: Marko Straus, Anna Pezdirec",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1885,
    "date": "17. 4. 1885",
    "book": "04104",
    "img": "b189",
    "house": "47",
    "hs": [
      "47"
    ],
    "title": "Maria",
    "detail": "oče: Peter Klobučar · mati: Maria, roj. Filak · botri: Johann Vlašič, Katharina Straus",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1885,
    "date": "17./18. 11. 1885",
    "book": "04104",
    "img": "b196",
    "house": "73",
    "hs": [
      "73"
    ],
    "title": "Mathias",
    "detail": "oče: Nikolaus Županič · mati: Katharina, roj. Pezdirec · botri: Anton Cajnar, Maria Starašinič",
    "u": false,
    "tw": false,
    "mo": 11
  },
  {
    "s": "b",
    "y": 1885,
    "date": "17./18. 8. 1885",
    "book": "04104",
    "img": "b194",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Janez",
    "detail": "oče: Janez Jaklevič · mati: Maria, roj. Jaklevič · botri: Ivan Dragoš, Katharina Kure",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1885,
    "date": "2. 3. 1885",
    "book": "04104",
    "img": "b188",
    "house": "11",
    "hs": [
      "11"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Hušič · mati: Agnes, roj. Jakobčič · botri: Janez Jakoščič, Anna Pezdirec",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "b",
    "y": 1885,
    "date": "2. 5. 1885",
    "book": "04104",
    "img": "b190",
    "house": "42",
    "hs": [
      "42"
    ],
    "title": "Georg",
    "detail": "oče: Georg Pezdirec · mati: Dorothea, roj. Križan · botri: Mathias Urh, Barbara Lozar",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1885,
    "date": "2. 8. 1885",
    "book": "04104",
    "img": "b193",
    "house": "24",
    "hs": [
      "24"
    ],
    "title": "Michael",
    "detail": "oče: Mathias Brinec · mati: Barbara, roj. Jakobčič · botri: Johann Požek, Maria Stubler",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1885,
    "date": "2./3. 9. 1885",
    "book": "04104",
    "img": "b194",
    "house": "55",
    "hs": [
      "55"
    ],
    "title": "Mathias",
    "detail": "oče: Miko Šimič · mati: Maria Pezdirec · botri: Marko Straus, Katharina Kuhar",
    "u": false,
    "tw": false,
    "mo": 9
  },
  {
    "s": "b",
    "y": 1885,
    "date": "20. 6. 1885",
    "book": "04104",
    "img": "b192",
    "house": "53",
    "hs": [
      "53"
    ],
    "title": "Katharina",
    "detail": "oče: Johann Pezdirec · mati: Anna, roj. Terdič · botri: Anton Brodarič, Barbara Požek",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1885,
    "date": "24. 6. 1885",
    "book": "04104",
    "img": "b192",
    "house": "35",
    "hs": [
      "35"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Križan · mati: Anna, roj. Požek · botri: Mathias Urh, Maria Željko",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "b",
    "y": 1885,
    "date": "26. 10. 1885",
    "book": "04104",
    "img": "b196",
    "house": "2",
    "hs": [
      "2"
    ],
    "title": "Katharina",
    "detail": "oče: Peter Hlebec · mati: Anna, roj. Jakoščič · botri: Mathias Žunič, Barbara Klobučar",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "b",
    "y": 1885,
    "date": "28. 2. 1885",
    "book": "04104",
    "img": "b188",
    "house": "61",
    "hs": [
      "61"
    ],
    "title": "Marija",
    "detail": "oče: Nikolaus Požek · mati: Barbara, roj. Filak · botri: Peter Pezdirec, Ana Pezdirec",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "b",
    "y": 1885,
    "date": "28. 7. 1885",
    "book": "04104",
    "img": "b193",
    "house": "16",
    "hs": [
      "16"
    ],
    "title": "Mathias",
    "detail": "oče: Mathias Filak · mati: Anna, roj. Nemanič · botri: Peter Križan, Dorothea Križan",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "b",
    "y": 1885,
    "date": "29. 1. 1885",
    "book": "04104",
    "img": "b187",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Anna (dvojčica)",
    "detail": "oče: Martin Papič · mati: Maria, roj. Totar · botri: Jakob Totar, Katharina Požek",
    "u": false,
    "tw": true,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1885,
    "date": "29. 1. 1885",
    "book": "04104",
    "img": "b187",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Martin (dvojček)",
    "detail": "oče: Martin Papič · mati: Maria, roj. Totar · botri: Jakob Totar, Katharina Požek",
    "u": false,
    "tw": true,
    "mo": 1
  },
  {
    "s": "b",
    "y": 1885,
    "date": "29. 4. 1885",
    "book": "04104",
    "img": "b189",
    "house": "28",
    "hs": [
      "28"
    ],
    "title": "Margaretha",
    "detail": "oče: Georg Požek · mati: Margaretha, roj. Milkovič · botri: Peter Milek, Katharina Milek",
    "u": false,
    "tw": false,
    "mo": 4
  },
  {
    "s": "b",
    "y": 1885,
    "date": "3./4. 8. 1885",
    "book": "04104",
    "img": "b193",
    "house": "71",
    "hs": [
      "71"
    ],
    "title": "Marko",
    "detail": "oče: Markus Križan · mati: Maria Straus · botri: Janez Brinec, Maria Urh",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "b",
    "y": 1885,
    "date": "30. 12. 1885",
    "book": "04104",
    "img": "b199",
    "house": "3",
    "hs": [
      "3"
    ],
    "title": "Anton",
    "detail": "oče: Peter Brinc · mati: Marija, roj. Starašinič · botri: Peter Križan, Marjeta Totar",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "b",
    "y": 1885,
    "date": "6. 5. 1885",
    "book": "04104",
    "img": "b190",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Mathias",
    "detail": "oče: Miko Željko · mati: Katharina, roj. Kure · botri: Georg Željko, Katharina Željko",
    "u": false,
    "tw": false,
    "mo": 5
  },
  {
    "s": "b",
    "y": 1885,
    "date": "7. 10. 1885",
    "book": "04104",
    "img": "b196",
    "house": "77",
    "hs": [
      "77"
    ],
    "title": "Katharina",
    "detail": "oče: Georg Požek · mati: Katharina, roj. Križan · botri: Georg Šimec, Barbara Kure",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1885,
    "date": "1. 2. 1885",
    "book": "04106",
    "img": "b199",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Martin Papič [~]",
    "detail": "m · 3 dni let · Schwäche",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1885,
    "date": "1. 8. 1885",
    "book": "04106",
    "img": "b204",
    "house": "63",
    "hs": [
      "63"
    ],
    "title": "Johann Krizan",
    "detail": "m · 4 mes. let · Würmer",
    "u": false,
    "tw": false,
    "mo": 8
  },
  {
    "s": "d",
    "y": 1885,
    "date": "10. 6. 1885",
    "book": "04106",
    "img": "b203",
    "house": "13",
    "hs": [
      "13"
    ],
    "title": "Barbara Kusic",
    "detail": "ž · 58 let · Lähmung",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1885,
    "date": "12. 12. 1885",
    "book": "04106",
    "img": "b206",
    "house": "68",
    "hs": [
      "68"
    ],
    "title": "Ana Urh",
    "detail": "ž · 6 let · Božjast [~]",
    "u": true,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1885,
    "date": "15. 10. 1885",
    "book": "04106",
    "img": "b205",
    "house": "9",
    "hs": [
      "9"
    ],
    "title": "Maria [priimek ~]",
    "detail": "ž · 69 let · Magenleiden",
    "u": false,
    "tw": false,
    "mo": 10
  },
  {
    "s": "d",
    "y": 1885,
    "date": "16. 3. 1885",
    "book": "04106",
    "img": "b202",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Anna Papič",
    "detail": "ž · 12 mes. let · Fraisen",
    "u": false,
    "tw": false,
    "mo": 3
  },
  {
    "s": "d",
    "y": 1885,
    "date": "19. 2. 1885",
    "book": "04106",
    "img": "b200",
    "house": "62",
    "hs": [
      "62"
    ],
    "title": "Maria Krizan",
    "detail": "ž · 60 let · Asthma",
    "u": false,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1885,
    "date": "20. 2. 1885",
    "book": "04106",
    "img": "b201",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Maria Papič",
    "detail": "ž · 25 let · Lungenfieber [~]",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1885,
    "date": "21. 7. 1885",
    "book": "04106",
    "img": "b204",
    "house": "54",
    "hs": [
      "54"
    ],
    "title": "Maria Simec",
    "detail": "ž · 29 let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 7
  },
  {
    "s": "d",
    "y": 1885,
    "date": "22. 11. 1885",
    "book": "04106",
    "img": "b206",
    "house": "58",
    "hs": [
      "58"
    ],
    "title": "Janez Pezek",
    "detail": "m · 3 mes. let · Gliske [~]",
    "u": true,
    "tw": false,
    "mo": 11
  },
  {
    "s": "d",
    "y": 1885,
    "date": "22. 12. 1885",
    "book": "04106",
    "img": "b206",
    "house": "65",
    "hs": [
      "65"
    ],
    "title": "Katarina [priimek ~]",
    "detail": "ž · 31 let · Sušica; v viru »omožena Milek«",
    "u": false,
    "tw": false,
    "mo": 12
  },
  {
    "s": "d",
    "y": 1885,
    "date": "23. 2. 1885",
    "book": "04106",
    "img": "b201",
    "house": "31",
    "hs": [
      "31"
    ],
    "title": "Maria Papič",
    "detail": "ž · 13 [~] let · Fraisen",
    "u": true,
    "tw": false,
    "mo": 2
  },
  {
    "s": "d",
    "y": 1885,
    "date": "5. 1. 1885",
    "book": "04106",
    "img": "b199",
    "house": "1",
    "hs": [
      "1"
    ],
    "title": "Mathias Dragoš",
    "detail": "m · 10 mes. let · Diphtheritis",
    "u": false,
    "tw": false,
    "mo": 1
  },
  {
    "s": "d",
    "y": 1885,
    "date": "5. 4. 1885",
    "book": "04106",
    "img": "b202",
    "house": "75",
    "hs": [
      "75"
    ],
    "title": "Maria Stukler [~]",
    "detail": "ž · 57 let · Asthma",
    "u": true,
    "tw": false,
    "mo": 4
  },
  {
    "s": "d",
    "y": 1885,
    "date": "6. 6. 1885",
    "book": "04106",
    "img": "b203",
    "house": "5",
    "hs": [
      "5"
    ],
    "title": "Peter Princ",
    "detail": "m · 1 let · Auszehrung",
    "u": false,
    "tw": false,
    "mo": 6
  },
  {
    "s": "d",
    "y": 1885,
    "date": "6. 8. 1885",
    "book": "04106",
    "img": "b204",
    "house": "21",
    "hs": [
      "21"
    ],
    "title": "Janez Pezek",
    "detail": "m · 64 let · Wassersucht",
    "u": false,
    "tw": false,
    "mo": 8
  }
];
