# Monitoring Setup Guide

## Overview

This project includes a comprehensive monitoring system with:
- **Structured logging** with environment-aware output
- **Error tracking** with Sentry integration
- **Performance monitoring** capabilities
- **Health check endpoint** for uptime monitoring
- **Google Analytics** integration (optional)

## Features Implemented

### ✅ **Structured Logging**
- Environment-aware console output
- Production-safe logging utility
- Automatic error tracking integration
- Timestamped log entries

### ✅ **Error Boundaries**
- React Error Boundaries for graceful error handling
- User-friendly error pages
- Development error details
- Automatic error reporting

### ✅ **Health Check**
- `/api/health` endpoint for monitoring
- System status and uptime information
- Environment and version details

## Setup Instructions

### 1. **Environment Variables**

Add these to your `.env.local` file:

```env
# Sentry (Optional - for error tracking)
NEXT_PUBLIC_SENTRY_DSN=your_sentry_dsn_here

# Google Analytics (Optional - for analytics)
NEXT_PUBLIC_GA_ID=your_google_analytics_id_here
```

### 2. **Sentry Setup (Optional)**

**Note**: Sentry is completely optional. The monitoring system works without it, but Sentry provides advanced error tracking and alerting.

1. **Create Sentry Account**:
   - Go to [sentry.io](https://sentry.io)
   - Create a new project for Next.js
   - Get your DSN from project settings

2. **Install Sentry** (only if you want error tracking):
   ```bash
   npm install @sentry/nextjs
   ```

3. **Add DSN to Environment** (only if Sentry is installed):
   ```env
   NEXT_PUBLIC_SENTRY_DSN=https://your-dsn@sentry.io/project-id
   ```

4. **Initialize Sentry** (already done in the code):
   - Sentry will automatically initialize when the DSN is provided
   - If Sentry is not installed, the system will log a warning and continue working
   - Errors will be automatically captured and sent to Sentry (if installed)

### 3. **Google Analytics Setup (Optional)**

1. **Create GA4 Property**:
   - Go to [Google Analytics](https://analytics.google.com)
   - Create a new GA4 property
   - Get your Measurement ID (G-XXXXXXXXXX)

2. **Add GA ID to Environment**:
   ```env
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

3. **Analytics will auto-initialize** when the GA ID is provided

### 4. **Health Check Monitoring**

The health check endpoint is available at `/api/health` and returns:

```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "environment": "production",
  "version": "1.0.0",
  "uptime": 3600
}
```

**Use this endpoint for**:
- Uptime monitoring (UptimeRobot, Pingdom, etc.)
- Load balancer health checks
- Container orchestration health checks

## Monitoring Services Integration

### **Uptime Monitoring**
- **UptimeRobot**: Monitor `/api/health` every 5 minutes
- **Pingdom**: Set up HTTP monitoring for the health endpoint
- **StatusCake**: Monitor both the main site and health endpoint

### **Error Tracking**
- **Sentry**: Automatic error capture and alerting
- **LogRocket**: Session replay and error tracking
- **Bugsnag**: Alternative error tracking service

### **Performance Monitoring**
- **Sentry Performance**: Built into Sentry
- **New Relic**: APM monitoring
- **DataDog**: Full-stack monitoring

## Production Checklist

### **Required for Production**
- [ ] Configure uptime monitoring for `/api/health`
- [ ] Test error boundary functionality
- [ ] Verify logging is working correctly

### **Optional but Recommended**
- [ ] Set up Sentry account and add DSN (for advanced error tracking)
- [ ] Set up error alerting (email/Slack)
- [ ] Configure Google Analytics

### **Recommended for Production**
- [ ] Set up Google Analytics for user insights
- [ ] Configure performance monitoring
- [ ] Set up log aggregation (if using external logging)
- [ ] Create monitoring dashboard

## Testing the Setup

### **Test Error Tracking**
1. Go to `/admin/login`
2. Try logging in with wrong credentials
3. Check Sentry dashboard for the error

### **Test Health Check**
1. Visit `/api/health`
2. Verify JSON response with system info
3. Set up uptime monitoring service

### **Test Error Boundary**
1. Add a temporary error in a component
2. Navigate to that component
3. Verify error boundary catches and displays error

## Log Levels

The logger supports these levels:
- **`info`**: General information
- **`warn`**: Warnings and non-critical issues
- **`error`**: Errors and exceptions
- **`debug`**: Debug information (development only)

## Usage Examples

```typescript
import { logger } from '@/lib/logger';

// Basic logging
logger.info('User logged in', { userId: '123' });
logger.warn('API rate limit approaching', { remaining: 5 });
logger.error('Database connection failed', error);

// Error tracking
import { captureException, trackEvent } from '@/lib/monitoring';

captureException(error, { userId: '123' });
trackEvent('article_created', 'content', 'therapy_article');
```

## Troubleshooting

### **Sentry Not Working**
- Check DSN is correct in environment variables
- Verify Sentry project is active
- Check browser console for initialization errors

### **Health Check Failing**
- Verify the endpoint is accessible
- Check server logs for errors
- Ensure environment variables are set

### **Logs Not Appearing**
- Check NODE_ENV is set correctly
- Verify logger is imported properly
- Check console output in development

## Cost Considerations

- **Sentry**: Free tier includes 5,000 errors/month
- **Google Analytics**: Free for most use cases
- **Uptime Monitoring**: Free tiers available (UptimeRobot, Pingdom)
- **Log Aggregation**: Consider costs for high-volume logging

The monitoring setup is designed to be cost-effective while providing comprehensive visibility into your application's health and performance.
