(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const hero = document.querySelector(".hero");
  const heroBg = document.querySelector(".hero__bg");
  const heroText = document.querySelector(".hero__text");
  const heroFg = document.querySelector(".hero__fg");

  if (hero && heroBg && heroText && heroFg && !prefersReducedMotion) {
    let ticking = false;

    const updateParallax = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const heroHeight = hero.offsetHeight;

      if (scrollY <= heroHeight * 1.2) {
        const bgShift = scrollY * 0.82;
        const textShift = scrollY * 0.52;

        heroBg.style.setProperty("--hero-bg-y", `${bgShift.toFixed(1)}px`);
        heroText.style.setProperty("--hero-text-y", `${textShift.toFixed(1)}px`);
        heroFg.style.setProperty("--hero-fg-y", "0px");
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateParallax, { passive: true });
    updateParallax();
  }

  const revealItems = document.querySelectorAll(".reveal");

  if (revealItems.length > 0) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.14,
          rootMargin: "0px 0px -40px 0px",
        }
      );

      revealItems.forEach((el) => observer.observe(el));
    }
  }
})();
