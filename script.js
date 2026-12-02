(() => {
  "use strict";

  const programmes = {
    elexon: {
      period: "Jul 2023 \u2013 Jan 2026",
      role: "Migration Test Manager & Architect",
      summary:
        "Led end-to-end test delivery and governance for the industry-regulated migration of ~60M Non-Half-Hourly metering records to Half-Hourly systems across four stakeholder groups, hitting mandatory decommissioning deadlines on time and within budget.",
      highlight: "SRO sign-off via MoSCoW validation, RAIDD governance & Stage Gate reviews",
      target: "#role-elexon"
    },
    romax: {
      period: "Jan 2013 \u2013 Feb 2023",
      role: "Global Head of QA & Offshore Technology Centre",
      summary:
        "Built the global QA & software security function from scratch and ran distributed technology centres across the UK, India (Pune), China, Japan, and the USA (55+ resources), delivering 7 engineering software products and £28M+ in 10-year savings.",
      highlight: "Waterfall-to-Agile transition, Follow-the-Sun support & Board advisory",
      target: "#role-romax"
    },
    db: {
      period: "Jul 2012 \u2013 Dec 2012",
      role: "Consultant \u2014 QA & PMO Lead (COAST 2012)",
      summary:
        "Directed QA governance and the central PMO for Deutsche Bank's global services migration, transitioning 1,400+ resources across 62 countries from 63 fragmented vendors to a single global delivery partner with £30M+ annual savings.",
      highlight: "5 work streams, 39 sub-streams & audit-ready vendor standards",
      target: "#role-db"
    },
    rbc: {
      period: "Aug 2010 \u2013 Dec 2011",
      role: "QA Manager / Associate Director \u2014 Structured Products",
      summary:
        "Created a complete Structured Products QA department from scratch within 3 months, driving test automation to 80%+ in 12 months while cutting average monthly defects from 20+ to under 1 and annual trading downtime from 78h to 1.5h.",
      highlight: "Production release signatory for Fixed Income & Structured Products",
      target: "#role-rbc"
    },
    jpm: {
      period: "Jan 2005 \u2013 Jul 2010",
      role: "EMEA Region Test Manager & Automation Consultant",
      summary:
        "Directed end-to-end QA across Portfolio Trading, Electronic DMA, Algorithmic Trading, FX, and Electronic Clearing (ECS) across London, New York, Mumbai, Tokyo, and Sydney, serving as QA signatory on the Release Acceptance Committee.",
      highlight: "8+ concurrent projects, 15+ QA specialists & PRMS / Master Swap platforms",
      target: "#role-jpm"
    }
  };

  const pillars = {
    migration: {
      title: "Migration & Regulatory Cutover",
      intro:
        "Designed for multi-party programmes where legacy decommissioning dates are legally or commercially immovable—such as migrating ~60M electricity metering records (Elexon) or transitioning 62 countries onto a new service partner (Deutsche Bank).",
      boxes: [
        {
          heading: "Control architecture",
          body: "Establishes single-source governance using Migration Project Plans, RACI matrices, RAIDD logs, and end-to-end Requirements Traceability Matrices."
        },
        {
          heading: "Risk-based validation",
          body: "Applies MoSCoW prioritisation and structured Stage Gate reviews so SROs and Steering Committees sign off on verifiable evidence rather than optimism."
        },
        {
          heading: "Multi-vendor alignment",
          body: "Synchronises internal engineering, external business units, regulators, and third-party delivery partners under shared KPIs and defect triage cadence."
        }
      ]
    },
    automation: {
      title: "QA Transformation & Automation",
      intro:
        "Proven in fast-moving capital markets and engineering environments where manual regression slows releases and production defects carry direct financial exposure.",
      boxes: [
        {
          heading: "90-day greenfield build",
          body: "Stands up complete test departments—talent hiring, offshore integration, environment strategy, master templates, and onboarding gates—inside three months."
        },
        {
          heading: "High-leverage automation",
          body: "Moves teams from ad-hoc checks to 80%+ automated coverage across UI, API, FIX protocol, and performance/load bottlenecks using CI/CD pipelines."
        },
        {
          heading: "AI-augmented quality",
          body: "Integrates Generative and Agentic AI tooling, structured prompt engineering, and modern API workflows to accelerate test design and root-cause triage."
        }
      ]
    },
    offshore: {
      title: "Global Centres & Vendor Governance",
      intro:
        "Experience building and governing distributed engineering operations across Europe, Asia-Pacific, and North America without sacrificing code quality or release predictability.",
      boxes: [
        {
          heading: "Offshore centre scaling",
          body: "Established Romax's Pune offshore technology hub and coordinated 55+ specialists across the UK, India, China, Japan, and the USA, yielding £28M+ in savings."
        },
        {
          heading: "Follow-the-Sun resilience",
          body: "Pairs offshore engineering handoffs with Disaster Recovery Plans and unified Scrum quality gates so multi-time-zone teams ship cohesively."
        },
        {
          heading: "Commercial & supplier rigour",
          body: "Manages third-party contracts, vendor transitions, and board-level investment business cases to ensure delivery partners meet contractual SLAs."
        }
      ]
    }
  };

  // Interactive Programme Impact Ledger
  const ledgerRows = document.querySelectorAll(".ledger-row");
  const detailPeriod = document.getElementById("detailPeriod");
  const detailRole = document.getElementById("detailRole");
  const detailSummary = document.getElementById("detailSummary");
  const detailHighlight = document.getElementById("detailHighlight");
  const detailJump = document.getElementById("detailJump");

  ledgerRows.forEach((row) => {
    row.addEventListener("click", () => {
      const key = row.getAttribute("data-programme");
      const data = programmes[key];
      if (!data) return;

      ledgerRows.forEach((btn) => {
        const active = btn === row;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });

      detailPeriod.textContent = data.period;
      detailRole.textContent = data.role;
      detailSummary.textContent = data.summary;
      detailHighlight.textContent = data.highlight;
      detailJump.setAttribute("href", data.target);
    });
  });

  // Jump to mandate ensures filter resets to All if hidden
  if (detailJump) {
    detailJump.addEventListener("click", () => {
      const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
      if (allBtn && !allBtn.classList.contains("is-active")) {
        allBtn.click();
      }
    });
  }

  // Career Mandates Sector Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const mandateEntries = document.querySelectorAll(".mandate-entry");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

      mandateEntries.forEach((entry) => {
        const sectors = (entry.getAttribute("data-sector") || "").split(" ");
        const shouldShow = filter === "all" || sectors.includes(filter);
        entry.hidden = !shouldShow;
      });
    });
  });

  // Practice Pillars Switcher
  const pillarTabs = document.querySelectorAll(".pillar-tab");
  const pillarTitle = document.getElementById("pillarTitle");
  const pillarIntro = document.getElementById("pillarIntro");
  const pillarGrid = document.getElementById("pillarGrid");

  pillarTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-pillar");
      const data = pillars[key];
      if (!data) return;

      pillarTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });

      pillarTitle.textContent = data.title;
      pillarIntro.textContent = data.intro;
      pillarGrid.innerHTML = data.boxes
        .map(
          (box) => `
          <div class="pillar-box">
            <h4>${box.heading}</h4>
            <p>${box.body}</p>
          </div>`
        )
        .join("");
    });
  });

  // Copy Email Interactions
  function bindCopyButton(buttonId, feedbackId) {
    const button = document.getElementById(buttonId);
    const feedback = document.getElementById(feedbackId);
    if (!button || !feedback) return;

    let timer = null;
    button.addEventListener("click", async () => {
      const email = button.getAttribute("data-email");
      try {
        await navigator.clipboard.writeText(email);
        feedback.textContent = "Copied ankur.pande@gmail.com to clipboard.";
      } catch {
        feedback.textContent = "Email address: ankur.pande@gmail.com";
      }

      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        feedback.textContent = "";
      }, 3500);
    });
  }

  bindCopyButton("copyEmailHero", "copyFeedbackHero");
  bindCopyButton("copyEmailFooter", "copyFeedbackFooter");

  // Print / Save PDF
  ["printBtn", "printBtnFooter"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", () => window.print());
    }
  });

  // Mobile Menu
  const menuToggle = document.getElementById("mobileMenuToggle");
  const mobileNav = document.getElementById("mobileNav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }
})();
