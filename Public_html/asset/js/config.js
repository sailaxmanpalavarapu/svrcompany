// config.js
const config = {
  // Base URL for all assets (adjust for production)
  baseUrl: process.env.NODE_ENV === 'production' ? 'https//:srivenkateshwaraonlinemoneyservices.in' : '',
  
  // API endpoints (if any)
  api: {
    payment: '/api/payment',
    register: '/api/register'
  },
  
  // Hostinger-specific settings
  hosting: {
    cdn: true,
    cachePolicy: {
      staticAssets: '1 year',
      htmlPages: '1 hour'
    },
    gzipCompression: true,
    brotliCompression: true
  },
  
  // Feature toggles
  features: {
    analytics: true,
    serviceWorker: false
  }
};

module.exports = config;