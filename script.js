// --- 1. LOADING SCREEN ANIMATION ---
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  const progressFill = document.getElementById("progress-fill");
  let progress = 0;

  if (!loader || !progressFill) {
    handleInitialRoute();
    triggerReveal();
    return;
  }

  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 10;
    if (progress >= 100) {
      progress = 100;
      progressFill.style.width = "100%";
      clearInterval(interval);

      setTimeout(() => {
        loader.classList.add("hidden");
        handleInitialRoute();
        triggerReveal();
      }, 400);
    } else {
      progressFill.style.width = progress + "%";
    }
  }, 120);
});

// --- 2. SISTEM NAVIGASI HALAMAN GABUNGAN (HOME / IT / ENGLISH) ---
const pageViews = {
  home: document.getElementById("page-home"),
  it: document.getElementById("page-it"),
  english: document.getElementById("page-english"),
};

const pageMeta = {
  home: {
    title: "Fadhil | Portofolio Pelajar",
    footer:
      "&copy; 2026 F.M — Personal Student Portfolio. All Rights Reserved.",
  },
  it: {
    title: "Arsip Tugas & Sertifikat IT | F.M",
    footer: "&copy; 2026 F.M — Arsip IT & Sertifikat.",
  },
  english: {
    title: "English Page | F.M",
    footer: "&copy; 2026 F.M — Arsip Tugas Inggris.",
  },
};

let activePageName = "home";

function switchPage(pageName, scrollTargetId = null, updateHash = true) {
  if (!pageViews[pageName]) pageName = "home";
  activePageName = pageName;

  Object.entries(pageViews).forEach(([name, el]) => {
    if (!el) return;
    el.classList.toggle("active-page", name === pageName);
  });

  if (pageMeta[pageName]) {
    document.title = pageMeta[pageName].title;
    const footerCopy = document.getElementById("footer-copy");
    if (footerCopy) footerCopy.innerHTML = pageMeta[pageName].footer;
  }

  if (updateHash) {
    const newHash =
      pageName === "home"
        ? scrollTargetId
          ? `#${scrollTargetId}`
          : "#home"
        : `#${pageName}`;
    history.replaceState(null, "", newHash);
  }

  if (pageName === "home" && scrollTargetId) {
    const targetSection = document.getElementById(scrollTargetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  updateNavbarState();
  requestAnimationFrame(() => {
    triggerReveal();
  });
}

function handleInitialRoute() {
  const hash = window.location.hash.replace("#", "").toLowerCase();
  if (hash === "it" || hash === "english") {
    switchPage(hash, null, false);
  } else if (hash && document.getElementById(hash)) {
    switchPage("home", hash, false);
  } else {
    switchPage("home", null, false);
  }
}

window.addEventListener("hashchange", () => {
  handleInitialRoute();
});

document.querySelectorAll("[data-page]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetPage = link.getAttribute("data-page");
    const href = link.getAttribute("href") || "";
    const explicitScroll = link.getAttribute("data-scroll");
    const sectionFromHref =
      targetPage === "home" && href.startsWith("#") ? href.slice(1) : null;

    switchPage(targetPage, explicitScroll || sectionFromHref, true);
  });
});

document
  .querySelectorAll('a[href^="http://"], a[href^="https://"]')
  .forEach((extLink) => {
    extLink.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  });

// --- 3. ANIMATED CONSTELLATION PARTICLE BACKGROUND (MONOCHROME DARK) ---
const canvas = document.getElementById("bg-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;
let particles = [];
const mouse = { x: null, y: null, radius: 140 };

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.8;
    this.speedX = (Math.random() - 0.5) * 0.7;
    this.speedY = (Math.random() - 0.5) * 0.7;
    this.color =
      Math.random() > 0.5
        ? "rgba(255, 255, 255, 0.35)"
        : "rgba(161, 161, 170, 0.3)";
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

function initParticles() {
  if (!canvas) return;
  particles = [];
  const count = Math.min(
    Math.floor((canvas.width * canvas.height) / 14000),
    85,
  );
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}

function connectParticles() {
  for (let a = 0; a < particles.length; a++) {
    for (let b = a + 1; b < particles.length; b++) {
      const dx = particles[a].x - particles[b].x;
      const dy = particles[a].y - particles[b].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 130) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - dist / 130)})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(particles[b].x, particles[b].y);
        ctx.stroke();
      }
    }

    if (mouse.x !== null && mouse.y !== null) {
      const dxMouse = particles[a].x - mouse.x;
      const dyMouse = particles[a].y - mouse.y;
      const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
      if (distMouse < mouse.radius) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.22 * (1 - distMouse / mouse.radius)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
  }
}

