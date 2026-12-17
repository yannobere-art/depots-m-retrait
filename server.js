const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const DATA_FILE = path.join(ROOT, "data.json");
const PASSWORD = "Ziper123@";

function readData() {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(raw);
  } catch (e) {
    return { appName: "Plateforme Dépôts & Retraits", logoDataUrl: "", transactions: [], changes: [] };
  }
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}

function nowStr() {
  return new Date().toLocaleString("fr-FR");
}

function sendJson(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 10 * 1024 * 1024) req.destroy();
    });
    req.on("end", () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (e) {
        reject(new Error("JSON invalide"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") return sendJson(res, 204, {});

  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(url.pathname);

  // API
  if (pathname === "/api/state" && req.method === "GET") {
    const data = readData();
    return sendJson(res, 200, data);
  }

  if (pathname === "/api/transaction" && req.method === "POST") {
    try {
      const payload = await parseBody(req);
      const { date, type, amount, ref, note } = payload || {};
      const amt = Number(amount);
      if (!date || (type !== "Dépôt" && type !== "Retrait") || !ref || !Number.isFinite(amt) || amt < 0) {
        return sendJson(res, 400, { error: "Champs invalides (date, type, montant>=0, référence requis)." });
      }
      const data = readData();
      const tx = { id: String(Date.now()) + "-" + Math.random().toString(16).slice(2), date, type, amount: amt, ref, note: note || "" };
      data.transactions.unshift(tx);
      data.changes.unshift({ title: `${type} ajouté`, detail: `${amt} — ${ref}${note ? " (" + note + ")" : ""}`, tag: "Mise à jour", when: nowStr() });
      if (data.changes.length > 200) data.changes = data.changes.slice(0, 200);
      writeData(data);
      return sendJson(res, 200, data);
    } catch (e) {
      return sendJson(res, 400, { error: e.message || "Erreur" });
    }
  }

  if (pathname === "/api/transaction/delete" && req.method === "POST") {
    try {
      const payload = await parseBody(req);
      const id = payload && payload.id;
      if (!id) return sendJson(res, 400, { error: "id requis" });
      const data = readData();
      const before = data.transactions.length;
      const tx = data.transactions.find((t) => t.id === id);
      data.transactions = data.transactions.filter((t) => t.id !== id);
      if (data.transactions.length === before) return sendJson(res, 404, { error: "Transaction introuvable" });
      data.changes.unshift({ title: "Transaction supprimée", detail: `${tx ? tx.type + " " + tx.amount + " (" + tx.ref + ")" : id}`, tag: "Suppression", when: nowStr() });
      if (data.changes.length > 200) data.changes = data.changes.slice(0, 200);
      writeData(data);
      return sendJson(res, 200, data);
    } catch (e) {
      return sendJson(res, 400, { error: e.message || "Erreur" });
    }
  }

  if (pathname === "/api/reset" && req.method === "POST") {
    try {
      const payload = await parseBody(req);
      if (!payload || payload.password !== PASSWORD) {
        return sendJson(res, 401, { error: "Mot de passe incorrect." });
      }
      const data = readData();
      data.transactions = [];
      data.changes = [{ title: "Réinitialisation complète", detail: "Toutes les données (dépôts/retraits) ont été supprimées.", tag: "Réinitialisation", when: nowStr() }];
      writeData(data);
      return sendJson(res, 200, data);
    } catch (e) {
      return sendJson(res, 400, { error: e.message || "Erreur" });
    }
  }

  if (pathname === "/api/settings" && req.method === "POST") {
    try {
      const payload = await parseBody(req);
      if (!payload || payload.password !== PASSWORD) {
        return sendJson(res, 401, { error: "Mot de passe incorrect." });
      }
      const data = readData();
      if (typeof payload.appName === "string") {
        data.appName = payload.appName.trim() || "Plateforme Dépôts & Retraits";
      }
      if (typeof payload.logoDataUrl === "string") {
        data.logoDataUrl = payload.logoDataUrl; // may be empty to clear
      }
      data.changes.unshift({ title: "Paramètres modifiés", detail: "Nom/logo de l'application mis à jour.", tag: "Paramètres", when: nowStr() });
      if (data.changes.length > 200) data.changes = data.changes.slice(0, 200);
      writeData(data);
      return sendJson(res, 200, data);
    } catch (e) {
      return sendJson(res, 400, { error: e.message || "Erreur" });
    }
  }

  // Static files
  let rel = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.resolve(ROOT, "." + rel);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  fs.readFile(filePath, (err, bytes) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Not found");
    }
    const ext = path.extname(filePath).toLowerCase();
    const mime = ext === ".html" ? "text/html; charset=utf-8" : ext === ".js" ? "text/javascript; charset=utf-8" : ext === ".css" ? "text/css; charset=utf-8" : "application/octet-stream";
    res.writeHead(200, { "Content-Type": mime, "Cache-Control": "no-cache" });
    res.end(bytes);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Plateforme démarrée: http://localhost:${PORT}`);
});
