import {
  APPLICATION_JSON,
  HEADERS,
  METHODS,
} from "../constants/constants";
import { API_BASE_URL } from "./api-config";

type QueryParamValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | Array<string | number | boolean | null | undefined>;

type JsonBody = object | unknown[];
type QueryParams = object;

export interface ApiRequestOptions extends Omit<
  RequestInit,
  "body" | "headers"
> {
  body?: BodyInit | JsonBody | null;
  headers?: HeadersInit;
  query?: QueryParams;
}

export class ApiError extends Error {
  status: number;
  path: string;
  responseBody?: unknown;

  constructor({
    message,
    path,
    responseBody,
    status,
  }: {
    message: string;
    path: string;
    responseBody?: unknown;
    status: number;
  }) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.path = path;
    this.responseBody = responseBody;
  }
}

const buildUrl = (path: string, query?: QueryParams): string => {
  const url = new URL(path, API_BASE_URL);

  if (!query) {
    return url.toString();
  }

  Object.entries(query as Record<string, QueryParamValue>).forEach(
    ([key, value]) => {
      if (value === null || value === undefined) {
        return;
      }

      if (Array.isArray(value)) {
        value.forEach((item) => {
          if (item !== null && item !== undefined) {
            url.searchParams.append(key, String(item));
          }
        });

        return;
      }

      url.searchParams.set(key, String(value));
    },
  );

  return url.toString();
};

const isJsonSerializableBody = (
  body: ApiRequestOptions["body"],
): body is JsonBody => {
  return (
    typeof body === "object" && body !== null && !(body instanceof FormData)
  );
};

const createHeaders = (
  headers?: HeadersInit,
  body?: ApiRequestOptions["body"],
): Headers => {
  const requestHeaders = new Headers(headers);

  if (!requestHeaders.has(HEADERS.ACCEPT)) {
    requestHeaders.set(HEADERS.ACCEPT, APPLICATION_JSON);
  }

  if (isJsonSerializableBody(body) && !requestHeaders.has(HEADERS.CONTENT_TYPE)) {
    requestHeaders.set(HEADERS.CONTENT_TYPE, APPLICATION_JSON);
  }

  return requestHeaders;
};

const serializeBody = (
  body?: ApiRequestOptions["body"],
): BodyInit | null | undefined => {
  if (body === undefined) {
    return undefined;
  }

  if (body === null) {
    return null;
  }

  if (isJsonSerializableBody(body)) {
    return JSON.stringify(body);
  }

  return body;
};

const parseResponseBody = async (response: Response): Promise<unknown> => {
  if (response.status === 204 || response.status === 205) {
    return undefined;
  }

  const contentType = response.headers.get(HEADERS.CONTENT_TYPE);
  const contentLength = response.headers.get("Content-Length");

  if (contentLength === "0") {
    return undefined;
  }

  const rawBody = await response.text();

  if (!rawBody.trim()) {
    return undefined;
  }

  if (contentType?.includes(APPLICATION_JSON)) {
    return JSON.parse(rawBody) as unknown;
  }

  return rawBody;
};

const parseResponse = async <T>(response: Response): Promise<T> => {
  return (await parseResponseBody(response)) as T;
};

export const request = async <T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> => {
  const { body, headers, query, ...init } = options;

  const response = await fetch(buildUrl(path, query), {
    ...init,
    headers: createHeaders(headers, body),
    body: serializeBody(body),
  });

  if (!response.ok) {
    const responseBody = await parseResponseBody(response);
    const message =
      typeof responseBody === "object" &&
      responseBody !== null &&
      "message" in responseBody &&
      typeof responseBody.message === "string"
        ? responseBody.message
        : `Request failed with status ${response.status}`;

    throw new ApiError({
      message,
      path,
      responseBody,
      status: response.status,
    });
  }

  return parseResponse<T>(response);
};

export const get = <T>(path: string, options: ApiRequestOptions = {}) =>
  request<T>(path, { ...options, method: METHODS.GET });

export const post = <T>(path: string, options: ApiRequestOptions = {}) =>
  request<T>(path, { ...options, method: METHODS.POST });

export const put = <T>(path: string, options: ApiRequestOptions = {}) =>
  request<T>(path, { ...options, method: METHODS.PUT });

export const patch = <T>(path: string, options: ApiRequestOptions = {}) =>
  request<T>(path, { ...options, method: METHODS.PATCH });

export const remove = <T>(path: string, options: ApiRequestOptions = {}) =>
  request<T>(path, { ...options, method: METHODS.DELETE });
