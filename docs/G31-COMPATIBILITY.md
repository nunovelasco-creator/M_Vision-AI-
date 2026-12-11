# BMW G31 ID7: Store preflight report, 2026-12-11

Observed on M_Vision 0.3.0, commit 6b9b84a. Installer reported the following fields cannot be read on this head unit; nothing changed.

| Interface | Rejected fields |
|---|---|
| de.bmw.chassis.VehicleModel | LaneSlope, MassVehicle |
| de.bmw.chassis.VehicleStabilizationManagement | StabilizationManagement |
| de.bmw.chassis.SteeringAngle | ActualSteeringAngleDriver |
| de.bmw.powertrain.Powertrain | ActualValueRPMWheel |

0.3.1 removes these fields from both app.json and the active probe, preserving this record for offline research. No attempts to override Store validation, change vehicle coding, or access unavailable fields. Remaining candidates are not proven accessible; the actual G31 must re-run the Store preflight. Existing stationary and foreground checks are retained. The app ID remains m_vision.
