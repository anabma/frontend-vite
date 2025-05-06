import { Button } from "@heroui/react";

import { IOrganization } from "@/types";

export default function SubscriptionCost({
  organization,
}: {
  organization: IOrganization;
}) {
  const seatAmount = 500;
  const total = organization.subscription?.seatLimit || 0;
  const totalCost = total * seatAmount;

  // Formatera totalCost med tusentalsavgränsare
  const formattedTotalCost = new Intl.NumberFormat("sv-SE").format(totalCost);

  return (
    <div className="flex flex-col justify-between items-center bg-yellow-500 w-80 h-44 rounded-medium py-4 px-4">
      <div className="flex flex-col  text-center">
        <h4>{total} kursplatser</h4>
        <h4>{formattedTotalCost}:-/mån</h4>
      </div>

      <Button radius="full" className="bg-orange-700 text-white font-semibold ">
        Ändra abonnemang
      </Button>
    </div>
  );
}
