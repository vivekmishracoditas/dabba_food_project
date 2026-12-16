/**
 * Dabba API — Wave 0 skeleton.
 *
 * This is a health endpoint and nothing else. The NestJS application wiring
 * lands with BE-003 (identity and authentication), the first story that has
 * real endpoints to serve. The module folders under src/modules already match
 * the layout NestJS expects, so that wiring is additive.
 */
import { createServer } from "node:http";
import { optionalString } from "@dabba/config";

const port = Number(optionalString(process.env, "PORT", "3000"));

const server = createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ status: "ok", service: "dabba-api" }));
    return;
  }
  res.writeHead(404, { "content-type": "application/json" });
  res.end(JSON.stringify({ error: "not found" }));
});

server.listen(port, () => {
  console.log(`dabba-api listening on :${port}`);
});
