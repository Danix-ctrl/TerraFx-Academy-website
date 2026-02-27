// ===================== ABOUT SECTION SLIDER CONTROL =====================
const track = document.querySelector(".about-bg-track");
const prevBtn = document.querySelector(".about-prev");
const nextBtn = document.querySelector(".about-next");

let offset = 0;
const slideWidth = window.innerWidth;

function moveSlider(direction) {
  if (direction === "next") {
    offset -= slideWidth;
  } else {
    offset += slideWidth;
  }

  track.style.transition = "transform 0.8s ease";
  track.style.transform = `translateX(${offset}px)`;
}

// Click events
if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => moveSlider("prev"));
  nextBtn.addEventListener("click", () => moveSlider("next"));
}
