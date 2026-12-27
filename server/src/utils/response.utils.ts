import type {Response} from "express";

export class AppError extends Error {
  public readonly success = false;
  constructor(
    message: string,
    public statusCode = 500,
    public errors?: {field: string; message: string}[],
  ) {
    super(message);
  }
}

export const sendSuccess = <T>(
  res: Response,
  message: string,
  data?: T,
  statusCode = 200,
) => {
    console.log(data)
  res.status(statusCode).json({success: true, message, data: {data}});
};
