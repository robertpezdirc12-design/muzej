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
  "deaths": 1374,
  "houses": 82,
  "housesAllSeries": 71,
  "baptismHouses": 81,
  "deathHouses": 79,
  "entriesNoHouseBaptism": 11,
  "entriesNoHouseDeath": 26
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
    "entries": 602,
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
    "death": 154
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
    "deaths": 24,
    "total": 52,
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
    "deaths": 17,
    "total": 41,
    "series": 3,
    "firstYear": 1797,
    "lastYear": 1877
  },
  {
    "houseNo": "13",
    "baptisms": 25,
    "marriages": 4,
    "deaths": 24,
    "total": 53,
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
    "deaths": 10,
    "total": 28,
    "series": 3,
    "firstYear": 1799,
    "lastYear": 1882
  },
  {
    "houseNo": "16",
    "baptisms": 14,
    "marriages": 2,
    "deaths": 14,
    "total": 30,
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
    "deaths": 21,
    "total": 49,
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
    "deaths": 19,
    "total": 47,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1873
  },
  {
    "houseNo": "24",
    "baptisms": 56,
    "marriages": 6,
    "deaths": 41,
    "total": 103,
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
    "deaths": 14,
    "total": 32,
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
    "deaths": 26,
    "total": 68,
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
    "deaths": 33,
    "total": 73,
    "series": 3,
    "firstYear": 1803,
    "lastYear": 1882
  },
  {
    "houseNo": "35",
    "baptisms": 27,
    "marriages": 8,
    "deaths": 15,
    "total": 50,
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
    "deaths": 26,
    "total": 59,
    "series": 3,
    "firstYear": 1798,
    "lastYear": 1884
  },
  {
    "houseNo": "38",
    "baptisms": 19,
    "marriages": 2,
    "deaths": 10,
    "total": 31,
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
    "deaths": 22,
    "total": 52,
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
