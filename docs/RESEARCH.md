# Evidence register

## BMW model
- [BMW Unified Database](https://github.com/gediz/bmw-unified-db): useful diagnostic index; its CAN DBC coverage is not a validated G31 DBC. SQLite binary not yet inspected in full.
- [SAS_G05 SGBD](https://github.com/emdzej/ediabasx-docs-sgbd/blob/b644de8fbfbb4b207f57794e3c7894dc1dc58627/docs/sgbd/SAS_G05.md#L2447-L2472): diagnostic references to environmental-model service/message IDs and E2E errors.
- [SAS_G11 SGBD](https://github.com/emdzej/ediabasx-docs-sgbd/blob/b644de8fbfbb4b207f57794e3c7894dc1dc58627/docs/sgbd/SAS_G11.md#L2191-L2198): ObjectFusionFront, LaneBoundaries.
- [SAS_G11 field names](https://github.com/emdzej/ediabasx-docs-sgbd/blob/b644de8fbfbb4b207f57794e3c7894dc1dc58627/docs/sgbd/SAS_G11.md#L3265-L3292): radar data field names, not an actual wire layout.
- [SAS_G05 radar families](https://github.com/emdzej/ediabasx-docs-sgbd/blob/b644de8fbfbb4b207f57794e3c7894dc1dc58627/docs/sgbd/SAS_G05.md#L2204-L2281).
- [KAFAS04](https://github.com/emdzej/ediabasx-docs-sgbd/blob/b644de8fbfbb4b207f57794e3c7894dc1dc58627/docs/sgbd/KAFAS04.md): diagnostic jobs, no confirmed raw camera stream.
- [ICAM2](https://github.com/emdzej/ediabasx-docs-sgbd/blob/b644de8fbfbb4b207f57794e3c7894dc1dc58627/docs/sgbd/ICAM2.md): camera diagnostics.
- [IterioDev/car-apps](https://github.com/IterioDev/car-apps): reported ICAM camera acquisition precedent. Review license; no code copied.
- [MGU Car Radar](https://github.com/sergshamiryan/mgu-car-radar): experimental ADAS investigation, not proof of complete live object access.
- [DSOGH/apps](https://github.com/DSOGH/apps), [CADE ID7 apps](https://github.com/jayloncade/CADE-iDrive7-Apps): runtime and interface research leads.

## Neural candidates
- [Cam2BEV](https://github.com/ika-rwth-aachen/Cam2BEV), [BEVFormer](https://github.com/fundamentalvision/BEVFormer): multi-camera BEV research; camera calibration/training-domain mismatch and compute must be addressed.
- [Depth Anything V2](https://github.com/DepthAnything/Depth-Anything-V2): monocular depth, not guaranteed metric depth.
- [ByteTrack](https://github.com/ifzhang/ByteTrack): temporal tracking.
- [DrivingForward](https://github.com/fangzhou2000/DrivingForward): Gaussian splatting research, not a proven real-time ID7 implementation.
- YOLO or another licensed lightweight detector; select after benchmark and licensing review.
No weights or inference engine included. First validate offline recordings, camera geometry and compute budget. No generative filling of unknown areas presented as observed reality.

## Unresolved
Exact G31 network route, interface instances, payload layout, camera access arbitration, synchronisation, calibration, MGU compute capacity, real frame rates. Do not equate diagnostic DTC values with message IDs. Do not assume service accessibility based on a diagnostic reference.

## Separate PCM research
[HU_MGU SGBD 4054–4056](https://github.com/emdzej/ediabasx-docs-sgbd/blob/b644de8fbfbb4b207f57794e3c7894dc1dc58627/docs/sgbd/HU_MGU.md#L982-L1056): read-only AV connection and source inventory for M_Tube PCM. No shared production code or audio changes here.
