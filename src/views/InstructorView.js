import BaseView from "./BaseView.js";

export default class InstructorView extends BaseView {
  constructor(containerId = "app-content") {
    super(containerId);
  }

  // Render the main instructor view with table
  render(instructors, currentPage = 1, totalCount = 0) {
    const limit = 10;
    const totalPages = Math.ceil(totalCount / limit);

    this.container.innerHTML = `
            <div class="instructor-view">
                <h2>Instructors Management</h2>
                
                <!-- Action Bar -->
                <div class="action-bar">
                    <button class="btn btn-primary" id="add-instructor-btn">
                        + Add New Instructor
                    </button>
                    <input 
                        type="text" 
                        class="search-box" 
                        id="search-instructor" 
                        placeholder="Search instructors..."
                    />
                </div>

                <!-- Table -->
                <div class="table-container">
                    ${this.renderTable(instructors)}
                </div>

                <!-- Pagination -->
                ${this.renderPagination(currentPage, totalPages)}
            </div>
        `;
  }

  // Render the instructors table
  renderTable(instructors) {
    if (!instructors || instructors.length === 0) {
      return "<p>No instructors found.</p>";
    }

    return `
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Department</th>
                        <th>Specialization</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${instructors.map((instructor) => this.renderTableRow(instructor)).join("")}
                </tbody>
            </table>
        `;
  }

  // Render a single table row
  renderTableRow(instructor) {
    return `
            <tr data-id="${instructor.id}">
                <td>${instructor.id}</td>
                <td>${instructor.name}</td>
                <td>${instructor.email}</td>
                <td>${instructor.phone}</td>
                <td>${instructor.department}</td>
                <td>${instructor.specialization}</td>
                <td>
                    <button class="btn btn-warning btn-small edit-btn" data-id="${instructor.id}">
                        Edit
                    </button>
                    <button class="btn btn-danger btn-small delete-btn" data-id="${instructor.id}">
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
  renderForm(instructor = null) {
    const isEdit = instructor !== null;
    const title = isEdit ? "Edit Instructor" : "Add New Instructor";

    const modal = document.createElement("div");
    modal.className = "modal show";
    modal.id = "instructor-modal";

    modal.innerHTML = `
            <div class="modal-content">
                <h2>${title}</h2>
                <form id="instructor-form">
                    <div class="form-group">
                        <label for="name">Name *</label>
                        <input 
                            type="text" 
                            id="name" 
                            name="name" 
                            value="${instructor?.name || ""}"
                            required
                        />
                    </div>

                    <div class="form-group">
                        <label for="email">Email *</label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            value="${instructor?.email || ""}"
                            required
                        />
                    </div>

                    <div class="form-group">
                        <label for="phone">Phone *</label>
                        <input 
                            type="text" 
                            id="phone" 
                            name="phone" 
                            value="${instructor?.phone || ""}"
                            required
                        />
                    </div>

                    <div class="form-group">
                        <label for="department">Department *</label>
                        <input 
                            type="text" 
                            id="department" 
                            name="department" 
                            value="${instructor?.department || ""}"
                            required
                        />
                    </div>

                    <div class="form-group">
                        <label for="specialization">Specialization *</label>
                        <input 
                            type="text" 
                            id="specialization" 
                            name="specialization" 
                            value="${instructor?.specialization || ""}"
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
    const modal = document.getElementById("instructor-modal");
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
      department: document.getElementById("department").value.trim(),
      specialization: document.getElementById("specialization").value.trim(),
    };
  }
}
