// MUSIC AUTO + FADE
window.onload = function() {
  if (localStorage.getItem("playMusic") === "true") {
    fadeInMusic();
  }
};

const music = document.getElementById("bgMusic");

function fadeInMusic() {
  music.volume = 0;
  music.play();

  let vol = 0;
  let fade = setInterval(() => {
    if (vol < 1) {
      vol += 0.05;
      music.volume = vol;
    } else {
      clearInterval(fade);
    }
  }, 200);
}

function fadeOutMusic() {
  let vol = music.volume;

  let fade = setInterval(() => {
    if (vol > 0) {
      vol -= 0.05;
      music.volume = vol;
    } else {
      music.pause();
      clearInterval(fade);
    }
  }, 200);
}

// FADE SCROLL
const faders = document.querySelectorAll('.fade');

function showOnScroll() {
  const trigger = window.innerHeight * 0.8;

  faders.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showOnScroll);

// SLIDER SWIPE + AUTO
let index = 0;
const slides = document.getElementById("slides");
const images = slides.children;

function updateSlide() {
  slides.style.transform = `translateX(-${index * 100}%)`;

  for (let i = 0; i < images.length; i++) {
    images[i].classList.remove("active");
  }
  images[index].classList.add("active");
}

function next() {
  index = (index + 1) % images.length;
  updateSlide();
}

setInterval(next, 3000);

// SWIPE
let startX = 0;

document.getElementById("slider").addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

document.getElementById("slider").addEventListener("touchend", e => {
  let endX = e.changedTouches[0].clientX;
  let diff = startX - endX;

  if (diff > 50) next();
  if (diff < -50) {
    index = (index - 1 + images.length) % images.length;
    updateSlide();
  }
});

// POPUP
function openPopup() {
  document.getElementById("popup").classList.add("show");
}

function closePopup() {
  document.getElementById("popup").classList.remove("show");
}

// ENDING DETECT
window.addEventListener("scroll", () => {
  const ending = document.getElementById("ending");
  const pos = ending.getBoundingClientRect().top;

  if (pos < window.innerHeight) {
    ending.classList.add("show");
  }
});