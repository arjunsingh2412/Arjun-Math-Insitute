// Arjun Math Institute - Interactive Functionality

const WHATSAPP_NUMBER = "917078192392";

// 1. Dynamic Footer Year
const yearEl = document.getElementById("currentYear");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// 2. Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 3. Interactive Fee Calculator
const calcBatch = document.getElementById("calcBatch");
const calcCount = document.getElementById("calcCount");
const decBtn = document.getElementById("decBtn");
const incBtn = document.getElementById("incBtn");
const totalFeeEl = document.getElementById("totalFee");
const feeBreakdownEl = document.getElementById("feeBreakdown");
const calcWaBtn = document.getElementById("calcWaBtn");

function updateFeeCalculator() {
  if (!calcBatch || !calcCount || !totalFeeEl || !feeBreakdownEl || !calcWaBtn) return;

  const selectedOption = calcBatch.options[calcBatch.selectedIndex];
  const pricePerStudent = Number(calcBatch.value);
  const label = selectedOption.getAttribute("data-label") || selectedOption.text;
  const count = Math.max(1, Math.min(10, Number(calcCount.value) || 1));
  const total = pricePerStudent * count;

  totalFeeEl.textContent = `₹${total}`;
  feeBreakdownEl.textContent = `${count} ${count === 1 ? "बच्चा" : "बच्चे"} × ₹${pricePerStudent} (${label})`;

  const message =
    `नमस्ते, मुझे अर्जुन मैथ इंस्टीट्यूट में एडमिशन के बारे में पूछना है।\n` +
    `बैच: ${label}\n` +
    `बच्चों की संख्या: ${count}\n` +
    `अनुमानित मासिक फ़ीस: ₹${total}`;

  calcWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

if (calcBatch && calcCount && decBtn && incBtn) {
  calcBatch.addEventListener("change", updateFeeCalculator);

  decBtn.addEventListener("click", () => {
    const val = Number(calcCount.value) || 1;
    if (val > 1) {
      calcCount.value = val - 1;
      updateFeeCalculator();
    }
  });

  incBtn.addEventListener("click", () => {
    const val = Number(calcCount.value) || 1;
    if (val < 10) {
      calcCount.value = val + 1;
      updateFeeCalculator();
    }
  });

  updateFeeCalculator();
}

// 4. FAQ Accordion
document.querySelectorAll(".faq-item").forEach((item) => {
  const button = item.querySelector(".faq-question");
  if (!button) return;

  button.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    // Close others
    document.querySelectorAll(".faq-item.open").forEach((openItem) => {
      openItem.classList.remove("open");
      const openBtn = openItem.querySelector(".faq-question");
      if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

// 5. Inquiry Form -> Opens WhatsApp with Pre-filled Message
const inquiryForm = document.getElementById("inquiryForm");
if (inquiryForm) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const selectedClass = document.getElementById("studentClass").value;
    const phone = document.getElementById("parentPhone").value.trim();
    const note = document.getElementById("studentNote").value.trim();

    let message = `नमस्ते, मुझे अर्जुन मैथ इंस्टीट्यूट में एडमिशन की जानकारी चाहिए।\n`;
    message += `छात्र का नाम: ${name}\n`;
    message += `चुना गया बैच: ${selectedClass}\n`;
    message += `मोबाइल नंबर: ${phone}`;
    if (note) {
      message += `\nसंदेश: ${note}`;
    }

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener");
  });
}

// 6. Scroll Reveal Animations
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("in-view"));
}

// 7. Scroll-to-Top Button
const scrollTopBtn = document.getElementById("scrollTopBtn");
if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 8. Sign-In & Registration Portal Modal (Demo localStorage Auth)
const USERS_KEY = "arjun_institute_users";
const SESSION_KEY = "arjun_institute_session";
const DISMISS_KEY = "arjun_institute_auth_dismissed";

