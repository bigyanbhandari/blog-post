import type { UseQueryOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

export interface UseCustomQueryProps<
  TQueryFnData = unknown,
  TError = AxiosError,
  TData = TQueryFnData
> {
  queryKey: string | readonly unknown[];
  url: string;
  params?: Record<
    PropertyKey,
    string | number | boolean | string[] | number[] | null
  >;
  options?: Omit<
    UseQueryOptions<TQueryFnData, TError, TData>,
    'queryKey' | 'queryFn'
  >;
}
