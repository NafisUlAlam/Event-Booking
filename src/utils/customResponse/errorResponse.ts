import express from "express";

export const errorResponse = (
  res: express.Response,
  statusCode: number,
  success: boolean,
  message: string,
  errors?: any[],
) => {
  res.status(statusCode).json({
    success,
    message,
    errors,
  });
};
