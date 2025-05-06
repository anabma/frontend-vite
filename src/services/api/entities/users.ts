import { QueryClient } from "@tanstack/react-query";

import { createApiHooks } from "../hooks";
import { createParameterizedQuery } from "../queries";

import { IUser } from "@/types";

export const createUserApiHooks = (queryClient: QueryClient) => {
  return {
    ...createApiHooks<IUser>("users", queryClient),

    useFilterUsers: createParameterizedQuery<
      IUser,
      { role?: string; organizationId?: string }
    >({
      resource: "users",
      queryKeyPrefix: "filtered-users",
      // Optional: transform params if needed
      paramTransformer: (params) => params,
      // Only run the query if at least one filter parameter is provided
      enabledFn: (params) => Boolean(params.role || params.organizationId),
    }),
  };
};
