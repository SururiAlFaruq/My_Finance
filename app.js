const API_URL = 'https://script.google.com/macros/s/AKfycbybmLegzQHn0ohhoQ9eErq5-dm75fcEe00qrDlLG7_Nk2uyv7C0j609Eu0YoRuJZy_E/exec';
const FINGERPRINT_CRED_KEY = 'aurum_bio_fingerprint_id';
const FACEID_CRED_KEY = 'aurum_bio_faceid_id';
const LEGACY_BIO_CRED_KEY = 'aurum_bio_cred_id';
const THEME_KEY = 'aurum_theme';
const USER_DISPLAY_NAME = 'Sururi Al Faruq';

const KATEGORI_MAP = {
  pengeluaran: ['Makan & Minum', 'Transportasi', 'Tagihan & Utilitas', 'Belanja', 'Kebutuhan Kerja', 'Hiburan', 'Kesehatan', 'Lainnya'],
  pemasukan: ['Gaji / Honor', 'Hasil Usaha', 'Bonus / Komisi', 'Investasi', 'Lainnya']
};

let state = {
  transaksi: [],
  pengaturan: {
    PIN: '123456',
    Batas_Pengeluaran: '3000000',
    Target_Tabungan: '5000000'
  },
  isPrivacyHidden: false,
  selectedType: 'pengeluaran',
  enteredPin: '',
  isSyncing: false,
  pendingPinLockUntil: 0,
  theme: 'aurora'
};

let isReportStackExpanded = false;
let isHistoryStackExpanded = true;
let activeSwipedCard = null;
let lastAlertToastKey = '';

const formatRupiah = (angka) => {
  const num = Number(angka) || 0;
  const prefix = num < 0 ? '-Rp ' : 'Rp ';
  return prefix + Math.abs(num).toLocaleString('id-ID');
};

const parseRupiah = (str) => Number(String(str).replace(/\D/g, '')) || 0;

const normalizePin = (val) => String(val ?? '').replace(/\D/g, '').trim();

function getTimeGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour >= 4 && hour < 11) return 'Selamat pagi';
  if (hour >= 11 && hour < 15) return 'Selamat siang';
  if (hour >= 15 && hour < 18) return 'Selamat sore';
  return 'Selamat malam';
}

function updateCornerHeaderClock() {
  const now = new Date();
  const greetingEl = document.getElementById('corner-greeting');
  const dateEl = document.getElementById('corner-date');

  if (greetingEl) {
    greetingEl.textContent = `${getTimeGreeting(now)}, ${USER_DISPLAY_NAME}`;
  }
  if (dateEl) {
    dateEl.textContent = now.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateCornerHeaderClock();
  setInterval(updateCornerHeaderClock, 60000);
  initTheme();
  initMonthFilter();
  initPinKeypad();
  initBiometrics();
  initEventListeners();
  fetchData(true);
});

function applyTheme(themeName) {
  const valid = ['aurora', 'emerald', 'berry'];
  const chosen = valid.includes(themeName) ? themeName : 'aurora';
  state.theme = chosen;
  document.body.dataset.theme = chosen;
  localStorage.setItem(THEME_KEY, chosen);

  document.querySelectorAll('#theme-selector .theme-chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.theme === chosen);
  });
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || 'aurora';
  applyTheme(savedTheme);
}

function initMonthFilter() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  document.getElementById('filter-bulan').value = `${yyyy}-${mm}`;
  document.getElementById('trx-tanggal').value = `${yyyy}-${mm}-${String(now.getDate()).padStart(2, '0')}`;
}

function initPinKeypad() {
  const savedPin = normalizePin(localStorage.getItem('aurum_pin'));
  if (/^\d{6}$/.test(savedPin)) {
    state.pengaturan.PIN = savedPin;
  }

  document.querySelectorAll('.keypad button[data-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.enteredPin.length < 6) {
        state.enteredPin += btn.dataset.key;
        updatePinDots();
        if (state.enteredPin.length === 6) verifyPin();
      }
    });
  });

  document.getElementById('pin-clear').addEventListener('click', () => {
    state.enteredPin = '';
    updatePinDots();
  });

  document.getElementById('pin-del').addEventListener('click', () => {
    state.enteredPin = state.enteredPin.slice(0, -1);
    updatePinDots();
  });
}

function updatePinDots() {
  const dots = document.querySelectorAll('#pin-dots span');
  dots.forEach((dot, idx) => {
    dot.classList.toggle('filled', idx < state.enteredPin.length);
  });
}

function unlockApp() {
  updateCornerHeaderClock();
  document.getElementById('pin-screen').classList.add('hidden');
  document.getElementById('app-container').classList.remove('hidden');
  state.enteredPin = '';
  updatePinDots();
}

function getEffectivePin() {
  const sheetPin = normalizePin(state.pengaturan && state.pengaturan.PIN);
  const localPin = normalizePin(localStorage.getItem('aurum_pin'));
  if (Date.now() < state.pendingPinLockUntil && /^\d{6}$/.test(localPin)) {
    return localPin;
  }
  if (/^\d{6}$/.test(sheetPin)) {
    return sheetPin;
  }
  if (/^\d{6}$/.test(localPin)) {
    return localPin;
  }
  return '123456';
}

