import BaseView from "./BaseView.js";

export default class EmployeeView extends BaseView {
  constructor(containerId = "app-content") {
    super(containerId);
  }

  // Render the main employee view with table
  render(employees, currentPage = 1, totalCount = 0) {
    const limit = 10;
    const totalPages = Math.ceil(totalCount / limit);

    this.container.innerHTML = `
            <div class="employee-view">
                <h2>Employees Management</h2>
                
                <!-- Action Bar -->
                <div class="action-bar">
                    <button class="btn btn-primary" id="add-employee-btn">
                        + Add New Employee
                    </button>
                    <input 
                        type="text" 
                        class="search-box" 
                        id="search-employee" 
                        placeholder="Search employees..."
                    />
                </div>

                <!-- Table -->
                <div class="table-container">
                    ${this.renderTable(employees)}
                </div>

                <!-- Pagination -->
                ${this.renderPagination(currentPage, totalPages)}
            </div>
        `;
  }

  // Render the employees table
  renderTable(employees) {
    if (!employees || employees.length === 0) {
      return "<p>No employees found.</p>";
    }

    return `
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Position</th>
                        <th>Department</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${employees.map((employee) => this.renderTableRow(employee)).join("")}
                </tbody>
            </table>
        `;
  }

  // Render a single table row
  renderTableRow(employee) {
    return `
            <tr data-id="${employee.id}">
                <td>${employee.id}</td>
                <td>${employee.name}</td>
                <td>${employee.email}</td>
                <td>${employee.phone}</td>
                <td>${employee.position}</td>
                <td>${employee.department}</td>
                <td>
                    <button class="btn btn-warning btn-small edit-btn" data-id="${employee.id}">
                        Edit
                    </button>
                    <button class="btn btn-danger btn-small delete-btn" data-id="${employee.id}">
                        Delete
                    </button>
                </td>
            </tr>
        `;
  }

  // Render pagination controls
  renderPagination(currentPage, totalPages) {
    if (totalPages <= 1) {
      return "";
    }

    return `
            <div class="pagination">
                <button 
                    class="prev-btn" 
                    ${currentPage === 1 ? "disabled" : ""}
                    data-page="${currentPage - 1}"
                >
                    Previous
                </button>
                
                <span>Page ${currentPage} of ${totalPages}</span>
                
                <button 
                    class="next-btn" 
                    ${currentPage === totalPages ? "disabled" : ""}
                    data-page="${currentPage + 1}"
                >
                    Next
                </button>
            </div>
        `;
  }

  // Render form modal for add/edit
  renderForm(employee = null) {
    const isEdit = employee !== null;
    const title = isEdit ? "Edit Employee" : "Add New Employee";

    const modal = document.createElement("div");
    modal.className = "modal show";
    modal.id = "employee-modal";

    modal.innerHTML = `
            <div class="modal-content">
                <h2>${title}</h2>
                <form id="employee-form">
                    <div class="form-group">
                        <label for="name">Name *</label>
                        <input 
                            type="text" 
                            id="name" 
                            name="name" 
                            value="${employee?.name || ""}"
                            required
                        />
                    </div>

                    <div class="form-group">
                        <label for="email">Email *</label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            value="${employee?.email || ""}"
                            required
                        />
                    </div>

                    <div class="form-group">
                        <label for="phone">Phone *</label>
                        <input 
                            type="text" 
                            id="phone" 
                            name="phone" 
                            value="${employee?.phone || ""}"
                            required
                        />
                    </div>

                    <div class="form-group">
                        <label for="position">Position *</label>
                        <input 
                            type="text" 
                            id="position" 
                            name="position" 
                            value="${employee?.position || ""}"
                            required
                        />
                    </div>

                    <div class="form-group">
                        <label for="department">Department *</label>
                        <input 
                            type="text" 
                            id="department" 
                            name="department" 
                            value="${employee?.department || ""}"
                            required
                        />
                    </div>

                    <div class="form-group">
                        <button type="submit" class="btn btn-success">
                            ${isEdit ? "Update" : "Create"}
                        </button>
                        <button type="button" class="btn btn-danger" id="cancel-btn">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        `;

    document.body.appendChild(modal);
  }

  // Close and remove modal
  closeForm() {
    const modal = document.getElementById("employee-modal");
    if (modal) {
      modal.remove();
    }
  }

  // Get form data
  getFormData() {
    return {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      position: document.getElementById("position").value.trim(),
      department: document.getElementById("department").value.trim(),
    };
  }
}
