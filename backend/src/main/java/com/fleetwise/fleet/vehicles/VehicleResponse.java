package com.fleetwise.fleet.vehicles;

import java.time.LocalDate;
import java.util.UUID;

public record VehicleResponse(UUID id, String registrationNumber, String vehicleType, VehicleStatus status, String defaultDriverName, LocalDate serviceDate) {
    static VehicleResponse from(Vehicle vehicle) {
        return new VehicleResponse(vehicle.getId(), vehicle.getRegistrationNumber(), vehicle.getVehicleType(), vehicle.getStatus(), vehicle.getDefaultDriverName(), vehicle.getServiceDate());
    }
}
