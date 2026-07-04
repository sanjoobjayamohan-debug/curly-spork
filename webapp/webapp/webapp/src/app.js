// Main Application Controller - Janamithram Digital Service Center

import { renderServiceDirectory } from "./components/ServiceDirectory.js";
import { renderWallet } from "./components/Wallet.js";
import { renderServiceTracker } from "./components/ServiceTracker.js";
import { renderAdminPanel } from "./components/AdminPanel.js";

import { 
  initialServices, 
  initialEmployees, 
  initialTransactions, 
  initialTracker,
  initialAnnouncements
} from "./mockData.js";

// Global Application State
const state = {
  view: "directory", // directory | wallet | tracker | admin
  userRole: "user",   // user | admin
  services: [...initialServices],
  employees: [...initialEmployees],
  transactions: [...initialTransactions],
  tracker: [...initialTracker],
  announcements: [...initialAnnouncements],
  walletBalance: 2450.00,
  searchQuery: "",
  serviceFilter: "all",
  tickerSpeed: 6,
  currentAnnouncementIndex: 0,
  activeAdminColor: "#2563eb",
  gatewayConfig: {
    paymentGateway: "MobiKwik",
    merchantId: "mid_mobikwik_8892",
    sandboxMode: true,
    smsGateway: "Twilio",
    smsSenderId: "JNADSC",
    encryptionEnabled: true
  }
};

// UI Selectors
const appMain = document.getElementById("appMain");
const headerWalletVal = document.getElementById("headerWalletVal");
const navTabsWrapper = document.getElementById("navTabsWrapper");
const userSwitchWrapper = document.getElementById("userSwitchWrapper");
const notificationContainer = document.getElementById("notificationContainer");
const modalOverlay = document.getElementById("modalOverlay");
const modalContent = document.getElementById("modalContent");

