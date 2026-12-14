
document.addEventListener("DOMContentLoaded", () => {

  // Welcome screen: show only once per browser tab session
  const welcomeScreen = document.getElementById("welcomeScreen");

  if (welcomeScreen) {
    if (sessionStorage.getItem("introShown")) {
      welcomeScreen.remove();
      document.body.classList.remove("intro-lock");
    } else {
      sessionStorage.setItem("introShown", "true");

      window.setTimeout(() => {
        welcomeScreen.classList.add("leaving");
        document.body.classList.remove("intro-lock");

        window.setTimeout(() => welcomeScreen.remove(), 900);
      }, 4500);
    }
  }

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  // Mobile navigation
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  // Language dropdown
  const languageToggle = document.getElementById("languageToggle");
  const languageMenu = document.getElementById("languageMenu");

  if (languageToggle && languageMenu) {
    languageToggle.addEventListener("click", () => {
      languageMenu.classList.toggle("open");
    });

    document.addEventListener("click", event => {
      if (
        !languageToggle.contains(event.target) &&
        !languageMenu.contains(event.target)
      ) {
        languageMenu.classList.remove("open");
      }
    });
  }

  // English / Japanese language switch
  function changeLanguage(language) {
    document.querySelectorAll("[data-en][data-ja]").forEach(element => {
      element.textContent = element.dataset[language];
    });

    document.documentElement.lang = language;

    if (languageToggle) {
      languageToggle.innerHTML = language === "ja"
        ? "🇯🇵 日本語 <i class='fa-solid fa-chevron-down'></i>"
        : "🇺🇸 EN <i class='fa-solid fa-chevron-down'></i>";
    }

    localStorage.setItem("websiteLanguage", language);

    if (languageMenu) {
      languageMenu.classList.remove("open");
    }
  }

  document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", () => {
      changeLanguage(button.dataset.lang);
    });
  });

  const savedLanguage = localStorage.getItem("websiteLanguage") || "en";
  changeLanguage(savedLanguage === "ja" ? "ja" : "en");

  // Reveal elements while scrolling
  const revealElements = document.querySelectorAll(
    ".section-heading, .about-card, .skill-card, .band-card, .dream-card, .dream-quote, .project-card, .contact-section"
  );

  revealElements.forEach(element => element.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("visible"));
  }

  // Automatic current year
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Dark / Light theme switch
  const themeToggle = document.getElementById("themeToggle");

  function setTheme(theme) {
    const isLight = theme === "light";

    document.body.classList.toggle("light-mode", isLight);

    if (themeToggle) {
      themeToggle.innerHTML = isLight
        ? '<i class="fa-solid fa-moon"></i>'
        : '<i class="fa-solid fa-sun"></i>';

      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
      );
    }

    localStorage.setItem("websiteTheme", theme);
  }

  const savedTheme = localStorage.getItem("websiteTheme") || "dark";
  setTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const newTheme = document.body.classList.contains("light-mode")
        ? "dark"
        : "light";

      setTheme(newTheme);
    });
  }

  // Hero background
  const hero = document.querySelector(".hero");

  if (hero) {
    const layer = document.createElement("div");
    layer.className = "hero-bg";

    layer.style.backgroundImage =
      `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url("Nabin.jpg")`;

    layer.classList.add("active");
    hero.prepend(layer);
  }

});
