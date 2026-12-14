package com.fleetwise.fleet.vehicles;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "vehicles", uniqueConstraints = @UniqueConstraint(name = "uk_vehicles_registration_number", columnNames = "registration_number"))
public class Vehicle {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "registration_number", nullable = false, length = 32)
    private String registrationNumber;

    @Column(name = "vehicle_type", nullable = false, length = 80)
    private String vehicleType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 24)
    private VehicleStatus status;

    @Column(name = "default_driver_name", length = 100)
    private String defaultDriverName;

    @Column(name = "service_date")
    private LocalDate serviceDate;

    protected Vehicle() {}

    public Vehicle(String registrationNumber, String vehicleType, VehicleStatus status, String defaultDriverName, LocalDate serviceDate) {
        this.registrationNumber = registrationNumber;
        this.vehicleType = vehicleType;
        this.status = status;
        this.defaultDriverName = defaultDriverName;
        this.serviceDate = serviceDate;
    }

    public UUID getId() { return id; }
    public String getRegistrationNumber() { return registrationNumber; }
    public String getVehicleType() { return vehicleType; }
    public VehicleStatus getStatus() { return status; }
    public String getDefaultDriverName() { return defaultDriverName; }
    public LocalDate getServiceDate() { return serviceDate; }
}
