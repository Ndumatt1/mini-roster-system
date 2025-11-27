import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { GqlArgumentsHost } from '@nestjs/graphql';

@Catch()
export class GqlExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const gqlHost = GqlArgumentsHost.create(host);

    // Default response shape
    let message = 'Internal server error';
    let code = 'INTERNAL_SERVER_ERROR';
    let status = 500;

    if (exception instanceof HttpException) {
      const response: any = exception.getResponse();

      message = response.message || exception.message || 'Error';
      status = exception.getStatus();

      switch (status) {
        case 400:
          code = 'BAD_REQUEST';
          break;
        case 401:
          code = 'UNAUTHORIZED';
          break;
        case 403:
          code = 'FORBIDDEN';
          break;
        case 404:
          code = 'NOT_FOUND';
          break;
        case 409:
          code = 'CONFLICT';
          break;
      }
    }

    return {
      message,
      extensions: {
        code,
        status,
      },
    };
  }
}