function verifyPin() {
  const activePin = getEffectivePin();
  const inputPin = normalizePin(state.enteredPin);

  if (inputPin === activePin) {
    localStorage.setItem('aurum_pin', activePin);
    state.pengaturan.PIN = activePin;
    unlockApp();
    return;
  }

  if (!state.isSyncing) {
    document.getElementById('pin-status').textContent = 'Memeriksa PIN ke server...';
    fetchViaJsonp('action=get')
      .then((json) => {
        if (json && json.status === 'success' && json.data) {
          applyFetchedPayload(json, true);
          const refreshedPin = getEffectivePin();
          if (inputPin === refreshedPin) {
            localStorage.setItem('aurum_pin', refreshedPin);
            unlockApp();
            return;
          }
        }
        rejectPinAttempt();
      })
      .catch(() => rejectPinAttempt());
  } else {
    rejectPinAttempt();
  }
}

function rejectPinAttempt() {
  const dotsBox = document.getElementById('pin-dots');
  dotsBox.classList.add('shake');
  document.getElementById('pin-status').textContent = 'PIN Salah, Coba Lagi';
  setTimeout(() => {
    dotsBox.classList.remove('shake');
    state.enteredPin = '';
    updatePinDots();
  }, 400);
}

function bufToB64(buffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)));
}

function b64ToBuf(b64) {
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

function getBiometricCredId(method) {
  if (method === 'fingerprint') {
    return localStorage.getItem(FINGERPRINT_CRED_KEY) || localStorage.getItem(LEGACY_BIO_CRED_KEY);
  }
  if (method === 'faceid') {
    return localStorage.getItem(FACEID_CRED_KEY);
  }
  return null;
}

function syncBiometricUI() {
  const fpCred = getBiometricCredId('fingerprint');
  const faceCred = getBiometricCredId('faceid');
  const supported = Boolean(window.PublicKeyCredential);

  const loginFpBtn = document.getElementById('btn-login-fingerprint');
  const loginFaceBtn = document.getElementById('btn-login-faceid');
  const enableFpBtn = document.getElementById('btn-enable-fingerprint');
  const enableFaceBtn = document.getElementById('btn-enable-faceid');

  if (loginFpBtn) {
    loginFpBtn.innerHTML = '<span>Buka dengan Sidik Jari</span>';
    loginFpBtn.classList.toggle('hidden', !(supported && fpCred));
  }
  if (loginFaceBtn) {
    loginFaceBtn.innerHTML = '<span>Buka dengan Face ID</span>';
    loginFaceBtn.classList.toggle('hidden', !(supported && faceCred));
  }
  if (enableFpBtn) {
    enableFpBtn.textContent = fpCred ? 'Sidik Jari Aktif (Perbarui)' : 'Aktifkan Sidik Jari';
    enableFpBtn.classList.toggle('is-active-method', Boolean(fpCred));
  }
  if (enableFaceBtn) {
    enableFaceBtn.textContent = faceCred ? 'Face ID Aktif (Perbarui)' : 'Aktifkan Face ID';
    enableFaceBtn.classList.toggle('is-active-method', Boolean(faceCred));
  }
}

async function enrollBiometric(method) {
  const isFace = method === 'faceid';
  const label = isFace ? 'Face ID' : 'Sidik Jari';
  const storageKey = isFace ? FACEID_CRED_KEY : FINGERPRINT_CRED_KEY;

  if (!window.PublicKeyCredential) {
    showToast(`Perangkat atau browser tidak mendukung ${label} web`);
    return;
  }

  try {
    const challenge = crypto.getRandomValues(new Uint8Array(32));
    const userId = crypto.getRandomValues(new Uint8Array(16));
    const credential = await navigator.credentials.create({
      publicKey: {
        challenge,
        rp: { name: 'Aurum Ledger' },
        user: {
          id: userId,
          name: `aurum-${method}@local`,
          displayName: `${USER_DISPLAY_NAME} (${label})`
        },
        pubKeyCredParams: [
          { alg: -7, type: 'public-key' },
          { alg: -257, type: 'public-key' }
        ],
        authenticatorSelection: {
          authenticatorAttachment: 'platform',
          userVerification: 'required'
        },
        timeout: 60000
      }
    });

    if (credential) {
      localStorage.setItem(storageKey, bufToB64(credential.rawId));
      syncBiometricUI();
      showToast(`${label} aktif untuk buka aplikasi`);
    }
  } catch (err) {
    showToast(`Aktivasi ${label} dibatalkan atau gagal`);
  }
}

async function loginWithBiometric(method) {
  const isFace = method === 'faceid';
  const label = isFace ? 'Face ID' : 'Sidik Jari';
  const credId = getBiometricCredId(method);

  if (!credId || !window.PublicKeyCredential) {
    showToast(`${label} belum diaktifkan di perangkat ini`);
    return;
  }

  try {
    const challenge = crypto.getRandomValues(new Uint8Array(32));
    const assertion = await navigator.credentials.get({
      publicKey: {
        challenge,
        allowCredentials: [{ id: b64ToBuf(credId), type: 'public-key' }],
        userVerification: 'required',
        timeout: 60000
      }
    });

    if (assertion) {
      unlockApp();
      showToast(`Terbuka dengan ${label}`);
    }
  } catch (err) {
    showToast(`Verifikasi ${label} gagal`);
  }
}

function initBiometrics() {
  const loginFpBtn = document.getElementById('btn-login-fingerprint');
  const loginFaceBtn = document.getElementById('btn-login-faceid');
  const enableFpBtn = document.getElementById('btn-enable-fingerprint');
  const enableFaceBtn = document.getElementById('btn-enable-faceid');
  const disableBtn = document.getElementById('btn-disable-biometric');

  if (loginFpBtn) loginFpBtn.addEventListener('click', () => loginWithBiometric('fingerprint'));
  if (loginFaceBtn) loginFaceBtn.addEventListener('click', () => loginWithBiometric('faceid'));
  if (enableFpBtn) enableFpBtn.addEventListener('click', () => enrollBiometric('fingerprint'));
  if (enableFaceBtn) enableFaceBtn.addEventListener('click', () => enrollBiometric('faceid'));

  if (disableBtn) {
    disableBtn.addEventListener('click', () => {
      localStorage.removeItem(FINGERPRINT_CRED_KEY);
      localStorage.removeItem(FACEID_CRED_KEY);
      localStorage.removeItem(LEGACY_BIO_CRED_KEY);
      syncBiometricUI();
      showToast('Semua metode biometrik dinonaktifkan');
    });
  }

  syncBiometricUI();
}

function applyFetchedPayload(json, silentToast = false) {
  if (json && json.status === 'success' && json.data) {
    state.transaksi = json.data.transaksi || [];
    if (json.data.pengaturan) {
      const merged = { ...state.pengaturan, ...json.data.pengaturan };
      const localPin = normalizePin(localStorage.getItem('aurum_pin'));
      const serverPin = normalizePin(json.data.pengaturan.PIN);

      if (Date.now() < state.pendingPinLockUntil && /^\d{6}$/.test(localPin)) {
        merged.PIN = localPin;
      } else if (/^\d{6}$/.test(serverPin)) {
        merged.PIN = serverPin;
        localStorage.setItem('aurum_pin', serverPin);
      } else if (/^\d{6}$/.test(localPin)) {
        merged.PIN = localPin;
      } else {
        merged.PIN = '123456';
      }
      state.pengaturan = merged;
    }
    renderAll();
    if (!silentToast) showToast('Data tersinkron');
  } else if (!silentToast) {
    showToast('Server error: ' + ((json && json.message) || 'Gagal memuat'));
  }
}

function fetchViaJsonp(queryParams = '') {
  return new Promise((resolve, reject) => {
    const cbName = 'aurumCb_' + Date.now() + '_' + Math.floor(Math.random() * 10000);
    const script = document.createElement('script');
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error('Timeout JSONP'));
    }, 15000);

    function cleanup() {
      clearTimeout(timer);
      delete window[cbName];
      if (script.parentNode) script.parentNode.removeChild(script);
    }

    window[cbName] = (data) => {
      cleanup();
      resolve(data);
    };

    script.onerror = () => {
      cleanup();
      reject(new Error('Script JSONP gagal dimuat'));
    };

    const sep = queryParams ? `&${queryParams}` : '';
    script.src = `${API_URL}?callback=${encodeURIComponent(cbName)}${sep}&t=${Date.now()}`;
    document.body.appendChild(script);
  });
}

