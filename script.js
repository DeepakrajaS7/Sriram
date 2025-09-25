let slideIndex = 0;
const slides = document.getElementsByClassName("slide");
const dotsContainer = document.querySelector(".dots");

// ✅ Generate dots automatically
dotsContainer.innerHTML = "";
for (let i = 0; i < slides.length; i++) {
  let dot = document.createElement("span");
  dot.classList.add("dot");
  dot.addEventListener("click", () => setSlide(i));
  dotsContainer.appendChild(dot);
}

const dots = document.getElementsByClassName("dot");

function showSlide(n) {
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
  }
  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }
  slides[n].classList.add("active");
  dots[n].classList.add("active");
  slideIndex = n;
}

function changeSlide(n) {
  slideIndex += n;
  if (slideIndex >= slides.length) slideIndex = 0;
  if (slideIndex < 0) slideIndex = slides.length - 1;
  showSlide(slideIndex);
}

function setSlide(n) {
  showSlide(n);
}

function autoSlide() {
  slideIndex++;
  if (slideIndex >= slides.length) slideIndex = 0;
  showSlide(slideIndex);
  setTimeout(autoSlide, 4000);
}

// Initialize
showSlide(slideIndex);
autoSlide();
