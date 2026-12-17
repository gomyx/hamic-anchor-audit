// hamic-anchor-audit: anchor audit
export const VERSION = "0.3.0";

export function run(argv: string[]): number {
  if (argv.length === 0) {
    console.error("usage: hamic-anchor-audit FILE");
    return 2;
  }
  return 0;
}
