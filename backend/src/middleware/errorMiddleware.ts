import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

/**
 * @summary Error response interface
 * @interface ErrorResponse
 */
interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
}

/**
 * @summary Global error handling middleware
 * @description Catches and formats all errors in the application
 *
 * @function errorMiddleware
 * @module middleware
 *
 * @param {Error} error - Error object
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 * @param {NextFunction} next - Express next function
 *
 * @returns {void}
 */
export function errorMiddleware(
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const errorResponse: ErrorResponse = {
    success: false,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred',
    },
    timestamp: new Date().toISOString(),
  };

  if (error instanceof ZodError) {
    errorResponse.error.code = 'VALIDATION_ERROR';
    errorResponse.error.message = 'Request validation failed';
    errorResponse.error.details = error.errors;
    res.status(400).json(errorResponse);
    return;
  }

  if (process.env.NODE_ENV === 'development') {
    errorResponse.error.details = {
      message: error.message,
      stack: error.stack,
    };
  }

  res.status(500).json(errorResponse);
}
