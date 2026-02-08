import InstructorService from "../services/InstructorService.js";
import InstructorView from "../views/InstructorView.js";
import Instructor from "../models/Instructor.js";

export default class InstructorController {
  constructor() {
    this.service = new InstructorService();
    this.view = new InstructorView("app-content");
    this.currentPage = 1;
    this.searchQuery = "";
    this.totalCount = 0;
  }

  // Initialize and load instructors
  async init() {
    try {
      await this.loadInstructors();
      this.attachEventListeners();
    } catch (error) {
      this.view.showError("Failed to load instructors");
      console.error(error);
    }
  }

  // Load instructors from service
  // async loadInstructors() {
  //   try {
  //     this.view.showLoading();

  //     // Get total count first
  //     this.totalCount = await this.service.getCount();

  //     // Get instructors for current page
  //     const instructors = await this.service.getAll(
  //       this.currentPage,
  //       10,
  //       this.searchQuery,
  //     );

  //     // Render the view
  //     this.view.render(instructors, this.currentPage, this.totalCount);

  //     // Re-attach event listeners after rendering
  //     this.attachEventListeners();
  //   } catch (error) {
  //     this.view.showError("Failed to load instructors");
  //     console.error(error);
  //   }
  // }
  // Load instructors from service
  async loadInstructors() {
    try {
      this.view.showLoading();

      // If searching, get all matching results (no pagination)
      if (this.searchQuery && this.searchQuery.trim() !== "") {
        const instructors = await this.service.getAll(
          1,
          1000,
          this.searchQuery,
        );
        this.totalCount = instructors.length;

        // Manual pagination for search results
        const startIndex = (this.currentPage - 1) * 10;
        const endIndex = startIndex + 10;
        const paginatedInstructors = instructors.slice(startIndex, endIndex);

        this.view.render(
          paginatedInstructors,
          this.currentPage,
          this.totalCount,
        );
      } else {
        // Normal pagination without search
        this.totalCount = await this.service.getCount();
        const instructors = await this.service.getAll(this.currentPage, 10, "");
        this.view.render(instructors, this.currentPage, this.totalCount);
      }

      // Re-attach event listeners after rendering
      this.attachEventListeners();
    } catch (error) {
      this.view.showError("Failed to load instructors");
      console.error(error);
    }
  }

  // Attach event listeners to buttons
  attachEventListeners() {
    // Add button
    const addBtn = document.getElementById("add-instructor-btn");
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
    const searchBox = document.getElementById("search-instructor");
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
      const instructor = await this.service.getById(id);
      this.view.renderForm(instructor);
      this.attachFormListeners(id);
    } catch (error) {
      this.view.showError("Failed to load instructor");
      console.error(error);
    }
  }

  // Attach form event listeners
  attachFormListeners(editId = null) {
    const form = document.getElementById("instructor-form");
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
    const modal = document.getElementById("instructor-modal");
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          this.view.closeForm();
        }
      });
    }
  }

  // Handle create instructor
  async handleCreate() {
    try {
      const formData = this.view.getFormData();

      const instructor = new Instructor(
        null,
        formData.name,
        formData.email,
        formData.phone,
        formData.department,
        formData.specialization,
      );

      await this.service.create(instructor);

      this.view.closeForm();
      this.view.showSuccess("Instructor created successfully");
      await this.loadInstructors();
    } catch (error) {
      alert("Error: " + error.message);
      console.error(error);
    }
  }

  // Handle update instructor
  async handleUpdate(id) {
    try {
      const formData = this.view.getFormData();

      const instructor = new Instructor(
        id,
        formData.name,
        formData.email,
        formData.phone,
        formData.department,
        formData.specialization,
      );

      await this.service.update(id, instructor);

      this.view.closeForm();
      this.view.showSuccess("Instructor updated successfully");
      await this.loadInstructors();
    } catch (error) {
      alert("Error: " + error.message);
      console.error(error);
    }
  }

  // Handle delete instructor
  async handleDelete(id) {
    const confirmed = confirm(
      "Are you sure you want to delete this instructor?",
    );

    if (confirmed) {
      try {
        await this.service.delete(id);
        this.view.showSuccess("Instructor deleted successfully");
        await this.loadInstructors();
      } catch (error) {
        this.view.showError("Failed to delete instructor");
        console.error(error);
      }
    }
  }

  // Handle search
  handleSearch(query) {
    console.log("Searching for:", query); // Debug log
    this.searchQuery = query.trim();
    this.currentPage = 1; // Reset to first page
    this.loadInstructors();
  }

  // Handle page change
  changePage(page) {
    this.currentPage = page;
    this.loadInstructors();
  }
}
