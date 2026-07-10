import { HttpStatus } from '@api/constants/http-status';

import { HttpException } from './http.exception';

export class UnauthorizedException extends HttpException {
  constructor(...objectError: any[]) {
    super(HttpStatus.UNAUTHORIZED, 'Unauthorized', objectError, 'Unauthorized');
  }
}
