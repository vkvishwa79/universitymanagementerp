(function () {
  const indexForm =
    document.getElementById("loginForm") ||
    document.getElementById("indexForm");
  const errorDiv = document.getElementById("errorMessage");

  const VALID_CREDENTIALS = [{ username: "vivek", password: "123456" }];

  function validateCredentials(username, password) {
    if (!username || !password) return false;
    return VALID_CREDENTIALS.some(
      (cred) =>
        cred.username.toLowerCase() === username.toLowerCase() &&
        cred.password === password,
    );
  }

  function loadRememberedCredentials() {
    const rememberedUser = localStorage.getItem("erp_remembered_user");
    if (rememberedUser) {
      const usernameField = document.getElementById("username");
      const rememberCheck = document.getElementById("remember");
      if (usernameField) usernameField.value = rememberedUser;
      if (rememberCheck) rememberCheck.checked = true;
    }
  }

  function saveCredentials(username, remember) {
    if (remember) {
      localStorage.setItem("erp_remembered_user", username);
    } else {
      localStorage.removeItem("erp_remembered_user");
    }
  }

  function showError(message) {
    if (errorDiv) {
      errorDiv.style.display = "flex";
      errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
      setTimeout(() => {
        if (errorDiv) errorDiv.style.display = "none";
      }, 4000);
    }
  }

  if (indexForm) {
    indexForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const usernameInput = document.getElementById("username");
      const passwordInput = document.getElementById("password");
      const rememberCheck = document.getElementById("remember");
      const username = usernameInput ? usernameInput.value.trim() : "";
      const password = passwordInput ? passwordInput.value : "";
      const remember = rememberCheck ? rememberCheck.checked : false;

      if (!username || !password) {
        showError("Please enter both username and password.");
        return;
      }

      if (validateCredentials(username, password)) {
        saveCredentials(username, remember);
        if (errorDiv) errorDiv.style.display = "none";
        window.location.href = "dashboard.html";
      } else {
        showError("Invalid username or password. Please try again.");
        if (passwordInput) passwordInput.value = "";
      }
    });
  }

  loadRememberedCredentials();

  const usernameField = document.getElementById("username");
  const passwordField = document.getElementById("password");
  if (usernameField) {
    usernameField.addEventListener("input", () => {
      if (errorDiv) errorDiv.style.display = "none";
    });
  }
  if (passwordField) {
    passwordField.addEventListener("input", () => {
      if (errorDiv) errorDiv.style.display = "none";
    });
  }

  const forgotLink = document.querySelector(".forgot-password");
  if (forgotLink) {
    forgotLink.addEventListener("click", (e) => {
      e.preventDefault();
      alert(
        "Password reset link will be sent to your registered email address.\nPlease contact IT support for assistance.",
      );
    });
  }

  const navLinks = document.querySelectorAll(".nav-links a, .quick-badge");
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      if (this.getAttribute("href") === "#") {
        e.preventDefault();
        if (this.innerText.includes("Home") || this.querySelector(".fa-home")) {
          alert("Welcome to University ERP homepage. (Demo)");
        } else if (this.innerText.includes("Mail")) {
          alert("Mail center: You have 3 new messages. (Demo)");
        } else if (this.querySelector(".fa-headset")) {
          alert(
            "Helpdesk: Please call 1800-UNI-HELP or email support@university.edu",
          );
        } else if (this.querySelector(".fa-bell")) {
          alert("Notifications: No new alerts at this moment.");
        }
      }
    });
  });

  const featureCards = document.querySelectorAll(".feature-card a");
  featureCards.forEach((cardLink) => {
    cardLink.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href && (href.includes(".php") || href.includes("/"))) {
        console.log(`Navigating to: ${href}`);
      }
    });
  });
})();