async function fetchData(silentToast = false) {
  if (state.isSyncing) return;
  state.isSyncing = true;
  if (!silentToast) showToast('Menyinkronkan...');
  try {
    const jsonpData = await fetchViaJsonp('action=get');
    applyFetchedPayload(jsonpData, silentToast);
  } catch (err) {
    console.error('Fetch error:', err);
    if (!silentToast) showToast('Gagal sinkron: ' + err.message);
  } finally {
    state.isSyncing = false;
  }
}

function buildPayloadQuery(payload) {
  const parts = [`action=${encodeURIComponent(payload.action)}`];
  if (payload.id) parts.push(`id=${encodeURIComponent(payload.id)}`);
  if (payload.tipe) parts.push(`tipe=${encodeURIComponent(payload.tipe)}`);
  if (payload.tanggal) parts.push(`tanggal=${encodeURIComponent(payload.tanggal)}`);
  if (payload.dompet) parts.push(`dompet=${encodeURIComponent(payload.dompet)}`);
  if (payload.kategori) parts.push(`kategori=${encodeURIComponent(payload.kategori)}`);
  if (payload.nominal !== undefined) parts.push(`nominal=${encodeURIComponent(payload.nominal)}`);
  if (payload.catatan !== undefined) parts.push(`catatan=${encodeURIComponent(payload.catatan)}`);
  parts.push(`payload=${encodeURIComponent(JSON.stringify(payload))}`);
  return parts.join('&');
}

