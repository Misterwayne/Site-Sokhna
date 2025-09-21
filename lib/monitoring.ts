// Monitoring and analytics setup
import { logger } from './logger';

// Sentry configuration (optional - requires Sentry account)
let Sentry: any = null;

// Initialize Sentry if available
export const initSentry = async () => {
  if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
    try {
      // Check if Sentry is available before importing
      const sentryModule = await import('@sentry/nextjs').catch(() => null);
      if (sentryModule) {
        Sentry = sentryModule.init({
          dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
          environment: process.env.NODE_ENV,
          tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
          debug: process.env.NODE_ENV === 'development',
        });
        logger.info('Sentry initialized successfully');
      } else {
        logger.warn('Sentry package not installed. Install @sentry/nextjs to enable error tracking.');
      }
    } catch (error) {
      logger.error('Failed to initialize Sentry', error);
    }
  }
};

// Capture exceptions
export const captureException = (error: Error, context?: any) => {
  if (Sentry && Sentry.captureException) {
    Sentry.captureException(error, context);
  }
  logger.error('Exception captured', { error: error.message, context });
};

// Capture messages
export const captureMessage = (message: string, level: 'info' | 'warning' | 'error' = 'info') => {
  if (Sentry && Sentry.captureMessage) {
    Sentry.captureMessage(message, level);
  }
  if (level === 'info') {
    logger.info(message);
  } else if (level === 'warning') {
    logger.warn(message);
  } else if (level === 'error') {
    logger.error(message);
  }
};

// Performance monitoring
export const startTransaction = (name: string, op: string) => {
  if (Sentry && Sentry.startTransaction) {
    return Sentry.startTransaction({ name, op });
  }
  return null;
};

// Google Analytics setup (optional)
export const initGoogleAnalytics = () => {
  if (process.env.NEXT_PUBLIC_GA_ID && typeof window !== 'undefined') {
    // Load Google Analytics script
    const script = document.createElement('script');
    script.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`;
    script.async = true;
    document.head.appendChild(script);

    // Initialize gtag
    (window as any).dataLayer = (window as any).dataLayer || [];
    function gtag(...args: any[]) {
      (window as any).dataLayer.push(args);
    }
    (window as any).gtag = gtag;
    gtag('js', new Date());
    gtag('config', process.env.NEXT_PUBLIC_GA_ID);

    logger.info('Google Analytics initialized');
  }
};

// Track page views
export const trackPageView = (url: string) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('config', process.env.NEXT_PUBLIC_GA_ID, {
      page_path: url,
    });
  }
  logger.info('Page view tracked', { url });
};

// Track custom events
export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
  logger.info('Event tracked', { action, category, label, value });
};

// Health check endpoint data
export const getHealthCheckData = () => {
  return {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    version: process.env.npm_package_version || '1.0.0',
    uptime: process.uptime(),
  };
};
