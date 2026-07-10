import { HttpStatus } from '@api/constants/http-status';

import { HttpException } from './http.exception';

export class InternalServerErrorException extends HttpException {
  constructor(...objectError: any[]) {
    super(HttpStatus.INTERNAL_SERVER_ERROR, 'Internal Server Error', objectError);
  }
}