function syncMutationBackground(payload, onErrorRollback = null, resyncDelay = 500) {
  const query = buildPayloadQuery(payload);
  fetchViaJsonp(query)
    .then((resJson) => {
      if (resJson && resJson.status === 'error') {
        if (onErrorRollback) onErrorRollback();
        showToast('Gagal simpan ke Sheet: ' + (resJson.message || 'Error'));
        return;
      }
      setTimeout(() => fetchData(true), resyncDelay);
    })
    .catch((err) => {
      console.error('Background sync error:', err);
      if (onErrorRollback) onErrorRollback();
      showToast('Sinkron Sheet tertunda: ' + err.message);
    });
}

function renderAll() {
  updateCornerHeaderClock();
  renderBalances();
  renderCategoryFilterOptions();
  renderTransactions();
  renderReport();
  renderSettings();
}

function renderBudgetAlertAndPace(selectedMonth, bulanKeluar, batas) {
  const alertEl = document.getElementById('budget-alert-banner');
  const paceEl = document.getElementById('daily-safe-pace');
  const rawPct = batas > 0 ? Math.round((bulanKeluar / batas) * 100) : 0;

  const [y, m] = selectedMonth.split('-').map(Number);
  const daysInMonth = new Date(y, m, 0).getDate();
  const now = new Date();
  const curYM = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

  let remainingDays = daysInMonth;
  if (selectedMonth === curYM) {
    remainingDays = Math.max(1, daysInMonth - now.getDate() + 1);
  } else if (selectedMonth < curYM) {
    remainingDays = 1;
  }

  const sisaAnggaran = batas - bulanKeluar;
  if (paceEl) {
    if (sisaAnggaran > 0) {
      const amanPerHari = Math.floor(sisaAnggaran / remainingDays);
      paceEl.textContent = `Sisa ${formatRupiah(sisaAnggaran)} (${remainingDays} hari tersisa) • Aman ${formatRupiah(amanPerHari)}/hari`;
    } else {
      paceEl.textContent = `Anggaran bulan ini sudah terlampaui ${formatRupiah(Math.abs(sisaAnggaran))}`;
    }
  }

  if (!alertEl) return;

  if (rawPct >= 100) {
    alertEl.className = 'budget-alert-banner danger';
    alertEl.textContent = `Peringatan: Pengeluaran bulan ini sudah mencapai ${rawPct}% dari batas bulanan!`;
    const toastKey = `100-${selectedMonth}-${bulanKeluar}`;
    if (lastAlertToastKey !== toastKey) {
      lastAlertToastKey = toastKey;
      showToast('Batas pengeluaran bulanan terlampaui!');
    }
  } else if (rawPct >= 80) {
    alertEl.className = 'budget-alert-banner warn';
    alertEl.textContent = `Perhatian: Pengeluaran sudah terpakai ${rawPct}% dari batas bulanan.`;
    const toastKey = `80-${selectedMonth}-${bulanKeluar}`;
    if (lastAlertToastKey !== toastKey) {
      lastAlertToastKey = toastKey;
      showToast(`Pengeluaran sudah ${rawPct}% dari batas`);
    }
  } else {
    alertEl.className = 'budget-alert-banner hidden';
    alertEl.textContent = '';
  }
}

function renderBalances() {
  const selectedMonth = document.getElementById('filter-bulan').value;
  let totalMasuk = 0;
  let totalKeluar = 0;
  let bulanMasuk = 0;
  let bulanKeluar = 0;
  const dompetSaldo = { Tunai: 0, Bank: 0, 'E-Wallet': 0 };

  state.transaksi.forEach((t) => {
    const nom = Number(t.nominal) || 0;
    if (t.tipe === 'pemasukan') {
      totalMasuk += nom;
      if (dompetSaldo[t.dompet] !== undefined) dompetSaldo[t.dompet] += nom;
      if (t.tanggal.startsWith(selectedMonth)) bulanMasuk += nom;
    } else {
      totalKeluar += nom;
      if (dompetSaldo[t.dompet] !== undefined) dompetSaldo[t.dompet] -= nom;
      if (t.tanggal.startsWith(selectedMonth)) bulanKeluar += nom;
    }
  });

  const saldoBersih = totalMasuk - totalKeluar;
  setMoneyText('total-saldo', saldoBersih);
  setMoneyText('saldo-tunai', dompetSaldo.Tunai);
  setMoneyText('saldo-bank', dompetSaldo.Bank);
  setMoneyText('saldo-ewallet', dompetSaldo['E-Wallet']);
  setMoneyText('month-income', bulanMasuk);
  setMoneyText('month-expense', bulanKeluar);

  const batas = Number(state.pengaturan.Batas_Pengeluaran) || 3000000;
  const pctBudget = Math.min(Math.round((bulanKeluar / batas) * 100), 100);
  const barEl = document.getElementById('budget-bar');
  barEl.style.width = pctBudget + '%';
  barEl.className = 'progress-fill' + (pctBudget >= 90 ? ' danger' : pctBudget >= 70 ? ' warning' : '');
  document.getElementById('budget-percent').textContent = Math.round((bulanKeluar / batas) * 100) + '%';
  document.getElementById('budget-used').textContent = 'Terpakai: ' + formatRupiah(bulanKeluar);
  document.getElementById('budget-limit').textContent = 'Batas: ' + formatRupiah(batas);

  renderBudgetAlertAndPace(selectedMonth, bulanKeluar, batas);

  const target = Number(state.pengaturan.Target_Tabungan) || 5000000;
  const pctSaving = Math.max(0, Math.min(Math.round((saldoBersih / target) * 100), 100));
  document.getElementById('saving-bar').style.width = pctSaving + '%';
  document.getElementById('saving-percent').textContent = pctSaving + '%';
  document.getElementById('saving-current').textContent = 'Saldo: ' + formatRupiah(saldoBersih);
  document.getElementById('saving-goal').textContent = 'Target: ' + formatRupiah(target);
}

