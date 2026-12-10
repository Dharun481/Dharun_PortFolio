(function () {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const toastEl = document.getElementById("toast");
  const siteHeader = document.querySelector(".site-header");

  // 1. Theme Persistence
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
    showToast(`Switched to ${nextTheme} mode`);
  });

  // 2. Mobile Navigation Drawer
  function setMobileMenu(open) {
    if (!navMenu || !mobileMenuToggle) return;
    navMenu.classList.toggle("is-open", open);
    mobileMenuToggle.setAttribute("aria-expanded", String(open));
  }

  mobileMenuToggle?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = !navMenu.classList.contains("is-open");
    setMobileMenu(isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  document.addEventListener("click", (e) => {
    if (
      navMenu?.classList.contains("is-open") &&
      !navMenu.contains(e.target) &&
      !mobileMenuToggle?.contains(e.target)
    ) {
      setMobileMenu(false);
    }
  });

  // 3. Profile Card Snapshot Tabs
  const profileTabs = document.querySelectorAll(".profile-tab");
  const profilePanes = document.querySelectorAll(".profile-pane");

  profileTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = `tab-${tab.dataset.tab}`;
      profileTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      profilePanes.forEach((pane) => {
        const show = pane.id === targetId;
        pane.classList.toggle("active", show);
        pane.hidden = !show;
      });
    });
  });

  // 4. Skills Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      skillCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
        if (matches) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  // 5. Project Architecture Modal
  const projectModal = document.getElementById("project-modal");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  let lastModalTrigger = null;

  const PROJECT_SPECS = {
    employeehub: {
      eyebrow: "Full-Stack MERN & API Security • July 2026",
      title: "EmployeeHub – Secure Employee Management System",
      html: `
        <h4>System Capabilities</h4>
        <ul>
          <li><strong>Admin Analytics Dashboard:</strong> Built interactive workforce data visualizations using <strong>Recharts</strong> alongside light and dark theme support.</li>
          <li><strong>Server-Side Query Engine:</strong> Implemented server-side search, filtering, sorting, and pagination with CSV data export and audit logging.</li>
        </ul>
        <h4>Security Hardening Layers</h4>
        <ul>
          <li><strong>Session Management:</strong> Stateless authentication via <strong>HTTP-only JWT session cookies</strong> to mitigate client-side token theft.</li>
          <li><strong>API Protection:</strong> Password hashing with <strong>bcryptjs</strong>, security headers via <strong>Helmet</strong>, request <strong>rate limiting</strong>, strict <strong>CORS</strong> policies, and <strong>Mongoose / Express-Validator</strong> input schema enforcement.</li>
        </ul>
        <h4>Core Stack</h4>
        <p>MongoDB, Mongoose, Express.js, React, Node.js, Recharts, JWT, Helmet, REST APIs.</p>
      `,
    },
    safetag: {
      eyebrow: "IoT Hardware & Safety Platform • February 2026",
      title: "Safe Tag – IoT Safety & Alert System",
      html: `
        <h4>System Architecture</h4>
        <ul>
          <li><strong>Identification &amp; Telemetry:</strong> Combines <strong>RFID</strong> scanning with <strong>GPS tracking</strong> to monitor school IDs and detect unusual activity.</li>
          <li><strong>Real-Time Alerting:</strong> Integrated with a mobile alert platform to support rapid crime reporting and instant community safety notifications.</li>
        </ul>
        <h4>Core Technologies</h4>
        <p>IoT Hardware Integration, RFID, GPS Tracking, Mobile Alert Integration.</p>
      `,
    },
  };

  function openProjectModal(key, triggerEl) {
    const spec = PROJECT_SPECS[key];
    if (!spec || !projectModal) return;
    lastModalTrigger = triggerEl || null;
    modalEyebrow.textContent = spec.eyebrow;
    modalTitle.textContent = spec.title;
    modalBody.innerHTML = spec.html;
    modalBody.scrollTop = 0;
    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = "";
    lastModalTrigger?.focus();
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.project, btn));
  });

  modalClose?.addEventListener("click", closeProjectModal);
  modalCloseBtn?.addEventListener("click", closeProjectModal);
  projectModal?.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (projectModal && !projectModal.hidden) {
        closeProjectModal();
      } else if (navMenu?.classList.contains("is-open")) {
        setMobileMenu(false);
        mobileMenuToggle?.focus();
      }
    }
  });

  // 6. Copy to Clipboard with Toast Feedback
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  // 7. Quick Message Mailto Composer & Clipboard Fallback
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const copyMessageBtn = document.getElementById("copy-message-btn");

  function getValidatedFormFields() {
    const name = document.getElementById("sender-name")?.value.trim() || "";
    const subject = document.getElementById("sender-subject")?.value.trim() || "";
    const message = document.getElementById("sender-message")?.value.trim() || "";

    if (!name || !subject || !message) {
      if (formStatus) {
        formStatus.textContent = "Please fill in your name, subject, and message.";
        formStatus.classList.add("is-error");
      }
      return null;
    }

    if (formStatus) {
      formStatus.classList.remove("is-error");
    }
    return { name, subject, message };
  }

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = getValidatedFormFields();
    if (!fields) return;

    const body = `Hi Dharun,\n\n${fields.message}\n\nBest regards,\n${fields.name}`;
    const mailtoUrl = `mailto:iamdharun2006@gmail.com?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(body)}`;
    if (formStatus) {
      formStatus.textContent = "Opening your email client...";
    }
    window.location.href = mailtoUrl;
  });

  copyMessageBtn?.addEventListener("click", async () => {
    const fields = getValidatedFormFields();
    if (!fields) return;

    const formatted = `To: iamdharun2006@gmail.com\nSubject: ${fields.subject}\n\nHi Dharun,\n\n${fields.message}\n\nBest regards,\n${fields.name}`;
    try {
      await navigator.clipboard.writeText(formatted);
      if (formStatus) {
        formStatus.textContent = "Message copied to clipboard!";
      }
      showToast("Message copied to clipboard");
    } catch {
      if (formStatus) {
        formStatus.textContent = "Copy unavailable in this browser context.";
        formStatus.classList.add("is-error");
      }
    }
  });

  // 8. Deterministic Scroll Reveal (never leaves skipped/above-viewport sections invisible)
  const revealEls = Array.from(document.querySelectorAll(".reveal"));

  function revealVisibleAndAbove() {
    const triggerBottom = window.innerHeight * 0.98;
    revealEls.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerBottom) {
        el.classList.add("is-visible");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
        revealVisibleAndAbove();
      },
      { threshold: 0.01 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 9. Deterministic Active Navigation Scroll Spy
  const trackedSections = Array.from(document.querySelectorAll("main section[id]"));

  function updateActiveNav() {
    const headerH = siteHeader ? siteHeader.offsetHeight : 70;
    const scrollY = window.scrollY;
    const firstSection = trackedSections[0];

    if (!firstSection || scrollY + headerH + 60 < firstSection.offsetTop) {
      navLinks.forEach((link) => link.classList.remove("active"));
      return;
    }

    const nearBottom =
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;

    let activeId = firstSection.id;
    if (nearBottom) {
      activeId = trackedSections[trackedSections.length - 1].id;
    } else {
      for (const sec of trackedSections) {
        if (scrollY + headerH + 80 >= sec.offsetTop) {
          activeId = sec.id;
        }
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }

  let scrollRaf = null;
  function onViewportChange() {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = null;
      revealVisibleAndAbove();
      updateActiveNav();
    });
  }

  window.addEventListener("scroll", onViewportChange, { passive: true });
  window.addEventListener("resize", onViewportChange, { passive: true });
  window.addEventListener("hashchange", () => {
    setTimeout(() => {
      revealVisibleAndAbove();
      updateActiveNav();
    }, 60);
  });

  revealVisibleAndAbove();
  updateActiveNav();

  // 10. Dynamic Year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
