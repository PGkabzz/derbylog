import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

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
    mainColour: "#000000",
    secondColour: "#FFFFFF",
    thirdColour: "#CFB53B",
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

async function main() {
  // upsert: update the school if its slug is already there, else create it
  for (const school of schools) {
    await db.school.upsert({
      where: { slug: school.slug },
      update: school,
      create: school,
    });
  }

  const saved = await db.school.findMany();
  console.log("Schools in the database:", saved.length);
  console.table(saved, ["name", "town", "badgePath", "status"]);
}

main().finally(() => db.$disconnect());
