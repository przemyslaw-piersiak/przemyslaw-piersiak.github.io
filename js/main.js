document.addEventListener("DOMContentLoaded", () => {\n  document.documentElement.classList.add("app-ready");
  const uiButton = document.getElementById("uiBtn");
  const cliButton = document.getElementById("cliBtn");
  const themeButton = document.getElementById("themeBtn");
  const uiMode = document.getElementById("uiMode");
  const cliMode = document.getElementById("cliMode");
  const formButton = document.getElementById("formToggle");
  const formWrap = document.getElementById("formWrap");
  const formFrame = formWrap?.querySelector("iframe");
  const cliInput = document.getElementById("cliInput");
  const cliOutput = document.getElementById("cliOutput");
  const loader = document.getElementById("loader");
  const loaderStatus = document.getElementById("loaderStatus");
  const progressFill = document.getElementById("loaderProgressFill");
  const scrollButton = document.getElementById("scrollTopBtn");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const storageKey = "theme";

  // The page remains usable if optional controls fail to initialize.
  const hideLoader = () => loader?.classList.add("hidden");
  if (!uiButton || !cliButton || !themeButton || !uiMode || !cliMode) {
    hideLoader();
    console.error("View controls could not be initialized.");
    return;
  }

  const setView = (view) => {
    const showUi = view === "ui";
    uiMode.hidden = !showUi;
    cliMode.classList.toggle("hidden", showUi);
    uiButton.classList.toggle("active", showUi);
    cliButton.classList.toggle("active", !showUi);
    uiButton.setAttribute("aria-pressed", String(showUi));
    cliButton.setAttribute("aria-pressed", String(!showUi));
    if (!showUi) cliInput?.focus();
  };
  uiButton.addEventListener("click", () => setView("ui"));
  cliButton.addEventListener("click", () => setView("cli"));

  const setTheme = (theme) => {
    const light = theme === "light";
    document.body.classList.toggle("light", light);
    document.body.classList.toggle("dark", !light);
    themeButton.textContent = light ? "☀ Light" : "🌙 Dark";
    themeButton.setAttribute("aria-label", light ? "Włącz ciemny motyw" : "Włącz jasny motyw");
    if (themeColor) themeColor.content = light ? "#f3f6fb" : "#070a12";
    try { localStorage.setItem(storageKey, theme); } catch (error) {
      console.warn("Theme preference could not be saved.", error);
    }
  };
  let savedTheme = "dark";
  try { savedTheme = localStorage.getItem(storageKey) === "light" ? "light" : "dark"; } catch (error) {
    console.warn("Theme preference could not be read.", error);
  }
  setTheme(savedTheme);
  themeButton.addEventListener("click", () => {
    setTheme(document.body.classList.contains("light") ? "dark" : "light");
  });

  if (formButton && formWrap) {
    formButton.addEventListener("click", () => {
      const opening = formWrap.classList.contains("hidden");
      formWrap.classList.toggle("hidden", !opening);
      formButton.textContent = opening ? "Zamknij formularz kontaktowy" : "Otwórz formularz kontaktowy";
      formButton.setAttribute("aria-expanded", String(opening));
      if (opening && formFrame && !formFrame.src) {
        formFrame.src = formFrame.dataset.src || "";
      }
    });
  }

  const commands = {
    help: "Dostępne polecenia: help, profile, sre, infra, observability, database, backend, security, services, labs, clear",
    profile: "PROFILE: Site Reliability Engineering, infrastructure administration and independent IT services.",
    sre: "SRE: reliability, incident analysis, observability, monitoring and operational improvement.",
    infra: "INFRA: Linux, Windows Server, networking, storage, backup and system administration.",
    observability: "OBSERVABILITY: OpenTelemetry Collector, Prometheus, Grafana, metrics, logs and alerting.",
    database: "DATABASE: MySQL, MariaDB and Oracle Database (lab / administration scope).",
    backend: "BACKEND: PHP, JavaScript, HTML, CSS, MySQL and web integrations.",
    security: "SECURITY: system hardening, configuration reviews, incident analysis and forensic fundamentals.",
    services: "IT SERVICES: server administration, web systems, infrastructure support, backup and troubleshooting.",
    labs: "LABS: CentOS Stream 10, Docker SQL Viewer, Oracle 19c, LVM, Samba/SMB and PowerShell."
  };
  if (cliInput && cliOutput) {
    cliInput.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      const command = cliInput.value.trim().toLowerCase();
      cliInput.value = "";
      if (!command) return;
      if (command === "clear") {
        cliOutput.textContent = "Session cleared. Type help to list available commands.";
        return;
      }
      const response = commands[command] || "Nieznane polecenie. Wpisz help, aby zobaczyć listę.";
      cliOutput.textContent += `\n$ ${command}\n${response}`;
      cliOutput.scrollTop = cliOutput.scrollHeight;
    });
  }

  if (scrollButton) {
    const updateScrollButton = () => scrollButton.classList.toggle("show", window.scrollY > 320);
    window.addEventListener("scroll", updateScrollButton, { passive: true });
    updateScrollButton();
    scrollButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // A short, decorative loader must never block access to the page.
  let progress = 0;
  const started = performance.now();
  const animate = (now) => {
    progress = Math.min(100, Math.round(((now - started) / 420) * 100));
    if (progressFill) progressFill.style.transform = `scaleX(${progress / 100})`;
    if (loaderStatus) loaderStatus.textContent = `Loading ${progress}%`;
    if (progress < 100) {
      requestAnimationFrame(animate);
    } else {
      window.setTimeout(hideLoader, 100);
    }
  };
  requestAnimationFrame(animate);
  window.addEventListener("load", hideLoader, { once: true });
  window.setTimeout(hideLoader, 1800);
});
