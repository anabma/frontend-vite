import { Input } from "@heroui/react";
import { Button } from "@heroui/react";
import { useEffect, useState } from "react";

import UserListItem from "@/components/AdminInterface/UserListItem";
import useUserStore from "@/store/useUserStore";
import { ITrainer } from "@/types";

export default function AdminDashboard() {
  const { user } = useUserStore();
  const [trainers, setTrainers] = useState<ITrainer[]>();

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/organizations/${user?.organizationId}/users`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

        if (response.ok) {
          const { users } = await response.json();
          setTrainers(users);
        }
      } catch (error) {
        console.error("Error: ", error);
      }
    };
    fetchTrainers();
  }, []);

  useEffect(() => {
    console.log(trainers);
  }, [trainers]);

  return (
    <div>
      <h1>Tränare</h1>

      <div className="flex">
        <p>Lägg till tränare</p>
        <Input isRequired className="max-w-xs" label="Name " type="text" />
        <Input isRequired className="max-w-xs" label="Email" type="email" />
        <Button>Lägg till</Button>
      </div>
      {trainers?.map((trainer) => {
        return (
          <UserListItem
            key={trainer.firstName + " " + trainer.lastName}
            email={trainer.email}
            name={trainer.firstName + trainer.lastName}
            teams={trainer.teams}
          />
        );
      })}
    </div>
  );
}
