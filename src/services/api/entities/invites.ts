import { QueryClient } from "@tanstack/react-query";

import { createApiHooks } from "../hooks";
import { createSingleParamQuery } from "../queries";

import { IInvitationCode } from "@/types/models/invitecode";

export const createInviteApiHooks = (queryClient: QueryClient) => {
  return {
    // Get invitation codes for an organization
    useOrganizationInvites: createSingleParamQuery<
      IInvitationCode,
      "orgId",
      string | undefined
    >({
      resource: "organizations",
      paramName: "orgId",
      queryKeyPrefix: ["organizations", "invites"],
      endpointBuilder: (resource, paramName, value) =>
        value ? `${resource}/${value}/invites` : "",
      enabled: (params) => !!params.orgId,
    }),

    // Create an invitation for an organization
    useCreateOrganizationInvite: (orgId: string | undefined) => {
      const mutation = createApiHooks<IInvitationCode>(
        "invites",
        queryClient,
      ).useCreate();

      return {
        ...mutation,
        mutateAsync: async (data: { email: string }) => {
          if (!orgId) throw new Error("Organization ID is required");

          // Use the invites endpoint with organization prefix
          const response = await fetch(`/api/organizations/${orgId}/invites`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
          });

          if (!response.ok) {
            const error = await response.json();

            throw new Error(error.message || "Failed to create invitation");
          }

          return response.json();
        },
      };
    },
  };
};
