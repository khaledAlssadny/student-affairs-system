// Employee Model Class
export default class Employee {
  constructor(id, name, email, phone, position, department) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.phone = phone;
    this.position = position;
    this.department = department;
  }

  // Create Employee from JSON object
  static fromJSON(json) {
    return new Employee(
      json.id,
      json.name,
      json.email,
      json.phone,
      json.position,
      json.department,
    );
  }

  // Convert Employee to JSON object
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      position: this.position,
      department: this.department,
    };
  }

  // Validate employee data
  validate() {
    const errors = [];

    if (!this.name || this.name.trim() === "") {
      errors.push("Name is required");
    }

    if (!this.email || this.email.trim() === "") {
      errors.push("Email is required");
    } else if (!this.isValidEmail(this.email)) {
      errors.push("Email is invalid");
    }

    if (!this.phone || this.phone.trim() === "") {
      errors.push("Phone is required");
    }

    if (!this.position || this.position.trim() === "") {
      errors.push("Position is required");
    }

    if (!this.department || this.department.trim() === "") {
      errors.push("Department is required");
    }

    return errors;
  }

  // Email validation helper
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
