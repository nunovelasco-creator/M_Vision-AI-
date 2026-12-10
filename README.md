# M_Vision AI — Startup V0.2.0

Independent BMW G31 / MGU ID7 research project. Central display first; DKOMBI and HUD deferred.

M_Tube-inspired carbon/graphite theme, M stripes, beveled buttons, side navigation, Bird View, M Radar, Reality AI concept, Diagnostics, Settings, About, Back and Shutdown. Touch/registered App Kit targets; physical iDrive behavior still needs verification.

## Test without SSH
Node 18+: `npm test` then `npm run preview`. Open `dist/M_Vision_Startup.html` in a browser. No network dependency. Import the normalized synthetic sample `fixtures/offline-demo.json` or compatible recordings. A local video player decodes a selected video using the browser; it is not connected to the scene or inference. GitHub Actions also generates the HTML artifact. Keyboard arrows/Enter supported in the browser.

## MGU
Native entry and manifest require a compatible App Kit, not bundled. Optional app-private recording.json is imported at startup; catalog inventory reads only the known local JSON if permitted. No ECU write, no ADAS requests, no camera takeover. Native rendering requires current zero speed and positive foreground focus; stock display priority and physical runtime compatibility remain untested. No automatic start. No Store package/release yet.

## Evidence and scope
[Research](docs/RESEARCH.md) · [Roadmap](docs/ROADMAP.md) · [Scene contract](docs/SCENE.md) · [Offline format](docs/OFFLINE.md).

All demo data is synthetic, imported data is labeled offline/unvalidated. Reality AI is a geometric concept, not real neural inference or photorealistic 3D. Live ICAM2, KAFAS/SAS and environmental-model access remain unverified. Parked/bench research only, not a driving aid. No third-party model weights or database bundled.
