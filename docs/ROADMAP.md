# Startup qualification roadmap

1. Verify build against compatible licensed ID7 App Kit; bench verify native rendering, foreground, stationary gate, panic/shutdown, no persistent changes. Keep stock HMI priority.
2. Offline inventory of exported SOME/IP catalog and recorded ICAM2 clips. Identify evidence vs guesses. Build decoder only against authorized recorded data.
3. Calibrate four camera extrinsics/intrinsics and timestamps. Benchmark lightweight detector and depth on PC; measure error, latency, confidence and missing coverage.
4. Confirm lawful documented read-only access to environmental-model data. Correlate recorded scenes; do not inject messages, change ECU settings or bypass camera arbitration. No live integration until the stock system's priority is verified.
5. Benchmark on MGU in bench conditions. If insufficient, investigate dedicated external compute with local-only interface. Establish memory, CPU/GPU, thermal and shutdown limits.
6. Only after tests, create experimental Store candidate, not an ADAS product. DKOMBI/HUD deferred until the MGU is validated; never obscure mandatory information.

Acceptance: never substitute simulation for live data, stale data cleared, no cloud, no vehicle actuation, no blocking stock display, no automatic start. No direct production publishing in Startup.
