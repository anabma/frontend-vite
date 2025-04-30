export default function SeatFilter({
  setSeatFilter,
}: {
  setSeatFilter: (seatFilter: boolean) => void;
}) {
  return (
    <select
      className="text-center col-span-2 rounded-[6px]"
      onChange={(e) => {
        if (e.target.value === "Använda") setSeatFilter(true);
        else setSeatFilter(false);
      }}
    >
      <option disabled hidden selected value="">
        Filtera på kursplats
      </option>
      <option>Använda</option>
      <option>Oanvända</option>
    </select>
  );
}
