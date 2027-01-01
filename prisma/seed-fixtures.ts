// Made-up fixtures and scores, only for testing. These are not real results.
// A fixture that is already played gets scores, the others stay empty.
export const fixtures = [
  // 2026 season: played
  {
    home: "dale-college",
    away: "queens-college",
    startDate: "2026-05-08",
    endDate: "2026-05-09",
    played: true,
  },
  {
    home: "queens-college",
    away: "selborne-college",
    startDate: "2026-05-22",
    endDate: "2026-05-23",
    played: true,
  },
  {
    home: "hudson-park-high-school",
    away: "queens-college",
    startDate: "2026-06-05",
    endDate: "2026-06-06",
    played: true,
  },
  {
    home: "grey-high-school",
    away: "pearson-high-school",
    startDate: "2026-06-05",
    endDate: "2026-06-06",
    played: true,
  },
  {
    home: "kingswood-college",
    away: "graeme-college",
    startDate: "2026-07-24",
    endDate: "2026-07-25",
    played: true,
  },

  // 2027 season: still to come
  {
    home: "queens-college",
    away: "dale-college",
    startDate: "2027-05-14",
    endDate: "2027-05-15",
    played: false,
  },
  {
    home: "selborne-college",
    away: "queens-college",
    startDate: "2027-05-28",
    endDate: "2027-05-29",
    played: false,
  },
  {
    home: "hoer-landbouskool-marlow",
    away: "hoerskool-nico-malan",
    startDate: "2027-05-28",
    endDate: "2027-05-29",
    played: false,
  },
  {
    home: "queens-college",
    away: "hudson-park-high-school",
    startDate: "2027-06-11",
    endDate: "2027-06-12",
    played: false,
  },
  {
    home: "graeme-college",
    away: "kingswood-college",
    startDate: "2027-07-23",
    endDate: "2027-07-24",
    played: false,
  },
];

// Home score first, away score second. The matches take these one by one.
export const sampleScores = [
  [24, 17],
  [13, 20],
  [31, 10],
  [15, 15],
  [8, 22],
  [27, 25],
  [12, 7],
];
