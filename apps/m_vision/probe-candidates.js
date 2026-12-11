'use strict';
// Interface names are research leads, not confirmed wire definitions.
module.exports=[
  {
    "group": "ADAS",
    "iface": "de.bmw.driverassistance.ObjectModel",
    "fields": [
      "objectList",
      "objects"
    ]
  },
  {
    "group": "ADAS",
    "iface": "de.bmw.driverassistance.Surroundings",
    "fields": [
      "objects",
      "objectList"
    ]
  },
  {
    "group": "ADAS",
    "iface": "de.bmw.drivingassistance.ObjectData",
    "fields": [
      "objects",
      "objectList"
    ]
  },
  {
    "group": "ADAS",
    "iface": "de.bmw.adas.ObjectList",
    "fields": [
      "objects",
      "objectList"
    ]
  },
  {
    "group": "ADAS",
    "iface": "de.bmw.fas.ObjectData",
    "fields": [
      "objects",
      "objectList"
    ]
  },
  {
    "group": "ADAS",
    "iface": "de.bmw.sensorfusion.ObjectList",
    "fields": [
      "objects",
      "objectList"
    ]
  },
  {
    "group": "ADAS",
    "iface": "de.bmw.perception.Objects",
    "fields": [
      "objects"
    ]
  },
  {
    "group": "ADAS",
    "iface": "de.bmw.chassis.ObjectModel",
    "fields": [
      "objectList",
      "objects"
    ]
  },
  {
    "group": "ADAS",
    "iface": "de.bmw.chassis.Surroundings",
    "fields": [
      "objects"
    ]
  },
  {
    "group": "ADAS",
    "iface": "de.bmw.infrastructure.SituationAnalysis",
    "fields": [
      "situation",
      "objects"
    ]
  },
  {
    "group": "ADAS",
    "iface": "de.bmw.infrastructure.EnvironmentModel",
    "fields": [
      "objects",
      "objectList"
    ]
  },
  {
    "group": "ADAS",
    "iface": "de.bmw.infotainment.driverassistance.ObjectData",
    "fields": [
      "objects"
    ]
  },
  {
    "group": "BSM",
    "iface": "de.bmw.driverassistance.BlindSpot",
    "fields": [
      "statusLeft",
      "statusRight",
      "warning"
    ]
  },
  {
    "group": "BSM",
    "iface": "de.bmw.driverassistance.LaneChange",
    "fields": [
      "warning",
      "status"
    ]
  },
  {
    "group": "BSM",
    "iface": "de.bmw.driverassistance.SideCollision",
    "fields": [
      "statusLeft",
      "statusRight"
    ]
  },
  {
    "group": "CHASSIS",
    "iface": "de.bmw.chassis.VehicleModel",
    "fields": [
      "LaneSlope",
      "MassVehicle"
    ]
  },
  {
    "group": "CHASSIS",
    "iface": "de.bmw.chassis.VehicleStabilizationManagement",
    "fields": [
      "StabilizationManagement"
    ]
  },
  {
    "group": "CHASSIS",
    "iface": "de.bmw.chassis.SteeringAngle",
    "fields": [
      "ActualSteeringAngleDriver"
    ]
  },
  {
    "group": "CHASSIS",
    "iface": "de.bmw.powertrain.Powertrain",
    "fields": [
      "ActualValueRPMWheel"
    ]
  },
  {
    "group": "CHASSIS",
    "iface": "de.bmw.infotainment.vehicle.CDS2",
    "fields": [
      "statusYawVelocityVehicle"
    ]
  }
];
