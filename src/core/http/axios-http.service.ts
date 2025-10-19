import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type ResponseType,
} from "axios";
import type { HttpService, HttpRequestOptions } from "../../arsos-api";
import * as path from "path";
import * as os from "os";
import * as fs from "fs/promises"; // ← Cambiar a fs/promises

const TOKEN_FILE = path.join(os.tmpdir(), "arsos-token.json");

async function getArsosToken() {
  try {
    const data = await fs.readFile(TOKEN_FILE, "utf8");
    const tokenData = JSON.parse(data);

    if (!tokenData.token) {
      return { success: false, error: "TOKEN_NOT_FOUND" };
    }

    return { success: true, token: tokenData.token };
  } catch (error: any) {
    if (error.code === "ENOENT") {
      return { success: false, error: "TOKEN_FILE_NOT_FOUND" };
    }
    return { success: false, error: "TOKEN_READ_ERROR" };
  }
}

export class AxiosHttpService implements HttpService {
  private readonly instance: AxiosInstance;

  constructor(config?: AxiosRequestConfig) {
    this.instance = axios.create(config);
  }

  async get<T>(url: string, options?: HttpRequestOptions): Promise<T> {
    try {
      const res = await this.instance.get<T>(url, await this.mapOptions(options)); // ← await aquí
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
        await this.mapOptions(options), // ← await aquí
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

  private async mapOptions(options?: HttpRequestOptions): Promise<AxiosRequestConfig> { // ← async aquí
    const tokenResult = await getArsosToken(); // ← await aquí

    const config: AxiosRequestConfig = {
      headers: {
        Authorization: tokenResult.success ? `Bearer ${tokenResult.token}` : '', // ← manejar el caso de error
      },
    };

    if (!options) return config;

    if (options.params) {
      config.params = options.params as Record<string, unknown>;
    }
    if (options.headers) {
      config.headers = { ...config.headers, ...options.headers }; // ← merge headers
    }
    if (options.responseType) {
      config.responseType = options.responseType as ResponseType;
    }

    return config;
  }
}