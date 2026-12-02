import { splitLocale } from "../public/i18n.js";
import { siteOrigin } from "./localized-page.js";
import { siteHandler } from "./site-handler.js";
import { nodeResponse } from "./worker-response.js";
export { SiteState } from "./worker-state.js";

export default {
  async fetch(request, env) {
    const incoming = new URL(request.url);
    let path;
    try {
      path = splitLocale(decodeURIComponent(incoming.pathname)).path;
    } catch {
      return new Response("Page not found", { status: 404 });
    }

    if (incoming.hostname === "www.beforeyouvibe.app") {
      const target = new URL(siteOrigin);
      target.pathname = incoming.pathname;
      target.search = incoming.search;
      return Response.redirect(target, 308);
    }

    if (incoming.pathname === "/api/usage") return env.SITE_STATE.getByName("guide-counts").fetch(request);
    if (incoming.pathname === "/api/tutor") return env.SITE_STATE.getByName("pilot-tutor").fetch(request);
    const endpoint = ["/mcp", "/api/share", "/api/review"].includes(incoming.pathname);
    if (endpoint || /^\/learning-lab(?:\/|$)/.test(path)) {
      const state = env.SITE_STATE.getByName(endpoint ? "handoffs" : "classrooms");
      return state.fetch(request);
    }

    return nodeResponse(request, siteHandler({
      readAsset: async (asset) => {
        const url = new URL(incoming.origin);
        url.pathname = asset;
        const response = await env.ASSETS.fetch(url);
        if (!response.ok) throw new Error("Missing file");
        return response.arrayBuffer();
      },
    }));
  },
};
