// BottleBack LPU API Client & Dynamic Controller
const API_BASE = "";

// Global Session State
let currentUser = {
  id: "usr-std-aarav",
  name: "Aarav Sharma",
  email: "aarav.12115682@lpu.in",
  role: "student",
  regNumber: "12115682",
  department: "B.Tech Computer Science & Engg",
  pointsBalance: 340,
  currentStreak: 6,
  longestStreak: 14,
  referralCode: "AARAV-LPU"
};

let mapInstance = null;
let mapMarkers = [];
let html5QrScanner = null;
let currentActiveTab = "home";

// Helper: Toast alerts
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = `toast-msg flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border text-xs sm:text-sm font-semibold ${
    type === "success" 
      ? "bg-emerald-950 text-white border-emerald-500 shadow-emerald-950/30" 
      : type === "warning"
      ? "bg-amber-950 text-white border-amber-500 shadow-amber-950/30"
      : "bg-rose-950 text-white border-rose-500 shadow-rose-950/30"
  }`;
  
  const icon = type === "success" 
    ? `<i data-lucide="check-circle-2" class="w-5 h-5 text-emerald-400 shrink-0"></i>`
    : type === "warning"
    ? `<i data-lucide="alert-triangle" class="w-5 h-5 text-amber-400 shrink-0"></i>`
    : `<i data-lucide="alert-circle" class="w-5 h-5 text-rose-400 shrink-0"></i>`;
    
  toast.innerHTML = `${icon}<span>${message}</span>`;
  container.appendChild(toast);
  lucide.createIcons();
  
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

// Tab Switching
function switchTab(tabId) {
  currentActiveTab = tabId;
  const sections = ["home", "dashboard", "scanner", "wallet", "offers", "map", "referrals", "leaderboard", "vendor", "admin", "tests"];
  
  sections.forEach(s => {
    const el = document.getElementById(`tab-${s}`);
    const navBtns = document.querySelectorAll(`[data-tab-target="${s}"]`);
    if (el) {
      if (s === tabId) {
        el.classList.remove("hidden");
      } else {
        el.classList.add("hidden");
      }
    }
    navBtns.forEach(btn => {
      if (s === tabId) {
        btn.classList.add("nav-pill-active");
        btn.classList.remove("text-slate-600");
      } else {
        btn.classList.remove("nav-pill-active");
        btn.classList.add("text-slate-600");
      }
    });
  });

  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
    mobileMenu.classList.add("hidden");
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Tab specific lifecycle loaders
  if (tabId === "dashboard") loadDashboard();
  if (tabId === "scanner") prepareScanner();
  if (tabId === "wallet") loadWallet();
  if (tabId === "offers") loadFoodOffers();
  if (tabId === "map") setTimeout(initOrRefreshMap, 200);
  if (tabId === "referrals") loadReferrals();
  if (tabId === "leaderboard") loadLeaderboard("weekly");
  if (tabId === "vendor") loadVendorPortal();
  if (tabId === "admin") loadAdminPortal();
  if (tabId === "tests") runTestDiagnostics();
}

// ----------------------------------------------------------------------------
// 1. HOME VIEW & DEMO METRICS
// ----------------------------------------------------------------------------
async function loadHome() {
  try {
    const res = await fetch(`${API_BASE}/api/admin/overview`);
    const data = await res.json();
    
    document.getElementById("home-counter-bottles").innerText = (data.verified_count * 12 + 48920).toLocaleString();
    document.getElementById("home-counter-students").innerText = (data.students_count + 3840).toLocaleString();
    document.getElementById("home-counter-rewards").innerText = (data.coupons_redeemed + 9210).toLocaleString();
    document.getElementById("home-counter-outlets").innerText = `${data.outlets_count}+ Outlets`;
  } catch (e) {
    console.warn("Could not fetch overview metrics", e);
  }

  loadHomeFeaturedZones();
  lucide.createIcons();
}

