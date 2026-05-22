export const formatResponse = (success: boolean, data?: unknown, error?: string) => {
  const response: Record<string, unknown> = { success };
  if (data !== undefined) response.data = data;
  if (error !== undefined) response.error = error;
  return response;
};

export const catchAsync = (fn: (req: unknown, res: unknown, next: (err: unknown) => void) => Promise<void>) => {
  return (req: unknown, res: unknown, next: (err: unknown) => void) => {
    Promise.resolve(fn(req, res, next)).catch((err: unknown) => next(err));
  };
};
