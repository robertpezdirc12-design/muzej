// P1051 — POLNI PREPISI MATRIK GRIBLJE 1797–1885 (agregati za muzej).
// GENERIRANO: scripts/p1051_build_parish_full.py iz registrov
// research/issue17/p269 (krsti), p267 (poroke 1828–1873), p272 (mrliči).
// NE UREJAJ ROČNO. Štejejo se omembe hišnih številk — brez rodoslovnih sklepov.

export interface FullBookCount { signature: string; type: "baptism" | "death"; entries: number; from: number; to: number }
export interface FullDecade { decade: number; baptism: number; marriage: number; death: number }
export interface FullHouse {
  houseNo: string; baptisms: number; marriages: number; deaths: number;
  total: number; series: number; firstYear: number | null; lastYear: number | null;
}

export const FULL_TOTALS = {
  "baptisms": 1586,
  "marriages": 242,
  "deaths": 1375,
  "houses": 82,
  "housesAllSeries": 71,
  "baptismHouses": 81,
  "deathHouses": 79,
  "entriesNoHouseBaptism": 11,
  "entriesNoHouseDeath": 24,
  "deathSurnameEntries": 819,
  "deathSurnameForms": 263,
  "fatherSurnameEntries": 1501,
  "fatherSurnameForms": 272
} as const;

export const FULL_BOOKS: FullBookCount[] = [
  {
    "signature": "01729",
    "type": "baptism",
    "entries": 516,
    "from": 1797,
    "to": 1828
  },
  {
    "signature": "01730",
    "type": "baptism",
    "entries": 352,
    "from": 1829,
    "to": 1847
  },
  {
    "signature": "01731",
    "type": "baptism",
    "entries": 425,
    "from": 1848,
    "to": 1870
  },
  {
    "signature": "04104",
    "type": "baptism",
    "entries": 293,
    "from": 1871,
    "to": 1885
  },
  {
    "signature": "01734",
    "type": "death",
    "entries": 342,
    "from": 1797,
    "to": 1828
  },
  {
    "signature": "01735",
    "type": "death",
    "entries": 603,
    "from": 1829,
    "to": 1856
  },
  {
    "signature": "04106",
    "type": "death",
    "entries": 430,
    "from": 1857,
    "to": 1885
  }
];

export const FULL_DECADES: FullDecade[] = [
  {
    "decade": 1790,
    "baptism": 55,
    "marriage": 0,
    "death": 42
  },
  {
    "decade": 1800,
    "baptism": 165,
    "marriage": 0,
    "death": 114
  },
  {
    "decade": 1810,
    "baptism": 162,
    "marriage": 0,
    "death": 93
  },
  {
    "decade": 1820,
    "baptism": 147,
    "marriage": 4,
    "death": 103
  },
  {
    "decade": 1830,
    "baptism": 168,
    "marriage": 42,
    "death": 155
  },
  {
    "decade": 1840,
    "baptism": 238,
    "marriage": 85,
    "death": 241
  },
  {
    "decade": 1850,
    "baptism": 183,
    "marriage": 63,
    "death": 240
  },
  {
    "decade": 1860,
    "baptism": 159,
    "marriage": 35,
    "death": 122
  },
  {
    "decade": 1870,
    "baptism": 180,
    "marriage": 13,
    "death": 170
  },
  {
    "decade": 1880,
    "baptism": 129,
    "marriage": 0,
    "death": 95
  }
];

export const FULL_HOUSES: FullHouse[] = [
  {
    "houseNo": "1",
    "baptisms": 42,
    "marriages": 4,
    "deaths": 29,
    "total": 75,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1885
  },
  {
    "houseNo": "2",
    "baptisms": 20,
    "marriages": 6,
    "deaths": 24,
    "total": 50,
    "series": 3,
    "firstYear": 1800,
    "lastYear": 1885
  },
  {
    "houseNo": "3",
    "baptisms": 27,
    "marriages": 8,
    "deaths": 30,
    "total": 65,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1885
  },
  {
    "houseNo": "4",
    "baptisms": 14,
    "marriages": 3,
    "deaths": 23,
    "total": 40,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1884
  },
  {
    "houseNo": "5",
    "baptisms": 26,
    "marriages": 2,
    "deaths": 23,
    "total": 51,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1885
  },
  {
    "houseNo": "6",
    "baptisms": 41,
    "marriages": 7,
    "deaths": 26,
    "total": 74,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1881
  },
  {
    "houseNo": "7",
    "baptisms": 20,
    "marriages": 8,
    "deaths": 19,
    "total": 47,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1883
  },
  {
    "houseNo": "8",
    "baptisms": 27,
    "marriages": 13,
    "deaths": 23,
    "total": 63,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1884
  },
  {
    "houseNo": "9",
    "baptisms": 32,
    "marriages": 3,
    "deaths": 23,
    "total": 58,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1885
  },
  {
    "houseNo": "10",
    "baptisms": 29,
    "marriages": 6,
    "deaths": 25,
    "total": 60,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1882
  },
  {
    "houseNo": "11",
    "baptisms": 28,
    "marriages": 7,
    "deaths": 27,
    "total": 62,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1885
  },
  {
    "houseNo": "12",
    "baptisms": 20,
    "marriages": 4,
    "deaths": 16,
    "total": 40,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1877
  },
  {
    "houseNo": "13",
    "baptisms": 25,
    "marriages": 4,
    "deaths": 25,
    "total": 54,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1885
  },
  {
    "houseNo": "14",
    "baptisms": 21,
    "marriages": 3,
    "deaths": 21,
    "total": 45,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1881
  },
  {
    "houseNo": "15",
    "baptisms": 16,
    "marriages": 2,
    "deaths": 11,
    "total": 29,
    "series": 3,
    "firstYear": 1799,
    "lastYear": 1882
  },
  {
    "houseNo": "16",
    "baptisms": 14,
    "marriages": 2,
    "deaths": 15,
    "total": 31,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1885
  },
  {
    "houseNo": "17",
    "baptisms": 17,
    "marriages": 7,
    "deaths": 17,
    "total": 41,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1885
  },
  {
    "houseNo": "18",
    "baptisms": 37,
    "marriages": 4,
    "deaths": 27,
    "total": 68,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1880
  },
  {
    "houseNo": "19",
    "baptisms": 32,
    "marriages": 6,
    "deaths": 30,
    "total": 68,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1883
  },
  {
    "houseNo": "20",
    "baptisms": 38,
    "marriages": 8,
    "deaths": 30,
    "total": 76,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1884
  },
  {
    "houseNo": "21",
    "baptisms": 23,
    "marriages": 5,
    "deaths": 22,
    "total": 50,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1885
  },
  {
    "houseNo": "22",
    "baptisms": 27,
    "marriages": 11,
    "deaths": 14,
    "total": 52,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1884
  },
  {
    "houseNo": "23",
    "baptisms": 24,
    "marriages": 4,
    "deaths": 18,
    "total": 46,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1873
  },
  {
    "houseNo": "24",
    "baptisms": 56,
    "marriages": 6,
    "deaths": 40,
    "total": 102,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1885
  },
  {
    "houseNo": "25",
    "baptisms": 14,
    "marriages": 3,
    "deaths": 9,
    "total": 26,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1879
  },
  {
    "houseNo": "26",
    "baptisms": 30,
    "marriages": 7,
    "deaths": 27,
    "total": 64,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1876
  },
  {
    "houseNo": "27",
    "baptisms": 12,
    "marriages": 6,
    "deaths": 15,
    "total": 33,
    "series": 3,
    "firstYear": 1799,
    "lastYear": 1884
  },
  {
    "houseNo": "28",
    "baptisms": 34,
    "marriages": 9,
    "deaths": 42,
    "total": 85,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1885
  },
  {
    "houseNo": "29",
    "baptisms": 32,
    "marriages": 10,
    "deaths": 27,
    "total": 69,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1883
  },
  {
    "houseNo": "30",
    "baptisms": 16,
    "marriages": 5,
    "deaths": 18,
    "total": 39,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1878
  },
  {
    "houseNo": "31",
    "baptisms": 23,
    "marriages": 3,
    "deaths": 19,
    "total": 45,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1885
  },
  {
    "houseNo": "32",
    "baptisms": 16,
    "marriages": 4,
    "deaths": 16,
    "total": 36,
    "series": 3,
    "firstYear": 1799,
    "lastYear": 1884
  },
  {
    "houseNo": "33",
    "baptisms": 22,
    "marriages": 3,
    "deaths": 24,
    "total": 49,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1880
  },
  {
    "houseNo": "34",
    "baptisms": 28,
    "marriages": 12,
    "deaths": 34,
    "total": 74,
    "series": 3,
    "firstYear": 1803,
    "lastYear": 1882
  },
  {
    "houseNo": "35",
    "baptisms": 27,
    "marriages": 8,
    "deaths": 16,
    "total": 51,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1885
  },
  {
    "houseNo": "36",
    "baptisms": 21,
    "marriages": 9,
    "deaths": 22,
    "total": 52,
    "series": 3,
    "firstYear": 1801,
    "lastYear": 1884
  },
  {
    "houseNo": "37",
    "baptisms": 29,
    "marriages": 4,
    "deaths": 25,
    "total": 58,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1884
  },
  {
    "houseNo": "38",
    "baptisms": 19,
    "marriages": 2,
    "deaths": 9,
    "total": 30,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1881
  },
  {
    "houseNo": "39",
    "baptisms": 16,
    "marriages": 4,
    "deaths": 13,
    "total": 33,
    "series": 3,
    "firstYear": 1801,
    "lastYear": 1876
  },
  {
    "houseNo": "40",
    "baptisms": 23,
    "marriages": 1,
    "deaths": 18,
    "total": 42,
    "series": 3,
    "firstYear": 1801,
    "lastYear": 1882
  },
  {
    "houseNo": "41",
    "baptisms": 19,
    "marriages": 3,
    "deaths": 18,
    "total": 40,
    "series": 3,
    "firstYear": 1812,
    "lastYear": 1882
  },
  {
    "houseNo": "42",
    "baptisms": 21,
    "marriages": 4,
    "deaths": 14,
    "total": 39,
    "series": 3,
    "firstYear": 1799,
    "lastYear": 1885
  },
  {
    "houseNo": "43",
    "baptisms": 18,
    "marriages": 3,
    "deaths": 12,
    "total": 33,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1884
  },
  {
    "houseNo": "44",
    "baptisms": 24,
    "marriages": 6,
    "deaths": 23,
    "total": 53,
    "series": 3,
    "firstYear": 1803,
    "lastYear": 1879
  },
  {
    "houseNo": "45",
    "baptisms": 15,
    "marriages": 4,
    "deaths": 14,
    "total": 33,
    "series": 3,
    "firstYear": 1806,
    "lastYear": 1882
  },
  {
    "houseNo": "46",
    "baptisms": 17,
    "marriages": 4,
    "deaths": 12,
    "total": 33,
    "series": 3,
    "firstYear": 1805,
    "lastYear": 1884
  },
  {
    "houseNo": "47",
    "baptisms": 14,
    "marriages": 3,
    "deaths": 15,
    "total": 32,
    "series": 3,
    "firstYear": 1809,
    "lastYear": 1885
  },
  {
    "houseNo": "48",
    "baptisms": 27,
    "marriages": 4,
    "deaths": 21,
    "total": 52,
    "series": 3,
    "firstYear": 1809,
    "lastYear": 1878
  },
  {
    "houseNo": "49",
    "baptisms": 27,
    "marriages": 3,
    "deaths": 22,
    "total": 52,
    "series": 3,
    "firstYear": 1811,
    "lastYear": 1884
  },
  {
    "houseNo": "50",
    "baptisms": 20,
    "marriages": 5,
    "deaths": 16,
    "total": 41,
    "series": 3,
    "firstYear": 1807,
    "lastYear": 1882
  },
  {
    "houseNo": "51",
    "baptisms": 22,
    "marriages": 2,
    "deaths": 15,
    "total": 39,
    "series": 3,
    "firstYear": 1810,
    "lastYear": 1884
  },
  {
    "houseNo": "52",
    "baptisms": 12,
    "marriages": 5,
    "deaths": 14,
    "total": 31,
    "series": 3,
    "firstYear": 1807,
    "lastYear": 1873
  },
  {
    "houseNo": "53",
    "baptisms": 18,
    "marriages": 3,
    "deaths": 16,
    "total": 37,
    "series": 3,
    "firstYear": 1811,
    "lastYear": 1885
  },
  {
    "houseNo": "54",
    "baptisms": 16,
    "marriages": 0,
    "deaths": 12,
    "total": 28,
    "series": 2,
    "firstYear": 1806,
    "lastYear": 1885
  },
  {
    "houseNo": "55",
    "baptisms": 11,
    "marriages": 1,
    "deaths": 7,
    "total": 19,
    "series": 3,
    "firstYear": 1806,
    "lastYear": 1885
  },
  {
    "houseNo": "56",
    "baptisms": 8,
    "marriages": 4,
    "deaths": 9,
    "total": 21,
    "series": 3,
    "firstYear": 1816,
    "lastYear": 1884
  },
  {
    "houseNo": "57",
    "baptisms": 12,
    "marriages": 1,
    "deaths": 11,
    "total": 24,
    "series": 3,
    "firstYear": 1810,
    "lastYear": 1884
  },
  {
    "houseNo": "58",
    "baptisms": 16,
    "marriages": 0,
    "deaths": 10,
    "total": 26,
    "series": 2,
    "firstYear": 1811,
    "lastYear": 1885
  },
  {
    "houseNo": "59",
    "baptisms": 7,
    "marriages": 0,
    "deaths": 6,
    "total": 13,
    "series": 2,
    "firstYear": 1811,
    "lastYear": 1883
  },
  {
    "houseNo": "60",
    "baptisms": 22,
    "marriages": 6,
    "deaths": 20,
    "total": 48,
    "series": 3,
    "firstYear": 1816,
    "lastYear": 1881
  },
  {
    "houseNo": "61",
    "baptisms": 7,
    "marriages": 3,
    "deaths": 11,
    "total": 21,
    "series": 3,
    "firstYear": 1828,
    "lastYear": 1885
  },
  {
    "houseNo": "62",
    "baptisms": 20,
    "marriages": 3,
    "deaths": 16,
    "total": 39,
    "series": 3,
    "firstYear": 1809,
    "lastYear": 1885
  },
  {
    "houseNo": "63",
    "baptisms": 14,
    "marriages": 8,
    "deaths": 18,
    "total": 40,
    "series": 3,
    "firstYear": 1815,
    "lastYear": 1885
  },
  {
    "houseNo": "64",
    "baptisms": 18,
    "marriages": 5,
    "deaths": 15,
    "total": 38,
    "series": 3,
    "firstYear": 1818,
    "lastYear": 1884
  },
  {
    "houseNo": "65",
    "baptisms": 16,
    "marriages": 3,
    "deaths": 15,
    "total": 34,
    "series": 3,
    "firstYear": 1819,
    "lastYear": 1885
  },
  {
    "houseNo": "66",
    "baptisms": 14,
    "marriages": 2,
    "deaths": 17,
    "total": 33,
    "series": 3,
    "firstYear": 1818,
    "lastYear": 1878
  },
  {
    "houseNo": "67",
    "baptisms": 25,
    "marriages": 7,
    "deaths": 10,
    "total": 42,
    "series": 3,
    "firstYear": 1821,
    "lastYear": 1878
  },
  {
    "houseNo": "68",
    "baptisms": 21,
    "marriages": 2,
    "deaths": 18,
    "total": 41,
    "series": 3,
    "firstYear": 1819,
    "lastYear": 1885
  },
  {
    "houseNo": "69",
    "baptisms": 9,
    "marriages": 0,
    "deaths": 5,
    "total": 14,
    "series": 2,
    "firstYear": 1849,
    "lastYear": 1884
  },
  {
    "houseNo": "70",
    "baptisms": 10,
    "marriages": 2,
    "deaths": 12,
    "total": 24,
    "series": 3,
    "firstYear": 1822,
    "lastYear": 1883
  },
  {
    "houseNo": "71",
    "baptisms": 11,
    "marriages": 1,
    "deaths": 4,
    "total": 16,
    "series": 3,
    "firstYear": 1820,
    "lastYear": 1885
  },
  {
    "houseNo": "72",
    "baptisms": 16,
    "marriages": 1,
    "deaths": 10,
    "total": 27,
    "series": 3,
    "firstYear": 1819,
    "lastYear": 1879
  },
  {
    "houseNo": "73",
    "baptisms": 8,
    "marriages": 2,
    "deaths": 6,
    "total": 16,
    "series": 3,
    "firstYear": 1836,
    "lastYear": 1885
  },
  {
    "houseNo": "74",
    "baptisms": 10,
    "marriages": 3,
    "deaths": 5,
    "total": 18,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1882
  },
  {
    "houseNo": "75",
    "baptisms": 1,
    "marriages": 3,
    "deaths": 3,
    "total": 7,
    "series": 3,
    "firstYear": 1843,
    "lastYear": 1885
  },
  {
    "houseNo": "76",
    "baptisms": 0,
    "marriages": 0,
    "deaths": 2,
    "total": 2,
    "series": 1,
    "firstYear": 1859,
    "lastYear": 1884
  },
  {
    "houseNo": "77",
    "baptisms": 4,
    "marriages": 0,
    "deaths": 1,
    "total": 5,
    "series": 2,
    "firstYear": 1878,
    "lastYear": 1885
  },
  {
    "houseNo": "78",
    "baptisms": 3,
    "marriages": 0,
    "deaths": 3,
    "total": 6,
    "series": 2,
    "firstYear": 1848,
    "lastYear": 1884
  },
  {
    "houseNo": "79",
    "baptisms": 1,
    "marriages": 0,
    "deaths": 1,
    "total": 2,
    "series": 2,
    "firstYear": 1841,
    "lastYear": 1857
  },
  {
    "houseNo": "80",
    "baptisms": 1,
    "marriages": 0,
    "deaths": 0,
    "total": 1,
    "series": 1,
    "firstYear": 1856,
    "lastYear": 1856
  },
  {
    "houseNo": "83",
    "baptisms": 1,
    "marriages": 0,
    "deaths": 0,
    "total": 1,
    "series": 1,
    "firstYear": 1850,
    "lastYear": 1850
  },
  {
    "houseNo": "88",
    "baptisms": 1,
    "marriages": 0,
    "deaths": 0,
    "total": 1,
    "series": 1,
    "firstYear": 1846,
    "lastYear": 1846
  }
];

