import { StatusCodes } from "http-status-codes";
type HttpStatusCode = (typeof StatusCodes)[keyof typeof StatusCodes];

class ErrorResponse extends Error {
  public statusCode: HttpStatusCode;

  constructor(message: string, statusCode = StatusCodes.INTERNAL_SERVER_ERROR) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

export { ErrorResponse };
