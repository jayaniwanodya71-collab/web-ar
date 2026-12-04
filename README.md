# WebAR Image Tracker (MindAR.js 1.2.5 + three.js 0.160.0)

## Structure
- index.html: page, import map, interface
- css/styles.css: glassmorphism styling
- js/app.js: tracking, found/lost events, controls
- js/config.js: default target and overlay video
- js/overlay.js: 3D animation and video playback
- js/capture.js: photo capture
- assets/: put targets.mind and any overlay video here

## Run
    python3 -m http.server 8000
Open http://localhost:8000. Opening index.html directly will not work.
On a phone, host the folder on an HTTPS server. Libraries load from jsDelivr, so you need internet.

## Targets
Choose an image in the app (compiled in the browser, can take a while), or compile once at
https://hiukim.github.io/mind-ar-js-doc/tools/compile and save it as assets/targets.mind.
Use a detailed, high-contrast, non-repeating image.

## Overlay video
Set videoSrc in js/config.js or choose a file in the app. It plays muted.
