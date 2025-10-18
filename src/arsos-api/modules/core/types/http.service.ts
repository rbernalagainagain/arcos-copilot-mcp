export interface HttpRequestOptions {
  params?: Record<string, string | number | boolean | undefined | unknown[]>;
  headers?: Record<string, string>;
  responseType?: "json" | "text";
  fallback?: <T>(...args: unknown[]) => T;
}

export interface HttpService {
  get<T>(url: string, params?: HttpRequestOptions): Promise<T>;
  post<T>(url: string, body: unknown, options?: HttpRequestOptions): Promise<T>;
  put<T>(url: string, body: unknown): Promise<T>;
  delete<T>(url: string): Promise<T>;
}
