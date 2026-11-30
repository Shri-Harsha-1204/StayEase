
package billing;

import reservation.Reservation;
import room.Room;

public class Billing {

    public void generateBill(Reservation reservation) {

        Room room = reservation.getRoom();

        double totalAmount = room.calculateCharges(reservation.getDays());

        System.out.println("\n===== HOTEL BILL =====");
        System.out.println("Customer Name: " +
                reservation.getCustomer().getName());
        System.out.println("Room Number: " + room.getRoomNumber());
        System.out.println("Price Per Day: Rs." + room.getPricePerDay());
        System.out.println("Number of Days: " + reservation.getDays());
        System.out.println("----------------------------");
        System.out.println("Total Amount: Rs." + totalAmount);
        System.out.println("============================");
    }
}
