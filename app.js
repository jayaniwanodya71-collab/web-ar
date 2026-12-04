import * as THREE from "three";
import "mindar-image";
import { MindARThree } from "mindar-image-three";
import { config } from "./config.js";
import { createAnimation, createVideo } from "./overlay.js";
import { capture } from "./capture.js";

const $ = (id) => document.getElementById(id);
const say = (text) => { $("status").textContent = text; };
let mindar, overlay, photoUrl;

async function compile(file) {
  const img = new Image();
  img.src = URL.createObjectURL(file);
  await img.decode();
  const compiler = new window.MINDAR.IMAGE.Compiler();
  await compiler.compileImageTargets([img], (p) => say(`Preparing target ${Math.round(p)}%`));
  URL.revokeObjectURL(img.src);
  return URL.createObjectURL(new Blob([await compiler.exportData()]));
}

async function start() {
  $("start").disabled = true;
  try {
    const image = $("image").files[0], clip = $("clip").files[0];
    const videoSrc = clip ? URL.createObjectURL(clip) : config.videoSrc;
    overlay = videoSrc ? createVideo(videoSrc) : createAnimation();
    overlay.unlock?.(); // must happen close to the tap on some phones

    let targetSrc = config.targetSrc;
    if (image) targetSrc = await compile(image);
    else if (!(await fetch(targetSrc, { method: "HEAD" })).ok) throw new Error("No target. Choose a target image first.");

    say("Starting camera…");
    mindar = new MindARThree({ container: $("ar"), imageTargetSrc: targetSrc, uiLoading: "no", uiScanning: "no", uiError: "no" });
    const { renderer, scene, camera } = mindar;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x445577, 3));
    const anchor = mindar.addAnchor(0);
    anchor.group.add(overlay.object);
    anchor.onTargetFound = () => { overlay.play(); say("Target found"); };
    anchor.onTargetLost = () => { overlay.pause(); say("Point the camera at your target"); };

    await mindar.start();
    renderer.setAnimationLoop((ms) => { overlay.update(ms / 1000); renderer.render(scene, camera); });
    $("setup").hidden = true;
    $("controls").hidden = false;
    say("Point the camera at your target");
  } catch (error) {
    console.error(error);
    mindar?.video?.srcObject?.getTracks().forEach((t) => t.stop());
    $("ar").replaceChildren();
    say(error?.message || "The camera could not start. Allow camera access and use HTTPS or localhost.");
  }
  $("start").disabled = false;
}

$("start").onclick = start;
$("stop").onclick = () => location.reload(); // releases camera, tracker and WebGL together
$("shutter").onclick = async () => {
  const blob = await capture($("ar"), mindar);
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = URL.createObjectURL(blob);
  Object.assign($("save"), { href: photoUrl, download: "ar-capture.png", hidden: false });
  say("Photo captured");
};
