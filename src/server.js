const http = require("http");
const {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser
} = require("./data/users");
const { requireApiKey } = require("./middleware/auth");
const { logRequest } = require("./middleware/logger");
const { parseJsonBody, sendJson } = require("./utils/http");
const { validateUserPayload } = require("./validation/userValidation");

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "127.0.0.1";

function extractUserId(url) {
  const match = url.match(/^\/users\/(\d+)$/);
  return match ? Number(match[1]) : null;
}

async function requestHandler(request, response) {
  logRequest(request);

  if (!requireApiKey(request, response)) {
    return;
  }

  if (request.method === "GET" && request.url === "/") {
    sendJson(response, 200, {
      message: "User Management API is running.",
      endpoints: [
        "GET /users",
        "GET /users/:id",
        "POST /users",
        "PUT /users/:id",
        "DELETE /users/:id"
      ]
    });
    return;
  }

  if (request.method === "GET" && request.url === "/users") {
    sendJson(response, 200, getAllUsers());
    return;
  }

  const userId = extractUserId(request.url);

  if (request.method === "GET" && userId !== null) {
    const user = getUserById(userId);

    if (!user) {
      sendJson(response, 404, { error: "User not found." });
      return;
    }

    sendJson(response, 200, user);
    return;
  }

  if (request.method === "POST" && request.url === "/users") {
    try {
      const payload = await parseJsonBody(request);
      const validation = validateUserPayload(payload);

      if (!validation.isValid) {
        sendJson(response, 400, { errors: validation.errors });
        return;
      }

      const newUser = createUser({
        name: payload.name.trim(),
        email: payload.email.trim().toLowerCase(),
        role: payload.role
      });

      sendJson(response, 201, newUser);
    } catch (error) {
      sendJson(response, 400, { error: error.message });
    }
    return;
  }

  if (request.method === "PUT" && userId !== null) {
    try {
      const payload = await parseJsonBody(request);
      const validation = validateUserPayload(payload);

      if (!validation.isValid) {
        sendJson(response, 400, { errors: validation.errors });
        return;
      }

      const updatedUser = updateUser(userId, {
        name: payload.name.trim(),
        email: payload.email.trim().toLowerCase(),
        role: payload.role
      });

      if (!updatedUser) {
        sendJson(response, 404, { error: "User not found." });
        return;
      }

      sendJson(response, 200, updatedUser);
    } catch (error) {
      sendJson(response, 400, { error: error.message });
    }
    return;
  }

  if (request.method === "DELETE" && userId !== null) {
    const deletedUser = deleteUser(userId);

    if (!deletedUser) {
      sendJson(response, 404, { error: "User not found." });
      return;
    }

    sendJson(response, 200, {
      message: "User deleted successfully.",
      user: deletedUser
    });
    return;
  }

  sendJson(response, 404, { error: "Route not found." });
}

function createServer() {
  return http.createServer((request, response) => {
    requestHandler(request, response).catch((error) => {
      console.error("Unexpected server error:", error);
      sendJson(response, 500, { error: "Internal server error." });
    });
  });
}

const server = createServer();

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
    console.log("Use x-api-key: copilot-demo-key for requests.");
  });
}

module.exports = {
  createServer,
  requestHandler
};