// Action Handlers
const actions = {
  updateState(newState) {
    Object.assign(state, newState);
    renderActiveView();
    updateHeader();
    renderAnnouncementsSlider();
  },

  showNotification(title, message) {
    const banner = document.createElement("div");
    banner.className = "notification-banner";
    banner.innerHTML = `
      <div class="notif-icon">🔔</div>
      <div class="notif-body">
        <div class="notif-title">${title}</div>
        <div class="notif-message">${message}</div>
      </div>
      <button class="notif-close">&times;</button>
    `;

    // Click to close
    banner.querySelector(".notif-close").addEventListener("click", () => {
      banner.remove();
    });

    notificationContainer.appendChild(banner);

    // Auto dismiss after 4.5 seconds
    setTimeout(() => {
      banner.style.animation = "slideInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) reverse";
      setTimeout(() => {
        banner.remove();
      }, 250);
    }, 4500);
  },

  openModal({ title, body, footer }) {
    modalContent.innerHTML = `
      <div class="modal-header">
        <h3>${title}</h3>
        <button class="notif-close" id="closeModalBtn" style="font-size: 24px; background:none; border:none; color:var(--text-muted); cursor:pointer;">&times;</button>
      </div>
      <div class="modal-body">${body}</div>
      ${footer ? `<div class="modal-footer">${footer}</div>` : ""}
    `;
    modalOverlay.style.display = "flex";

    // Close handler
    document.getElementById("closeModalBtn").addEventListener("click", actions.closeModal);
  },

  closeModal() {
    modalOverlay.style.display = "none";
    modalContent.innerHTML = "";
  },

  addFunds(amount) {
    const newTx = {
      id: `tx-${state.transactions.length + 1001}`,
      serviceName: "Wallet Recharge",
      customerName: "Counter Cash Deposit",
      date: formatCurrentDate(),
      amount: amount,
      type: "Credit",
      status: "Completed",
      employeeName: state.employees[0]?.name || "System"
    };

    state.transactions.push(newTx);
    state.walletBalance += amount;
    actions.updateState({});
  },

  applyForService(serviceId) {
    const service = state.services.find(s => s.id === serviceId);
    if (!service) return;

    const totalFee = service.officialFee + service.serviceCharge;

    // Check Balance
    if (state.walletBalance < totalFee) {
      actions.openModal({
        title: "⚠️ Insufficient Wallet Balance",
        body: `
          <div style="font-size: 14px;">
            <p>Your current wallet balance is <strong>₹${state.walletBalance.toFixed(2)}</strong>, but the total billing fee for <strong>${service.name}</strong> is <strong>₹${totalFee.toFixed(2)}</strong>.</p>
            <p style="margin-top: 10px; color: var(--text-muted);">Please top up your wallet counters in the Wallet tab to perform this transaction.</p>
          </div>
        `,
        footer: `
          <button class="btn btn-secondary btn-sm" onclick="document.getElementById('closeModalBtn').click()">Cancel</button>
          <button class="btn btn-primary btn-sm" id="goToWalletBtn">Go to Wallet</button>
        `
      });

      document.getElementById("goToWalletBtn").addEventListener("click", () => {
        actions.closeModal();
        actions.updateState({ view: "wallet" });
      });
      return;
    }

    // Capture Client Information Modal
    actions.openModal({
      title: `Billing Details: ${service.name}`,
      body: `
        <div style="font-size: 14px; display: flex; flex-direction: column; gap: 12px;">
          <p style="color: var(--text-muted); font-size: 13px;">Please record the client's information to initiate secure dispatch notification and billing registers.</p>
          
          <div class="form-group">
            <label class="form-label" style="font-size: 12px;">Client Full Name</label>
            <input type="text" class="form-input" id="clientNameInput" placeholder="e.g. Ramesh Nair" style="padding: 8px 12px;">
          </div>
          <div class="form-group">
            <label class="form-label" style="font-size: 12px;">Customer Mobile Number (for SMS Alerts)</label>
            <input type="tel" class="form-input" id="clientPhoneInput" placeholder="e.g. +91 9445566778" style="padding: 8px 12px;">
          </div>

          <div style="background-color: var(--bg-main); border: 1px dashed var(--border-color); padding: 12px; border-radius: var(--radius-md); font-size: 13px; margin-top: 6px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
              <span>Service Fee:</span>
              <strong>₹${service.officialFee}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
              <span>Center Commission:</span>
              <strong>₹${service.serviceCharge}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; border-top: 1px solid var(--border-color); padding-top: 6px; margin-top: 6px; font-weight: 700;">
              <span>Debited Balance:</span>
              <span style="color: var(--danger-color);">₹${totalFee}</span>
            </div>
          </div>
        </div>
      `,
      footer: `
        <button class="btn btn-secondary btn-sm" onclick="document.getElementById('closeModalBtn').click()">Cancel</button>
        <button class="btn btn-primary btn-sm" id="confirmBillBtn">Confirm & Debit Wallet</button>
      `
    });

    document.getElementById("confirmBillBtn").addEventListener("click", () => {
      const customerName = document.getElementById("clientNameInput").value.trim();
      const customerPhone = document.getElementById("clientPhoneInput").value.trim();

      if (!customerName || !customerPhone) {
        alert("Please provide the client name and mobile number.");
        return;
      }

      // Process billing transaction
      const newTxId = `tx-${state.transactions.length + 1001}`;
      const newTx = {
        id: newTxId,
        serviceName: service.name,
        customerName: customerName,
        date: formatCurrentDate(),
        amount: totalFee,
        type: "Debit",
        status: "Completed",
        employeeName: state.employees[1]?.name || "Sandra Joseph"
      };

      // Create tracking ledger entry
      const newTrackId = `track-${state.tracker.length + 2001}`;
      const newTrackerItem = {
        id: newTrackId,
        serviceId: service.id,
        serviceName: service.name,
        customerName: customerName,
        customerPhone: customerPhone,
        dateSubmitted: new Date().toISOString().split("T")[0],
        status: "Submitted",
        remarks: `Initialized billing logs. Retained files checklist review.`
      };

      state.walletBalance -= totalFee;
      state.transactions.push(newTx);
      state.tracker.push(newTrackerItem);
      
      actions.closeModal();
      actions.updateState({ view: "tracker" });

      actions.showNotification("Billing Complete", `Successfully debited ₹${totalFee} for ${service.name}. Request ${newTrackId} logged.`);
    });
  },

  addEmployee(employee) {
    state.employees.push(employee);
    actions.updateState({});
  },

  addService(service) {
    state.services.push(service);
    actions.updateState({});
  },

  updateTrackerItem(trackId, status, remarks) {
    const item = state.tracker.find(t => t.id === trackId);
    if (item) {
      item.status = status;
      item.remarks = remarks;
      actions.updateState({});
    }
  }
};

// Date Formatter Helper
function formatCurrentDate() {
  const date = new Date();
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // key in 12 instead of 0
  const minutesStr = minutes < 10 ? '0' + minutes : minutes;
  
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutesStr} ${ampm}`;
}

// Update App Header States
function updateHeader() {
  headerWalletVal.textContent = `₹${state.walletBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
  
  // Render navigation buttons depending on user type
  renderNavigation();
}

