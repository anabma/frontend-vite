import { QueryClient } from "@tanstack/react-query";

import { createApiHooks } from "../hooks";
import { createSingleParamQuery } from "../queries";

import { ITeam } from "@/types";

export const createTeamApiHooks = (queryClient: QueryClient) => {
  // const { useList, useById, useCreate } = createApiHooks<ITeam>("teams", queryClient);
  return {
    // All crud operations:
    ...createApiHooks<ITeam>("teams", queryClient),
    // Or pick and choose which ones to use:
    // useList,
    // useById,
    // useCreate,
    // useUpdate,
    // useDelete

    // Get teams by organization (query parameter)
    useByOrganization: createSingleParamQuery<ITeam, "org", string | undefined>(
      {
        resource: "teams",
        paramName: "org",
      },
    ),
  };
};

// Add any team-specific operations that aren't covered by the generic CRUD
export const useAddCoachToTeam = (queryClient: QueryClient) => {
  // Implement custom team-specific operations
};
