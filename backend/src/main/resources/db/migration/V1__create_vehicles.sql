CREATE TABLE vehicles (
    id UUID PRIMARY KEY,
    registration_number VARCHAR(32) NOT NULL,
    vehicle_type VARCHAR(80) NOT NULL,
    status VARCHAR(24) NOT NULL,
    default_driver_name VARCHAR(100),
    service_date DATE,
    CONSTRAINT uk_vehicles_registration_number UNIQUE (registration_number)
);
