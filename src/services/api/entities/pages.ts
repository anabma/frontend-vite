import { QueryClient, useMutation, useQuery } from "@tanstack/react-query";

import { createApiHooks } from "../hooks";
import apiClient from "../client";

import { IPage, ISection } from "@/types";

interface PageSectionUpdatePayload {
  content: string; // "title" or "text"
  updatedData: string;
}

export const createPagesApiHooks = (queryClient: QueryClient) => {
  return {
    ...createApiHooks<IPage>("pages", queryClient),

    // Get full configuration for all pages
    useConfig: () => {
      return useQuery({
        queryKey: ["pages", "config"],
        queryFn: async () => {
          const response = await apiClient<{ data: Record<string, IPage> }>(
            "pages/config",
          );

          return response.data;
        },
      });
    },

    // Get iterable pages list specifically
    useIterablePages: () => {
      return useQuery({
        queryKey: ["pages", "iterable"],
        queryFn: async () => {
          const response = await apiClient<{ data: string[] }>(
            "pages/iterable",
          );

          return response.data;
        },
      });
    },

    // Get specific page content by section and content type
    usePageContent: (page: string, sectionId: string, content: string) => {
      return useQuery({
        queryKey: ["pages", page, sectionId, content],
        queryFn: async () => {
          const response = await apiClient<{ data: string }>(
            `pages/${page}/content?content=${content}&id=${sectionId}`,
          );

          return response.data;
        },
        enabled: !!page && !!sectionId && !!content,
      });
    },

    // Create a new section on a page
    useCreatePageSection: () => {
      return useMutation({
        mutationFn: async ({
          page,
          section,
        }: {
          page: string;
          section: { sectionId: string; title: string; text: string };
        }) => {
          const response = await apiClient<{ data: ISection }>(
            `pages/${page}/section`,
            {
              method: "POST",
              body: JSON.stringify(section),
            },
          );

          return response.data;
        },
        onSuccess: (_, variables) => {
          queryClient.invalidateQueries({
            queryKey: ["pages", variables.page],
          });
          queryClient.invalidateQueries({ queryKey: ["pages", "config"] });
        },
      });
    },

    // Update a section on a page
    useUpdatePageSection: () => {
      return useMutation({
        mutationFn: async ({
          page,
          sectionId,
          update,
        }: {
          page: string;
          sectionId: string;
          update: PageSectionUpdatePayload;
        }) => {
          const response = await apiClient<{ data: ISection }>(
            `pages/${page}/section/${sectionId}`,
            {
              method: "PUT",
              body: JSON.stringify(update),
            },
          );

          return response.data;
        },
        onSuccess: (_, variables) => {
          queryClient.invalidateQueries({
            queryKey: ["pages", variables.page],
          });
          queryClient.invalidateQueries({ queryKey: ["pages", "config"] });
          queryClient.invalidateQueries({
            queryKey: ["pages", variables.page, variables.sectionId],
          });
        },
      });
    },

    // Delete a section from a page
    useDeletePageSection: () => {
      return useMutation({
        mutationFn: async ({
          page,
          sectionId,
        }: {
          page: string;
          sectionId: string;
        }) => {
          const response = await apiClient<{ data: string }>(
            `pages/${page}/section/${sectionId}`,
            {
              method: "DELETE",
            },
          );

          return response.data;
        },
        onSuccess: (_, variables) => {
          queryClient.invalidateQueries({
            queryKey: ["pages", variables.page],
          });
          queryClient.invalidateQueries({ queryKey: ["pages", "config"] });
        },
      });
    },
  };
};
