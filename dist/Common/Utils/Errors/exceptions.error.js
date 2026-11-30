import HttpAppError from "./app.error.js";
export class UnauthorizedException extends HttpAppError {
    constructor(message, data, code) {
        super(message, 401, data, code);
    }
}
export class BadRequestException extends HttpAppError {
    constructor(message, data, code) {
        super(message, 400, data, code);
    }
}
export class ForbiddenException extends HttpAppError {
    constructor(message, data, code) {
        super(message, 403, data, code);
    }
}
export class ConflictException extends HttpAppError {
    constructor(message = "Conflict", data, code = "CONFLICT") {
        super(message, 409, data, code);
    }
}
