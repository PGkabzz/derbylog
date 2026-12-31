import { notFound } from "next/navigation";
import { SchoolHeader } from "@/modules/schools/components/school-header";
import { getSchoolBySlug } from "@/modules/schools/queries";
import { PageTabs } from "@/components/shared/page-tabs";

const tabs = [
  { value: "overview", label: "Overview" },
  { value: "news", label: "News" },
  { value: "fixtures", label: "Fixtures" },
  { value: "stats", label: "Stats" },
];

export default async function SchoolPage({
  params,
  searchParams,
}: PageProps<"/schools/[slug]">) {
  const { slug } = await params;
  const { tab } = await searchParams;
  const school = await getSchoolBySlug(slug);

  if (!school) {
    notFound();
  }

  return (
    <main>
      <SchoolHeader school={school} />
      <PageTabs label="School" tabs={tabs} active={tab} />
      <div className="mx-4 my-4 h-40 rounded-card bg-card"></div>
    </main>
  );
}
