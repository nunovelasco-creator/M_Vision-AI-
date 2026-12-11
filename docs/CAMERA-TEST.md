# First camera test (G31 / iDrive 7)

- [BMW Unified Database](https://github.com/gediz/bmw-unified-db) and [ICAM2 diagnostics](https://github.com/emdzej/ediabasx-docs-sgbd/blob/b644de8fbfbb4b207f57794e3c7894dc1dc58627/docs/sgbd/ICAM2.md) are diagnostic references, not a supported video API for this app.
- [Turn View](https://github.com/IterioDev/car-apps#turn-view-tool-iteriodev-turnview-idrive-7-and-idrive-8) reports a front-camera picture on a G20 ID7 cluster with 360 cameras. It uses a privileged service that can request a camera view; the authors do not establish that the main-screen path works on the G31. It is not a passive drop-in or a library to copy. No code or binaries from the project are included.
- [DSOGH app platform notes](https://github.com/DSOGH/apps) describe a distinction between the diagnostic/app SDK and camera capture. Do not treat visible entries, raw transport, or a working decoder as a verified permission grant.

## Real footage, offline

1. Export an original clip via BMW Drive Recorder, if already available on the car. Avoid clips that show private details if sharing is unnecessary.
2. Run `npm run preview` and open `dist/M_Vision_Startup.html` on a PC. Select the local clip under Gravação de vídeo local. The clip stays on the PC.
3. Record whether the first frame was decoded, the dimensions shown, and whether playback advances. Metadata alone does not count. A browser codec error does not establish a fault in ICAM2.
4. This verifies a prerecorded clip only. It does not test the MGU player, four separate streams, live access or AI.

## Gate for a future live trial

Use one front-camera feed on the main screen only in a stationary test, with supported permission and documented behaviour when OEM parking cameras are requested. Close the preview on focus loss or shutdown, clear stale frames, and verify that the OEM view still opens and displays normally. Do not publish a live package until these prerequisites are established. The existing native app remains unchanged.
