# 📱 Mobile Access Guide - QR Scanner

## Akses Aplikasi dari HP (iOS/Android)

### ✅ Prasyarat
- [ ] Node.js running dengan `npm run dev`
- [ ] Certificate sudah di-setup dengan `npm run setup-https`
- [ ] HP dan Komputer terhubung ke WiFi yang sama
- [ ] Browser: Chrome, Firefox, atau Safari

---

## 🔧 Setup (First Time Only)

### Step 1: Setup HTTPS Certificate
Jalankan command ini **satu kali** saja:
```bash
npm run setup-https
```

Ini akan membuat file `cert.pem` dan `key.pem`.

### Step 2: Start Development Server
```bash
npm run dev
```

Server akan berjalan di `https://localhost:3000`

---

## 📲 Akses dari Mobile

### Step 1: Temukan IP Address Komputer

**macOS/Linux:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1 | head -1
```
Cari angka seperti: `192.168.1.12`

**Windows:**
```cmd
ipconfig
```
Cari IPv4 Address di bawah "Wireless LAN adapter" atau "Ethernet"

### Step 2: Buka di Browser Mobile

Di HP, buka browser dan ketik:
```
https://192.168.1.12:3000
```

**Ganti `192.168.1.12` dengan IP Address Anda**

### Step 3: Accept Certificate Warning

Browser akan menampilkan peringatan:
> "This connection is not private" (Chrome)
> "Warning: Potential Security Risk Ahead" (Firefox)

Klik:
- Chrome: **Advanced** → **Proceed to 192.168.1.12**
- Firefox: **Advanced** → **Accept the Risk and Continue**
- Safari: **Show Details** → **Visit Website**

### Step 4: Grant Camera Permission

- Browser akan meminta izin kamera
- Tap **Allow** atau **Izinkan**
- Beri izin untuk akses foto/video jika diminta

---

## ✨ Mulai Scanning!

Sekarang aplikasi sudah siap:
1. Tap tombol **"Mulai Scan"**
2. Arahkan kamera ke QR code
3. Data produk akan muncul otomatis

---

## ❌ Troubleshooting

### Camera tidak bisa diakses
- ✓ Pastikan URL dimulai dengan `https://` (bukan `http://`)
- ✓ Refresh halaman (`F5` atau swipe down)
- ✓ Check permission di Settings → Apps → Browser → Camera
- ✓ Coba browser lain (Chrome/Firefox)

### Tidak bisa connect ke server
- ✓ Check IP address sudah benar
- ✓ Ping device: `ping 192.168.1.12` (dari HP buka ping app)
- ✓ Cek firewall tidak memblokir port 3000
- ✓ Pastikan WiFi sama

### QR code tidak ter-detect
- ✓ Pastikan QR code jelas dan tidak blur
- ✓ Cahaya cukup terang
- ✓ QR code harus berisi `kode_barang`
- ✓ Check console: `F12` → Console untuk error messages

### "Certificate is not valid"
- ✓ Normal untuk self-signed certificate
- ✓ Proceed anyway (lihat Step 3 di atas)
- ✓ Certificate valid selama 365 hari

### "Barang dengan kode ... tidak ditemukan"
- ✓ Akses debug endpoint: `https://localhost:3000/api/debug/barang`
- ✓ Pastikan kode QR **EXACT** sesuai dengan `kode_barang` di PocketBase
- ✓ Check di browser console (`F12`) untuk log details
- ✓ Buka `https://192.168.1.12:3000` di browser untuk test API
- ✓ Pastikan PocketBase running dan field `kode_barang` ada

---

## 🔒 Security Notes
- Certificate ini hanya untuk development
- Jangan gunakan untuk production tanpa CA certificate
- Certificate terbatas ke IP lokal saja

---

## 📞 Need Help?

Check error messages:
1. **Desktop:** Open `https://localhost:3000` → F12 → Console
2. **Mobile:** In console, check logs untuk error details
3. Lihat README.md untuk detailed debugging steps
