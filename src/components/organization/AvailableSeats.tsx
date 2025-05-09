import { Button, CircularProgress } from "@heroui/react";

import { IOrganization } from "@/types";

export default function AvailableSeats({
  organization,
}: {
  organization: IOrganization;
}) {
  const total = organization.subscription?.seatLimit || 0;
  const usedSeats = organization.seats.length || 0;
  const availableSeats = total - usedSeats;

  return (
    <div className="flex flex-row gap-6 items-center justify-center w-80 h-44">
      <div className="flex flex-col justify-between h-full  pt-2 pb-4">
        <div>
          <h5>Kursplatser</h5>
          <p className="font-semibold">
            Totalt: <span className="font-normal">{total} st</span>
          </p>
          <p className="font-semibold">
            Använda: <span className="font-normal">{usedSeats} st</span>
          </p>
          <p className="font-semibold">
            Lediga: <span className="font-normal">{availableSeats} st</span>
          </p>
        </div>
        <Button
          radius="full"
          className="bg-orange-700 text-white font-semibold"
        >
          Hantera kursplatser
        </Button>
      </div>

      <div>
        <CircularProgress
          classNames={{
            svg: "w-36 h-36",
          }}
          strokeWidth={5}
          value={availableSeats}
          color="success"
        />
      </div>
    </div>
  );
}
