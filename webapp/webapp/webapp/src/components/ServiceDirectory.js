// Service Directory Component - Janamithram Digital Service Center

export function renderServiceDirectory(container, state, actions) {
  const { services, searchQuery = "", serviceFilter = "all" } = state;
  
  // Filter services
  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesLevel = true;
    // Category filter only applies if role is Admin
    if (state.userRole === "admin" && serviceFilter !== "all") {
      if (serviceFilter === "central") {
        matchesLevel = service.level === "Central Government";
      } else if (serviceFilter === "state") {
        matchesLevel = service.level === "State Government";
      } else if (serviceFilter === "university") {
        matchesLevel = service.level === "University";
      }
    }
    
    return matchesSearch && matchesLevel;
  });

  // Render Skeleton
  container.innerHTML = `
    <div class="view-container">
      <div class="section-header">
        <div class="section-title">
          <h2>Services Directory</h2>
          <p>Browse and apply for state and central government services, and educational portals</p>
        </div>
      </div>

      <div class="directory-filters">
        <div class="search-input-wrapper">
          <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input type="text" class="search-input" id="directorySearch" placeholder="Search for passport, Aadhaar, certificates, licenses..." value="${searchQuery}">
        </div>
        ${state.userRole === "admin" ? `
        <div class="category-tabs" id="directoryTabs">
          <button class="category-tab ${serviceFilter === 'all' ? 'active' : ''}" data-value="all">All Services</button>
          <button class="category-tab ${serviceFilter === 'central' ? 'active' : ''}" data-value="central">Central Government</button>
          <button class="category-tab ${serviceFilter === 'state' ? 'active' : ''}" data-value="state">State Government</button>
          <button class="category-tab ${serviceFilter === 'university' ? 'active' : ''}" data-value="university">Universities & Boards</button>
        </div>
        ` : ''}
      </div>

      <div class="services-grid banner-layout" id="servicesGrid">
        ${filteredServices.length > 0 ? filteredServices.map(service => {
          const totalFee = service.officialFee + service.serviceCharge;
          const levelBadgeClass = service.level === "Central Government" ? "badge-central" : 
                                 service.level === "State Government" ? "badge-state" : "badge-university";
          
          return `
            <div class="service-banner-card" data-id="${service.id}">
              <div class="service-banner-body">
                <div class="service-badge-container">
                  <span class="service-badge ${levelBadgeClass}">${service.level}</span>
                  <span class="service-badge badge-category">${service.category}</span>
                </div>
                <h3 class="service-banner-title">${service.name}</h3>
                <p class="service-banner-description">${service.description}</p>
                <div class="service-banner-checklist-summary">
                  <strong>Required Documents Checklist:</strong> ${service.checklist.slice(0, 3).join(", ")}${service.checklist.length > 3 ? "..." : ""}
                </div>
              </div>
              
              <div class="service-banner-pricing">
                <div class="pricing-detail">
                  <span>Govt Fee:</span>
                  <strong>₹${service.officialFee}</strong>
                </div>
                <div class="pricing-detail">
                  <span>Service Charge:</span>
                  <strong>₹${service.serviceCharge}</strong>
                </div>
                <div class="pricing-total">
                  <span>Total Due:</span>
                  <span class="total-value">₹${totalFee}</span>
                </div>
              </div>

              <div class="service-banner-actions">
                <button class="btn btn-primary btn-full apply-btn" data-id="${service.id}" style="font-weight: 700; padding: 12px 24px; font-size: 14px;">
                  Apply & Pay
                </button>
                <div style="display: flex; gap: 8px; width: 100%;">
                  <button class="btn btn-secondary btn-sm view-checklist-btn" data-id="${service.id}" style="flex: 1; font-size: 11px; padding: 6px 10px; display: inline-flex; align-items: center; justify-content: center; gap: 4px;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                    Checklist
                  </button>
                  <a href="${service.link}" target="_blank" class="btn btn-outline btn-sm" style="flex: 1; font-size: 11px; padding: 6px 10px; text-decoration: none; display: inline-flex; align-items: center; justify-content: center; gap: 4px;">
                    Portal
                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  </a>
                </div>
              </div>
            </div>
          `;
        }).join("") : `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-icon">🔍</div>
            <h3 class="empty-title">No services found</h3>
            <p>Try modifying your search queries or filter categories.</p>
          </div>
        `}
      </div>
    </div>
  `;

  // Attach Events
  const searchInput = container.querySelector("#directorySearch");
  const directoryTabs = container.querySelector("#directoryTabs");

  // Keep search focus and cursor position active
  const isSearchFocused = document.activeElement && document.activeElement.id === "directorySearch";
  const selectionStart = isSearchFocused ? document.activeElement.selectionStart : null;
  const selectionEnd = isSearchFocused ? document.activeElement.selectionEnd : null;

  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    actions.updateState({ searchQuery: e.target.value });
  });

  if (isSearchFocused) {
    searchInput.focus();
    if (selectionStart !== null) {
      searchInput.setSelectionRange(selectionStart, selectionEnd);
    }
  }

  if (directoryTabs) {
    directoryTabs.querySelectorAll(".category-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        const selectedFilter = tab.getAttribute("data-value");
        state.serviceFilter = selectedFilter;
        actions.updateState({ serviceFilter: selectedFilter });
      });
    });
  }

  // Apply button
  container.querySelectorAll(".apply-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const serviceId = btn.getAttribute("data-id");
      actions.applyForService(serviceId);
    });
  });

  // Checklist button
  container.querySelectorAll(".view-checklist-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const serviceId = btn.getAttribute("data-id");
      const service = services.find(s => s.id === serviceId);
      if (service) {
        actions.openModal({
          title: `Required Documents - ${service.name}`,
          body: `
            <div style="font-size: 14px;">
              <p style="margin-bottom: 12px; font-weight: 500; color: var(--text-muted);">Please verify that the client has the following document checklist ready before executing service billing:</p>
              <ul class="checklist-list" style="margin-top: 10px;">
                ${service.checklist.map(item => `
                  <li class="checklist-item">
                    <svg class="checklist-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    <span>${item}</span>
                  </li>
                `).join("")}
              </ul>
              
              <div style="margin-top: 20px; background-color: var(--primary-light); padding: 12px; border-radius: var(--radius-md); border: 1px solid rgba(37,99,235,0.1)">
                <span style="font-weight: 700; color: var(--primary-color); display: block; font-size: 12px; text-transform: uppercase;">Official URL Link</span>
                <a href="${service.link}" target="_blank" style="color: var(--text-main); font-size: 13px; font-weight: 600; text-decoration: underline; display: flex; align-items: center; gap: 4px; margin-top: 4px;">
                  ${service.link}
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
              </div>
            </div>
          `
        });
      }
    });
  });
}
