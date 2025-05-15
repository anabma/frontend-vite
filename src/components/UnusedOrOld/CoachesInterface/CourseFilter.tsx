export default function CourseFilter({
  setCourseFilter,
}: {
  setCourseFilter: (courseFilter: string) => void;
}) {
  return (
    <select
      className="text-center  col-span-2  rounded-[6px]"
      onChange={(e) => setCourseFilter(e.target.value)}
    >
      <option disabled hidden selected value="">
        Filtera på kurs
      </option>
      <option>3v3</option>
      <option>5v5</option>
    </select>
  );
}
