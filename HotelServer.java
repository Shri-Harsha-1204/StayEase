
import com.sun.net.httpserver.HttpServer;
import java.net.InetSocketAddress;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
public class HotelServer {

    public static void main(String[] args) throws IOException {

        HttpServer server = HttpServer.create(
                new InetSocketAddress(8080), 0);
                // Store bookings received from website
List<String> bookings = new ArrayList<>();

try {
    bookings.addAll(
        Files.readAllLines(
            Path.of("bookings.txt"),
            StandardCharsets.UTF_8
        )
    );
    System.out.println("Previous bookings loaded: " + bookings.size());

} catch (IOException e) {
    System.out.println("Could not load previous bookings.");
}

        // Home endpoint
        server.createContext("/", exchange -> {

            String response = "Welcome to StayEase Java Backend!";
            byte[] bytes = response.getBytes(StandardCharsets.UTF_8);

            exchange.sendResponseHeaders(200, bytes.length);
            exchange.getResponseBody().write(bytes);
            exchange.close();
        });

        // Test API endpoint
        server.createContext("/api/test", exchange -> {

            exchange.getResponseHeaders().set(
                    "Access-Control-Allow-Origin", "*");

            String response =
                    "{\"message\":\"StayEase Java API is working!\"}";

            byte[] bytes = response.getBytes(StandardCharsets.UTF_8);

            exchange.getResponseHeaders().set(
                    "Content-Type", "application/json");

            exchange.sendResponseHeaders(200, bytes.length);
            exchange.getResponseBody().write(bytes);
            exchange.close();
        });

        // Booking API endpoint
        server.createContext("/api/bookings", exchange -> {

            exchange.getResponseHeaders().set(
                    "Access-Control-Allow-Origin", "*");

            exchange.getResponseHeaders().set(
                    "Access-Control-Allow-Methods", "GET, POST, OPTIONS");

            exchange.getResponseHeaders().set(
                    "Access-Control-Allow-Headers", "Content-Type");

            if (exchange.getRequestMethod().equalsIgnoreCase("OPTIONS")) {
                exchange.sendResponseHeaders(204, -1);
                exchange.close();
                return;
            }

            String response;

            if (exchange.getRequestMethod().equalsIgnoreCase("POST")) {

                String bookingData = new String(
                        exchange.getRequestBody().readAllBytes(),
                        StandardCharsets.UTF_8);

                System.out.println("New booking received:");
                System.out.println(bookingData);
              bookings.add(bookingData);

try {
    Files.write(
        Path.of("bookings.txt"),
        bookings,
        StandardCharsets.UTF_8
    );

    System.out.println("Booking saved permanently!");

} catch (IOException e) {
    System.out.println("Error saving booking: " + e.getMessage());
}

System.out.println("Total bookings stored: " + bookings.size());

                response =
                        "{\"message\":\"Booking received by Java backend!\"}";

            } else {
                response =
                        "{\"message\":\"Booking API is ready!\"}";
            }

            byte[] bytes = response.getBytes(StandardCharsets.UTF_8);

            exchange.getResponseHeaders().set(
                    "Content-Type", "application/json");

            exchange.sendResponseHeaders(200, bytes.length);
            exchange.getResponseBody().write(bytes);
            exchange.close();
        });
server.createContext("/api/all-bookings", exchange -> {

    exchange.getResponseHeaders().set(
            "Access-Control-Allow-Origin", "*");

    exchange.getResponseHeaders().set(
            "Content-Type", "application/json");

    String response = "[" + String.join(",", bookings) + "]";

    byte[] bytes = response.getBytes(StandardCharsets.UTF_8);

    exchange.sendResponseHeaders(200, bytes.length);
    exchange.getResponseBody().write(bytes);
    exchange.close();
});
        // Start server after registering all endpoints
        server.start();

        System.out.println(
                "StayEase Java Server running at http://localhost:8080");
    }
}
