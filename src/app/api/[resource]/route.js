import fs from "fs";
import path from "path";

const dbFile = path.join(process.cwd(), "data", "db.json");

function readDb() {
  const jsonData = fs.readFileSync(dbFile, "utf-8");
  return JSON.parse(jsonData);
}

function writeDb(db) {
  fs.writeFileSync(dbFile, JSON.stringify(db, null, 2));
}

export async function GET(request, { params }) {
  const { resource } = params;

  const db = readDb();

  if (!db[resource]) {
    return new Response("Resource not found", { status: 404 });
  }

  return new Response(JSON.stringify(db[resource]), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(request, { params }) {
  const { resource } = params;
  const newItem = await request.json();

  const db = readDb();

  if (!db[resource]) {
    return new Response("Resource not found", { status: 404 });
  }

  db[resource].push(newItem);
  writeDb(db);

  return new Response(JSON.stringify(newItem), {
    status: 201,
    headers: { "Content-Type": "application/json" },
  });
}
