# M_Vision AI — Startup V0.3.1

Independent BMW G31 / MGU ID7 research project. Central display first; DKOMBI and HUD deferred.

M_Tube-inspired carbon/graphite theme, M stripes, beveled buttons, side navigation, Bird View, M Radar, Reality AI concept, Diagnostics, Settings, About, Back and Shutdown. Touch/registered App Kit targets; physical iDrive behavior still needs verification.

## Compact display layout

The visualization panel now spans 1,390 of 1,600 logical pixels (86.9% of display width), instead of 965 (60.3%). Icon-only controls on the left and module pictograms with LEDs on the right. Detailed names and states are available in Diagnostics. Amber means catalogued, not live; gray means unavailable or unverified. No false green connection status.

## Planned features and research

- Bird View: four original ICAM2 cameras, calibration, synchronized H.264 decoding and surround reconstruction.
- M Radar: verified KAFAS/SAS/environmental-model and radar objects, lane geometry, distances and tracking.
- Reality AI: local object detection, depth estimation, multicamera BEV and realistic 3D research; candidate models YOLO, Depth Anything, ByteTrack, Cam2BEV/BEVFormer and Gaussian Splatting, subject to licensing and benchmark.
- MGU first: touch/iDrive navigation, adjustable perspective and zoom, local diagnostics, offline replay, optional dedicated compute if the MGU cannot meet resource limits.
- Future: evaluate Waze on Dash-style DKOMBI integration, then HUD, only after MGU and stock display priority are validated.
- Experimental MGU Store packaging after runtime qualification; independent from M_Tube, no cloud or vehicle-control commands.

[Compact layout illustration](docs/compact-layout.svg) (diagram, not a screenshot).

## Test without SSH
Node 18+: `npm test` then `npm run preview`. Open `dist/M_Vision_Startup.html` in a browser. No network dependency. Import the normalized synthetic sample `fixtures/offline-demo.json` or compatible recordings. A local video player decodes a selected video using the browser; it is not connected to the scene or inference. GitHub Actions also generates the HTML artifact. Keyboard arrows/Enter supported in the browser.

## V0.3.1 — Car Radar research probe

On a stationary vehicle, open Diagnostics and select **Recolher e exportar**. A bounded 30-second collection tests optional SOME/IP object, blind-spot and chassis interfaces, records up to three redacted samples per field, catalogs candidate environmental services and snapshots video process names/network counters. It automatically saves M_Vision_AI_Report.json to app storage and a verified writable USB mass-storage mount when accessible. No VIN, credentials, GPS, or arbitrary string payloads are exported. No UDS guessing, packet capture, camera activation or invented object coordinates. A provider response is not proof of an object list. This is an independent implementation informed by [Car Radar](https://github.com/sergshamiryan/mgu-car-radar); no app source copied. The MGU SDK is not included.

## V0.3.1 — G31 installation compatibility hotfix

The on-car Store preflight for 0.3.0 rejected five fields: LaneSlope, MassVehicle, StabilizationManagement, ActualSteeringAngleDriver and ActualValueRPMWheel. Removed the four affected interfaces from the install manifest and active probe list. Other previously unflagged optional research candidates (16 interfaces) remain unverified; stationary gate, installer validation and local diagnostics are unchanged. See [compatibility record](docs/G31-COMPATIBILITY.md). No claim of successful installation until retested on-car.

## MGU
The MIT App Kit runtime and builder are included (English/Latin build subset, pinned upstream revision). BMW oap-sdk must be supplied by the compatible Store environment on the car; it is not redistributed. Optional app-private recording.json is imported at startup; catalog inventory reads only the known local JSON if permitted. No ECU write, no diagnostic UDS traffic, no camera takeover. Only optional read/subscribe SOME/IP interfaces on explicit request. Native rendering requires current zero speed and positive foreground focus; stock display priority and physical runtime compatibility remain untested. No automatic start. Experimental Store source: add this repository on the main branch. Internal app ID is m_vision (matches source directory). Requires idrive7-renderd 2.1.19 or compatible Store-managed runtime. On-car build and installation have not been verified.

## Evidence and scope
[Research](docs/RESEARCH.md) · [Roadmap](docs/ROADMAP.md) · [Scene contract](docs/SCENE.md) · [Offline format](docs/OFFLINE.md).

All demo data is synthetic, imported data is labeled offline/unvalidated. Reality AI is a geometric concept, not real neural inference or photorealistic 3D. Live ICAM2, KAFAS/SAS and environmental-model access remain unverified. Parked/bench research only, not a driving aid. No third-party model weights or database bundled.

## Visual design

[Design reference and six planned menu concepts](docs/concepts/README.md). Concept images are illustrative, not live screenshots; JPEG gallery upload is pending.
