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
  const { resource, id } = params;

  const db = readDb();

  if (!db[resource]) {
    return new Response("Resource not found", { status: 404 });
  }

  const item = db[resource].find((x) => x.id === id);

  if (!item) {
    return new Response("Item not found", { status: 404 });
  }

  return new Response(JSON.stringify(item), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function PUT(request, { params }) {
  const { resource, id } = params;
  const updatedItem = await request.json();

  const db = readDb();

  if (!db[resource]) {
    return new Response("Resource not found", { status: 404 });
  }

  const index = db[resource].findIndex((x) => x.id === id);

  if (index === -1) {
    return new Response("Item not found", { status: 404 });
  }

  db[resource][index] = updatedItem;
  writeDb(db);

  return new Response(JSON.stringify(updatedItem), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function DELETE(request, { params }) {
  const { resource, id } = params;

  const db = readDb();

  if (!db[resource]) {
    return new Response("Resource not found", { status: 404 });
  }

  const index = db[resource].findIndex((x) => x.id === id);

  if (index === -1) {
    return new Response("Item not found", { status: 404 });
  }

  db[resource].splice(index, 1);
  writeDb(db);

  return new Response(null, { status: 204 });
}
