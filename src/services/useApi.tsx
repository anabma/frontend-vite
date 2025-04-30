import { useQueryClient } from "@tanstack/react-query";

import { createTeamApiHooks } from "./api/entities/teams";
import { createOrgcourseApiHooks } from "./api/entities/orgcourses";

export function useApi() {
  const queryClient = useQueryClient();

  return {
    teams: createTeamApiHooks(queryClient),
    orgcourses: createOrgcourseApiHooks(queryClient),
    // users: createUserApiHooks(queryClient),
    // courses: createCourseApiHooks(queryClient),
  };
}