function animateCanvas() {
  if (!canvas || !ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let p of particles) {
    p.update();
    p.draw();
  }
  connectParticles();
  requestAnimationFrame(animateCanvas);
}

if (canvas && ctx) {
  resizeCanvas();
  initParticles();
  animateCanvas();

  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticles();
  });

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });
}

// --- 4. CUSTOM CURSOR GLOW FOLLOWER ---
const cursorGlow = document.getElementById("cursor-glow");
if (cursorGlow) {
  document.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
  });
}

// --- 5. TYPING TEXT EFFECT ---
const roles = ["Pelajar SMA", "Pembelajar Web", "Tech Enthusiast"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing-text");

function typeEffect() {
  if (!typingElement) return;
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    typingElement.textContent = currentRole.substring(
      0,
      Math.max(0, charIndex - 1),
    );
    charIndex--;
  } else {
    typingElement.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentRole.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}
typeEffect();

// --- 6. NAVBAR SCROLL, HIDE ON SUBPAGES & MOBILE MENU ---
const navbar = document.getElementById("navbar");
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const homeSections = document.querySelectorAll("#page-home section[id]");
const navItems = document.querySelectorAll(".nav-item");

function updateNavbarState() {
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    const hideInSubpage =
      activePageName === "it" || activePageName === "english";
    navbar.classList.toggle("hidden-subpage", hideInSubpage);
    if (hideInSubpage && navLinks) {
      navLinks.classList.remove("open");
    }
  }

  if (activePageName !== "home") {
    navItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("href") === "#tasks");
    });
    return;
  }

  let currentId =
    homeSections.length > 0 ? homeSections[0].getAttribute("id") : "home";
  homeSections.forEach((sec) => {
    const top = sec.offsetTop - 220;
    if (window.scrollY >= top) {
      currentId = sec.getAttribute("id");
    }
  });

  navItems.forEach((item) => {
    item.classList.toggle(
      "active",
      item.getAttribute("href") === `#${currentId}`,
    );
  });
}

window.addEventListener("scroll", () => {
  updateNavbarState();
  triggerReveal();
});

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// --- 7. TWO-WAY SCROLL REVEAL & COUNTER ANIMATION ---
const reveals = document.querySelectorAll(".reveal");
let countersAnimating = false;
let counterTimers = [];

function triggerReveal() {
  const windowHeight = window.innerHeight;
  const activeContainer = pageViews[activePageName];

  reveals.forEach((el) => {
    if (activeContainer && !activeContainer.contains(el)) return;

    const rect = el.getBoundingClientRect();
    const isInView = rect.top < windowHeight - 70 && rect.bottom > 70;

    if (isInView) {
      el.classList.add("active");
      el.classList.remove("passed-up");

      if (el.classList.contains("stats-wrapper") && !countersAnimating) {
        startCounters();
      }
    } else {
      el.classList.remove("active");

      if (el.classList.contains("stats-wrapper")) {
        resetCounters();
      }

      if (rect.bottom <= 70) {
        el.classList.add("passed-up");
      } else {
        el.classList.remove("passed-up");
      }
    }
  });
}

function resetCounters() {
  countersAnimating = false;
  counterTimers.forEach((id) => clearTimeout(id));
  counterTimers = [];
  document.querySelectorAll(".counter").forEach((counter) => {
    counter.innerText = "0";
  });
}

function startCounters() {
  const counters = document.querySelectorAll(".counter");
  if (counters.length === 0) return;
  resetCounters();
  countersAnimating = true;

  counters.forEach((counter) => {
    const target = Number(counter.getAttribute("data-target")) || 0;
    let count = 0;
    const step = Math.max(1, Math.ceil(target / 35));

    const updateCounter = () => {
      count += step;
      if (count < target) {
        counter.innerText = count;
        const timerId = setTimeout(updateCounter, 30);
        counterTimers.push(timerId);
      } else {
        counter.innerText = target;
      }
    };
    updateCounter();
  });
}

// --- 8. INTERACTIVE 3D TILT EFFECT PADA KARTU TUGAS ---
const cards = document.querySelectorAll(".task-card");
const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

