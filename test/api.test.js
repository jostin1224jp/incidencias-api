const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../src/app");

async function request(path, options = {}) {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const address = server.address();
  try {
    return await fetch(`http://127.0.0.1:${address.port}${path}`, options);
  } finally {
    server.close();
  }
}

test("GET /api/health responde OK", async () => {
  const response = await request("/api/health");
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.estado, "OK");
});

test("POST crea una incidencia y PUT la actualiza", async () => {
  const createdResponse = await request("/api/incidencias", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      titulo: "Impresora no imprime",
      categoria: "hardware",
      prioridad: "media"
    })
  });
  assert.equal(createdResponse.status, 201);
  const created = await createdResponse.json();

  const updatedResponse = await request(`/api/incidencias/${created.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prioridad: "alta", estado: "resuelta" })
  });
  assert.equal(updatedResponse.status, 200);
});

test("POST devuelve 400 ante datos invalidos", async () => {
  const response = await request("/api/incidencias", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ titulo: "uno", categoria: "otra", prioridad: "critica" })
  });
  assert.equal(response.status, 400);
});

test("ruta inexistente devuelve 404 JSON", async () => {
  const response = await request("/api/no-existe");
  assert.equal(response.status, 404);
});
