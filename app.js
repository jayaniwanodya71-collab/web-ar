const ANIMATION_VIDEO_SRC = "lion-animation.mp4"; // ඔබේ video file එකේ නම මෙහි යොදන්න

document.addEventListener("DOMContentLoaded", () => {
  const firstPage = document.getElementById("first-page");
  const goSecondPageBtn = document.getElementById("go-second-page-btn");
  const secondPageStage = document.getElementById("second-page-stage");
  const lionSvg = document.getElementById("lion-svg");
  const openCameraBtn = document.getElementById("open-camera-btn");
  const cameraLayer = document.getElementById("camera-video-layer");
  const cameraFeed = document.getElementById("camera-feed");
  const arOverlayVideo = document.getElementById("ar-overlay-video");
  const playArVideoBtn = document.getElementById("play-ar-video-btn");
  const backFromCameraBtn = document.getElementById("back-from-camera-btn");

  let activeStream = null;
  let sequenceTimers = [];

  function clearSequenceTimers() {
    sequenceTimers.forEach((id) => clearTimeout(id));
    sequenceTimers = [];
  }

  function runLionSequence() {
    clearSequenceTimers();
    openCameraBtn.classList.add("hidden");
    lionSvg.classList.remove("spin-in", "roaring", "sitting");

    // 1. කැරකිලා එනවා
    requestAnimationFrame(() => {
      lionSvg.classList.add("spin-in");
    });

    // 2. සිංහනාද කරනවා
    const roarTimer = setTimeout(() => {
      lionSvg.classList.remove("spin-in");
      lionSvg.classList.add("roaring");
    }, 1350);

    // 3. වාඩි වෙනවා + කැමරා අයිකන් එක පෙන්වනවා
    const sitTimer = setTimeout(() => {
      lionSvg.classList.remove("roaring");
      lionSvg.classList.add("sitting");
      openCameraBtn.classList.remove("hidden");
    }, 3050);

    sequenceTimers.push(roarTimer, sitTimer);
  }

  async function startCameraAndAnimationVideo() {
    secondPageStage.classList.add("hidden");
    cameraLayer.classList.remove("hidden");

    arOverlayVideo.src = ANIMATION_VIDEO_SRC;
    arOverlayVideo.muted = true;
    arOverlayVideo.play().catch(() => {});

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        activeStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
          audio: false
        });
        cameraFeed.srcObject = activeStream;
      } catch (err) {
        console.warn("Camera access unavailable:", err);
      }
    }
  }

  function stopCameraAndVideo() {
    if (activeStream) {
      activeStream.getTracks().forEach((track) => track.stop());
      activeStream = null;
    }
    cameraFeed.srcObject = null;
    arOverlayVideo.pause();
    cameraLayer.classList.add("hidden");
    firstPage.classList.remove("hidden");
  }

  goSecondPageBtn.addEventListener("click", () => {
    firstPage.classList.add("hidden");
    secondPageStage.classList.remove("hidden");
    runLionSequence();
  });

  openCameraBtn.addEventListener("click", startCameraAndAnimationVideo);

  playArVideoBtn.addEventListener("click", () => {
    arOverlayVideo.currentTime = 0;
    arOverlayVideo.play().catch(() => {});
  });

  backFromCameraBtn.addEventListener("click", stopCameraAndVideo);
});
