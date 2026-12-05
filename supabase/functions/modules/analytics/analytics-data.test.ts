import { HttpError } from "../../_shared/errors.ts";
import { isLocalhostHostname, isLocalhostRequest } from "./domain/localhost.ts";
import {
  createAnalyticsHandler,
  dispatchAnalyticsRequest,
  extractVisitRequestContext,
} from "./entrypoint.ts";
import { createAnalyticsModule } from "./index.ts";

function createInsertTrackingClient() {
  const inserted: unknown[] = [];
  const client = {
    from() {
      return {
        insert(payload: unknown) {
          inserted.push(payload);
          return Promise.resolve({ error: null });
        },
      };
    },
    rpc() {
      return Promise.resolve({ data: [{ total_visits: 1 }], error: null });
    },
  };

  return { client, inserted };
}

Deno.test("dispatches an analytics summary operation", async () => {
  const result = await dispatchAnalyticsRequest(
    { resource: "analytics", operation: "summary", input: { daysBack: 30 } },
    {
      summary: async (input) => input,
    },
  );

  if (!result || (result as { daysBack: number }).daysBack !== 30) {
    throw new Error("The analytics summary handler was not called");
  }
});

Deno.test("dispatches the bounded analytics overview operation", async () => {
  const result = await dispatchAnalyticsRequest(
    { resource: "analytics", operation: "overview", input: { daysBack: 30 } },
    {
      overview: async (input) => input,
    },
  );

  if (!result || (result as { daysBack: number }).daysBack !== 30) {
    throw new Error("The analytics overview handler was not called");
  }
});

Deno.test("rejects an unsupported analytics operation", async () => {
  try {
    await dispatchAnalyticsRequest(
      { resource: "analytics", operation: "unknown" },
      {},
    );
  } catch (error) {
    if (
      !(error instanceof HttpError) ||
      error.code !== "INVALID_OPERATION" ||
      error.status !== 400
    ) {
      throw new Error("Unexpected error for an unknown operation");
    }
    return;
  }

  throw new Error("Expected an unknown operation to be rejected");
});

Deno.test("skips recording visits from localhost origins and loopback headers", async () => {
  const localhostHeadersList: Array<Record<string, string>> = [
    { origin: "http://localhost:8080" },
    { origin: "https://sub.localhost:3000" },
    { origin: "http://127.0.0.1:5173" },
    { origin: "http://[::1]:8080" },
    { referer: "http://localhost:8080/about" },
    { "x-forwarded-for": "127.0.0.1, 10.0.0.1" },
    { "x-real-ip": "::1" },
    { "cf-connecting-ip": "::ffff:127.0.0.1" },
  ];

  for (const headers of localhostHeadersList) {
    const { client, inserted } = createInsertTrackingClient();
    const handler = createAnalyticsHandler((req) =>
      createAnalyticsModule(
        client as never,
        extractVisitRequestContext(req.headers),
      )
    );

    const response = await handler(
      new Request("https://example.supabase.co/functions/v1/analytics-data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...headers,
        },
        body: JSON.stringify({
          resource: "analytics",
          operation: "track-visit",
          input: { page_path: "/about", visitor_id: "v-1" },
        }),
      }),
    );

    if (response.status !== 200) {
      throw new Error(`Expected 200 response for ${JSON.stringify(headers)}`);
    }

    const body = await response.json();
    if (body.data !== null) {
      throw new Error(`Expected null data for ${JSON.stringify(headers)}`);
    }

    if (inserted.length !== 0) {
      throw new Error(
        `Expected localhost visit not to insert for ${JSON.stringify(headers)}`,
      );
    }
  }
});

Deno.test("records visits from non-localhost origins and still allows localhost reads", async () => {
  const { client, inserted } = createInsertTrackingClient();
  const handler = createAnalyticsHandler((req) =>
    createAnalyticsModule(
      client as never,
      extractVisitRequestContext(req.headers),
    )
  );

  const trackResponse = await handler(
    new Request("https://example.supabase.co/functions/v1/analytics-data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        origin: "https://icarecenter.org",
        "x-forwarded-for": "203.0.113.10",
      },
      body: JSON.stringify({
        resource: "analytics",
        operation: "track-visit",
        input: { page_path: "/about", visitor_id: "v-1" },
      }),
    }),
  );

  if (trackResponse.status !== 200 || inserted.length !== 1) {
    throw new Error("Expected non-localhost visit to be recorded");
  }

  const readResponse = await handler(
    new Request("https://example.supabase.co/functions/v1/analytics-data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        origin: "http://localhost:8080",
      },
      body: JSON.stringify({
        resource: "analytics",
        operation: "summary",
        input: { daysBack: 30 },
      }),
    }),
  );

  if (readResponse.status !== 200) {
    throw new Error("Expected analytics summary read from localhost to succeed");
  }
});

Deno.test("avoids false positives on non-localhost hostnames containing localhost", () => {
  if (isLocalhostHostname("localhost.example.com")) {
    throw new Error("localhost.example.com must not be treated as localhost");
  }

  if (
    isLocalhostRequest({
      origin: "https://localhost.example.com",
      referer: "https://mylocalhost.org/about",
      forwardedFor: "203.0.113.50",
    })
  ) {
    throw new Error("Non-localhost domains must not be blocked");
  }
});
