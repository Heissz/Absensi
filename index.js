// Konfigurasi Endpoint Backend Google Apps Script
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyjKKp4maxqy3T4unEJ7plI4vvW09h_z0sqRSy6iIbCbVTJgDZkiX8Zy42Ry1M7g3-L/exec";

// Konstanta Sesi & Keamanan Pengurus
const AUTH_STORAGE_KEY = "futsal_pengurus_session";
const IDLE_TIMEOUT_MS = 30 * 60 * 1000; // Auto-logout jika tidak aktif 30 menit
const OFFLINE_QUEUE_KEY = "futsal_offline_attendance_queue";
const QUICK_BOUNCE_MS = 3000;

// Elemen Gerbang Login & Profil Pengurus
const loginGate = document.getElementById("loginGate");
const appShell = document.getElementById("appShell");
const loginForm = document.getElementById("loginForm");
const loginUsername = document.getElementById("loginUsername");
const loginPassword = document.getElementById("loginPassword");
const loginFeedback = document.getElementById("loginFeedback");
const btnLoginSubmit = document.getElementById("btnLoginSubmit");
const btnLogout = document.getElementById("btnLogout");
const activePengurusName = document.getElementById("activePengurusName");
const activePengurusRole = document.getElementById("activePengurusRole");
const testerModeBanner = document.getElementById("testerModeBanner");

// Elemen DOM Utama
const html5QrCode = new Html5Qrcode("reader");
const sessionInput = document.getElementById("sessionInput");
const toggleIncludeCoaches = document.getElementById("toggleIncludeCoaches");
const coachToggleDesc = document.getElementById("coachToggleDesc");
const cameraSelect = document.getElementById("cameraSelect");
const btnStart = document.getElementById("btnStart");
const btnStop = document.getElementById("btnStop");
const statusBox = document.getElementById("statusBox");
const scanHistory = document.getElementById("scanHistory");
const sessionScanCount = document.getElementById("sessionScanCount");
const cameraBadge = document.getElementById("cameraBadge");
const cameraBadgeText = document.getElementById("cameraBadgeText");
const btnToggleSound = document.getElementById("btnToggleSound");
const soundBadgeText = document.getElementById("soundBadgeText");
const btnSyncOffline = document.getElementById("btnSyncOffline");
const offlineBadgeText = document.getElementById("offlineBadgeText");
const btnUndoLast = document.getElementById("btnUndoLast");
const btnFinalizeAlfa = document.getElementById("btnFinalizeAlfa");

// Elemen Overlay Kartu Konfirmasi Besar
const scanResultOverlay = document.getElementById("scanResultOverlay");
const scanResultCard = document.getElementById("scanResultCard");
const scanResultIcon = document.getElementById("scanResultIcon");
const scanResultTitle = document.getElementById("scanResultTitle");
const scanResultName = document.getElementById("scanResultName");
const scanResultMeta = document.getElementById("scanResultMeta");
const scanResultSub = document.getElementById("scanResultSub");

// Elemen DOM Absensi Manual
const manualPlayerSearch = document.getElementById("manualPlayerSearch");
const manualSelectedToken = document.getElementById("manualSelectedToken");
const manualSuggestionList = document.getElementById("manualSuggestionList");
const manualStatusSelect = document.getElementById("manualStatusSelect");
const manualNoteInput = document.getElementById("manualNoteInput");
const btnManualSubmit = document.getElementById("btnManualSubmit");
const btnRefreshPlayers = document.getElementById("btnRefreshPlayers");

// Elemen DOM Kelola Skuad & Modal Edit Pemain
const newPlayerToken = document.getElementById("newPlayerToken");
const newPlayerName = document.getElementById("newPlayerName");
const newPlayerEmail = document.getElementById("newPlayerEmail");
const newPlayerPos = document.getElementById("newPlayerPos");
const newPlayerStatus = document.getElementById("newPlayerStatus");
const btnAutoToken = document.getElementById("btnAutoToken");
const btnAddPlayer = document.getElementById("btnAddPlayer");
const addPlayerFeedback = document.getElementById("addPlayerFeedback");
const searchSkuadInput = document.getElementById("searchSkuadInput");
const filterSkuadEmail = document.getElementById("filterSkuadEmail");
const btnReloadSkuadTable = document.getElementById("btnReloadSkuadTable");
const skuadTableBody = document.getElementById("skuadTableBody");
const skuadCountBadge = document.getElementById("skuadCountBadge");
const btnBroadcastQrEmail = document.getElementById("btnBroadcastQrEmail");

const editPlayerModal = document.getElementById("editPlayerModal");
const editPlayerForm = document.getElementById("editPlayerForm");
const editOriginalToken = document.getElementById("editOriginalToken");
const editPlayerToken = document.getElementById("editPlayerToken");
const editPlayerName = document.getElementById("editPlayerName");
const editPlayerEmail = document.getElementById("editPlayerEmail");
const editPlayerPos = document.getElementById("editPlayerPos");
const editPlayerStatus = document.getElementById("editPlayerStatus");
const editPlayerFeedback = document.getElementById("editPlayerFeedback");
const btnCloseEditModal = document.getElementById("btnCloseEditModal");
const btnCancelEditModal = document.getElementById("btnCancelEditModal");
const btnSaveEditPlayer = document.getElementById("btnSaveEditPlayer");

// Elemen DOM Akun Pengurus
const pengurusRoleBadge = document.getElementById("pengurusRoleBadge");
const oldOwnPassInput = document.getElementById("oldOwnPassInput");
const newOwnPassInput = document.getElementById("newOwnPassInput");
const btnChangeOwnPass = document.getElementById("btnChangeOwnPass");
const ownPassFeedback = document.getElementById("ownPassFeedback");
const adminPengurusSection = document.getElementById("adminPengurusSection");
const newPengurusUser = document.getElementById("newPengurusUser");
const newPengurusNama = document.getElementById("newPengurusNama");
const newPengurusPass = document.getElementById("newPengurusPass");
const newPengurusRole = document.getElementById("newPengurusRole");
const btnAddPengurus = document.getElementById("btnAddPengurus");
const addPengurusFeedback = document.getElementById("addPengurusFeedback");
const btnReloadPengurus = document.getElementById("btnReloadPengurus");
const pengurusTableBody = document.getElementById("pengurusTableBody");

// Elemen DOM Modal Edit Pengurus
const editPengurusModal = document.getElementById("editPengurusModal");
const editPengurusForm = document.getElementById("editPengurusForm");
const editOrigPengurusUser = document.getElementById("editOrigPengurusUser");
const editPengurusUser = document.getElementById("editPengurusUser");
const editPengurusNama = document.getElementById("editPengurusNama");
const editPengurusRole = document.getElementById("editPengurusRole");
const editPengurusStatus = document.getElementById("editPengurusStatus");
const editPengurusNewPass = document.getElementById("editPengurusNewPass");
const editPengurusFeedback = document.getElementById("editPengurusFeedback");
const btnCloseEditPengurusModal = document.getElementById("btnCloseEditPengurusModal");
const btnCancelEditPengurusModal = document.getElementById("btnCancelEditPengurusModal");
const btnSaveEditPengurus = document.getElementById("btnSaveEditPengurus");

let currentAuthSession = null;
let includeCoachesInAttendance = false;
let idleTimerId = null;
let isScanning = false;
let isSending = false;
let soundEnabled = true;
let lastQuickToken = "";
let lastQuickTime = 0;
let okScanCount = 0;
let overlayTimer = null;
let allPlayersList = [];
let activePlayersList = [];
let cachedHistoryRows = [];
let cachedRekapRows = [];
let cachedPengurusList = [];
let lastRecordedEntry = null;
let sharedAudioCtx = null;

function debounce(fn, delayMs = 150) {
  let timer = null;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delayMs);
  };
}

function isCoachPosition(pos) {
  const p = String(pos || "").trim().toLowerCase();
  return p === "coach" || p === "ass. coach" || p === "ass coach";
}

function updateCoachToggleUi(flag) {
  includeCoachesInAttendance = Boolean(flag);
  if (toggleIncludeCoaches) {
    toggleIncludeCoaches.checked = includeCoachesInAttendance;
  }
  if (coachToggleDesc) {
    coachToggleDesc.textContent = includeCoachesInAttendance
      ? "Aktif: Coach & Ass. Coach ikut dihitung sebagai peserta wajib hadir."
      : "Nonaktif: Staf pelatih tidak dicatat Alfa otomatis & dikecualikan dari rasio tim.";
  }
}

// ==========================================
// 1. MANAJEMEN SESI PENGURUS & IDLE TIMEOUT
// ==========================================
function getStoredAuth() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.session_token || !parsed.user) return null;
    if (parsed.user.exp && Date.now() > parsed.user.exp) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch (e) {
    return null;
  }
}

function saveAuthSession(sessionObj) {
  currentAuthSession = sessionObj;
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sessionObj));
}

async function lockApplication(reasonMsg = "") {
  if (isScanning) {
    try {
      await html5QrCode.stop();
    } catch (e) {}
    isScanning = false;
    btnStart.disabled = false;
    btnStop.disabled = true;
    cameraBadge.classList.remove("is-live");
    cameraBadgeText.textContent = "Kamera Siaga";
  }

  if (idleTimerId) clearTimeout(idleTimerId);
  currentAuthSession = null;
  localStorage.removeItem(AUTH_STORAGE_KEY);

  appShell.classList.add("is-hidden");
  testerModeBanner.classList.add("is-hidden");
  loginGate.classList.remove("is-hidden");
  loginPassword.value = "";

  if (reasonMsg) {
    loginFeedback.textContent = reasonMsg;
    loginFeedback.classList.remove("is-hidden");
  } else {
    loginFeedback.classList.add("is-hidden");
  }
}

