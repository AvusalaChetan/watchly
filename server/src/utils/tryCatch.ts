import type {NextFunction, Request, Response} from "express";

export const tryCatch = (fn: (req: Request, res: Response, next: NextFunction) => Promise<any>) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await fn(req, res, next);
    } catch (error) {
      const normalizedError =
        error instanceof Error ? error : new Error(String(error));
      console.error(normalizedError.message);
      next(normalizedError);
    }
  };
