// Wallet and Transaction Ledger Component - Janamithram Digital Service Center

export function renderWallet(container, state, actions) {
  const { walletBalance, transactions } = state;

  container.innerHTML = `
    <div class="view-container">
      <div class="section-header">
        <div class="section-title">
          <h2>Center Wallet & Ledger</h2>
          <p>Manage your balance, add funds, and view all historical transaction ledgers</p>
        </div>
      </div>

      <div class="wallet-grid">
        <!-- Left Side: Wallet Balance and Deposits -->
        <div style="display: flex; flex-direction: column; gap: 20px;">
          <div class="wallet-card-custom">
            <div>
              <div class="wallet-label">Janamithram Service Wallet</div>
              <div class="wallet-balance-val">₹${walletBalance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            </div>
            <div>
              <div class="wallet-number">JNAM •••• •••• 9823</div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px; font-size: 11px; opacity: 0.8;">
                <span>ACTIVE CENTER</span>
                <span>SECURE PAY WALLET</span>
              </div>
            </div>
          </div>

          <div class="fund-controls">
            <h3 style="font-size: 15px; font-weight: 700;">Add Funds to Wallet</h3>
            <div class="form-group">
              <label class="form-label" for="depositAmount">Enter Amount (₹)</label>
              <input type="number" class="form-input" id="depositAmount" placeholder="e.g. 1000" min="10">
            </div>
            
            <div class="preset-amounts">
              <button class="preset-btn" data-val="500">₹500</button>
              <button class="preset-btn" data-val="1000">₹1000</button>
              <button class="preset-btn" data-val="2000">₹2000</button>
              <button class="preset-btn" data-val="5000">₹5000</button>
            </div>

            <button class="btn btn-primary btn-full" id="loadWalletBtn" style="margin-top: 8px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect><line x1="12" y1="20" x2="12" y2="4"></line><line x1="4" y1="12" x2="20" y2="12"></line></svg>
              Deposit via Secure Gateway
            </button>
          </div>
        </div>

        <!-- Right Side: Transactions Ledger -->
        <div class="ledger-wrapper">
          <div class="ledger-header">
            <h3>Recent Service Transactions Ledger</h3>
            <span style="font-size: 12px; color: var(--text-muted); font-weight: 500;">
              Total transactions: <strong>${transactions.length}</strong>
            </span>
          </div>

          <div class="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Service Description</th>
                  <th>Customer Name</th>
                  <th>Operator</th>
                  <th>Date & Time</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${transactions.length > 0 ? transactions.slice().reverse().map(tx => `
                  <tr>
                    <td class="tx-id">${tx.id}</td>
                    <td><strong style="color: var(--text-main); font-weight: 600;">${tx.serviceName}</strong></td>
                    <td>${tx.customerName}</td>
                    <td><span style="font-size: 12px; color: var(--text-muted);">${tx.employeeName || 'System'}</span></td>
                    <td style="color: var(--text-muted); white-space: nowrap;">${tx.date}</td>
                    <td>
                      <span class="tx-type ${tx.type === 'Credit' ? 'tx-type-credit' : 'tx-type-debit'}">
                        ${tx.type === 'Credit' ? '+' : '-'} ${tx.type}
                      </span>
                    </td>
                    <td><strong>₹${tx.amount}</strong></td>
                    <td>
                      <span class="status-badge ${tx.status === 'Completed' ? 'status-completed' : 'status-progress'}">
                        ${tx.status}
                      </span>
                    </td>
                  </tr>
                `).join("") : `
                  <tr>
                    <td colspan="8" class="empty-state">
                      <div class="empty-icon">💸</div>
                      <h3 class="empty-title">No transactions recorded</h3>
                      <p>Completed billings will populate this ledger.</p>
                    </td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;

  // Attach Events
  const depositInput = container.querySelector("#depositAmount");
  const loadBtn = container.querySelector("#loadWalletBtn");

  // Preset Buttons
  container.querySelectorAll(".preset-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      depositInput.value = btn.getAttribute("data-val");
    });
  });

  // Action on Load
  loadBtn.addEventListener("click", () => {
    const amount = parseFloat(depositInput.value);
    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid deposit amount.");
      return;
    }

    // Trigger dynamic secure gateway modal check
    actions.openModal({
      title: "🔒 Secure Payment Gateway Portal",
      body: `
        <div style="font-size: 14px; text-align: center; padding: 10px 0;">
          <div style="font-size: 40px; margin-bottom: 12px;">🛡️</div>
          <h4 style="font-weight: 700; font-size: 16px; margin-bottom: 6px;">Janamithram Instant Settlement</h4>
          <p style="color: var(--text-muted); font-size: 13px; max-width: 320px; margin: 0 auto 20px auto;">
            You are securely adding funds using the configured merchant gateway credentials.
          </p>
          
          <div style="background-color: var(--bg-main); padding: 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color); text-align: left; display: inline-block; width: 100%; max-width: 340px; margin-bottom: 16px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
              <span style="color: var(--text-muted);">Bill To:</span>
              <strong style="color: var(--text-main);">Digital Center Admin</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
              <span style="color: var(--text-muted);">Gateway Config:</span>
              <strong style="color: var(--success-color); font-size: 12px;">Active (${state.gatewayConfig?.paymentGateway || 'MobiKwik'} Gateway)</strong>
            </div>
            <div style="display: flex; justify-content: space-between; border-top: 1px dashed var(--border-color); padding-top: 8px; margin-top: 8px;">
              <span style="color: var(--text-main); font-weight: 700;">Amount:</span>
              <strong style="color: var(--primary-color); font-size: 16px; font-weight: 800;">₹${amount}</strong>
            </div>
          </div>

          <div style="font-size: 11px; color: var(--text-light); display: flex; align-items: center; justify-content: center; gap: 4px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            256-bit SSL Encrypted Transaction
          </div>
        </div>
      `,
      footer: `
        <button class="btn btn-secondary btn-sm" id="cancelGatewayBtn">Cancel</button>
        <button class="btn btn-primary btn-sm" id="confirmGatewayBtn">Verify & Authorize Pay</button>
      `
    });

    // Handle Gateway Interaction
    const confirmBtn = document.querySelector("#confirmGatewayBtn");
    const cancelBtn = document.querySelector("#cancelGatewayBtn");

    confirmBtn.addEventListener("click", () => {
      actions.addFunds(amount);
      actions.closeModal();
      depositInput.value = "";
      // Show notification
      actions.showNotification("Funds Deposited", `Successfully credited ₹${amount} to your Janamithram Wallet.`);
    });

    cancelBtn.addEventListener("click", () => {
      actions.closeModal();
    });
  });
}
