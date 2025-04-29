import { QueryClient } from "@tanstack/react-query";

import { createApiHooks } from "../hooks";
import { createSingleParamQuery } from "../queries";

import { ITeam } from "@/types";

export const createTeamApiHooks = (queryClient: QueryClient) => {
  return {
    ...createApiHooks<ITeam>("teams", queryClient),

    // Get teams by organization
    useByOrganization: createSingleParamQuery<ITeam, "org", string | undefined>(
      {
        resource: "teams",
        paramName: "org",
        queryKeyPrefix: ["teams", "org"],
      },
    ),
  };
};

// Add any team-specific operations that aren't covered by the generic CRUD
export const useAddCoachToTeam = (queryClient: QueryClient) => {
  // Implement custom team-specific operations
};
