
package reservation;

import customer.Customer;
import room.Room;

public class Reservation implements Reservable {

    private static int nextReservationId = 1001;

    private int reservationId;
    private Customer customer;
    private Room room;
    private int days;
    private ReservationStatus status;

    // Constructor
    public Reservation(Customer customer, Room room, int days) {
        this.reservationId = nextReservationId++;
        this.customer = customer;
        this.room = room;
        this.days = days;
        this.status = ReservationStatus.BOOKED;
    }

 
@Override
public void bookRoom() {

    try {
        if (days <= 0) {
            throw new InvalidBookingException(
                    "Booking duration must be greater than zero days!");
        }

        if (!room.isAvailable()) {
            throw new InvalidBookingException(
                    "This room is already booked!");
        }

        room.setAvailable(false);
        status = ReservationStatus.BOOKED;

        System.out.println("Room booked successfully!");

    } catch (InvalidBookingException e) {
        System.out.println("Booking Error: " + e.getMessage());
    }
}


    // Cancel reservation
    @Override
    public void cancelReservation() {
        if (status == ReservationStatus.BOOKED) {
            room.setAvailable(true);
            status = ReservationStatus.CANCELLED;
            System.out.println("Reservation cancelled successfully!");
        } else {
            System.out.println("Reservation cannot be cancelled.");
        }
    }

    // Display reservation
    public void displayReservation() {
        System.out.println("\n===== RESERVATION DETAILS =====");
        System.out.println("Reservation ID: " + reservationId);
        System.out.println("Customer: " + customer.getName());
        System.out.println("Room Number: " + room.getRoomNumber());
        System.out.println("Duration: " + days + " days");
        System.out.println("Status: " + status);
        System.out.println("Total Charges: Rs." + room.calculateCharges(days));
    }

    public ReservationStatus getStatus() {
        return status;
    }
    public Customer getCustomer() {
    return customer;
}

public Room getRoom() {
    return room;
}

public int getDays() {
    return days;
}
}