function renderCategoryFilterOptions() {
  const selectKat = document.getElementById('filter-kategori');
  if (!selectKat) return;
  const prevVal = selectKat.value || 'semua';
  const allCats = Array.from(new Set([
    ...KATEGORI_MAP.pengeluaran,
    ...KATEGORI_MAP.pemasukan,
    ...state.transaksi.map((t) => t.kategori).filter(Boolean)
  ]));
  selectKat.innerHTML = `<option value="semua">Semua Kategori</option>` +
    allCats.map((k) => `<option value="${k}">${k}</option>`).join('');
  selectKat.value = allCats.includes(prevVal) ? prevVal : 'semua';
}

function setMoneyText(id, amount) {
  const el = document.getElementById(id);
  const formatted = formatRupiah(amount);
  el.dataset.raw = formatted;
  el.textContent = state.isPrivacyHidden ? 'Rp ••••••' : formatted;
}

function closeActiveSwipe(exceptCard = null) {
  if (activeSwipedCard && activeSwipedCard !== exceptCard) {
    activeSwipedCard.style.transform = 'translateX(0px)';
    activeSwipedCard.dataset.offset = '0';
    activeSwipedCard = null;
  }
}

function attachSmoothSwipe(cardEl, revealWidth = 128) {
  let startX = 0;
  let startY = 0;
  let baseOffset = 0;
  let currentOffset = 0;
  let isDragging = false;
  let directionLocked = null;

  const setPos = (val) => {
    currentOffset = val;
    cardEl.style.transform = `translateX(${val}px)`;
    cardEl.dataset.offset = String(val);
  };

  cardEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    closeActiveSwipe(cardEl);
    startX = e.clientX;
    startY = e.clientY;
    baseOffset = Number(cardEl.dataset.offset) || 0;
    currentOffset = baseOffset;
    isDragging = true;
    directionLocked = null;
    cardEl.classList.add('dragging');
    cardEl.setPointerCapture(e.pointerId);
  });

  cardEl.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!directionLocked) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      directionLocked = Math.abs(dx) > Math.abs(dy) ? 'horizontal' : 'vertical';
    }

    if (directionLocked === 'vertical') return;

    const rawNext = baseOffset + dx;
    let clamped = Math.min(0, Math.max(-revealWidth - 28, rawNext));
    if (clamped < -revealWidth) {
      const extra = -revealWidth - clamped;
      clamped = -revealWidth - extra * 0.35;
    }
    setPos(clamped);
  });

  const finishSwipe = (e) => {
    if (!isDragging) return;
    isDragging = false;
    cardEl.classList.remove('dragging');
    if (cardEl.hasPointerCapture && cardEl.hasPointerCapture(e.pointerId)) {
      cardEl.releasePointerCapture(e.pointerId);
    }

    if (directionLocked !== 'horizontal') {
      setPos(baseOffset);
      return;
    }

    if (currentOffset <= -revealWidth * 0.38) {
      setPos(-revealWidth);
      activeSwipedCard = cardEl;
    } else {
      setPos(0);
      if (activeSwipedCard === cardEl) activeSwipedCard = null;
    }
  };

  cardEl.addEventListener('pointerup', finishSwipe);
  cardEl.addEventListener('pointercancel', finishSwipe);
}

window.toggleHistoryStack = () => {
  isHistoryStackExpanded = !isHistoryStackExpanded;
  closeActiveSwipe();
  renderTransactions();
};

