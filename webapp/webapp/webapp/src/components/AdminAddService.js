// Admin Add Service Component with AI Classification Helper - Janamithram Digital Service Center

export function renderAdminAddService(container, state, actions) {
  container.innerHTML = `
    <div class="admin-card">
      <div class="admin-card-title">
        <span>🆕 Add New Digital Portal Service</span>
      </div>

      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div class="form-group">
          <label class="form-label">Service Name</label>
          <input type="text" class="form-input" id="newServiceName" placeholder="e.g. University Transcript Dispatch" style="padding: 10px 14px;">
        </div>

        <div class="form-group">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <label class="form-label">Official Service Link / URL</label>
            <span class="ai-status-indicator" id="aiStatusIndicator">
              <span class="ai-sparkle">✨</span> AI Detector Idle
            </span>
          </div>
          <input type="url" class="form-input" id="newServiceLink" placeholder="e.g. https://uoc.ac.in/transcript" style="padding: 10px 14px;">
          <small style="color: var(--text-light); font-size: 11px; margin-top: 4px;">AI parses this link to auto-detect University, State, or Central classification.</small>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <div class="form-group">
            <label class="form-label">Classification / Level</label>
            <select class="select-filter" id="newServiceLevel" style="padding: 10px 14px; min-width: auto; width: 100%;">
              <option value="State Government">State Government</option>
              <option value="Central Government">Central Government</option>
              <option value="University">University</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Category</label>
            <input type="text" class="form-input" id="newServiceCategory" placeholder="e.g. Education, Identity, Taxes" style="padding: 10px 14px;">
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <div class="form-group">
            <label class="form-label">Official Fee (₹)</label>
            <input type="number" class="form-input" id="newServiceOfficialFee" placeholder="0" style="padding: 10px 14px;">
          </div>

          <div class="form-group">
            <label class="form-label">Center Service Charge (₹)</label>
            <input type="number" class="form-input" id="newServiceCharge" placeholder="100" style="padding: 10px 14px;">
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Required Documents Checklist</label>
          <textarea class="form-input" id="newServiceChecklist" placeholder="Enter each document on a new line (e.g. Aadhaar Card, Passport Photo)" rows="3" style="padding: 10px 14px; resize: vertical; font-family: inherit;"></textarea>
        </div>

        <button class="btn btn-primary" id="saveServiceBtn" style="margin-top: 8px;">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>
          Publish Service to Directory
        </button>
      </div>
    </div>
  `;

  // UI Selection
  const linkInput = container.querySelector("#newServiceLink");
  const levelSelect = container.querySelector("#newServiceLevel");
  const aiStatus = container.querySelector("#aiStatusIndicator");
  const nameInput = container.querySelector("#newServiceName");
  const categoryInput = container.querySelector("#newServiceCategory");
  const officialFeeInput = container.querySelector("#newServiceOfficialFee");
  const serviceChargeInput = container.querySelector("#newServiceCharge");
  const checklistInput = container.querySelector("#newServiceChecklist");
  const saveBtn = container.querySelector("#saveServiceBtn");

  // AI Classification Event
  linkInput.addEventListener("input", (e) => {
    const url = e.target.value.toLowerCase().trim();
    if (!url) {
      aiStatus.className = "ai-status-indicator";
      aiStatus.innerHTML = `<span class="ai-sparkle">✨</span> AI Detector Idle`;
      return;
    }

    aiStatus.className = "ai-status-indicator ai-searching";
    aiStatus.innerHTML = `<span class="ai-sparkle">✨</span> AI Classification Analyzing...`;

    // Simulated AI Processing Delay (makes it feel premium and functional)
    setTimeout(() => {
      let suggestedLevel = "";
      let confidenceReason = "";

      // Smart Categorization Heuristics
      if (url.includes(".edu") || url.includes(".ac.in") || url.includes("univ") || url.includes("college") || url.includes("education")) {
        suggestedLevel = "University";
        confidenceReason = "detected educational domain/keyword";
      } else if (
        url.includes("india.gov.in") || 
        url.includes("uidai") || 
        url.includes("passportindia") || 
        url.includes("voters.eci") || 
        url.includes("nsdl") ||
        url.includes("digitalindia")
      ) {
        suggestedLevel = "Central Government";
        confidenceReason = "central gateway domain identified";
      } else if (
        url.includes(".gov.in") || 
        url.includes("kerala.gov.in") || 
        url.includes("revenue") || 
        url.includes("state") ||
        url.includes("edistrict") ||
        url.includes("sarathi")
      ) {
        suggestedLevel = "State Government";
        confidenceReason = "state registration node matched";
      }

      if (suggestedLevel) {
        levelSelect.value = suggestedLevel;
        aiStatus.className = "ai-status-indicator ai-active";
        aiStatus.innerHTML = `<span class="ai-sparkle">✨</span> AI: ${suggestedLevel} (${confidenceReason})`;
        
        // Auto fill category recommendations based on keywords
        if (url.includes("tax") || url.includes("revenue") || url.includes("finance")) {
          categoryInput.value = "Taxes & Finance";
        } else if (url.includes("passport") || url.includes("uidai") || url.includes("voter")) {
          categoryInput.value = "Identity & Travel";
        } else if (url.includes("edu") || url.includes("school") || url.includes("verification")) {
          categoryInput.value = "Education";
        }
      } else {
        aiStatus.className = "ai-status-indicator";
        aiStatus.innerHTML = `<span class="ai-sparkle">✨</span> AI: Generic Web Link`;
      }
    }, 400);
  });

  // Save Service
  saveBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const link = linkInput.value.trim();
    const level = levelSelect.value;
    const category = categoryInput.value.trim() || "General";
    const officialFee = parseFloat(officialFeeInput.value) || 0;
    const serviceCharge = parseFloat(serviceChargeInput.value) || 0;
    const checklistText = checklistInput.value.trim();

    if (!name || !link) {
      alert("Please enter a service name and link URL.");
      return;
    }

    try {
      new URL(link);
    } catch (_) {
      alert("Please enter a valid URL link starting with http:// or https://");
      return;
    }

    // Process checklist lines
    const checklist = checklistText
      ? checklistText.split("\n").map(l => l.trim()).filter(l => l.length > 0)
      : ["Completed online application form", "Copy of Aadhaar Card"];

    const newServiceId = `srv-0${state.services.length + 1}`;
    const newService = {
      id: newServiceId,
      name,
      level,
      category,
      officialFee,
      serviceCharge,
      link,
      checklist,
      description: `Digitized service catalog integration for ${name}.`
    };

    actions.addService(newService);
    actions.showNotification("Service Added", `Successfully registered '${name}' to catalog.`);
    
    // Clear Fields
    nameInput.value = "";
    linkInput.value = "";
    categoryInput.value = "";
    officialFeeInput.value = "";
    serviceChargeInput.value = "";
    checklistInput.value = "";
    aiStatus.className = "ai-status-indicator";
    aiStatus.innerHTML = `<span class="ai-sparkle">✨</span> AI Detector Idle`;
  });
}
