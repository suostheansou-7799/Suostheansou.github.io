(() => {
  "use strict";

  const THEME_KEY = "portfolio-theme";
  const TEXT_KEY = "portfolio-text";
  const THEMES = ["light", "warm", "dark"];
  const TEXT_SIZES = ["md", "lg", "xl"];

  const THEME_META = {
    light: {
      label: "ថ្ងៃ",
      title: "ពន្លឺអេក្រង់៖ ពន្លឺថ្ងៃ (Day — ចុចដើម្បីប្ដូរទៅ ធូរភ្នែក)",
      color: "#226133",
      icon: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>'
    },
    warm: {
      label: "ធូរភ្នែក",
      title: "ពន្លឺអេក្រង់៖ ធូរភ្នែក (Eye-Care Warm — ចុចដើម្បីប្ដូរទៅ ពេលយប់)",
      color: "#226133",
      icon: '<path d="M12 3a9 9 0 0 0 0 18c4.97 0 9-4.03 9-9 0-1.6-.42-3.1-1.15-4.4-.65 2.4-2.85 4.15-5.45 4.15-3.12 0-5.65-2.53-5.65-5.65 0-1.26.41-2.42 1.11-3.36A9 9 0 0 1 12 3Z"/><path d="M16 4v4M14 6h4"/>'
    },
    dark: {
      label: "យប់",
      title: "ពន្លឺអេក្រង់៖ ពេលយប់ (Forest Night — ចុចដើម្បីប្ដូរទៅ ពន្លឺថ្ងៃ)",
      color: "#111613",
      icon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>'
    }
  };

  const TEXT_META = {
    md: { label: "A", title: "ទំហំអក្សរ៖ ធម្មតា 100% (ចុចដើម្បីប្ដូរទៅ A+)" },
    lg: { label: "A+", title: "ទំហំអក្សរ៖ ធំ 113% (ចុចដើម្បីប្ដូរទៅ A++)" },
    xl: { label: "A++", title: "ទំហំអក្សរ៖ ធំណាស់ 126% (ចុចដើម្បីត្រឡប់ទៅ A)" }
  };

  const root = document.documentElement;
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  // --- 1. Theme Mode (Day / Eye-Care Warm / Forest Night) ---
  const themeBtn = document.getElementById("themeBtn");
  const themeIco = document.getElementById("themeIco");
  const themeLbl = document.getElementById("themeLbl");

  function applyTheme(mode, persist) {
    const safeMode = THEMES.includes(mode) ? mode : "light";
    root.dataset.theme = safeMode;
    const info = THEME_META[safeMode];
    if (themeIco) themeIco.innerHTML = info.icon;
    if (themeLbl) themeLbl.textContent = info.label;
    if (themeBtn) {
      themeBtn.title = info.title;
      themeBtn.classList.toggle("on", safeMode !== "light");
    }
    if (metaThemeColor) metaThemeColor.setAttribute("content", info.color);
    if (persist) {
      try { localStorage.setItem(THEME_KEY, safeMode); } catch (_) {}
    }
  }

  let initialTheme = root.dataset.theme || "light";
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (THEMES.includes(saved)) initialTheme = saved;
  } catch (_) {}
  applyTheme(initialTheme, false);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const cur = THEMES.indexOf(root.dataset.theme || "light");
      const next = THEMES[(cur + 1) % THEMES.length];
      applyTheme(next, true);
    });
  }

  // --- 2. All-Ages Text Size (A / A+ / A++) ---
  const textSizeBtn = document.getElementById("textSizeBtn");
  const textSizeLbl = document.getElementById("textSizeLbl");

  function applyTextSize(size, persist) {
    const safeSize = TEXT_SIZES.includes(size) ? size : "md";
    if (safeSize === "md") {
      delete root.dataset.text;
    } else {
      root.dataset.text = safeSize;
    }
    const info = TEXT_META[safeSize];
    if (textSizeLbl) textSizeLbl.textContent = info.label;
    if (textSizeBtn) {
      textSizeBtn.title = info.title;
      textSizeBtn.classList.toggle("on", safeSize !== "md");
    }
    if (persist) {
      try { localStorage.setItem(TEXT_KEY, safeSize); } catch (_) {}
    }
  }

  let initialText = root.dataset.text || "md";
  try {
    const saved = localStorage.getItem(TEXT_KEY);
    if (TEXT_SIZES.includes(saved)) initialText = saved;
  } catch (_) {}
  applyTextSize(initialText, false);

  if (textSizeBtn) {
    textSizeBtn.addEventListener("click", () => {
      const cur = TEXT_SIZES.indexOf(root.dataset.text || "md");
      const next = TEXT_SIZES[(cur + 1) % TEXT_SIZES.length];
      applyTextSize(next, true);
    });
  }

  // --- 3. Mobile Navigation Drawer ---
  const menuBtn = document.getElementById("menuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function setDrawerOpen(open) {
    if (!menuBtn || !mobileDrawer) return;
    mobileDrawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      setDrawerOpen(mobileDrawer.hidden);
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileDrawer.hidden) {
        setDrawerOpen(false);
        menuBtn.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1040 && !mobileDrawer.hidden) {
        setDrawerOpen(false);
      }
    });
  }

  // --- 4. Certificate Filter Tabs (All / IT & Cloud / Academic) ---
  const certTabs = Array.from(document.querySelectorAll("[data-cert-filter]"));
  const certCards = Array.from(document.querySelectorAll(".cert-card[data-cat]"));

  certTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-cert-filter") || "all";
      certTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });
      certCards.forEach((card, idx) => {
        const cat = card.getAttribute("data-cat");
        const shouldHide = filter !== "all" && cat !== filter;
        card.hidden = shouldHide;
        if (!shouldHide) {
          card.classList.add("is-visible", "is-settled");
        }
      });
    });
  });

  // --- 5. In-Page Certificate / CV Preview Modal (PDF & Image) ---
  const certModal = document.getElementById("certModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalSub = document.getElementById("modalSub");
  const modalBody = document.getElementById("modalBody");
  const modalOpenTab = document.getElementById("modalOpenTab");
  const modalDownload = document.getElementById("modalDownload");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  let lastTriggerEl = null;

  function openPreviewModal(opts, triggerEl) {
    if (!certModal || !modalBody) return;
    lastTriggerEl = triggerEl || null;

    const rawSrc = opts.src || "";
    const safeSrc = encodeURI(rawSrc);
    const kind = opts.kind || (/\.(png|jpe?g|webp)$/i.test(rawSrc) ? "image" : "pdf");

    if (modalTitle) modalTitle.textContent = opts.title || "Document Preview";
    if (modalSub) modalSub.textContent = opts.sub || "";
    if (modalOpenTab) modalOpenTab.href = safeSrc;
    if (modalDownload) {
      modalDownload.href = safeSrc;
      const fname = rawSrc.split("/").pop() || "document";
      modalDownload.setAttribute("download", fname);
    }

    modalBody.innerHTML = "";
    if (kind === "image") {
      const img = document.createElement("img");
      img.className = "cert-modal-img";
      img.src = safeSrc;
      img.alt = opts.title || "Certificate image";
      modalBody.appendChild(img);
    } else {
      const frame = document.createElement("iframe");
      frame.className = "cert-modal-frame";
      frame.src = safeSrc + "#view=FitH";
      frame.title = opts.title || "PDF Preview";
      modalBody.appendChild(frame);
    }

    certModal.hidden = false;
    document.body.classList.add("modal-open");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closePreviewModal() {
    if (!certModal || certModal.hidden) return;
    certModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (modalBody) modalBody.innerHTML = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll("[data-preview-src]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openPreviewModal(
        {
          src: btn.getAttribute("data-preview-src"),
          title: btn.getAttribute("data-preview-title"),
          sub: btn.getAttribute("data-preview-sub"),
          kind: btn.getAttribute("data-preview-kind")
        },
        btn
      );
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closePreviewModal);
  }
  if (certModal) {
    certModal.addEventListener("click", (e) => {
      if (e.target === certModal) closePreviewModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && certModal && !certModal.hidden) {
      closePreviewModal();
    }
  });

  // --- 6. Slow-Motion Scroll-Up Pop-Up Animation (Sections + Staggered Child Items) ---
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = Array.from(document.querySelectorAll(".reveal"));

  // Progressive enhancement: tag child items for staggered slow-motion rise from below
  const staggerGroups = [
    ".timeline .timeline-item",
    ".edu-grid .edu-item",
    ".cert-grid .cert-card",
    ".skills-grid .skill-tile",
    ".pill-cloud .soft-chip",
    ".interest-list li",
    ".lang-grid .lang-box",
    ".contact-grid .contact-item"
  ];
  const revealItems = [];
  staggerGroups.forEach((selector) => {
    const items = Array.from(document.querySelectorAll(selector));
    items.forEach((el, idx) => {
      el.classList.add("reveal-item");
      // Cap per-group cascade delay cleanly so every item glides up smoothly without feeling sluggish
      const stepMs = selector.includes("skill-tile") || selector.includes("soft-chip") ? 70 : 110;
      const delayMs = (idx % 4) * stepMs;
      el.style.setProperty("--stagger", `${delayMs}ms`);
      revealItems.push(el);
    });
  });

  function markRevealed(el, settleMs) {
    if (el.classList.contains("is-visible")) return;
    el.classList.add("is-visible");
    window.setTimeout(() => {
      el.classList.add("is-settled");
    }, settleMs);
  }

  if ("IntersectionObserver" in window && !prefersReduced) {
    document.documentElement.classList.add("js-anim");

    const sectionObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markRevealed(entry.target, 1250);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -65px 0px" }
    );
    revealEls.forEach((el) => sectionObs.observe(el));

    const itemObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markRevealed(entry.target, 1350);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -45px 0px" }
    );
    revealItems.forEach((el) => itemObs.observe(el));

    // Safety sweep on scroll: guarantee anything scrolled above or near bottom of viewport never stays hidden
    function revealSafetySweep() {
      const triggerY = window.innerHeight * 0.90;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      revealEls.forEach((el) => {
        if (!el.classList.contains("is-visible")) {
          const rect = el.getBoundingClientRect();
          if (atBottom || (rect.top < triggerY && rect.bottom > 0)) {
            markRevealed(el, 1250);
            sectionObs.unobserve(el);
          }
        }
      });
      revealItems.forEach((el) => {
        if (!el.hidden && !el.classList.contains("is-visible")) {
          const rect = el.getBoundingClientRect();
          if (atBottom || (rect.top < triggerY && rect.bottom > 0)) {
            markRevealed(el, 1350);
            itemObs.unobserve(el);
          }
        }
      });
    }
    window.addEventListener("scroll", revealSafetySweep, { passive: true });
    // Run once after initial paint so anything well inside initial viewport reveals smoothly
    window.requestAnimationFrame(() => window.requestAnimationFrame(revealSafetySweep));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible", "is-settled"));
    revealItems.forEach((el) => el.classList.add("is-visible", "is-settled"));
  }

  // --- 7. Active Navigation Scroll-Spy + Menu-Click Pop-Up Animation ---
  const navLinks = Array.from(document.querySelectorAll(".topnav a, .mobile-drawer a.mnav-link"));
  const spyIds = ["home", "profile", "experience", "education", "certifications", "tech-skills", "contact"];
  const spySections = spyIds.map((id) => document.getElementById(id)).filter(Boolean);

  function triggerSectionPop(targetEl) {
    if (!targetEl || prefersReduced) return;

    // Special replay for Hero (#home)
    if (targetEl.id === "home") {
      targetEl.classList.remove("hero-replay");
      void targetEl.offsetWidth;
      targetEl.classList.add("hero-replay");
      window.setTimeout(() => targetEl.classList.remove("hero-replay"), 1150);
      return;
    }

    // Ensure the section & its children are unlocked from initial scroll-reveal state
    targetEl.classList.add("is-visible", "is-settled");
    targetEl.classList.remove("nav-pop");
    void targetEl.offsetWidth;
    targetEl.classList.add("nav-pop");
    window.setTimeout(() => targetEl.classList.remove("nav-pop"), 1050);

    // Replay staggered pop-up on visible child cards inside the clicked section
    const children = Array.from(targetEl.querySelectorAll(".reveal-item")).filter((c) => !c.hidden);
    children.forEach((child, idx) => {
      child.classList.add("is-visible", "is-settled");
      child.classList.remove("nav-item-pop");
      const step = children.length > 8 ? 48 : 75;
      child.style.setProperty("--nav-stagger", `${Math.min(idx, 8) * step}ms`);
    });
    if (children.length) {
      void targetEl.offsetWidth;
      children.forEach((child) => child.classList.add("nav-item-pop"));
      window.setTimeout(() => {
        children.forEach((child) => {
          child.classList.remove("nav-item-pop");
          child.style.removeProperty("--nav-stagger");
        });
      }, 1450);
    }
  }

  // Attach smooth jump + pop-up animation to all in-page section anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    const rawHash = anchor.getAttribute("href");
    if (!rawHash || rawHash === "#") return;
    const targetId = rawHash.slice(1);
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    anchor.addEventListener("click", (e) => {
      e.preventDefault();
      if (targetId === "home") {
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
      } else {
        targetEl.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
      }

      // Update URL hash cleanly without jarring jump
      try { history.replaceState(null, "", `#${targetId}`); } catch (_) {}

      // Slight 140ms delay so the pop-up blooms right as the smooth scroll lands on the section
      window.setTimeout(() => triggerSectionPop(targetEl), 140);
    });
  });

  function updateActiveNav() {
    if (!spySections.length) return;
    const scrollPos = window.scrollY + 130;
    let activeId = spySections[0].id;

    for (const sec of spySections) {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      activeId = "contact";
    }

    navLinks.forEach((link) => {
      const target = (link.getAttribute("href") || "").replace(/^#/, "");
      link.classList.toggle("active", target === activeId);
    });
  }

  // --- 8. Floating Back-to-Top Button ---
  const backToTop = document.getElementById("backToTop");

  function syncScrollUI() {
    if (backToTop) {
      backToTop.classList.toggle("show", window.scrollY > 260);
    }
    updateActiveNav();
  }

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  window.addEventListener("scroll", syncScrollUI, { passive: true });
  syncScrollUI();

  // --- 9. One-Click Copy Phone / Email with Toast ---
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(ta);
      }
    });
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-copy");
      const label = btn.getAttribute("data-copy-label") || "Copied";
      if (!val) return;
      copyText(val)
        .then(() => showToast(`${label}: ${val}`))
        .catch(() => showToast(val));
    });
  });

  // --- 10. Print / Save PDF Button ---
  const printBtn = document.getElementById("printBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }
})();
