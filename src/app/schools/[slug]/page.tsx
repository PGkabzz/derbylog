import { notFound } from "next/navigation";
import { getSchoolBySlug } from "@/modules/schools/queries";

export default async function SchoolPage({
  params,
}: PageProps<"/schools/[slug]">) {
  const { slug } = await params;
  const school = await getSchoolBySlug(slug);

  if (!school) {
    notFound();
  }

  return (
    <main>
      <h1>{school.name}</h1>
      <p>
        {school.town}, {school.province}
      </p>
    </main>
  );
}
