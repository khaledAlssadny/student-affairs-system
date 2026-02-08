import InstructorController from "./controllers/InstructorController.js";
import EmployeeController from "./controllers/EmployeeController.js";

class App {
  constructor() {
    this.instructorController = new InstructorController();
    this.employeeController = new EmployeeController();
    this.currentTab = "instructors";
  }

  // Initialize the application
  async init() {
    console.log("App initialized");

    // Set up tab navigation
    this.setupTabNavigation();

    // Load initial tab (instructors)
    await this.switchTab("instructors");
  }

  // Setup tab navigation
  setupTabNavigation() {
    const tabButtons = document.querySelectorAll(".tab-btn");

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const tab = e.target.getAttribute("data-tab");
        this.switchTab(tab);
      });
    });
  }

  // Switch between tabs
  async switchTab(tab) {
    // Update active tab button
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.remove("active");
    });

    const activeBtn = document.querySelector(`[data-tab="${tab}"]`);
    if (activeBtn) {
      activeBtn.classList.add("active");
    }

    // Load appropriate controller
    this.currentTab = tab;

    if (tab === "instructors") {
      await this.instructorController.init();
    } else if (tab === "employees") {
      await this.employeeController.init();
    }
  }
}

// Start the application when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  const app = new App();
  app.init();
});
