import { UseQueryOptions, useQuery } from "@tanstack/react-query";

import apiClient from "./client";
import { PaginatedResponse } from "./types";

/**
 * Options for creating a query with parameters
 */
export interface CreateParameterizedQueryOptions<
  T,
  TParams extends Record<string, any>,
> {
  /** Base resource endpoint */
  resource: string;

  /** Query key prefix */
  queryKeyPrefix?: string;

  /** Parameter transformation function */
  paramTransformer?: (params: TParams) => Record<string, any>;

  /** Function to determine if the query should be enabled */
  enabledFn?: (params: TParams) => boolean;
}

/**
 * Creates a hook for fetching data with parameterized queries
 *
 * @template T - The response data type
 * @template TParams - The query parameters type
 * @param options - Configuration options for the parameterized query
 * @returns A hook that takes parameters and React Query options
 *
 * @example
 * // Create a hook for fetching teams by organization
 * const useTeamsByOrganization = createParameterizedQuery<Team[], { orgId: string }>({
 *   resource: 'teams',
 *   queryKeyPrefix: 'teams',
 *   enabledFn: (params) => !!params.orgId
 * });
 *
 * // Use in component
 * const { data } = useTeamsByOrganization({ orgId: '123' });
 */
export function createParameterizedQuery<
  T,
  TParams extends Record<string, any> = Record<string, any>,
>(options: CreateParameterizedQueryOptions<T, TParams>) {
  const {
    resource,
    queryKeyPrefix = resource,
    paramTransformer = (params) => params,
    enabledFn = () => true,
  } = options;

  return (
    params: TParams,
    queryOptions?: Omit<
      UseQueryOptions<
        PaginatedResponse<T>,
        Error,
        PaginatedResponse<T>,
        readonly unknown[]
      >,
      "queryKey" | "queryFn"
    >,
  ) => {
    // Transform parameters if needed
    const transformedParams = paramTransformer(params);

    // Create query key
    const queryKey = [queryKeyPrefix, transformedParams] as const;

    // Build URL with parameters
    const searchParams = new URLSearchParams();

    Object.entries(transformedParams).forEach(([key, value]) => {
      if (value != null) {
        searchParams.append(key, String(value));
      }
    });

    const queryString = searchParams.toString();
    const endpoint = queryString ? `${resource}?${queryString}` : resource;

    // Create query
    return useQuery<
      PaginatedResponse<T>,
      Error,
      PaginatedResponse<T>,
      readonly unknown[]
    >({
      queryKey,
      queryFn: () => apiClient<PaginatedResponse<T>>(endpoint),
      enabled: enabledFn(params),
      ...queryOptions,
    });
  };
}

/**
 * Creates a hook for fetching data with a single parameter query
 *
 * Simplified version for cases where you just need to filter by one parameter.
 * This is a more concise alternative to createParameterizedQuery when you only
 * need to query by a single value. The hook automatically extracts and returns
 * the data array from paginated responses, handling empty responses safely.
 *
 * @template T - The entity type contained in the response data array
 * @template K - The parameter name (must be a string literal type)
 * @template V - The parameter value type
 *
 * @param options - Configuration options
 * @param options.resource - The API resource path (e.g., 'teams', 'users')
 * @param options.paramName - The name of the query parameter to use
 * @param options.queryKeyPrefix - The prefix for React Query's cache key (string or array)
 * @param options.select - Optional custom selector to transform the response before returning
 *
 * @returns A hook that accepts a parameter value and React Query options, and returns
 *          an array of T (always returns an array, empty if no results)
 *
 * @example
 * // Create a hook for fetching teams by organization ID
 * const useTeamsByOrganization = createSingleParamQuery<Team, 'org', string>({
 *   resource: 'teams',
 *   paramName: 'org',
 *   queryKeyPrefix: ['teams', 'byOrg']
 * });
 *
 * // Use in a component
 * function TeamList() {
 *   const orgId = '123';
 *   const { data: teams, isLoading } = useTeamsByOrganization(orgId);
 *
 *   if (isLoading) return <div>Loading...</div>;
 *
 *   // teams is guaranteed to be an array (never undefined)
 *   return (
 *     <ul>
 *       {teams.map(team => (
 *         <li key={team.id}>{team.name}</li>
 *       ))}
 *     </ul>
 *   );
 * }
 */
export function createSingleParamQuery<T, K extends string, V>(options: {
  resource: string;
  paramName: K;
  queryKeyPrefix?: string | readonly string[];
  select?: (data: PaginatedResponse<T>) => any;
}) {
  const { resource, paramName, queryKeyPrefix = resource, select } = options;

  return (value: V | undefined, queryOptions?: any) => {
    // Build the query key based on prefix type
    const queryKey =
      typeof queryKeyPrefix === "string"
        ? [queryKeyPrefix, paramName, value ?? null]
        : [...queryKeyPrefix, value ?? null];

    // Build endpoint
    const endpoint = value ? `${resource}?${paramName}=${value}` : resource;

    return useQuery<PaginatedResponse<T>, Error, T[]>({
      queryKey,
      queryFn: () => apiClient<PaginatedResponse<T>>(endpoint),
      enabled: !!value,
      // Specify that this select function returns T[]
      select: (data: PaginatedResponse<T>): T[] => {
        // First apply the custom selector if provided
        const selectedData = select ? select(data) : data;

        // Then ensure it's safe to use - if it's an array return it, otherwise empty array
        if (Array.isArray(selectedData)) {
          return selectedData as T[];
        }

        // If it has a data property that's an array, return that
        if (
          selectedData &&
          typeof selectedData === "object" &&
          "data" in selectedData &&
          Array.isArray(selectedData.data)
        ) {
          return selectedData.data as T[];
        }

        // Fallback to empty array
        return [] as T[];
      },
      ...queryOptions,
    });
  };
}
