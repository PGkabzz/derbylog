import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { fixtures, sampleScores } from "./seed-fixtures";

const adapter = new PrismaPg({ connectionString: process.env.DIRECT_URL });
const db = new PrismaClient({ adapter });

// Top 10 Eastern Cape rugby schools, in the order of the final 2026 rankings
// (schoolboyrugby.co.za). Test data: each school must confirm its facts and
// colours before launch.
const schools = [
  {
    name: "Grey High School",
    shortName: "Grey High",
    slug: "grey-high-school",
    badgePath: "badges/grey-high-school.png",
    mainColour: "#3870C8",
    secondColour: "#FFFFFF",
    town: "Gqeberha",
    province: "Eastern Cape",
    foundedYear: 1856,
    motto: "Tria Juncta in Uno",
  },
  {
    name: "Graeme College",
    shortName: "Graeme",
    slug: "graeme-college",
    badgePath: "badges/graeme-college.png",
    mainColour: "#0A1430",
    secondColour: "#FFC700",
    thirdColour: "#FFFFFF",
    town: "Makhanda",
    province: "Eastern Cape",
    foundedYear: 1873,
    motto: "Virtute et Opera",
  },
  {
    name: "Hoërskool Nico Malan",
    shortName: "Nico Malan",
    slug: "hoerskool-nico-malan",
    badgePath: "badges/hoerskool-nico-malan.png",
    mainColour: "#5EB6EA",
    secondColour: "#0A1430",
    town: "Humansdorp",
    province: "Eastern Cape",
    motto: "Kennis Verlig",
  },
  {
    name: "Queen's College",
    shortName: "Queen's",
    slug: "queens-college",
    badgePath: "badges/queens-college.png",
    mainColour: "#CFB53B",
    secondColour: "#000000",
    thirdColour: "#FFFFFF",
    town: "Komani",
    province: "Eastern Cape",
    foundedYear: 1858,
    motto: "Esse Quam Videri",
  },
  {
    name: "Kingswood College",
    shortName: "Kingswood",
    slug: "kingswood-college",
    badgePath: "badges/kingswood-college.png",
    mainColour: "#D71422",
    secondColour: "#000000",
    thirdColour: "#FCB40C",
    town: "Makhanda",
    province: "Eastern Cape",
    foundedYear: 1894,
    motto: "Studia Hilaritate Proveniunt",
  },
  {
    name: "Dale College",
    shortName: "Dale",
    slug: "dale-college",
    badgePath: "badges/dale-college.png",
    mainColour: "#000000",
    secondColour: "#FF0000",
    thirdColour: "#FFFFFF",
    town: "Qonce",
    province: "Eastern Cape",
    foundedYear: 1861,
    motto: "Per Ardua",
  },
  {
    name: "Hoër Landbouskool Marlow",
    shortName: "Marlow",
    slug: "hoer-landbouskool-marlow",
    badgePath: "badges/hoer-landbouskool-marlow.png",
    mainColour: "#084D35",
    secondColour: "#FFFFFF",
    town: "Cradock",
    province: "Eastern Cape",
    foundedYear: 1931,
    motto: "Handhaaf en Bou",
  },
  {
    name: "Pearson High School",
    shortName: "Pearson",
    slug: "pearson-high-school",
    badgePath: "badges/pearson-high-school.png",
    mainColour: "#000000",
    secondColour: "#008040",
    town: "Gqeberha",
    province: "Eastern Cape",
    motto: "Maxime Do Operam",
  },
  {
    name: "Selborne College",
    shortName: "Selborne",
    slug: "selborne-college",
    badgePath: "badges/selborne-college.png",
    mainColour: "#000000",
    secondColour: "#FFFFFF",
    town: "East London",
    province: "Eastern Cape",
    foundedYear: 1872,
    motto: "Palma Virtuti",
  },
  {
    name: "Hudson Park High School",
    shortName: "Hudson Park",
    slug: "hudson-park-high-school",
    badgePath: "badges/hudson-park-high-school.png",
    mainColour: "#D71422",
    secondColour: "#FFFFFF",
    thirdColour: "#84CCFC",
    town: "East London",
    province: "Eastern Cape",
    foundedYear: 1905,
    motto: "Tentando Superabis",
  },
];

