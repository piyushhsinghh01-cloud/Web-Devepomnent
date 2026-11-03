
const form = document.getElementById("passwordForm");
const formCard = document.getElementById("formCard");
const passwordList = document.getElementById("passwordList");
const message = document.getElementById("message");

const websiteInput = document.getElementById("website");
const urlInput = document.getElementById("url");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const editIdInput = document.getElementById("editId");

let passwords = [];
let visiblePasswords = new Set();

// Open form
document.getElementById("newBtn").addEventListener("click", () => {
  resetForm();
  formCard.classList.add("active");
  formCard.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("closeForm").addEventListener("click", closeForm);
document.getElementById("cancelBtn").addEventListener("click", closeForm);

function closeForm() {
  formCard.classList.remove("active");
  resetForm();
}

function resetForm() {
  form.reset();
  editIdInput.value = "";
  passwordInput.type = "password";
  document.getElementById("formTitle").textContent = "Add New Password";
  document.getElementById("saveBtn").innerHTML =
    '<i class="bi bi-shield-check me-2"></i>Save Password';
}

// Form password visibility
document.getElementById("formToggle").addEventListener("click", () => {
  const showing = passwordInput.type === "password";
  passwordInput.type = showing ? "text" : "password";

  document.getElementById("formToggle").innerHTML = showing
    ? '<i class="bi bi-eye-slash"></i>'
    : '<i class="bi bi-eye"></i>';

  document.getElementById("formToggle").setAttribute(
    "aria-label",
    showing ? "Hide password" : "Show password"
  );
});

// Feedback
function showMessage(text, type = "success") {
  message.replaceChildren();

  const alert = document.createElement("div");
  alert.className = `alert alert-${type} alert-dismissible fade show`;
  alert.setAttribute("role", "alert");
  alert.textContent = text;

  const close = document.createElement("button");
  close.type = "button";
  close.className = "btn-close";
  close.setAttribute("data-bs-dismiss", "alert");
  close.setAttribute("aria-label", "Close");

  // Remove alert without relying on Bootstrap JavaScript
  close.addEventListener("click", () => alert.remove());

  alert.append(close);
  message.append(alert);
}

// Add or update
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const website = websiteInput.value.trim();
  const url = urlInput.value.trim();
  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!website || !url || !username || !password.trim()) {
    showMessage("Please fill in all required fields.", "danger");
    return;
  }

  let validURL;

  try {
    validURL = new URL(url);
  } catch {
    showMessage("Please enter a valid website URL.", "danger");
    return;
  }

  if (!["http:", "https:"].includes(validURL.protocol)) {
    showMessage("Website URL must start with HTTP or HTTPS.", "danger");
    return;
  }

  const editId = Number(editIdInput.value);

  if (editId) {
    const index = passwords.findIndex(item => item.id === editId);

    if (index === -1) return;

    passwords[index] = {
      id: editId,
      website,
      url,
      username,
      password
    };

    visiblePasswords.delete(editId);
    showMessage("Password updated successfully!");
  } else {
    passwords.push({
      id: Date.now() + Math.random(),
      website,
      url,
      username,
      password
    });

    showMessage("Password added successfully!");
  }

  closeForm();
  renderPasswords();
});

// Search
document.getElementById("search").addEventListener("input", renderPasswords);