function resetIdleTimer() {
  if (!currentAuthSession) return;
  if (idleTimerId) clearTimeout(idleTimerId);
  idleTimerId = setTimeout(() => {
    lockApplication("Sesi terkunci otomatis karena tidak ada aktivitas selama 30 menit.");
  }, IDLE_TIMEOUT_MS);
}

["click", "keydown", "touchstart", "mousemove"].forEach((evt) => {
  window.addEventListener(evt, resetIdleTimer, { passive: true });
});

function unlockApplication(sessionObj, serverIncludeCoaches = null) {
  saveAuthSession(sessionObj);
  const u = sessionObj.user;
  const roleStr = String(u.role || "pengurus").trim().toLowerCase();

  activePengurusName.textContent = u.nama_pengurus || u.username;
  activePengurusRole.textContent = roleStr;
  activePengurusRole.classList.toggle("is-tester", roleStr === "tester");
  pengurusRoleBadge.textContent = `Role: ${roleStr.toUpperCase()}`;

  if (roleStr === "tester") {
    testerModeBanner.classList.remove("is-hidden");
  } else {
    testerModeBanner.classList.add("is-hidden");
  }

  if (roleStr === "admin") {
    adminPengurusSection.classList.remove("is-hidden");
  } else {
    adminPengurusSection.classList.add("is-hidden");
  }

  if (typeof serverIncludeCoaches === "boolean") {
    updateCoachToggleUi(serverIncludeCoaches);
  }

  loginGate.classList.add("is-hidden");
  appShell.classList.remove("is-hidden");
  resetIdleTimer();

  requestAnimationFrame(() => {
    const initialActiveNav = document.querySelector(".nav-btn.active");
    if (initialActiveNav) updateNavIndicator(initialActiveNav);
    const initialActiveChip = document.querySelector(".chip-btn.active");
    updateChipIndicator(initialActiveChip);
  });

  updateOfflineBadge();
  loadCameras();
  loadAllPlayersData(false);
}

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = loginUsername.value.trim();
  const password = loginPassword.value;
  if (!username || !password) return;

  btnLoginSubmit.disabled = true;
  btnLoginSubmit.textContent = "Memverifikasi...";
  loginFeedback.classList.add("is-hidden");

  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "login",
        username: username,
        password: password
      })
    });
    const result = await res.json();
    if (result.ok && result.session_token) {
      unlockApplication(
        {
          session_token: result.session_token,
          user: result.user
        },
        result.include_coaches
      );
    } else {
      loginFeedback.textContent = result.message || "Username atau password salah.";
      loginFeedback.classList.remove("is-hidden");
    }
  } catch (err) {
    loginFeedback.textContent = "Gagal terhubung ke server: " + err.message;
    loginFeedback.classList.remove("is-hidden");
  } finally {
    btnLoginSubmit.disabled = false;
    btnLoginSubmit.textContent = "Masuk ke Sistem";
  }
});

btnLogout.addEventListener("click", () => {
  lockApplication("Anda telah keluar dari sesi pengurus.");
});

async function authGet(paramsObj) {
  if (!currentAuthSession) {
    lockApplication("Silakan login terlebih dahulu.");
    throw new Error("Belum login");
  }
  const params = new URLSearchParams({
    ...paramsObj,
    session_token: currentAuthSession.session_token
  });
  const res = await fetch(`${APPS_SCRIPT_URL}?${params.toString()}`);
  const result = await res.json();
  if (result.unauthorized) {
    lockApplication(result.message || "Sesi berakhir. Silakan login kembali.");
    throw new Error("Sesi berakhir");
  }
  return result;
}

async function authPost(payloadObj) {
  if (!currentAuthSession) {
    lockApplication("Silakan login terlebih dahulu.");
    throw new Error("Belum login");
  }
  const res = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      ...payloadObj,
      session_token: currentAuthSession.session_token
    })
  });
  const result = await res.json();
  if (result.unauthorized) {
    lockApplication(result.message || "Sesi berakhir. Silakan login kembali.");
    throw new Error("Sesi berakhir");
  }
  return result;
}

// ==========================================
// 2. TOGGLE KEIKUTSERTAAN COACH & ASS. COACH
// ==========================================
if (toggleIncludeCoaches) {
  toggleIncludeCoaches.addEventListener("change", async () => {
    const nextVal = toggleIncludeCoaches.checked;
    updateCoachToggleUi(nextVal);
    setStatus("Menyimpan pengaturan keikutsertaan pelatih...", "wait");

    try {
      const result = await authPost({
        action: "set_include_coaches",
        include_coaches: nextVal
      });
      if (result.ok) {
        setStatus(result.message, "ok");
        if (cachedRekapRows.length > 0) renderRekapTable();
      } else {
        setStatus(result.message || "Gagal memperbarui pengaturan pelatih.", "err");
      }
    } catch (err) {
      setStatus("Error jaringan: " + err.message, "err");
    }
  });
}

// ==========================================
// 3. KARTU POPUP KONFIRMASI & AUDIO HAPTIC
// ==========================================
function showScanPopup({ isOk, title, name, meta, sub }) {
  if (!scanResultOverlay) return;
  if (overlayTimer) clearTimeout(overlayTimer);

  scanResultCard.className = "scan-result-card " + (isOk ? "is-ok" : "is-err");
  scanResultIcon.textContent = isOk ? "✓" : "!";
  scanResultTitle.textContent = title || (isOk ? "Tercatat Hadir" : "Gagal");
  scanResultName.textContent = name || "-";

  if (meta) {
    scanResultMeta.textContent = meta;
    scanResultMeta.classList.remove("is-hidden");
  } else {
    scanResultMeta.classList.add("is-hidden");
  }

  scanResultSub.textContent = sub || "";
  scanResultOverlay.classList.remove("is-hidden");

  overlayTimer = setTimeout(() => {
    scanResultOverlay.classList.add("is-hidden");
  }, 2400);
}

scanResultOverlay.addEventListener("click", () => {
  if (overlayTimer) clearTimeout(overlayTimer);
  scanResultOverlay.classList.add("is-hidden");
});

btnToggleSound.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  btnToggleSound.classList.toggle("is-on", soundEnabled);
  soundBadgeText.textContent = soundEnabled ? "Audio Aktif" : "Audio Bisu";
});

function playFeedback(isSuccess) {
  if (navigator.vibrate) {
    navigator.vibrate(isSuccess ? [80] : [120, 60, 120]);
  }
  if (!soundEnabled) return;

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === "suspended") {
      sharedAudioCtx.resume();
    }

    const ctx = sharedAudioCtx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (isSuccess) {
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1174, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    } else {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(240, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(170, ctx.currentTime + 0.26);
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    }
  } catch (e) {}
}

// ==========================================
// 4. NAVIGASI SIDEBAR & SLIDING PRESET CHIPS
// ==========================================
const presetChipsWrap = document.getElementById("presetChipsWrap");
const chipActivePill = document.getElementById("chipActivePill");

function updateChipIndicator(activeChip) {
  if (!presetChipsWrap || !chipActivePill) return;
  if (!activeChip) {
    chipActivePill.style.opacity = "0";
    return;
  }
  presetChipsWrap.classList.add("pill-ready");
  chipActivePill.style.width = `${activeChip.offsetWidth}px`;
  chipActivePill.style.height = `${activeChip.offsetHeight}px`;
  chipActivePill.style.transform = `translate3d(${activeChip.offsetLeft}px, ${activeChip.offsetTop}px, 0)`;
  chipActivePill.style.opacity = "1";
}

document.querySelectorAll(".chip-btn").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip-btn").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    updateChipIndicator(chip);
    sessionInput.value = chip.getAttribute("data-session") || "";
  });
});

sessionInput.addEventListener("input", () => {
  const val = sessionInput.value.trim().toLowerCase();
  let matchedChip = null;
  document.querySelectorAll(".chip-btn").forEach((c) => {
    const preset = (c.getAttribute("data-session") || "").toLowerCase();
    const isMatch = preset === val;
    c.classList.toggle("active", isMatch);
    if (isMatch) matchedChip = c;
  });
  updateChipIndicator(matchedChip);
});

const mainNavList = document.getElementById("mainNavList");
const navActivePill = document.getElementById("navActivePill");
const navButtons = Array.from(document.querySelectorAll(".nav-btn"));

function updateNavIndicator(activeBtn) {
  if (!mainNavList || !navActivePill || !activeBtn) return;
  mainNavList.classList.add("pill-ready");
  navActivePill.style.width = `${activeBtn.offsetWidth}px`;
  navActivePill.style.height = `${activeBtn.offsetHeight}px`;
  navActivePill.style.transform = `translate3d(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px, 0)`;
  navActivePill.style.opacity = "1";
}

navButtons.forEach((btn, nextIdx) => {
  btn.addEventListener("click", () => {
    if (btn.classList.contains("active")) return;

    const prevActiveBtn = document.querySelector(".nav-btn.active");
    const prevIdx = navButtons.indexOf(prevActiveBtn);
    const isBackward = prevIdx !== -1 && nextIdx < prevIdx;

    navButtons.forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => {
      p.classList.remove("active", "slide-forward", "slide-backward");
    });

    btn.classList.add("active");
    updateNavIndicator(btn);
    btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });

    const targetId = btn.getAttribute("data-target");
    const targetPanel = document.getElementById(targetId);
    if (targetPanel) {
      void targetPanel.offsetWidth;
      targetPanel.classList.add("active", isBackward ? "slide-backward" : "slide-forward");
    }

    if (targetId === "panel-scan") {
      requestAnimationFrame(() => updateChipIndicator(document.querySelector(".chip-btn.active")));
    } else {
      // Hentikan kamera otomatis saat berpindah dari tab Pindai QR agar hemat baterai & GPU HP
      stopCameraSafely();
      if (targetId === "panel-history") {
        loadRiwayatAbsensi();
      } else if (targetId === "panel-rekap") {
        loadRekapKehadiran();
      } else if (targetId === "panel-skuad") {
        loadAllPlayersData(true);
      } else if (targetId === "panel-pengurus" && currentAuthSession?.user?.role === "admin") {
        loadPengurusList();
      }
    }
  });
});

