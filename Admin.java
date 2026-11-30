
package admin;

import room.Room;
import customer.Customer;
import reservation.Reservation;

public class Admin {

    public void viewAllRooms(Room[] rooms) {

        System.out.println("\n===== ALL HOTEL ROOMS =====");

        for (Room room : rooms) {
            System.out.println("Room Number: " + room.getRoomNumber());
            System.out.println("Price Per Day: Rs." + room.getPricePerDay());
            System.out.println("Availability: " +
                    (room.isAvailable() ? "Available" : "Booked"));
            System.out.println("----------------------");
        }
    }

    public void viewCustomer(Customer customer) {

        System.out.println("\n===== CUSTOMER INFORMATION =====");
        customer.displayDetails();
    }

    public void viewReservation(Reservation reservation) {

        reservation.displayReservation();
    }
}
