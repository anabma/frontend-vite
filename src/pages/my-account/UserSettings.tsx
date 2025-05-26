import { Button, PressEvent } from "@heroui/react";
import { useState } from "react";
import { addToast, Card } from "@heroui/react";

import useUserStore from "../../store/useUserStore";

import MyAccount from "@/components/MyAccount/my-account";
import Section from "@/components/layout/Section";
import ChangeRole from "@/components/MyAccount/ChangeRole";

export default function Page() {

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
