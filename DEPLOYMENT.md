# 🚀 Production Deployment Guide

Panduan deployment QR-Code Scanner untuk production pada local server.

## 📋 Prerequisites

- Node.js sudah terinstall
- PocketBase sudah running di `http://localhost:8090`
- PM2 sudah terinstall (otomatis via `npm install`)
- SSL Certificates sudah di-generate (`cert.pem` dan `key.pem`)

## 🏗️ Build untuk Production

### Step 1: Build CSS
```bash
npm run build:css
```

### Step 2: Verifikasi Production Config
Edit `.env.production` untuk update konfigurasi:
```bash
POCKETBASE_URL=http://localhost:8090
POCKETBASE_COLLECTION=barang
PORT=3000
NODE_ENV=production
```

### Step 3: Install Production Dependencies
```bash
npm install --production
```

## 🚀 Deploy dengan PM2

### Option 1: Deploy Langsung (Recommended)
```bash
npm run deploy:pm2
```

Ini akan:
1. ✓ Build CSS
2. ✓ Start aplikasi dengan PM2
3. ✓ Otomatis restart jika crash
4. ✓ Logs tersimpan di `logs/` folder

### Option 2: Deploy Manual
```bash
npm run build
npm run deploy
```

Atau direct dengan PM2:
```bash
pm2 start ecosystem.config.js
```

## 📊 Monitoring Production

### Check Status
```bash
npm run status
# atau
pm2 status
```

### View Logs
```bash
npm run logs
# atau
pm2 logs qr-scanner
```

### Restart Aplikasi
```bash
npm run restart
# atau
pm2 restart qr-scanner
```

### Stop Aplikasi
```bash
npm run stop
# atau
pm2 stop qr-scanner
```

## 🔄 Auto-Restart on Reboot

Setup PM2 untuk auto-start saat server boot:

```bash
# Startup script generation
pm2 startup

# Save current PM2 process
pm2 save
```

Sekarang aplikasi akan otomatis start saat system reboot.

## 📝 Logs & Debugging

Logs tersimpan di:
- `logs/out.log` - Output logs
- `logs/err.log` - Error logs

View real-time logs:
```bash
tail -f logs/out.log
tail -f logs/err.log
```

## 🔐 Environment Variables

### Development (.env)
```
NODE_ENV=development
PORT=3000
```

### Production (.env.production)
```
NODE_ENV=production
PORT=3000
```

PM2 akan auto-load `.env.production` saat production mode.

## 📱 Monitoring via PM2 Web Dashboard

PM2 menyediakan web dashboard untuk monitoring:

```bash
# Start PM2 web dashboard (port 9615)
pm2 web
```

Akses: `http://localhost:9615`

## 🎯 Production Checklist

- [ ] `npm run build:css` - CSS sudah di-build
- [ ] `.env.production` - Updated dengan config yang benar
- [ ] SSL Certificates - `cert.pem` dan `key.pem` ada
- [ ] PocketBase - Running dan accessible
- [ ] PM2 - Installed (`npm install pm2 --global` optional)
- [ ] Logs folder - Created (`mkdir logs`)
- [ ] Start dengan `npm run deploy:pm2`
- [ ] Check status dengan `npm run status`

## 🆘 Troubleshooting

### Aplikasi tidak start
```bash
# Check logs
npm run logs

# Verify configuration
cat .env.production

# Check port tidak digunakan
lsof -i :3000
```

### PM2 tidak menemukan akses
```bash
# Install PM2 globally
npm install -g pm2

# Setup PM2 startup
pm2 startup
pm2 save
```

### PocketBase tidak connect
```bash
# Verify PocketBase running
curl http://localhost:8090/api/health

# Check .env.production URL
cat .env.production | grep POCKETBASE_URL
```

### Memory/Performance Issues
```bash
# Check memory usage
pm2 monit

# Limit memory di ecosystem.config.js
max_memory_restart: '512M'
```

## 📦 Production Build Size

Typical production build:
- `node_modules/`: ~500MB
- `public/`: ~100KB
- `server.js`: ~5KB
- **Total**: ~500MB (mostly node_modules)

## 🔄 Update Production

Untuk update aplikasi:

```bash
# 1. Pull latest code (jika dari git)
git pull

# 2. Rebuild CSS
npm run build:css

# 3. Restart dengan PM2
npm run restart

# 4. Verify status
npm run status
```

## 🎯 Performance Tips

1. **CPU Optimization**: Running single instance (`instances: 1`)
2. **Memory Limit**: Max 1GB per process
3. **Auto Restart**: Enabled untuk crash recovery
4. **Log Rotation**: Implement log rotation untuk long-term deployment
5. **Health Check**: Implement health check endpoint

## 📞 Support

- Check logs: `npm run logs`
- Check status: `npm run status`
- Debug endpoint: `https://localhost:3000/api/debug/barang`
