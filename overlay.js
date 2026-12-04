import * as THREE from "three";

// Units: the tracked image is 1 wide and centred on (0, 0).
export function createAnimation() {
  const group = new THREE.Group();
  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.2, 0.06, 128, 20),
    new THREE.MeshStandardMaterial({ color: 0x7fe3d6, roughness: 0.25, metalness: 0.4 })
  );
  knot.position.z = 0.3;
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.012, 12, 80),
    new THREE.MeshStandardMaterial({ color: 0xc7bcff })
  );
  group.add(knot, ring);
  return {
    object: group,
    update(t) {
      knot.rotation.set(t * 0.7, t, 0);
      knot.position.z = 0.3 + Math.sin(t * 2) * 0.05;
      ring.scale.setScalar(1 + Math.sin(t * 3) * 0.06);
    },
    play() {}, pause() {},
  };
}

export function createVideo(src) {
  const video = Object.assign(document.createElement("video"), { src, loop: true, muted: true, playsInline: true, crossOrigin: "anonymous" });
  const texture = new THREE.VideoTexture(video);
  texture.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5625), new THREE.MeshBasicMaterial({ map: texture }));
  video.addEventListener("loadedmetadata", () => { mesh.scale.y = (video.videoHeight / video.videoWidth) / 0.5625; });
  return { object: mesh, update() {}, play: () => video.play().catch(() => {}), pause: () => video.pause(), unlock: () => video.play().then(() => video.pause()).catch(() => {}) };
}
