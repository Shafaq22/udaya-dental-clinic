// ===== Theme (light/dark) toggle =====
(function () {
  const root = document.documentElement;
  const btns = document.querySelectorAll(".theme-toggle");
  const STORE = "udaya-theme";

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    btns.forEach(btn => {
      const icon = btn.querySelector(".theme-icon");
      const label = btn.querySelector(".theme-text");
      if (icon) icon.textContent = theme === "dark" ? "☀️" : "🌙";
      if (label) label.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  // restore saved preference (defaults to light)
  const saved = localStorage.getItem(STORE) || "light";
  apply(saved);

  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      localStorage.setItem(STORE, next);
    });
  });
})();

// ===== Render treatments =====
(function () {
  const grid = document.getElementById("treatmentsGrid");
  if (grid && typeof TREATMENTS !== "undefined") {
    grid.innerHTML = TREATMENTS.map(t => `
      <div class="treat-card tilt-card">
        <div class="treat-img layer-depth-1"><img src="${t.img}" alt="${t.title}" loading="lazy"></div>
        <div class="treat-icon layer-depth-3">${t.icon}</div>
        <h3 class="layer-depth-2">${t.title}</h3>
        <p class="layer-depth-1">${t.desc}</p>
      </div>`).join("");
  }

  // ===== Render gallery =====
  const track = document.getElementById("galleryTrack");
  if (track && typeof GALLERY !== "undefined") {
    const items = [...GALLERY, ...GALLERY];
    track.innerHTML = items.map((src, idx) => `
      <div class="gallery-card tilt-card">
        <img src="${src}" alt="Udaya Hospital Room ${idx + 1}" loading="lazy">
        <div class="gallery-card-badge layer-depth-3">🏥 Clinic Room</div>
      </div>`).join("");
  }

  // ===== Render timings =====
  const tl = document.getElementById("timingsList");
  if (tl && typeof TIMINGS !== "undefined") {
    tl.innerHTML = TIMINGS.map(t => `
      <li><span class="day">${t.day}</span><span class="time">${t.time}</span></li>`).join("");
  }

  // ===== Render reviews =====
  const rv = document.getElementById("reviewsGrid");
  if (rv && typeof REVIEWS !== "undefined") {
    rv.innerHTML = REVIEWS.map(r => {
      const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
      const initials = r.author.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
      return `
      <div class="review-card tilt-card">
        <div class="review-stars layer-depth-2">${stars}</div>
        <p class="layer-depth-1">${r.text}</p>
        <div class="review-author layer-depth-2">
          <div class="review-avatar layer-depth-3">${initials}</div>
          <div><strong>${r.author}</strong><small>${r.date}</small></div>
        </div>
      </div>`;
    }).join("");
  }

  if (typeof window.init3DTilt === "function") {
    window.init3DTilt();
  }

  // ===== Footer year =====
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // ===== Mobile nav toggle =====
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", () => links.classList.toggle("open"));
    links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
  }

  // ===== Sticky navbar shadow on scroll =====
  const nav = document.getElementById("navbar");
  if (nav) {
    window.addEventListener("scroll", () => {
      nav.style.boxShadow = window.scrollY > 20 ? "0 6px 20px rgba(15,181,186,.12)" : "none";
    });
  }
})();
