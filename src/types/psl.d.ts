// The package has types, but does not expose them to ES module imports.
declare module "psl" {
  export function get(domain: string): string | null;
}
