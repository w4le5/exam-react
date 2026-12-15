import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';

type QueryError = FetchBaseQueryError | SerializedError | undefined;

export function errorStatus(error: QueryError): number | string | undefined {
  if (error && 'status' in error) return error.status;
  return undefined;
}

/** DummyJSON отвечает 404 на несуществующий id и 400 на нечисловой */
export function isNotFound(error: QueryError): boolean {
  const status = errorStatus(error);
  return status === 404 || status === 400;
}
