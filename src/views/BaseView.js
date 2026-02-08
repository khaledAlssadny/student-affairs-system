// Base View - Common functionality for all views
export default class BaseView {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
  }

  // Clear the container
  clear() {
    if (this.container) {
      this.container.innerHTML = "";
    }
  }

  // Show loading spinner
  showLoading() {
    this.container.innerHTML = `
            <div class="loading">
                <p>Loading data...</p>
            </div>
        `;
  }

  // Show error message
  showError(message) {
    this.container.innerHTML = `
            <div class="message error">
                <strong>Error:</strong> ${message}
            </div>
        `;
  }

  // Show success message
  showSuccess(message) {
    const messageDiv = document.createElement("div");
    messageDiv.className = "message success";
    messageDiv.innerHTML = `<strong>Success:</strong> ${message}`;

    this.container.insertBefore(messageDiv, this.container.firstChild);

    // Auto-hide after 3 seconds
    setTimeout(() => {
      messageDiv.remove();
    }, 3000);
  }

  // Render method (to be overridden by child classes)
  render(data) {
    throw new Error("render() must be implemented by child class");
  }
}
