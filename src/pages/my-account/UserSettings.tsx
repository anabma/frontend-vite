import { Button, PressEvent } from "@heroui/react";
import { useState } from "react";
import { addToast, Card } from "@heroui/react";

import useUserStore from "../../store/useUserStore";

import MyAccount from "@/components/MyAccount/my-account";
import Section from "@/components/layout/Section";

export default function Page() {
  const [active, setActive] = useState<boolean>(false);
  const { user, setUser } = useUserStore();

  const getUserDetails = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/current/log`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const { data } = await response.json();

      setUser(data);

      return data;
    } catch (error) {
      console.error("Error: ", error);
    }
  };
  const changeRole = async (e: PressEvent) => {
    setActive(true);
    const target = e.target as HTMLButtonElement;
    const role = target.value;

    const request = await fetch(`${import.meta.env.VITE_API_URL}/users/`, {
      method: "PUT",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ role }),
    });

    if (!request.ok) {
      addToast({
        title: "Något gick fel",
        description: "Lyckades inte byta roll, testa igen",
        timeout: 5000,
        color: "danger",
      });

      return;
    }
    addToast({
      title: "Bytt roll",
      description: `Din roll är nu ${role}`,
      timeout: 5000,
      icon: "mingcute:check-circle-fill",
    });
    getUserDetails();
    setActive(false);

    return request.json();
  };

  return (
    <Section>
      <Card className="w-full max-w-6xl shadow rounded-2xl p-8 flex">
        <h3 className="mb-10">
          Detta är för att enkelt testa all funktionalitet på denna hemsida, byt
          mellan de olika rollerna genom att trycka på knapparna
          <br />
          <br />
          <span className="underline text-center place-content-center place-self-center">
            Nuvarande roll = {user && user.role}
          </span>
        </h3>
        <Button
          className="m-2"
          type="submit"
          variant="bordered"
          isDisabled={active}
          value="USER"
          onPress={changeRole}
        >
          {active ? (
            <span className="ml-2">Skickar...</span>
          ) : (
            "Byt roll till User"
          )}
        </Button>
        <Button
          className="m-2"
          type="submit"
          variant="bordered"
          isDisabled={active}
          value="ADMIN"
          onPress={changeRole}
        >
          {active ? (
            <span className="ml-2">Skickar...</span>
          ) : (
            "Byt roll till admin"
          )}
        </Button>
        <Button
          className="m-2"
          type="submit"
          variant="bordered"
          isDisabled={active}
          value="SUPERADMIN"
          onPress={changeRole}
        >
          {active ? (
            <span className="ml-2">Skickar...</span>
          ) : (
            "Byt roll till Super Admin"
          )}
        </Button>
        {/* <MyAccount /> */}
      </Card>
    </Section>
  );
}
