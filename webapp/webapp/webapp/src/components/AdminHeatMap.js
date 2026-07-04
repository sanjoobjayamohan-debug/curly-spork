// Service Heat Map Component - Janamithram Digital Service Center

export function renderAdminHeatMap(container, state, actions) {
  const { services, transactions } = state;

  // Aggregate transaction counts per service
  const serviceCounts = {};
  
  // Pre-fill with all service IDs
  services.forEach(srv => {
    serviceCounts[srv.name] = 0;
  });

  // Count matches in transaction logs
  transactions.forEach(tx => {
    // Some transactions might be recharges, filter those out
    if (tx.serviceName !== "Wallet Recharge" && serviceCounts[tx.serviceName] !== undefined) {
      serviceCounts[tx.serviceName] += 1;
    } else if (tx.serviceName !== "Wallet Recharge") {
      serviceCounts[tx.serviceName] = 1;
    }
  });

  // Map services to counts
  const heatmapData = services.map(srv => {
    return {
      id: srv.id,
      name: srv.name,
      level: srv.level,
      count: serviceCounts[srv.name] || 0
    };
  });

  // Sort by count descending to show hotspots first
  heatmapData.sort((a, b) => b.count - a.count);

  container.innerHTML = `
    <div class="admin-card">
      <div class="admin-card-title">
        <span>📊 Service Transaction Heat Map</span>
        <span style="font-size: 11px; background-color: var(--success-light); color: var(--success-color); padding: 2px 8px; border-radius: 20px; font-weight: 700;">Live Feed</span>
      </div>

      <div class="heatmap-container">
        <p class="heatmap-description">
          Visualizing transaction density across all digitizing portals. Grid cells adapt in color intensity depending on the volume of service applications received at the counters.
        </p>

        <div class="heatmap-grid">
          ${heatmapData.map(item => {
            let intensityClass = "intensity-low";
            let intensityLabel = "Low (0-1)";

            if (item.count >= 6) {
              intensityClass = "intensity-extreme";
              intensityLabel = "Hotspot (6+)";
            } else if (item.count >= 4) {
              intensityClass = "intensity-high";
              intensityLabel = "High (4-5)";
            } else if (item.count >= 2) {
              intensityClass = "intensity-medium";
              intensityLabel = "Medium (2-3)";
            }

            return `
              <div class="heatmap-cell ${intensityClass}" title="Click to view ledger details for ${item.name}">
                <span class="heatmap-cell-name">${item.name}</span>
                <span class="heatmap-cell-count">${item.count}</span>
                <span class="heatmap-cell-label">${intensityLabel} txs</span>
              </div>
            `;
          }).join("")}
        </div>

        <div class="heatmap-legend">
          <div class="legend-item">
            <span class="legend-color" style="background-color: rgba(37, 99, 235, 0.05);"></span>
            <span>Low (0-1 tx)</span>
          </div>
          <div class="legend-item">
            <span class="legend-color" style="background-color: rgba(37, 99, 235, 0.15);"></span>
            <span>Medium (2-3 txs)</span>
          </div>
          <div class="legend-item">
            <span class="legend-color" style="background-color: rgba(37, 99, 235, 0.3);"></span>
            <span>High (4-5 txs)</span>
          </div>
          <div class="legend-item">
            <span class="legend-color" style="background-color: rgba(37, 99, 235, 0.5);"></span>
            <span>Hotspot (6+ txs)</span>
          </div>
        </div>
      </div>
    </div>
  `;
}
