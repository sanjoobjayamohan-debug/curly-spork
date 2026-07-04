// Admin Panel Dashboard Component - Janamithram Digital Service Center

import { renderAdminEmployees } from "./AdminEmployees.js";
import { renderAdminAddService } from "./AdminAddService.js";
import { renderAdminHeatMap } from "./AdminHeatMap.js";
import { renderSecureGateway } from "./SecureGateway.js";

// Color palettes for customizer
const colorPalettes = [
  { name: "Royal Blue", hex: "#2563eb", hover: "#1d4ed8", light: "#eff6ff", rgb: "37, 99, 235" },
  { name: "Forest Green", hex: "#059669", hover: "#047857", light: "#ecfdf5", rgb: "5, 150, 105" },
  { name: "Royal Purple", hex: "#7c3aed", hover: "#6d28d9", light: "#f5f3ff", rgb: "124, 58, 237" },
  { name: "Sunset Orange", hex: "#ea580c", hover: "#c2410c", light: "#fff7ed", rgb: "234, 88, 12" },
  { name: "Teal Green", hex: "#0d9488", hover: "#0f766e", light: "#f0fdfa", rgb: "13, 148, 136" }
];

export function renderAdminPanel(container, state, actions) {
  const { tracker, employees, services, transactions, activeAdminColor = "#2563eb" } = state;

  // Compute Statistics
  const totalRevenue = transactions
    .filter(t => t.type === "Debit" && t.status === "Completed")
    .reduce((sum, t) => sum + t.amount, 0);

  const completedServices = tracker.filter(t => t.status === "Completed").length;
  const staffCount = employees.length;
  const servicesCount = services.length;

  container.innerHTML = `
    <div class="view-container admin-theme-container" id="adminThemeWrapper">
      <!-- Section Header -->
      <div class="section-header">
        <div class="section-title">
          <h2>Admin Command Console</h2>
          <p>Supervise operators, track transactions, add digital portals, and adjust gateway parameters</p>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="admin-grid">
        <div class="stat-card">
          <div class="stat-icon stat-icon-revenue">₹</div>
          <div class="stat-info">
            <span class="stat-value">₹${totalRevenue.toLocaleString('en-IN')}</span>
            <span class="stat-label">Total Billing Revenue</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon stat-icon-completed">✓</div>
          <div class="stat-info">
            <span class="stat-value">${completedServices}</span>
            <span class="stat-label">Completed Applications</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon stat-icon-employees">👥</div>
          <div class="stat-info">
            <span class="stat-value">${staffCount}</span>
            <span class="stat-label">Active Operators</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon stat-icon-services">📁</div>
          <div class="stat-info">
            <span class="stat-value">${servicesCount}</span>
            <span class="stat-label">Services Available</span>
          </div>
        </div>
      </div>

      <!-- Two-Column Layout -->
      <div class="admin-layout-split">
        
        <!-- Left Side: Manage Requests + Heat Map + Employees -->
        <div style="display: flex; flex-direction: column; gap: 24px;">
          
          <!-- Request Management Console -->
          <div class="admin-card">
            <div class="admin-card-title">
              <span>📋 Operator Service Billing Board</span>
              <span style="font-size: 11px; color: var(--text-muted);">Manage stages and SMS alerts</span>
            </div>

            <div style="display: flex; flex-direction: column; gap: 16px;" id="adminTrackerBoard">
              ${tracker.slice().reverse().map(track => {
                let statusClass = "status-submitted";
                if (track.status === "In Progress") statusClass = "status-progress";
                if (track.status === "Completed") statusClass = "status-completed";

                return `
                  <div style="border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 16px; background-color: var(--bg-card); display: flex; flex-direction: column; gap: 12px; transition: var(--transition-smooth);" class="admin-track-item" data-id="${track.id}">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; flex-wrap: wrap;">
                      <div>
                        <span style="font-family: monospace; font-size: 11px; font-weight: bold; background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: var(--text-muted);">${track.id}</span>
                        <h4 style="font-size: 15px; font-weight: 700; margin-top: 4px;">${track.serviceName}</h4>
                        <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
                          Customer: <strong style="color: var(--text-main);">${track.customerName}</strong> (${track.customerPhone})
                        </div>
                      </div>
                      
                      <div style="display: flex; align-items: center; gap: 8px;">
                        <span class="status-badge ${statusClass}">${track.status}</span>
                        <select class="select-filter status-update-select" data-id="${track.id}" style="padding: 4px 8px; font-size: 11px; min-width: 120px;">
                          <option value="Submitted" ${track.status === 'Submitted' ? 'selected' : ''}>Submitted</option>
                          <option value="In Progress" ${track.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                          <option value="Completed" ${track.status === 'Completed' ? 'selected' : ''}>Completed</option>
                        </select>
                      </div>
                    </div>

                    <div style="display: flex; gap: 10px; align-items: center;">
                      <input type="text" class="form-input remarks-update-input" data-id="${track.id}" value="${track.remarks}" placeholder="Update process logs..." style="padding: 6px 12px; font-size: 12px; flex-grow: 1;">
                      <button class="btn btn-secondary btn-sm save-log-btn" data-id="${track.id}" style="padding: 6px 12px; white-space: nowrap;">
                        Save log
                      </button>
                    </div>

                    <div style="border-top: 1px solid var(--border-color); padding-top: 8px; display: flex; justify-content: space-between; align-items: center;">
                      <span style="font-size: 11px; color: var(--text-light);">Submitted: ${track.dateSubmitted}</span>
                      ${track.status === 'Completed' ? `
                        <button class="btn btn-primary btn-sm sms-notify-btn" data-id="${track.id}" style="font-size: 11px; padding: 4px 10px; background-color: var(--success-color);">
                          ✉ Send SMS Notification
                        </button>
                      ` : `
                        <span style="font-size: 11px; color: var(--text-muted);">Alert available on complete</span>
                      `}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <!-- Live Heat Map -->
          <div id="adminHeatMapContainer"></div>

          <!-- Employees Roster -->
          <div id="adminEmployeesContainer"></div>

        </div>

        <!-- Right Side: Customizer + Service Additions + Gateways -->
        <div style="display: flex; flex-direction: column; gap: 24px;">
          
          <!-- Theme Customizer Panel -->
          <div class="admin-card">
            <div class="admin-card-title">
              <span>🎨 Customize Dashboard Theme Accent</span>
            </div>
            <div>
              <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;">
                Alter primary highlights and button branding colors instantly across the administrator dashboard area.
              </p>
              <div class="color-options" id="themeColorOptions" style="margin-bottom: 16px;">
                ${colorPalettes.map(palette => `
                  <span class="color-option ${activeAdminColor === palette.hex ? 'active' : ''}" 
                        style="background-color: ${palette.hex};" 
                        data-hex="${palette.hex}"
                        data-hover="${palette.hover}"
                        data-light="${palette.light}"
                        data-rgb="${palette.rgb}"
                        title="${palette.name}"></span>
                `).join("")}
              </div>

              <!-- Speed Controller for Announcement Slider -->
              <div style="border-top: 1px solid var(--border-color); padding-top: 16px;">
                <label class="form-label" style="font-size: 12px; display: flex; justify-content: space-between; margin-bottom: 6px;">
                  <span>📢 Announcement Rotation Interval</span>
                  <strong id="tickerSpeedLabel">${state.tickerSpeed || 6}s</strong>
                </label>
                <div style="display: flex; align-items: center; gap: 10px;">
                  <span style="font-size: 11px; color: var(--text-muted);">Fast (3s)</span>
                  <input type="range" id="tickerSpeedSlider" min="3" max="15" value="${state.tickerSpeed || 6}" style="flex-grow: 1; cursor: pointer;">
                  <span style="font-size: 11px; color: var(--text-muted);">Slow (15s)</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Add New Service -->
          <div id="adminAddServiceContainer"></div>

          <!-- Secure Gateway -->
          <div id="adminSecureGatewayContainer"></div>

        </div>
      </div>
    </div>
  `;

  // Render Subcomponents
  renderAdminEmployees(container.querySelector("#adminEmployeesContainer"), state, actions);
  renderAdminAddService(container.querySelector("#adminAddServiceContainer"), state, actions);
  renderAdminHeatMap(container.querySelector("#adminHeatMapContainer"), state, actions);
  renderSecureGateway(container.querySelector("#adminSecureGatewayContainer"), state, actions);

  // Apply Theme Variables Instantly (in Javascript code)
  const applyAdminColor = (hex, hover, light, rgb) => {
    const root = container.querySelector("#adminThemeWrapper");
    if (root) {
      root.style.setProperty('--admin-accent', hex);
      root.style.setProperty('--admin-accent-hover', hover);
      root.style.setProperty('--admin-accent-light', light);
      root.style.setProperty('--admin-accent-rgb', rgb);
    }
  };

  // Find currently active palette details and apply them on initial render
  const activePalette = colorPalettes.find(p => p.hex === activeAdminColor) || colorPalettes[0];
  applyAdminColor(activePalette.hex, activePalette.hover, activePalette.light, activePalette.rgb);

  // Theme Swatcher Action
  container.querySelectorAll("#themeColorOptions .color-option").forEach(swatch => {
    swatch.addEventListener("click", () => {
      container.querySelectorAll("#themeColorOptions .color-option").forEach(s => s.classList.remove("active"));
      swatch.classList.add("active");
      
      const hex = swatch.getAttribute("data-hex");
      const hover = swatch.getAttribute("data-hover");
      const light = swatch.getAttribute("data-light");
      const rgb = swatch.getAttribute("data-rgb");

      state.activeAdminColor = hex; // Persist in local state
      applyAdminColor(hex, hover, light, rgb);
      
      actions.showNotification("Theme Accent Updated", "Admin console primary style variables modified successfully.");
    });
  });

  // Save Log remarks and Status changes
  container.querySelectorAll(".save-log-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const trackId = btn.getAttribute("data-id");
      const block = container.querySelector(`.admin-track-item[data-id="${trackId}"]`);
      const statusSelect = block.querySelector(".status-update-select");
      const remarksInput = block.querySelector(".remarks-update-input");

      const newStatus = statusSelect.value;
      const newRemarks = remarksInput.value.trim();

      actions.updateTrackerItem(trackId, newStatus, newRemarks);
      actions.showNotification("Log Saved", `Tracker logs for ${trackId} updated.`);
    });
  });

  // SMS Notify Alert Action
  container.querySelectorAll(".sms-notify-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const trackId = btn.getAttribute("data-id");
      const track = tracker.find(t => t.id === trackId);
      if (track) {
        // Trigger simulated SMS popup window
        actions.openModal({
          title: "✉ SMS Dispatch Alert Console",
          body: `
            <div style="font-size: 13px;">
              <div style="display: flex; gap: 8px; margin-bottom: 12px; background-color: #f1f5f9; padding: 12px; border-radius: var(--radius-md); font-family: monospace;">
                <div>
                  <strong>TO:</strong> ${track.customerPhone} (${track.customerName})<br>
                  <strong>GATEWAY:</strong> ${state.gatewayConfig?.smsGateway || 'Twilio Messaging'}<br>
                  <strong>SENDER_ID:</strong> ${state.gatewayConfig?.smsSenderId || 'JNADSC'}
                </div>
              </div>
              <div style="font-weight: 700; margin-bottom: 6px;">Message Body Payload:</div>
              <div style="background-color: var(--primary-light); color: var(--text-main); border: 1px solid rgba(37,99,235,0.1); border-radius: var(--radius-md); padding: 16px; font-style: italic; line-height: 1.5;">
                "Dear ${track.customerName}, your application for ${track.serviceName} is COMPLETED. Please collect certificates and receipts from Janamithram Digital Service Center. Ref: ${track.id}. - JNADSC"
              </div>
              <div style="margin-top: 14px; color: var(--success-color); font-weight: bold; display: flex; align-items: center; gap: 6px;">
                <span style="font-size: 16px;">●</span> SMS Payload is compiled, encrypted, and ready for REST API dispatch.
              </div>
            </div>
          `,
          footer: `
            <button class="btn btn-secondary btn-sm" id="cancelSMSBtn">Cancel</button>
            <button class="btn btn-primary btn-sm" id="dispatchSMSBtn" style="background-color: var(--success-color); border:none;">
              🚀 Dispatch SMS Now
            </button>
          `
        });

        // Attach events inside modal
        const dispatchBtn = document.querySelector("#dispatchSMSBtn");
        const cancelBtn = document.querySelector("#cancelSMSBtn");

        dispatchBtn.addEventListener("click", () => {
          actions.closeModal();
          actions.showNotification("SMS Alert Transmitted", `Outbound status alert dispatched to ${track.customerPhone} successfully.`);
        });

        cancelBtn.addEventListener("click", () => {
          actions.closeModal();
        });
      }
    });
  });

  // Speed Slider Action
  const speedSlider = container.querySelector("#tickerSpeedSlider");
  const speedLabel = container.querySelector("#tickerSpeedLabel");
  if (speedSlider && speedLabel) {
    speedSlider.addEventListener("input", (e) => {
      const value = parseInt(e.target.value);
      speedLabel.textContent = `${value}s`;
      state.tickerSpeed = value;
      const tickerTrack = document.getElementById("tickerTrack");
      if (tickerTrack) {
        tickerTrack.style.animationDuration = `${value}s`;
      }
    });
  }
}
