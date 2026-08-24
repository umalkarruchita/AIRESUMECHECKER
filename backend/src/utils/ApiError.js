class APIError extends Error {
  constructor(statusCode, message, details) {
    super(message);

    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message, details) {
    return new APIError(400, message, details);
  }

  static unauthorized(message = "Unauthorized") {
    return new APIError(401, message);
  }

  static forbidden(message = "Forbidden") {
    return new APIError(403, message);
  }

  static notFound(message = "Not found") {
    return new APIError(404, message);
  }

  static conflict(message, details) {
    return new APIError(409, message, details);
  }

  static tooMany(message = "Too many requests") {
    return new APIError(429, message);
  }

  static internal(message = "Internal server error") {
    return new APIError(500, message);
  }
}

module.exports = APIError;