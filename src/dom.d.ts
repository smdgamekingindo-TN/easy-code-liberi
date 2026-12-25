export declare function one<E extends Element = Element>(selector: string, root?: ParentNode): E | null;
export declare function all<E extends Element = Element>(selector: string, root?: ParentNode): E[];
export declare function element<K extends keyof HTMLElementTagNameMap>(tag: K, options?: { text?: string | number; className?: string; attrs?: Record<string, string | number | boolean>; parent?: Node }): HTMLElementTagNameMap[K];
export declare function on(target: EventTarget, event: string, handler: EventListenerOrEventListenerObject, options?: AddEventListenerOptions | boolean): () => void;
export declare function ready(callback: () => void): void;
