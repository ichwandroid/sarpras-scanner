# ✅ Production Deployment - SELESAI!

Aplikasi QR-Code Scanner sudah **live di production** menggunakan PM2!

## 📊 Current Status

```
Status: ✅ ONLINE
Process: qr-scanner (ID: 0)
Mode: Production (fork mode)
Memory: ~50MB
CPU: 0%
URL: https://localhost:3000
```

## 🎯 Quick Reference

### Development Mode
```bash
# Start development server (with auto-reload)
npm run dev

# Watch CSS changes
npm run watch:css
```

### Production Mode
```bash
# Deploy to production
npm run deploy:pm2

# Check status
npm run status

# View logs
npm run logs

# Restart server
npm run restart

# Stop server
npm run stop
```

## 📱 Akses Aplikasi

### Desktop:
```
https://localhost:3000
```

### Mobile/HP:
```
https://192.168.1.12:3000
```
(Ganti IP sesuai network Anda)

## 📂 Folder Structure - Production

```
sarpras-scanner/
├── server.js                 # Express server
├── package.json             # Scripts & dependencies
├── ecosystem.config.js       # PM2 configuration
├── .env.production          # Production environment
├── tailwind.config.js       # Tailwind config
├── postcss.config.js        # PostCSS config
├── public/                  # Static files
│   ├── index.html           # Frontend
│   ├── css/
│   │   ├── input.css        # Source CSS
│   │   └── styles.css       # Built CSS
│   └── js/
│       ├── api.js           # API calls
│       └── scanner.js       # QR logic
├── logs/                    # Production logs
│   ├── out.log              # Output logs
│   └── err.log              # Error logs
├── DEPLOYMENT.md            # Deployment guide
└── README.md                # Project documentation
```

## 🔧 PM2 Configuration

**File:** `ecosystem.config.js`

```javascript
{
  name: 'qr-scanner',
  script: 'server.js',
  instances: 1,
  exec_mode: 'fork',
  NODE_ENV: 'production',
  PORT: 3000,
  max_memory_restart: '1G',
  autorestart: true,
  error_file: './logs/err.log',
  out_file: './logs/out.log'
}
```

## 📋 Deployment Checklist

- [x] Build CSS
- [x] Setup PM2
- [x] Create logs folder
- [x] Start production server
- [x] Verify health check
- [x] Create deployment guide
- [x] Add npm scripts
- [x] Configuration files ready

## 🚀 Available Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build:css` | Build Tailwind CSS |
| `npm run deploy` | Deploy (simple) |
| `npm run deploy:pm2` | Deploy with PM2 |
| `npm run status` | Check PM2 status |
| `npm run logs` | View production logs |
| `npm run restart` | Restart server |
| `npm run stop` | Stop server |

## 📊 Monitoring

### Real-time Logs
```bash
# View output logs
tail -f logs/out.log

# View error logs
tail -f logs/err.log

# Or use npm command
npm run logs
```

### Memory & CPU
```bash
npm run status
# atau
pm2 monit
```

## 🔐 Security Notes

- SSL certificate berlaku 365 hari
- Environment variables di `.env.production`
- Port 3000 default (configurable)
- Auto-restart on crash enabled

## 🆘 Troubleshooting

### Server tidak start
```bash
# Check logs
npm run logs

# Check port
lsof -i :3000

# Restart
npm run restart
```

### PocketBase error
```bash
# Verify PocketBase running
curl http://localhost:8090/api/health

# Check debug endpoint
curl https://localhost:3000/api/debug/barang -k
```

### Memory leak
```bash
# Check memory
npm run status

# Set memory limit di ecosystem.config.js
max_memory_restart: '512M'

# Restart after change
npm run restart
```

## 📝 Next Steps

1. **Setup auto-start on reboot** (optional)
   ```bash
   pm2 startup
   pm2 save
   ```

2. **Setup PM2 web dashboard** (optional)
   ```bash
   pm2 web
   # Access: http://localhost:9615
   ```

3. **Monitor applications**
   ```bash
   pm2 monit
   ```

4. **Backup certificates**
   ```bash
   # Backup cert.pem dan key.pem
   cp cert.pem cert.pem.backup
   cp key.pem key.pem.backup
   ```

## 📞 Support

- Development Mode: `npm run dev` → Auto-reload enabled
- Production Mode: `npm run deploy:pm2` → Optimized & stable
- Logs: `npm run logs` → Real-time monitoring
- Status: `npm run status` → Check process health

---

**Deployed at:** 2026-04-08 23:11:56
**Status:** ✅ Live & Running
**Process Manager:** PM2

🎉 **Ready for use!**
