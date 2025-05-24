import { retryFetch } from "./retryFetch";

import { API_BASE_URL } from "@/config/api";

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
const apiClient = async <T>(
  endpoint: string,
  options: RequestInit & { body?: unknown } = {},
  { body, headers = {}, ...customConfig }: RequestInit & { body?: unknown } = {},
): Promise<T> => {
  const config: RequestInit = {
    method: customConfig.method || (body ? "POST" : "GET"),
    ...customConfig,
    headers: {
      ...(!(body instanceof FormData) && {
        "Content-Type": "application/json",
      }),
      ...headers,
    },
    credentials: "include", // Include credentials for auth cookies
  };

  //*TODO const token = localStorage.getItem("authToken");

  // Handle different body types
  if (body) {
    if (body instanceof FormData) {
      // FormData should be sent as-is
      config.body = body;
    } else if (typeof body === "string") {
      // If body is already a string, use it directly
      config.headers = {
        ...config.headers,
        "Content-Type": "application/json",
      };
      config.body = body;
    } else {
      // For objects, stringify and set appropriate header
      config.headers = {
        ...config.headers,
        "Content-Type": "application/json",
      };
      config.body = JSON.stringify(body);
    }
  }

  try {
    const response = await retryFetch(
      `${API_BASE_URL}/${endpoint.replace(/^\/*/, "")}`,
      config,
      { retries: 3, retryDelay: 1000 }
    );

    // Log response for debugging
    console.log(`API Response: ${response.status} ${response.statusText}`);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({
        message: response.statusText,
      }));

      throw new ApiError(
        errorData.message || "An error occurred",
        response.status,
        errorData
      );
    }

    return await response.json();
  } catch (error) {
    console.error("API Request Failed:", error);
    throw error;
  }
};

export default apiClient;
