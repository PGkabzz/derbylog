import { FilterSelect } from "@/components/shared/filter-select";

const years = [
  { value: "2026", label: "2026" },
  { value: "2027", label: "2027" },
];
const sports = [{ value: "rugby", label: "Rugby" }];

export function FixtureFilters() {
  return (
    <div className="flex gap-1.5 px-4">
      <FilterSelect label="Year" name="year" options={years} />
      <FilterSelect label="Sport" name="sport" options={sports} />
      <FilterSelect label="Team" name="team" options={[]} />
      <FilterSelect label="Derby" name="derby" options={[]} />
    </div>
  );
}
