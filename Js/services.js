const blocks = document.querySelectorAll(".service-block");
const underline = document.querySelector(".active-underline");

function moveUnderline(block) {
  const p = block.querySelector("p");
  const rect = p.getBoundingClientRect();
  const parentRect = block.closest(".services-page").getBoundingClientRect();

  underline.style.top = rect.top - parentRect.top - 6 + "px";
  underline.style.left = rect.left - parentRect.left + "px";
  underline.style.width = rect.width + "px";
  underline.style.opacity = "1";
}

function hideUnderline() {
  underline.style.opacity = "0";
}

// Initial position above first paragraph
const firstBlock = document.querySelector(".service-block");
if (firstBlock) {
  const p = firstBlock.querySelector("p");
  const rect = p.getBoundingClientRect();
  const parentRect = firstBlock.closest(".services-page").getBoundingClientRect();
  underline.style.top = rect.top - parentRect.top - 6 + "px";
  underline.style.left = rect.left - parentRect.left + "px";
  underline.style.width = rect.width + "px";
}

// Hover events
blocks.forEach(block => {
  const p = block.querySelector("p");
  p.addEventListener("mouseenter", () => {
    moveUnderline(block);
  });
  p.addEventListener("mouseleave", () => {
    hideUnderline();
  });
});

// Click scroll
blocks.forEach(block => {
  block.querySelector("h2").addEventListener("click", () => {
    block.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
