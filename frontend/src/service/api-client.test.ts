import { afterEach, describe, expect, it, vi } from "vitest";
import {
  APPLICATION_JSON,
  HEADERS,
  METHODS,
} from "../constants/constants";
import { ApiError, get, post, request } from "./api-client";

describe("api-client", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("adds default accept header and serializes query params", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(JSON.stringify([]), {
          status: 200,
          headers: { [HEADERS.CONTENT_TYPE]: APPLICATION_JSON },
        }),
      );

    await get("/tasks", { query: { search: "hello", isCompleted: false } });

    const [url, options] = fetchMock.mock.calls[0];
    const headers = options?.headers as Headers;

    expect(String(url)).toContain("/tasks?search=hello&isCompleted=false");
    expect(options?.method).toBe(METHODS.GET);
    expect(headers.get(HEADERS.ACCEPT)).toBe(APPLICATION_JSON);
  });

  it("adds content-type for serializable bodies", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { [HEADERS.CONTENT_TYPE]: APPLICATION_JSON },
        }),
      );

    await post("/tasks", { body: { title: "Create tests" } });

    const [, options] = fetchMock.mock.calls[0];
    const headers = options?.headers as Headers;

    expect(headers.get(HEADERS.CONTENT_TYPE)).toBe(APPLICATION_JSON);
    expect(options?.body).toBe(JSON.stringify({ title: "Create tests" }));
  });

  it("preserves explicit headers provided by the caller", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response("ok", { status: 200 }));

    await request("/tasks", {
      method: METHODS.POST,
      headers: {
        [HEADERS.ACCEPT]: "text/plain",
        [HEADERS.CONTENT_TYPE]: "text/plain",
      },
      body: "raw-body",
    });

    const [, options] = fetchMock.mock.calls[0];
    const headers = options?.headers as Headers;

    expect(headers.get(HEADERS.ACCEPT)).toBe("text/plain");
    expect(headers.get(HEADERS.CONTENT_TYPE)).toBe("text/plain");
    expect(options?.body).toBe("raw-body");
  });

  it("returns undefined for 204 responses", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 204 }));

    await expect(get("/tasks")).resolves.toBeUndefined();
  });

  it("parses json responses", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { [HEADERS.CONTENT_TYPE]: APPLICATION_JSON },
      }),
    );

    await expect(get<{ success: boolean }>("/tasks")).resolves.toEqual({
      success: true,
    });
  });

  it("throws ApiError with message, status and path on non-ok responses", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ message: "No autorizado" }), {
        status: 401,
        headers: { [HEADERS.CONTENT_TYPE]: APPLICATION_JSON },
      }),
    );

    try {
      await get("/tasks");
    } catch (error) {
      expect(error).toBeInstanceOf(ApiError);
      expect(error).toMatchObject({
        message: "No autorizado",
        status: 401,
        path: "/tasks",
      });
    }
  });
});
