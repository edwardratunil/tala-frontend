declare module "culori" {
  export function parse(color: string): unknown | undefined;
  export function formatHex(color: unknown): string;
}

