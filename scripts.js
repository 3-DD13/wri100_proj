const topBar = document.querySelector(".topBar");
const topBarHeading = document.querySelector(".topBar h1");

// How many pixels of scrolling complete the shrink
const shrinkDistance = 13;

// Starting and compact ending values
const startPaddingY = 12;
const endPaddingY = 2;
const startFontSize = 2; // rem
const endFontSize = 1.15; // rem

const navList = document.querySelector("nav ul");
const toggleStartPaddingY = 5;
const toggleEndPaddingY = 2;
const toggleStartPaddingX = 11;
const toggleEndPaddingX = 8;
const toggleStartFontSize = 0.82;
const toggleEndFontSize = 0.72;

const toggleButtons = document.querySelectorAll("#vague-transparent-widget .toggle-btn");
const compareCard = document.getElementById("compare-card");
const compareBadge = document.getElementById("compare-badge");
const compareQuote = document.getElementById("compare-quote");
const compareBreakdown = document.getElementById("compare-breakdown");

const phraseChips = document.querySelectorAll(".phrase-chip");

function updateTopBarShrink() {
  if (!topBar || !topBarHeading) return;

  const progress = Math.min(Math.max(window.scrollY / shrinkDistance, 0), 1);

  const currentPaddingY =
    startPaddingY - progress * (startPaddingY - endPaddingY);
  const currentFontSize =
    startFontSize - progress * (startFontSize - endFontSize);

  topBar.style.paddingTop = `${currentPaddingY.toFixed(1)}px`;
  topBar.style.paddingBottom = `${currentPaddingY.toFixed(1)}px`;
  topBarHeading.style.fontSize = `${currentFontSize.toFixed(2)}rem`;

  if (sidebarToggle) {
    const togglePadY =
      toggleStartPaddingY - progress * (toggleStartPaddingY - toggleEndPaddingY);
    const togglePadX =
      toggleStartPaddingX - progress * (toggleStartPaddingX - toggleEndPaddingX);
    const toggleFont =
      toggleStartFontSize - progress * (toggleStartFontSize - toggleEndFontSize);

    sidebarToggle.style.padding = `${togglePadY.toFixed(1)}px ${togglePadX.toFixed(1)}px`;
    sidebarToggle.style.fontSize = `${toggleFont.toFixed(2)}rem`;
  }

  if (navList) {
  const barHeight = Math.ceil(topBar.getBoundingClientRect().height);
  navList.style.top = `${barHeight + 12}px`;
  }
}

const examples = {
  vague: {
    badge: "Weak: Hides System Limits",
    quote: `"Our API handled user requests efficiently, though there were some minor performance issues during heavier testing."`,
    breakdown: `<p><strong>Why this falls short:</strong> Doesn't specify hardware, concurrency load, latency numbers, or what broke—making the benchmark impossible to reproduce.</p>`
  },
  transparent: {
    badge: "Strong: Reproducible & Honest",
    quote: `"Evaluated on a single 4-vCPU container with a 10-connection PostgreSQL pool <span class='tag tag-constraint'>Constraint</span>, median latency stayed under 38ms up to 500 concurrent requests, but p99 latency spiked to 620ms at 1,200 requests due to connection-pool saturation <span class='tag tag-impact'>Measured Impact</span>. Future benchmarks should evaluate read replicas and connection pooling via PgBouncer <span class='tag tag-next'>Next Step</span>."`,
    breakdown: `<p><strong>Why this works:</strong> Names the exact test environment, quantifies the failure threshold (1,200 concurrent requests), and gives the next engineer a concrete fix to test.</p>`
  }
};

toggleButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.mode;
    const data = examples[mode];
    if (!data || !compareCard) return;

    toggleButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    compareCard.classList.toggle("is-transparent", mode === "transparent");
    compareCard.classList.toggle("is-vague", mode === "vague");

    compareBadge.textContent = data.badge;
    compareQuote.innerHTML = data.quote;
    compareBreakdown.innerHTML = data.breakdown;
  });
});

phraseChips.forEach((chip) => {
  chip.addEventListener("click", async () => {
    const phraseEl = chip.querySelector(".phrase-text");
    const badgeEl = chip.querySelector(".copy-pill");
    if (!phraseEl || !badgeEl) return;

    // Copies the clean sentence without outer quotation marks
    const cleanText = phraseEl.textContent.trim().replace(/^"|"$/g, "");

    try {
      await navigator.clipboard.writeText(cleanText);
      chip.classList.add("copied");
      badgeEl.textContent = "Copied!";

      setTimeout(() => {
        chip.classList.remove("copied");
        badgeEl.textContent = "Click to copy";
      }, 1800);
    } catch (err) {
      badgeEl.textContent = "Press Cmd+C";
    }
  });
});

const sidebarToggle = document.getElementById("sidebar-toggle");
const sidebarNav = document.getElementById("sidebar-nav");

if (sidebarToggle && sidebarNav) {
  sidebarToggle.addEventListener("click", () => {
    const isCollapsed = sidebarNav.classList.toggle("collapsed");
    sidebarToggle.setAttribute("aria-expanded", String(!isCollapsed));
    sidebarToggle.textContent = isCollapsed ? "☰ Show Sections" : "✕ Hide";
  });
}

window.addEventListener("scroll", updateTopBarShrink, { passive: true });
updateTopBarShrink();