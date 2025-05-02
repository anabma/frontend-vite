import { Button, CircularProgress } from "@heroui/react";

export default function AvailibleSeats() {
  return (
    <div className="flex flex-row gap-6 items-center justify-center w-80 h-44">
      <div className="flex flex-col justify-between h-full  pt-2 pb-4">
        <div>
          <h5>Kursplatser</h5>
          <p className="font-semibold">
            Tillgängliga: <span className="font-normal">100 st</span>
          </p>
          <p className="font-semibold">
            Använda: <span className="font-normal">80 st</span>
          </p>
          <p className="font-semibold">
            Lediga: <span className="font-normal">20 st</span>
          </p>
        </div>
        <Button
          radius="full"
          className="bg-orange-700 text-white font-semibold"
        >
          Ändra abonnemang
        </Button>
      </div>

      <div>
        <CircularProgress
          classNames={{
            svg: "w-36 h-36",
            track: "stroke-white/10",
          }}
          strokeWidth={5}
          value={70}
          color="success"
        />
      </div>
    </div>
  );
}