if (!isTouchDevice) {
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      if (!card.classList.contains("active")) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// --- 9. LIGHTBOX ZOOM SERTIFIKAT (HALAMAN IT) ---
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

function openLightbox(card) {
  if (!lightbox || !lightboxImg || !lightboxCaption) return;
  const img = card.querySelector("img");
  const titleEl = card.querySelector("h4");
  if (!img) return;
  lightboxImg.src = img.src;
  lightboxCaption.innerText = titleEl ? titleEl.innerText : "";
  lightbox.classList.add("show");
}

function closeLightbox(e) {
  if (!lightbox) return;
  if (!e || e.target !== lightboxImg) {
    lightbox.classList.remove("show");
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox && lightbox.classList.contains("show")) {
    lightbox.classList.remove("show");
  }
});

// --- 10. KIRIM PESAN LANGSUNG KE GMAIL VIA FORMSPREE ---
const contactForm = document.getElementById("contact-form");
const FORMSPREE_URL = "https://formspree.io/f/mpprdyab";

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector(".btn-send");
    if (!btn) return;

    if (!FORMSPREE_URL || FORMSPREE_URL.includes("xxxxxxxx")) {
      console.error("FORMSPREE_URL belum diganti dengan endpoint asli.");
      btn.innerHTML = 'SET ENDPOINT FIRST <i class="fa-solid fa-xmark"></i>';
      setTimeout(() => {
        btn.innerHTML = 'SEND MESSAGE <i class="fa-solid fa-paper-plane"></i>';
      }, 3000);
      return;
    }

    const originalText = btn.innerHTML;
    const payload = {
      name: (document.getElementById("name")?.value || "").trim(),
      email: (document.getElementById("email")?.value || "").trim(),
      message: (document.getElementById("message")?.value || "").trim(),
    };

    btn.innerHTML = 'SENDING... <i class="fa-solid fa-spinner fa-spin"></i>';
    btn.disabled = true;

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: JSON.stringify(payload),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        btn.innerHTML = 'MESSAGE SENT <i class="fa-solid fa-check"></i>';
        btn.style.background = "#ffffff";
        btn.style.color = "#070709";
        contactForm.reset();
      } else {
        console.error("Formspree error:", res.status, data);
        throw new Error(data.error || `HTTP ${res.status}`);
      }
    } catch (err) {
      console.error("Submit error:", err);
      btn.innerHTML = 'FAILED TO SEND <i class="fa-solid fa-xmark"></i>';
    } finally {
      btn.disabled = false;
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = "";
        btn.style.color = "";
      }, 3000);
    }
  });
}

// --- 11. SCROLL TO TOP BUTTON ---
const scrollTopBtn = document.getElementById("scroll-top");
if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// --- 12. INTERACTIVE AUTO-SCROLL & DRAGGABLE GALLERY ---
const galleryWrapper = document.getElementById("gallery-wrapper");
const galleryTrack = document.getElementById("gallery-track");

if (galleryWrapper && galleryTrack && galleryTrack.children.length > 0) {
  galleryTrack.innerHTML += galleryTrack.innerHTML;

  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;
  let isPaused = false;
  const scrollSpeed = 0.8;

  function normalizeGalleryLoop() {
    const halfWidth = galleryTrack.scrollWidth / 2;
    if (halfWidth <= 0) return;
    if (galleryWrapper.scrollLeft >= halfWidth) {
      galleryWrapper.scrollLeft -= halfWidth;
    } else if (galleryWrapper.scrollLeft <= 0) {
      galleryWrapper.scrollLeft += halfWidth;
    }
  }

  galleryWrapper.addEventListener("mouseenter", () => {
    isPaused = true;
  });

  galleryWrapper.addEventListener("mouseleave", () => {
    isPaused = false;
    isDown = false;
  });

  galleryWrapper.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX - galleryWrapper.offsetLeft;
    scrollLeft = galleryWrapper.scrollLeft;
  });

  window.addEventListener("mouseup", () => {
    isDown = false;
  });

  galleryWrapper.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - galleryWrapper.offsetLeft;
    const walk = (x - startX) * 1.8;
    galleryWrapper.scrollLeft = scrollLeft - walk;
    normalizeGalleryLoop();
  });

  galleryWrapper.addEventListener(
    "touchstart",
    () => {
      isPaused = true;
    },
    { passive: true },
  );

  galleryWrapper.addEventListener("touchend", () => {
    isPaused = false;
  });

  function autoScrollGallery() {
    if (activePageName === "home" && !isPaused && !isDown) {
      galleryWrapper.scrollLeft += scrollSpeed;
      normalizeGalleryLoop();
    }
    requestAnimationFrame(autoScrollGallery);
  }

  autoScrollGallery();
}
