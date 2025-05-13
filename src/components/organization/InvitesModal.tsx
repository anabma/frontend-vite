import { useApi } from "@/services/useApi";
import useUserStore from "@/store/useUserStore";
import { useUser } from "@heroui/react";
import { IInvitationCode } from "@/types";

export default function InvitesModal() {
  const api = useApi();
  const { user } = useUserStore();
  const orgId = user?.organizationId;

  const { data: inviteResponse } = api.invites.useOrganizationInvites(orgId);
  const invites = inviteResponse?.data || [];

  return (
    <>
      {invites.length > 0 ? (
        invites.map((invite: IInvitationCode) => (
          <div key={invite.code}>{invite.email}</div>
        ))
      ) : (
        <div>Inga väntande inbjudningar.</div>
      )}
    </>
  );
}
