import { StatusCodes } from "http-status-codes";
import { ErrorResponse } from "./response";
import { CredentialsSignin } from "next-auth";

class NotFoundException extends ErrorResponse {
  constructor(message = "RESOURCE_NOT_FOUND") {
    super(message, StatusCodes.NOT_FOUND);
  }
}

class BadRequestException extends ErrorResponse {
  constructor(message = "BAD_REQUEST") {
    super(message, StatusCodes.BAD_REQUEST);
  }
}

class ForbiddenException extends ErrorResponse {
  constructor(message = "FORBIDDEN") {
    super(message, StatusCodes.FORBIDDEN);
  }
}

class TooManyRequestsException extends ErrorResponse {
  constructor(message = "TOO_MANY_REQUESTS") {
    super(message, StatusCodes.TOO_MANY_REQUESTS);
  }
}

class InvalidCredentials extends CredentialsSignin {
  message: string;
  constructor(message = "INVALID_AUTH") {
    super();
    this.message = message;
  }
}

export {
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  TooManyRequestsException,
  InvalidCredentials,
};
