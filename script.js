(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const iconSun = document.getElementById("icon-sun");
  const iconMoon = document.getElementById("icon-moon");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const toastEl = document.getElementById("toast");

  const PROJECT_DETAILS = {
    sla: {
      category: "BI & Power BI",
      title: "Enterprise Operations & SLA Performance Command Center",
      summary: "Designed an executive self-serve analytics layer on 3M+ service-ticket rows to eliminate manual weekly trackers and accelerate root-cause SLA decisions.",
      highlights: [
        "Isolated 4 bottleneck stages behind 18% of SLA breaches using SQL CTEs and window functions.",
        "Cut report load time from 18 seconds to under 3 seconds by refactoring DAX measures with variables and enforcing Query Folding.",
        "Replaced 6 manual Excel trackers, saving 10 hours weekly across 3 regional teams and 25 managers.",
        "Achieved 99.9% parity across 500K+ records through automated Pandas reconciliation.",
        "Delivered MTD, QTD, and YTD time-intelligence measures enabling 5 staffing changes that shortened resolution time by 22%."
      ],
      tags: ["SQL", "Power BI", "DAX", "Power Query", "Excel", "Python"]
    },
    rfm: {
      category: "Python & Stats",
      title: "Customer Cohort Retention, RFM & A/B Testing Engine",
      summary: "Built a statistical retention and experimentation suite to uncover churn drivers, guide marketing spend, and validate pricing experiments.",
      highlights: [
        "Pinpointed churn drivers behind a 22% month-3 drop-off using 12-month SQL cohort matrices across 200K+ records.",
        "Segmented customers into 5 actionable cohorts with Python RFM scoring, lifting 90-day retention by 8%.",
        "Evaluated pricing A/B tests with SciPy t-tests, 95% confidence intervals, sample ratio mismatch checks, and statistical power analysis.",
        "Guided marketing to shift INR 1.2 Cr of ad spend toward 2 high-LTV channels via Tableau LOD dashboards.",
        "Forecasted monthly revenue retention in Python with 6% MAPE across 12 months of holdout data."
      ],
      tags: ["SQL", "Python", "Pandas", "NumPy", "SciPy", "Tableau"]
    },
    dq: {
      category: "AWS & Data Quality",
      title: "Automated Data Quality & Anomaly Alerting Pipeline",
      summary: "Engineered a serverless AWS validation framework to stop stale or broken upstream data before it reached executive dashboards.",
      highlights: [
        "Cut reported data discrepancies by 75% with EventBridge-scheduled Python checks across 12+ upstream tables for nulls, duplicates, and schema drift.",
        "Reduced incident detection time from 4 hours to 5 minutes using SNS-triggered Slack and email alerts.",
        "Safeguarded 15+ leadership dashboards from stale refreshes, eliminating 6 broken-report incidents over 3 quarters.",
        "Sustained a 99.5% run rate across 10+ Lambda jobs with CloudWatch alarms and a Power BI quality scorecard covering 50K+ checks."
      ],
      tags: ["Python", "AWS Lambda", "EventBridge", "SNS", "CloudWatch", "Power BI"]
    },
    rag: {
      category: "AWS & AI",
      title: "Enterprise Analytics & SLA Knowledge Copilot (AWS RAG)",
      summary: "Architected a secure hybrid retrieval-augmented generation assistant to answer SLA policy and metric definition questions directly from internal SOPs.",
      highlights: [
        "Achieved 90% citation accuracy across 100 test queries over 200+ SOPs and CSV summaries.",
        "Streamlined ingestion with Python, embedding and indexing 5K+ chunks into OpenSearch Serverless.",
        "Launched a Streamlit interface for 20+ pilot users, deflecting 40% of ad-hoc analyst lookups and boosting relevance from 68% to 89%.",
        "Enforced IAM least-privilege roles and PII masking, passing 100% of 15 role-based access tests."
      ],
      tags: ["AWS Bedrock", "S3", "Lambda", "OpenSearch", "Streamlit"]
    }
  };

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const isLight = theme === "light";
    iconSun.hidden = isLight;
    iconMoon.hidden = !isLight;
    try {
      localStorage.setItem("sp-theme", theme);
    } catch (_) {}
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem("sp-theme");
    } catch (_) {
      return null;
    }
  })();

  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  }

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  menuToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Project filter tabs
  const filterTabs = document.querySelectorAll(".filter-tab");
  const projectCards = document.querySelectorAll(".project-card");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => t.setAttribute("aria-pressed", String(t === tab)));
      projectCards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  // Case study modal
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTags = document.getElementById("modal-tags");
  let lastTrigger = null;

  function openModal(key, trigger) {
    const data = PROJECT_DETAILS[key];
    if (!data) return;
    lastTrigger = trigger;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalHighlights.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join("");
    modalTags.innerHTML = data.tags.map((t) => `<span class="tag">${t}</span>`).join("");
    modal.hidden = false;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  }

  document.querySelectorAll("[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project, btn));
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  // Copy email button
  const copyBtn = document.getElementById("copy-email");
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied to clipboard");
    } catch (_) {
      window.location.href = `mailto:${email}`;
    }
  });

  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => {
      if (!el.classList.contains("visible")) io.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
