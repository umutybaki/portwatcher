// The site is static assets. The Worker runs only for /_a/* (run_worker_first in wrangler.jsonc): the same-origin
// proxy to Frakta's Umami.
import { handleAnalytics, isAnalyticsPath } from "@frakta/analytics-proxy";

// The same ID is in the tracker tag in index.html.
const WEBSITE_ID = "247800f4-42a1-4a56-b6f4-706858905602";

export default {
  async fetch(request, env, ctx) {
    if (!isAnalyticsPath(new URL(request.url).pathname)) return env.ASSETS.fetch(request);
    return handleAnalytics(request, env, {
      websiteIds: [WEBSITE_ID],
      cache: caches.default,
      waitUntil: (promise) => ctx.waitUntil(promise),
    });
  },
};
