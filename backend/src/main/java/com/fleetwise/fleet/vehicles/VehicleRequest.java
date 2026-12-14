package com.fleetwise.fleet.vehicles;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record VehicleRequest(
    @NotBlank @Size(max = 32) String registrationNumber,
    @NotBlank @Size(max = 80) String vehicleType,
    VehicleStatus status,
    @Size(max = 100) String defaultDriverName,
    LocalDate serviceDate
) {}
