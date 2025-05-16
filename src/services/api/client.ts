const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

import { RequestOptions } from "./types";

/**
 * Custom error class for API request failures
 * @class ApiError
 * @extends Error
 */
export class ApiError extends Error {
  status: number;
  data: any;

  /**
   * Creates an instance of ApiError
   * @param {string} message - Error message
   * @param {number} status - HTTP status code of the error
   * @param {any} [data] - Additional error data returned from the API
   */
  constructor(message: string, status: number, data?: any) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

/**
 * Base client for making API requests with automatic error handling
 *
 * @template T - The expected return type of the API response
 * @param {string} endpoint - The API endpoint to call (without base URL)
 * @param {RequestOptions} [options] - Request configuration options
 * @param {string} [options.method='GET'] - HTTP method to use
 * @param {any} [options.body] - Request body (will be JSON stringified)
 * @param {Record<string, string>} [options.headers] - Custom headers to include
 * @param {RequestCredentials} [options.credentials] - Credentials mode ('include' by default)
 * @returns {Promise<T>} A promise that resolves to the typed API response
 * @throws {ApiError} When the request fails or returns a non-2xx status code
 *
 * @example
 * // GET request
 * const users = await apiClient<User[]>('users');
 *
 * @example
 * // POST request with body
 * const newUser = await apiClient<User>('users', {
 *   method: 'POST',
 *   body: { name: 'John Doe', email: 'john@example.com' }
 * });
 *
 * @example
 * // Handle errors
 * try {
 *   const data = await apiClient('endpoint');
 * } catch (error) {
 *   if (error instanceof ApiError) {
 *     console.error(`API Error ${error.status}: ${error.message}`);
 *   }
 * }
 */
async function apiClient<T>(
  endpoint: string,
  { method = "GET", body, headers, ...customConfig }: RequestOptions = {},
): Promise<T> {
  const config: RequestInit = {
    method,
    headers: {
      ...headers,
    },
    credentials: "include",
    ...customConfig,
  };

  // Handle different body types
  if (body instanceof FormData) {
    // Don't set Content-Type for FormData - browser will set it with proper boundary
    config.body = body;
  } else if (body) {
    // For JSON data, set Content-Type and stringify
    config.headers = {
      "Content-Type": "application/json",
      ...config.headers,
    };
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_URL}/${endpoint}`, config);

    // Handle 204 No Content responses
    if (response.status === 204) {
      return {} as T;
    }

    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(
        data.message || "An error occurred during the API request",
        response.status,
        data,
      );
    }

    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    // Handle network errors or JSON parsing errors
    throw new ApiError(
      error instanceof Error ? error.message : "Unknown error",
      500,
    );
  }
}

export default apiClient;
