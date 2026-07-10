import {
  BadRequestException,
  ForbiddenException,
  HttpException,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@exceptions';
import { describe, expect, it } from 'vitest';

describe('HTTP exceptions', () => {
  const cases = [
    { Ctor: BadRequestException, status: 400, error: 'Bad Request' },
    { Ctor: UnauthorizedException, status: 401, error: 'Unauthorized' },
    { Ctor: ForbiddenException, status: 403, error: 'Forbidden' },
    { Ctor: NotFoundException, status: 404, error: 'Not Found' },
    { Ctor: InternalServerErrorException, status: 500, error: 'Internal Server Error' },
  ];

  it.each(cases)('$error carries status $status', ({ Ctor, status, error }) => {
    const exception = new Ctor('something went wrong');

    expect(exception).toBeInstanceOf(Error);
    expect(exception).toBeInstanceOf(HttpException);
    expect(exception).toBeInstanceOf(Ctor);
    expect(exception.status).toBe(status);
    expect(exception.error).toBe(error);
    expect(exception.message).toEqual(['something went wrong']);
    expect(exception.stack).toBeTruthy();
  });

  it('collects multiple message arguments into an array', () => {
    const exception = new BadRequestException('first', 'second');
    expect(exception.message).toEqual(['first', 'second']);
  });

  it('leaves message undefined when constructed without arguments', () => {
    const exception = new BadRequestException();
    expect(exception.message).toBeUndefined();
  });

  it('defaults UnauthorizedException message to "Unauthorized"', () => {
    const exception = new UnauthorizedException();
    expect(exception.message).toBe('Unauthorized');
  });

  it('is throwable and catchable with duck-typed status (main.ts error handler contract)', () => {
    try {
      throw new NotFoundException('Message not found');
    } catch (err) {
      expect(err['status']).toBe(404);
      expect(err['error']).toBe('Not Found');
      expect(err['message']).toEqual(['Message not found']);
    }
  });
});
