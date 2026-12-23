import mongoose from 'mongoose';
import { ZodError } from 'zod';

export function notFoundHandler(_request, response) {
  response.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'The requested endpoint was not found.' },
  });
}

export function errorHandler(error, _request, response, _next) {
  if (error instanceof ZodError) {
    return response.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'The request did not pass validation.',
        details: error.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message })),
      },
    });
  }

  if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
    return response.status(400).json({
      success: false,
      error: { code: 'VALIDATION_ERROR', message: 'The submitted data is invalid.' },
    });
  }

  if (error?.code === 11000) {
    return response.status(409).json({
      success: false,
      error: { code: 'CONFLICT', message: 'A record with that slug already exists.' },
    });
  }

  if (error?.type === 'entity.too.large') {
    return response.status(413).json({
      success: false,
      error: { code: 'PAYLOAD_TOO_LARGE', message: 'The request body is too large.' },
    });
  }

  if (error?.type === 'entity.parse.failed') {
    return response.status(400).json({
      success: false,
      error: { code: 'INVALID_JSON', message: 'The request body must be valid JSON.' },
    });
  }

  console.error('Unhandled API error:', error?.name ?? 'UnknownError');
  return response.status(500).json({
    success: false,
    error: { code: 'SERVER_ERROR', message: 'An unexpected server error occurred.' },
  });
}
