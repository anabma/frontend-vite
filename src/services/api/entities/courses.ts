import { QueryClient } from "@tanstack/react-query";

import { createApiHooks } from "../hooks";

import { ICourse } from "@/types";
export const createCourseApiHooks = (queryClient: QueryClient) => {
  return {
    ...createApiHooks<ICourse>("courses", queryClient),
  };
};
