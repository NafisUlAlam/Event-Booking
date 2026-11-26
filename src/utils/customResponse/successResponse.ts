import express from "express";

export const successResponse = <T>(
  res: express.Response,
  statusCode: number,
  success: boolean,
  message: string,
  data?: T,
) => {
  res.status(statusCode).json({
    success,
    message,
    data,
  });
};