export interface FullSurname { surname: string; count: number; from: number; to: number }

export const FULL_SURNAMES_DEATH: FullSurname[] = [
  {
    "surname": "Pezdirc",
    "count": 71,
    "from": 1799,
    "to": 1883
  },
  {
    "surname": "Brinz",
    "count": 56,
    "from": 1799,
    "to": 1867
  },
  {
    "surname": "Krishan",
    "count": 48,
    "from": 1798,
    "to": 1846
  },
  {
    "surname": "Filak",
    "count": 27,
    "from": 1798,
    "to": 1878
  },
  {
    "surname": "Pesdirz",
    "count": 25,
    "from": 1815,
    "to": 1841
  },
  {
    "surname": "Pedvirz",
    "count": 24,
    "from": 1842,
    "to": 1855
  },
  {
    "surname": "Shimiz",
    "count": 22,
    "from": 1831,
    "to": 1845
  },
  {
    "surname": "Jakofzhizh",
    "count": 18,
    "from": 1824,
    "to": 1847
  },
  {
    "surname": "Klobučar",
    "count": 17,
    "from": 1861,
    "to": 1884
  },
  {
    "surname": "Klobushar",
    "count": 12,
    "from": 1823,
    "to": 1835
  },
  {
    "surname": "Križan",
    "count": 12,
    "from": 1857,
    "to": 1874
  },
  {
    "surname": "Simec",
    "count": 12,
    "from": 1878,
    "to": 1885
  },
  {
    "surname": "Brine",
    "count": 11,
    "from": 1873,
    "to": 1876
  },
  {
    "surname": "Krizan",
    "count": 11,
    "from": 1878,
    "to": 1885
  },
  {
    "surname": "Shimez",
    "count": 11,
    "from": 1799,
    "to": 1831
  },
  {
    "surname": "Strauss",
    "count": 11,
    "from": 1816,
    "to": 1836
  },
  {
    "surname": "Milek",
    "count": 10,
    "from": 1828,
    "to": 1884
  },
  {
    "surname": "Millek",
    "count": 10,
    "from": 1801,
    "to": 1874
  },
  {
    "surname": "Stukler",
    "count": 10,
    "from": 1836,
    "to": 1885
  },
  {
    "surname": "Krischan",
    "count": 8,
    "from": 1809,
    "to": 1831
  },
  {
    "surname": "Fillak",
    "count": 6,
    "from": 1803,
    "to": 1825
  },
  {
    "surname": "Jakovich",
    "count": 6,
    "from": 1806,
    "to": 1807
  },
  {
    "surname": "Klobuzhar",
    "count": 6,
    "from": 1841,
    "to": 1849
  },
  {
    "surname": "Krall",
    "count": 6,
    "from": 1806,
    "to": 1841
  },
  {
    "surname": "Poshek",
    "count": 6,
    "from": 1825,
    "to": 1836
  },
  {
    "surname": "Peddirz",
    "count": 5,
    "from": 1827,
    "to": 1835
  },
  {
    "surname": "Princ",
    "count": 5,
    "from": 1881,
    "to": 1885
  },
  {
    "surname": "Schimez",
    "count": 5,
    "from": 1798,
    "to": 1817
  },
  {
    "surname": "Shunizh",
    "count": 5,
    "from": 1831,
    "to": 1843
  },
  {
    "surname": "Strucelj",
    "count": 5,
    "from": 1872,
    "to": 1881
  },
  {
    "surname": "Jakofschitsch",
    "count": 4,
    "from": 1812,
    "to": 1820
  },
  {
    "surname": "Kambič",
    "count": 4,
    "from": 1874,
    "to": 1881
  },
  {
    "surname": "Kral",
    "count": 4,
    "from": 1806,
    "to": 1840
  },
  {
    "surname": "Kralj",
    "count": 4,
    "from": 1827,
    "to": 1881
  },
  {
    "surname": "Krisan",
    "count": 4,
    "from": 1801,
    "to": 1808
  },
  {
    "surname": "Loparz",
    "count": 4,
    "from": 1831,
    "to": 1833
  },
  {
    "surname": "Papič",
    "count": 4,
    "from": 1885,
    "to": 1885
  },
  {
    "surname": "Petriz",
    "count": 4,
    "from": 1840,
    "to": 1843
  },
  {
    "surname": "Pezek",
    "count": 4,
    "from": 1881,
    "to": 1885
  },
  {
    "surname": "Urh",
    "count": 4,
    "from": 1882,
    "to": 1885
  },
  {
    "surname": "Wurich",
    "count": 4,
    "from": 1814,
    "to": 1826
  },
  {
    "surname": "Zeljko",
    "count": 4,
    "from": 1878,
    "to": 1882
  },
  {
    "surname": "Brulla",
    "count": 3,
    "from": 1801,
    "to": 1817
  },
  {
    "surname": "Dehlig",
    "count": 3,
    "from": 1832,
    "to": 1833
  },
  {
    "surname": "Jakofschich",
    "count": 3,
    "from": 1801,
    "to": 1808
  },
  {
    "surname": "Kure",
    "count": 3,
    "from": 1880,
    "to": 1884
  },
  {
    "surname": "Kurre",
    "count": 3,
    "from": 1826,
    "to": 1831
  },
  {
    "surname": "Kusic",
    "count": 3,
    "from": 1882,
    "to": 1885
  },
  {
    "surname": "Lukinitsch",
    "count": 3,
    "from": 1809,
    "to": 1812
  },
  {
    "surname": "Malleschitsch",
    "count": 3,
    "from": 1810,
    "to": 1821
  },
  {
    "surname": "Maloshizh",
    "count": 3,
    "from": 1839,
    "to": 1845
  },
  {
    "surname": "Novak",
    "count": 3,
    "from": 1834,
    "to": 1880
  },
  {
    "surname": "otrok]",
    "count": 3,
    "from": 1878,
    "to": 1884
  },
  {
    "surname": "Schimetz",
    "count": 3,
    "from": 1806,
    "to": 1809
  },
  {
    "surname": "Shelko",
    "count": 3,
    "from": 1827,
    "to": 1828
  },
  {
    "surname": "Shimz",
    "count": 3,
    "from": 1824,
    "to": 1825
  },
  {
    "surname": "Shunitsch",
    "count": 3,
    "from": 1814,
    "to": 1821
  },
  {
    "surname": "Urih",
    "count": 3,
    "from": 1824,
    "to": 1835
  },
  {
    "surname": "Bordarič",
    "count": 2,
    "from": 1883,
    "to": 1884
  },
  {
    "surname": "Brintz",
    "count": 2,
    "from": 1802,
    "to": 1803
  },
  {
    "surname": "Dohligt",
    "count": 2,
    "from": 1832,
    "to": 1834
  },
  {
    "surname": "Dragač",
    "count": 2,
    "from": 1857,
    "to": 1859
  },
  {
    "surname": "Dragoš",
    "count": 2,
    "from": 1884,
    "to": 1885
  },
  {
    "surname": "Grivſin",
    "count": 2,
    "from": 1800,
    "to": 1801
  },
  {
    "surname": "Hlebez",
    "count": 2,
    "from": 1824,
    "to": 1826
  },
  {
    "surname": "Hunich",
    "count": 2,
    "from": 1807,
    "to": 1807
  },
  {
    "surname": "Jakoftschitsch",
    "count": 2,
    "from": 1816,
    "to": 1822
  },
  {
    "surname": "Jakouschitsch",
    "count": 2,
    "from": 1811,
    "to": 1811
  },
  {
    "surname": "Keishan",
    "count": 2,
    "from": 1813,
    "to": 1814
  },
  {
    "surname": "Klebec",
    "count": 2,
    "from": 1880,
    "to": 1881
  },
  {
    "surname": "Klobuchar",
    "count": 2,
    "from": 1806,
    "to": 1811
  },
  {
    "surname": "Kramer",
    "count": 2,
    "from": 1831,
    "to": 1831
  },
  {
    "surname": "Laissen",
    "count": 2,
    "from": 1826,
    "to": 1827
  },
  {
    "surname": "Lipanizh",
    "count": 2,
    "from": 1823,
    "to": 1825
  },
  {
    "surname": "Logar",
    "count": 2,
    "from": 1881,
    "to": 1883
  },
  {
    "surname": "Lukanitsch",
    "count": 2,
    "from": 1802,
    "to": 1818
  },
  {
    "surname": "Lukinich",
    "count": 2,
    "from": 1798,
    "to": 1806
  },
  {
    "surname": "Milich",
    "count": 2,
    "from": 1839,
    "to": 1840
  },
  {
    "surname": "Millik",
    "count": 2,
    "from": 1800,
    "to": 1816
  },
  {
    "surname": "Paderz",
    "count": 2,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Pebriz",
    "count": 2,
    "from": 1833,
    "to": 1833
  },
  {
    "surname": "Philak",
    "count": 2,
    "from": 1818,
    "to": 1819
  },
  {
    "surname": "Poseg",
    "count": 2,
    "from": 1806,
    "to": 1806
  },
  {
    "surname": "Posheg",
    "count": 2,
    "from": 1812,
    "to": 1813
  },
  {
    "surname": "Pozderz",
    "count": 2,
    "from": 1802,
    "to": 1806
  },
  {
    "surname": "Požek",
    "count": 2,
    "from": 1873,
    "to": 1873
  },
  {
    "surname": "Poſseg",
    "count": 2,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Schunitsch",
    "count": 2,
    "from": 1816,
    "to": 1817
  },
  {
    "surname": "Selko",
    "count": 2,
    "from": 1820,
    "to": 1820
  },
  {
    "surname": "Shimaz",
    "count": 2,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Simez",
    "count": 2,
    "from": 1798,
    "to": 1801
  },
  {
    "surname": "Straus",
    "count": 2,
    "from": 1801,
    "to": 1879
  },
  {
    "surname": "Urich",
    "count": 2,
    "from": 1826,
    "to": 1829
  },
  {
    "surname": "Vurich",
    "count": 2,
    "from": 1806,
    "to": 1808
  },
  {
    "surname": "Zunic",
    "count": 2,
    "from": 1874,
    "to": 1875
  },
  {
    "surname": "Aleſſich",
    "count": 1,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Alle-",
    "count": 1,
    "from": 1842,
    "to": 1842
  },
  {
    "surname": "Allez",
    "count": 1,
    "from": 1843,
    "to": 1843
  },
  {
    "surname": "Angizh",
    "count": 1,
    "from": 1842,
    "to": 1842
  },
  {
    "surname": "Augel",
    "count": 1,
    "from": 1834,
    "to": 1834
  },
  {
    "surname": "Bederz",
    "count": 1,
    "from": 1797,
    "to": 1797
  },
  {
    "surname": "Beula",
    "count": 1,
    "from": 1842,
    "to": 1842
  },
  {
    "surname": "Boscheg",
    "count": 1,
    "from": 1809,
    "to": 1809
  },
  {
    "surname": "Bralle",
    "count": 1,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Brinza",
    "count": 1,
    "from": 1844,
    "to": 1844
  },
  {
    "surname": "Bruella",
    "count": 1,
    "from": 1841,
    "to": 1841
  },
  {
    "surname": "Brulia",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Burghard",
    "count": 1,
    "from": 1833,
    "to": 1833
  },
  {
    "surname": "Burghart",
    "count": 1,
    "from": 1818,
    "to": 1818
  },
  {
    "surname": "Butala",
    "count": 1,
    "from": 1825,
    "to": 1825
  },
  {
    "surname": "Chitleg",
    "count": 1,
    "from": 1810,
    "to": 1810
  },
  {
    "surname": "Dehligl",
    "count": 1,
    "from": 1830,
    "to": 1830
  },
  {
    "surname": "Dehlitsch",
    "count": 1,
    "from": 1814,
    "to": 1814
  },
  {
    "surname": "Deithlbich",
    "count": 1,
    "from": 1817,
    "to": 1817
  },
  {
    "surname": "Deklarh",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Desditz",
    "count": 1,
    "from": 1809,
    "to": 1809
  },
  {
    "surname": "dete",
    "count": 1,
    "from": 1826,
    "to": 1826
  },
  {
    "surname": "Dohlitsch",
    "count": 1,
    "from": 1843,
    "to": 1843
  },
  {
    "surname": "Dozhkovitsch",
    "count": 1,
    "from": 1813,
    "to": 1813
  },
  {
    "surname": "Dragos",
    "count": 1,
    "from": 1877,
    "to": 1877
  },
  {
    "surname": "Dragosh",
    "count": 1,
    "from": 1817,
    "to": 1817
  },
  {
    "surname": "Dragoshe",
    "count": 1,
    "from": 1840,
    "to": 1840
  },
  {
    "surname": "Drinez",
    "count": 1,
    "from": 1797,
    "to": 1797
  },
  {
    "surname": "Febiak",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Feliak",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Fellak",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Fesdiz",
    "count": 1,
    "from": 1810,
    "to": 1810
  },
  {
    "surname": "Flok",
    "count": 1,
    "from": 1830,
    "to": 1830
  },
  {
    "surname": "Fring",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Gabrijan",
    "count": 1,
    "from": 1880,
    "to": 1880
  },
  {
    "surname": "Galatia",
    "count": 1,
    "from": 1809,
    "to": 1809
  },
  {
    "surname": "Gallovez",
    "count": 1,
    "from": 1816,
    "to": 1816
  },
  {
    "surname": "Gluzizh",
    "count": 1,
    "from": 1841,
    "to": 1841
  },
  {
    "surname": "Handlinger",
    "count": 1,
    "from": 1828,
    "to": 1828
  },
  {
    "surname": "Hlebaz",
    "count": 1,
    "from": 1817,
    "to": 1817
  },
  {
    "surname": "Hobuzhan",
    "count": 1,
    "from": 1839,
    "to": 1839
  },
  {
    "surname": "Holzel",
    "count": 1,
    "from": 1832,
    "to": 1832
  },
  {
    "surname": "Hrassizh",
    "count": 1,
    "from": 1838,
    "to": 1838
  },
  {
    "surname": "Huszizh",
    "count": 1,
    "from": 1825,
    "to": 1825
  },
  {
    "surname": "Imbischitsch",
    "count": 1,
    "from": 1826,
    "to": 1826
  },
  {
    "surname": "imena]",
    "count": 1,
    "from": 1819,
    "to": 1819
  },
  {
    "surname": "Jachlitsch",
    "count": 1,
    "from": 1810,
    "to": 1810
  },
  {
    "surname": "Jakofshizh",
    "count": 1,
    "from": 1829,
    "to": 1829
  },
  {
    "surname": "Jakofzhich",
    "count": 1,
    "from": 1804,
    "to": 1804
  },
  {
    "surname": "Jakovzhizh",
    "count": 1,
    "from": 1823,
    "to": 1823
  },
  {
    "surname": "Janeshizh",
    "count": 1,
    "from": 1835,
    "to": 1835
  },
  {
    "surname": "Jankel",
    "count": 1,
    "from": 1821,
    "to": 1821
  },
  {
    "surname": "Jerman",
    "count": 1,
    "from": 1800,
    "to": 1800
  },
  {
    "surname": "Johanna",
    "count": 1,
    "from": 1843,
    "to": 1843
  },
  {
    "surname": "Joschek",
    "count": 1,
    "from": 1826,
    "to": 1826
  },
  {
    "surname": "Kadishar",
    "count": 1,
    "from": 1835,
    "to": 1835
  },
  {
    "surname": "Kambisch",
    "count": 1,
    "from": 1808,
    "to": 1808
  },
  {
    "surname": "Kambitsch",
    "count": 1,
    "from": 1811,
    "to": 1811
  },
  {
    "surname": "Kambizh",
    "count": 1,
    "from": 1834,
    "to": 1834
  },
  {
    "surname": "Kass",
    "count": 1,
    "from": 1806,
    "to": 1806
  },
  {
    "surname": "Klemenič",
    "count": 1,
    "from": 1883,
    "to": 1883
  },
  {
    "surname": "Klepaz",
    "count": 1,
    "from": 1807,
    "to": 1807
  },
  {
    "surname": "Klepec",
    "count": 1,
    "from": 1864,
    "to": 1864
  },
  {
    "surname": "Klobutshar",
    "count": 1,
    "from": 1818,
    "to": 1818
  },
  {
    "surname": "Koll",
    "count": 1,
    "from": 1834,
    "to": 1834
  },
  {
    "surname": "Kraal",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Krajl",
    "count": 1,
    "from": 1825,
    "to": 1825
  },
  {
    "surname": "Krinirſk",
    "count": 1,
    "from": 1803,
    "to": 1803
  },
  {
    "surname": "Krischam",
    "count": 1,
    "from": 1822,
    "to": 1822
  },
  {
    "surname": "Krischann",
    "count": 1,
    "from": 1809,
    "to": 1809
  },
  {
    "surname": "Krishana",
    "count": 1,
    "from": 1838,
    "to": 1838
  },
  {
    "surname": "Krissan",
    "count": 1,
    "from": 1800,
    "to": 1800
  },
  {
    "surname": "Krissann",
    "count": 1,
    "from": 1822,
    "to": 1822
  },
  {
    "surname": "Kristian",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Krisſan",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Kriſchan",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Kukar",
    "count": 1,
    "from": 1880,
    "to": 1880
  },
  {
    "surname": "Kušič",
    "count": 1,
    "from": 1881,
    "to": 1881
  },
  {
    "surname": "Loporoz",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Lozar",
    "count": 1,
    "from": 1878,
    "to": 1878
  },
  {
    "surname": "Lubinitz",
    "count": 1,
    "from": 1812,
    "to": 1812
  },
  {
    "surname": "Lukanizh",
    "count": 1,
    "from": 1842,
    "to": 1842
  },
  {
    "surname": "Lukanič",
    "count": 1,
    "from": 1876,
    "to": 1876
  },
  {
    "surname": "Lukinigh",
    "count": 1,
    "from": 1833,
    "to": 1833
  },
  {
    "surname": "Lukinizh",
    "count": 1,
    "from": 1831,
    "to": 1831
  },
  {
    "surname": "Luxenitsch",
    "count": 1,
    "from": 1809,
    "to": 1809
  },
  {
    "surname": "Maleshizh",
    "count": 1,
    "from": 1834,
    "to": 1834
  },
  {
    "surname": "Malesitsch",
    "count": 1,
    "from": 1800,
    "to": 1800
  },
  {
    "surname": "Maletsh",
    "count": 1,
    "from": 1800,
    "to": 1800
  },
  {
    "surname": "Malezhizh",
    "count": 1,
    "from": 1833,
    "to": 1833
  },
  {
    "surname": "Maleſich",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Malleshitsch",
    "count": 1,
    "from": 1819,
    "to": 1819
  },
  {
    "surname": "Math",
    "count": 1,
    "from": 1845,
    "to": 1845
  },
  {
    "surname": "Matuziz",
    "count": 1,
    "from": 1837,
    "to": 1837
  },
  {
    "surname": "Mavrin",
    "count": 1,
    "from": 1882,
    "to": 1882
  },
  {
    "surname": "Mavrovigh",
    "count": 1,
    "from": 1838,
    "to": 1838
  },
  {
    "surname": "Mernukitsch",
    "count": 1,
    "from": 1826,
    "to": 1826
  },
  {
    "surname": "Michala",
    "count": 1,
    "from": 1848,
    "to": 1848
  },
  {
    "surname": "Milik",
    "count": 1,
    "from": 1834,
    "to": 1834
  },
  {
    "surname": "Milley",
    "count": 1,
    "from": 1819,
    "to": 1819
  },
  {
    "surname": "Millig",
    "count": 1,
    "from": 1805,
    "to": 1805
  },
  {
    "surname": "Miszing",
    "count": 1,
    "from": 1840,
    "to": 1840
  },
  {
    "surname": "Mraoving",
    "count": 1,
    "from": 1834,
    "to": 1834
  },
  {
    "surname": "Muc",
    "count": 1,
    "from": 1878,
    "to": 1878
  },
  {
    "surname": "Mullig",
    "count": 1,
    "from": 1818,
    "to": 1818
  },
  {
    "surname": "Musizh",
    "count": 1,
    "from": 1844,
    "to": 1844
  },
  {
    "surname": "Orh",
    "count": 1,
    "from": 1841,
    "to": 1841
  },
  {
    "surname": "Pahor",
    "count": 1,
    "from": 1809,
    "to": 1809
  },
  {
    "surname": "Pakshek",
    "count": 1,
    "from": 1842,
    "to": 1842
  },
  {
    "surname": "Pedirz",
    "count": 1,
    "from": 1830,
    "to": 1830
  },
  {
    "surname": "Pehlitz",
    "count": 1,
    "from": 1805,
    "to": 1805
  },
  {
    "surname": "Pehlizh",
    "count": 1,
    "from": 1841,
    "to": 1841
  },
  {
    "surname": "Perdirz",
    "count": 1,
    "from": 1836,
    "to": 1836
  },
  {
    "surname": "Pesdirza",
    "count": 1,
    "from": 1839,
    "to": 1839
  },
  {
    "surname": "Pesdriz",
    "count": 1,
    "from": 1834,
    "to": 1834
  },
  {
    "surname": "Petshek",
    "count": 1,
    "from": 1841,
    "to": 1841
  },
  {
    "surname": "Pilla",
    "count": 1,
    "from": 1819,
    "to": 1819
  },
  {
    "surname": "Pirshnizka",
    "count": 1,
    "from": 1844,
    "to": 1844
  },
  {
    "surname": "Plušič",
    "count": 1,
    "from": 1881,
    "to": 1881
  },
  {
    "surname": "Popizh",
    "count": 1,
    "from": 1834,
    "to": 1834
  },
  {
    "surname": "Posalle",
    "count": 1,
    "from": 1856,
    "to": 1856
  },
  {
    "surname": "Poscheg",
    "count": 1,
    "from": 1804,
    "to": 1804
  },
  {
    "surname": "Posegh",
    "count": 1,
    "from": 1807,
    "to": 1807
  },
  {
    "surname": "Pozderoz",
    "count": 1,
    "from": 1806,
    "to": 1806
  },
  {
    "surname": "Rinn",
    "count": 1,
    "from": 1826,
    "to": 1826
  },
  {
    "surname": "Rush",
    "count": 1,
    "from": 1840,
    "to": 1840
  },
  {
    "surname": "Rushe",
    "count": 1,
    "from": 1843,
    "to": 1843
  },
  {
    "surname": "Russ",
    "count": 1,
    "from": 1820,
    "to": 1820
  },
  {
    "surname": "Sakofschitsch",
    "count": 1,
    "from": 1812,
    "to": 1812
  },
  {
    "surname": "Schimaz",
    "count": 1,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Schimegh",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Schinitz",
    "count": 1,
    "from": 1826,
    "to": 1826
  },
  {
    "surname": "Schlager",
    "count": 1,
    "from": 1809,
    "to": 1809
  },
  {
    "surname": "Shimitz",
    "count": 1,
    "from": 1819,
    "to": 1819
  },
  {
    "surname": "Shimoz",
    "count": 1,
    "from": 1832,
    "to": 1832
  },
  {
    "surname": "Shimuz",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Shunzhizh",
    "count": 1,
    "from": 1834,
    "to": 1834
  },
  {
    "surname": "Simech",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Simic",
    "count": 1,
    "from": 1878,
    "to": 1878
  },
  {
    "surname": "Simmez",
    "count": 1,
    "from": 1800,
    "to": 1800
  },
  {
    "surname": "Stenzel",
    "count": 1,
    "from": 1838,
    "to": 1838
  },
  {
    "surname": "Stotveya",
    "count": 1,
    "from": 1838,
    "to": 1838
  },
  {
    "surname": "Strausch",
    "count": 1,
    "from": 1811,
    "to": 1811
  },
  {
    "surname": "Strauß",
    "count": 1,
    "from": 1834,
    "to": 1834
  },
  {
    "surname": "Strebz",
    "count": 1,
    "from": 1803,
    "to": 1803
  },
  {
    "surname": "Suab",
    "count": 1,
    "from": 1805,
    "to": 1805
  },
  {
    "surname": "Swab",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Thomaſchiz",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Tilak",
    "count": 1,
    "from": 1833,
    "to": 1833
  },
  {
    "surname": "Tillak",
    "count": 1,
    "from": 1811,
    "to": 1811
  },
  {
    "surname": "Tomažinčič",
    "count": 1,
    "from": 1881,
    "to": 1881
  },
  {
    "surname": "Trafschich",
    "count": 1,
    "from": 1805,
    "to": 1805
  },
  {
    "surname": "Urch",
    "count": 1,
    "from": 1810,
    "to": 1810
  },
  {
    "surname": "Uurech",
    "count": 1,
    "from": 1828,
    "to": 1828
  },
  {
    "surname": "Verbitsch",
    "count": 1,
    "from": 1827,
    "to": 1827
  },
  {
    "surname": "Verbizha",
    "count": 1,
    "from": 1838,
    "to": 1838
  },
  {
    "surname": "Veseligh",
    "count": 1,
    "from": 1831,
    "to": 1831
  },
  {
    "surname": "Vich",
    "count": 1,
    "from": 1833,
    "to": 1833
  },
  {
    "surname": "Vrih",
    "count": 1,
    "from": 1830,
    "to": 1830
  },
  {
    "surname": "Vukamich",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Vurih",
    "count": 1,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Willik",
    "count": 1,
    "from": 1824,
    "to": 1824
  },
  {
    "surname": "Wältrich",
    "count": 1,
    "from": 1832,
    "to": 1832
  },
  {
    "surname": "Zhizhek",
    "count": 1,
    "from": 1840,
    "to": 1840
  },
  {
    "surname": "Zoiren",
    "count": 1,
    "from": 1841,
    "to": 1841
  },
  {
    "surname": "Zopiniſch",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "~]",
    "count": 1,
    "from": 1846,
    "to": 1846
  },
  {
    "surname": "Štrucelj",
    "count": 1,
    "from": 1862,
    "to": 1862
  }
];

