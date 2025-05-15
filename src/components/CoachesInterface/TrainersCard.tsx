import { Button } from "@heroui/react";

export default function TrainersCard({
  registeredAmount,
  invitedAmount,
}: {
  registeredAmount: number | undefined;
  invitedAmount: number | undefined;
}) {
  return (
    <div className="border-small border-gray-500 bg-amber-100 flex flex-col p-4 rounded-[8px]">
      <h1 className="text-lg">Tränare</h1>
      <div>
        <span> Registrerade: </span>
        {registeredAmount}
      </div>
      <div>
        <span> Inbjudna: </span>
        {invitedAmount}
      </div>
      <div className="flex gap-1 pt-3">
        <Button>Bjud In Tränare </Button>
        <Button>Visa inbjudningar </Button>
      </div>
    </div>
  );
}
