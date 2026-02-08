import EmployeeService from "../services/EmployeeService.js";
import EmployeeView from "../views/EmployeeView.js";
import Employee from "../models/Employee.js";

export default class EmployeeController {
  constructor() {
    this.service = new EmployeeService();
    this.view = new EmployeeView("app-content");
    this.currentPage = 1;
    this.searchQuery = "";
    this.totalCount = 0;
  }

  // Initialize and load employees
  async init() {
    try {
      await this.loadEmployees();
      this.attachEventListeners();
    } catch (error) {
      this.view.showError("Failed to load employees");
      console.error(error);
    }
  }

  // Load employees from service
  async loadEmployees() {
    try {
      this.view.showLoading();

      // Get total count first
      this.totalCount = await this.service.getCount();

      // Get employees for current page
      const employees = await this.service.getAll(
        this.currentPage,
        10,
        this.searchQuery,
      );

      // Render the view
      this.view.render(employees, this.currentPage, this.totalCount);

      // Re-attach event listeners after rendering
      this.attachEventListeners();
    } catch (error) {
      this.view.showError("Failed to load employees");
      console.error(error);
    }
  }

  // Attach event listeners to buttons
  attachEventListeners() {
    // Add button
    const addBtn = document.getElementById("add-employee-btn");
    if (addBtn) {
      addBtn.addEventListener("click", () => this.showAddForm());
    }

    // Edit buttons
    const editButtons = document.querySelectorAll(".edit-btn");
    editButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.target.getAttribute("data-id");
        this.showEditForm(id);
      });
    });

    // Delete buttons
    const deleteButtons = document.querySelectorAll(".delete-btn");
    deleteButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.target.getAttribute("data-id");
        this.handleDelete(id);
      });
    });

    // Search box
    const searchBox = document.getElementById("search-employee");
    if (searchBox) {
      searchBox.addEventListener("input", (e) => {
        this.handleSearch(e.target.value);
      });
    }

    // Pagination buttons
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");

    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        const page = parseInt(e.target.getAttribute("data-page"));
        this.changePage(page);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        const page = parseInt(e.target.getAttribute("data-page"));
        this.changePage(page);
      });
    }
  }

  // Show add form
  showAddForm() {
    this.view.renderForm(null);
    this.attachFormListeners();
  }

  // Show edit form
  async showEditForm(id) {
    try {
      const employee = await this.service.getById(id);
      this.view.renderForm(employee);
      this.attachFormListeners(id);
    } catch (error) {
      this.view.showError("Failed to load employee");
      console.error(error);
    }
  }

  // Attach form event listeners
  attachFormListeners(editId = null) {
    const form = document.getElementById("employee-form");
    const cancelBtn = document.getElementById("cancel-btn");

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (editId) {
          this.handleUpdate(editId);
        } else {
          this.handleCreate();
        }
      });
    }

    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        this.view.closeForm();
      });
    }

    // Close modal when clicking outside
    const modal = document.getElementById("employee-modal");
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          this.view.closeForm();
        }
      });
    }
  }

  // Handle create employee
  async handleCreate() {
    try {
      const formData = this.view.getFormData();

      const employee = new Employee(
        null,
        formData.name,
        formData.email,
        formData.phone,
        formData.position,
        formData.department,
      );

      await this.service.create(employee);

      this.view.closeForm();
      this.view.showSuccess("Employee created successfully");
      await this.loadEmployees();
    } catch (error) {
      alert("Error: " + error.message);
      console.error(error);
    }
  }

  // Handle update employee
  async handleUpdate(id) {
    try {
      const formData = this.view.getFormData();

      const employee = new Employee(
        id,
        formData.name,
        formData.email,
        formData.phone,
        formData.position,
        formData.department,
      );

      await this.service.update(id, employee);

      this.view.closeForm();
      this.view.showSuccess("Employee updated successfully");
      await this.loadEmployees();
    } catch (error) {
      alert("Error: " + error.message);
      console.error(error);
    }
  }

  // Handle delete employee
  async handleDelete(id) {
    const confirmed = confirm("Are you sure you want to delete this employee?");

    if (confirmed) {
      try {
        await this.service.delete(id);
        this.view.showSuccess("Employee deleted successfully");
        await this.loadEmployees();
      } catch (error) {
        this.view.showError("Failed to delete employee");
        console.error(error);
      }
    }
  }

  // Handle search
  handleSearch(query) {
    this.searchQuery = query;
    this.currentPage = 1; // Reset to first page
    this.loadEmployees();
  }

  // Handle page change
  changePage(page) {
    this.currentPage = page;
    this.loadEmployees();
  }
}
