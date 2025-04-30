export default function SearchFilter({
  setSearchTerm,
}: {
  setSearchTerm: (searchTerm: string) => void;
}) {
  return (
    <input
      className="rounded-[6px] col-span-3 w-fit"
      placeholder="Sök efter tränare, lag eller kurs"
      type="text"
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
}
