export declare function wait(ms: number, options?: { signal?: AbortSignal }): Promise<void>;
export interface Debounced<T extends (...args: any[]) => any> {
  (...args: Parameters<T>): void;
  cancel(): void;
}
export declare function debounce<T extends (...args: any[]) => any>(fn: T, delay?: number): Debounced<T>;
export declare function throttle<T extends (...args: any[]) => any>(fn: T, delay?: number): (...args: Parameters<T>) => ReturnType<T> | undefined;
export declare function clamp(value: number, min: number, max: number): number;
export declare function unique<T>(values: Iterable<T>): T[];
export declare function groupBy<T>(values: Iterable<T>, key: (value: T) => PropertyKey): Record<string, T[]>;
export declare function safeJsonParse<T = unknown>(input: string, fallback?: T): T;
