// src/utils/tryCatch.ts
export const tryCatch = (fn: Function) => {
  return async (req: any, res: any, next: Function) => {
    try {
      await fn(req, res, next);
    } catch (error) {
      next(error); // Pass the error to global handler
    }
  };
};
