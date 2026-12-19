const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

const loader = document.getElementById("loader");
const hero = document.querySelector(".hero");
const heroBg = document.querySelector(".hero__bg");
const heroText = document.querySelector(".hero__text");
const heroFg = document.querySelector(".hero__fg");

let pageStarted = false;

const startPage = () => {
  if (pageStarted) return;
  pageStarted = true;

  if (loader) {
    loader.classList.add("loader--hidden");
    window.setTimeout(() => loader.remove(), 550);
  }

  document.body.classList.add("is-ready");
};

const waitForImage = (img) =>
  new Promise((resolve) => {
    if (!img) {
      resolve();
      return;
    }

    const done = () => {
      if (typeof img.decode === "function") {
        img.decode().then(resolve).catch(resolve);
      } else {
        resolve();
      }
    };

    if (img.complete && img.naturalWidth > 0) {
      done();
    } else {
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", resolve, { once: true });
    }
  });

const safetyTimer = window.setTimeout(startPage, 7000);

Promise.all([waitForImage(heroBg), waitForImage(heroFg)]).then(() => {
  window.clearTimeout(safetyTimer);
  startPage();
});

if (hero && heroBg && heroText && heroFg && !prefersReducedMotion) {
  let ticking = false;

  const updateParallax = () => {
    const scrollY = window.scrollY;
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

const ctaBtn = document.querySelector(".cta-btn");

if (ctaBtn) {
  ctaBtn.addEventListener("click", (event) => {
    const target = document.querySelector(ctaBtn.getAttribute("href"));
    if (!target || prefersReducedMotion) return;

    event.preventDefault();
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth" });
    }, 100);
  });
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
