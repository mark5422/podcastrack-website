(() => {
  // Mobile menu
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // Device + screenshot mapping (iPhone vs iPhone Duo)
  const DEVICE_ASSETS = {
    iphone: {
      bezel: "assets/iphone-17-pro-silver.png",
      screens: {
        home: "assets/iphone-01-home.jpg",
        library: "assets/iphone-02-library.jpg",
        mixes: "assets/iphone-03-mixes.jpg",
        discover: "assets/iphone-04-discover.jpg",
      },
    },
    duo: {
      bezel: "assets/iphone-duo-bezel-star-white.png",
      screens: {
        home: "assets/duo-01-home.jpg",
        library: "assets/duo-02-library.jpg",
        mixes: "assets/duo-03-mixes.jpg",
        discover: "assets/duo-04-discover.jpg",
      },
    },
  };

  function detectIPhoneDuo() {
    const isIPhone = /iPhone/i.test(navigator.userAgent);
    if (!isIPhone) return false;
    const segments = window.visualViewport && window.visualViewport.segments;
    if (segments && segments.length > 1) return true;
    const minDim = Math.min(window.screen.width || 0, window.screen.height || 0);
    return minDim >= 450;
  }

  let currentDevice = detectIPhoneDuo() ? "duo" : "iphone";
  const deviceFrames = document.querySelectorAll(".device-frame");
  const deviceBtns = document.querySelectorAll(".device-btn");
  const switchBtns = document.querySelectorAll(".switch-btn");
  const heroFrame = document.querySelector(".hero-stage .device-frame");
  const heroScreen = document.getElementById("hero-screen");

  function applyDeviceMode(mode) {
    currentDevice = mode === "duo" ? "duo" : "iphone";
    const config = DEVICE_ASSETS[currentDevice];

    deviceBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.device === currentDevice);
    });

    deviceFrames.forEach((frame) => {
      frame.classList.toggle("device-iphone", currentDevice === "iphone");
      frame.classList.toggle("device-duo", currentDevice === "duo");
      const key = frame.dataset.screenKey || "home";
      const screenImg = frame.querySelector(".device-screen");
      const bezelImg = frame.querySelector(".device-bezel");
      if (screenImg && config.screens[key]) {
        screenImg.setAttribute("src", config.screens[key]);
      }
      if (bezelImg) {
        bezelImg.setAttribute("src", config.bezel);
      }
    });
  }

  applyDeviceMode(currentDevice);

  deviceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.device;
      if (mode && mode !== currentDevice) {
        applyDeviceMode(mode);
      }
    });
  });

  // Hero screenshot tab switcher
  if (heroFrame && heroScreen && switchBtns.length) {
    switchBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.key;
        const nextAlt = btn.dataset.alt;
        if (!key || heroFrame.dataset.screenKey === key) return;

        switchBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });

        heroFrame.dataset.screenKey = key;
        const nextSrc = DEVICE_ASSETS[currentDevice].screens[key];
        heroScreen.style.opacity = "0.25";
        window.setTimeout(() => {
          if (nextSrc) heroScreen.setAttribute("src", nextSrc);
          if (nextAlt) heroScreen.setAttribute("alt", nextAlt);
          heroScreen.style.opacity = "1";
        }, 120);
      });
    });
  }

  // Sync favicon with light/dark appearance
  const faviconEl = document.getElementById("favicon");
  const darkQuery = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");

  function syncFavicon() {
    if (!faviconEl || !darkQuery) return;
    faviconEl.setAttribute(
      "href",
      darkQuery.matches ? "assets/app-icon-dark.png" : "assets/app-icon.png"
    );
  }

  if (darkQuery) {
    syncFavicon();
    darkQuery.addEventListener("change", syncFavicon);
  }

  // Dynamic footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
