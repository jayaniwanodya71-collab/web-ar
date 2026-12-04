const loginScreen = document.getElementById("login-screen");
const animationScreen = document.getElementById("animation-screen");
const arScreen = document.getElementById("ar-screen");

const loginForm = document.getElementById("login-form");
const introVideo = document.getElementById("intro-video");
const skipAnimBtn = document.getElementById("skip-anim-btn");

function showScreen(targetScreen) {
  [loginScreen, animationScreen, arScreen].forEach((screen) => {
    screen.classList.remove("active");
  });
  targetScreen.classList.add("active");
}

function goToArScreen() {
  introVideo.pause();
  showScreen(arScreen);
  initMindAR();
}

function playIntroAnimation() {
  showScreen(animationScreen);
  introVideo.currentTime = 0;

  const playPromise = introVideo.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // If autoplay with sound/video is blocked, proceed or let user tap Skip
    });
  }
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  // Add your authentication logic here if needed
  playIntroAnimation();
});

introVideo.addEventListener("ended", goToArScreen);
skipAnimBtn.addEventListener("click", goToArScreen);

function initMindAR() {
  // Initialize your MindAR.js scene inside #ar-container here
  console.log("Initializing MindAR.js...");
}

// Optional: Register service worker for PWA offline support
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((err) => {
      console.error("Service worker registration failed:", err);
    });
  });
}
