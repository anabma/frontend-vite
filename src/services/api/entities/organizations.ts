import { QueryClient } from "@tanstack/react-query";

import { createApiHooks } from "../hooks";
import { createSingleParamQuery } from "../queries";

import { IOrganization, IUser } from "@/types";

export const createOrgApiHooks = (queryClient: QueryClient) => {
  return {
    // All crud operations:
    ...createApiHooks<IOrganization>("organizations", queryClient),
    // Or pick and choose which ones to use:
    // useList,
    // useById,
    // useCreate,
    // useUpdate,
    // useDelete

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
  };
};
