// Tiny sink server: POST /save?name=foo.json with a JSON body saves to design-specs/foo.json
const http = require("http");
const fs = require("fs");
const path = require("path");

const outDir = path.resolve(__dirname, "..", "design-specs");
const port = Number(process.env.SINK_PORT || 4181);

http
  .createServer((req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    if (req.method === "OPTIONS") { res.writeHead(204); res.end(); return; }
    if (req.method !== "POST") { res.writeHead(405); res.end("POST only"); return; }
    const u = new URL(req.url, "http://x");
    const name = (u.searchParams.get("name") || "dump.json").replace(/[^\w.-]/g, "_");
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      const body = Buffer.concat(chunks);
      fs.writeFileSync(path.join(outDir, name), body);
      console.log(`saved ${name} (${body.length} bytes)`);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ saved: name, bytes: body.length }));
    });
  })
  .listen(port, () => console.log(`sink on http://127.0.0.1:${port}`));
