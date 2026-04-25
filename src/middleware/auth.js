const { sendJson } = require("../utils/http");

const API_KEY = "copilot-demo-key";

function requireApiKey(request, response) {
  const providedKey = request.headers["x-api-key"];

  if (providedKey !== API_KEY) {
    sendJson(response, 401, {
      error: "Unauthorized. Include a valid x-api-key header."
    });
    return false;
  }

  return true;
}

module.exports = {
  API_KEY,
  requireApiKey
};
