import { HttpStatus } from '@api/constants/http-status';

import { HttpException } from './http.exception';

export class ForbiddenException extends HttpException {
  constructor(...objectError: any[]) {
    super(HttpStatus.FORBIDDEN, 'Forbidden', objectError);
  }
}