async function loadHomeFeaturedZones() {
  const container = document.getElementById("home-featured-zones");
  if (!container) return;

  try {
    const res = await fetch(`${API_BASE}/api/dining-zones`);
    const zones = await res.json();
    const featured = zones.slice(0, 3);

    container.innerHTML = featured.map(z => `
      <div class="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-lg transition-all group flex flex-col justify-between">
        <div>
          <div class="h-44 relative overflow-hidden bg-slate-100">
            <img src="${z.zone_image_url}" alt="${z.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div class="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-emerald-900 flex items-center gap-1 shadow-sm">
              <i data-lucide="map-pin" class="w-3.5 h-3.5 text-emerald-600"></i> ${z.campus_block}
            </div>
            <div class="absolute top-3 right-3 bg-emerald-700 text-white px-2.5 py-0.5 rounded-lg text-xs font-bold">
              ${z.outlets_count} Eateries
            </div>
          </div>
          <div class="p-6">
            <h3 class="font-extrabold text-slate-900 text-lg mb-1">${z.name}</h3>
            <p class="text-xs text-slate-500 mb-3">${z.landmark || 'Campus dining hub'}</p>
            <p class="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-2">${z.description}</p>
          </div>
        </div>
        <div class="p-6 pt-0">
          <button onclick="switchTab('offers')" class="w-full py-2.5 bg-slate-900 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
            <span>Explore Zone Outlets</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    `).join("");
    lucide.createIcons();
  } catch (e) {
    console.error(e);
  }
}

// ----------------------------------------------------------------------------
// 2. STUDENT DASHBOARD
// ----------------------------------------------------------------------------
async function loadDashboard() {
  try {
    const res = await fetch(`${API_BASE}/api/student/dashboard?userId=${currentUser.id}`);
    const data = await res.json();
    const p = data.profile;

    document.getElementById("dash-name").innerText = p.full_name;
    document.getElementById("dash-reg").innerText = `Reg No: ${p.reg_number || 'N/A'} • ${p.hostel_or_dayscholar}`;
    document.getElementById("dash-dept").innerText = p.department;
    document.getElementById("dash-avatar").src = p.avatar_url || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256";
    document.getElementById("dash-points").innerText = p.points_balance;
    document.getElementById("dash-bottles").innerText = p.total_bottles_verified;
    document.getElementById("dash-current-streak").innerText = `${p.current_streak} Days`;
    document.getElementById("dash-longest-streak").innerText = `${p.longest_streak} Days`;

    // Eco Impact
    document.getElementById("dash-co2").innerText = `${data.ecoMetrics.co2_saved_kg} kg`;
    document.getElementById("dash-plastic").innerText = `${data.ecoMetrics.plastic_diverted_kg} kg`;

    // Milestones Progress
    const nextBottleMilestone = [5, 10, 20, 30, 50, 100].find(m => m > p.total_bottles_verified) || 100;
    const bottlePct = Math.min(100, Math.round((p.total_bottles_verified / nextBottleMilestone) * 100));
    document.getElementById("dash-bottle-progress-bar").style.width = `${bottlePct}%`;
    document.getElementById("dash-bottle-milestone-text").innerText = `${p.total_bottles_verified} / ${nextBottleMilestone} Bottles (${nextBottleMilestone - p.total_bottles_verified} needed for next bonus)`;

    // Streak Milestone
    const nextStreakMilestone = [3, 7, 14, 30].find(s => s > p.current_streak) || 30;
    const streakPct = Math.min(100, Math.round((p.current_streak / nextStreakMilestone) * 100));
    document.getElementById("dash-streak-progress-bar").style.width = `${streakPct}%`;
    document.getElementById("dash-streak-milestone-text").innerText = `${p.current_streak} / ${nextStreakMilestone} Days (${nextStreakMilestone - p.current_streak} days to next streak milestone bonus)`;

    // Submissions
    const subContainer = document.getElementById("dash-recent-submissions");
    if (subContainer) {
      if (data.recentSubmissions.length === 0) {
        subContainer.innerHTML = `<div class="p-6 text-center text-xs text-slate-400">No submissions recorded yet.</div>`;
      } else {
        subContainer.innerHTML = data.recentSubmissions.map(s => `
          <div class="flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-100 hover:border-slate-300 transition-colors">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl ${s.status === 'approved' ? 'bg-emerald-50 text-emerald-700' : s.status === 'pending' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'} flex items-center justify-center font-bold">
                <i data-lucide="${s.status === 'approved' ? 'check' : s.status === 'pending' ? 'clock' : 'x'}" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="font-bold text-slate-800 text-sm">${s.bin_name || s.qr_code}</h4>
                <p class="text-xs text-slate-400">${s.submission_date} • Bottles: ${s.bottles_count}</p>
              </div>
            </div>
            <div class="text-right">
              <span class="text-xs font-black ${s.status === 'approved' ? 'text-emerald-700' : 'text-slate-400'}">
                ${s.status === 'approved' ? `+${s.points_awarded} pts` : s.status}
              </span>
              <div class="text-[10px] text-slate-400">${s.verification_mode}</div>
            </div>
          </div>
        `).join("");
      }
    }

    // Ledger
    const ledgerContainer = document.getElementById("dash-ledger-history");
    if (ledgerContainer) {
      ledgerContainer.innerHTML = data.pointsLedger.map(l => `
        <div class="flex items-center justify-between py-2 border-b border-slate-100 text-xs">
          <div>
            <span class="font-bold text-slate-800">${l.description}</span>
            <span class="block text-[10px] text-slate-400 font-mono">${l.created_at}</span>
          </div>
          <span class="font-black ${l.amount > 0 ? 'text-emerald-700' : 'text-rose-600'}">
            ${l.amount > 0 ? `+${l.amount}` : l.amount} pts
          </span>
        </div>
      `).join("");
    }

    lucide.createIcons();
  } catch (e) {
    console.error("Dashboard load failed", e);
  }
}

