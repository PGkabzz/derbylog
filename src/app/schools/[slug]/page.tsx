import { notFound } from "next/navigation";
import { getSchoolBySlug } from "@/modules/schools/queries";
import { GlowPanel } from "@/components/shared/glow-panel";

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
      <GlowPanel shape="header">
        <h1>{school.name}</h1>
        <p>
          {school.town}, {school.province}
        </p>
      </GlowPanel>
    </main>
  );
}
