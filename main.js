// Main ELCO Elevators landing page interactions

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initYear();
  initThemeToggle();
  initMobileNav();
  initBackToTop();
  initScrollAnimations();
  initCounters();
  initProductFiltering();
  initProductModal();
  initFAQ();
});

/* Loader -------------------------------------------------- */
function initLoader() {
  const loader = document.getElementById("page-loader");
  if (!loader) return;

  window.addEventListener("load", () => {
    loader.classList.add("opacity-0", "pointer-events-none");
    setTimeout(() => loader.remove(), 600);
  });
}

/* Footer year --------------------------------------------- */
function initYear() {
  const el = document.getElementById("footer-year");
  if (el) {
    el.textContent = new Date().getFullYear().toString();
  }
}

/* Theme toggle (dark / light) ----------------------------- */
function initThemeToggle() {
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("theme-icon-sun");
  const moonIcon = document.getElementById("theme-icon-moon");

  if (!toggle || !sunIcon || !moonIcon) return;

  const initial = localStorage.getItem("elco-theme");
  if (initial === "light") {
    root.classList.remove("dark");
    document.body.dataset.theme = "light";
    sunIcon.classList.remove("hidden");
    moonIcon.classList.add("hidden");
  } else {
    root.classList.add("dark");
    document.body.dataset.theme = "dark";
    sunIcon.classList.add("hidden");
    moonIcon.classList.remove("hidden");
  }

  toggle.addEventListener("click", () => {
    const isDark = root.classList.toggle("dark");
    document.body.dataset.theme = isDark ? "dark" : "light";
    localStorage.setItem("elco-theme", isDark ? "dark" : "light");
    sunIcon.classList.toggle("hidden", !isDark);
    moonIcon.classList.toggle("hidden", isDark);
  });
}

/* Mobile navigation ---------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById("mobile-menu-toggle");
  const menu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("icon-menu-open");
  const iconClose = document.getElementById("icon-menu-close");
  if (!toggle || !menu || !iconOpen || !iconClose) return;

  const setOpen = (open) => {
    menu.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
    iconOpen.classList.toggle("hidden", open);
    iconClose.classList.toggle("hidden", !open);
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

/* Back to top --------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  const onScroll = () => {
    if (window.scrollY > 400) {
      btn.classList.remove("hidden");
    } else {
      btn.classList.add("hidden");
    }
  };

  window.addEventListener("scroll", onScroll);
  onScroll();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* Scroll animations ---------------------------------------- */
function initScrollAnimations() {
  const animated = document.querySelectorAll("[data-animate]");
  if (!animated.length || "IntersectionObserver" in window === false) {
    animated.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  animated.forEach((el) => observer.observe(el));
}

/* Statistic counters --------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length || "IntersectionObserver" in window === false) return;

  const animate = (el) => {
    const target = Number(el.dataset.counterTarget || "0");
    if (!target || isNaN(target)) return;
    const duration = 1300;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.floor(progress * target);
      el.textContent = value.toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* Product filtering ---------------------------------------- */
function initProductFiltering() {
  const filters = document.querySelectorAll(".product-filter");
  const cards = document.querySelectorAll(".product-card");
  if (!filters.length || !cards.length) return;

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      filters.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const category = card.dataset.category || "";
        const show = filter === "all" || category === filter;
        card.style.display = show ? "" : "none";
      });
    });
  });
}

/* Product modal -------------------------------------------- */
function initProductModal() {
  const modal = document.getElementById("product-modal");
  const modalTitle = document.getElementById("product-modal-title");
  const modalBody = document.getElementById("product-modal-body");
  const closeBtn = document.getElementById("product-modal-close");
  const productButtons = document.querySelectorAll(".product-card .product-cta");
  if (!modal || !modalTitle || !modalBody || !closeBtn) return;

  const openModal = (title, description) => {
    modalTitle.textContent = title;
    modalBody.textContent =
      description ||
      "Replace this text with detailed information, technical specifications, and configuration options for this product line.";
    modal.classList.remove("hidden");
  };

  const closeModal = () => {
    modal.classList.add("hidden");
  };

  productButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      if (!card) return;
      const title = card.dataset.product || card.querySelector("h3")?.textContent || "Product details";
      const description = card.querySelector(".product-description")?.textContent?.trim();
      openModal(title, description);
    });
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
}

/* FAQ accordion -------------------------------------------- */
function initFAQ() {
  const items = document.querySelectorAll(".faq-item");
  if (!items.length) return;

  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      items.forEach((other) => {
        other.classList.remove("open");
        const otherTrigger = other.querySelector(".faq-trigger");
        if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
}

