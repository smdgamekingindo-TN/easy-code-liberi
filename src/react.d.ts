import type { Dispatch, SetStateAction } from "react";
export declare function useDebounce<T>(value: T, delay?: number): T;
export declare function useLocalStorage<T>(key: string, initialValue: T): [T, Dispatch<SetStateAction<T>>];
