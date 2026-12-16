import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "dist");
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "0.0.0.0";

const LOCALES = new Set(["en", "it", "ar"]);
const ITALIAN_COUNTRIES = new Set(["IT", "SM", "VA"]);
const ARABIC_COUNTRIES = new Set([
  "SA", "AE", "QA", "KW", "OM", "BH", "EG", "JO", "LB",
  "IQ", "YE", "SY", "PS", "MA", "DZ", "TN", "LY", "SD",
]);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".ico": "image/x-icon",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseCookies(header = "") {
  const out = {};
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  }
  return out;
}

function detectLocale(req) {
  const cookies = parseCookies(req.headers.cookie || "");
  const cookieLocale = cookies.ZAAKIY_LOCALE || cookies.NEXT_LOCALE;
  if (cookieLocale && LOCALES.has(cookieLocale)) return cookieLocale;

  const country = String(
    req.headers["x-vercel-ip-country"] ||
      req.headers["cf-ipcountry"] ||
      req.headers["cloudfront-viewer-country"] ||
      ""
  )
    .trim()
    .toUpperCase();

  if (ITALIAN_COUNTRIES.has(country)) return "it";
  if (ARABIC_COUNTRIES.has(country)) return "ar";

  const accept = String(req.headers["accept-language"] || "");
  if (accept) {
    const prefs = accept
      .split(",")
      .map((item) => {
        const [langPart = "", qPart] = item.trim().split(";");
        const prefix = langPart.trim().toLowerCase().split("-")[0] || "";
        const qMatch = qPart?.match(/q=([0-9.]+)/);
        const q = qMatch ? parseFloat(qMatch[1]) : 1.0;
        return { prefix, q: Number.isNaN(q) ? 1.0 : q };
      })
      .sort((a, b) => b.q - a.q);

    for (const p of prefs) {
      if (LOCALES.has(p.prefix)) return p.prefix;
    }
  }

  return "en";
}

function securityHeaders(extra = {}) {
  return {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    ...extra,
  };
}

function serveFile(req, res, filePath, statusCode = 200, extraHeaders = {}) {
  const ext = path.extname(filePath);
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const acceptEncoding = String(req.headers["accept-encoding"] || "");
  const isImmutable = filePath.includes(`${path.sep}assets${path.sep}`);

  const headers = securityHeaders({
    "Content-Type": contentType,
    "Cache-Control": isImmutable
      ? "public, max-age=31536000, immutable"
      : ext === ".html"
        ? "public, max-age=0, must-revalidate"
        : "public, max-age=86400, stale-while-revalidate=604800",
    Vary: "Accept-Encoding, Accept-Language",
    ...extraHeaders,
  });

  let finalPath = filePath;
  if (acceptEncoding.includes("br") && fs.existsSync(`${filePath}.br`)) {
    finalPath = `${filePath}.br`;
    headers["Content-Encoding"] = "br";
  } else if (acceptEncoding.includes("gzip") && fs.existsSync(`${filePath}.gz`)) {
    finalPath = `${filePath}.gz`;
    headers["Content-Encoding"] = "gzip";
  }

  const stat = fs.statSync(finalPath);
  headers["Content-Length"] = String(stat.size);
  res.writeHead(statusCode, headers);

  if (req.method === "HEAD") {
    res.end();
    return;
  }

  fs.createReadStream(finalPath).pipe(res);
}