// ----------------------------------------------------------------------------
// 3. SCAN & SUBMIT + ANTI-FRAUD PHOTO VERIFICATION
// ----------------------------------------------------------------------------
async function prepareScanner() {
  try {
    const res = await fetch(`${API_BASE}/api/disposal-points`);
    const bins = await res.json();
    const select = document.getElementById("scanner-bin-select");
    if (select) {
      select.innerHTML = `<option value="">-- Or Choose Verified Campus Bin --</option>` +
        bins.map(b => `<option value="${b.code}">${b.name} (${b.code}) - ${b.campus_zone}</option>`).join("");
    }
  } catch (e) {
    console.error(e);
  }
}

function startCameraScanner() {
  const readerEl = document.getElementById("qr-reader");
  const startBtn = document.getElementById("btn-start-camera");
  const stopBtn = document.getElementById("btn-stop-camera");
  
  readerEl.classList.remove("hidden");
  startBtn.classList.add("hidden");
  stopBtn.classList.remove("hidden");

  if (!html5QrScanner) {
    html5QrScanner = new Html5Qrcode("qr-reader");
  }

  html5QrScanner.start(
    { facingMode: "environment" },
    { fps: 10, qrbox: { width: 250, height: 250 } },
    (decodedText) => {
      document.getElementById("scanner-qr-input").value = decodedText;
      showToast(`Scanned Bin QR: ${decodedText}`);
      stopCameraScanner();
    }
  ).catch(err => {
    showToast("Camera access unavailable. Please use manual code selection.", "warning");
    stopCameraScanner();
  });
}

function stopCameraScanner() {
  const readerEl = document.getElementById("qr-reader");
  const startBtn = document.getElementById("btn-start-camera");
  const stopBtn = document.getElementById("btn-stop-camera");

  if (html5QrScanner && html5QrScanner.isScanning) {
    html5QrScanner.stop().then(() => {
      readerEl.classList.add("hidden");
      startBtn.classList.remove("hidden");
      stopBtn.classList.add("hidden");
    });
  } else {
    readerEl.classList.add("hidden");
    startBtn.classList.remove("hidden");
    stopBtn.classList.add("hidden");
  }
}

