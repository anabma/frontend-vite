import PriceCalculatorCard from "@/components/PriceCalculatorCard";
import { useForm, Controller } from "react-hook-form";
import { Select, SelectItem, Button, Form } from "@heroui/react";
import { useRef, useState } from "react";
import { useApi } from "@/services/useApi";

interface HandleSubscriptionProps {
    organizationId: string
}
interface SubscriptionFormValues {
  plan: string
  seats: number
}
interface UpdateSubscriptionProps {
  paymentInfo?: string;
  pricePlan?: string; 
  seatLimit?: number;
}

export default function EditSubscriptionModal({organizationId}: HandleSubscriptionProps) {
    const { control, handleSubmit, formState } = useForm<SubscriptionFormValues>({
      defaultValues:{
        plan: "YEARLY",
        seats: 20
      }
    });
    console.log("errors: ", formState.errors)

    const api = useApi();
    const [submitted, setSubmitted] = useState(false);

    const { data: subscription, isLoading: isLoadingSub } = api.subscriptions.useByOrganizationId(organizationId);

    const updateSubscription = api.subscriptions.useUpdate();
    
    const onSubmit = (data: SubscriptionFormValues) => {
      console.log("Form submitted", data);
      if (!subscription) return;
      const sub = subscription.data?.[0];
      console.log("sub data: ", subscription)
      console.log("sub: ", sub)
      updateSubscription.mutate(
        {
          orgId: sub.organizationId,
          data: {
            pricePlan: data.plan,
            seatLimit: data.seats
          } as UpdateSubscriptionProps
        },
        {
          onSuccess: () => {
            console.log("✅ Uppdatering lyckades");
            setSubmitted(true)
          },
          onError: (err) => console.error("Updated Failed", err)
        }
      );
    };

    if (isLoadingSub) return <div>Laddar abonnemangsdata...</div>;

    if(updateSubscription.isPending) {
      return (
        <div className="p-6 text-center">
        <h2 className="text-lg font-semibold mb-2">Sparar ändringar...</h2>
        <p className="text-gray-600">Vänligen vänta.</p>
      </div>
      )
    }

    if(submitted) {
      return (
        <div className="p-6 text-center">
        <h2 className="text-lg font-semibold mb-2">Ändringar sparade!</h2>
        <p className="text-gray-600">Dina abonnemangsinställningar har uppdaterats.</p>
      </div>
      );
    }

  return (
      <Form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-5">
          <p className="font-medium">Ändra prisplan:</p>
          <Controller 
            name="plan"
            control={control}
            render={({ field }) => (
              <Select
                placeholder="Ändra kursplatser"
                aria-label="Ändra prisplan"
                selectedKeys={new Set([String(field.value)])}
                onSelectionChange={(keys) => field.onChange(Array.from(keys)[0])}>
                  <SelectItem key="YEARLY">Årsvis</SelectItem>
                  <SelectItem key="MONTHLY">Månadsvis</SelectItem>
              </Select>
            )}/>
          <p className="font-medium">Ändra antal kursplatser:</p>
          <Controller
            name="seats"
            control={control}
            render={({ field }) => (
              <Select
                aria-label="Ändra kursplatser"
                selectedKeys={new Set([String(field.value)])}
                onSelectionChange={(keys) => field.onChange(Number(Array.from(keys)[0]))}
              >
                <SelectItem key="20">20 Kursplatser</SelectItem>
                <SelectItem key="40">40 Kursplatser</SelectItem>
                <SelectItem key="60">60 Kursplatser</SelectItem>
                <SelectItem key="80">80 Kursplatser</SelectItem>
              </Select>
            )}
          />
          <PriceCalculatorCard />
          {updateSubscription.isError && (
            <p className="text-red-600 text-sm mt-2">
            Ett fel uppstod: {updateSubscription.error?.message || "Något gick fel"}
            </p>
          )}
          <div className="flex justify-end mt-4">
            <Button 
              type="submit" 
              className="bg-branding2">
              Spara ändringar
            </Button>
          </div>
      </Form>
  )
}
