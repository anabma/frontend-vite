import { useQueryClient } from "@tanstack/react-query";

import { createTeamApiHooks } from "./api/entities/teams";

export function useApi() {
  const queryClient = useQueryClient();

  return {
    teams: createTeamApiHooks(queryClient),
    // users: createUserApiHooks(queryClient),
    // courses: createCourseApiHooks(queryClient),
  };
}
