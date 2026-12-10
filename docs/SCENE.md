# Scene contract v1

The internal scene is a normalized research interface, not a decoded BMW format. x longitudinal forward in metres, y lateral right in metres, dimensions metres, yaw degrees, timestamp local milliseconds. Coordinates must be transformed by a verified adapter. Confidence is a normalized value, not a safety guarantee. Reject malformed or >500ms-old frames, duplicate IDs and invalid dimensions; do not extrapolate into unseen areas. Startup generates only synthetic frames. A source label alone cannot authorize real live ingestion; no live adapter exists.

The preview uses simple 2D perspective projection, not photorealistic 3D reconstruction.
