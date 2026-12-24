(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const iconSun = document.getElementById("icon-sun");
  const iconMoon = document.getElementById("icon-moon");
  const toastEl = document.getElementById("toast");

  const PROJECT_DETAILS = {
    sla: {
      category: "BI & Power BI",
      title: "Enterprise Operations & SLA Command Center",
      summary: "Designed an executive self-serve analytics layer on 3M+ service-ticket rows to eliminate manual weekly trackers and speed up SLA root-cause analysis.",
      highlights: [
        "Isolated 4 bottleneck stages behind 18% of SLA breaches using SQL CTEs and window functions.",
        "Cut report load time from 18s to under 3s by rewriting DAX measures with variables and enforcing Query Folding.",
        "Replaced 6 manual Excel trackers, saving 10 hrs/week across 3 regional teams and 25 managers.",
        "Achieved 99.9% parity across 500K+ records through Pandas reconciliation.",
        "Delivered MTD, QTD, and YTD measures guiding 5 staffing changes that shortened resolution time by 22%."
      ],
      tags: ["SQL", "Power BI", "DAX", "Power Query", "Excel", "Python"]
    },
    rfm: {
      category: "Python & Stats",
      title: "Customer Cohort Retention, RFM & A/B Testing Engine",
      summary: "Built a statistical retention and experimentation suite to uncover churn drivers, guide ad spend, and validate pricing tests.",
      highlights: [
        "Pinpointed churn drivers behind a 22% month-3 drop-off using 12-month SQL cohort matrices across 200K+ records.",
        "Segmented customers into 5 groups with Python RFM scoring, lifting 90-day retention by 8%.",
        "Evaluated pricing A/B tests with SciPy t-tests, 95% CIs, sample ratio mismatch checks, and statistical power.",
        "Guided marketing to shift ~€120K / $130K (INR 1.2 Cr) of ad spend toward 2 high-LTV channels via Tableau LOD dashboards.",
        "Forecasted monthly revenue retention in Python with 6% MAPE across 12 months of holdout data."
      ],
      tags: ["SQL", "Python", "Pandas", "NumPy", "SciPy", "Tableau"]
    },
    dq: {
      category: "AWS & Data Quality",
      title: "Automated Data Quality & Anomaly Alerting Pipeline",
      summary: "Serverless AWS validation framework stopping stale or broken upstream data before it reaches executive dashboards.",
      highlights: [
        "Reduced reported discrepancies by 75% with EventBridge-scheduled Python checks across 12+ upstream tables.",
        "Detected incidents within 5 minutes instead of 4 hours via SNS-triggered Slack and email alerts.",
        "Safeguarded 15+ leadership dashboards across decisions tied to ~€200K+ / $215K+ (INR 2 Cr+), eliminating 6 broken-report incidents over 3 quarters.",
        "Sustained a 99.5% run rate across 10+ Lambda jobs with CloudWatch alarms and a Power BI quality scorecard."
      ],
      tags: ["Python", "AWS Lambda", "EventBridge", "SNS", "CloudWatch", "Power BI"]
    },
    rag: {
      category: "AWS & AI",
      title: "Enterprise Analytics & SLA Knowledge Copilot (AWS RAG)",
      summary: "Hybrid RAG assistant answering SLA policy and metric questions directly from internal SOPs with citations and least-privilege security.",
      highlights: [
        "Achieved 90% citation accuracy across 100 test queries over 200+ SOPs and CSV summaries.",
        "Embedded and indexed 5K+ chunks into OpenSearch Serverless with Python.",
        "Launched a Streamlit UI for 20+ pilot users, deflecting 40% of ad-hoc analyst lookups and boosting relevance from 68% to 89%.",
        "Locked down access with IAM least-privilege roles and PII masking, passing 100% of 15 RBAC tests."
      ],
      tags: ["AWS Bedrock", "S3", "Lambda", "OpenSearch", "Streamlit"]
    }
  };

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const isLight = theme === "light";
    iconSun.hidden = isLight;
    iconMoon.hidden = !isLight;
    try { localStorage.setItem("sp-theme", theme); } catch (_) {}
  }

  const saved = (() => { try { return localStorage.getItem("sp-theme"); } catch (_) { return null; } })();
  if (saved === "light" || saved === "dark") applyTheme(saved);

  themeToggle.addEventListener("click", (e) => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduced && document.startViewTransition) {
      const rect = themeToggle.getBoundingClientRect();
      const x = e.clientX || rect.left + rect.width / 2;
      const y = e.clientY || rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(() => {
        applyTheme(next);
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`
            ]
          },
          {
            duration: 520,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)"
          }
        );
      }).catch(() => {});
    } else {
      root.classList.add("theme-animating");
      applyTheme(next);
      setTimeout(() => root.classList.remove("theme-animating"), 460);
    }
  });

  // Work Experience Accordion (Magic UI signature)
  document.querySelectorAll('.resume-item[data-expandable="true"]').forEach((item) => {
    const btn = item.querySelector(".resume-trigger");
    btn.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Magic UI Magnetic Floating Dock magnification
  const dock = document.getElementById("magic-dock");
  const dockItems = dock ? Array.from(dock.querySelectorAll(".dock-item")) : [];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (dock && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    dock.addEventListener("pointermove", (e) => {
      dockItems.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const dist = Math.abs(e.clientX - center);
        const scale = Math.max(0, 1 - dist / 110);
        const size = 42 + scale * 18;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
      });
    });

    dock.addEventListener("pointerleave", () => {
      dockItems.forEach((el) => {
        el.style.width = "42px";
        el.style.height = "42px";
      });
    });
  }

  // Case Study Modal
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
    modalTags.innerHTML = data.tags.map((t) => `<span class="proj-tag">${t}</span>`).join("");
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
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  // Copy email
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
})();
