export declare function isEmail(value: unknown): value is string;
export declare function isUrl(value: unknown): value is string;
export declare function isEmpty(value: unknown): boolean;
export interface ValidationRules {
  required?: boolean;
  type?: "string" | "number" | "boolean" | "object" | "bigint" | "undefined" | "function" | "symbol";
  minLength?: number;
  maxLength?: number;
  email?: boolean;
  url?: boolean;
  min?: number;
  max?: number;
}
export declare function validate(value: unknown, rules?: ValidationRules): string[];
