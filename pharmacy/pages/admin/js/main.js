/* =============================================
   PHARMATRACK - Shared JavaScript Utilities
   ============================================= */

// ── NAVIGATION ──
function navigate(page) {
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const target = document.querySelector(`[data-page="${page}"]`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.page-section').forEach(el => {
    el.classList.add('hidden');
    if (el.id === page) el.classList.remove('hidden');
  });
}

// ── MODALS ──
function openModal(id) {
  document.getElementById(id).classList.add('active');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('active');
}

// Close modal on overlay click
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
  }
});

// ── TOAST NOTIFICATIONS ──
function showToast(message, type = 'success') {
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const colors = { success: '#e6fff3', error: '#fef2f2', warning: '#fffbeb', info: '#eff6ff' };

  const container = document.getElementById('toast-container') || (() => {
    const el = document.createElement('div');
    el.id = 'toast-container';
    el.className = 'toast-container';
    document.body.appendChild(el);
    return el;
  })();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.style.borderLeft = `4px solid ${type === 'success' ? '#00c46a' : type === 'error' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#3b82f6'}`;
  toast.style.background = colors[type] || '#fff';
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all .3s';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ── FORMAT HELPERS ──
const formatCurrency = n => '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2 });
const formatDate = d => new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
const formatDateShort = d => new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });

// ── SIDEBAR TOGGLE ──
function toggleSidebar() {
  document.querySelector('.sidebar').classList.toggle('open');
}

// ── RANDOM ID ──
function genId(prefix = 'ID') {
  return prefix + Math.random().toString(36).substring(2, 7).toUpperCase();
}

// ── SAMPLE DATA STORE (shared across pages) ──
const PharmacyDB = {
  medicines: [
    { id: 'MED001', name: 'Paracetamol 500mg', category: 'Analgesic', manufacturer: 'Cipla', batch: 'B2401', expiry: '2026-08-30', qty: 450, minQty: 50, mrp: 28.50, cp: 18.00, supplier: 'MedSupplies Co.' },
    { id: 'MED002', name: 'Amoxicillin 250mg', category: 'Antibiotic', manufacturer: 'Sun Pharma', batch: 'B2403', expiry: '2025-12-15', qty: 120, minQty: 30, mrp: 95.00, cp: 68.00, supplier: 'PharmaDist Ltd.' },
    { id: 'MED003', name: 'Metformin 500mg', category: 'Antidiabetic', manufacturer: 'Mankind', batch: 'B2405', expiry: '2027-03-20', qty: 280, minQty: 40, mrp: 42.00, cp: 28.00, supplier: 'HealthCare Dist.' },
    { id: 'MED004', name: 'Atorvastatin 10mg', category: 'Cardiac', manufacturer: 'Lupin', batch: 'B2402', expiry: '2026-06-10', qty: 18, minQty: 25, mrp: 156.00, cp: 110.00, supplier: 'MedSupplies Co.' },
    { id: 'MED005', name: 'Omeprazole 20mg', category: 'Antacid', manufacturer: 'Dr. Reddy\'s', batch: 'B2406', expiry: '2026-11-30', qty: 390, minQty: 50, mrp: 68.00, cp: 45.00, supplier: 'PharmaDist Ltd.' },
    { id: 'MED006', name: 'Azithromycin 500mg', category: 'Antibiotic', manufacturer: 'Alkem', batch: 'B2404', expiry: '2025-09-15', qty: 8, minQty: 20, mrp: 185.00, cp: 130.00, supplier: 'HealthCare Dist.' },
    { id: 'MED007', name: 'Vitamin D3 60000 IU', category: 'Supplement', manufacturer: 'Abbott', batch: 'B2407', expiry: '2027-06-30', qty: 600, minQty: 60, mrp: 35.00, cp: 22.00, supplier: 'MedSupplies Co.' },
    { id: 'MED008', name: 'Cetirizine 10mg', category: 'Antihistamine', manufacturer: 'Cipla', batch: 'B2408', expiry: '2026-04-15', qty: 340, minQty: 30, mrp: 22.00, cp: 14.00, supplier: 'PharmaDist Ltd.' },
  ],

  staff: [
    { id: 'STF001', name: 'Priya Sharma', role: 'Pharmacist', phone: '9876543210', email: 'priya@pharma.com', shift: 'Morning', salary: 32000, joined: '2022-03-15', status: 'Active' },
    { id: 'STF002', name: 'Rahul Gupta', role: 'Sales Staff', phone: '9765432109', email: 'rahul@pharma.com', shift: 'Evening', salary: 22000, joined: '2023-01-10', status: 'Active' },
    { id: 'STF003', name: 'Anita Verma', role: 'Manager', phone: '9654321098', email: 'anita@pharma.com', shift: 'Morning', salary: 45000, joined: '2021-08-20', status: 'Active' },
    { id: 'STF004', name: 'Sanjay Patel', role: 'Cashier', phone: '9543210987', email: 'sanjay@pharma.com', shift: 'Night', salary: 18000, joined: '2023-07-05', status: 'Leave' },
  ],

  suppliers: [
    { id: 'SUP001', name: 'MedSupplies Co.', contact: 'Vikram Mehta', phone: '9912345678', email: 'vikram@medsupplies.com', city: 'Mumbai', gst: '27AABCM1234F1Z5', balance: 45000, status: 'Active' },
    { id: 'SUP002', name: 'PharmaDist Ltd.', contact: 'Sunita Joshi', phone: '9923456789', email: 'sunita@pharmadist.com', city: 'Delhi', gst: '07AABCP5678G2Z3', balance: 28500, status: 'Active' },
    { id: 'SUP003', name: 'HealthCare Dist.', contact: 'Arun Kumar', phone: '9934567890', email: 'arun@healthcare.com', city: 'Chennai', gst: '33AABCH9012H3Z1', balance: 12000, status: 'Inactive' },
  ],

  bills: [
    { id: 'INV2401', customer: 'Ramesh Kumar', phone: '9876543211', date: '2025-01-15', items: 3, total: 456.50, status: 'Paid', mode: 'Cash' },
    { id: 'INV2402', customer: 'Meena Devi', phone: '9765432100', date: '2025-01-15', items: 2, total: 289.00, status: 'Paid', mode: 'UPI' },
    { id: 'INV2403', customer: 'Ajay Singh', phone: '9654321099', date: '2025-01-16', items: 5, total: 1240.00, status: 'Pending', mode: 'Credit' },
  ],

  orders: [
    { id: 'ORD2401', supplier: 'MedSupplies Co.', date: '2025-01-14', items: 6, amount: 45000, status: 'Delivered', expected: '2025-01-17' },
    { id: 'ORD2402', supplier: 'PharmaDist Ltd.', date: '2025-01-15', items: 4, amount: 28500, status: 'In Transit', expected: '2025-01-18' },
    { id: 'ORD2403', supplier: 'HealthCare Dist.', date: '2025-01-16', items: 3, amount: 12000, status: 'Processing', expected: '2025-01-20' },
  ]
};

// Make available globally
window.PharmacyDB = PharmacyDB;
window.showToast = showToast;
window.openModal = openModal;
window.closeModal = closeModal;
window.navigate = navigate;
window.formatCurrency = formatCurrency;
window.formatDate = formatDate;
window.genId = genId;
