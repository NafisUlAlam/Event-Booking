import { Request, Response, NextFunction } from "express";
import AppError from "../utils/appError/appError";

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let statusCode = 500;
  let message = "internal server error";
  let errors;
  console.log("globalhandler", err);
  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    errors = err.errors;
  }

  res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};
