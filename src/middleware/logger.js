function logRequest(request) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${request.method} ${request.url}`);
}

module.exports = { logRequest };
