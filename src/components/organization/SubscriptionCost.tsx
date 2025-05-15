import { Button } from "@heroui/react";

import { IOrganization } from "@/types";
import { useEffect, useState } from "react";

export default function SubscriptionCost({organization}: {organization: IOrganization}) {
  const [price, setPrice] = useState<string>("0");
  const slots = organization.subscription?.seatLimit || 0;

  useEffect(() => {
    fetchTotalCost();
  }, []);
  const fetchTotalCost = async () => {
        try {
          //fetch URLen ska uppdateras senare och byta ut yearly mot någon var med det valet orgen har (yearly/monthly) när funktionalitet finns
            const response = await fetch(`http://localhost:3000/prices/yearly/${slots}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                }
            });
                const { data } = await response.json();
                setPrice(data);
        } catch (error) {
            console.error("Error: ", error);
        }
    }
  return (
    <div className="flex flex-col justify-between items-center bg-yellow-500 w-80 h-44 rounded-medium py-4 px-4">
      <div className="flex flex-col  text-center">
        <h4>{slots} kursplatser</h4>
        <h4>{price}:-/mån</h4>
      </div>

      <Button radius="full" className="bg-orange-700 text-white font-semibold ">
        Ändra abonnemang
      </Button>
    </div>
  );
}