export const FULL_SURNAMES_FATHER: FullSurname[] = [
  {
    "surname": "Brinc",
    "count": 99,
    "from": 1797,
    "to": 1885
  },
  {
    "surname": "Jakoščič",
    "count": 80,
    "from": 1829,
    "to": 1884
  },
  {
    "surname": "Križan",
    "count": 69,
    "from": 1797,
    "to": 1885
  },
  {
    "surname": "Klobučar",
    "count": 58,
    "from": 1802,
    "to": 1885
  },
  {
    "surname": "Filak",
    "count": 57,
    "from": 1797,
    "to": 1885
  },
  {
    "surname": "Šimec",
    "count": 54,
    "from": 1797,
    "to": 1883
  },
  {
    "surname": "Pedirz",
    "count": 51,
    "from": 1835,
    "to": 1856
  },
  {
    "surname": "Pezdirec",
    "count": 51,
    "from": 1861,
    "to": 1885
  },
  {
    "surname": "Šimic",
    "count": 34,
    "from": 1830,
    "to": 1876
  },
  {
    "surname": "Jakovčič",
    "count": 28,
    "from": 1800,
    "to": 1828
  },
  {
    "surname": "Krischan",
    "count": 27,
    "from": 1837,
    "to": 1854
  },
  {
    "surname": "Husič",
    "count": 26,
    "from": 1830,
    "to": 1880
  },
  {
    "surname": "Požek",
    "count": 25,
    "from": 1803,
    "to": 1885
  },
  {
    "surname": "Pošek",
    "count": 22,
    "from": 1829,
    "to": 1858
  },
  {
    "surname": "Milch",
    "count": 21,
    "from": 1837,
    "to": 1862
  },
  {
    "surname": "Millek",
    "count": 20,
    "from": 1797,
    "to": 1829
  },
  {
    "surname": "Pesdirz",
    "count": 20,
    "from": 1819,
    "to": 1837
  },
  {
    "surname": "Strauss",
    "count": 20,
    "from": 1817,
    "to": 1839
  },
  {
    "surname": "Pezdirc",
    "count": 19,
    "from": 1805,
    "to": 1818
  },
  {
    "surname": "Milek",
    "count": 17,
    "from": 1801,
    "to": 1884
  },
  {
    "surname": "Peček",
    "count": 16,
    "from": 1858,
    "to": 1871
  },
  {
    "surname": "Kure",
    "count": 15,
    "from": 1825,
    "to": 1884
  },
  {
    "surname": "Strucelj",
    "count": 15,
    "from": 1824,
    "to": 1882
  },
  {
    "surname": "Urh",
    "count": 15,
    "from": 1801,
    "to": 1884
  },
  {
    "surname": "Strauß",
    "count": 14,
    "from": 1849,
    "to": 1860
  },
  {
    "surname": "Urik",
    "count": 14,
    "from": 1810,
    "to": 1866
  },
  {
    "surname": "Krišan",
    "count": 13,
    "from": 1826,
    "to": 1837
  },
  {
    "surname": "Simić",
    "count": 12,
    "from": 1855,
    "to": 1865
  },
  {
    "surname": "Totter",
    "count": 12,
    "from": 1859,
    "to": 1883
  },
  {
    "surname": "Šunič",
    "count": 12,
    "from": 1804,
    "to": 1849
  },
  {
    "surname": "Perdirec",
    "count": 11,
    "from": 1858,
    "to": 1883
  },
  {
    "surname": "Želko",
    "count": 11,
    "from": 1860,
    "to": 1874
  },
  {
    "surname": "Pederz",
    "count": 9,
    "from": 1797,
    "to": 1804
  },
  {
    "surname": "Brodarič",
    "count": 8,
    "from": 1865,
    "to": 1884
  },
  {
    "surname": "Deklič",
    "count": 8,
    "from": 1830,
    "to": 1844
  },
  {
    "surname": "Malešič",
    "count": 8,
    "from": 1805,
    "to": 1859
  },
  {
    "surname": "Šimić",
    "count": 8,
    "from": 1857,
    "to": 1874
  },
  {
    "surname": "Štrucelj",
    "count": 8,
    "from": 1867,
    "to": 1875
  },
  {
    "surname": "Željko",
    "count": 8,
    "from": 1862,
    "to": 1885
  },
  {
    "surname": "Križe",
    "count": 7,
    "from": 1857,
    "to": 1883
  },
  {
    "surname": "Pefsdiertz",
    "count": 7,
    "from": 1802,
    "to": 1804
  },
  {
    "surname": "Pošeg",
    "count": 7,
    "from": 1820,
    "to": 1827
  },
  {
    "surname": "Stubler",
    "count": 7,
    "from": 1823,
    "to": 1858
  },
  {
    "surname": "Thianich",
    "count": 7,
    "from": 1836,
    "to": 1852
  },
  {
    "surname": "Vuk",
    "count": 7,
    "from": 1830,
    "to": 1846
  },
  {
    "surname": "Šelko",
    "count": 7,
    "from": 1820,
    "to": 1832
  },
  {
    "surname": "Štraus",
    "count": 7,
    "from": 1859,
    "to": 1871
  },
  {
    "surname": "Žunič",
    "count": 7,
    "from": 1859,
    "to": 1883
  },
  {
    "surname": "Brula",
    "count": 6,
    "from": 1805,
    "to": 1826
  },
  {
    "surname": "Dragoš",
    "count": 6,
    "from": 1841,
    "to": 1874
  },
  {
    "surname": "Husić",
    "count": 6,
    "from": 1868,
    "to": 1873
  },
  {
    "surname": "Kambič",
    "count": 6,
    "from": 1871,
    "to": 1882
  },
  {
    "surname": "Klebec",
    "count": 6,
    "from": 1814,
    "to": 1877
  },
  {
    "surname": "Kralj",
    "count": 6,
    "from": 1802,
    "to": 1885
  },
  {
    "surname": "Lozar",
    "count": 6,
    "from": 1873,
    "to": 1884
  },
  {
    "surname": "Ludwig",
    "count": 6,
    "from": 1846,
    "to": 1854
  },
  {
    "surname": "Straus",
    "count": 6,
    "from": 1797,
    "to": 1879
  },
  {
    "surname": "Verbičar",
    "count": 6,
    "from": 1831,
    "to": 1875
  },
  {
    "surname": "Verbiščar",
    "count": 6,
    "from": 1861,
    "to": 1872
  },
  {
    "surname": "Brinz",
    "count": 5,
    "from": 1799,
    "to": 1829
  },
  {
    "surname": "Dehlich",
    "count": 5,
    "from": 1798,
    "to": 1805
  },
  {
    "surname": "Dehlič",
    "count": 5,
    "from": 1868,
    "to": 1880
  },
  {
    "surname": "Jurajščič",
    "count": 5,
    "from": 1830,
    "to": 1855
  },
  {
    "surname": "Kral",
    "count": 5,
    "from": 1810,
    "to": 1824
  },
  {
    "surname": "Krizan",
    "count": 5,
    "from": 1858,
    "to": 1864
  },
  {
    "surname": "Kurre",
    "count": 5,
    "from": 1819,
    "to": 1831
  },
  {
    "surname": "Lirič",
    "count": 5,
    "from": 1845,
    "to": 1855
  },
  {
    "surname": "Michalič",
    "count": 5,
    "from": 1850,
    "to": 1854
  },
  {
    "surname": "Mrasing",
    "count": 5,
    "from": 1834,
    "to": 1841
  },
  {
    "surname": "Muc",
    "count": 5,
    "from": 1866,
    "to": 1876
  },
  {
    "surname": "Peddirz",
    "count": 5,
    "from": 1828,
    "to": 1838
  },
  {
    "surname": "Ruban",
    "count": 5,
    "from": 1848,
    "to": 1856
  },
  {
    "surname": "Dragos",
    "count": 4,
    "from": 1861,
    "to": 1868
  },
  {
    "surname": "Hušič",
    "count": 4,
    "from": 1822,
    "to": 1885
  },
  {
    "surname": "Kraus",
    "count": 4,
    "from": 1862,
    "to": 1865
  },
  {
    "surname": "Leparec",
    "count": 4,
    "from": 1800,
    "to": 1820
  },
  {
    "surname": "Lustik",
    "count": 4,
    "from": 1847,
    "to": 1853
  },
  {
    "surname": "Millik",
    "count": 4,
    "from": 1869,
    "to": 1872
  },
  {
    "surname": "Novak",
    "count": 4,
    "from": 1820,
    "to": 1853
  },
  {
    "surname": "Pidirz",
    "count": 4,
    "from": 1830,
    "to": 1833
  },
  {
    "surname": "Shimez",
    "count": 4,
    "from": 1797,
    "to": 1799
  },
  {
    "surname": "Verbič",
    "count": 4,
    "from": 1818,
    "to": 1827
  },
  {
    "surname": "Županič",
    "count": 4,
    "from": 1879,
    "to": 1885
  },
  {
    "surname": "Bula",
    "count": 3,
    "from": 1840,
    "to": 1845
  },
  {
    "surname": "Cvitkovič",
    "count": 3,
    "from": 1813,
    "to": 1830
  },
  {
    "surname": "Feliak",
    "count": 3,
    "from": 1800,
    "to": 1804
  },
  {
    "surname": "Hlebec",
    "count": 3,
    "from": 1880,
    "to": 1885
  },
  {
    "surname": "Krisan",
    "count": 3,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Krucel",
    "count": 3,
    "from": 1861,
    "to": 1865
  },
  {
    "surname": "Kuhar",
    "count": 3,
    "from": 1880,
    "to": 1883
  },
  {
    "surname": "Lasič",
    "count": 3,
    "from": 1880,
    "to": 1884
  },
  {
    "surname": "Loparz",
    "count": 3,
    "from": 1823,
    "to": 1831
  },
  {
    "surname": "Papič",
    "count": 3,
    "from": 1883,
    "to": 1885
  },
  {
    "surname": "Simonič",
    "count": 3,
    "from": 1847,
    "to": 1853
  },
  {
    "surname": "Tošer",
    "count": 3,
    "from": 1837,
    "to": 1845
  },
  {
    "surname": "Vurič",
    "count": 3,
    "from": 1819,
    "to": 1823
  },
  {
    "surname": "Weiß",
    "count": 3,
    "from": 1850,
    "to": 1855
  },
  {
    "surname": "Besdirz",
    "count": 2,
    "from": 1808,
    "to": 1808
  },
  {
    "surname": "Brincz",
    "count": 2,
    "from": 1798,
    "to": 1799
  },
  {
    "surname": "Fillak",
    "count": 2,
    "from": 1804,
    "to": 1829
  },
  {
    "surname": "Jaklevič",
    "count": 2,
    "from": 1863,
    "to": 1885
  },
  {
    "surname": "Jakovchich",
    "count": 2,
    "from": 1800,
    "to": 1800
  },
  {
    "surname": "Kambiž",
    "count": 2,
    "from": 1808,
    "to": 1810
  },
  {
    "surname": "Kelko",
    "count": 2,
    "from": 1835,
    "to": 1838
  },
  {
    "surname": "Krucelj",
    "count": 2,
    "from": 1864,
    "to": 1865
  },
  {
    "surname": "Kubleš",
    "count": 2,
    "from": 1838,
    "to": 1841
  },
  {
    "surname": "Leisig",
    "count": 2,
    "from": 1850,
    "to": 1852
  },
  {
    "surname": "Lukinič",
    "count": 2,
    "from": 1811,
    "to": 1813
  },
  {
    "surname": "Mihelič",
    "count": 2,
    "from": 1848,
    "to": 1858
  },
  {
    "surname": "Milih",
    "count": 2,
    "from": 1871,
    "to": 1871
  },
  {
    "surname": "Milik",
    "count": 2,
    "from": 1858,
    "to": 1868
  },
  {
    "surname": "Milič",
    "count": 2,
    "from": 1834,
    "to": 1834
  },
  {
    "surname": "Padirec",
    "count": 2,
    "from": 1857,
    "to": 1876
  },
  {
    "surname": "Paul",
    "count": 2,
    "from": 1849,
    "to": 1851
  },
  {
    "surname": "Požeg",
    "count": 2,
    "from": 1818,
    "to": 1821
  },
  {
    "surname": "Rogančič",
    "count": 2,
    "from": 1847,
    "to": 1849
  },
  {
    "surname": "Schimetz",
    "count": 2,
    "from": 1803,
    "to": 1809
  },
  {
    "surname": "Shimaz",
    "count": 2,
    "from": 1798,
    "to": 1799
  },
  {
    "surname": "Skala",
    "count": 2,
    "from": 1831,
    "to": 1850
  },
  {
    "surname": "Stipanič",
    "count": 2,
    "from": 1810,
    "to": 1813
  },
  {
    "surname": "Strucel",
    "count": 2,
    "from": 1858,
    "to": 1862
  },
  {
    "surname": "Tomašič",
    "count": 2,
    "from": 1850,
    "to": 1854
  },
  {
    "surname": "Tonc",
    "count": 2,
    "from": 1849,
    "to": 1849
  },
  {
    "surname": "Vrik",
    "count": 2,
    "from": 1831,
    "to": 1835
  },
  {
    "surname": "Šimonig",
    "count": 2,
    "from": 1842,
    "to": 1844
  },
  {
    "surname": "Šulbe",
    "count": 2,
    "from": 1848,
    "to": 1854
  },
  {
    "surname": "Žunić",
    "count": 2,
    "from": 1868,
    "to": 1875
  },
  {
    "surname": "Županić",
    "count": 2,
    "from": 1876,
    "to": 1878
  },
  {
    "surname": "Adlešič",
    "count": 1,
    "from": 1880,
    "to": 1880
  },
  {
    "surname": "Anders",
    "count": 1,
    "from": 1848,
    "to": 1848
  },
  {
    "surname": "Bala",
    "count": 1,
    "from": 1855,
    "to": 1855
  },
  {
    "surname": "Besderz",
    "count": 1,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Bosheg",
    "count": 1,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Brankal",
    "count": 1,
    "from": 1797,
    "to": 1797
  },
  {
    "surname": "Brinec",
    "count": 1,
    "from": 1885,
    "to": 1885
  },
  {
    "surname": "Brintz",
    "count": 1,
    "from": 1802,
    "to": 1802
  },
  {
    "surname": "Bull",
    "count": 1,
    "from": 1846,
    "to": 1846
  },
  {
    "surname": "Cuzinich",
    "count": 1,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Dehlić",
    "count": 1,
    "from": 1864,
    "to": 1864
  },
  {
    "surname": "Dichner",
    "count": 1,
    "from": 1822,
    "to": 1822
  },
  {
    "surname": "Drulla",
    "count": 1,
    "from": 1802,
    "to": 1802
  },
  {
    "surname": "Duttar",
    "count": 1,
    "from": 1878,
    "to": 1878
  },
  {
    "surname": "Felezh",
    "count": 1,
    "from": 1809,
    "to": 1809
  },
  {
    "surname": "Feljak",
    "count": 1,
    "from": 1803,
    "to": 1803
  },
  {
    "surname": "Filič",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Fischer",
    "count": 1,
    "from": 1828,
    "to": 1828
  },
  {
    "surname": "Fyljak",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Galathin",
    "count": 1,
    "from": 1810,
    "to": 1810
  },
  {
    "surname": "Handler",
    "count": 1,
    "from": 1827,
    "to": 1827
  },
  {
    "surname": "Hlebez",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Hudič",
    "count": 1,
    "from": 1815,
    "to": 1815
  },
  {
    "surname": "Hufič",
    "count": 1,
    "from": 1825,
    "to": 1825
  },
  {
    "surname": "Hurich",
    "count": 1,
    "from": 1808,
    "to": 1808
  },
  {
    "surname": "Hušić",
    "count": 1,
    "from": 1866,
    "to": 1866
  },
  {
    "surname": "Jaklitsch",
    "count": 1,
    "from": 1807,
    "to": 1807
  },
  {
    "surname": "Jaklić",
    "count": 1,
    "from": 1884,
    "to": 1884
  },
  {
    "surname": "Jamnik",
    "count": 1,
    "from": 1826,
    "to": 1826
  },
  {
    "surname": "Janežič",
    "count": 1,
    "from": 1853,
    "to": 1853
  },
  {
    "surname": "Jankovič",
    "count": 1,
    "from": 1812,
    "to": 1812
  },
  {
    "surname": "Janovčič",
    "count": 1,
    "from": 1828,
    "to": 1828
  },
  {
    "surname": "Jaslevich",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Jasovchich",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Jastlevich",
    "count": 1,
    "from": 1797,
    "to": 1797
  },
  {
    "surname": "Jastovshich",
    "count": 1,
    "from": 1797,
    "to": 1797
  },
  {
    "surname": "Jorgevchich",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Josefchich",
    "count": 1,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Jurajevčič",
    "count": 1,
    "from": 1804,
    "to": 1804
  },
  {
    "surname": "Jurajčič",
    "count": 1,
    "from": 1845,
    "to": 1845
  },
  {
    "surname": "Jurich",
    "count": 1,
    "from": 1797,
    "to": 1797
  },
  {
    "surname": "Juritsch",
    "count": 1,
    "from": 1800,
    "to": 1800
  },
  {
    "surname": "Jurjefčič",
    "count": 1,
    "from": 1858,
    "to": 1858
  },
  {
    "surname": "Jurojevchich",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Jutkovich",
    "count": 1,
    "from": 1797,
    "to": 1797
  },
  {
    "surname": "Klebez",
    "count": 1,
    "from": 1807,
    "to": 1807
  },
  {
    "surname": "Klebushar",
    "count": 1,
    "from": 1807,
    "to": 1807
  },
  {
    "surname": "Klebušar",
    "count": 1,
    "from": 1809,
    "to": 1809
  },
  {
    "surname": "Klepec",
    "count": 1,
    "from": 1844,
    "to": 1844
  },
  {
    "surname": "Kraal",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Kraelgel",
    "count": 1,
    "from": 1804,
    "to": 1804
  },
  {
    "surname": "Kraill",
    "count": 1,
    "from": 1812,
    "to": 1812
  },
  {
    "surname": "Krasovec",
    "count": 1,
    "from": 1882,
    "to": 1882
  },
  {
    "surname": "Krijchan",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Krishan",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Križ",
    "count": 1,
    "from": 1878,
    "to": 1878
  },
  {
    "surname": "Kukinich",
    "count": 1,
    "from": 1803,
    "to": 1803
  },
  {
    "surname": "Kune",
    "count": 1,
    "from": 1817,
    "to": 1817
  },
  {
    "surname": "Leparez",
    "count": 1,
    "from": 1797,
    "to": 1797
  },
  {
    "surname": "Lipp",
    "count": 1,
    "from": 1812,
    "to": 1812
  },
  {
    "surname": "Lobutschar",
    "count": 1,
    "from": 1804,
    "to": 1804
  },
  {
    "surname": "Lukemitch",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Lukenitsch",
    "count": 1,
    "from": 1809,
    "to": 1809
  },
  {
    "surname": "Lukenič",
    "count": 1,
    "from": 1820,
    "to": 1820
  },
  {
    "surname": "Lukinitsch",
    "count": 1,
    "from": 1806,
    "to": 1806
  },
  {
    "surname": "Luxanitsch",
    "count": 1,
    "from": 1803,
    "to": 1803
  },
  {
    "surname": "Maletich",
    "count": 1,
    "from": 1798,
    "to": 1798
  },
  {
    "surname": "Mallefitsch",
    "count": 1,
    "from": 1803,
    "to": 1803
  },
  {
    "surname": "Mihalič",
    "count": 1,
    "from": 1849,
    "to": 1849
  },
  {
    "surname": "Milach",
    "count": 1,
    "from": 1810,
    "to": 1810
  },
  {
    "surname": "Milich",
    "count": 1,
    "from": 1868,
    "to": 1868
  },
  {
    "surname": "Milleg",
    "count": 1,
    "from": 1802,
    "to": 1802
  },
  {
    "surname": "Munič",
    "count": 1,
    "from": 1838,
    "to": 1838
  },
  {
    "surname": "Munzal",
    "count": 1,
    "from": 1831,
    "to": 1831
  },
  {
    "surname": "Muz",
    "count": 1,
    "from": 1844,
    "to": 1844
  },
  {
    "surname": "N",
    "count": 1,
    "from": 1845,
    "to": 1845
  },
  {
    "surname": "Nessar",
    "count": 1,
    "from": 1805,
    "to": 1805
  },
  {
    "surname": "Oswald",
    "count": 1,
    "from": 1813,
    "to": 1813
  },
  {
    "surname": "Perdič",
    "count": 1,
    "from": 1878,
    "to": 1878
  },
  {
    "surname": "Pereg",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Pichler",
    "count": 1,
    "from": 1819,
    "to": 1819
  },
  {
    "surname": "Pijek",
    "count": 1,
    "from": 1879,
    "to": 1879
  },
  {
    "surname": "Plažič",
    "count": 1,
    "from": 1849,
    "to": 1849
  },
  {
    "surname": "Plut",
    "count": 1,
    "from": 1847,
    "to": 1847
  },
  {
    "surname": "Poderz",
    "count": 1,
    "from": 1805,
    "to": 1805
  },
  {
    "surname": "Poderzau",
    "count": 1,
    "from": 1805,
    "to": 1805
  },
  {
    "surname": "Porin",
    "count": 1,
    "from": 1880,
    "to": 1880
  },
  {
    "surname": "Poseg",
    "count": 1,
    "from": 1805,
    "to": 1805
  },
  {
    "surname": "Posseg",
    "count": 1,
    "from": 1817,
    "to": 1817
  },
  {
    "surname": "Postheg",
    "count": 1,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Pousheg",
    "count": 1,
    "from": 1818,
    "to": 1818
  },
  {
    "surname": "Poček",
    "count": 1,
    "from": 1885,
    "to": 1885
  },
  {
    "surname": "Prajs",
    "count": 1,
    "from": 1844,
    "to": 1844
  },
  {
    "surname": "Princz",
    "count": 1,
    "from": 1797,
    "to": 1797
  },
  {
    "surname": "Punitich",
    "count": 1,
    "from": 1797,
    "to": 1797
  },
  {
    "surname": "Pštirč",
    "count": 1,
    "from": 1847,
    "to": 1847
  },
  {
    "surname": "Radanovič",
    "count": 1,
    "from": 1884,
    "to": 1884
  },
  {
    "surname": "Rezar",
    "count": 1,
    "from": 1814,
    "to": 1814
  },
  {
    "surname": "Ruman",
    "count": 1,
    "from": 1852,
    "to": 1852
  },
  {
    "surname": "Schimety",
    "count": 1,
    "from": 1802,
    "to": 1802
  },
  {
    "surname": "Schimez",
    "count": 1,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Schunitsch",
    "count": 1,
    "from": 1803,
    "to": 1803
  },
  {
    "surname": "Segina",
    "count": 1,
    "from": 1797,
    "to": 1797
  },
  {
    "surname": "Seselirz",
    "count": 1,
    "from": 1808,
    "to": 1808
  },
  {
    "surname": "Shunibitsch",
    "count": 1,
    "from": 1810,
    "to": 1810
  },
  {
    "surname": "Shupkitsch",
    "count": 1,
    "from": 1811,
    "to": 1811
  },
  {
    "surname": "Simacz",
    "count": 1,
    "from": 1808,
    "to": 1808
  },
  {
    "surname": "Simez",
    "count": 1,
    "from": 1800,
    "to": 1800
  },
  {
    "surname": "Stabler",
    "count": 1,
    "from": 1864,
    "to": 1864
  },
  {
    "surname": "Stepanich",
    "count": 1,
    "from": 1806,
    "to": 1806
  },
  {
    "surname": "Stipanich",
    "count": 1,
    "from": 1807,
    "to": 1807
  },
  {
    "surname": "Strac",
    "count": 1,
    "from": 1830,
    "to": 1830
  },
  {
    "surname": "Strand",
    "count": 1,
    "from": 1875,
    "to": 1875
  },
  {
    "surname": "Struber",
    "count": 1,
    "from": 1830,
    "to": 1830
  },
  {
    "surname": "Strufs",
    "count": 1,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Stua",
    "count": 1,
    "from": 1877,
    "to": 1877
  },
  {
    "surname": "Stubel",
    "count": 1,
    "from": 1828,
    "to": 1828
  },
  {
    "surname": "Sunenitsch",
    "count": 1,
    "from": 1809,
    "to": 1809
  },
  {
    "surname": "Sunich",
    "count": 1,
    "from": 1808,
    "to": 1808
  },
  {
    "surname": "Sunitch",
    "count": 1,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Tillak",
    "count": 1,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Tomas",
    "count": 1,
    "from": 1806,
    "to": 1806
  },
  {
    "surname": "Tomić",
    "count": 1,
    "from": 1858,
    "to": 1858
  },
  {
    "surname": "Urich",
    "count": 1,
    "from": 1808,
    "to": 1808
  },
  {
    "surname": "Urih",
    "count": 1,
    "from": 1802,
    "to": 1802
  },
  {
    "surname": "Veith",
    "count": 1,
    "from": 1831,
    "to": 1831
  },
  {
    "surname": "Verih",
    "count": 1,
    "from": 1825,
    "to": 1825
  },
  {
    "surname": "Vireth",
    "count": 1,
    "from": 1827,
    "to": 1827
  },
  {
    "surname": "Vith",
    "count": 1,
    "from": 1799,
    "to": 1799
  },
  {
    "surname": "Vlašič",
    "count": 1,
    "from": 1878,
    "to": 1878
  },
  {
    "surname": "Vov",
    "count": 1,
    "from": 1805,
    "to": 1805
  },
  {
    "surname": "Vrek",
    "count": 1,
    "from": 1828,
    "to": 1828
  },
  {
    "surname": "Vukanich",
    "count": 1,
    "from": 1807,
    "to": 1807
  },
  {
    "surname": "Vurich",
    "count": 1,
    "from": 1804,
    "to": 1804
  },
  {
    "surname": "Wablen",
    "count": 1,
    "from": 1851,
    "to": 1851
  },
  {
    "surname": "Waleschich",
    "count": 1,
    "from": 1801,
    "to": 1801
  },
  {
    "surname": "Wittrich",
    "count": 1,
    "from": 1830,
    "to": 1830
  },
  {
    "surname": "Wurich",
    "count": 1,
    "from": 1811,
    "to": 1811
  },
  {
    "surname": "Ziegler",
    "count": 1,
    "from": 1827,
    "to": 1827
  },
  {
    "surname": "Zilko",
    "count": 1,
    "from": 1858,
    "to": 1858
  },
  {
    "surname": "Zwitkovitsch",
    "count": 1,
    "from": 1810,
    "to": 1810
  },
  {
    "surname": "Šimič",
    "count": 1,
    "from": 1885,
    "to": 1885
  },
  {
    "surname": "Štaus",
    "count": 1,
    "from": 1857,
    "to": 1857
  },
  {
    "surname": "Šuštaršič",
    "count": 1,
    "from": 1884,
    "to": 1884
  }
];

