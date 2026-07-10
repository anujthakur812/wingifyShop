const ACCOUNT_KEY = "wingifyShop_account";

function getAccount() {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNT_KEY)) || null;
  } catch {
    return null;
  }
}

function saveAccount(data) {
  localStorage.setItem(ACCOUNT_KEY, JSON.stringify(data));
  updateAccountUI();
}

function logout() {
  localStorage.removeItem(ACCOUNT_KEY);
  updateAccountUI();
  showToast("Logged out successfully");
}

function updateAccountUI() {
  const account = getAccount();
  const accountLabel = document.getElementById("account-label");
  const accountDropdown = document.getElementById("account-dropdown");
  const logoutBtn = document.getElementById("logout-btn");

  if (!accountLabel) return;

  if (account) {
    accountLabel.textContent = account.firstName;
    if (accountDropdown) accountDropdown.style.display = "block";
    if (logoutBtn) logoutBtn.style.display = "block";
  } else {
    accountLabel.textContent = "Account";
    if (accountDropdown) accountDropdown.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "none";
  }
}

function initAccountForm() {
  const form = document.getElementById("signup-form");
  if (!form) return;

  const account = getAccount();
  if (account) {
    document.getElementById("firstName").value = account.firstName;
    document.getElementById("lastName").value = account.lastName;
    document.getElementById("email").value = account.email;
    document.getElementById("phone").value = account.phone;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = {
      firstName: document.getElementById("firstName").value.trim(),
      lastName: document.getElementById("lastName").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
    };

    if (!data.firstName || !data.lastName || !data.email || !data.phone) {
      showToast("Please fill in all fields");
      return;
    }

    saveAccount(data);
    showToast(`Welcome, ${data.firstName}!`);
  });
}

function initAccountDropdown() {
  const toggle = document.getElementById("account-toggle");
  const dropdown = document.getElementById("account-menu");
  const logoutBtn = document.getElementById("logout-btn");

  if (toggle && dropdown) {
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdown.classList.toggle("open");
    });

    document.addEventListener("click", () => {
      dropdown.classList.remove("open");
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      logout();
      dropdown?.classList.remove("open");
    });
  }
}
