// Instructor Model Class
export default class Instructor {
  constructor(id, name, email, phone, department, specialization) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.phone = phone;
    this.department = department;
    this.specialization = specialization;
  }

  // Create Instructor from JSON object
  static fromJSON(json) {
    return new Instructor(
      json.id,
      json.name,
      json.email,
      json.phone,
      json.department,
      json.specialization,
    );
  }

  // Convert Instructor to JSON object
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      department: this.department,
      specialization: this.specialization,
    };
  }

  // Validate instructor data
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

    if (!this.department || this.department.trim() === "") {
      errors.push("Department is required");
    }

    if (!this.specialization || this.specialization.trim() === "") {
      errors.push("Specialization is required");
    }

    return errors;
  }

  // Email validation helper
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
