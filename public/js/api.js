/**
 * API Helper Functions
 */

// Auto-detect API base URL based on current location
const API_BASE_URL = `${window.location.protocol}//${window.location.host}/api`;

console.log('API Base URL:', API_BASE_URL);
console.log('Using protocol:', window.location.protocol);

/**
 * Fetch product details by kode_barang
 * @param {string} kodeBarang - Product code
 * @returns {Promise<Object>} Product data
 */
async function fetchBarangByCode(kodeBarang) {
  try {
    console.log(`Fetching barang dengan kode: "${kodeBarang}"`);
    
    // Use query parameter for better handling of special characters
    const url = `${API_BASE_URL}/barang?kode=${encodeURIComponent(kodeBarang)}`;
    
    console.log(`API URL: ${url}`);

    const response = await fetch(url);
    
    if (!response.ok) {
      const errorData = await response.json();
      console.error(`API Error (${response.status}):`, errorData);
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log(`✓ Barang ditemukan:`, data.nama_barang);
    return data;
  } catch (error) {
    console.error('Error fetching barang:', error);
    throw error;
  }
}

/**
 * Format currency to IDR
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 */
function formatCurrency(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
}

/**
 * Format large numbers with separator
 * @param {number} num - Number to format
 * @returns {string} Formatted number
 */
function formatNumber(num) {
  return new Intl.NumberFormat('id-ID').format(num);
}

/**
 * Format date to Indonesian format
 * @param {string} dateStr - Date string (ISO format)
 * @returns {string} Formatted date
 */
function formatDate(dateStr) {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
}
