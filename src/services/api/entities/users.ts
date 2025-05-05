import { QueryClient } from "@tanstack/react-query";

import { createApiHooks } from "../hooks";

import { IUser } from "@/types";
export const createUserApiHooks = (queryClient: QueryClient) => {
  return {
    ...createApiHooks<IUser>("users", queryClient),
  };
};
