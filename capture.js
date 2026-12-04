// Combines the camera frame and the AR layer into one PNG, matching what is on screen.
export function capture(container, mindar) {
  const { renderer, scene, camera, video } = mindar;
  const w = container.clientWidth, h = container.clientHeight, ratio = renderer.getPixelRatio();
  const canvas = document.createElement("canvas");
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  ctx.drawImage(video, parseFloat(video.style.left), parseFloat(video.style.top), parseFloat(video.style.width), parseFloat(video.style.height));
  renderer.render(scene, camera); // draw again so the WebGL buffer is fresh
  ctx.drawImage(renderer.domElement, 0, 0, w, h);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}
