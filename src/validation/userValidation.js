function validateUserPayload(payload) {
  const errors = [];

  if (!payload.name || typeof payload.name !== "string" || payload.name.trim().length < 2) {
    errors.push("Name is required and must be at least 2 characters long.");
  }

  if (!payload.email || typeof payload.email !== "string" || !isValidEmail(payload.email)) {
    errors.push("Email is required and must be a valid email address.");
  }

  if (!payload.role || typeof payload.role !== "string" || !["admin", "user"].includes(payload.role)) {
    errors.push("Role is required and must be either 'admin' or 'user'.");
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

module.exports = { validateUserPayload };
