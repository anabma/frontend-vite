import { useState, FormEvent } from "react";
import { Form, Input, Button, addToast } from "@heroui/react";

import { useApi } from "@/services/useApi";
import useUserStore from "@/store/useUserStore";

export default function InvitesModal() {
  const api = useApi();
  const { user } = useUserStore();
  const orgId = user?.organizationId;

  const { mutate: createInvite } =
    api.invites.useCreateOrganizationInvite(orgId);

  const { refetch: refetchInvites } = api.invites.useOrganizationInvites(orgId);

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");

  const [submitted, setSubmitted] = useState<{
    [key: string]: FormDataEntryValue;
  } | null>(null);

  const handleCreateInvite = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.currentTarget));

    setSubmitted(data);
    createInvite(data, {
      onSuccess: (result) => {
        setLoading(false);
        setEmail("");
        addToast({
          title: "Inbjudan skickad",
          description: `En inbjudan har skickats till ${data.email}`,
          timeout: 5000,
          icon: "mingcute:check-circle-fill",
        });

        // Manually refetch invites if invalidation doesn't work
        refetchInvites();
      },
      onError: (error) => {
        setLoading(false);
        addToast({
          title: "Fel vid inbjudan",
          description:
            error instanceof Error ? error.message : "Något gick fel",
          timeout: 5000,
          color: "danger",
        });
      },
    });
  };

  return (
    <>
      <Form className="w-full max-w-xs" onSubmit={handleCreateInvite}>
        <Input
          isRequired
          errorMessage="Please enter a valid email"
          label="Email"
          labelPlacement="outside"
          name="email"
          placeholder="Enter your email"
          type="email"
        />
        <Button type="submit" variant="bordered" isDisabled={loading}>
          {loading ? (
            <>
              {/* <Spinner size="sm" color="white" /> */}
              <span className="ml-2">Skickar...</span>
            </>
          ) : (
            "Skicka inbjudan"
          )}
        </Button>
        {submitted && (
          <div className="text-small text-default-500">
            You submitted: <code>{JSON.stringify(submitted)}</code>
          </div>
        )}
      </Form>
    </>
  );
}
