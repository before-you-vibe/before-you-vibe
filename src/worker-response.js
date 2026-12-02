// Keep the shared HTML and Learning Lab handlers on the same response surface.
export async function nodeResponse(request, handler) {
  const url = new URL(request.url);
  const headers = new Headers();
  let status = 200;
  let output = null;
  const req = {
    method: request.method,
    signal: request.signal,
    url: url.pathname + url.search,
    headers: {
      ...Object.fromEntries(request.headers),
      host: url.host,
      "x-forwarded-proto": url.protocol.slice(0, -1),
    },
    socket: { encrypted: url.protocol === "https:" },
    async *[Symbol.asyncIterator]() {
      if (!request.body) return;
      const decoder = new TextDecoder();
      for await (const chunk of request.body) yield decoder.decode(chunk, { stream: true });
      yield decoder.decode();
    },
  };
  const res = {
    headersSent: false,
    setHeader(name, values) {
      headers.delete(name);
      for (const value of [values].flat()) headers.append(name, value);
    },
    writeHead(code, values = {}) {
      status = code;
      for (const [name, value] of Object.entries(values)) this.setHeader(name, value);
      this.headersSent = true;
      return this;
    },
    end(body) {
      output = body ?? null;
    },
  };
  await handler(req, res);
  return new Response(request.method === "HEAD" ? null : output, { status, headers });
}
