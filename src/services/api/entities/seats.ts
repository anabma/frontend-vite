import {
  QueryClient,
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import apiClient from "../client";
import { createApiHooks } from "../hooks";
import { createSingleParamQuery } from "../queries";

import { ISeat } from "@/types";

export const createSeatApiHooks = (queryClient: QueryClient) => {
  const { useById } = createApiHooks<ISeat>("seats", queryClient);

  return {
    useById,

    // Get all seats for an organization
    useOrganizationSeats: createSingleParamQuery<
      ISeat,
      "orgId",
      string | undefined
    >({
      resource: "organizations",
      paramName: "orgId",
      queryKeyPrefix: ["organizations", "seats"],
      endpointBuilder: (resource, paramName, value) =>
        value ? `${resource}/${value}/seats` : "",
      enabled: (params) => !!params.orgId,
    }),

    // Get available seats for an organization - using the available=true query param
    getAvailableSeats: async (orgId: string) => {
      if (!orgId) {
        throw new Error("Organization ID is required");
      }

      return apiClient<{ data: ISeat[]; meta?: { total: number } }>(
        `organizations/${orgId}/seats?available=true`,
      );
    },

    // React Query hook version for getting available seats
    useAvailableSeats: (orgId: string | undefined) => {
      return useQuery({
        queryKey: ["organizations", "seats", orgId, "available"],
        queryFn: async () => {
          if (!orgId) {
            return { data: [], meta: { total: 0 } };
          }

          return apiClient<{ data: ISeat[]; meta?: { total: number } }>(
            `organizations/${orgId}/seats?available=true`,
          );
        },
        enabled: !!orgId,
      });
    },

    // Get a specific seat by ID for an organization
    useOrganizationSeatById: (
      orgId: string | undefined,
      seatId: string | undefined,
    ) => {
      // Use your existing useQuery from React Query
      return useQuery({
        queryKey: ["organizations", "seats", orgId, seatId],
        queryFn: async () => {
          if (!orgId || !seatId) {
            return { data: null, meta: { total: 0 } };
          }

          return apiClient<{ data: ISeat; meta?: { total: number } }>(
            `organizations/${orgId}/seats/${seatId}`,
          );
        },
        enabled: !!orgId && !!seatId,
      });
    },

    // Update a seat (for assigning/unassigning users)
    useUpdateSeat: () => {
      const queryClient = useQueryClient();

      return useMutation({
        mutationFn: async ({
          orgId,
          seatId,
          data,
        }: {
          orgId: string;
          seatId: string;
          data: { userId: string };
        }) => {
          if (!orgId || !seatId) {
            throw new Error("Organization ID and Seat ID are required");
          }

          return apiClient<{ data: ISeat }>(
            `organizations/${orgId}/seats/${seatId}`,
            {
              method: "PUT",
              body: JSON.stringify(data),
            },
          );
        },
        onSuccess: (_, variables) => {
          // Invalidate relevant queries when a seat is updated
          const { orgId } = variables;

          queryClient.invalidateQueries({
            queryKey: ["organizations", "seats"],
          });

          if (orgId) {
            queryClient.invalidateQueries({
              queryKey: ["organizations", "seats", orgId],
            });

            queryClient.invalidateQueries({
              queryKey: ["organizations", "seats", orgId, "available"],
            });
          }

          queryClient.invalidateQueries({
            queryKey: ["users"],
          });

          const userId = variables.data.userId;

          if (userId && userId !== "") {
            queryClient.invalidateQueries({
              queryKey: ["users", userId],
            });
          }
        },
      });
    },
  };
};
