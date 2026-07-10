export class HttpException extends Error {
  public readonly status: number;
  public readonly error: string;
  declare public message: any;

  constructor(status: number, error: string, objectError: any[], emptyMessage?: any) {
    super(error);
    this.name = new.target.name;
    this.status = status;
    this.error = error;
    this.message = objectError.length > 0 ? objectError : emptyMessage;
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, new.target);
    }
  }
}
