import { HttpStatus } from '@api/constants/http-status';

import { HttpException } from './http.exception';

export class BadRequestException extends HttpException {
  constructor(...objectError: any[]) {
    super(HttpStatus.BAD_REQUEST, 'Bad Request', objectError);
  }
}