// Render entries dynamically
function renderPasswords() {
  passwordList.replaceChildren();

  document.getElementById("totalCount").textContent = passwords.length;

  const search = document.getElementById("search").value
    .trim()
    .toLowerCase();

  const filtered = passwords.filter(item =>
    item.website.toLowerCase().includes(search)
  );

  if (passwords.length === 0) {
    showEmpty(
      "bi-shield-lock",
      "No passwords saved yet.",
      "Add your first website credential!"
    );
    return;
  }

  if (filtered.length === 0) {
    showEmpty(
      "bi-search",
      "No matching websites found",
      "Try searching for another website."
    );
    return;
  }

  filtered.forEach(item => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";

    const card = document.createElement("div");
    card.className = "card password-card";

    const body = document.createElement("div");
    body.className = "card-body p-4";

    // Website header
    const header = document.createElement("div");
    header.className = "d-flex align-items-center gap-3 mb-4";

    const icon = document.createElement("div");
    icon.className = "website-icon";
    icon.innerHTML = '<i class="bi bi-globe2"></i>';

    const details = document.createElement("div");
    details.className = "overflow-hidden";

    const name = document.createElement("h6");
    name.className = "fw-bold mb-1";
    name.textContent = item.website;

    const websiteURL = document.createElement("a");
    websiteURL.className = "website-url text-decoration-none";
    websiteURL.textContent = item.url;
    websiteURL.href = item.url;
    websiteURL.target = "_blank";
    websiteURL.rel = "noopener noreferrer";

    details.append(name, websiteURL);
    header.append(icon, details);

    // Username
    const usernameSection = document.createElement("div");
    usernameSection.className = "mb-3";

    const usernameLabel = document.createElement("div");
    usernameLabel.className = "credential-label mb-1";
    usernameLabel.textContent = "Username / Email";

    const username = document.createElement("div");
    username.className = "credential-value";
    username.textContent = item.username;

    usernameSection.append(usernameLabel, username);

    // Password
    const passwordSection = document.createElement("div");
    passwordSection.className = "mb-4";

    const passwordLabel = document.createElement("div");
    passwordLabel.className = "credential-label mb-1";
    passwordLabel.textContent = "Password";

    const passwordRow = document.createElement("div");
    passwordRow.className = "d-flex align-items-center justify-content-between gap-2";

    const passwordText = document.createElement("span");
    passwordText.className = "credential-value password-value";

    const isVisible = visiblePasswords.has(item.id);
    passwordText.textContent = isVisible ? item.password : "••••••••";

    const toggle = document.createElement("button");
    toggle.className = "btn btn-sm btn-light action-btn";
    toggle.type = "button";
    toggle.innerHTML = isVisible
      ? '<i class="bi bi-eye-slash"></i>'
      : '<i class="bi bi-eye"></i>';

    toggle.setAttribute("aria-label", isVisible ? "Hide password" : "Show password");

    toggle.addEventListener("click", () => {
      if (visiblePasswords.has(item.id)) {
        visiblePasswords.delete(item.id);
      } else {
        visiblePasswords.add(item.id);
      }

      renderPasswords();
    });

    passwordRow.append(passwordText, toggle);
    passwordSection.append(passwordLabel, passwordRow);

    // Actions
    const actions = document.createElement("div");
    actions.className = "d-flex gap-2";

    const editButton = document.createElement("button");
    editButton.className = "btn btn-outline-primary action-btn flex-fill";
    editButton.innerHTML = '<i class="bi bi-pencil me-1"></i>Edit';
    editButton.addEventListener("click", () => editPassword(item.id));

    const deleteButton = document.createElement("button");
    deleteButton.className = "btn btn-outline-danger action-btn flex-fill";
    deleteButton.innerHTML = '<i class="bi bi-trash me-1"></i>Delete';
    deleteButton.addEventListener("click", () => deletePassword(item.id));

    actions.append(editButton, deleteButton);

    body.append(header, usernameSection, passwordSection, actions);
    card.append(body);
    col.append(card);
    passwordList.append(col);
  });
}

// Empty state
function showEmpty(icon, heading, description) {
  const empty = document.createElement("div");
  empty.className = "empty-state";

  const iconElement = document.createElement("i");
  iconElement.className = `bi ${icon}`;

  const title = document.createElement("h5");
  title.className = "fw-bold mt-3";
  title.textContent = heading;

  const text = document.createElement("p");
  text.className = "text-secondary mb-0";
  text.textContent = description;

  empty.append(iconElement, title, text);
  passwordList.append(empty);
}

// Edit
function editPassword(id) {
  const item = passwords.find(item => item.id === id);

  if (!item) return;

  websiteInput.value = item.website;
  urlInput.value = item.url;
  usernameInput.value = item.username;
  passwordInput.value = item.password;

  editIdInput.value = item.id;

  document.getElementById("formTitle").textContent = "Edit Password";
  document.getElementById("saveBtn").innerHTML =
    '<i class="bi bi-check-lg me-2"></i>Update Password';

  formCard.classList.add("active");
  formCard.scrollIntoView({ behavior: "smooth" });
}

// Delete
function deletePassword(id) {
  const confirmed = confirm("Are you sure you want to delete this password?");

  if (!confirmed) return;

  passwords = passwords.filter(item => item.id !== id);
  visiblePasswords.delete(id);

  renderPasswords();
  showMessage("Password deleted successfully!");
}

// Initial display
renderPasswords();
