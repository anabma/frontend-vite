import { QueryClient } from "@tanstack/react-query";

import { createApiHooks } from "../hooks";
import { createParameterizedQuery } from "../queries";

import { IUser } from "@/types";

export const createUserApiHooks = (queryClient: QueryClient) => {
  return {
    ...createApiHooks<IUser>("users", queryClient),

    useFilterUsers: createParameterizedQuery<
      IUser,
      {
        organizationId?: string;
        role?: string;
        courseId?: string;
        include?: string;
      }
    >({
      resource: "users",
      queryKeyPrefix: "filtered-users",
      paramTransformer: (params) => {
        const transformed: Record<string, string> = {};

        if (params.organizationId)
          transformed.organizationId = params.organizationId;
        if (params.role) transformed.role = params.role;
        if (params.courseId) transformed.courseId = params.courseId;
        if (params.include) transformed.include = params.include;

        return transformed;
      },
      enabledFn: (params) => true, // Can be used without any parameters
    }),
  };
};
