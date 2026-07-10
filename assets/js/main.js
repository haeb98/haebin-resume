/* ============================================================
   Haebin Kim — Resume / Portfolio interactions
   ============================================================ */
(function () {
  "use strict";

  const doc = document.documentElement;

  /* ---------- Theme toggle (persist in localStorage) ---------- */
  const themeToggle = document.getElementById("themeToggle");
  const STORAGE_KEY = "hk-theme";

  // Dark theme is the default; only override when the user explicitly picked one.
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "dark" || stored === "light") {
    doc.setAttribute("data-theme", stored);
  }
  syncTogglePressed();

  function currentTheme() {
    return doc.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function syncTogglePressed() {
    if (themeToggle) themeToggle.setAttribute("aria-pressed", currentTheme() === "dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const next = currentTheme() === "dark" ? "light" : "dark";
      doc.setAttribute("data-theme", next);
      localStorage.setItem(STORAGE_KEY, next);
      syncTogglePressed();
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Copy email ---------- */
  const copyMail = document.getElementById("copyMail");
  if (copyMail) {
    const original = copyMail.textContent;
    copyMail.addEventListener("click", function () {
      const mail = copyMail.getAttribute("data-mail");
      const done = function () {
        copyMail.textContent = "✅ 복사되었습니다!";
        setTimeout(function () { copyMail.textContent = original; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mail).then(done).catch(function () {
          window.location.href = "mailto:" + mail;
        });
      } else {
        window.location.href = "mailto:" + mail;
      }
    });
  }
})();
