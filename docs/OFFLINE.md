# Offline replay format

JSON object schema=1, frames array (1–1200), each frame has t (elapsed integer milliseconds, strictly ascending starting at zero) and objects (scene v1 fields). Max duration 120 seconds and file size 2 MiB. Samples older than 500 ms are not drawn. All files imported as offline/unvalidated; never interpreted as live sensor data. The sample is synthetic.

PC preview: local file picker. Native host: optional recording.json in app-private data directory; provision only by supported app tooling. The local browser video element supports codecs the browser can decode; it is independent of the scene and does not run inference or multicamera separation.

Live adapter and AI runtime intentionally absent until validated.
