import { Button, PressEvent } from "@heroui/react";
import { useState } from "react";
import { addToast, Card } from "@heroui/react";

import useUserStore from "../../store/useUserStore";

import MyAccount from "@/components/MyAccount/my-account";
import Section from "@/components/layout/Section";
import ChangeRole from "@/components/MyAccount/ChangeRole";

export default function Page() {
  const [active, setActive] = useState<boolean>(false);
  const { user, setUser } = useUserStore();

  const getUserDetails = async () => {
    try {
      const response = await fetch(`http://localhost:3000/auth/current/log`, {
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

    const request = await fetch(`http://localhost:3000/users/`, {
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
      <h1>Mitt konto</h1>
      <div className="mb-6">
        <ChangeRole />
      </div>
      <MyAccount />
    </Section>
  );
}
