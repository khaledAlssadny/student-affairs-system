import ApiService from "./ApiService.js";
import Instructor from "../models/Instructor.js";

// Instructor Service - handles all instructor-related API calls
export default class InstructorService {
  constructor() {
    this.api = new ApiService();
    this.endpoint = "/instructors";
  }

  // Get all instructors with optional pagination and search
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

      // Convert JSON to Instructor objects
      return data.map((item) => Instructor.fromJSON(item));
    } catch (error) {
      console.error("Error fetching instructors:", error);
      throw new Error("Failed to fetch instructors");
    }
  }

  // Get single instructor by ID
  async getById(id) {
    try {
      const data = await this.api.getById(this.endpoint, id);
      return Instructor.fromJSON(data);
    } catch (error) {
      console.error("Error fetching instructor:", error);
      throw new Error("Failed to fetch instructor");
    }
  }

  // Create new instructor
  async create(instructor) {
    try {
      // Validate before sending
      const errors = instructor.validate();
      if (errors.length > 0) {
        throw new Error(errors.join(", "));
      }

      const data = await this.api.post(this.endpoint, instructor.toJSON());
      return Instructor.fromJSON(data);
    } catch (error) {
      console.error("Error creating instructor:", error);
      throw error;
    }
  }

  // Update existing instructor
  async update(id, instructor) {
    try {
      // Validate before sending
      const errors = instructor.validate();
      if (errors.length > 0) {
        throw new Error(errors.join(", "));
      }

      const data = await this.api.put(this.endpoint, id, instructor.toJSON());
      return Instructor.fromJSON(data);
    } catch (error) {
      console.error("Error updating instructor:", error);
      throw error;
    }
  }

  // Delete instructor
  async delete(id) {
    try {
      return await this.api.delete(this.endpoint, id);
    } catch (error) {
      console.error("Error deleting instructor:", error);
      throw new Error("Failed to delete instructor");
    }
  }

  // Get instructors sorted by field
  async getSorted(field, order = "asc") {
    try {
      const params = {
        _sort: field,
        _order: order,
      };

      const data = await this.api.get(this.endpoint, params);
      return data.map((item) => Instructor.fromJSON(item));
    } catch (error) {
      console.error("Error sorting instructors:", error);
      throw new Error("Failed to sort instructors");
    }
  }

  // Get total count of instructors
  async getCount() {
    try {
      const data = await this.api.get(this.endpoint);
      return data.length;
    } catch (error) {
      console.error("Error counting instructors:", error);
      return 0;
    }
  }
}