window.addEventListener("resize", () => {
  const activeNav = document.querySelector(".nav-btn.active");
  if (activeNav) updateNavIndicator(activeNav);
  const activeChip = document.querySelector(".chip-btn.active");
  if (activeChip) updateChipIndicator(activeChip);
});

function setStatus(message, type = "") {
  statusBox.textContent = message;
  statusBox.className = "status-box" + (type ? ` status-${type}` : "");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function addHistoryItem(token, label, ok) {
  const placeholder = scanHistory.querySelector(".empty-placeholder");
  if (placeholder) placeholder.remove();

  if (ok) {
    okScanCount += 1;
    sessionScanCount.textContent = `${okScanCount} Masuk`;
  }

  const li = document.createElement("li");
  const timeStr = new Date().toLocaleTimeString("id-ID", { hour12: false });
  li.innerHTML = `<span><strong>${escapeHtml(token)}</strong> — ${escapeHtml(label)}</span><span class="meta-muted">${timeStr}</span>`;
  li.style.color = ok ? "#15803d" : "#b91c1c";
  scanHistory.prepend(li);
}

// ==========================================
// 5. ANTREAN OFFLINE & PEMINDAIAN QR
// ==========================================
function getOfflineQueue() {
  try {
    return JSON.parse(localStorage.getItem(OFFLINE_QUEUE_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function saveOfflineQueue(queue) {
  localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue));
  updateOfflineBadge();
}

function updateOfflineBadge() {
  const queue = getOfflineQueue();
  if (queue.length > 0) {
    btnSyncOffline.classList.remove("is-hidden");
    offlineBadgeText.textContent = `${queue.length} Antrean Offline`;
  } else {
    btnSyncOffline.classList.add("is-hidden");
  }
}

async function syncOfflineQueue() {
  const queue = getOfflineQueue();
  if (queue.length === 0 || !navigator.onLine || !currentAuthSession) return;

  btnSyncOffline.disabled = true;
  offlineBadgeText.textContent = "Menyinkronkan...";
  const remaining = [];

  for (const item of queue) {
    try {
      const result = await authPost(item);
      if (result.ok) {
        addHistoryItem(item.qr_token, `${result.player_name || item.qr_token} [Sinkron Offline]`, true);
      }
    } catch (err) {
      remaining.push(item);
    }
  }

  saveOfflineQueue(remaining);
  btnSyncOffline.disabled = false;
  if (remaining.length === 0) {
    setStatus("Seluruh antrean offline berhasil disinkronkan ke database.", "ok");
  }
}

btnSyncOffline.addEventListener("click", syncOfflineQueue);
window.addEventListener("online", syncOfflineQueue);

async function loadCameras() {
  try {
    const devices = await Html5Qrcode.getCameras();
    cameraSelect.innerHTML = "";
    if (!devices || devices.length === 0) {
      setStatus("Kamera tidak ditemukan.", "err");
      btnStart.disabled = true;
      return;
    }
    devices.forEach((device, idx) => {
      const opt = document.createElement("option");
      opt.value = device.id;
      opt.text = device.label || `Kamera ${idx + 1}`;
      if (/back|rear|belakang|environment/i.test(opt.text)) opt.selected = true;
      cameraSelect.appendChild(opt);
    });
  } catch (err) {
    setStatus("Izinkan akses kamera pada browser untuk memindai QR.", "err");
  }
}

async function submitAttendance({ token, attendanceStatus = "Hadir", note = "", sourceMode = "QR" }) {
  const cleanToken = String(token || "").trim();
  const sessionName = (sessionInput.value || "Sesi Umum").trim();

  if (!cleanToken || isSending) return;

  // Fast Local Pre-Check (0ms): Cegah request jaringan sia-sia jika data skuad sudah dimuat
  if (allPlayersList.length > 0) {
    const localPlayer = allPlayersList.find(
      (p) => String(p.qr_token || "").trim().toLowerCase() === cleanToken.toLowerCase()
    );
    if (!localPlayer) {
      playFeedback(false);
      const msg = `QR tidak terdaftar: ${cleanToken}`;
      setStatus(msg, "err");
      addHistoryItem(cleanToken, "Tidak terdaftar", false);
      showScanPopup({
        isOk: false,
        title: "QR Tidak Terdaftar",
        name: cleanToken,
        meta: "Bukan anggota skuad",
        sub: "Periksa kartu QR atau muat ulang skuad"
      });
      return;
    }
    if (String(localPlayer.status || "").trim().toLowerCase() !== "active") {
      playFeedback(false);
      const msg = `${localPlayer.player_name} berstatus tidak aktif.`;
      setStatus(msg, "err");
      addHistoryItem(cleanToken, "Status tidak aktif", false);
      showScanPopup({
        isOk: false,
        title: "Pemain Nonaktif",
        name: localPlayer.player_name,
        meta: cleanToken,
        sub: "Aktifkan kembali di menu Kelola Skuad"
      });
      return;
    }
  }

  const payload = {
    action: "record",
    qr_token: cleanToken,
    session_id: sessionName,
    source_mode: sourceMode,
    status_kehadiran: attendanceStatus,
    keterangan: note || (sourceMode === "MANUAL" ? `Manual (${attendanceStatus})` : "Scan QR")
  };

  isSending = true;
  btnManualSubmit.disabled = true;
  setStatus(`Mencatat ${cleanToken} (${attendanceStatus}) untuk "${sessionName}"...`, "wait");

  try {
    const result = await authPost(payload);
    if (result.ok) {
      playFeedback(true);
      setStatus(result.message, "ok");
      const statusTag = attendanceStatus !== "Hadir" ? ` [${attendanceStatus}]` : "";
      const simTag = result.simulated ? " [SIMULASI]" : "";
      addHistoryItem(cleanToken, `${result.player_name || cleanToken}${statusTag}${simTag} (${sessionName})`, true);

      const metaLabel = result.position ? `${cleanToken} • ${result.position}` : cleanToken;
      showScanPopup({
        isOk: true,
        title: result.simulated ? `Simulasi ${attendanceStatus}` : `Tercatat ${attendanceStatus}`,
        name: result.player_name || cleanToken,
        meta: metaLabel,
        sub: sessionName
      });

      lastRecordedEntry = {
        qr_token: cleanToken,
        session_id: sessionName,
        tanggal: result.tanggal || "",
        player_name: result.player_name || cleanToken
      };
      btnUndoLast.disabled = false;
    } else {
      playFeedback(false);
      setStatus(result.message || "Gagal mencatat absensi", "err");
      addHistoryItem(cleanToken, result.message || "Ditolak", false);

      showScanPopup({
        isOk: false,
        title: "Absensi Ditolak",
        name: result.player_name || cleanToken,
        meta: cleanToken,
        sub: result.message || "Gagal mencatat absensi"
      });
    }
  } catch (err) {
    if (!navigator.onLine) {
      const queue = getOfflineQueue();
      queue.push(payload);
      saveOfflineQueue(queue);

      playFeedback(true);
      setStatus(`Offline: ${cleanToken} (${attendanceStatus}) disimpan di antrean perangkat.`, "wait");
      addHistoryItem(cleanToken, `Antrean Offline [${attendanceStatus}] (${sessionName})`, true);

      showScanPopup({
        isOk: true,
        title: `Antrean Offline (${attendanceStatus})`,
        name: cleanToken,
        meta: "Tersimpan di perangkat",
        sub: sessionName
      });
    } else {
      setStatus("Error koneksi: " + err.message, "err");
    }
  } finally {
    isSending = false;
    btnManualSubmit.disabled = false;
  }
}

// Tutup Sesi & Finalisasi Alfa Instan
btnFinalizeAlfa.addEventListener("click", async () => {
  const isArmed = btnFinalizeAlfa.getAttribute("data-armed") === "true";
  const sessionName = (sessionInput.value || "Latihan Rutin").trim();

  if (!isArmed) {
    btnFinalizeAlfa.setAttribute("data-armed", "true");
    btnFinalizeAlfa.textContent = `Klik Lagi untuk Finalisasi Alfa (${sessionName})`;
    btnFinalizeAlfa.style.background = "#fee2e2";
    setTimeout(() => {
      if (document.body.contains(btnFinalizeAlfa)) {
        btnFinalizeAlfa.setAttribute("data-armed", "false");
        btnFinalizeAlfa.textContent = "Tutup Sesi & Finalisasi Alfa";
        btnFinalizeAlfa.style.background = "";
      }
    }, 4000);
    return;
  }

  btnFinalizeAlfa.setAttribute("data-armed", "false");
  btnFinalizeAlfa.textContent = "Memproses Alfa...";
  btnFinalizeAlfa.style.background = "";
  btnFinalizeAlfa.disabled = true;

  try {
    const result = await authPost({
      action: "finalize_session_alfa",
      session_id: sessionName,
      include_coaches: includeCoachesInAttendance
    });
    if (result.ok) {
      playFeedback(true);
      setStatus(result.message, "ok");
      addHistoryItem("FINALISASI", result.message, true);
    } else {
      playFeedback(false);
      setStatus(result.message || "Gagal memfinalisasi sesi.", "err");
    }
  } catch (err) {
    setStatus("Error jaringan: " + err.message, "err");
  } finally {
    btnFinalizeAlfa.disabled = false;
    btnFinalizeAlfa.textContent = "Tutup Sesi & Finalisasi Alfa";
  }
});

// Batalkan Catatan Terakhir (Undo)
btnUndoLast.addEventListener("click", async () => {
  if (!lastRecordedEntry || isSending) return;

  isSending = true;
  btnUndoLast.disabled = true;
  setStatus(`Membatalkan catatan terakhir untuk ${lastRecordedEntry.player_name}...`, "wait");

  try {
    const result = await authPost({
      action: "undo",
      qr_token: lastRecordedEntry.qr_token,
      session_id: lastRecordedEntry.session_id,
      tanggal: lastRecordedEntry.tanggal
    });

    if (result.ok) {
      setStatus(result.message, "ok");
      addHistoryItem(lastRecordedEntry.qr_token, `DIBATALKAN (${lastRecordedEntry.player_name})`, false);
      lastRecordedEntry = null;
    } else {
      setStatus(result.message || "Gagal membatalkan catatan terakhir", "err");
      btnUndoLast.disabled = false;
    }
  } catch (err) {
    setStatus("Error koneksi saat membatalkan: " + err.message, "err");
    btnUndoLast.disabled = false;
  } finally {
    isSending = false;
  }
});

async function onQrDecoded(decodedText) {
  const token = decodedText.trim();
  const now = Date.now();

  if (!token || isSending) return;
  if (token === lastQuickToken && (now - lastQuickTime) < QUICK_BOUNCE_MS) return;

  lastQuickToken = token;
  lastQuickTime = now;
  await submitAttendance({
    token,
    attendanceStatus: "Hadir",
    note: "Scan QR",
    sourceMode: "QR"
  });
}

// ==========================================
// 6. ABSENSI MANUAL, KELOLA SKUAD & EMAIL QR
// ==========================================
async function loadAllPlayersData(renderSkuadPanel = false) {
  manualPlayerSearch.placeholder = "Memuat daftar skuad...";
  try {
    const result = await authGet({ action: "players" });
    if (!result.ok) throw new Error(result.message || "Gagal memuat pemain");

    if (typeof result.include_coaches === "boolean") {
      updateCoachToggleUi(result.include_coaches);
    }

    allPlayersList = Array.isArray(result.data) ? result.data : [];
    activePlayersList = allPlayersList.filter(
      (p) => p.qr_token && String(p.status || "").trim().toLowerCase() === "active"
    );
    manualPlayerSearch.placeholder = `Ketik nama pemain (${activePlayersList.length} skuad aktif)...`;

    const emailableCount = activePlayersList.filter((p) => String(p.email || "").trim().includes("@")).length;
    if (btnBroadcastQrEmail) {
      btnBroadcastQrEmail.textContent = `Broadcast Email QR (${emailableCount})`;
      btnBroadcastQrEmail.disabled = emailableCount === 0;
    }

    if (renderSkuadPanel) {
      renderSkuadTable();
      suggestNextToken();
    }
  } catch (err) {
    manualPlayerSearch.placeholder = "Gagal memuat skuad — ketik token langsung";
  }
}

function renderPlayerSuggestions(queryText) {
  const q = String(queryText || "").trim().toLowerCase();
  if (!q) {
    manualSuggestionList.classList.add("is-hidden");
    return;
  }

  const matches = activePlayersList.filter((p) => {
    const name = String(p.player_name || "").toLowerCase();
    const token = String(p.qr_token || "").toLowerCase();
    const pos = String(p.position || "").toLowerCase();
    return name.includes(q) || token.includes(q) || pos.includes(q);
  });

  if (matches.length === 0) {
    manualSuggestionList.innerHTML = `<li class="meta-muted">Pemain tidak ditemukan.</li>`;
    manualSuggestionList.classList.remove("is-hidden");
    return;
  }

  manualSuggestionList.innerHTML = matches
    .slice(0, 10)
    .map((p) => `
      <li data-token="${escapeHtml(p.qr_token)}" data-name="${escapeHtml(p.player_name)}">
        <span><strong>${escapeHtml(p.player_name)}</strong> <span class="meta-muted">(${escapeHtml(p.qr_token)})</span></span>
        ${p.position ? `<span class="pos-pill">${escapeHtml(p.position)}</span>` : ""}
      </li>
    `)
    .join("");

  manualSuggestionList.classList.remove("is-hidden");
}

manualPlayerSearch.addEventListener("input", () => {
  manualSelectedToken.value = "";
  renderPlayerSuggestions(manualPlayerSearch.value);
});

manualPlayerSearch.addEventListener("focus", () => {
  if (manualPlayerSearch.value.trim()) {
    renderPlayerSuggestions(manualPlayerSearch.value);
  }
});

manualSuggestionList.addEventListener("click", (e) => {
  const item = e.target.closest("li[data-token]");
  if (!item) return;
  manualSelectedToken.value = item.getAttribute("data-token");
  manualPlayerSearch.value = `${item.getAttribute("data-name")} (${manualSelectedToken.value})`;
  manualSuggestionList.classList.add("is-hidden");
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".autocomplete-wrap")) {
    manualSuggestionList.classList.add("is-hidden");
  }
});

btnManualSubmit.addEventListener("click", async () => {
  let targetToken = manualSelectedToken.value.trim();

  if (!targetToken) {
    const rawTyped = manualPlayerSearch.value.trim();
    const exactMatch = activePlayersList.find(
      (p) =>
        String(p.qr_token || "").toLowerCase() === rawTyped.toLowerCase() ||
        String(p.player_name || "").toLowerCase() === rawTyped.toLowerCase()
    );
    targetToken = exactMatch ? String(exactMatch.qr_token).trim() : rawTyped;
  }

  if (!targetToken) {
    setStatus("Ketik dan pilih nama pemain terlebih dahulu.", "err");
    return;
  }

  const chosenStatus = manualStatusSelect.value || "Hadir";
  const noteText = manualNoteInput.value.trim();

  await submitAttendance({
    token: targetToken,
    attendanceStatus: chosenStatus,
    note: noteText,
    sourceMode: "MANUAL"
  });

  manualPlayerSearch.value = "";
  manualSelectedToken.value = "";
  manualNoteInput.value = "";
  manualStatusSelect.value = "Hadir";
});

btnRefreshPlayers.addEventListener("click", () => loadAllPlayersData(false));

function suggestNextToken() {
  let maxNum = 0;
  allPlayersList.forEach((p) => {
    const match = String(p.qr_token || "").match(/(\d+)$/);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > maxNum) maxNum = n;
    }
  });
  const nextNum = String(maxNum + 1).padStart(3, "0");
  newPlayerToken.value = `PLY-ITDA-${nextNum}`;
}

