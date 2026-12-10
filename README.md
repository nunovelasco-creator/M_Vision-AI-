# M_Vision AI — Startup 0.1.0

Independent BMW ID7 research application, targeting the G31 LCI central display first. DKOMBI and HUD are deferred.

## Current implementation
- Native App Kit entry point and manifest; requires a separately provided compatible App Kit runtime.
- M-inspired Bird View / M Radar / Reality research preview, using explicitly labeled synthetic data only.
- Read-only local interface-catalog inventory; no service subscription to environmental interfaces, no vehicle writes.
- Versioned scene contract and fail-closed data freshness/validation.
- Node tests and CI. No external runtime dependencies for tests.

Run `npm test` with Node 18 or newer. To inspect an exported BMW catalog offline: `node tools/catalog.js /path/to/someip-interfaces.json`.

See [technical research](docs/RESEARCH.md), [roadmap](docs/ROADMAP.md) and [scene contract](docs/SCENE.md).

**Not a driving aid. Parked or bench research only.** Live camera acquisition, neural inference, MGU compatibility and Store packaging are NOT validated. No production release. The native entry fails closed without a current valid stationary signal. The original parking/ADAS displays must retain priority. No camera takeover or ECU writes. Data stays local; no cloud dependency.

The project has no bundled third-party model weights, BMW database, or IterioDev source. Licenses must be reviewed before redistribution.