export interface FullDeathDemo {
  ageGroups: { group: string; count: number }[];
  decades: { decade: number; male: number; female: number; unknown: number }[];
  ageUnknown: number;
}

export const FULL_DEATH_DEMO: FullDeathDemo = {
  "ageGroups": [
    {
      "group": "<1",
      "count": 215
    },
    {
      "group": "1-4",
      "count": 307
    },
    {
      "group": "5-14",
      "count": 127
    },
    {
      "group": "15-29",
      "count": 137
    },
    {
      "group": "30-49",
      "count": 189
    },
    {
      "group": "50-69",
      "count": 246
    },
    {
      "group": "70-89",
      "count": 93
    },
    {
      "group": "90+",
      "count": 6
    },
    {
      "group": "neznano",
      "count": 55
    }
  ],
  "decades": [
    {
      "decade": 1790,
      "male": 23,
      "female": 19,
      "unknown": 0
    },
    {
      "decade": 1800,
      "male": 54,
      "female": 58,
      "unknown": 2
    },
    {
      "decade": 1810,
      "male": 46,
      "female": 46,
      "unknown": 1
    },
    {
      "decade": 1820,
      "male": 54,
      "female": 49,
      "unknown": 0
    },
    {
      "decade": 1830,
      "male": 76,
      "female": 79,
      "unknown": 0
    },
    {
      "decade": 1840,
      "male": 114,
      "female": 121,
      "unknown": 6
    },
    {
      "decade": 1850,
      "male": 115,
      "female": 116,
      "unknown": 9
    },
    {
      "decade": 1860,
      "male": 61,
      "female": 56,
      "unknown": 5
    },
    {
      "decade": 1870,
      "male": 79,
      "female": 86,
      "unknown": 5
    },
    {
      "decade": 1880,
      "male": 40,
      "female": 54,
      "unknown": 1
    }
  ],
  "ageUnknown": 55
};