btnAutoToken.addEventListener("click", suggestNextToken);

btnAddPlayer.addEventListener("click", async () => {
  const token = newPlayerToken.value.trim();
  const name = newPlayerName.value.trim();
  const email = newPlayerEmail.value.trim();
  const position = newPlayerPos.value.trim();
  const status = newPlayerStatus.value.trim();

  if (!token || !name) {
    addPlayerFeedback.textContent = "Token QR dan Nama Pemain wajib diisi.";
    addPlayerFeedback.style.color = "#b91c1c";
    return;
  }

  btnAddPlayer.disabled = true;
  addPlayerFeedback.textContent = "Menyimpan pemain baru...";
  addPlayerFeedback.style.color = "#475569";

  try {
    const result = await authPost({
      action: "add_player",
      qr_token: token,
      player_name: name,
      email: email,
      position: position,
      status: status
    });
    if (result.ok) {
      addPlayerFeedback.textContent = result.message;
      addPlayerFeedback.style.color = "#15803d";
      newPlayerName.value = "";
      newPlayerEmail.value = "";
      await loadAllPlayersData(true);
    } else {
      addPlayerFeedback.textContent = result.message || "Gagal menambah pemain.";
      addPlayerFeedback.style.color = "#b91c1c";
    }
  } catch (err) {
    addPlayerFeedback.textContent = "Error jaringan: " + err.message;
    addPlayerFeedback.style.color = "#b91c1c";
  } finally {
    btnAddPlayer.disabled = false;
  }
});

// Broadcast Email QR ke Semua Pemain Aktif (Konfirmasi 2 Klik + Anti Double-Click)
if (btnBroadcastQrEmail) {
  btnBroadcastQrEmail.addEventListener("click", async () => {
    const emailableCount = activePlayersList.filter((p) => String(p.email || "").trim().includes("@")).length;
    if (emailableCount === 0) return;

    const isArmed = btnBroadcastQrEmail.getAttribute("data-armed") === "true";
    if (!isArmed) {
      btnBroadcastQrEmail.setAttribute("data-armed", "true");
      btnBroadcastQrEmail.textContent = `Klik Lagi untuk Kirim ke ${emailableCount} Email`;
      setTimeout(() => {
        if (document.body.contains(btnBroadcastQrEmail) && !btnBroadcastQrEmail.disabled) {
          btnBroadcastQrEmail.setAttribute("data-armed", "false");
          btnBroadcastQrEmail.textContent = `Broadcast Email QR (${emailableCount})`;
        }
      }, 4000);
      return;
    }

    btnBroadcastQrEmail.setAttribute("data-armed", "false");
    btnBroadcastQrEmail.disabled = true;
    btnBroadcastQrEmail.textContent = "Mengirim Email QR...";
    addPlayerFeedback.textContent = `Sedang mengirimkan kartu QR ke ${emailableCount} pemain aktif...`;
    addPlayerFeedback.style.color = "#475569";

    try {
      const result = await authPost({ action: "broadcast_qr_email" });
      if (result.ok) {
        addPlayerFeedback.textContent = result.message;
        addPlayerFeedback.style.color = result.failed > 0 ? "#b45309" : "#15803d";
        await loadAllPlayersData(true);
      } else {
        addPlayerFeedback.textContent = result.message || "Gagal melakukan broadcast email QR.";
        addPlayerFeedback.style.color = "#b91c1c";
      }
    } catch (err) {
      addPlayerFeedback.textContent = "Error jaringan saat broadcast: " + err.message;
      addPlayerFeedback.style.color = "#b91c1c";
    } finally {
      btnBroadcastQrEmail.disabled = false;
      btnBroadcastQrEmail.textContent = `Broadcast Email QR (${emailableCount})`;
    }
  });
}

