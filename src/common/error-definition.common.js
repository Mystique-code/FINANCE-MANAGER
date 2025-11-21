/**
 * Custom Error Classes for consistent API error handling.
 */

// 400 Bad Request / Validation
export class ValidationError extends Error {
    constructor(message = "Validation Failed", details) {
        super(message);
        this.name = 'ValidationError';
        this.statusCode = 400;
        this.details = details; // For Zod errors
    }
}

// 401 Unauthorized / Invalid Credentials
export class UnauthorizedError extends Error {
    constructor(message = "Authentication Failed or Token Invalid") {
        super(message);
        this.name = 'UnauthorizedError';
        this.statusCode = 401;
    }
}

// 403 Forbidden / Not Owner
export class ForbiddenError extends Error {
    constructor(message = "Forbidden: You do not have permission to perform this action.") {
        super(message);
        this.name = 'ForbiddenError';
        this.statusCode = 403;
    }
}

// 404 Not Found
export class NotFoundError extends Error {
    constructor(message = "Resource Not Found") {
        super(message);
        this.name = 'NotFoundError';
        this.statusCode = 404;
    }
}

// 409 Conflict (e.g., resource already exists)
export class ConflictError extends Error {
    constructor(message = "Resource Already Exists") {
        super(message);
        this.name = 'ConflictError';
        this.statusCode = 409;
    }
}