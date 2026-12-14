package com.fleetwise.fleet.vehicles;

import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VehicleRepository extends JpaRepository<Vehicle, UUID> {
    boolean existsByRegistrationNumberIgnoreCase(String registrationNumber);
}
