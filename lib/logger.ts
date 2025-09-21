// Production-safe logging utility
type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogEntry {
  level: LogLevel;
  message: string;
  data?: any;
  timestamp: string;
  environment: string;
}

class Logger {
  private isDevelopment = process.env.NODE_ENV === 'development';
  private isProduction = process.env.NODE_ENV === 'production';

  private createLogEntry(level: LogLevel, message: string, data?: any): LogEntry {
    return {
      level,
      message,
      data,
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'unknown',
    };
  }

  private log(level: LogLevel, message: string, data?: any): void {
    const entry = this.createLogEntry(level, message, data);

    // Always log in development
    if (this.isDevelopment) {
      switch (level) {
        case 'error':
          console.error(`[${entry.timestamp}] ${message}`, data);
          break;
        case 'warn':
          console.warn(`[${entry.timestamp}] ${message}`, data);
          break;
        case 'debug':
          console.debug(`[${entry.timestamp}] ${message}`, data);
          break;
        default:
          console.log(`[${entry.timestamp}] ${message}`, data);
      }
    }

    // In production, you might want to send logs to a service
    if (this.isProduction) {
      // TODO: Send to monitoring service (Sentry, LogRocket, etc.)
      this.sendToMonitoring(entry);
    }
  }

  private sendToMonitoring(entry: LogEntry): void {
    // Send critical errors to monitoring service
    if (entry.level === 'error') {
      // Dynamic import to avoid bundling monitoring code if not needed
      import('./monitoring').then(({ captureException }) => {
        if (entry.data instanceof Error) {
          captureException(entry.data, { context: entry.message });
        } else {
          captureException(new Error(entry.message), { context: entry.data });
        }
      }).catch(() => {
        // Silently fail if monitoring is not available
      });
    }
  }

  info(message: string, data?: any): void {
    this.log('info', message, data);
  }

  warn(message: string, data?: any): void {
    this.log('warn', message, data);
  }

  error(message: string, data?: any): void {
    this.log('error', message, data);
  }

  debug(message: string, data?: any): void {
    this.log('debug', message, data);
  }
}

// Export singleton instance
export const logger = new Logger();

// Export types for external use
export type { LogLevel, LogEntry };
