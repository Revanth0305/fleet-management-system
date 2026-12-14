package com.fleetwise.fleet.vehicles;

public class DuplicateVehicleException extends RuntimeException {
    public DuplicateVehicleException(String registration) {
        super("A vehicle with registration " + registration + " already exists.");
    }
}
