import { escape } from "node:querystring";

class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public errors?: [{ [key: string]: string }],
  ) {
    super(message);
  }
}

export default AppError;
