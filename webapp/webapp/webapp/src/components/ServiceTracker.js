// Service Tracking Component - Janamithram Digital Service Center

export function renderServiceTracker(container, state, actions) {
  const { tracker } = state;

  container.innerHTML = `
    <div class="view-container">
      <div class="section-header">
        <div class="section-title">
          <h2>Service Request Tracking</h2>
          <p>Track the real-time processing status of applied government and academic services</p>
        </div>
      </div>

      <div class="tracker-container">
        ${tracker.length > 0 ? tracker.slice().reverse().map(track => {
          let statusClass = "status-submitted";
          if (track.status === "In Progress") statusClass = "status-progress";
          if (track.status === "Completed") statusClass = "status-completed";

          return `
            <div class="tracker-card">
              <div class="tracker-info">
                <div class="tracker-top">
                  <span class="tracker-id">${track.id}</span>
                  <h3 class="tracker-service-name">${track.serviceName}</h3>
                  <span class="status-badge ${statusClass}">${track.status}</span>
                </div>
                
                <div class="tracker-meta" style="margin-top: 8px;">
                  <span>Client: <strong>${track.customerName}</strong></span>
                  <span>Contact: <strong>${track.customerPhone}</strong></span>
                  <span>Submitted: <strong>${track.dateSubmitted}</strong></span>
                </div>

                <div class="tracker-remarks" style="margin-top: 12px;">
                  <span style="font-weight: 700; font-size: 11px; text-transform: uppercase; color: var(--text-muted); display: block; margin-bottom: 2px;">Latest Activity Log</span>
                  ${track.remarks}
                </div>
              </div>

              <div style="display: flex; flex-direction: column; gap: 8px; align-items: flex-end;">
                <button class="btn btn-secondary btn-sm track-details-btn" data-id="${track.id}">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                  Activity Timeline
                </button>
              </div>
            </div>
          `;
        }).join("") : `
          <div class="empty-state">
            <div class="empty-icon">📋</div>
            <h3 class="empty-title">No service requests currently being tracked</h3>
            <p>Go to the Services Directory, select a service and click 'Apply & Pay' to initialize tracking.</p>
          </div>
        `}
      </div>
    </div>
  `;

  // Attach Events
  container.querySelectorAll(".track-details-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const trackId = btn.getAttribute("data-id");
      const track = tracker.find(t => t.id === trackId);
      if (track) {
        // Show status timeline modal
        actions.openModal({
          title: `Request Timeline: ${track.id}`,
          body: `
            <div style="font-size: 14px;">
              <h4 style="font-weight: 700; margin-bottom: 12px;">${track.serviceName}</h4>
              
              <div style="display: flex; flex-direction: column; gap: 20px; position: relative; margin-left: 20px; border-left: 2px solid var(--border-color); padding-left: 20px;">
                
                <!-- Completed/In-Progress steps based on current status -->
                <div style="position: relative;">
                  <div style="position: absolute; left: -29px; top: 0; width: 16px; height: 16px; border-radius: 50%; background-color: var(--success-color); border: 4px solid white; box-shadow: 0 0 0 2px var(--success-color);"></div>
                  <strong style="color: var(--text-main); display: block;">Service Request Logged</strong>
                  <span style="font-size: 12px; color: var(--text-muted);">${track.dateSubmitted} - Automated billing system initialized</span>
                </div>

                <div style="position: relative;">
                  <div style="position: absolute; left: -29px; top: 0; width: 16px; height: 16px; border-radius: 50%; background-color: ${track.status !== 'Submitted' ? 'var(--success-color)' : 'var(--text-light)'}; border: 4px solid white; box-shadow: 0 0 0 2px ${track.status !== 'Submitted' ? 'var(--success-color)' : 'var(--border-color)'};"></div>
                  <strong style="color: ${track.status !== 'Submitted' ? 'var(--text-main)' : 'var(--text-muted)'}; display: block;">Document Review & Upload</strong>
                  <span style="font-size: 12px; color: var(--text-muted);">Verified required checklist documents are attached</span>
                </div>

                <div style="position: relative;">
                  <div style="position: absolute; left: -29px; top: 0; width: 16px; height: 16px; border-radius: 50%; background-color: ${track.status === 'Completed' ? 'var(--success-color)' : track.status === 'In Progress' ? 'var(--warning-color)' : 'var(--text-light)'}; border: 4px solid white; box-shadow: 0 0 0 2px ${track.status === 'Completed' ? 'var(--success-color)' : track.status === 'In Progress' ? 'var(--warning-color)' : 'var(--border-color)'};"></div>
                  <strong style="color: ${track.status !== 'Submitted' ? 'var(--text-main)' : 'var(--text-muted)'}; display: block;">Processing on Government Portal</strong>
                  <span style="font-size: 12px; color: var(--text-muted);">Application status verified against external service servers</span>
                </div>

                <div style="position: relative;">
                  <div style="position: absolute; left: -29px; top: 0; width: 16px; height: 16px; border-radius: 50%; background-color: ${track.status === 'Completed' ? 'var(--success-color)' : 'var(--text-light)'}; border: 4px solid white; box-shadow: 0 0 0 2px ${track.status === 'Completed' ? 'var(--success-color)' : 'var(--border-color)'};"></div>
                  <strong style="color: ${track.status === 'Completed' ? 'var(--text-main)' : 'var(--text-muted)'}; display: block;">Service Complete & Dispatched</strong>
                  <span style="font-size: 12px; color: var(--text-muted);">Final receipt or document link generated. Dispatch notification sent.</span>
                </div>

              </div>

              <div style="margin-top: 24px; padding: 12px; border-radius: var(--radius-md); background-color: var(--bg-main); border: 1px solid var(--border-color);">
                <span style="font-size: 11px; font-weight: 700; color: var(--text-muted); display: block; text-transform: uppercase;">Tracking Remarks</span>
                <p style="font-size: 13px; font-weight: 500; margin-top: 4px;">${track.remarks}</p>
              </div>
            </div>
          `
        });
      }
    });
  });
}
