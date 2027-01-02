import { notFound } from "next/navigation";
import { SchoolHeader } from "@/modules/schools/components/school-header";
import { SchoolOverview } from "@/modules/schools/components/overview/school-overview";
import { getSchoolBySlug } from "@/modules/schools/queries";
import { PageTabs } from "@/components/shared/page-tabs";
import { SchoolFixtures } from "@/modules/fixtures/components/school-fixtures/school-fixtures";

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

  // No tab in the address, or one we don't know: open Overview.
  const current = tabs.find(({ value }) => value === tab)?.value ?? "overview";

  return (
    <main>
      <SchoolHeader school={school} />
      <PageTabs label="School" tabs={tabs} active={current} />
      {current === "overview" && <SchoolOverview school={school} />}
      {current === "fixtures" && <SchoolFixtures slug={slug} />}
    </main>
  );
}