export interface FullMonthly { months: number[]; unknown: number }

export const FULL_MONTHLY: Record<"baptism" | "marriage" | "death", FullMonthly> = {
  "baptism": {
    "months": [
      140,
      125,
      130,
      118,
      125,
      90,
      100,
      122,
      145,
      166,
      176,
      142
    ],
    "unknown": 7
  },
  "marriage": {
    "months": [
      22,
      138,
      4,
      2,
      15,
      11,
      4,
      9,
      3,
      4,
      29,
      0
    ],
    "unknown": 1
  },
  "death": {
    "months": [
      98,
      85,
      115,
      116,
      140,
      110,
      120,
      155,
      135,
      108,
      81,
      105
    ],
    "unknown": 7
  }
};

export interface FullUncertainty { total: number; withUncertain: number; fields: { field: string; count: number }[] }

export const FULL_UNCERTAINTY: Record<"baptism" | "marriage" | "death", FullUncertainty> = {
  "baptism": {
    "total": 1586,
    "withUncertain": 239,
    "fields": [
      {
        "field": "datum",
        "count": 8
      },
      {
        "field": "otrok",
        "count": 2
      },
      {
        "field": "hisa",
        "count": 0
      },
      {
        "field": "oce",
        "count": 44
      },
      {
        "field": "mati",
        "count": 79
      },
      {
        "field": "botri",
        "count": 193
      }
    ]
  },
  "marriage": {
    "total": 242,
    "withUncertain": 140,
    "fields": [
      {
        "field": "datum",
        "count": 9
      },
      {
        "field": "zenin",
        "count": 117
      },
      {
        "field": "nevesta",
        "count": 107
      }
    ]
  },
  "death": {
    "total": 1375,
    "withUncertain": 885,
    "fields": [
      {
        "field": "datum",
        "count": 5
      },
      {
        "field": "pokojni",
        "count": 214
      },
      {
        "field": "hisa",
        "count": 11
      },
      {
        "field": "spol",
        "count": 27
      },
      {
        "field": "starost",
        "count": 66
      },
      {
        "field": "vzrok_opomba",
        "count": 744
      }
    ]
  }
};

