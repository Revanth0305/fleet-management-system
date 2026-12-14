package com.fleetwise.fleet.vehicles;

import static org.assertj.core.api.Assertions.assertThat;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class VehicleApiTests {
    @LocalServerPort int port;
    final HttpClient client = HttpClient.newHttpClient();
    final JsonMapper json = JsonMapper.builder().build();

    HttpResponse<String> request(String method, String body) throws Exception {
        var builder = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/api/v1/vehicles"));
        builder.header("Content-Type", "application/json");
        builder.method(method, body == null ? HttpRequest.BodyPublishers.noBody() : HttpRequest.BodyPublishers.ofString(body));
        return client.send(builder.build(), HttpResponse.BodyHandlers.ofString());
    }

    @Test
    void createsAndListsVehicleUsingLocalRepository() throws Exception {
        var created = request("POST", "{\"registrationNumber\":\"ka-01-ab-1234\",\"vehicleType\":\"32 ft container\",\"status\":\"AVAILABLE\",\"serviceDate\":\"2026-12-01\"}");
        assertThat(created.statusCode()).isEqualTo(201);
        assertThat(json.readTree(created.body()).get("registrationNumber").asString()).isEqualTo("KA-01-AB-1234");

        var listed = request("GET", null);
        assertThat(listed.statusCode()).isEqualTo(200);
        JsonNode vehicles = json.readTree(listed.body());
        assertThat(vehicles.toString()).contains("32 ft container");
    }

    @Test
    void rejectsDuplicateRegistrationWithoutCreatingAnotherVehicle() throws Exception {
        String body = "{\"registrationNumber\":\"KA-09-XY-9999\",\"vehicleType\":\"Open truck\"}";
        assertThat(request("POST", body).statusCode()).isEqualTo(201);
        assertThat(request("POST", body.replace("KA-09-XY-9999", "ka-09-xy-9999")).statusCode()).isEqualTo(409);
    }

    @Test
    void validatesRequiredVehicleFields() throws Exception {
        assertThat(request("POST", "{\"registrationNumber\":\" \",\"vehicleType\":\" \"}").statusCode()).isEqualTo(400);
    }
}
