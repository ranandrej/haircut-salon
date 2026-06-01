/* ============================================================
   Micro-interactions — vanilla TS, zero deps.
   Scroll reveal • tilt • count-up • navbar state • mobile menu.
   Tuned for performance: no per-frame cursor or scroll-parallax.
   ============================================================ */

const prefersReduced = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- 3D tilt (hover-only, pointer devices) ---------- */
function initTilt() {
  if (prefersReduced || window.matchMedia("(hover: none)").matches) return;
  const tilts = document.querySelectorAll<HTMLElement>("[data-tilt]");
  tilts.forEach((el) => {
    const max = 6;
    let raf = 0;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(1000px) rotateY(${px * max}deg) rotateX(${-py * max}deg)`;
      });
    });
    el.addEventListener("mouseleave", () => {
      cancelAnimationFrame(raf);
      el.style.transform = "perspective(1000px) rotateY(0) rotateX(0)";
    });
  });
}

/* ---------- Count-up stats ---------- */
function initCountUp() {
  const els = document.querySelectorAll<HTMLElement>("[data-count]");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    els.forEach((el) => {
      el.textContent = el.dataset.count ?? "";
    });
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const target = Number(el.dataset.count) || 0;
        const decimals = Number(el.dataset.decimals) || 0;
        const dur = 1300;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * eased).toFixed(decimals);
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target.toFixed(decimals);
        };
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    },
    { threshold: 0.6 },
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- Navbar scroll state + scroll progress ---------- */
function initNav() {
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  const progress = document.querySelector<HTMLElement>("[data-progress]");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (nav) nav.classList.toggle("is-scrolled", y > 24);
      if (progress) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
      }
      ticking = false;
    });
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Mobile menu ---------- */
function initMobileMenu() {
  const toggle = document.querySelector<HTMLElement>("[data-menu-toggle]");
  const menu = document.querySelector<HTMLElement>("[data-menu]");
  if (!toggle || !menu) return;

  const setOpen = (open: boolean) => {
    menu.classList.toggle("is-open", open);
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggle.addEventListener("click", () => {
    setOpen(!menu.classList.contains("is-open"));
  });

  // Explicit close (X) button inside the menu
  menu
    .querySelector("[data-menu-close]")
    ?.addEventListener("click", () => setOpen(false));

  // Close on any link click
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => setOpen(false)),
  );

  // Close when the in-menu "Book a Chair" button is pressed
  menu
    .querySelectorAll("[data-open-booking]")
    .forEach((b) => b.addEventListener("click", () => setOpen(false)));

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open"))
      setOpen(false);
  });

  // Expose a global close so other modules (booking) can dismiss it
  (window as unknown as { closeMobileMenu?: () => void }).closeMobileMenu = () =>
    setOpen(false);
}

export function initInteractions() {
  initReveal();
  initTilt();
  initCountUp();
  initNav();
  initMobileMenu();
}
