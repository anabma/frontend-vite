import { Button } from "@heroui/react";

export default function SubscriptionCost() {
  return (
    <div className="flex flex-col justify-between items-center bg-yellow-500 w-80 h-44 rounded-medium py-4 px-4">
      <div className="flex flex-col  text-center">
        <h4>100 kursplatser</h4>
        <h4>50.000:-/mån</h4>
      </div>

      <Button radius="full" className="bg-orange-700 text-white font-semibold ">
        Ändra abonnemang
      </Button>
    </div>
  );
}
