module.exports = {
  apps: [
    {
      name: 'qr-scanner',
      script: 'server.js',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
        POCKETBASE_URL: 'http://localhost:8090',
        POCKETBASE_COLLECTION: 'barang'
      },
      error_file: './logs/err.log',
      out_file: './logs/out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      ignore_watch: ['node_modules', 'logs', 'public/css/styles.css'],
      // Auto restart if process uses more than 1GB memory
      instances: 1,
      // Restart on code changes in production mode (set to false for production)
      watch: process.env.NODE_ENV !== 'production'
    }
  ],
  
  // Cluster mode configuration (optional - for multiple instances)
  // Can be used for load balancing
  deploy: {
    production: {
      user: 'node',
      host: 'localhost',
      ref: 'origin/master',
      repo: 'git@github.com:repo.git',
      path: '/var/www/qr-scanner',
      'post-deploy': 'npm install && npm run build && pm2 reload ecosystem.config.js --env production'
    }
  }
};
