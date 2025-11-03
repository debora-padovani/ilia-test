export class APIError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public endpoint?: string
  ) {
    super(message);
    this.name = 'APIError';
  }
}

export const isAPIError = (error: unknown): error is APIError => {
  return error instanceof APIError;
};

export const isError = (error: unknown): error is Error => {
  return error instanceof Error;
};

export const getErrorMessage = (error: unknown): string => {
  if (isAPIError(error)) {
    return `API Error: ${error.message}${error.endpoint ? ` (${error.endpoint})` : ''}`;
  }
  
  if (isError(error)) {
    return error.message;
  }
  
  return 'An unknown error occurred';
};

export const logError = (context: string, error: unknown): void => {
  const message = getErrorMessage(error);
  console.error(`[${context}]`, message, error);
};

export type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E };

export const success = <T>(data: T): Result<T> => ({
  success: true,
  data,
});

export const failure = <E = Error>(error: E): Result<never, E> => ({
  success: false,
  error,
});

export const tryCatch = async <T>(
  fn: () => Promise<T>,
  errorContext?: string
): Promise<Result<T>> => {
  try {
    const data = await fn();
    return success(data);
  } catch (error) {
    if (errorContext) {
      logError(errorContext, error);
    }
    return failure(error instanceof Error ? error : new Error(String(error)));
  }
};
