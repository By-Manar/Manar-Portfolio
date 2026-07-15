const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-menu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

const welcomeModal = document.getElementById("welcomeModal");
const closeWelcome = document.getElementById("closeWelcome");
const acceptWelcome = document.getElementById("acceptWelcome");

if (!localStorage.getItem("portfolioWelcomeSeen")) {
  welcomeModal.classList.add("active");
}

function closeWelcomeModal() {
  welcomeModal.classList.remove("active");
  localStorage.setItem("portfolioWelcomeSeen", "true");
}

closeWelcome.addEventListener("click", closeWelcomeModal);
acceptWelcome.addEventListener("click", closeWelcomeModal);

const lightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const prevImage = document.getElementById("prevImage");
const nextImage = document.getElementById("nextImage");

const clickableImages = Array.from(
  document.querySelectorAll(".project-images img, .certificate-grid img")
);

let currentImageIndex = 0;

function updateLightbox() {
  lightboxImage.src = clickableImages[currentImageIndex].src;
  lightboxImage.alt = clickableImages[currentImageIndex].alt;
}

function openLightbox(index) {
  currentImageIndex = index;
  updateLightbox();
  lightbox.classList.add("active");
  document.body.classList.add("modal-open");
}

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.classList.remove("modal-open");
}

function showNextImage() {
  currentImageIndex = (currentImageIndex + 1) % clickableImages.length;
  updateLightbox();
}

function showPrevImage() {
  currentImageIndex =
    (currentImageIndex - 1 + clickableImages.length) % clickableImages.length;
  updateLightbox();
}

clickableImages.forEach((img, index) => {
  img.addEventListener("click", () => openLightbox(index));
});

lightboxClose.addEventListener("click", closeLightbox);
nextImage.addEventListener("click", showNextImage);
prevImage.addEventListener("click", showPrevImage);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

const videoModal = document.getElementById("videoModal");
const openVideo = document.getElementById("openVideo");
const closeVideo = document.getElementById("closeVideo");
const projectVideo = document.getElementById("projectVideo");

function openVideoModal() {
  videoModal.classList.add("active");
  document.body.classList.add("modal-open");
}

function closeVideoModal() {
  videoModal.classList.remove("active");
  projectVideo.pause();
  projectVideo.currentTime = 0;
  document.body.classList.remove("modal-open");
}

openVideo.addEventListener("click", openVideoModal);
closeVideo.addEventListener("click", closeVideoModal);

videoModal.addEventListener("click", event => {
  if (event.target === videoModal) {
    closeVideoModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (videoModal.classList.contains("active")) {
      closeVideoModal();
    } else if (lightbox.classList.contains("active")) {
      closeLightbox();
    }
  }

  if (!lightbox.classList.contains("active")) return;

  if (event.key === "ArrowRight") {
    showNextImage();
  }

  if (event.key === "ArrowLeft") {
    showPrevImage();
  }
});