const authModal = document.getElementById("authModal");
const openAuthBtn = document.getElementById("openAuthBtn");
const closeAuthBtn = document.getElementById("closeAuthBtn");
const skipAuthBtn = document.getElementById("skipAuthBtn");
const navUser = document.getElementById("navUser");
const navUserName = document.getElementById("navUserName");
const logoutBtn = document.getElementById("logoutBtn");
const authTabs = document.querySelectorAll(".auth-tab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const authAlert = document.getElementById("authAlert");
const regSendWaBtn = document.getElementById("regSendWaBtn");

function getStoredUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveStoredUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSessionUser() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

function showAuthAlert(message, type) {
  if (!authAlert) return;
  authAlert.textContent = message;
  authAlert.className = `auth-alert ${type}`;
  authAlert.hidden = false;
}

function clearAuthAlert() {
  if (!authAlert) return;
  authAlert.hidden = true;
  authAlert.textContent = "";
}

function switchAuthTab(tabName) {
  clearAuthAlert();
  authTabs.forEach((tab) => {
    const active = tab.getAttribute("data-tab") === tabName;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  if (loginForm && registerForm) {
    loginForm.hidden = tabName !== "login";
    registerForm.hidden = tabName !== "register";
  }
}

function openAuthModal(defaultTab = "login") {
  if (!authModal) return;
  switchAuthTab(defaultTab);
  authModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeAuthModal(markDismissed = false) {
  if (!authModal) return;
  authModal.hidden = true;
  document.body.style.overflow = "";
  clearAuthAlert();
  if (markDismissed) {
    sessionStorage.setItem(DISMISS_KEY, "1");
  }
}

function renderAuthState() {
  const user = getSessionUser();
  if (user && openAuthBtn && navUser && navUserName) {
    openAuthBtn.hidden = true;
    navUser.hidden = false;
    navUserName.textContent = user.name;
  } else if (openAuthBtn && navUser) {
    openAuthBtn.hidden = false;
    navUser.hidden = true;
  }
}

if (authModal) {
  authTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      switchAuthTab(tab.getAttribute("data-tab"));
    });
  });

  if (openAuthBtn) {
    openAuthBtn.addEventListener("click", () => {
      if (navLinks) navLinks.classList.remove("open");
      openAuthModal("login");
    });
  }

  if (closeAuthBtn) {
    closeAuthBtn.addEventListener("click", () => closeAuthModal(true));
  }

  if (skipAuthBtn) {
    skipAuthBtn.addEventListener("click", () => closeAuthModal(true));
  }

  authModal.addEventListener("click", (event) => {
    if (event.target === authModal) {
      closeAuthModal(true);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !authModal.hidden) {
      closeAuthModal(true);
    }
  });

  // Handle Sign In
  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const phone = document.getElementById("loginPhone").value.trim();
      const password = document.getElementById("loginPassword").value;
      const users = getStoredUsers();
      const matched = users.find((u) => u.phone === phone && u.password === password);

      if (!matched) {
        showAuthAlert("मोबाइल नंबर या पासवर्ड गलत है। नए छात्र पहले 'नया रजिस्ट्रेशन' टैब से खाता बनाएँ।", "error");
        return;
      }

      localStorage.setItem(SESSION_KEY, JSON.stringify({
        name: matched.name,
        phone: matched.phone,
        batch: matched.batch
      }));
      renderAuthState();
      showAuthAlert(`स्वागत है, ${matched.name}! आप सफलतापूर्वक साइन इन हो गए हैं।`, "success");
      setTimeout(() => closeAuthModal(true), 800);
    });
  }

  // Handle Registration
  if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("regName").value.trim();
      const phone = document.getElementById("regPhone").value.trim();
      const batch = document.getElementById("regBatch").value;
      const password = document.getElementById("regPassword").value;

      const users = getStoredUsers();
      if (users.some((u) => u.phone === phone)) {
        showAuthAlert("यह मोबाइल नंबर पहले से रजिस्टर्ड है। कृपया 'साइन इन' टैब से लॉग इन करें।", "error");
        return;
      }

      users.push({ name, phone, batch, password });
      saveStoredUsers(users);
      localStorage.setItem(SESSION_KEY, JSON.stringify({ name, phone, batch }));
      renderAuthState();
      showAuthAlert(`बधाई हो, ${name}! आपका रजिस्ट्रेशन पूरा हो गया है।`, "success");
      registerForm.reset();
      setTimeout(() => closeAuthModal(true), 900);
    });
  }

  // Send Registration Details on WhatsApp
  if (regSendWaBtn) {
    regSendWaBtn.addEventListener("click", () => {
      const name = document.getElementById("regName").value.trim();
      const phone = document.getElementById("regPhone").value.trim();
      const batch = document.getElementById("regBatch").value;

      if (!name || !/^[0-9]{10}$/.test(phone)) {
        showAuthAlert("कृपया पहले छात्र का नाम और 10 अंकों का सही मोबाइल नंबर भरें।", "error");
        return;
      }

      const text =
        `नमस्ते अर्जुन सर, मैं अर्जुन मैथ इंस्टीट्यूट में नया रजिस्ट्रेशन कराना चाहता/चाहती हूँ।\n` +
        `नाम: ${name}\n` +
        `मोबाइल नंबर: ${phone}\n` +
        `बैच: ${batch}`;

      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    });
  }

  // Handle Logout
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem(SESSION_KEY);
      renderAuthState();
    });
  }

  renderAuthState();

  // Auto-open modal on first visit if user is not signed in
  if (!getSessionUser() && !sessionStorage.getItem(DISMISS_KEY)) {
    setTimeout(() => openAuthModal("login"), 350);
  }
}