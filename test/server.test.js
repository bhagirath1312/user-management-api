const test = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const { requestHandler } = require("../src/server");
const { API_KEY } = require("../src/middleware/auth");

function createMockRequest({ method, url, headers = {}, body }) {
  const request = new EventEmitter();
  request.method = method;
  request.url = url;
  request.headers = headers;

  process.nextTick(() => {
    if (body !== undefined) {
      request.emit("data", Buffer.from(body));
    }
    request.emit("end");
  });

  return request;
}

function createMockResponse() {
  return {
    body: "",
    headers: {},
    statusCode: 200,
    writeHead(statusCode, headers) {
      this.statusCode = statusCode;
      this.headers = headers;
    },
    end(body) {
      this.body = body;
    }
  };
}

async function makeRequest(options) {
  const request = createMockRequest(options);
  const response = createMockResponse();
  await requestHandler(request, response);

  return {
    statusCode: response.statusCode,
    json: JSON.parse(response.body)
  };
}

test("rejects requests without the API key", async () => {
  const response = await makeRequest({
    method: "GET",
    url: "/users"
  });

  assert.equal(response.statusCode, 401);
  assert.match(response.json.error, /Unauthorized/);
});

test("lists seeded users", async () => {
  const response = await makeRequest({
    method: "GET",
    url: "/users",
    headers: { "x-api-key": API_KEY }
  });

  assert.equal(response.statusCode, 200);
  assert.equal(Array.isArray(response.json), true);
  assert.ok(response.json.length >= 2);
});

test("creates, updates, and deletes a user", async () => {
  const created = await makeRequest({
    method: "POST",
    url: "/users",
    headers: { "x-api-key": API_KEY },
    body: JSON.stringify({
      name: "Chris Lee",
      email: "chris@example.com",
      role: "user"
    })
  });

  assert.equal(created.statusCode, 201);
  assert.equal(created.json.name, "Chris Lee");

  const updated = await makeRequest({
    method: "PUT",
    url: `/users/${created.json.id}`,
    headers: { "x-api-key": API_KEY },
    body: JSON.stringify({
      name: "Chris Lee Updated",
      email: "chris.updated@example.com",
      role: "admin"
    })
  });

  assert.equal(updated.statusCode, 200);
  assert.equal(updated.json.role, "admin");

  const deleted = await makeRequest({
    method: "DELETE",
    url: `/users/${created.json.id}`,
    headers: { "x-api-key": API_KEY }
  });

  assert.equal(deleted.statusCode, 200);
  assert.match(deleted.json.message, /deleted successfully/i);
});

test("validates invalid user data", async () => {
  const response = await makeRequest({
    method: "POST",
    url: "/users",
    headers: { "x-api-key": API_KEY },
    body: JSON.stringify({
      name: "A",
      email: "not-an-email",
      role: "manager"
    })
  });

  assert.equal(response.statusCode, 400);
  assert.equal(Array.isArray(response.json.errors), true);
  assert.ok(response.json.errors.length >= 1);
});