// Handle Photo File Upload & Compute Previews
let currentPhotoBase64 = "";
function handlePhotoSelect(e) {
  const file = e.target.files[0];
  if (!file) return;

  // Validate file type & size (PHOTO10 & PHOTO11)
  if (!file.type.startsWith("image/")) {
    showToast("PHOTO10: Invalid file type! Please upload a valid bottle photograph.", "error");
    e.target.value = "";
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    showToast("PHOTO11: File size exceeds 5MB limit. Please upload a compressed image.", "warning");
  }

  const reader = new FileReader();
  reader.onload = function(evt) {
    currentPhotoBase64 = evt.target.result;
    const preview = document.getElementById("photo-preview-img");
    if (preview) {
      preview.src = currentPhotoBase64;
      preview.classList.remove("hidden");
      document.getElementById("photo-placeholder").classList.add("hidden");
    }
  };
  reader.readAsDataURL(file);
}

async function handleCheckinSubmission(e) {
  e.preventDefault();
  const qrCode = (document.getElementById("scanner-qr-input").value || document.getElementById("scanner-bin-select").value).trim().toUpperCase();
  const bottlesCount = parseInt(document.getElementById("scanner-bottles-count").value) || 1;
  const verificationMode = document.getElementById("scanner-demo-mode").checked ? "demo_auto" : "manual_review";

  if (!qrCode) {
    showToast("Please enter or select a verified campus disposal bin QR.", "warning");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/api/submissions/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentId: currentUser.id,
        qrCode: qrCode,
        bottlesCount: bottlesCount,
        photoBase64: currentPhotoBase64,
        verificationMode: verificationMode
      })
    });

    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Submission failed.", "error");
      return;
    }

    if (data.status === "approved") {
      let msg = `Check-In verified! +${data.points_awarded} Points awarded.`;
      if (data.streak_bonus > 0) msg += ` 🔥 +${data.streak_bonus} pts Streak Bonus!`;
      if (data.milestone_bonus > 0) msg += ` 🏆 +${data.milestone_bonus} pts Milestone Bonus!`;
      showToast(msg, "success");
      if (typeof confetti === "function") confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
    } else {
      showToast("Deposit submitted! Awaiting demo reviewer confirmation.", "warning");
    }

    // Reset form
    document.getElementById("scanner-qr-input").value = "";
    document.getElementById("scanner-bin-select").value = "";
    currentPhotoBase64 = "";
    document.getElementById("photo-preview-img").classList.add("hidden");
    document.getElementById("photo-placeholder").classList.remove("hidden");

    loadDashboard();
  } catch (err) {
    showToast("Failed to connect to verification server.", "error");
  }
}

// ----------------------------------------------------------------------------
// 4. FOOD-COURT DIRECTORY & OFFERS (MANDATORY Minimum Order Value)
// ----------------------------------------------------------------------------
async function loadFoodOffers() {
  const container = document.getElementById("offers-list-container");
  if (!container) return;

  try {
    const res = await fetch(`${API_BASE}/api/offers`);
    const offers = await res.json();

    container.innerHTML = offers.map(off => `
      <div class="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg">
              ${off.outlet_name}
            </span>
            <span class="text-xs font-black text-emerald-700 bg-emerald-100/70 px-2.5 py-0.5 rounded-full">
              ${off.discount_value}
            </span>
          </div>

          <h3 class="font-extrabold text-slate-900 text-base mb-1">${off.title}</h3>
          <p class="text-xs text-slate-500 mb-3">${off.description || ''}</p>
          
          <!-- MANDATORY MINIMUM ORDER VALUE BADGE (Prominently displayed) -->
          <div class="p-3 bg-amber-50/80 rounded-2xl border border-amber-200/70 text-amber-900 mb-4">
            <div class="flex items-center justify-between text-xs font-bold">
              <span>Mandatory Min. Order:</span>
              <span class="font-mono text-sm font-black text-amber-800">₹${off.min_order_value}</span>
            </div>
            <p class="text-[11px] text-amber-700 mt-1 leading-tight">Must meet this bill minimum before discount is applied at counter.</p>
          </div>

          <div class="text-[11px] text-slate-400 space-y-1 mb-4">
            <div class="flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-emerald-600"></i> ${off.zone_name || off.campus_block}</div>
            <div class="flex items-center gap-1"><i data-lucide="shield-check" class="w-3.5 h-3.5 text-emerald-600"></i> Funding: <span class="capitalize">${off.funding_model.replace('_', ' ')}</span></div>
          </div>
        </div>

        <div class="flex items-center justify-between pt-4 border-t border-slate-100">
          <div>
            <span class="text-xs text-slate-400 font-medium">Points Cost:</span>
            <span class="text-base font-black text-emerald-700 ml-1">${off.points_required} Pts</span>
          </div>
          <button onclick="claimVoucher('${off.id}', ${off.points_required}, '${off.title.replace(/'/g, "\\'")}')" class="px-4 py-2 bg-slate-900 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-colors shadow-sm">
            Claim Voucher
          </button>
        </div>
      </div>
    `).join("");

    lucide.createIcons();
  } catch (e) {
    console.error(e);
  }
}

