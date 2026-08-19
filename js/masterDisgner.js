document.addEventListener("DOMContentLoaded", () => {
  const app = document.getElementById("app");
  const toggleBtn = document.getElementById("sidebarToggle");
  const toggleIcon = document.getElementById("toggleIcon");
  const closeBtn = document.getElementById("sidebarCloseBtn");
  const backdrop = document.getElementById("sidebarBackdrop");
  const STORAGE_KEY = "palprints-sidebar-collapsed";

  function applySidebarState(collapsed) {
    if (!app) return;

    if (window.innerWidth <= 991) {
      app.classList.toggle("sidebar-collapsed", true);
      app.classList.toggle("sidebar-open", !collapsed);
    } else {
      app.classList.toggle("sidebar-collapsed", collapsed);
      app.classList.remove("sidebar-open");
    }

    if (toggleBtn) {
      toggleBtn.setAttribute("aria-expanded", String(!collapsed));
    }
    if (toggleIcon) {
      toggleIcon.className = collapsed ? "bi bi-arrow-right" : "bi bi-arrow-left";
    }
  }

  const saved = localStorage.getItem(STORAGE_KEY);
  const initialCollapsed = saved === "true";
  applySidebarState(initialCollapsed);

  function setCollapsed(collapsed) {
    localStorage.setItem(STORAGE_KEY, String(collapsed));
    applySidebarState(collapsed);
  }

  function handleToggle() {
    if (window.innerWidth <= 991) {
      const isOpen = app.classList.contains("sidebar-open");
      setCollapsed(isOpen);
    } else {
      const isCollapsed = app.classList.contains("sidebar-collapsed");
      setCollapsed(!isCollapsed);
    }
  }

  if (toggleBtn) toggleBtn.addEventListener("click", handleToggle);
  if (closeBtn) closeBtn.addEventListener("click", () => setCollapsed(true));
  if (backdrop) backdrop.addEventListener("click", () => setCollapsed(true));

  window.addEventListener("resize", () => {
    const savedState = localStorage.getItem(STORAGE_KEY) === "true";
    applySidebarState(savedState);
  });

  // عداد الإحصائيات
  const counters = document.querySelectorAll(".counter");
  const duration = 2000;

  counters.forEach((counter) => {
    const target = +counter.getAttribute("data-target");
    const start = performance.now();

    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.innerText = Math.floor(eased * target).toLocaleString("en-US");
      if (progress < 1) requestAnimationFrame(update);
      else counter.innerText = target.toLocaleString("en-US");
    };

    requestAnimationFrame(update);
  });

  // ظهور بطاقات الترند
  const cards = document.querySelectorAll(".trend-card");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("visible"), i * 130);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  cards.forEach((card) => observer.observe(card));
});