require('dotenv').config();
const https = require('https');
const http = require('http');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Get product by kode_barang from PocketBase
// Support both path parameter and query parameter for flexibility
app.get('/api/barang/:kodeBarang?', async (req, res) => {
  try {
    let kodeBarang = req.params.kodeBarang || req.query.kode;
    
    if (!kodeBarang) {
      return res.status(400).json({ error: 'Parameter kode_barang diperlukan' });
    }

    const POCKETBASE_URL = process.env.POCKETBASE_URL || 'http://localhost:8090';
    const COLLECTION = process.env.POCKETBASE_COLLECTION || 'barang';

    // URL decode the kodeBarang
    kodeBarang = decodeURIComponent(kodeBarang);

    console.log(`[${new Date().toISOString()}] Searching for kode_barang: "${kodeBarang}"`);

    // Fetch from PocketBase with proper filter escaping
    // Escape quotes in filter for proper PocketBase syntax
    const escapedKode = kodeBarang.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    const filterQuery = `filter=(kode_barang="${escapedKode}")`;
    const apiUrl = `${POCKETBASE_URL}/api/collections/${COLLECTION}/records?${filterQuery}`;
    
    console.log(`API URL: ${apiUrl}`);

    const response = await fetch(apiUrl);
    const data = await response.json();

    console.log(`Response status: ${response.status}, Items count: ${data.items ? data.items.length : 0}`);

    if (data.items && data.items.length > 0) {
      console.log(`✓ Found barang: ${data.items[0].nama_barang}`);
      return res.json(data.items[0]);
    }

    // If not found via filter, try case-insensitive search
    console.log(`First search unsuccessful, trying case-insensitive...`);
    const caseInsensitiveFilter = `filter=(kode_barang~"${escapedKode}")`;
    const caseInsensitiveUrl = `${POCKETBASE_URL}/api/collections/${COLLECTION}/records?${caseInsensitiveFilter}`;
    
    const response2 = await fetch(caseInsensitiveUrl);
    const data2 = await response2.json();
    
    if (data2.items && data2.items.length > 0) {
      console.log(`✓ Found barang (case-insensitive): ${data2.items[0].nama_barang}`);
      return res.json(data2.items[0]);
    }

    console.log(`✗ Barang not found: ${kodeBarang}`);
    return res.status(404).json({ 
      error: 'Barang tidak ditemukan',
      searchedCode: kodeBarang
    });
  } catch (error) {
    console.error('❌ Error fetching barang:', error.message || error);
    res.status(500).json({ 
      error: 'Server error: ' + (error.message || 'Unknown error'),
      details: process.env.NODE_ENV === 'development' ? error.toString() : undefined
    });
  }
});

// Debug endpoint - list all barang
app.get('/api/debug/barang', async (req, res) => {
  try {
    const POCKETBASE_URL = process.env.POCKETBASE_URL || 'http://localhost:8090';
    const COLLECTION = process.env.POCKETBASE_COLLECTION || 'barang';

    const response = await fetch(
      `${POCKETBASE_URL}/api/collections/${COLLECTION}/records?limit=100`
    );
    const data = await response.json();

    res.json({
      totalItems: data.items ? data.items.length : 0,
      items: data.items ? data.items.map(item => ({
        id: item.id,
        kode_barang: item.kode_barang,
        nama_barang: item.nama_barang
      })) : []
    });
  } catch (error) {
    console.error('Debug endpoint error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Start HTTPS server
try {
  const options = {
    key: fs.readFileSync('key.pem'),
    cert: fs.readFileSync('cert.pem')
  };

  https.createServer(options, app).listen(PORT, () => {
    console.log(`🔒 HTTPS Server berjalan di https://localhost:${PORT}`);
    console.log(`\n📱 Untuk akses dari HP:`);
    console.log(`   1. Pastikan HP terhubung ke jaringan yang sama`);
    console.log(`   2. Cari IP address komputer (contoh: 192.168.1.x)`);
    console.log(`   3. Akses: https://<IP-ADDRESS>:${PORT}`);
    console.log(`   4. Acceptkan certificate warning di browser\n`);
  });
} catch (error) {
  console.log('⚠️  HTTPS certificate tidak ditemukan. Menggunakan HTTP fallback...');
  console.log('   Jalankan: npm run setup-https\n');
  
  http.createServer(app).listen(PORT, () => {
    console.log(`⚠️  HTTP Server berjalan di http://localhost:${PORT}`);
    console.log(`   Catatan: Camera mungkin tidak berfungsi di HP via HTTP\n`);
  });
}
