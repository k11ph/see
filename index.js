import "../dist/server.js";

// Import the server entry after build
const serverModule = await import("../dist/server.js");
const serverEntry = serverModule.default || serverModule;

export default async function handler(req, res) {
  try {
    // Create a Request object from Node.js req
    const url = new URL(req.url, `http://${req.headers.host}`);
    const request = new Request(url, {
      method: req.method,
      headers: req.headers,
      body: req.method !== "GET" && req.method !== "HEAD" ? req.body : undefined,
    });

    // Call the TanStack Start server handler
    const response = await serverEntry.fetch(request, {}, {});

    // Convert Response to Node.js res
    res.status(response.status);
    response.headers.forEach((value, key) => {
      res.setHeader(key, value);
    });

    const buffer = await response.arrayBuffer();
    res.send(buffer);
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error instanceof Error ? error.message : String(error),
    });
  }
}
