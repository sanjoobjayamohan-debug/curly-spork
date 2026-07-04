// Secure Gateway Configuration Component - Janamithram Digital Service Center

export function renderSecureGateway(container, state, actions) {
  const { gatewayConfig = {
    paymentGateway: "Razorpay",
    merchantId: "mid_janamithram_9283",
    sandboxMode: true,
    smsGateway: "Twilio",
    smsSenderId: "JNADSC",
    encryptionEnabled: true
  } } = state;

  container.innerHTML = `
    <div class="admin-card">
      <div class="admin-card-title">
        <span>🔒 Secure Gateway Configuration</span>
        <span style="font-size: 10px; background-color: var(--primary-light); color: var(--primary-color); padding: 2px 8px; border-radius: 4px; font-weight: 700;">AES-256</span>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; font-size: 13px;">
        <div class="form-group">
          <label class="form-label" style="font-size: 11px;">Payment Gateway Merchant</label>
          <select class="select-filter" id="gatewayPaymentSelect" style="padding: 8px 12px; min-width: auto; width: 100%;">
            <option value="MobiKwik" ${gatewayConfig.paymentGateway === "MobiKwik" ? "selected" : ""}>MobiKwik Wallet Gateway</option>
            <option value="Razorpay" ${gatewayConfig.paymentGateway === "Razorpay" ? "selected" : ""}>Razorpay Settlement API</option>
            <option value="UPI" ${gatewayConfig.paymentGateway === "UPI" ? "selected" : ""}>BHIM UPI Intent Gateway</option>
            <option value="Paytm" ${gatewayConfig.paymentGateway === "Paytm" ? "selected" : ""}>Paytm Business Link</option>
          </select>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
          <div class="form-group">
            <label class="form-label" style="font-size: 11px;">Merchant ID / API Key</label>
            <input type="text" class="form-input" id="gatewayMerchantId" value="${gatewayConfig.merchantId}" style="padding: 8px 12px; font-family: monospace;">
          </div>
          <div class="form-group">
            <label class="form-label" style="font-size: 11px;">Secret Token Signature</label>
            <input type="password" class="form-input" id="gatewaySecret" value="••••••••••••••••" style="padding: 8px 12px;">
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" style="font-size: 11px;">SMS Notification API Gateway</label>
          <select class="select-filter" id="gatewaySmsSelect" style="padding: 8px 12px; min-width: auto; width: 100%;">
            <option value="Twilio" ${gatewayConfig.smsGateway === "Twilio" ? "selected" : ""}>Twilio Messaging Portal</option>
            <option value="Gupshup" ${gatewayConfig.smsGateway === "Gupshup" ? "selected" : ""}>Gupshup Enterprise SMS</option>
            <option value="Fast2SMS" ${gatewayConfig.smsGateway === "Fast2SMS" ? "selected" : ""}>Fast2SMS Route API</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label" style="font-size: 11px;">SMS Sender ID Header</label>
          <input type="text" class="form-input" id="gatewaySmsSender" value="${gatewayConfig.smsSenderId}" style="padding: 8px 12px; font-family: monospace; text-transform: uppercase;">
        </div>

        <div style="border-top: 1px solid var(--border-color); padding-top: 12px; display: flex; flex-direction: column; gap: 8px;">
          <label class="gateway-toggle">
            <span class="toggle-switch">
              <input type="checkbox" id="gatewaySandboxCheckbox" ${gatewayConfig.sandboxMode ? "checked" : ""}>
              <span class="slider"></span>
            </span>
            <span>Enable Sandbox / Testing Mode</span>
          </label>

          <label class="gateway-toggle">
            <span class="toggle-switch">
              <input type="checkbox" id="gatewayEncryptCheckbox" ${gatewayConfig.encryptionEnabled ? "checked" : ""}>
              <span class="slider"></span>
            </span>
            <span>Enforce End-to-End Payload Encryption</span>
          </label>
        </div>

        <button class="btn btn-primary btn-sm btn-full" id="saveGatewayBtn" style="margin-top: 6px;">
          Save Security Schema
        </button>
      </div>
    </div>
  `;

  // Attach Events
  const saveBtn = container.querySelector("#saveGatewayBtn");
  saveBtn.addEventListener("click", () => {
    const paymentGateway = container.querySelector("#gatewayPaymentSelect").value;
    const merchantId = container.querySelector("#gatewayMerchantId").value;
    const smsGateway = container.querySelector("#gatewaySmsSelect").value;
    const smsSenderId = container.querySelector("#gatewaySmsSender").value;
    const sandboxMode = container.querySelector("#gatewaySandboxCheckbox").checked;
    const encryptionEnabled = container.querySelector("#gatewayEncryptCheckbox").checked;

    state.gatewayConfig = {
      paymentGateway,
      merchantId,
      sandboxMode,
      smsGateway,
      smsSenderId,
      encryptionEnabled
    };

    actions.showNotification("Gateway Saved", "Secure authorization details updated in active environment.");
  });
}
