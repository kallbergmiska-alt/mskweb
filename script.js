(function () {
  "use strict";

  var hamburger = document.getElementById("navHamburger");
  var navLinks = document.getElementById("navLinks");
  var header = document.getElementById("header");

  /* ========================================
     MOBILE MENU
     ======================================== */
  function closeMenu() {
    hamburger.classList.remove("active");
    navLinks.classList.remove("mobile-open");
    document.body.style.overflow = "";
    hamburger.setAttribute("aria-label", "Avaa valikko");
  }

  function openMenu() {
    hamburger.classList.add("active");
    navLinks.classList.add("mobile-open");
    document.body.style.overflow = "hidden";
    hamburger.setAttribute("aria-label", "Sulje valikko");
  }

  hamburger.addEventListener("click", function () {
    if (navLinks.classList.contains("mobile-open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  var navLinkItems = navLinks.querySelectorAll(".nav__link, .nav__cta");
  for (var i = 0; i < navLinkItems.length; i++) {
    navLinkItems[i].addEventListener("click", function () {
      closeMenu();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navLinks.classList.contains("mobile-open")) {
      closeMenu();
    }
  });

  /* ========================================
     HEADER SCROLL STATE
     ======================================== */
  var lastScroll = 0;

  function onScroll() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollY > 50) {
      header.style.borderBottomColor = "rgba(255,255,255,0.08)";
    } else {
      header.style.borderBottomColor = "";
    }

    lastScroll = scrollY;
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  /* ========================================
     SCROLL REVEAL ANIMATIONS
     ======================================== */
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion) {
    var revealTargets = [
      ".hero__content",
      ".hero__visual",
      ".stats__item",
      ".service-card",
      ".process__step",
      ".about__content",
      ".section-header",
      ".portfolio__item",
      ".why__card",
      ".faq__item",
      ".contact__content",
      ".contact__info",
    ];

    for (var r = 0; r < revealTargets.length; r++) {
      var els = document.querySelectorAll(revealTargets[r]);
      for (var j = 0; j < els.length; j++) {
        els[j].classList.add("reveal");
      }
    }

    var observer = new IntersectionObserver(
      function (entries) {
        for (var k = 0; k < entries.length; k++) {
          if (entries[k].isIntersecting) {
            entries[k].target.classList.add("visible");
            observer.unobserve(entries[k].target);
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    var revealed = document.querySelectorAll(".reveal");
    for (var n = 0; n < revealed.length; n++) {
      observer.observe(revealed[n]);
    }
  }

  /* ========================================
     FAQ ACCORDION
     ======================================== */
  var faqItems = document.querySelectorAll(".faq__item");

  for (var f = 0; f < faqItems.length; f++) {
    (function (item) {
      var btn = item.querySelector(".faq__question");

      btn.addEventListener("click", function () {
        var isOpen = item.classList.contains("active");

        for (var q = 0; q < faqItems.length; q++) {
          faqItems[q].classList.remove("active");
          faqItems[q].querySelector(".faq__question").setAttribute("aria-expanded", "false");
        }

        if (!isOpen) {
          item.classList.add("active");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    })(faqItems[f]);
  }

  /* ========================================
     SMOOTH ANCHOR SCROLL (fallback)
     ======================================== */
  var anchors = document.querySelectorAll('a[href^="#"]');

  for (var a = 0; a < anchors.length; a++) {
    anchors[a].addEventListener("click", function (e) {
      var href = this.getAttribute("href");
      if (href === "#") return;

      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        var offset = header.offsetHeight + 16;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;

        window.scrollTo({
          top: top,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    });
  }
})();
