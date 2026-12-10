import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

interface ErrorPayload {
  statusCode: number;
  error: string;
  message: string | string[];
  path: string;
  timestamp: string;
}

interface HttpRequestLike {
  url: string;
}

interface HttpResponseLike {
  status(code: number): { json(body: ErrorPayload): void };
}

function extractMessage(record: Record<string, unknown>, fallback: string): string | string[] {
  const raw = record.message;
  if (typeof raw === 'string') {
    return raw;
  }
  if (Array.isArray(raw)) {
    return raw as string[];
  }
  return fallback;
}

function extractExceptionDetails(exception: unknown): {
  statusCode: number;
  error: string;
  message: string | string[];
} {
  if (exception instanceof HttpException) {
    const statusCode = exception.getStatus();
    const response = exception.getResponse();
    if (typeof response !== 'string') {
      const record = response as Record<string, unknown>;
      const error = typeof record.error === 'string' ? record.error : exception.name;
      return { statusCode, error, message: extractMessage(record, exception.message) };
    }
    return { statusCode, error: exception.name, message: response };
  }
  return {
    statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
    error: 'Internal Server Error',
    message: 'Unexpected server error',
  };
}

const SERVER_ERROR_STATUS_MIN = 500;

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  public catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<HttpRequestLike>();
    const response = ctx.getResponse<HttpResponseLike>();
    const details = extractExceptionDetails(exception);

    if (details.statusCode >= SERVER_ERROR_STATUS_MIN) {
      this.logger.error(`Unhandled error on ${request.url}`);
    }

    response.status(details.statusCode).json({
      ...details,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