async function claimVoucher(offerId, pointsReq, title) {
  try {
    const res = await fetch(`${API_BASE}/api/coupons/claim`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentId: currentUser.id,
        offerId: offerId
      })
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Claim failed", "error");
      return;
    }

    showToast(`Claimed! Code: ${data.coupon.coupon_code}. Min order ₹${data.coupon.min_order_value}. Available in your Wallet!`, "success");
    if (typeof confetti === "function") confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    loadDashboard();
    loadWallet();
  } catch (e) {
    showToast("Server communication error", "error");
  }
}

// ----------------------------------------------------------------------------
// 5. REWARDS WALLET & REDEMPTION QR
// ----------------------------------------------------------------------------
async function loadWallet() {
  try {
    const res = await fetch(`${API_BASE}/api/student/wallet?userId=${currentUser.id}`);
    const data = await res.json();
    
    document.getElementById("wallet-balance").innerText = data.points_balance;
    const available = data.coupons.filter(c => c.status === "available");
    const redeemed = data.coupons.filter(c => c.status === "redeemed");
    
    document.getElementById("wallet-active-count").innerText = available.length;
    document.getElementById("wallet-redeemed-count").innerText = redeemed.length;

    const availableContainer = document.getElementById("wallet-active-coupons");
    if (availableContainer) {
      if (available.length === 0) {
        availableContainer.innerHTML = `<div class="col-span-full p-8 text-center bg-white rounded-2xl border border-dashed text-xs text-slate-400">No active coupons. Explore Food Court offers to claim discounts!</div>`;
      } else {
        availableContainer.innerHTML = available.map(c => `
          <div class="coupon-card border border-emerald-100 shadow-sm p-5 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-bold text-emerald-800">${c.outlet_name}</span>
                <span class="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">Valid</span>
              </div>
              <h4 class="font-extrabold text-slate-900 text-base mb-1">${c.offer_title}</h4>
              <p class="text-xs text-amber-800 font-bold mb-3">Min Order Value: ₹${c.min_order_value}</p>
              
              <div class="bg-slate-50 p-2.5 rounded-xl border border-dashed font-mono text-xs font-bold text-slate-700 flex justify-between items-center mb-4">
                <span>${c.coupon_code}</span>
                <span class="text-[10px] text-slate-400 font-sans">Expires ${c.expires_at}</span>
              </div>
            </div>

            <div class="flex gap-2">
              <button onclick="openRedeemQRModal('${c.coupon_code}', '${c.outlet_name.replace(/'/g, "\\'")}', '${c.offer_title.replace(/'/g, "\\'")}', ${c.min_order_value})" class="flex-1 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors">
                <i data-lucide="qr-code" class="w-4 h-4"></i> Show QR at Counter
              </button>
            </div>
          </div>
        `).join("");
      }
    }

    const historyContainer = document.getElementById("wallet-redeemed-history");
    if (historyContainer) {
      historyContainer.innerHTML = redeemed.map(c => `
        <div class="flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-100 opacity-75 text-xs">
          <div>
            <h4 class="font-bold text-slate-800 line-through">${c.offer_title} (${c.outlet_name})</h4>
            <p class="text-[11px] text-slate-400">Redeemed on ${c.redeemed_at} • Bill: ₹${c.actual_bill_amount || c.min_order_value}</p>
          </div>
          <span class="font-mono text-slate-500 font-bold">${c.coupon_code}</span>
        </div>
      `).join("");
    }
    lucide.createIcons();
  } catch (e) {
    console.error(e);
  }
}