function renderTransactions() {
  const container = document.getElementById('transaction-list');
  const filterBulan = document.getElementById('filter-bulan').value;
  const filterTipe = document.getElementById('filter-tipe').value;
  const filterDompet = (document.getElementById('filter-dompet') && document.getElementById('filter-dompet').value) || 'semua';
  const filterKategori = (document.getElementById('filter-kategori') && document.getElementById('filter-kategori').value) || 'semua';
  const searchQuery = ((document.getElementById('search-transaksi') && document.getElementById('search-transaksi').value) || '').trim().toLowerCase();
  activeSwipedCard = null;

  const filtered = state.transaksi
    .filter((t) => t.tanggal.startsWith(filterBulan))
    .filter((t) => filterTipe === 'semua' || t.tipe === filterTipe)
    .filter((t) => filterDompet === 'semua' || t.dompet === filterDompet)
    .filter((t) => filterKategori === 'semua' || t.kategori === filterKategori)
    .filter((t) => {
      if (!searchQuery) return true;
      const hay = `${t.kategori || ''} ${t.catatan || ''} ${t.dompet || ''} ${t.nominal || ''}`.toLowerCase();
      return hay.includes(searchQuery);
    })
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal));

  let toolbar = document.getElementById('trx-toolbar');
  if (!toolbar) {
    toolbar = document.createElement('div');
    toolbar.id = 'trx-toolbar';
    toolbar.className = 'trx-toolbar';
    toolbar.innerHTML = `
      <span class="trx-hint-text">Geser kiri pada item untuk Edit / Hapus</span>
      <button type="button" id="btn-toggle-history-stack" class="stack-toggle-btn" onclick="window.toggleHistoryStack()">Tumpuk</button>
    `;
    container.parentNode.insertBefore(toolbar, container);
  }

  const toggleBtn = document.getElementById('btn-toggle-history-stack');
  if (toggleBtn) {
    toggleBtn.textContent = isHistoryStackExpanded ? 'Tumpuk' : 'Mekarkan';
    toggleBtn.classList.toggle('hidden', filtered.length <= 1);
  }

  if (filtered.length === 0) {
    container.className = 'transaction-list';
    container.innerHTML = `<div class="empty-state">Tidak ada catatan transaksi yang cocok.</div>`;
    return;
  }

  container.className = `transaction-list ios-notif-stack ${isHistoryStackExpanded ? 'expanded' : 'collapsed'}`;

  container.innerHTML = filtered.map((t) => {
    const isInc = t.tipe === 'pemasukan';
    return `
      <div class="swipe-item" data-id="${t.id}">
        <div class="swipe-actions-tray">
          <button type="button" class="swipe-action-btn edit" onclick="openEditModal('${t.id}')">Edit</button>
          <button type="button" class="swipe-action-btn delete" onclick="deleteTransaksi('${t.id}', '${t.tipe}')">Hapus</button>
        </div>
        <div class="trx-card ${isInc ? 'income-card' : 'expense-card'}">
          <div class="trx-left">
            <div class="trx-badge">${isInc ? '↗' : '↙'}</div>
            <div class="trx-info">
              <h4>${t.kategori}</h4>
              <div class="trx-meta">${t.tanggal} • ${t.dompet}${t.catatan ? ' • ' + t.catatan : ''}</div>
            </div>
          </div>
          <div class="trx-right">
            <div class="trx-amount ${isInc ? 'text-emerald' : 'text-danger'}">
              ${isInc ? '+' : '-'}${formatRupiah(t.nominal)}
            </div>
            <span class="trx-swipe-cue">← geser</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.trx-card').forEach((card) => {
    attachSmoothSwipe(card, 126);
    card.addEventListener('click', () => {
      if (!isHistoryStackExpanded && filtered.length > 1 && (Number(card.dataset.offset) || 0) === 0) {
        window.toggleHistoryStack();
      }
    });
  });

  if (!isHistoryStackExpanded && filtered.length > 1) {
    const cap = document.createElement('div');
    cap.className = 'ios-stack-caption';
    cap.textContent = `${filtered.length - 1} riwayat lainnya menumpuk • ketuk untuk mekar`;
    cap.onclick = window.toggleHistoryStack;
    container.appendChild(cap);
  }
}

window.toggleExpenseStack = () => {
  isReportStackExpanded = !isReportStackExpanded;
  renderReport();
};

function renderReport() {
  const selectedMonth = document.getElementById('filter-bulan').value;
  document.getElementById('report-month-label').textContent = selectedMonth;

  const [y, m] = selectedMonth.split('-').map(Number);
  const prevDate = new Date(y, m - 2, 1);
  const prevMonth = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`;

  let masuk = 0;
  let keluar = 0;
  let keluarLalu = 0;
  const perKategori = {};
  const countKategori = {};

  state.transaksi.forEach((t) => {
    const nom = Number(t.nominal) || 0;
    if (t.tanggal.startsWith(selectedMonth)) {
      if (t.tipe === 'pemasukan') masuk += nom;
      else {
        keluar += nom;
        perKategori[t.kategori] = (perKategori[t.kategori] || 0) + nom;
        countKategori[t.kategori] = (countKategori[t.kategori] || 0) + 1;
      }
    } else if (t.tanggal.startsWith(prevMonth) && t.tipe === 'pengeluaran') {
      keluarLalu += nom;
    }
  });

  document.getElementById('rep-in').textContent = formatRupiah(masuk);
  document.getElementById('rep-out').textContent = formatRupiah(keluar);
  document.getElementById('rep-net').textContent = formatRupiah(masuk - keluar);

  const compEl = document.getElementById('rep-compare');
  if (keluarLalu === 0) {
    compEl.textContent = 'Data baru';
  } else {
    const diffPct = Math.round(((keluar - keluarLalu) / keluarLalu) * 100);
    compEl.textContent = diffPct <= 0 ? `${Math.abs(diffPct)}% lebih hemat` : `+${diffPct}% lebih boros`;
    compEl.className = diffPct <= 0 ? 'text-emerald' : 'text-danger';
  }

  const breakdownEl = document.getElementById('category-breakdown');
  const sortedCat = Object.entries(perKategori).sort((a, b) => b[1] - a[1]);
  const panel = breakdownEl.closest('.glass-panel');
  const titleEl = panel ? panel.querySelector('.section-subtitle') : null;

  if (panel && titleEl && !panel.querySelector('.breakdown-header-row')) {
    const headerRow = document.createElement('div');
    headerRow.className = 'breakdown-header-row';
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.id = 'btn-toggle-stack';
    toggleBtn.className = 'stack-toggle-btn';
    toggleBtn.textContent = 'Mekarkan';
    toggleBtn.addEventListener('click', window.toggleExpenseStack);
    headerRow.appendChild(titleEl);
    headerRow.appendChild(toggleBtn);
    panel.insertBefore(headerRow, breakdownEl);
  }

  const toggleBtn = document.getElementById('btn-toggle-stack');
  if (toggleBtn) {
    toggleBtn.textContent = isReportStackExpanded ? 'Tumpuk' : 'Mekarkan';
    toggleBtn.classList.toggle('hidden', sortedCat.length <= 1);
  }

  if (sortedCat.length === 0) {
    breakdownEl.className = 'breakdown-list';
    breakdownEl.innerHTML = `<div class="empty-state">Tidak ada pengeluaran bulan ini.</div>`;
    return;
  }

  const notifThemes = [
    { color: '#C2593F', icon: '🍽' },
    { color: '#C48B28', icon: '⚡' },
    { color: '#1D7A6E', icon: '🛍' },
    { color: '#3B648C', icon: '🚗' },
    { color: '#7A4E7D', icon: '✦' },
    { color: '#D4882A', icon: '💊' }
  ];

  breakdownEl.className = `breakdown-list ios-notif-stack ${isReportStackExpanded ? 'expanded' : 'collapsed'}`;

  const cardsHtml = sortedCat.map(([kat, val], idx) => {
    const pct = Math.round((val / keluar) * 100);
    const jmlTrx = countKategori[kat] || 1;
    const theme = notifThemes[idx % notifThemes.length];
    return `
      <div class="ios-notif-card" style="--notif-color: ${theme.color}" onclick="window.toggleExpenseStack()">
        <div class="ios-notif-row">
          <div class="ios-app-badge">
            ${theme.icon}
            <span class="ios-sub-pill">${jmlTrx}</span>
          </div>
          <div class="ios-notif-body">
            <div class="ios-notif-head">
              <div class="ios-notif-title">${kat}</div>
              <div class="ios-notif-time">${pct}%</div>
            </div>
            <div class="ios-notif-desc">
              <span>${jmlTrx} transaksi tercatat</span>
              <span class="ios-notif-nominal">${formatRupiah(val)}</span>
            </div>
            <div class="ios-notif-progress">
              <span style="width: ${pct}%"></span>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const remaining = Math.max(0, sortedCat.length - 1);
  const captionHtml = !isReportStackExpanded && remaining > 0
    ? `<div class="ios-stack-caption">${remaining} notifikasi kategori lainnya • ketuk atau geser untuk mekar</div>`
    : '';

  breakdownEl.innerHTML = cardsHtml + captionHtml;

  breakdownEl.querySelectorAll('.ios-notif-card').forEach((card) => {
    let sx = 0;
    let sy = 0;
    card.addEventListener('pointerdown', (e) => {
      sx = e.clientX;
      sy = e.clientY;
    }, { passive: true });
    card.addEventListener('pointerup', (e) => {
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) {
        window.toggleExpenseStack();
      }
    }, { passive: true });
  });
}

function renderSettings() {
  document.getElementById('set-batas').value = Number(state.pengaturan.Batas_Pengeluaran).toLocaleString('id-ID');
  document.getElementById('set-target').value = Number(state.pengaturan.Target_Tabungan).toLocaleString('id-ID');
  document.getElementById('set-pin').value = getEffectivePin();
}

function initEventListeners() {
  document.addEventListener('pointerdown', (e) => {
    if (activeSwipedCard && !e.target.closest('.swipe-item')) {
      closeActiveSwipe();
    }
  });

  document.querySelectorAll('#theme-selector .theme-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.theme);
      showToast(`Tema ${btn.textContent.trim()} aktif`);
    });
  });

  document.querySelectorAll('.money-input').forEach((input) => {
    input.addEventListener('input', (e) => {
      const raw = parseRupiah(e.target.value);
      e.target.value = raw ? raw.toLocaleString('id-ID') : '';
    });
  });

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeActiveSwipe();
      document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  document.getElementById('filter-bulan').addEventListener('change', renderAll);
  document.getElementById('filter-tipe').addEventListener('change', renderTransactions);
  const dompetFilterEl = document.getElementById('filter-dompet');
  const kategoriFilterEl = document.getElementById('filter-kategori');
  const searchInputEl = document.getElementById('search-transaksi');
  if (dompetFilterEl) dompetFilterEl.addEventListener('change', renderTransactions);
  if (kategoriFilterEl) kategoriFilterEl.addEventListener('change', renderTransactions);
  if (searchInputEl) searchInputEl.addEventListener('input', renderTransactions);

  document.getElementById('btn-toggle-privacy').addEventListener('click', () => {
    state.isPrivacyHidden = !state.isPrivacyHidden;
    renderBalances();
  });

  document.getElementById('btn-sync').addEventListener('click', () => fetchData(false));
  document.getElementById('btn-lock').addEventListener('click', () => {
    closeActiveSwipe();
    syncBiometricUI();
    document.getElementById('app-container').classList.add('hidden');
    document.getElementById('pin-screen').classList.remove('hidden');
    document.getElementById('pin-status').textContent = 'Masukkan 6 Digit PIN atau pilih metode biometrik';
  });

  document.getElementById('fab-add').addEventListener('click', () => {
    closeActiveSwipe();
    document.getElementById('trx-id').value = '';
    document.getElementById('modal-title').textContent = 'Catat Transaksi Baru';
    document.getElementById('trx-nominal').value = '';
    document.getElementById('trx-catatan').value = '';
    setTransactionType('pengeluaran');
    document.getElementById('modal-transaksi').classList.remove('hidden');
    setTimeout(() => document.getElementById('trx-nominal').focus(), 50);
  });

  document.getElementById('btn-close-modal').addEventListener('click', () => {
    document.getElementById('modal-transaksi').classList.add('hidden');
  });

  document.querySelectorAll('.type-btn').forEach((btn) => {
    btn.addEventListener('click', () => setTransactionType(btn.dataset.type));
  });

  document.getElementById('transaksi-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nominal = parseRupiah(document.getElementById('trx-nominal').value);
    if (!nominal) {
      showToast('Masukkan nominal terlebih dahulu');
      return;
    }

    const existingId = document.getElementById('trx-id').value;
    const isEdit = Boolean(existingId);
    const tempId = existingId || ('TRX-' + Date.now());
    const newItem = {
      id: tempId,
      tipe: state.selectedType,
      nominal,
      tanggal: document.getElementById('trx-tanggal').value,
      dompet: document.getElementById('trx-dompet').value,
      kategori: document.getElementById('trx-kategori').value,
      catatan: document.getElementById('trx-catatan').value.trim()
    };

    const prevTransaksi = [...state.transaksi];

    if (isEdit) {
      state.transaksi = state.transaksi.map((t) => (t.id === existingId ? newItem : t));
    } else {
      state.transaksi.unshift(newItem);
    }

    document.getElementById('modal-transaksi').classList.add('hidden');
    renderAll();
    showToast(isEdit ? 'Transaksi diperbarui' : 'Transaksi tersimpan');

    syncMutationBackground(
      {
        action: isEdit ? 'edit' : 'add',
        id: existingId,
        tipe: newItem.tipe,
        nominal: newItem.nominal,
        tanggal: newItem.tanggal,
        dompet: newItem.dompet,
        kategori: newItem.kategori,
        catatan: newItem.catatan
      },
      () => {
        state.transaksi = prevTransaksi;
        renderAll();
      }
    );
  });

  document.getElementById('settings-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const newPin = normalizePin(document.getElementById('set-pin').value);
    if (!/^\d{6}$/.test(newPin)) {
      showToast('PIN harus 6 digit angka');
      return;
    }

    const prevSettings = { ...state.pengaturan };
    const prevLocalPin = localStorage.getItem('aurum_pin');
    const updated = {
      Batas_Pengeluaran: String(parseRupiah(document.getElementById('set-batas').value)),
      Target_Tabungan: String(parseRupiah(document.getElementById('set-target').value)),
      PIN: newPin
    };

    state.pengaturan = updated;
    state.pendingPinLockUntil = Date.now() + 8000;
    localStorage.setItem('aurum_pin', newPin);
    renderAll();
    showToast('PIN & pengaturan disimpan');

    syncMutationBackground(
      { action: 'update_settings', pengaturan: updated },
      () => {
        state.pengaturan = prevSettings;
        state.pendingPinLockUntil = 0;
        if (prevLocalPin) localStorage.setItem('aurum_pin', prevLocalPin);
        renderAll();
      },
      1200
    );
  });
}

function setTransactionType(type) {
  state.selectedType = type;
  document.querySelectorAll('.type-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.type === type);
  });
  const selectKat = document.getElementById('trx-kategori');
  selectKat.innerHTML = KATEGORI_MAP[type].map((k) => `<option value="${k}">${k}</option>`).join('');
}

window.openEditModal = (id) => {
  closeActiveSwipe();
  const trx = state.transaksi.find((t) => t.id === id);
  if (!trx) return;
  document.getElementById('trx-id').value = trx.id;
  document.getElementById('modal-title').textContent = 'Edit Transaksi';
  setTransactionType(trx.tipe);
  document.getElementById('trx-nominal').value = Number(trx.nominal).toLocaleString('id-ID');
  document.getElementById('trx-tanggal').value = trx.tanggal;
  document.getElementById('trx-dompet').value = trx.dompet;
  document.getElementById('trx-kategori').value = trx.kategori;
  document.getElementById('trx-catatan').value = trx.catatan;
  document.getElementById('modal-transaksi').classList.remove('hidden');
};

window.deleteTransaksi = (id, tipe) => {
  closeActiveSwipe();
  const prevTransaksi = [...state.transaksi];
  state.transaksi = state.transaksi.filter((t) => t.id !== id);
  renderAll();
  showToast('Transaksi dihapus');

  syncMutationBackground(
    { action: 'delete', id, tipe },
    () => {
      state.transaksi = prevTransaksi;
      renderAll();
    }
  );
};

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.add('hidden'), 1800);
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
