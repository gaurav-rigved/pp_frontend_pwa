const ENV = {
  BASE_URL: import.meta.env.VITE_BASE_URL || 'https://dev.api.edufundpartner.in/app',
  APP_URL: import.meta.env.VITE_APP_URL || 'http://localhost:5173',
  AUTH_STORE_KEY: import.meta.env.VITE_AUTH_STORE_KEY || 'dev-secret-key-change',
  NODE_ENV: import.meta.env.VITE_NODE_ENV || 'development',
};

export default ENV;