export interface FullYear { y: number; baptism: number; marriage: number; death: number }

export const FULL_YEARS: FullYear[] = [
  {
    "y": 1797,
    "baptism": 21,
    "marriage": 0,
    "death": 2
  },
  {
    "y": 1798,
    "baptism": 17,
    "marriage": 0,
    "death": 23
  },
  {
    "y": 1799,
    "baptism": 17,
    "marriage": 0,
    "death": 17
  },
  {
    "y": 1800,
    "baptism": 14,
    "marriage": 0,
    "death": 11
  },
  {
    "y": 1801,
    "baptism": 18,
    "marriage": 0,
    "death": 26
  },
  {
    "y": 1802,
    "baptism": 11,
    "marriage": 0,
    "death": 4
  },
  {
    "y": 1803,
    "baptism": 20,
    "marriage": 0,
    "death": 6
  },
  {
    "y": 1804,
    "baptism": 21,
    "marriage": 0,
    "death": 6
  },
  {
    "y": 1805,
    "baptism": 21,
    "marriage": 0,
    "death": 5
  },
  {
    "y": 1806,
    "baptism": 12,
    "marriage": 0,
    "death": 19
  },
  {
    "y": 1807,
    "baptism": 13,
    "marriage": 0,
    "death": 11
  },
  {
    "y": 1808,
    "baptism": 19,
    "marriage": 0,
    "death": 12
  },
  {
    "y": 1809,
    "baptism": 16,
    "marriage": 0,
    "death": 14
  },
  {
    "y": 1810,
    "baptism": 28,
    "marriage": 0,
    "death": 8
  },
  {
    "y": 1811,
    "baptism": 21,
    "marriage": 0,
    "death": 18
  },
  {
    "y": 1812,
    "baptism": 18,
    "marriage": 0,
    "death": 13
  },
  {
    "y": 1813,
    "baptism": 19,
    "marriage": 0,
    "death": 7
  },
  {
    "y": 1814,
    "baptism": 12,
    "marriage": 0,
    "death": 6
  },
  {
    "y": 1815,
    "baptism": 8,
    "marriage": 0,
    "death": 5
  },
  {
    "y": 1816,
    "baptism": 11,
    "marriage": 0,
    "death": 9
  },
  {
    "y": 1817,
    "baptism": 10,
    "marriage": 0,
    "death": 11
  },
  {
    "y": 1818,
    "baptism": 20,
    "marriage": 0,
    "death": 7
  },
  {
    "y": 1819,
    "baptism": 15,
    "marriage": 0,
    "death": 9
  },
  {
    "y": 1820,
    "baptism": 16,
    "marriage": 0,
    "death": 6
  },
  {
    "y": 1821,
    "baptism": 12,
    "marriage": 0,
    "death": 5
  },
  {
    "y": 1822,
    "baptism": 15,
    "marriage": 0,
    "death": 6
  },
  {
    "y": 1823,
    "baptism": 14,
    "marriage": 0,
    "death": 12
  },
  {
    "y": 1824,
    "baptism": 14,
    "marriage": 0,
    "death": 12
  },
  {
    "y": 1825,
    "baptism": 15,
    "marriage": 0,
    "death": 17
  },
  {
    "y": 1826,
    "baptism": 16,
    "marriage": 0,
    "death": 16
  },
  {
    "y": 1827,
    "baptism": 15,
    "marriage": 0,
    "death": 10
  },
  {
    "y": 1828,
    "baptism": 17,
    "marriage": 1,
    "death": 9
  },
  {
    "y": 1829,
    "baptism": 13,
    "marriage": 3,
    "death": 10
  },
  {
    "y": 1830,
    "baptism": 19,
    "marriage": 1,
    "death": 12
  },
  {
    "y": 1831,
    "baptism": 14,
    "marriage": 10,
    "death": 25
  },
  {
    "y": 1832,
    "baptism": 14,
    "marriage": 4,
    "death": 21
  },
  {
    "y": 1833,
    "baptism": 8,
    "marriage": 5,
    "death": 16
  },
  {
    "y": 1834,
    "baptism": 23,
    "marriage": 1,
    "death": 20
  },
  {
    "y": 1835,
    "baptism": 19,
    "marriage": 0,
    "death": 12
  },
  {
    "y": 1836,
    "baptism": 15,
    "marriage": 7,
    "death": 22
  },
  {
    "y": 1837,
    "baptism": 15,
    "marriage": 5,
    "death": 10
  },
  {
    "y": 1838,
    "baptism": 20,
    "marriage": 2,
    "death": 12
  },
  {
    "y": 1839,
    "baptism": 21,
    "marriage": 7,
    "death": 5
  },
  {
    "y": 1840,
    "baptism": 19,
    "marriage": 4,
    "death": 19
  },
  {
    "y": 1841,
    "baptism": 22,
    "marriage": 6,
    "death": 20
  },
  {
    "y": 1842,
    "baptism": 18,
    "marriage": 4,
    "death": 23
  },
  {
    "y": 1843,
    "baptism": 15,
    "marriage": 8,
    "death": 15
  },
  {
    "y": 1844,
    "baptism": 22,
    "marriage": 10,
    "death": 13
  },
  {
    "y": 1845,
    "baptism": 23,
    "marriage": 9,
    "death": 13
  },
  {
    "y": 1846,
    "baptism": 25,
    "marriage": 11,
    "death": 26
  },
  {
    "y": 1847,
    "baptism": 27,
    "marriage": 12,
    "death": 31
  },
  {
    "y": 1848,
    "baptism": 30,
    "marriage": 6,
    "death": 28
  },
  {
    "y": 1849,
    "baptism": 37,
    "marriage": 15,
    "death": 53
  },
  {
    "y": 1850,
    "baptism": 34,
    "marriage": 7,
    "death": 35
  },
  {
    "y": 1851,
    "baptism": 13,
    "marriage": 11,
    "death": 28
  },
  {
    "y": 1852,
    "baptism": 18,
    "marriage": 0,
    "death": 21
  },
  {
    "y": 1853,
    "baptism": 23,
    "marriage": 7,
    "death": 38
  },
  {
    "y": 1854,
    "baptism": 19,
    "marriage": 9,
    "death": 23
  },
  {
    "y": 1855,
    "baptism": 13,
    "marriage": 14,
    "death": 26
  },
  {
    "y": 1856,
    "baptism": 16,
    "marriage": 4,
    "death": 26
  },
  {
    "y": 1857,
    "baptism": 13,
    "marriage": 5,
    "death": 10
  },
  {
    "y": 1858,
    "baptism": 16,
    "marriage": 4,
    "death": 10
  },
  {
    "y": 1859,
    "baptism": 18,
    "marriage": 2,
    "death": 23
  },
  {
    "y": 1860,
    "baptism": 13,
    "marriage": 2,
    "death": 9
  },
  {
    "y": 1861,
    "baptism": 12,
    "marriage": 3,
    "death": 10
  },
  {
    "y": 1862,
    "baptism": 16,
    "marriage": 1,
    "death": 9
  },
  {
    "y": 1863,
    "baptism": 14,
    "marriage": 3,
    "death": 7
  },
  {
    "y": 1864,
    "baptism": 17,
    "marriage": 3,
    "death": 18
  },
  {
    "y": 1865,
    "baptism": 18,
    "marriage": 9,
    "death": 14
  },
  {
    "y": 1866,
    "baptism": 15,
    "marriage": 3,
    "death": 13
  },
  {
    "y": 1867,
    "baptism": 17,
    "marriage": 3,
    "death": 15
  },
  {
    "y": 1868,
    "baptism": 20,
    "marriage": 6,
    "death": 13
  },
  {
    "y": 1869,
    "baptism": 17,
    "marriage": 2,
    "death": 14
  },
  {
    "y": 1870,
    "baptism": 16,
    "marriage": 2,
    "death": 11
  },
  {
    "y": 1871,
    "baptism": 16,
    "marriage": 4,
    "death": 10
  },
  {
    "y": 1872,
    "baptism": 17,
    "marriage": 2,
    "death": 16
  },
  {
    "y": 1873,
    "baptism": 21,
    "marriage": 5,
    "death": 40
  },
  {
    "y": 1874,
    "baptism": 18,
    "marriage": 0,
    "death": 21
  },
  {
    "y": 1875,
    "baptism": 17,
    "marriage": 0,
    "death": 10
  },
  {
    "y": 1876,
    "baptism": 16,
    "marriage": 0,
    "death": 20
  },
  {
    "y": 1877,
    "baptism": 21,
    "marriage": 0,
    "death": 9
  },
  {
    "y": 1878,
    "baptism": 16,
    "marriage": 0,
    "death": 23
  },
  {
    "y": 1879,
    "baptism": 22,
    "marriage": 0,
    "death": 10
  },
  {
    "y": 1880,
    "baptism": 23,
    "marriage": 0,
    "death": 13
  },
  {
    "y": 1881,
    "baptism": 17,
    "marriage": 0,
    "death": 19
  },
  {
    "y": 1882,
    "baptism": 25,
    "marriage": 0,
    "death": 16
  },
  {
    "y": 1883,
    "baptism": 19,
    "marriage": 0,
    "death": 11
  },
  {
    "y": 1884,
    "baptism": 21,
    "marriage": 0,
    "death": 20
  },
  {
    "y": 1885,
    "baptism": 24,
    "marriage": 0,
    "death": 16
  }
];

