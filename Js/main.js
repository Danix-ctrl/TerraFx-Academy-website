// =========================
// ABOUT PAGE IMAGE SLIDER
// =========================

const sliderTrack = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".slider-track img");
const nextBtn = document.querySelector(".slider-btn.next");
const prevBtn = document.querySelector(".slider-btn.prev");

let currentIndex = 0;
const autoSlideSpeed = 0.5; // pixels per frame for smooth auto-slide

function updateSlider() {
  if (sliderTrack) {
    sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
  }
}

// Auto-slide function for continuous loop
function autoSlide() {
  if (!sliderTrack) return;
  currentIndex = (currentIndex + autoSlideSpeed / 100) % slides.length; // Slow increment for smooth slide
  updateSlider();
  requestAnimationFrame(autoSlide);
}

// Start auto-slide
// Start auto-slide (only if slides exist)
if (sliderTrack && slides.length > 0) {
  requestAnimationFrame(autoSlide);
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    if (slides.length === 0) return;
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
  });
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    if (slides.length === 0) return;
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
  });
}

// Scroll-triggered animation for services image
const servicesImage = document.querySelector('.services-image img');
if (servicesImage) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        servicesImage.classList.add('animate');
      }
    });
  }, { threshold: 0.5 });
  observer.observe(servicesImage);
}

// -------------// The broker canvas animation//------------

  const canvas = document.querySelector(".broker-canvas");
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  const drops = [];
  const COUNT = 120;

  for (let i = 0; i < COUNT; i++) {
    drops.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      v: Math.random() * 1.2 + 0.4
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(0,255,127,0.45)";

    drops.forEach(d => {
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();

      d.y += d.v;
      if (d.y > canvas.height) {
        d.y = -5;
        d.x = Math.random() * canvas.width;
      }
    });

    requestAnimationFrame(draw);
  }

  draw();

// Scroll to Top button behavior
document.addEventListener('DOMContentLoaded', () => {
  const scrollBtn = document.getElementById('scrollToTop');
  if (!scrollBtn) return;

  const toggleShow = () => {
    if (window.pageYOffset > 300) {
      scrollBtn.classList.add('show');
    } else {
      scrollBtn.classList.remove('show');
    }
  };

  window.addEventListener('scroll', toggleShow, { passive: true });
  // Initial check in case page is already scrolled
  toggleShow();

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('open');
    });

    // Close nav when a link is clicked (mobile)
    navMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }
});



// Testimonials slider: looped carousel with clone + responsive width
document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.testimonials-track');
  const nextsBtn = document.querySelector('.nexts-btn');
  const prevsBtn = document.querySelector('.prevs-btn');
  if (!track) return;

  const cardsNode = track.querySelectorAll('.testimonial-card');
  if (!cardsNode || cardsNode.length === 0) return;

  const cards = Array.from(cardsNode);
  // Clone first card to create seamless forward loop
  const firstClone = cards[0].cloneNode(true);
  track.appendChild(firstClone);

  let index = 0;
  let cardWidth = cards[0].offsetWidth + 30; // 30 is the right margin

  const setTransform = (animate = true) => {
    track.style.transition = animate ? 'transform 0.6s ease' : 'none';
    track.style.transform = `translateX(-${index * cardWidth}px)`;
  };

  // Recalculate on resize
  window.addEventListener('resize', () => {
    cardWidth = cards[0].offsetWidth + 30;
    setTransform(false);
  });

  // Next
  nextsBtn && nextsBtn.addEventListener('click', () => {
    index++;
    setTransform(true);
  });

  // Prev with wrap behavior
  prevsBtn && prevsBtn.addEventListener('click', () => {
    if (index === 0) {
      // Jump to cloned end without animation, then animate to last real
      track.style.transition = 'none';
      index = cards.length; // position at clone
      track.style.transform = `translateX(-${index * cardWidth}px)`;
      // force reflow
      void track.offsetWidth;
      index = cards.length - 1; // last real
      setTransform(true);
    } else {
      index--;
      setTransform(true);
    }
  });

  // When reaching the cloned slide, jump back to start
  track.addEventListener('transitionend', () => {
    if (index >= cards.length) {
      // remove transition, jump to start
      track.style.transition = 'none';
      index = 0;
      track.style.transform = `translateX(-${index * cardWidth}px)`;
      // force reflow then restore transition
      void track.offsetWidth;
      track.style.transition = 'transform 0.6s ease';
    }
  });

  // Auto-loop with pause on hover
  let auto = setInterval(() => { index++; setTransform(true); }, 5000);
  track.addEventListener('mouseenter', () => clearInterval(auto));
  track.addEventListener('mouseleave', () => { auto = setInterval(() => { index++; setTransform(true); }, 5000); });
});

// Google Translate integration
// Define global callback for Google's translate element script.
window.googleTranslateElementInit = function() {
  if (typeof google === 'undefined' || !google.translate) return;
  new google.translate.TranslateElement({ pageLanguage: 'en' }, 'google_translate_element');
};

// Preloader behavior: simulated progress and hide on load
(function () {
  // Add loading class to body so CSS can lock scrolling
  document.body.classList.add('loading');

  const preloader = document.getElementById('preloader');
  const progressEl = preloader && preloader.querySelector('.preloader-progress');

  // Simulate progress until real load fires
  let progress = 0;
  const tick = () => {
    progress = Math.min(95, progress + Math.random() * 8);
    if (progressEl) progressEl.style.width = progress + '%';
  };
  const interval = setInterval(tick, 350);

  window.addEventListener('load', () => {
    clearInterval(interval);
    // finish progress
    if (progressEl) progressEl.style.width = '100%';
    // small delay so animation is visible
    setTimeout(() => {
      if (preloader) {
        preloader.classList.add('preloader--hide');
        // remove from DOM after transition
        setTimeout(() => preloader.remove(), 600);
      }
      document.body.classList.remove('loading');
    }, 450);
  });
})();



