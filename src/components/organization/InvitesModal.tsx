import { Snippet, Button } from "@heroui/react";

import { useApi } from "@/services/useApi";
import useUserStore from "@/store/useUserStore";
import { IInvitationCode } from "@/types";

export default function InvitesModal() {
  const api = useApi();
  const { user } = useUserStore();
  const orgId = user?.organizationId;

  const { data: inviteResponse } = api.invites.useOrganizationInvites(orgId);
  const invites = inviteResponse?.data || [];

  function handleDelete(invite: IInvitationCode) {

  }

  return (
    <>
      {invites.length > 0 ? (
        invites.map((invite: IInvitationCode) => (
          <div key={invite.code} className="list-card flex gap-2 items-center">
            <div className="flex-1">{invite.email}</div>
            <Snippet>{invite.code}</Snippet>
            <Button color="warning" onPress={() => handleDelete(invite)}>Ta bort inbjudan</Button>
          </div>
        ))
      ) : (
        <div>Inga väntande inbjudningar.</div>
      )}
    </>
  );
}