export interface FullHighlights {
  oldest: { name: string; year: number | null; age: number; house: string; book: string; img: string }[];
  cholera: { y: number; count: number }[];
  blattern: { y: number; count: number }[];
  multipleDeaths: { date: string; names: string[]; house: string; book: string; img: string }[];
  twinBaptismGroups: number;
}

export const FULL_HIGHLIGHTS: FullHighlights = {
  "oldest": [
    {
      "name": "Maria Krisan",
      "year": 1808,
      "age": 100,
      "house": "21",
      "book": "01734",
      "img": "b121"
    },
    {
      "name": "Magdalena Veseligh [~]",
      "year": 1831,
      "age": 96,
      "house": "18",
      "book": "01735",
      "img": "b011"
    },
    {
      "name": "Gregorius Pozderoz [~]",
      "year": 1806,
      "age": 94,
      "house": "44",
      "book": "01734",
      "img": "b118"
    },
    {
      "name": "Marcus [priimek ~]",
      "year": 1873,
      "age": 94,
      "house": "10",
      "book": "04106",
      "img": "b113"
    },
    {
      "name": "Mathias Brine",
      "year": 1873,
      "age": 94,
      "house": "23",
      "book": "04106",
      "img": "b119"
    }
  ],
  "cholera": [
    {
      "y": 1850,
      "count": 1
    },
    {
      "y": 1855,
      "count": 1
    },
    {
      "y": 1873,
      "count": 14
    }
  ],
  "blattern": [
    {
      "y": 1832,
      "count": 3
    },
    {
      "y": 1874,
      "count": 2
    },
    {
      "y": 1875,
      "count": 1
    },
    {
      "y": 1881,
      "count": 2
    }
  ],
  "multipleDeaths": [
    {
      "date": "5. 12. 1836",
      "names": [
        "Nicolaus Stukler",
        "Joseph Stukler",
        "Maria Stukler"
      ],
      "house": "30",
      "book": "01735",
      "img": "b046"
    }
  ],
  "twinBaptismGroups": 10
};

