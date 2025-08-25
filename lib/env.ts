/**
 * Utility to read required env safely on server or client.
 */
export function getEnv(name: string, fallback?: string): string {
  const v = process.env[name] ?? fallback;
  if (v === undefined) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return v as string;
}