package com.fleetwise.fleet.vehicles;

import java.util.List;
import java.util.Locale;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class VehicleService {
    private final VehicleRepository repository;

    public VehicleService(VehicleRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<VehicleResponse> list() {
        return repository.findAll(Sort.by(Sort.Direction.ASC, "registrationNumber")).stream().map(VehicleResponse::from).toList();
    }

    public VehicleResponse create(VehicleRequest request) {
        String registration = request.registrationNumber().trim().toUpperCase(Locale.ROOT);
        if (repository.existsByRegistrationNumberIgnoreCase(registration)) {
            throw new DuplicateVehicleException(registration);
        }
        String type = request.vehicleType().trim();
        VehicleStatus status = request.status() == null ? VehicleStatus.AVAILABLE : request.status();
        return VehicleResponse.from(repository.save(new Vehicle(registration, type, status, request.defaultDriverName() == null ? null : request.defaultDriverName().trim(), request.serviceDate())));
    }
}
