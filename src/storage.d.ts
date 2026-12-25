export interface StorageAdapter {
  getItem(key: string): string | null | Promise<string | null>;
  setItem(key: string, value: string): void | Promise<void>;
  removeItem(key: string): void | Promise<void>;
}
export interface EasyStorage {
  get<T = unknown>(key: string, fallback?: T): Promise<T>;
  set<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
}
export declare function createStorage(adapter: StorageAdapter): EasyStorage;
export declare function memoryStorage(): StorageAdapter & { clear(): void };
