import { UseQueryOptions, UseMutationOptions } from "@tanstack/react-query";

export type Id = string | number;

export interface Entity {
  id: Id;
}

export type RequestMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface RequestOptions {
  method?: RequestMethod;
  headers?: Record<string, string>;
  body?: any;
  credentials?: RequestCredentials;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

/**
 * Options for list query hooks
 */
export type FetchListOptions<T> = Omit<
  UseQueryOptions<
    PaginatedResponse<T>,
    Error,
    PaginatedResponse<T>,
    readonly unknown[]
  >,
  "queryKey" | "queryFn"
>;

/**
 * Options for fetching a single entity by ID
 */
export type FetchByIdOptions<T> = Omit<
  UseQueryOptions<T, Error, T, readonly unknown[]>,
  "queryKey" | "queryFn"
>;

/**
 * Options for creating a new entity
 */
export type CreateOptions<T, TInput> = Omit<
  UseMutationOptions<T, Error, TInput, unknown>,
  "mutationFn"
>;

/**
 * Options for updating an existing entity
 */
export type UpdateOptions<T, TInput> = Omit<
  UseMutationOptions<T, Error, { id: Id; data: TInput }, unknown>,
  "mutationFn"
>;

/**
 * Options for deleting an entity
 */
export type DeleteOptions<T> = Omit<
  UseMutationOptions<T, Error, Id, unknown>,
  "mutationFn"
>;
