import { notFound } from "next/navigation";
import { SchoolHeader } from "@/modules/schools/components/school-header";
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
      <SchoolHeader school={school} />
    </main>
  );
}
