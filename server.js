const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT) || 3000;

const mimeTypes = {
  ".html": "text/html; charset=UTF-8",
  ".css": "text/css; charset=UTF-8",
  ".js": "text/javascript; charset=UTF-8",
  ".json": "application/json; charset=UTF-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

const server = http.createServer((req, res) => {
  let requestedPath;

  try {
    requestedPath = decodeURIComponent(new URL(req.url, `http://localhost:${PORT}`).pathname);
  } catch (error) {
    res.writeHead(400, { "Content-Type": "text/plain; charset=UTF-8" });
    res.end("Nieprawidlowy adres.");
    return;
  }

  const requestedFile = requestedPath === "/" ? "/index.html" : requestedPath;
  const filePath = path.resolve(__dirname, `.${requestedFile}`);
  const relativePath = path.relative(__dirname, filePath);

  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=UTF-8" });
    res.end("Brak dostepu.");
    return;
  }

  const extension = path.extname(filePath).toLowerCase();

  fs.readFile(filePath, (error, content) => {
    if (error) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=UTF-8" });
      res.end("Nie znaleziono pliku.");
      return;
    }

    res.writeHead(200, { "Content-Type": mimeTypes[extension] || "application/octet-stream" });
    res.end(content);
  });
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} jest juz zajety. Ustaw inny port, np. $env:PORT=3001; npm start`);
    return;
  }

  console.error("Nie udalo sie uruchomic serwera:", error.message);
});

server.listen(PORT, () => {
  console.log(`Serwer dziala: http://localhost:${PORT}`);
});