// Every school gets three rugby teams in each age group: A, B and C.
const ageGroups = ["U14", "U15", "U16", "OPEN"] as const;
const levels = [1, 2, 3];

// Saves one jersey of a school and gives back the row.
async function saveJersey(schoolId: string, name: string, imagePath: string) {
  const jersey = { schoolId, name, imagePath };

  return db.jersey.upsert({
    where: { schoolId_name: { schoolId, name } },
    update: jersey,
    create: jersey,
  });
}

// A school with its teams. Stops with an error if the slug is wrong.
function getSchoolWithTeams(slug: string) {
  return db.school.findUniqueOrThrow({
    where: { slug },
    include: { teams: true },
  });
}

async function main() {
  const rugby = await db.sport.upsert({
    where: { name: "Rugby" },
    update: { openSuffix: "XV" },
    create: { name: "Rugby", openSuffix: "XV" },
  });

  // upsert: update the school if its slug is already there, else create it
  for (const school of schools) {
    const savedSchool = await db.school.upsert({
      where: { slug: school.slug },
      update: school,
      create: school,
    });

    const firstTeam = await saveJersey(
      savedSchool.id,
      "First team",
      `jerseys/${school.slug}-first-team.png`,
    );
    const otherTeams = await saveJersey(
      savedSchool.id,
      "Other teams",
      `jerseys/${school.slug}-other-teams.png`,
    );

    for (const ageGroup of ageGroups) {
      for (const level of levels) {
        const team = {
          schoolId: savedSchool.id,
          sportId: rugby.id,
          ageGroup,
          level,
        };

        // Only the 1st XV wears the first team jersey.
        const isFirstTeam = ageGroup === "OPEN" && level === 1;
        const jersey = isFirstTeam ? firstTeam : otherTeams;

        await db.team.upsert({
          where: { schoolId_sportId_ageGroup_level: team },
          update: { jerseyId: jersey.id },
          create: { ...team, jerseyId: jersey.id },
        });
      }
    }
  }

  let matchNumber = 0;

  for (const { home, away, startDate, endDate, played } of fixtures) {
    const homeSchool = await getSchoolWithTeams(home);
    const awaySchool = await getSchoolWithTeams(away);

    const fixture = {
      homeSchoolId: homeSchool.id,
      awaySchoolId: awaySchool.id,
      startDate: new Date(startDate),
    };
    const details = { endDate: new Date(endDate), venue: homeSchool.name };

    const savedFixture = await db.fixture.upsert({
      where: { homeSchoolId_awaySchoolId_startDate: fixture },
      update: details,
      create: { ...fixture, ...details },
    });

    for (const homeTeam of homeSchool.teams) {
      // U14A plays U14A, 1st XV plays 1st XV.
      const awayTeam = awaySchool.teams.find(
        (team) =>
          team.sportId === homeTeam.sportId &&
          team.ageGroup === homeTeam.ageGroup &&
          team.level === homeTeam.level,
      );
      if (!awayTeam) continue;

      const [homeScore, awayScore] =
        sampleScores[matchNumber % sampleScores.length];
      matchNumber++;

      const match = {
        fixtureId: savedFixture.id,
        homeTeamId: homeTeam.id,
        awayTeamId: awayTeam.id,
      };

      // The 1st XV plays last, on Saturday afternoon. The rest on Friday.
      const isFirstTeam = homeTeam.ageGroup === "OPEN" && homeTeam.level === 1;
      const kickOff = isFirstTeam ? `${endDate}T15:00` : `${startDate}T14:00`;

      const result = {
        kickOffAt: new Date(`${kickOff}:00+02:00`),
        status: played ? ("FINAL" as const) : ("SCHEDULED" as const),
        homeScore: played ? homeScore : null,
        awayScore: played ? awayScore : null,
      };

      await db.match.upsert({
        where: { fixtureId_homeTeamId_awayTeamId: match },
        update: result,
        create: { ...match, ...result },
      });
    }
  }

  const saved = await db.school.findMany();
  console.log("Schools in the database:", saved.length);
  console.table(saved, ["name", "town", "badgePath", "status"]);
  console.log("Teams in the database:", await db.team.count());
  console.log("Fixtures in the database:", await db.fixture.count());
  console.log("Matches in the database:", await db.match.count());
}

main().finally(() => db.$disconnect());
