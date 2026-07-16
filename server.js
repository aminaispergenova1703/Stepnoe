// Простой статический сервер на Node (без зависимостей). Запуск: node server.js
const http = require("http");
const fs = require("fs");
const path = require("path");
const root = __dirname;
const PORT = 8000;
const types = {
  ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8",
  ".js":"text/javascript; charset=utf-8", ".svg":"image/svg+xml",
  ".png":"image/png", ".jpg":"image/jpeg", ".jpeg":"image/jpeg",
  ".mp4":"video/mp4", ".webm":"video/webm", ".txt":"text/plain; charset=utf-8",
  ".ico":"image/x-icon", ".json":"application/json"
};
http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split("?")[0]);
  if (urlPath === "/") urlPath = "/index.html";
  const filePath = path.join(root, path.normalize(urlPath));
  if (!filePath.startsWith(root)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, {
      "Content-Type": types[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store, no-cache, must-revalidate"
    });
    res.end(data);
  });
}).listen(PORT, () => console.log("Server running at http://localhost:" + PORT));
