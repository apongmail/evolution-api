import { HttpStatus } from '@api/constants/http-status';

import { HttpException } from './http.exception';

export class NotFoundException extends HttpException {
  constructor(...objectError: any[]) {
    super(HttpStatus.NOT_FOUND, 'Not Found', objectError);
  }
}