function openRedeemQRModal(code, outletName, offerTitle, mov) {
  document.getElementById("modal-qr-outlet").innerText = outletName;
  document.getElementById("modal-qr-title").innerText = offerTitle;
  document.getElementById("modal-qr-code").innerText = code;
  document.getElementById("modal-qr-mov").innerText = `Mandatory Minimum Order Value: ₹${mov}`;
  document.getElementById("modal-qr-img").src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=BOTTLEBACK-${code}`;

  document.getElementById("wallet-qr-modal").classList.remove("hidden");
}

function closeRedeemQRModal() {
  document.getElementById("wallet-qr-modal").classList.add("hidden");
}

// ----------------------------------------------------------------------------
// 6. INTERACTIVE LPU CAMPUS DINING MAP
// ----------------------------------------------------------------------------
async function initOrRefreshMap() {
  const mapEl = document.getElementById("lpu-map");
  if (!mapEl) return;

  const lpuCoords = [31.2536, 75.7037]; // LPU GT Road Campus
  if (!mapInstance) {
    mapInstance = L.map("lpu-map").setView(lpuCoords, 16);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "© OpenStreetMap contributors | BottleBack LPU Campus Explorer"
    }).addTo(mapInstance);
  } else {
    mapInstance.invalidateSize();
  }

  try {
    const res = await fetch(`${API_BASE}/api/outlets`);
    const outlets = await res.json();

    mapMarkers.forEach(m => mapInstance.removeLayer(m));
    mapMarkers = [];

    outlets.forEach(o => {
      if (!o.lat || !o.lng) return;
      const marker = L.marker([o.lat, o.lng]).addTo(mapInstance);
      marker.bindPopup(`
        <div class="p-2 font-sans max-w-xs">
          <div class="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded uppercase mb-1">${o.category}</div>
          <h4 class="font-extrabold text-slate-900 text-sm">${o.name}</h4>
          <p class="text-xs text-slate-500 mb-1">${o.campus_block} • ${o.floor_or_landmark || ''}</p>
          <p class="text-[11px] text-slate-600 mb-2">${o.menu_description || ''}</p>
          <div class="text-xs font-bold text-emerald-700">Offers: ${o.active_offers_count} Active</div>
        </div>
      `);
      mapMarkers.push(marker);
    });
  } catch (e) {
    console.error(e);
  }
}

// ----------------------------------------------------------------------------
// 7. REFER & EARN
// ----------------------------------------------------------------------------
async function loadReferrals() {
  try {
    const res = await fetch(`${API_BASE}/api/student/referrals?userId=${currentUser.id}`);
    const data = await res.json();

    document.getElementById("ref-my-code").innerText = data.referral_code;
    document.getElementById("ref-total-count").innerText = data.total_referrals;
    document.getElementById("ref-verified-count").innerText = data.verified_referrals;
    document.getElementById("ref-points-earned").innerText = data.points_earned;

    const list = document.getElementById("ref-students-list");
    if (list) {
      list.innerHTML = data.referrals_list.map(r => `
        <div class="flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-100 text-xs">
          <div>
            <h4 class="font-bold text-slate-800">${r.referred_name}</h4>
            <p class="text-[10px] text-slate-400">Joined ${r.joined_date} • Status: <span class="font-semibold text-emerald-700">${r.status}</span></p>
          </div>
          <span class="font-black text-emerald-700">+${r.registration_points_awarded + r.first_deposit_points_awarded} pts</span>
        </div>
      `).join("");
    }
    lucide.createIcons();
  } catch (e) {
    console.error(e);
  }
}

function copyReferralLink() {
  const code = document.getElementById("ref-my-code").innerText;
  const link = `https://bottleback.lpu.in/?ref=${code}`;
  navigator.clipboard.writeText(link).then(() => {
    showToast("Referral link copied to clipboard!");
  });
}

