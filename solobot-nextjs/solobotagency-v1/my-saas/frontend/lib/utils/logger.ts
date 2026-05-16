/**
 * STRUCTURED LOGGER
 * Centralized logging utility for the entire SaaS.
 * 
 * Features:
 * - Timestamps for every log entry
 * - Severity levels (INFO, WARN, ERROR, DEBUG)
 * - Metadata support (ideal for tracking userId, requestPath, etc.)
 * - Standardized format for production monitoring (Sentry, Axiom, etc.)
 */

type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  metadata?: Record<string, any>;
}

class Logger {
  private isProduction = process.env.NODE_ENV === 'production';

  private formatMessage(level: LogLevel, message: string, metadata?: Record<string, any>): string {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      metadata,
    };

    // In production, we output JSON string for log aggregators
    if (this.isProduction) {
      return JSON.stringify(entry);
    }

    // In development, we use colors and human-readable format
    const colors = {
      INFO: '\x1b[32m',  // Green
      WARN: '\x1b[33m',  // Yellow
      ERROR: '\x1b[31m', // Red
      DEBUG: '\x1b[34m', // Blue
      RESET: '\x1b[0m',
    };

    const color = colors[level] || colors.RESET;
    const metaStr = metadata ? ` | ${JSON.stringify(metadata)}` : '';
    return `${color}[${level}]${colors.RESET} ${entry.timestamp} : ${message}${metaStr}`;
  }

  info(message: string, metadata?: Record<string, any>) {
    console.log(this.formatMessage('INFO', message, metadata));
  }

  warn(message: string, metadata?: Record<string, any>) {
    console.warn(this.formatMessage('WARN', message, metadata));
  }

  error(message: string, error?: any, metadata?: Record<string, any>) {
    const errorDetails = error instanceof Error ? {
      errorMessage: error.message,
      stack: error.stack,
      ...metadata
    } : { ...metadata, rawError: error };

    console.error(this.formatMessage('ERROR', message, errorDetails));
  }

  debug(message: string, metadata?: Record<string, any>) {
    if (!this.isProduction) {
      console.log(this.formatMessage('DEBUG', message, metadata));
    }
  }
}

export const logger = new Logger();