export interface FullNames {
  names: { name: string; count: number; from: number; to: number }[];
  counted: number; unnamed: number; distinct: number;
}

export const FULL_NAMES: FullNames = {
  "names": [
    {
      "name": "Maria",
      "count": 247,
      "from": 1797,
      "to": 1885
    },
    {
      "name": "Anna",
      "count": 220,
      "from": 1797,
      "to": 1885
    },
    {
      "name": "Mathias",
      "count": 134,
      "from": 1797,
      "to": 1885
    },
    {
      "name": "Johann",
      "count": 94,
      "from": 1803,
      "to": 1885
    },
    {
      "name": "Catharina",
      "count": 78,
      "from": 1798,
      "to": 1882
    },
    {
      "name": "Katharina",
      "count": 70,
      "from": 1836,
      "to": 1885
    },
    {
      "name": "Nicolaus",
      "count": 66,
      "from": 1798,
      "to": 1880
    },
    {
      "name": "Georg",
      "count": 61,
      "from": 1826,
      "to": 1885
    },
    {
      "name": "Barbara",
      "count": 60,
      "from": 1797,
      "to": 1884
    },
    {
      "name": "Joannes",
      "count": 59,
      "from": 1797,
      "to": 1880
    },
    {
      "name": "Georgius",
      "count": 58,
      "from": 1797,
      "to": 1873
    },
    {
      "name": "Michael",
      "count": 50,
      "from": 1797,
      "to": 1885
    },
    {
      "name": "Peter",
      "count": 46,
      "from": 1798,
      "to": 1884
    },
    {
      "name": "Marcus",
      "count": 38,
      "from": 1797,
      "to": 1873
    },
    {
      "name": "Dorothea",
      "count": 29,
      "from": 1797,
      "to": 1881
    },
    {
      "name": "Nikolaus",
      "count": 20,
      "from": 1845,
      "to": 1883
    },
    {
      "name": "Markus",
      "count": 18,
      "from": 1847,
      "to": 1877
    },
    {
      "name": "Petrus",
      "count": 18,
      "from": 1797,
      "to": 1878
    },
    {
      "name": "Joanes",
      "count": 15,
      "from": 1859,
      "to": 1871
    },
    {
      "name": "Margaretha",
      "count": 12,
      "from": 1819,
      "to": 1885
    },
    {
      "name": "Agnes",
      "count": 11,
      "from": 1827,
      "to": 1884
    },
    {
      "name": "Margareth",
      "count": 11,
      "from": 1836,
      "to": 1872
    },
    {
      "name": "Anton",
      "count": 10,
      "from": 1845,
      "to": 1885
    },
    {
      "name": "Matheus",
      "count": 10,
      "from": 1805,
      "to": 1823
    },
    {
      "name": "Joseph",
      "count": 9,
      "from": 1837,
      "to": 1871
    },
    {
      "name": "Mathe",
      "count": 9,
      "from": 1799,
      "to": 1829
    },
    {
      "name": "N",
      "count": 8,
      "from": 1849,
      "to": 1864
    },
    {
      "name": "Katarina",
      "count": 7,
      "from": 1826,
      "to": 1875
    },
    {
      "name": "Marko",
      "count": 7,
      "from": 1825,
      "to": 1885
    },
    {
      "name": "Martin",
      "count": 7,
      "from": 1837,
      "to": 1885
    },
    {
      "name": "Andreas",
      "count": 6,
      "from": 1842,
      "to": 1868
    },
    {
      "name": "Josef",
      "count": 6,
      "from": 1875,
      "to": 1883
    },
    {
      "name": "Jakob",
      "count": 5,
      "from": 1845,
      "to": 1854
    },
    {
      "name": "Jure",
      "count": 5,
      "from": 1798,
      "to": 1867
    },
    {
      "name": "Ana",
      "count": 4,
      "from": 1797,
      "to": 1867
    },
    {
      "name": "Bara",
      "count": 4,
      "from": 1826,
      "to": 1866
    },
    {
      "name": "Janez",
      "count": 4,
      "from": 1867,
      "to": 1885
    },
    {
      "name": "Margareta",
      "count": 4,
      "from": 1804,
      "to": 1868
    },
    {
      "name": "Mathaeus",
      "count": 4,
      "from": 1807,
      "to": 1818
    },
    {
      "name": "otrok",
      "count": 4,
      "from": 1866,
      "to": 1871
    },
    {
      "name": "Hellena",
      "count": 3,
      "from": 1813,
      "to": 1840
    },
    {
      "name": "Ivan",
      "count": 3,
      "from": 1825,
      "to": 1828
    },
    {
      "name": "Miko",
      "count": 3,
      "from": 1826,
      "to": 1829
    },
    {
      "name": "mrtvorojeni",
      "count": 3,
      "from": 1866,
      "to": 1881
    },
    {
      "name": "Antonius",
      "count": 2,
      "from": 1814,
      "to": 1873
    },
    {
      "name": "Dora",
      "count": 2,
      "from": 1826,
      "to": 1869
    },
    {
      "name": "Franciscus",
      "count": 2,
      "from": 1808,
      "to": 1819
    },
    {
      "name": "Josepha",
      "count": 2,
      "from": 1840,
      "to": 1846
    },
    {
      "name": "Margarita",
      "count": 2,
      "from": 1866,
      "to": 1867
    },
    {
      "name": "Margaritha",
      "count": 2,
      "from": 1868,
      "to": 1883
    },
    {
      "name": "Matthias",
      "count": 2,
      "from": 1857,
      "to": 1858
    },
    {
      "name": "Bartholomaeus",
      "count": 1,
      "from": 1836,
      "to": 1836
    },
    {
      "name": "Carl",
      "count": 1,
      "from": 1826,
      "to": 1826
    },
    {
      "name": "Cathe",
      "count": 1,
      "from": 1826,
      "to": 1826
    },
    {
      "name": "Clara",
      "count": 1,
      "from": 1836,
      "to": 1836
    },
    {
      "name": "Franziska",
      "count": 1,
      "from": 1856,
      "to": 1856
    },
    {
      "name": "Gregor",
      "count": 1,
      "from": 1849,
      "to": 1849
    },
    {
      "name": "Hyeronimus",
      "count": 1,
      "from": 1838,
      "to": 1838
    },
    {
      "name": "Jacobus",
      "count": 1,
      "from": 1862,
      "to": 1862
    },
    {
      "name": "Johan",
      "count": 1,
      "from": 1885,
      "to": 1885
    },
    {
      "name": "Johanna",
      "count": 1,
      "from": 1797,
      "to": 1797
    },
    {
      "name": "Jožef",
      "count": 1,
      "from": 1866,
      "to": 1866
    },
    {
      "name": "Kaspar",
      "count": 1,
      "from": 1846,
      "to": 1846
    },
    {
      "name": "Lukas",
      "count": 1,
      "from": 1846,
      "to": 1846
    },
    {
      "name": "Mare",
      "count": 1,
      "from": 1829,
      "to": 1829
    },
    {
      "name": "Marija",
      "count": 1,
      "from": 1885,
      "to": 1885
    },
    {
      "name": "Marjeta",
      "count": 1,
      "from": 1868,
      "to": 1868
    },
    {
      "name": "Martinus",
      "count": 1,
      "from": 1797,
      "to": 1797
    },
    {
      "name": "Matthaeus",
      "count": 1,
      "from": 1837,
      "to": 1837
    },
    {
      "name": "Nikola",
      "count": 1,
      "from": 1828,
      "to": 1828
    },
    {
      "name": "Paulus",
      "count": 1,
      "from": 1841,
      "to": 1841
    },
    {
      "name": "Rosalia",
      "count": 1,
      "from": 1853,
      "to": 1853
    },
    {
      "name": "Stefan",
      "count": 1,
      "from": 1865,
      "to": 1865
    },
    {
      "name": "Theresia",
      "count": 1,
      "from": 1836,
      "to": 1836
    },
    {
      "name": "Thomas",
      "count": 1,
      "from": 1847,
      "to": 1847
    }
  ],
  "counted": 1578,
  "unnamed": 8,
  "distinct": 75
};

export interface FullMarriageStats {
  total: number; bothVillage: number; groomWithHouse: number; brideWithHouse: number;
  bothWithHouse: number; neitherWithHouse: number;
  decades: { decade: number; total: number; both: number }[];
}

export const FULL_MARRIAGE_STATS: FullMarriageStats = {
  "total": 242,
  "bothVillage": 96,
  "groomWithHouse": 214,
  "brideWithHouse": 116,
  "bothWithHouse": 96,
  "neitherWithHouse": 8,
  "decades": [
    {
      "decade": 1820,
      "total": 4,
      "both": 4
    },
    {
      "decade": 1830,
      "total": 42,
      "both": 29
    },
    {
      "decade": 1840,
      "total": 85,
      "both": 19
    },
    {
      "decade": 1850,
      "total": 63,
      "both": 16
    },
    {
      "decade": 1860,
      "total": 35,
      "both": 20
    },
    {
      "decade": 1870,
      "total": 13,
      "both": 8
    }
  ]
};
