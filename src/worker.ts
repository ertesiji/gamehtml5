interface Env {
  ASSETS: Fetcher;
}

/**
 * Cloudflare Workers entry point.
 *
 * This first migration stage deliberately keeps the existing API unavailable
 * rather than pretending that Express/file-system endpoints are compatible.
 * API handlers will be ported in later stages using durable Cloudflare storage.
 */
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      return Response.json(
        {
          error: "API migration is not complete.",
          code: "MIGRATION_IN_PROGRESS",
          endpoint: url.pathname,
        },
        {
          status: 503,
          headers: {
            "Cache-Control": "no-store",
          },
        },
      );
    }

    return env.ASSETS.fetch(request);
  },
};
