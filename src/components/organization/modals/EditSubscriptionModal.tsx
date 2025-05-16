import { useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { Select, SelectItem, Button, Form, addToast } from "@heroui/react";

import { useApi } from "@/services/useApi";
import useUserStore from "@/store/useUserStore";
import PriceCalculatorCard from "@/components/PriceCalculatorCard";

interface SubscriptionFormValues {
  plan: string;
  seats: number;
}

export default function EditSubscriptionModal() {
  const { control, handleSubmit, formState } = useForm<SubscriptionFormValues>({
    defaultValues: {
      plan: "YEARLY",
      seats: 20,
    },
  });

  // console.log("errors: ", formState.errors);

  const api = useApi();
  const { user, refreshUser } = useUserStore();
  const orgId = user?.organizationId;
  const subscription = user?.organization?.subscription;

  const [submitted, setSubmitted] = useState(false);



  const {
    mutate: updateSubscription,
    isPending,
    isError,
    error,
  } = api.subscriptions.useUpdate();

  const onSubmit = (data: SubscriptionFormValues) => {
    // console.log("Form submitted", data);

    if (!orgId) {
      addToast({
        title: "Fel",
        description: "Organisationsdata saknas",
        timeout: 5000,
        color: "danger",
      });

      return;
    }

    if (!subscription) {
      addToast({
        title: "Fel",
        description: "Abonnemangsdata saknas",
        timeout: 5000,
        color: "danger",
      });

      return;
    }

    console.log("sub data: ", subscription);

    updateSubscription(
      {
        orgId,
        data: {
          pricePlan: data.plan,
          seatLimit: data.seats,
        },
      },
      {
        onSuccess: async () => {
          await refreshUser();
          addToast({
            title: "Abonnemanget har uppdaterats",
            description: "",
            timeout: 5000,
            icon: "mingcute:check-circle-fill",
          });
          setSubmitted(true);
        },
        onError: (err) => {
          addToast({
            title: "Misslyckades att uppdatera abonnemang",
            description: err.message || "Ett okänt fel uppstod",
            timeout: 5000,
            color: "danger",
          });
        },
      },
    );
  };

  if (isPending) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-lg font-semibold mb-2">Sparar ändringar...</h2>
        <p className="text-gray-600">Vänligen vänta.</p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-lg font-semibold mb-2">Ändringar sparade!</h2>
        <p className="text-gray-600">
          Dina abonnemangsinställningar har uppdaterats.
        </p>
      </div>
    );
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <p className="font-medium">Ändra prisplan:</p>
      <Controller
        name="plan"
        control={control}
        render={({ field }) => (
          <Select
            placeholder="Ändra kursplatser"
            aria-label="Ändra prisplan"
            selectedKeys={new Set([String(field.value)])}
            onSelectionChange={(keys) => field.onChange(Array.from(keys)[0])}
          >
            <SelectItem key="YEARLY">Årsvis</SelectItem>
            <SelectItem key="MONTHLY">Månadsvis</SelectItem>
          </Select>
        )}
      />
      <p className="font-medium">Ändra antal kursplatser:</p>
      <Controller
        name="seats"
        control={control}
        render={({ field }) => (
          <Select
            aria-label="Ändra kursplatser"
            selectedKeys={new Set([String(field.value)])}
            onSelectionChange={(keys) =>
              field.onChange(Number(Array.from(keys)[0]))
            }
          >
            <SelectItem key="20">20 Kursplatser</SelectItem>
            <SelectItem key="40">40 Kursplatser</SelectItem>
            <SelectItem key="60">60 Kursplatser</SelectItem>
            <SelectItem key="80">80 Kursplatser</SelectItem>
          </Select>
        )}
      />
      <PriceCalculatorCard />
      {/* {updateSubscription.isError && (
        <p className="text-red-600 text-sm mt-2">
          Ett fel uppstod:{" "}
          {updateSubscription.error?.message || "Något gick fel"}
        </p>
      )} */}
      <div className="flex justify-end mt-4">
        <Button type="submit" className="bg-branding2">
          Spara ändringar
        </Button>
      </div>
    </Form>
  );
}