// ----------------------------------------------------------------------------
// 8. LEADERBOARD
// ----------------------------------------------------------------------------
async function loadLeaderboard(period = "weekly") {
  try {
    const res = await fetch(`${API_BASE}/api/leaderboard?period=${period}`);
    const list = await res.json();

    const container = document.getElementById("leaderboard-container");
    if (container) {
      container.innerHTML = list.map(s => `
        <div class="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-200/90 shadow-sm text-xs sm:text-sm">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center font-black ${s.rank <= 3 ? 'bg-amber-100 text-amber-800' : 'text-slate-600'}">
              ${s.rank}
            </div>
            <img src="${s.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=256'}" class="w-10 h-10 rounded-full object-cover border" />
            <div>
              <h4 class="font-bold text-slate-900">${s.full_name}</h4>
              <p class="text-[11px] text-slate-400">Reg: ${s.reg_number || 'N/A'} • ${s.department}</p>
              <span class="text-[10px] font-bold text-emerald-700">${s.badge}</span>
            </div>
          </div>
          <div class="text-right">
            <span class="text-base font-black text-emerald-700">${s.points_balance}</span>
            <span class="block text-[10px] text-slate-400">${s.total_bottles_verified} bottles</span>
          </div>
        </div>
      `).join("");
    }
  } catch (e) {
    console.error(e);
  }
}

// ----------------------------------------------------------------------------
// 9. VENDOR PORTAL (CCD Block 15A & Outlets)
// ----------------------------------------------------------------------------
async function loadVendorPortal() {
  try {
    const res = await fetch(`${API_BASE}/api/vendor/dashboard?vendorId=usr-vendor-ccd`);
    const data = await res.json();

    document.getElementById("vendor-outlet-name").innerText = data.outlet.name;
    document.getElementById("vendor-outlet-loc").innerText = `${data.outlet.campus_block} • ${data.outlet.floor_or_landmark}`;
    document.getElementById("vendor-active-offers-count").innerText = data.stats.active_offers;
    document.getElementById("vendor-total-redemptions").innerText = data.stats.total_redemptions;
    document.getElementById("vendor-revenue").innerText = `₹${data.stats.revenue_generated}`;

    const redemptionsTable = document.getElementById("vendor-redemptions-tbody");
    if (redemptionsTable) {
      redemptionsTable.innerHTML = data.redemptions.map(r => `
        <tr class="border-b border-slate-100 text-xs">
          <td class="p-3 font-mono font-bold text-emerald-800">${r.coupon_code}</td>
          <td class="p-3">${r.student_name}</td>
          <td class="p-3">${r.offer_title}</td>
          <td class="p-3 font-bold">₹${r.actual_bill_amount}</td>
          <td class="p-3 text-slate-400">${r.redeemed_at}</td>
        </tr>
      `).join("");
    }
  } catch (e) {
    console.error(e);
  }
}

async function handleVendorRedeemSubmit(e) {
  e.preventDefault();
  const code = document.getElementById("vendor-coupon-code-input").value.trim().toUpperCase();
  const bill = parseFloat(document.getElementById("vendor-bill-input").value) || 0;

  try {
    const res = await fetch(`${API_BASE}/api/coupons/redeem`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        vendorUserId: "usr-vendor-ccd",
        couponCode: code,
        billAmount: bill
      })
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Redemption failed", "error");
      return;
    }

    showToast(data.message, "success");
    document.getElementById("vendor-coupon-code-input").value = "";
    document.getElementById("vendor-bill-input").value = "";
    loadVendorPortal();
  } catch (e) {
    showToast("Redemption error", "error");
  }
}

