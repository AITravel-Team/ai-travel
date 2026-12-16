import { ArgumentsHost, Catch, HttpException, Logger, type ExceptionFilter } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Request, Response } from 'express';
import { isRecord } from '@ai-travel/domain';
@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('ApiError');
  catch(exception: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp(),
      request = http.getRequest<Request>(),
      response = http.getResponse<Response>();
    const requestId =
      isRecord(request.body) &&
      typeof request.body.requestId === 'string' &&
      /^[A-Za-z0-9_-]{1,100}$/.test(request.body.requestId)
        ? request.body.requestId
        : randomUUID();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : isRecord(exception) && [400, 413].includes(Number(exception.status))
          ? Number(exception.status)
          : 500;
    const data = exception instanceof HttpException ? exception.getResponse() : null;
    const error = isRecord(data) && isRecord(data.error) ? data.error : null;
    const code =
      error && typeof error.code === 'string' && /^[A-Z0-9_]{1,80}$/.test(error.code)
        ? error.code
        : status === 413
          ? 'REQUEST_TOO_LARGE'
          : status === 400
            ? 'INVALID_JSON'
            : status === 404
              ? 'NOT_FOUND'
              : 'INTERNAL_ERROR';
    this.logger.warn({ requestId, code, status }); // Never include raw body, key, provider exception or SQL credentials.
    response
      .status(status)
      .json({ requestId, error: { code, message: code, retryable: error?.retryable === true } });
  }
}
