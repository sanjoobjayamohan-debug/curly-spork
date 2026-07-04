// Admin Employees Component - Janamithram Digital Service Center

export function renderAdminEmployees(container, state, actions) {
  const { employees } = state;

  container.innerHTML = `
    <div class="admin-card">
      <div class="admin-card-title">
        <span>👥 Digital Center Employee Directory</span>
        <button class="btn btn-secondary btn-sm" id="toggleAddEmpBtn">
          + Add Employee
        </button>
      </div>

      <!-- Add Employee Drawer Form (Hidden by default) -->
      <div id="addEmployeeFormWrapper" style="display: none; padding: 16px; border: 1px solid var(--border-color); border-radius: var(--radius-md); background-color: var(--bg-main); margin-bottom: 12px; animation: fadeIn 0.2s ease;">
        <h4 style="margin-bottom: 12px; font-size: 14px; font-weight: 700;">Register New Center Employee</h4>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <div class="form-group">
            <label class="form-label" style="font-size: 11px;">Full Name</label>
            <input type="text" class="form-input" id="newEmpName" placeholder="e.g. Rajesh Kumar" style="padding: 8px 12px;">
          </div>
          <div class="form-group">
            <label class="form-label" style="font-size: 11px;">Email Address</label>
            <input type="email" class="form-input" id="newEmpEmail" placeholder="e.g. rajesh@janamithram.org" style="padding: 8px 12px;">
          </div>
          <div class="form-group">
            <label class="form-label" style="font-size: 11px;">Role / Designation</label>
            <select class="select-filter" id="newEmpRole" style="padding: 8px 12px; min-width: auto; width: 100%;">
              <option value="Operator">Digital Operator</option>
              <option value="Junior Clerk">Junior Clerk</option>
              <option value="Senior Executive">Senior Executive</option>
              <option value="Center Administrator">Center Administrator</option>
            </select>
          </div>
          <div style="display: flex; gap: 10px; justify-content: flex-end; margin-top: 6px;">
            <button class="btn btn-outline btn-sm" id="cancelAddEmp">Cancel</button>
            <button class="btn btn-primary btn-sm" id="saveEmployeeBtn">Save Operator</button>
          </div>
        </div>
      </div>

      <div class="table-responsive">
        <table style="font-size: 12px;">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Full Name</th>
              <th>Role</th>
              <th>Email</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${employees.map(emp => `
              <tr>
                <td style="font-family: monospace; font-weight: bold; color: var(--text-muted);">${emp.id}</td>
                <td><strong style="color: var(--text-main); font-weight: 600;">${emp.name}</strong></td>
                <td>${emp.role}</td>
                <td>${emp.email}</td>
                <td>
                  <span class="status-badge status-completed" style="padding: 2px 6px; font-size: 10px;">
                    ${emp.status}
                  </span>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  // Attach Events
  const toggleBtn = container.querySelector("#toggleAddEmpBtn");
  const formWrapper = container.querySelector("#addEmployeeFormWrapper");
  const cancelBtn = container.querySelector("#cancelAddEmp");
  const saveBtn = container.querySelector("#saveEmployeeBtn");

  // Inputs
  const inputName = container.querySelector("#newEmpName");
  const inputEmail = container.querySelector("#newEmpEmail");
  const selectRole = container.querySelector("#newEmpRole");

  toggleBtn.addEventListener("click", () => {
    const isHidden = formWrapper.style.display === "none";
    formWrapper.style.display = isHidden ? "block" : "none";
    toggleBtn.textContent = isHidden ? "Close Drawer" : "+ Add Employee";
  });

  cancelBtn.addEventListener("click", () => {
    formWrapper.style.display = "none";
    toggleBtn.textContent = "+ Add Employee";
    inputName.value = "";
    inputEmail.value = "";
  });

  saveBtn.addEventListener("click", () => {
    const name = inputName.value.trim();
    const email = inputEmail.value.trim();
    const role = selectRole.value;

    if (!name || !email) {
      alert("Please fill in all employee fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    const newEmpId = `emp-0${state.employees.length + 1}`;
    const newEmployee = {
      id: newEmpId,
      name,
      role,
      email,
      status: "Active",
      dateAdded: new Date().toISOString().split("T")[0]
    };

    actions.addEmployee(newEmployee);
    // Show notification
    actions.showNotification("Employee Registered", `${name} is now added as a ${role}.`);
  });
}