// Modal Edit Profil Pemain
function openEditPlayerModal(playerObj) {
  editOriginalToken.value = playerObj.qr_token;
  editPlayerToken.value = playerObj.qr_token;
  editPlayerName.value = playerObj.player_name;
  editPlayerEmail.value = playerObj.email || "";
  editPlayerPos.value = playerObj.position || "Unknown";
  editPlayerStatus.value = String(playerObj.status || "active").toLowerCase();
  editPlayerFeedback.textContent = "";
  editPlayerModal.classList.remove("is-hidden");
}

function closeEditPlayerModal() {
  editPlayerModal.classList.add("is-hidden");
}

btnCloseEditModal.addEventListener("click", closeEditPlayerModal);
btnCancelEditModal.addEventListener("click", closeEditPlayerModal);

editPlayerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  btnSaveEditPlayer.disabled = true;
  editPlayerFeedback.textContent = "Menyimpan perubahan...";
  editPlayerFeedback.style.color = "#475569";

  try {
    const result = await authPost({
      action: "edit_player",
      original_token: editOriginalToken.value.trim(),
      qr_token: editPlayerToken.value.trim(),
      player_name: editPlayerName.value.trim(),
      email: editPlayerEmail.value.trim(),
      position: editPlayerPos.value.trim(),
      status: editPlayerStatus.value.trim()
    });
    if (result.ok) {
      addPlayerFeedback.textContent = result.message;
      addPlayerFeedback.style.color = "#15803d";
      closeEditPlayerModal();
      await loadAllPlayersData(true);
    } else {
      editPlayerFeedback.textContent = result.message || "Gagal menyimpan perubahan.";
      editPlayerFeedback.style.color = "#b91c1c";
    }
  } catch (err) {
    editPlayerFeedback.textContent = "Error jaringan: " + err.message;
    editPlayerFeedback.style.color = "#b91c1c";
  } finally {
    btnSaveEditPlayer.disabled = false;
  }
});

