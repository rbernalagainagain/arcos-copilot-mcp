import axios, { type AxiosInstance, type AxiosRequestConfig, type ResponseType } from "axios";
import type { HttpService, HttpRequestOptions } from "../../arsos-api";

/**
 * Axios-based implementation of HttpService.
 * Supports params, headers, responseType, and a fallback handler executed on failure.
 */
export class AxiosHttpService implements HttpService {
  private readonly instance: AxiosInstance;

  constructor(config?: AxiosRequestConfig) {
    this.instance = axios.create(config);
  }

  async get<T>(url: string, options?: HttpRequestOptions): Promise<T> {
    try {
      const res = await this.instance.get<T>(url, this.mapOptions(options));
      return res.data as T;
    } catch (error) {
      if (options?.fallback) {
        return options.fallback<T>(error);
      }
      throw error;
    }
  }

  async post<T>(
    url: string,
    body: unknown,
    options?: HttpRequestOptions,
  ): Promise<T> {
    try {
      const res = await this.instance.post<T>(
        url,
        body,
        this.mapOptions(options),
      );
      return res.data as T;
    } catch (error) {
      if (options?.fallback) {
        return options.fallback<T>(error);
      }
      throw error;
    }
  }

  async put<T>(url: string, body: unknown): Promise<T> {
    const res = await this.instance.put<T>(url, body);
    return res.data as T;
  }

  async delete<T>(url: string): Promise<T> {
    const res = await this.instance.delete<T>(url);
    return res.data as T;
  }

  private mapOptions(options?: HttpRequestOptions): AxiosRequestConfig {
    const config: AxiosRequestConfig = {
      headers: {
        Authorization:
          "Bearer eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJyYmVybmFsLmJlcm11ZGV6QGdyZWVuZWFnbGVzb2x1dGlvbnMuY29tIiwidXNlcklkIjoiNDQzMmQwMDAtNjkyMi0xMWVmLTgzMmYtMWRmMjBiYmRiMzUzIiwic2NvcGVzIjpbIlRFTkFOVF9BRE1JTiJdLCJzZXNzaW9uSWQiOiJiOGZiOTIzOS03ZDE2LTQ5ZjAtOTM3My1kNDY5N2UyMmM0NjYiLCJpc3MiOiJ0aGluZ3Nib2FyZC5pbyIsImlhdCI6MTc1OTIzNjI4MSwiZXhwIjoxNzU5MjQ1MjgxLCJmaXJzdE5hbWUiOiJSYWZhIiwibGFzdE5hbWUiOiJCZXJuYWwiLCJlbmFibGVkIjp0cnVlLCJpc1B1YmxpYyI6ZmFsc2UsInRlbmFudElkIjoiOTRhMDhhMTAtNWI0YS0xMWVkLTlmYjgtZjNiYjllMTFiNjcxIiwiY3VzdG9tZXJJZCI6IjEzODE0MDAwLTFkZDItMTFiMi04MDgwLTgwODA4MDgwODA4MCJ9.nAOXELRKHjhYQaPgSiNkcOez1Cx3GTlVFFsHyiYv_thyaTyc9pdIxw4JDNu1fyR2JuyE1C7Aw69TNGQgAgJqcQ",
      },
    };
    if (!options) return config;

    if (options.params) {
      config.params = options.params as Record<string, unknown>;
    }
    if (options.headers) {
      config.headers = options.headers;
    }
    if (options.responseType) {
      config.responseType = options.responseType as ResponseType;
    }

    return config;
  }
}
