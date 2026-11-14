/* ============================================================
   Resume interactions — sidebar, reveal animations, typing effect
   ============================================================ */

(function () {
  "use strict";

  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  const backdrop = document.getElementById("backdrop");
  const navLinks = document.querySelectorAll(".nav-link-item");
  const sections = document.querySelectorAll("section[id]");

  /* ---------- Mobile sidebar toggle ---------- */
  function openSidebar() {
    sidebar.classList.add("open");
    menuToggle.classList.add("open");
    backdrop.classList.add("show");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    menuToggle.classList.remove("open");
    backdrop.classList.remove("show");
  }

  menuToggle.addEventListener("click", function () {
    sidebar.classList.contains("open") ? closeSidebar() : openSidebar();
  });

  backdrop.addEventListener("click", closeSidebar);

  /* ---------- Smooth scroll + ripple on nav click ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      closeSidebar();
    });
  });

  navLinks.forEach(function (link) {
    // magnetic hover glow follows pointer inside each nav item
    link.addEventListener("pointermove", function (e) {
      const rect = link.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      link.style.setProperty("--mx", x + "%");
      link.style.setProperty("--my", y + "%");
    });

    // ripple effect on click
    link.addEventListener("click", function (e) {
      const rect = link.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement("span");
      ripple.className = "nav-ripple";
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = e.clientX - rect.left - size / 2 + "px";
      ripple.style.top = e.clientY - rect.top - size / 2 + "px";
      link.appendChild(ripple);
      setTimeout(function () {
        ripple.remove();
      }, 700);
    });
  });

  /* ---------- Scroll spy: highlight active nav item ---------- */
  const spyObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(function (l) {
            l.classList.toggle("active", l.getAttribute("href") === "#" + id);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach(function (s) {
    spyObserver.observe(s);
  });

  /* ---------- Reveal-on-scroll with staggered children ---------- */
  function stagger(container, selector, step) {
    Array.prototype.forEach.call(
      container.querySelectorAll(selector),
      function (el, i) {
        el.style.setProperty("--d", i * step + "s");
      }
    );
  }

  // give hero items an entrance stagger on load
  document
    .querySelectorAll("#hero .reveal")
    .forEach(function (el, i) {
      el.style.setProperty("--d", 0.12 + i * 0.12 + "s");
    });

  // skill tags stagger when their list becomes visible
  const skillsList = document.querySelector(".skills-list");
  if (skillsList) {
    Array.prototype.forEach.call(
      skillsList.querySelectorAll(".skill-tag"),
      function (tag, i) {
        tag.style.transitionDelay = i * 0.045 + "s";
      }
    );
  }

  // about paragraphs & timeline items subtle stagger
  stagger(document.getElementById("about"), ".about-text .reveal", 0.12);
  stagger(document.getElementById("experience"), ".timeline-item", 0.14);
  stagger(document.getElementById("personal-info"), ".info-card", 0.1);
  stagger(document.getElementById("contact"), ".contact-card", 0.08);

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document
    .querySelectorAll(".reveal, .section-head, .skills-list")
    .forEach(function (el) {
      revealObserver.observe(el);
    });

  /* ---------- Typing effect in hero ---------- */
  const typedEl = document.getElementById("typed");
  const phrases = [
    "ASP.NET Core",
    "RESTful APIs",
    "Clean Architecture",
    "SQL Server & MongoDB",
    "C# و الگوهای طراحی",
  ];

  if (typedEl) {
    let pi = 0; // phrase index
    let ci = 0; // char index
    let deleting = false;

    function tick() {
      const current = phrases[pi];

      if (!deleting) {
        ci++;
        typedEl.textContent = current.slice(0, ci);
        if (ci === current.length) {
          deleting = true;
          setTimeout(tick, 1600);
          return;
        }
        setTimeout(tick, 70 + Math.random() * 50);
      } else {
        ci--;
        typedEl.textContent = current.slice(0, ci);
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % phrases.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 32);
      }
    }

    setTimeout(tick, 900);
  }

  /* ---------- Cursor glow follows pointer ---------- */
  const glow = document.getElementById("cursorGlow");
  if (glow && window.matchMedia("(hover: hover)").matches) {
    let gx = 0,
      gy = 0,
      tx = 0,
      ty = 0;

    document.addEventListener("pointermove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
    });

    (function animate() {
      gx += (tx - gx) * 0.08;
      gy += (ty - gy) * 0.08;
      glow.style.transform =
        "translate(" + (gx - 240) + "px, " + (gy - 240) + "px)";
      requestAnimationFrame(animate);
    })();
  } else if (glow) {
    glow.style.display = "none";
  }
})();
