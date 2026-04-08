/**
 * QR Code Scanner Logic
 */

let videoStream = null;
let isScanning = false;
let lastScannedCode = null;
let scanCooldown = 0;

// DOM Elements
const video = document.getElementById('video');
const cameraPlaceholder = document.getElementById('cameraPlaceholder');
const startScanBtn = document.getElementById('startScanBtn');
const stopScanBtn = document.getElementById('stopScanBtn');
const resultSection = document.getElementById('resultSection');
const errorSection = document.getElementById('errorSection');
const loadingSection = document.getElementById('loadingSection');
const closeResultBtn = document.getElementById('closeResultBtn');
const scanAgainBtn = document.getElementById('scanAgainBtn');
const closeErrorBtn = document.getElementById('closeErrorBtn');

/**
 * Initialize event listeners
 */
function initEventListeners() {
  startScanBtn.addEventListener('click', startScanning);
  stopScanBtn.addEventListener('click', stopScanning);
  closeResultBtn.addEventListener('click', closeResult);
  scanAgainBtn.addEventListener('click', closeResult);
  closeErrorBtn.addEventListener('click', closeError);
}

/**
 * Start QR code scanning
 */
async function startScanning() {
  try {
    console.log('Starting scanner...');
    
    // Check if camera API is available
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('Camera API tidak didukung di browser ini');
    }

    const constraints = {
      video: {
        facingMode: { ideal: 'environment' },
        width: { ideal: 1280 },
        height: { ideal: 720 }
      },
      audio: false
    };

    console.log('Requesting camera permissions...');
    videoStream = await navigator.mediaDevices.getUserMedia(constraints);
    console.log('Camera access granted!');
    
    video.srcObject = videoStream;
    video.style.display = 'block';
    cameraPlaceholder.style.display = 'none';
    
    isScanning = true;
    lastScannedCode = null;
    scanCooldown = 0;

    // Update UI
    startScanBtn.classList.add('hidden');
    stopScanBtn.classList.remove('hidden');
    closeResult();
    closeError();

    // Wait for video to load and then start scanning
    video.onloadedmetadata = () => {
      console.log('Video stream loaded');
      video.play();
      scanQRCode();
    };
  } catch (error) {
    console.error('Camera error:', error);
    
    let errorMsg = 'Tidak dapat mengakses kamera. ';
    
    if (error.name === 'NotAllowedError') {
      errorMsg += 'Izin kamera ditolak. Silakan berikan izin akses kamera.';
    } else if (error.name === 'NotFoundError') {
      errorMsg += 'Kamera tidak ditemukan di perangkat ini.';
    } else if (error.name === 'NotSupportedError') {
      errorMsg += 'Browser ini tidak mendukung akses kamera.';
    } else if (error.name === 'SecurityError') {
      errorMsg += 'Akses kamera diblokir. Pastikan menggunakan HTTPS atau localhost.';
    } else if (error.message.includes('Camera API')) {
      errorMsg = error.message;
    } else {
      errorMsg += error.message || 'Terjadi kesalahan tidak diketahui.';
    }
    
    showError(errorMsg);
  }
}

/**
 * Stop QR code scanning
 */
function stopScanning() {
  isScanning = false;
  
  if (videoStream) {
    const tracks = videoStream.getTracks();
    tracks.forEach(track => track.stop());
    videoStream = null;
  }

  video.srcObject = null;
  video.style.display = 'none';
  cameraPlaceholder.style.display = 'block';

  // Update UI
  startScanBtn.classList.remove('hidden');
  stopScanBtn.classList.add('hidden');
}

/**
 * Scan QR code from video stream
 */
function scanQRCode() {
  if (!isScanning) return;

  const canvas = document.createElement('canvas');
  const canvasContext = canvas.getContext('2d');

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  if (canvas.width && canvas.height) {
    canvasContext.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = canvasContext.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(imageData.data, imageData.width, imageData.height, {
      inversionAttempts: 'dontInvert'
    });

    if (code && code.data) {
      handleQRCodeData(code.data);
    }
  }

  // Reduce scan frequency to improve performance
  if (scanCooldown > 0) {
    scanCooldown--;
    setTimeout(scanQRCode, 500);
  } else {
    setTimeout(scanQRCode, 100);
  }
}

/**
 * Handle scanned QR code data
 * @param {string} data - Scanned QR code data
 */
async function handleQRCodeData(data) {
  // Prevent duplicate scans
  if (lastScannedCode === data && scanCooldown > 0) {
    return;
  }

  lastScannedCode = data;
  scanCooldown = 50; // Cooldown in frames (~5 seconds)

  console.log('QR Code scanned:', data);

  // Show loading state
  showLoading();
  stopScanning();

  try {
    // Fetch product data from API
    const product = await fetchBarangByCode(data);
    displayProductCard(product);
  } catch (error) {
    console.error('Error processing QR code:', error);
    let errorMsg = error.message || 'Gagal memproses kode QR';
    
    if (errorMsg.includes('404') || errorMsg.includes('tidak ditemukan')) {
      errorMsg = `Barang dengan kode "${data}" tidak ditemukan di database.\n\nPastikan:\n• Kode QR sesuai dengan kode_barang di PocketBase\n• Tidak ada typo dalam QR code`;
    }
    
    showError(errorMsg);
  }
}

/**
 * Display product card with details
 */
function displayProductCard(product) {
  hideLoading();

  // Update product details
  document.getElementById('namaBarang').textContent = product.nama_barang || 'N/A';
  document.getElementById('kodeBarang').textContent = `Kode: ${product.kode_barang}`;
  document.getElementById('merk').textContent = product.merk || 'Tidak ada merk';
  document.getElementById('harga').textContent = product.harga ? formatCurrency(product.harga) : 'N/A';
  document.getElementById('kondisi').textContent = product.kondisi || '-';
  document.getElementById('lokasi').textContent = product.lokasi || '-';
  document.getElementById('sumber_dana').textContent = product.sumber_dana || '-';
  document.getElementById('tanggal_perolehan').textContent = product.tanggal_perolehan ? formatDate(product.tanggal_perolehan) : '-';
  document.getElementById('tahun_anggaran').textContent = product.tahun_anggaran ? formatDate(product.tahun_anggaran) : '-';

  // Show result section
  resultSection.classList.remove('hidden');
  errorSection.classList.add('hidden');
}

/**
 * Show error message
 */
function showError(message) {
  hideLoading();
  document.getElementById('errorMessage').textContent = message;
  errorSection.classList.remove('hidden');
  resultSection.classList.add('hidden');
}

/**
 * Close error section and restart scanning
 */
function closeError() {
  errorSection.classList.add('hidden');
  lastScannedCode = null;
  if (!isScanning) {
    startScanning();
  }
}

/**
 * Close result section and restart scanning
 */
function closeResult() {
  resultSection.classList.add('hidden');
  lastScannedCode = null;
  if (!isScanning) {
    startScanning();
  }
}

/**
 * Show loading spinner
 */
function showLoading() {
  loadingSection.classList.remove('hidden');
  resultSection.classList.add('hidden');
  errorSection.classList.add('hidden');
}

/**
 * Hide loading spinner
 */
function hideLoading() {
  loadingSection.classList.add('hidden');
}

/**
 * Initialize on page load
 */
document.addEventListener('DOMContentLoaded', () => {
  initEventListeners();
  console.log('QR Code Scanner initialized');
});