async function handleContactPost(req, res) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 64 * 1024) {
      res.writeHead(413, securityHeaders({ "Content-Type": "application/json" }));
      res.end(JSON.stringify({ success: false, error: "Payload too large." }));
      return;
    }
  }

  try {
    const body = JSON.parse(raw || "{}");
    const { name, email, subject, message } = body;

    if (!name || typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
      res.writeHead(400, securityHeaders({ "Content-Type": "application/json" }));
      res.end(JSON.stringify({ success: false, error: "Please provide a valid name (2-100 characters)." }));
      return;
    }

    if (!email || typeof email !== "string" || email.trim().length > 254 || !EMAIL_REGEX.test(email.trim())) {
      res.writeHead(400, securityHeaders({ "Content-Type": "application/json" }));
      res.end(JSON.stringify({ success: false, error: "Please provide a valid corporate or professional email address." }));
      return;
    }

    if (!message || typeof message !== "string" || message.trim().length < 10 || message.trim().length > 5000) {
      res.writeHead(400, securityHeaders({ "Content-Type": "application/json" }));
      res.end(JSON.stringify({ success: false, error: "Inquiry message must be between 10 and 5,000 characters." }));
      return;
    }

    if (subject && typeof subject === "string" && subject.trim().length > 200) {
      res.writeHead(400, securityHeaders({ "Content-Type": "application/json" }));
      res.end(JSON.stringify({ success: false, error: "Subject must not exceed 200 characters." }));
      return;
    }

    const recipient = process.env.VITE_CONTACT_EMAIL || "jithinkjacob@live.it";
    const sanitizedSubject =
      typeof subject === "string" && subject.trim().length > 0
        ? subject.trim()
        : "Executive Advisory & AI Transformation Inquiry";

    console.info(
      `[Contact Inquiry Transmitted] From: ${name.trim()} <${email.trim()}> | To: ${recipient} | Subject: ${sanitizedSubject}`
    );

    if (process.env.RESEND_API_KEY) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL || "portfolio@jithink.com",
            to: recipient,
            reply_to: email.trim(),
            subject: `[Portfolio Inquiry] ${sanitizedSubject} - ${name.trim()}`,
            text: `From: ${name.trim()} (${email.trim()})\nSubject: ${sanitizedSubject}\n\n${message.trim()}`,
          }),
        });
      } catch (err) {
        console.error("[Contact API] Resend dispatch error:", err);
      }
    }

    res.writeHead(200, securityHeaders({ "Content-Type": "application/json" }));
    res.end(
      JSON.stringify({
        success: true,
        recipient,
        timestamp: new Date().toISOString(),
      })
    );
  } catch {
    res.writeHead(400, securityHeaders({ "Content-Type": "application/json" }));
    res.end(JSON.stringify({ success: false, error: "Invalid JSON payload." }));
  }
}

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const pathname = decodeURIComponent(urlObj.pathname);

  if (pathname === "/api/contact" && req.method === "POST") {
    void handleContactPost(req, res);
    return;
  }

  if (pathname === "/") {
    const locale = detectLocale(req);
    res.writeHead(307, securityHeaders({ Location: `/${locale}`, Vary: "Accept-Language, Cookie" }));
    res.end();
    return;
  }

  // Prevent path traversal
  const normalized = path.normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, "");
  const directFile = path.join(distDir, normalized);

  if (directFile.startsWith(distDir) && fs.existsSync(directFile) && fs.statSync(directFile).isFile()) {
    serveFile(req, res, directFile);
    return;
  }

  const indexFile = path.join(distDir, normalized, "index.html");
  if (indexFile.startsWith(distDir) && fs.existsSync(indexFile) && fs.statSync(indexFile).isFile()) {
    const firstSeg = pathname.split("/").filter(Boolean)[0];
    const langHeader = firstSeg && LOCALES.has(firstSeg) ? { "Content-Language": firstSeg } : {};
    serveFile(req, res, indexFile, 200, langHeader);
    return;
  }

  // 404 page
  const notFoundFile = path.join(distDir, "404.html");
  if (fs.existsSync(notFoundFile)) {
    serveFile(req, res, notFoundFile, 404);
  } else {
    res.writeHead(404, securityHeaders({ "Content-Type": "text/plain; charset=utf-8" }));
    res.end("Not Found");
  }
});

server.listen(port, host, () => {
  console.log(`[zaakiy-server] Listening on http://localhost:${port}`);
});
