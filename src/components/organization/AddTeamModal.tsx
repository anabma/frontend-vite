import { useState } from "react";
import { Snippet, Button, addToast } from "@heroui/react";

import { useApi } from "@/services/useApi";
import useUserStore from "@/store/useUserStore";
import { IUser } from "@/types";

export default function AddTeamModal({ user }: { user: IUser }) {
  // const api = useApi();
  // const { user } = useUserStore();
  // const orgId = user?.organizationId;
  // const [deletingId, setDeletingId] = useState<string | null>(null);

  // const { data: inviteResponse, refetch: refetchInvites } =
  //   api.invites.useOrganizationInvites(orgId);
  // const invites = inviteResponse?.data || [];

  // const { mutate: deleteInvite } =
  //   api.invites.useDeleteOrganizationInvite(orgId);

  // function handleDelete(invite: IInvitationCode) {
  //   setDeletingId(invite.id);

  //   deleteInvite(
  //     { inviteId: invite.id },
  //     {
  //       onSuccess: () => {
  //         // Show toast after successful deletion
  //         addToast({
  //           title: "Inbjudan har tagits bort",
  //           timeout: 5000,
  //           icon: "mingcute:check-circle-fill",
  //         });

  //         refetchInvites();

  //         setDeletingId(null);
  //       },
  //       onError: (error) => {
  //         addToast({
  //           title: "Fel vid borttagning",
  //           description:
  //             error instanceof Error ? error.message : "Något gick fel",
  //           timeout: 5000,
  //           color: "danger",
  //         });

  //         setDeletingId(null);
  //       },
  //     }
  //   );
  // }

  return (
    <>
      {user.fullName}
    </>
  );
}