function renderNavigation() {
  if (state.userRole === "user") {
    navTabsWrapper.innerHTML = `
      <button class="nav-tab ${state.view === 'directory' ? 'active' : ''}" data-view="directory">
        📁 Services Directory
      </button>
      <button class="nav-tab ${state.view === 'wallet' ? 'active' : ''}" data-view="wallet">
        💳 Wallet & Ledger
      </button>
      <button class="nav-tab ${state.view === 'tracker' ? 'active' : ''}" data-view="tracker">
        🔍 Service Tracker
      </button>
    `;
  } else {
    // Admin Tabs
    navTabsWrapper.innerHTML = `
      <button class="nav-tab ${state.view === 'admin' ? 'active' : ''}" data-view="admin">
        ⚙️ Admin Command Panel
      </button>
      <button class="nav-tab ${state.view === 'directory' ? 'active' : ''}" data-view="directory">
        📁 Service Catalogs
      </button>
      <button class="nav-tab ${state.view === 'wallet' ? 'active' : ''}" data-view="wallet">
        💳 Transaction Ledger
      </button>
      <button class="nav-tab ${state.view === 'tracker' ? 'active' : ''}" data-view="tracker">
        🔍 Tracker Feed
      </button>
    `;
  }

  // Bind clicks
  navTabsWrapper.querySelectorAll(".nav-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const selectedView = tab.getAttribute("data-view");
      actions.updateState({ view: selectedView });
    });
  });
}

// Render active view function
function renderActiveView() {
  appMain.className = ""; // reset styles if needed

  switch (state.view) {
    case "directory":
      renderServiceDirectory(appMain, state, actions);
      break;
    case "wallet":
      renderWallet(appMain, state, actions);
      break;
    case "tracker":
      renderServiceTracker(appMain, state, actions);
      break;
    case "admin":
      if (state.userRole !== "admin") {
        // Fallback for security
        actions.updateState({ view: "directory" });
        return;
      }
      renderAdminPanel(appMain, state, actions);
      break;
  }
}

// Initial binding setup
function init() {
  // Bind role toggles
  userSwitchWrapper.querySelectorAll(".switch-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      userSwitchWrapper.querySelectorAll(".switch-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const role = btn.getAttribute("data-role");
      const targetView = role === "admin" ? "admin" : "directory";
      
      actions.updateState({ userRole: role, view: targetView });
    });
  });

  // Wallet indicator click routes to wallet
  document.getElementById("headerWalletBadge").addEventListener("click", () => {
    actions.updateState({ view: "wallet" });
  });

  // Set up initial state and render
  updateHeader();
  renderActiveView();
  renderAnnouncementsSlider();
  startAnnouncementsAutoplay();

  // Bind slider navigation controls
  const prevBtn = document.getElementById("sliderPrevBtn");
  const nextBtn = document.getElementById("sliderNextBtn");
  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
      state.currentAnnouncementIndex = (state.currentAnnouncementIndex - 1 + state.announcements.length) % state.announcements.length;
      renderAnnouncementsSlider();
      resetAutoplay();
    });
    nextBtn.addEventListener("click", () => {
      state.currentAnnouncementIndex = (state.currentAnnouncementIndex + 1) % state.announcements.length;
      renderAnnouncementsSlider();
      resetAutoplay();
    });
  }
}

// Global autoplay interval reference
let autoplayIntervalId = null;

// Render announcements slider
function renderAnnouncementsSlider() {
  const sliderContent = document.getElementById("sliderContent");
  const sliderDots = document.getElementById("sliderDots");
  if (!sliderContent || !sliderDots) return;

  const ann = state.announcements[state.currentAnnouncementIndex];
  if (!ann) return;

  const isKerala = ann.govt.includes("Kerala");
  const badgeClass = isKerala ? "badge-kerala" : "badge-central";

  // Render announcement slide
  sliderContent.innerHTML = `
    <div class="slide-item fade-in-animation">
      <span class="badge ${badgeClass}">${ann.govt}</span>
      <strong class="slide-headline">${ann.title}</strong>
      <span class="slide-details">(${ann.dept} - Min. ${ann.minister}): ${ann.text}</span>
    </div>
  `;

  // Render Dots
  sliderDots.innerHTML = state.announcements.map((_, idx) => `
    <span class="slider-dot ${idx === state.currentAnnouncementIndex ? 'active' : ''}" data-idx="${idx}"></span>
  `).join("");

  // Re-bind dots clicks
  sliderDots.querySelectorAll(".slider-dot").forEach(dot => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.getAttribute("data-idx"));
      state.currentAnnouncementIndex = idx;
      renderAnnouncementsSlider();
      resetAutoplay();
    });
  });
}

// Start auto rotating slideshow
function startAnnouncementsAutoplay() {
  if (autoplayIntervalId) clearInterval(autoplayIntervalId);
  
  autoplayIntervalId = setInterval(() => {
    state.currentAnnouncementIndex = (state.currentAnnouncementIndex + 1) % state.announcements.length;
    renderAnnouncementsSlider();
  }, (state.tickerSpeed || 6) * 1000);
}

// Reset autoplay on interaction
function resetAutoplay() {
  startAnnouncementsAutoplay();
}

// Export for other files to trigger restarts
export { renderAnnouncementsSlider, startAnnouncementsAutoplay };

// Fire application initialization
init();
