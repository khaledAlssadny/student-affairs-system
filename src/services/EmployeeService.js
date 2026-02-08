import ApiService from "./ApiService.js";
import Employee from "../models/Employee.js";

// Employee Service - handles all employee-related API calls
export default class EmployeeService {
  constructor() {
    this.api = new ApiService();
    this.endpoint = "/employees";
  }

  // Get all employees with optional pagination and search
  async getAll(page = 1, limit = 10, search = "") {
    try {
      const params = {
        _page: page,
        _limit: limit,
      };

      // Add search parameter if provided
      if (search && search.trim() !== "") {
        params.q = search;
      }

      const data = await this.api.get(this.endpoint, params);

      // Convert JSON to Employee objects
      return data.map((item) => Employee.fromJSON(item));
    } catch (error) {
      console.error("Error fetching employees:", error);
      throw new Error("Failed to fetch employees");
    }
  }

  // Get single employee by ID
  async getById(id) {
    try {
      const data = await this.api.getById(this.endpoint, id);
      return Employee.fromJSON(data);
    } catch (error) {
      console.error("Error fetching employee:", error);
      throw new Error("Failed to fetch employee");
    }
  }

  // Create new employee
  async create(employee) {
    try {
      // Validate before sending
      const errors = employee.validate();
      if (errors.length > 0) {
        throw new Error(errors.join(", "));
      }

      const data = await this.api.post(this.endpoint, employee.toJSON());
      return Employee.fromJSON(data);
    } catch (error) {
      console.error("Error creating employee:", error);
      throw error;
    }
  }

  // Update existing employee
  async update(id, employee) {
    try {
      // Validate before sending
      const errors = employee.validate();
      if (errors.length > 0) {
        throw new Error(errors.join(", "));
      }

      const data = await this.api.put(this.endpoint, id, employee.toJSON());
      return Employee.fromJSON(data);
    } catch (error) {
      console.error("Error updating employee:", error);
      throw error;
    }
  }

  // Delete employee
  async delete(id) {
    try {
      return await this.api.delete(this.endpoint, id);
    } catch (error) {
      console.error("Error deleting employee:", error);
      throw new Error("Failed to delete employee");
    }
  }

  // Get employees sorted by field
  async getSorted(field, order = "asc") {
    try {
      const params = {
        _sort: field,
        _order: order,
      };

      const data = await this.api.get(this.endpoint, params);
      return data.map((item) => Employee.fromJSON(item));
    } catch (error) {
      console.error("Error sorting employees:", error);
      throw new Error("Failed to sort employees");
    }
  }

  // Get total count of employees
  async getCount() {
    try {
      const data = await this.api.get(this.endpoint);
      return data.length;
    } catch (error) {
      console.error("Error counting employees:", error);
      return 0;
    }
  }
}