function renderSkuadTable() {
  const keyword = (searchSkuadInput.value || "").trim().toLowerCase();
  const emailFilter = (filterSkuadEmail ? filterSkuadEmail.value : "").trim();

  const filtered = allPlayersList.filter((p) => {
    const hasEmail = Boolean(String(p.email || "").trim().includes("@"));
    if (emailFilter === "has_email" && !hasEmail) return false;
    if (emailFilter === "no_email" && hasEmail) return false;

    if (!keyword) return true;
    return [p.qr_token, p.player_name, p.email, p.position, p.status]
      .some((f) => String(f || "").toLowerCase().includes(keyword));
  });

  skuadCountBadge.textContent = `${allPlayersList.length} Pemain (${activePlayersList.length} Aktif)`;

  if (filtered.length === 0) {
    skuadTableBody.innerHTML = `<tr><td colspan="5">Data pemain tidak ditemukan.</td></tr>`;
    return;
  }

  skuadTableBody.innerHTML = filtered.map((p) => {
    const isActive = String(p.status || "").trim().toLowerCase() === "active";
    const nextStatus = isActive ? "inactive" : "active";
    const emailStr = String(p.email || "").trim();
    const hasEmail = emailStr.includes("@");
    const emailSt = String(p.email_status || "").trim();

    let emailStatusBadge = "";
    if (hasEmail) {
      if (emailSt.toLowerCase().startsWith("terkirim")) {
        emailStatusBadge = `<span class="email-status-pill is-ok">✓ ${escapeHtml(emailSt)}</span>`;
      } else if (emailSt.toLowerCase().startsWith("gagal")) {
        emailStatusBadge = `<span class="email-status-pill is-err" title="${escapeHtml(emailSt)}">✕ ${escapeHtml(emailSt)}</span>`;
      } else {
        emailStatusBadge = `<span class="email-status-pill is-wait">Belum Dikirim</span>`;
      }
    }

    const emailSubHtml = hasEmail
      ? `<div class="email-sub-line"><span>✉ ${escapeHtml(emailStr)}</span>${emailStatusBadge}</div>`
      : `<div class="meta-muted">Belum ada email</div>`;

    const sendEmailBtnHtml = hasEmail
      ? `<button
          type="button"
          class="btn btn-ghost btn-sm btn-send-qr-email"
          style="color:#0f766e;"
          data-token="${escapeHtml(p.qr_token)}"
        >${emailSt.toLowerCase().startsWith("terkirim") ? "Kirim Ulang" : "Kirim QR"}</button>`
      : "";

    return `
      <tr>
        <td class="meta-muted"><strong>${escapeHtml(p.qr_token)}</strong></td>
        <td>
          <strong>${escapeHtml(p.player_name)}</strong>
          ${emailSubHtml}
        </td>
        <td>${p.position ? `<span class="pos-pill">${escapeHtml(p.position)}</span>` : "-"}</td>
        <td><span class="att-badge ${isActive ? "att-hadir" : "att-alfa"}">${escapeHtml(p.status || "inactive")}</span></td>
        <td>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${sendEmailBtnHtml}
            <button
              type="button"
              class="btn btn-ghost btn-sm btn-edit-player"
              data-token="${escapeHtml(p.qr_token)}"
            >
              Edit
            </button>
            <button
              type="button"
              class="btn btn-ghost btn-sm btn-toggle-player"
              data-token="${escapeHtml(p.qr_token)}"
              data-next="${nextStatus}"
            >
              ${isActive ? "Nonaktifkan" : "Aktifkan"}
            </button>
            <button
              type="button"
              class="btn btn-ghost btn-sm btn-delete-player"
              style="color:#b91c1c;"
              data-token="${escapeHtml(p.qr_token)}"
              data-armed="false"
            >
              Hapus
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

skuadTableBody.addEventListener("click", async (e) => {
  const sendEmailBtn = e.target.closest(".btn-send-qr-email");
  if (sendEmailBtn) {
    const targetToken = sendEmailBtn.getAttribute("data-token");
    sendEmailBtn.disabled = true;
    sendEmailBtn.textContent = "Mengirim...";
    if (btnBroadcastQrEmail) btnBroadcastQrEmail.disabled = true;
    try {
      const result = await authPost({
        action: "send_qr_email",
        qr_token: targetToken
      });
      if (result.ok) {
        addPlayerFeedback.textContent = result.message;
        addPlayerFeedback.style.color = "#15803d";
      } else {
        addPlayerFeedback.textContent = result.message || "Gagal mengirim email QR.";
        addPlayerFeedback.style.color = "#b91c1c";
      }
      await loadAllPlayersData(true);
    } catch (err) {
      addPlayerFeedback.textContent = "Error jaringan: " + err.message;
      addPlayerFeedback.style.color = "#b91c1c";
    } finally {
      sendEmailBtn.disabled = false;
      const emailableCount = activePlayersList.filter((p) => String(p.email || "").trim().includes("@")).length;
      if (btnBroadcastQrEmail) btnBroadcastQrEmail.disabled = emailableCount === 0;
    }
    return;
  }

  const editBtn = e.target.closest(".btn-edit-player");
  if (editBtn) {
    const token = editBtn.getAttribute("data-token");
    const found = allPlayersList.find((p) => String(p.qr_token).trim() === token);
    if (found) openEditPlayerModal(found);
    return;
  }

  const toggleBtn = e.target.closest(".btn-toggle-player");
  if (toggleBtn) {
    const targetToken = toggleBtn.getAttribute("data-token");
    const nextStatus = toggleBtn.getAttribute("data-next");

    toggleBtn.disabled = true;
    toggleBtn.textContent = "Menyimpan...";

    try {
      const result = await authPost({
        action: "toggle_player_status",
        qr_token: targetToken,
        new_status: nextStatus
      });
      if (result.ok) {
        await loadAllPlayersData(true);
      } else {
        addPlayerFeedback.textContent = result.message || "Gagal mengubah status pemain.";
        addPlayerFeedback.style.color = "#b91c1c";
        toggleBtn.disabled = false;
      }
    } catch (err) {
      toggleBtn.disabled = false;
    }
    return;
  }

  const delBtn = e.target.closest(".btn-delete-player");
  if (delBtn) {
    const isArmed = delBtn.getAttribute("data-armed") === "true";
    if (!isArmed) {
      delBtn.setAttribute("data-armed", "true");
      delBtn.textContent = "Yakin Hapus?";
      delBtn.style.background = "#fef2f2";
      setTimeout(() => {
        if (document.body.contains(delBtn)) {
          delBtn.setAttribute("data-armed", "false");
          delBtn.textContent = "Hapus";
          delBtn.style.background = "";
        }
      }, 3500);
      return;
    }

    const targetToken = delBtn.getAttribute("data-token");
    delBtn.disabled = true;
    delBtn.textContent = "Menghapus...";

    try {
      const result = await authPost({
        action: "delete_player",
        qr_token: targetToken
      });
      if (result.ok) {
        addPlayerFeedback.textContent = result.message;
        addPlayerFeedback.style.color = "#15803d";
        await loadAllPlayersData(true);
      } else {
        addPlayerFeedback.textContent = result.message || "Gagal menghapus pemain.";
        addPlayerFeedback.style.color = "#b91c1c";
        delBtn.disabled = false;
        delBtn.textContent = "Hapus";
      }
    } catch (err) {
      delBtn.disabled = false;
      delBtn.textContent = "Hapus";
    }
  }
});

searchSkuadInput.addEventListener("input", debounce(renderSkuadTable, 150));
if (filterSkuadEmail) filterSkuadEmail.addEventListener("change", renderSkuadTable);
btnReloadSkuadTable.addEventListener("click", () => loadAllPlayersData(true));

// ==========================================
// 7. MANAJEMEN AKUN PENGURUS & GANTI PASSWORD
// ==========================================
btnChangeOwnPass.addEventListener("click", async () => {
  const oldPass = oldOwnPassInput.value;
  const newPass = newOwnPassInput.value;

  if (!oldPass || newPass.length < 6) {
    ownPassFeedback.textContent = "Isi password lama dan password baru minimal 6 karakter.";
    ownPassFeedback.style.color = "#b91c1c";
    return;
  }

  btnChangeOwnPass.disabled = true;
  ownPassFeedback.textContent = "Memperbarui password...";
  ownPassFeedback.style.color = "#475569";

  try {
    const result = await authPost({
      action: "change_own_password",
      old_password: oldPass,
      new_password: newPass
    });
    if (result.ok) {
      ownPassFeedback.textContent = result.message;
      ownPassFeedback.style.color = "#15803d";
      oldOwnPassInput.value = "";
      newOwnPassInput.value = "";
    } else {
      ownPassFeedback.textContent = result.message || "Gagal mengubah password.";
      ownPassFeedback.style.color = "#b91c1c";
    }
  } catch (err) {
    ownPassFeedback.textContent = "Error jaringan: " + err.message;
    ownPassFeedback.style.color = "#b91c1c";
  } finally {
    btnChangeOwnPass.disabled = false;
  }
});

btnAddPengurus.addEventListener("click", async () => {
  const username = newPengurusUser.value.trim();
  const nama = newPengurusNama.value.trim();
  const password = newPengurusPass.value;
  const role = newPengurusRole.value;

  if (!username || !nama || password.length < 6) {
    addPengurusFeedback.textContent = "Username, nama lengkap, dan password (min. 6 karakter) wajib diisi.";
    addPengurusFeedback.style.color = "#b91c1c";
    return;
  }

  btnAddPengurus.disabled = true;
  addPengurusFeedback.textContent = "Membuat akun pengurus...";
  addPengurusFeedback.style.color = "#475569";

  try {
    const result = await authPost({
      action: "add_pengurus",
      username,
      nama_pengurus: nama,
      password,
      role
    });
    if (result.ok) {
      addPengurusFeedback.textContent = result.message;
      addPengurusFeedback.style.color = "#15803d";
      newPengurusUser.value = "";
      newPengurusNama.value = "";
      newPengurusPass.value = "";
      await loadPengurusList();
    } else {
      addPengurusFeedback.textContent = result.message || "Gagal membuat akun pengurus.";
      addPengurusFeedback.style.color = "#b91c1c";
    }
  } catch (err) {
    addPengurusFeedback.textContent = "Error jaringan: " + err.message;
    addPengurusFeedback.style.color = "#b91c1c";
  } finally {
    btnAddPengurus.disabled = false;
  }
});

async function loadPengurusList() {
  if (currentAuthSession?.user?.role !== "admin") return;
  pengurusTableBody.innerHTML = `<tr><td colspan="5">Memuat daftar pengurus...</td></tr>`;

  try {
    const result = await authGet({ action: "pengurus_list" });
    if (!result.ok) throw new Error(result.message || "Gagal memuat daftar pengurus");

    cachedPengurusList = result.data || [];
    if (cachedPengurusList.length === 0) {
      pengurusTableBody.innerHTML = `<tr><td colspan="5">Belum ada data pengurus.</td></tr>`;
      return;
    }

    pengurusTableBody.innerHTML = cachedPengurusList.map((p) => {
      const isActive = p.status === "active";
      const nextSt = isActive ? "inactive" : "active";
      const isSelf = p.username === currentAuthSession.user.username;
      return `
        <tr>
          <td><strong>${escapeHtml(p.username)}</strong></td>
          <td>${escapeHtml(p.nama_pengurus)}</td>
          <td><span class="pos-pill">${escapeHtml(p.role)}</span></td>
          <td><span class="att-badge ${isActive ? "att-hadir" : "att-alfa"}">${escapeHtml(p.status)}</span></td>
          <td>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="btn btn-ghost btn-sm btn-edit-pengurus" data-user="${escapeHtml(p.username)}">
                Edit
              </button>
              ${!isSelf ? `
                <button type="button" class="btn btn-ghost btn-sm btn-toggle-pengurus" data-user="${escapeHtml(p.username)}" data-next="${nextSt}">
                  ${isActive ? "Nonaktifkan" : "Aktifkan"}
                </button>
                <button type="button" class="btn btn-ghost btn-sm btn-delete-pengurus" style="color:#b91c1c;" data-user="${escapeHtml(p.username)}" data-armed="false">
                  Hapus
                </button>
              ` : `<span class="meta-muted" style="align-self:center;">(Akun Anda)</span>`}
            </div>
          </td>
        </tr>
      `;
    }).join("");
  } catch (err) {
    pengurusTableBody.innerHTML = `<tr><td colspan="5">Error: ${escapeHtml(err.message)}</td></tr>`;
  }
}

function openEditPengurusModal(pObj) {
  const isSelf = pObj.username === currentAuthSession?.user?.username;
  editOrigPengurusUser.value = pObj.username;
  editPengurusUser.value = pObj.username;
  editPengurusNama.value = pObj.nama_pengurus;
  editPengurusRole.value = pObj.role || "pengurus";
  editPengurusStatus.value = pObj.status || "active";
  editPengurusRole.disabled = isSelf;
  editPengurusStatus.disabled = isSelf;
  editPengurusNewPass.value = "";
  editPengurusFeedback.textContent = isSelf
    ? "Role & status akun Anda sendiri dikunci agar tidak terkunci keluar."
    : "";
  editPengurusModal.classList.remove("is-hidden");
}

function closeEditPengurusModal() {
  editPengurusModal.classList.add("is-hidden");
}

btnCloseEditPengurusModal.addEventListener("click", closeEditPengurusModal);
btnCancelEditPengurusModal.addEventListener("click", closeEditPengurusModal);

editPengurusForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const origUser = editOrigPengurusUser.value.trim();
  const newUser = editPengurusUser.value.trim();
  const newNama = editPengurusNama.value.trim();
  const newRole = editPengurusRole.value;
  const newStatus = editPengurusStatus.value;
  const newPass = editPengurusNewPass.value;

  if (!newUser || !newNama) {
    editPengurusFeedback.textContent = "Username dan Nama Pengurus wajib diisi.";
    editPengurusFeedback.style.color = "#b91c1c";
    return;
  }
  if (newPass && newPass.length < 6) {
    editPengurusFeedback.textContent = "Password baru minimal 6 karakter.";
    editPengurusFeedback.style.color = "#b91c1c";
    return;
  }

  btnSaveEditPengurus.disabled = true;
  editPengurusFeedback.textContent = "Menyimpan perubahan...";
  editPengurusFeedback.style.color = "#475569";

  try {
    const payload = {
      action: "update_pengurus",
      username: origUser,
      new_username: newUser,
      new_nama_pengurus: newNama,
      new_role: newRole,
      new_status: newStatus
    };
    if (newPass) payload.reset_password = newPass;

    const result = await authPost(payload);
    if (result.ok) {
      if (result.new_session_token && result.updated_user) {
        saveAuthSession({
          session_token: result.new_session_token,
          user: result.updated_user
        });
        activePengurusName.textContent = result.updated_user.nama_pengurus || result.updated_user.username;
      }
      addPengurusFeedback.textContent = result.message;
      addPengurusFeedback.style.color = "#15803d";
      closeEditPengurusModal();
      await loadPengurusList();
    } else {
      editPengurusFeedback.textContent = result.message || "Gagal menyimpan perubahan.";
      editPengurusFeedback.style.color = "#b91c1c";
    }
  } catch (err) {
    editPengurusFeedback.textContent = "Error jaringan: " + err.message;
    editPengurusFeedback.style.color = "#b91c1c";
  } finally {
    btnSaveEditPengurus.disabled = false;
  }
});

pengurusTableBody.addEventListener("click", async (e) => {
  const editBtn = e.target.closest(".btn-edit-pengurus");
  if (editBtn) {
    const uname = editBtn.getAttribute("data-user");
    const found = cachedPengurusList.find((p) => p.username === uname);
    if (found) openEditPengurusModal(found);
    return;
  }

  const toggleBtn = e.target.closest(".btn-toggle-pengurus");
  if (toggleBtn) {
    const uname = toggleBtn.getAttribute("data-user");
    const nextSt = toggleBtn.getAttribute("data-next");
    toggleBtn.disabled = true;
    try {
      const result = await authPost({
        action: "update_pengurus",
        username: uname,
        new_status: nextSt
      });
      if (result.ok) await loadPengurusList();
    } finally {
      toggleBtn.disabled = false;
    }
    return;
  }

  const delBtn = e.target.closest(".btn-delete-pengurus");
  if (delBtn) {
    const isArmed = delBtn.getAttribute("data-armed") === "true";
    if (!isArmed) {
      delBtn.setAttribute("data-armed", "true");
      delBtn.textContent = "Yakin Hapus?";
      delBtn.style.background = "#fef2f2";
      setTimeout(() => {
        if (document.body.contains(delBtn)) {
          delBtn.setAttribute("data-armed", "false");
          delBtn.textContent = "Hapus";
          delBtn.style.background = "";
        }
      }, 3500);
      return;
    }

    const uname = delBtn.getAttribute("data-user");
    delBtn.disabled = true;
    delBtn.textContent = "Menghapus...";
    try {
      const result = await authPost({
        action: "delete_pengurus",
        username: uname
      });
      if (result.ok) {
        addPengurusFeedback.textContent = result.message;
        addPengurusFeedback.style.color = "#15803d";
        await loadPengurusList();
      } else {
        addPengurusFeedback.textContent = result.message || "Gagal menghapus pengurus.";
        addPengurusFeedback.style.color = "#b91c1c";
        delBtn.disabled = false;
        delBtn.textContent = "Hapus";
      }
    } catch (err) {
      delBtn.disabled = false;
      delBtn.textContent = "Hapus";
    }
  }
});

if (btnReloadPengurus) {
  btnReloadPengurus.addEventListener("click", loadPengurusList);
}

// ==========================================
// 8. KONTROL KAMERA, RIWAYAT, RINGKASAN & WA
// ==========================================
btnStart.addEventListener("click", async () => {
  const cameraId = cameraSelect.value;
  if (!cameraId || isScanning) return;
  try {
    await html5QrCode.start(
      cameraId,
      { fps: 10, qrbox: { width: 220, height: 220 } },
      onQrDecoded,
      () => {}
    );
    isScanning = true;
    btnStart.disabled = true;
    btnStop.disabled = false;
    cameraBadge.classList.add("is-live");
    cameraBadgeText.textContent = "Kamera Aktif";
    setStatus("Kamera aktif. Arahkan QR pemain ke kotak kamera.");
  } catch (err) {
    setStatus("Gagal membuka kamera: " + err, "err");
  }
});

btnStop.addEventListener("click", stopCameraSafely);

async function stopCameraSafely() {
  if (!isScanning) return;
  try {
    await html5QrCode.stop();
  } catch (e) {}
  isScanning = false;
  btnStart.disabled = false;
  btnStop.disabled = true;
  cameraBadge.classList.remove("is-live");
  cameraBadgeText.textContent = "Kamera Siaga";
  setStatus("Pemindaian dihentikan.");
}

// Hentikan kamera otomatis saat tab browser disembunyikan atau layar HP dikunci
document.addEventListener("visibilitychange", () => {
  if (document.hidden && isScanning) {
    stopCameraSafely();
  }
});

function renderStatusBadge(statusText) {
  const st = String(statusText || "Hadir").trim();
  const key = st.toLowerCase();
  let cls = "att-hadir";
  if (key === "izin") cls = "att-izin";
  else if (key === "sakit") cls = "att-sakit";
  else if (key === "alfa") cls = "att-alfa";
  return `<span class="att-badge ${cls}">${escapeHtml(st)}</span>`;
}

function renderHistoryTable() {
  const historyStatus = document.getElementById("historyStatus");
  const tbody = document.getElementById("historyTableBody");
  const keyword = (document.getElementById("searchHistoryInput").value || "").trim().toLowerCase();
  const statusFilter = (document.getElementById("filterAttStatus").value || "").trim().toLowerCase();

  const filtered = cachedHistoryRows.filter((r) => {
    const rowStatus = String(r.status_kehadiran || "Hadir").toLowerCase();
    if (statusFilter && rowStatus !== statusFilter) return false;
    if (!keyword) return true;
    return [r.player_name, r.keterangan, r.qr_token, r.sesi, r.scanner_id, rowStatus]
      .some((field) => String(field || "").toLowerCase().includes(keyword));
  });

  historyStatus.textContent = `Menampilkan ${filtered.length} dari ${cachedHistoryRows.length} catatan.`;

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9">Tidak ada data yang cocok dengan filter.</td></tr>`;
    return;
  }

  const isAdmin = currentAuthSession?.user?.role === "admin";

  tbody.innerHTML = filtered.map((r) => {
    const curSt = String(r.status_kehadiran || "Hadir").trim();
    const deleteCell = isAdmin
      ? `<button
          type="button"
          class="btn btn-ghost btn-sm btn-delete-log"
          style="color:#b91c1c;"
          data-token="${escapeHtml(r.qr_token)}"
          data-date="${escapeHtml(r.tanggal)}"
          data-time="${escapeHtml(r.jam)}"
          data-session="${escapeHtml(r.sesi)}"
          data-armed="false"
        >Hapus</button>`
      : `<span class="meta-muted">-</span>`;

    return `
      <tr>
        <td>${escapeHtml(r.tanggal)}</td>
        <td>${escapeHtml(r.jam)}</td>
        <td>${escapeHtml(r.sesi)}</td>
        <td><strong>${escapeHtml(r.player_name)}</strong><div class="meta-muted">${escapeHtml(r.qr_token)}</div></td>
        <td>${renderStatusBadge(curSt)}</td>
        <td class="meta-muted">${escapeHtml(r.keterangan || "-")}</td>
        <td class="meta-muted">${escapeHtml(r.scanner_id || "-")}</td>
        <td>
          <select
            class="history-status-select"
            aria-label="Ubah status ${escapeHtml(r.player_name)}"
            data-token="${escapeHtml(r.qr_token)}"
            data-date="${escapeHtml(r.tanggal)}"
            data-session="${escapeHtml(r.sesi)}"
            data-prev="${escapeHtml(curSt)}"
          >
            <option value="Hadir" ${curSt === "Hadir" ? "selected" : ""}>Hadir</option>
            <option value="Izin" ${curSt === "Izin" ? "selected" : ""}>Izin</option>
            <option value="Sakit" ${curSt === "Sakit" ? "selected" : ""}>Sakit</option>
            <option value="Alfa" ${curSt === "Alfa" ? "selected" : ""}>Alfa</option>
          </select>
        </td>
        <td>${deleteCell}</td>
      </tr>
    `;
  }).join("");
}

document.getElementById("historyTableBody").addEventListener("click", async (e) => {
  const delBtn = e.target.closest(".btn-delete-log");
  if (!delBtn) return;

  const isArmed = delBtn.getAttribute("data-armed") === "true";
  if (!isArmed) {
    delBtn.setAttribute("data-armed", "true");
    delBtn.textContent = "Yakin?";
    delBtn.style.background = "#fef2f2";
    setTimeout(() => {
      if (document.body.contains(delBtn)) {
        delBtn.setAttribute("data-armed", "false");
        delBtn.textContent = "Hapus";
        delBtn.style.background = "";
      }
    }, 3500);
    return;
  }

  const historyStatus = document.getElementById("historyStatus");
  delBtn.disabled = true;
  delBtn.textContent = "Menghapus...";

  try {
    const result = await authPost({
      action: "delete_log",
      qr_token: delBtn.getAttribute("data-token"),
      tanggal: delBtn.getAttribute("data-date"),
      jam: delBtn.getAttribute("data-time"),
      session_id: delBtn.getAttribute("data-session")
    });
    if (result.ok) {
      historyStatus.textContent = result.message;
      await loadRiwayatAbsensi();
    } else {
      historyStatus.textContent = result.message || "Gagal menghapus baris riwayat.";
      delBtn.disabled = false;
      delBtn.textContent = "Hapus";
    }
  } catch (err) {
    historyStatus.textContent = "Error koneksi: " + err.message;
    delBtn.disabled = false;
    delBtn.textContent = "Hapus";
  }
});

document.getElementById("historyTableBody").addEventListener("change", async (e) => {
  const sel = e.target.closest(".history-status-select");
  if (!sel) return;

  const historyStatus = document.getElementById("historyStatus");
  const newStatus = sel.value;
  const prevStatus = sel.getAttribute("data-prev");
  const token = sel.getAttribute("data-token");
  const tanggal = sel.getAttribute("data-date");
  const sesi = sel.getAttribute("data-session");

  sel.disabled = true;
  historyStatus.textContent = `Memperbarui status ${token} menjadi ${newStatus}...`;

  try {
    const result = await authPost({
      action: "update_log_status",
      qr_token: token,
      tanggal: tanggal,
      session_id: sesi,
      new_status: newStatus
    });
    if (result.ok) {
      historyStatus.textContent = result.message;
      await loadRiwayatAbsensi();
    } else {
      historyStatus.textContent = result.message || "Gagal memperbarui status.";
      sel.value = prevStatus;
      sel.disabled = false;
    }
  } catch (err) {
    historyStatus.textContent = "Error koneksi: " + err.message;
    sel.value = prevStatus;
    sel.disabled = false;
  }
});

async function loadRiwayatAbsensi() {
  const historyStatus = document.getElementById("historyStatus");
  const tbody = document.getElementById("historyTableBody");
  const dateVal = document.getElementById("filterDate").value.trim();
  const monthVal = document.getElementById("filterHistoryMonth").value.trim();
  const sessionVal = document.getElementById("filterSession").value.trim();

  historyStatus.textContent = "Memuat riwayat dari database...";
  tbody.innerHTML = "";

  try {
    const params = { action: "history" };
    if (dateVal) params.date = dateVal;
    if (!dateVal && monthVal) params.month = monthVal;
    if (sessionVal) params.session = sessionVal;

    const result = await authGet(params);
    if (!result.ok) throw new Error(result.message || "Gagal mengambil riwayat");

    cachedHistoryRows = result.data || [];
    renderHistoryTable();
  } catch (err) {
    historyStatus.textContent = "Error: " + err.message;
  }
}

// Render Tabel Ringkasan Kehadiran (Mematuhi Toggle Coach & Ass. Coach)
function renderRekapTable() {
  const tbody = document.getElementById("rekapTableBody");
  const keyword = (document.getElementById("searchRekapInput").value || "").trim().toLowerCase();

  const activeRows = cachedRekapRows.filter(
    (r) => String(r.status || "active").trim().toLowerCase() === "active"
  );
  const eligibleRows = includeCoachesInAttendance
    ? activeRows
    : activeRows.filter((r) => !isCoachPosition(r.position));
  const kpiRows = eligibleRows.length > 0 ? eligibleRows : activeRows;

  const kpiActiveSquad = document.getElementById("kpiActiveSquad");
  const kpiSquadSub = document.getElementById("kpiSquadSub");
  const kpiAvgAttendance = document.getElementById("kpiAvgAttendance");
  const kpiTopPlayer = document.getElementById("kpiTopPlayer");
  const kpiTopPlayerSub = document.getElementById("kpiTopPlayerSub");

  if (kpiActiveSquad) kpiActiveSquad.textContent = String(kpiRows.length);
  if (kpiSquadSub) {
    kpiSquadSub.textContent = includeCoachesInAttendance
      ? "Termasuk staf pelatih"
      : "Pemain (tanpa pelatih)";
  }

  if (kpiRows.length > 0) {
    const avgPct = Math.round(
      kpiRows.reduce((sum, r) => sum + (Number(r.persentase) || 0), 0) / kpiRows.length
    );
    if (kpiAvgAttendance) kpiAvgAttendance.textContent = `${avgPct}%`;

    const sortedTop = [...kpiRows].sort(
      (a, b) => (Number(b.hadir) || 0) - (Number(a.hadir) || 0) || (Number(b.persentase) || 0) - (Number(a.persentase) || 0)
    );
    const best = sortedTop[0];
    if (best && (Number(best.hadir) || 0) > 0) {
      if (kpiTopPlayer) kpiTopPlayer.textContent = best.player_name;
      if (kpiTopPlayerSub) kpiTopPlayerSub.textContent = `${best.hadir}x Hadir (${best.persentase}%)`;
    } else {
      if (kpiTopPlayer) kpiTopPlayer.textContent = "-";
      if (kpiTopPlayerSub) kpiTopPlayerSub.textContent = "Belum ada catatan hadir";
    }
  } else {
    if (kpiAvgAttendance) kpiAvgAttendance.textContent = "0%";
    if (kpiTopPlayer) kpiTopPlayer.textContent = "-";
    if (kpiTopPlayerSub) kpiTopPlayerSub.textContent = "Belum ada data";
  }

  const filtered = cachedRekapRows.filter((r) => {
    if (!keyword) return true;
    return [r.player_name, r.position, r.qr_token]
      .some((field) => String(field || "").toLowerCase().includes(keyword));
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7">Data skuad tidak ditemukan.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((r) => {
    const pct = Math.min(100, Math.max(0, Number(r.persentase) || 0));
    const alfaCount = Number(r.alfa) || 0;
    const isExemptCoach = !includeCoachesInAttendance && isCoachPosition(r.position);

    const alfaWarningBadge = !isExemptCoach && alfaCount >= 3
      ? `<span class="alfa-warn-pill" title="Perhatian disiplin: Alfa 3x atau lebih">Peringatan Alfa</span>`
      : "";

    const ratioCell = isExemptCoach
      ? `<span class="meta-muted">Staf Pelatih (Opsional)</span>`
      : `<div class="ratio-wrap">
          <div class="ratio-bar"><div class="ratio-fill" style="width:${pct}%"></div></div>
          <span>${pct}%</span>
        </div>`;

    return `
      <tr>
        <td>
          <strong>${escapeHtml(r.player_name)}</strong>${alfaWarningBadge}
          <div class="meta-muted">${escapeHtml(r.qr_token)}</div>
        </td>
        <td>${r.position ? `<span class="pos-pill">${escapeHtml(r.position)}</span>` : "-"}</td>
        <td><strong style="color:#15803d;">${r.hadir ?? 0}</strong></td>
        <td><strong style="color:#1d4ed8;">${r.izin ?? 0}</strong></td>
        <td><strong style="color:#b45309;">${r.sakit ?? 0}</strong></td>
        <td><strong style="color:#b91c1c;">${alfaCount}</strong></td>
        <td>${ratioCell}</td>
      </tr>
    `;
  }).join("");
}

async function loadRekapKehadiran() {
  const summaryEl = document.getElementById("rekapSummary");
  const kpiTotalSessions = document.getElementById("kpiTotalSessions");
  const tbody = document.getElementById("rekapTableBody");
  const monthVal = document.getElementById("rekapMonthInput").value.trim();

  summaryEl.textContent = "Memuat...";
  tbody.innerHTML = "";

  try {
    const params = { action: "rekap" };
    if (monthVal) params.month = monthVal;

    const result = await authGet(params);
    if (!result.ok) throw new Error(result.message || "Gagal memuat ringkasan");

    if (typeof result.include_coaches === "boolean") {
      updateCoachToggleUi(result.include_coaches);
    }

    cachedRekapRows = result.data || [];
    const totalSesi = result.total_sessions || 0;
    summaryEl.textContent = `Total sesi: ${totalSesi}`;
    if (kpiTotalSessions) kpiTotalSessions.textContent = String(totalSesi);
    renderRekapTable();
  } catch (err) {
    summaryEl.textContent = "Error: " + err.message;
  }
}

// Salin Laporan Riwayat Terfilter ke Format WhatsApp
const btnCopyWaHistory = document.getElementById("btnCopyWaHistory");
if (btnCopyWaHistory) {
  btnCopyWaHistory.addEventListener("click", async () => {
    const historyStatus = document.getElementById("historyStatus");
    const keyword = (document.getElementById("searchHistoryInput").value || "").trim().toLowerCase();
    const statusFilter = (document.getElementById("filterAttStatus").value || "").trim().toLowerCase();

    const rowsToCopy = cachedHistoryRows.filter((r) => {
      const rowStatus = String(r.status_kehadiran || "Hadir").toLowerCase();
      if (statusFilter && rowStatus !== statusFilter) return false;
      if (!keyword) return true;
      return [r.player_name, r.keterangan, r.qr_token, r.sesi, rowStatus]
        .some((f) => String(f || "").toLowerCase().includes(keyword));
    });

    if (rowsToCopy.length === 0) {
      historyStatus.textContent = "Tidak ada data riwayat untuk disalin ke WhatsApp.";
      return;
    }

    const groups = { Hadir: [], Izin: [], Sakit: [], Alfa: [] };
    rowsToCopy.forEach((r) => {
      const st = String(r.status_kehadiran || "Hadir").trim();
      const key = groups[st] ? st : "Hadir";
      const notePart = r.keterangan && r.keterangan !== "Scan QR" ? ` _(${r.keterangan})_` : "";
      groups[key].push(`• ${r.player_name}${notePart}`);
    });

    const dateLabel = document.getElementById("filterDate").value.trim() || rowsToCopy[0].tanggal || "-";
    const sessionLabel = document.getElementById("filterSession").value.trim() || rowsToCopy[0].sesi || "Semua Sesi";

    const lines = [
      `*LAPORAN PRESENSI FUTSAL ITDA*`,
      `Tanggal: ${dateLabel}`,
      `Sesi: ${sessionLabel}`,
      ``
    ];

    ["Hadir", "Izin", "Sakit", "Alfa"].forEach((st) => {
      if (groups[st].length > 0) {
        lines.push(`*${st.toUpperCase()} (${groups[st].length}):*`);
        lines.push(...groups[st]);
        lines.push(``);
      }
    });

    lines.push(`Total Tercatat: ${rowsToCopy.length} anggota`);
    const waText = lines.join("\n").trim();

    try {
      await navigator.clipboard.writeText(waText);
      const origText = btnCopyWaHistory.textContent;
      btnCopyWaHistory.textContent = "Tersalin ke Clipboard!";
      historyStatus.textContent = "Rekap WhatsApp berhasil disalin—siap ditempel ke grup tim.";
      setTimeout(() => {
        btnCopyWaHistory.textContent = origText;
      }, 2200);
    } catch (err) {
      historyStatus.textContent = "Gagal menyalin otomatis. Pastikan izin clipboard browser aktif.";
    }
  });
}

// Export ke CSV
function downloadCsvFile(filename, headers, rows) {
  const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
  const csvContent = [
    headers.map(escapeCsv).join(","),
    ...rows.map((row) => row.map(escapeCsv).join(","))
  ].join("\r\n");

  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

document.getElementById("btnExportHistoryCsv").addEventListener("click", () => {
  if (!cachedHistoryRows.length) return;
  const rows = cachedHistoryRows.map((r) => [
    r.tanggal, r.jam, r.sesi, r.player_name, r.status_kehadiran || "Hadir", r.keterangan || "-", r.scanner_id || "-", r.qr_token
  ]);
  downloadCsvFile("riwayat_absensi_futsal_itda.csv", ["Tanggal", "Jam", "Sesi", "Nama", "Status", "Keterangan", "Pengurus", "Token"], rows);
});

document.getElementById("btnExportRekapCsv").addEventListener("click", () => {
  if (!cachedRekapRows.length) return;
  const rows = cachedRekapRows.map((r) => [
    r.qr_token, r.player_name, r.position, r.hadir ?? 0, r.izin ?? 0, r.sakit ?? 0, r.alfa ?? 0, `${r.persentase}%`
  ]);
  downloadCsvFile("ringkasan_kehadiran_futsal_itda.csv", ["Token", "Nama", "Posisi", "Hadir", "Izin", "Sakit", "Alfa", "Rasio"], rows);
});

document.getElementById("btnLoadHistory").addEventListener("click", loadRiwayatAbsensi);
document.getElementById("btnLoadRekap").addEventListener("click", loadRekapKehadiran);
document.getElementById("searchHistoryInput").addEventListener("input", debounce(renderHistoryTable, 150));
document.getElementById("filterAttStatus").addEventListener("change", renderHistoryTable);
document.getElementById("searchRekapInput").addEventListener("input", debounce(renderRekapTable, 150));

document.getElementById("filterDate").addEventListener("change", (e) => {
  if (e.target.value) document.getElementById("filterHistoryMonth").value = "";
});
document.getElementById("filterHistoryMonth").addEventListener("change", (e) => {
  if (e.target.value) document.getElementById("filterDate").value = "";
});

// ==========================================
// 9. INISIALISASI SESI SAAT HALAMAN DIBUKA
// ==========================================
(async function initAppAuth() {
  const stored = getStoredAuth();
  if (!stored) {
    lockApplication();
    return;
  }

  unlockApplication(stored);

  try {
    const check = await authGet({ action: "verify_session" });
    if (check.ok && check.user) {
      unlockApplication(
        {
          session_token: stored.session_token,
          user: check.user
        },
        check.include_coaches
      );
    }
  } catch (e) {
    // Tetap pertahankan sesi lokal jika gangguan jaringan sementara
  }
})();