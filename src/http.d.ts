export interface FetchOptions extends RequestInit {
  /** Timeout in milliseconds; aborts the request when exceeded. */
  timeout?: number;
}
export declare function safeFetch(url: RequestInfo | URL, options?: FetchOptions): Promise<Response>;
export declare function fetchJson<T = unknown>(url: RequestInfo | URL, options?: FetchOptions): Promise<T>;
