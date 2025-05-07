import { QueryClient } from "@tanstack/react-query";

import { createApiHooks } from "../hooks";
import { createSingleParamQuery } from "../queries";

import { IOrganization, IUser, IInvitationCode } from "@/types";

export const createOrgApiHooks = (queryClient: QueryClient) => {
  return {
    // All crud operations:
    ...createApiHooks<IOrganization>("organizations", queryClient),

    // Query for organization users
    useOrganizationUsers: createSingleParamQuery<
      IUser,
      "organizationId",
      string | undefined // Allow undefined here
    >({
      resource: "organizations",
      paramName: "organizationId",
      queryKeyPrefix: ["organizations", "users"],
      endpointBuilder: (resource, paramName, value) =>
        value ? `${resource}/${value}/users` : "",
      enabled: (params) => !!params.organizationId,
    }),

    // Add invitation code queries
    useOrganizationInvites: createSingleParamQuery<
      IInvitationCode,
      "organizationId",
      string | undefined
    >({
      resource: "organizations",
      paramName: "organizationId",
      queryKeyPrefix: ["organizations", "invites"],
      endpointBuilder: (resource, paramName, value) =>
        value ? `${resource}/${value}/invites` : "",
      enabled: (params) => !!params.organizationId,
    }),
  };
};
