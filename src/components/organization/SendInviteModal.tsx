import { useState, FormEvent } from "react";
import { Form, Input, Button, addToast, Snippet } from "@heroui/react";

import { useApi } from "@/services/useApi";
import useUserStore from "@/store/useUserStore";
import { IInvitationCode } from "@/types";

interface ResultResponse {
  data: any;
}

export default function InvitesModal() {
  const api = useApi();
  const { user } = useUserStore();
  const orgId = user?.organizationId;

  const { mutate: createInvite } =
    api.invites.useCreateOrganizationInvite(orgId);

  const { refetch: refetchInvites } = api.invites.useOrganizationInvites(orgId);

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [inviteCode, setInviteCode] = useState<string | null>(null);

  const [submitted, setSubmitted] = useState<{
    [key: string]: FormDataEntryValue;
  } | null>(null);

  const handleCreateInvite = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.currentTarget));

    setSubmitted(data);
    createInvite(
      { email: data.email as string },
      {
        onSuccess: (result: ResultResponse) => {
          setLoading(false);
          setEmail("");

          if (result?.data?.code) {
            setInviteCode(result.data.code);
          }

          addToast({
            title: "Inbjudan skickad",
            description: `En inbjudan har skickats till ${data.email}`,
            timeout: 5000,
            icon: "mingcute:check-circle-fill",
          });
          refetchInvites();
        },
        onError: (error: unknown) => {
          setLoading(false);
          setInviteCode(null);
          addToast({
            title: "Fel vid inbjudan",
            description:
              error instanceof Error ? error.message : "Något gick fel",
            timeout: 5000,
            color: "danger",
          });
        },
      }
    );
  };

  return (
    <>
      {submitted && (
        <div className="text-default-500 text-center">
          <Snippet size="lg">{inviteCode}</Snippet>
          <p className="text-medium text-gray-500 mt-1">
            Dela denna kod med användaren för att de ska kunna registrera sig.
          </p>
        </div>
      )}
      <Form className="w-full flex-row" onSubmit={handleCreateInvite}>
        <Input
          isRequired
          errorMessage="Ange en giltig epostadress"
          label="Email"
          name="email"
          placeholder="Fyll i emailadress"
          type="email"
          className="inline-block"
        />
        <Button
          type="submit"
          variant="bordered"
          isDisabled={loading}
          className="m-2"
        >
          {loading ? (
            <>
              {/* <Spinner size="sm" color="white" /> */}
              <span className="ml-2">Skickar...</span>
            </>
          ) : (
            "Skicka inbjudan"
          )}
        </Button>
      </Form>
    </>
  );
}
