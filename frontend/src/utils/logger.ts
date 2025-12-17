enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  DEBUG = 'DEBUG',
}

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  context?: Record<string, any>;
}

const log = (level: LogLevel, message: string, context?: Record<string, any>) => {
  const timestamp = new Date().toISOString();
  const entry: LogEntry = { timestamp, level, message, context };
  // In a real application, you would send this to a logging service (e.g., Sentry, Datadog)
  console.log(`[${level}] [${timestamp}] ${message}`, context || '');
  // Optionally send to a remote logging service
  // sendToRemoteLoggingService(entry);
};

export const logger = {
  info: (message: string, context?: Record<string, any>) => log(LogLevel.INFO, message, context),
  warn: (message: string, context?: Record<string, any>) => log(LogLevel.WARN, message, context),
  error: (message: string, context?: Record<string, any>) => log(LogLevel.ERROR, message, context),
  debug: (message: string, context?: Record<string, any>) => log(LogLevel.DEBUG, message, context),
};
