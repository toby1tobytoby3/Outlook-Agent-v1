export type LogLevel = 'info' | 'error' | 'warn' | 'debug';

export function log(level: LogLevel, message: string, context: Record<string, unknown> = {}): void {
  const payload = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...context
  };

  console.log(JSON.stringify(payload));
}
