
import availability.RoomAvailabilityThread;
import utility.Storage;
import room.*;
import customer.Customer;
import reservation.Reservation;

public class Main {

    public static void main(String[] args) {

        // Generics Concept
        Storage<String> roomNames = new Storage<>();

        roomNames.addItem("Standard Room");
        roomNames.addItem("Deluxe Room");
        roomNames.addItem("Luxury Suite");

        System.out.println("StayEase Room Types:");
        roomNames.displayItems();

        // Existing booking functionality
        Customer customer = new Customer(
                101, "Rahul", "9876543210", "rahul@gmail.com");

        Room room1 = new StandardRoom(101);

        // Valid booking
        Reservation booking1 =
                new Reservation(customer, room1, 3);

        booking1.bookRoom();

        // Invalid booking
        Room room2 = new DeluxeRoom(201);

        Reservation booking2 =
                new Reservation(customer, room2, -2);

        booking2.bookRoom();
         RoomAvailabilityThread availabilityThread = new RoomAvailabilityThread();
availabilityThread.start();
    }
}
