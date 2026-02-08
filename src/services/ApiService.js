// Base API Service for handling HTTP requests
export default class ApiService {
  constructor(baseURL = "http://localhost:3000") {
    this.baseURL = baseURL;
  }

  // GET request - fetch all or search/paginate
  async get(endpoint, params = {}) {
    try {
      const url = new URL(`${this.baseURL}${endpoint}`);

      // Add query parameters
      Object.keys(params).forEach((key) => {
        if (params[key] !== null && params[key] !== undefined) {
          url.searchParams.append(key, params[key]);
        }
      });

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("GET Error:", error);
      throw error;
    }
  }

  // GET by ID request
  async getById(endpoint, id) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}/${id}`);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("GET by ID Error:", error);
      throw error;
    }
  }

  // POST request - create new record
  async post(endpoint, data) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("POST Error:", error);
      throw error;
    }
  }

  // PUT request - update existing record
  async put(endpoint, id, data) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("PUT Error:", error);
      throw error;
    }
  }

  // DELETE request - remove record
  async delete(endpoint, id) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      return true;
    } catch (error) {
      console.error("DELETE Error:", error);
      throw error;
    }
  }
}