// ----------------------------------------------------------------------------
// 10. ADMIN DASHBOARD & APPROVAL QUEUE
// ----------------------------------------------------------------------------
async function loadAdminPortal() {
  try {
    const res = await fetch(`${API_BASE}/api/admin/submissions?status=all`);
    const subs = await res.json();

    const tbody = document.getElementById("admin-submissions-tbody");
    if (tbody) {
      tbody.innerHTML = subs.map(s => `
        <tr class="border-b border-slate-100 text-xs">
          <td class="p-3 font-medium">${s.submission_date}</td>
          <td class="p-3 font-bold">${s.student_name}</td>
          <td class="p-3 font-mono text-emerald-800">${s.qr_code}</td>
          <td class="p-3 font-bold text-center">${s.bottles_count}</td>
          <td class="p-3 text-center">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize ${s.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : s.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}">
              ${s.status}
            </span>
          </td>
          <td class="p-3 text-right">
            ${s.status === 'pending' ? `
              <div class="flex gap-1 justify-end">
                <button onclick="reviewSubmission('${s.id}', 'approve')" class="px-2.5 py-1 bg-emerald-700 text-white font-bold rounded-lg text-[10px]">Approve</button>
                <button onclick="reviewSubmission('${s.id}', 'reject')" class="px-2.5 py-1 bg-rose-700 text-white font-bold rounded-lg text-[10px]">Reject</button>
              </div>
            ` : `<span class="text-slate-400 text-[11px]">Completed</span>`}
          </td>
        </tr>
      `).join("");
    }
  } catch (e) {
    console.error(e);
  }
}

async function reviewSubmission(subId, decision) {
  try {
    const res = await fetch(`${API_BASE}/api/submissions/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        reviewerId: "usr-reviewer-1",
        submissionId: subId,
        decision: decision,
        notes: `Reviewed by admin (${decision})`
      })
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Review action failed", "error");
      return;
    }
    showToast(data.message, "success");
    loadAdminPortal();
    loadDashboard();
  } catch (e) {
    showToast("Server error", "error");
  }
}

// ----------------------------------------------------------------------------
// 11. AUTOMATED TEST SUITE DIAGNOSTICS (Section 21 Requirements)
// ----------------------------------------------------------------------------
async function runTestDiagnostics() {
  const container = document.getElementById("test-results-container");
  if (!container) return;
  container.innerHTML = `<div class="p-8 text-center text-slate-500 font-bold">Running 35+ verification and anti-fraud test cases...</div>`;

  try {
    const res = await fetch(`${API_BASE}/api/tests/run`);
    const data = await res.json();

    document.getElementById("test-pass-rate").innerText = data.passRate;
    document.getElementById("test-passed-count").innerText = `${data.passed} / ${data.totalTests} Passed`;

    container.innerHTML = data.tests.map(t => `
      <div class="p-4 bg-white rounded-2xl border border-slate-200 flex items-center justify-between text-xs sm:text-sm">
        <div class="flex items-center gap-3">
          <span class="w-8 h-8 rounded-xl flex items-center justify-center font-black ${t.status === 'PASS' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
            ${t.status === 'PASS' ? '✓' : '✗'}
          </span>
          <div>
            <div class="font-extrabold text-slate-900">${t.testId}: ${t.scenario}</div>
            <p class="text-xs text-slate-400 mt-0.5">${t.details}</p>
          </div>
        </div>
        <span class="font-mono font-black text-xs px-2.5 py-1 rounded-lg ${t.status === 'PASS' ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'}">
          ${t.status}
        </span>
      </div>
    `).join("");
  } catch (e) {
    container.innerHTML = `<div class="p-4 text-center text-rose-600">Failed to execute test suite runner.</div>`;
  }
}

// Global Initialization
document.addEventListener("DOMContentLoaded", () => {
  loadHome();
  loadDashboard();
  
  // URL Hash routing support (e.g. #dashboard, #scanner, #offers, #wallet, #map, #referrals, #leaderboard, #vendor, #admin, #tests)
  const initialHash = window.location.hash.replace('#', '');
  if (initialHash) {
    switchTab(initialHash);
  }
  
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (hash) switchTab(hash);
  });

  lucide.createIcons();
});
