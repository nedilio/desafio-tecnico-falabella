export const DEFAULT_API_URL = "http://localhost:3000";
export const TASKS_PATH = "/tasks";

export const SEARCH_DEBOUNCE_MS = 300;

export const HEADERS = {
  ACCEPT: "Accept",
  CONTENT_TYPE: "Content-Type",
} as const;
export const APPLICATION_JSON = "application/json";

export const METHODS: Record<string, string> = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  PATCH: "PATCH",
  DELETE: "DELETE",
} as const;
