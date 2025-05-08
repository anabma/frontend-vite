import { QueryClient } from "@tanstack/react-query";

import { createApiHooks } from "../hooks";

import { IDocument } from "@/types";

export const createDocumentApiHooks = (queryClient: QueryClient) => {
  const { useList, useCreate, useUpdate, useDelete } =
    createApiHooks<IDocument>("documents", queryClient);

  return {
    useList,
    useCreate,
    useUpdate,
    useDelete,
  };
};
