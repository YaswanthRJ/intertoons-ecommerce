import { Request, Response, NextFunction } from 'express';
import { BadRequestError } from '../utils/httpErrors';

export function validateQuery(allowedParams: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const queryKeys = Object.keys(req.query);
      const invalidKeys = queryKeys.filter((key) => !allowedParams.includes(key));

      if (invalidKeys.length > 0) {
        throw new BadRequestError(
          `Invalid query parameter(s): ${invalidKeys.join(', ')}`,
        );
      }

      next();
    } catch (err) {
      next(err);
    }
  };
}