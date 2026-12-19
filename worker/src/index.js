function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname !== "/health") {
      return jsonResponse({ success: false, error: "Not found" }, 404);
    }

    if (request.method !== "GET") {
      return jsonResponse(
        { success: false, error: "Method not allowed" },
        405,
        { allow: "GET" },
      );
    }

    return jsonResponse({
      success: true,
      service: "princess-ai-companion-backend",
      status: "ok",
    });
  },
};
