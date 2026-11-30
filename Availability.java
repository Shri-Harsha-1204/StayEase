
package availability;

import room.Room;

public class Availability {

    // Check room availability
    public void checkAvailability(Room[] rooms) {

        System.out.println("\n===== AVAILABLE ROOMS =====");

        boolean found = false;

        for (Room room : rooms) {

            if (room.isAvailable()) {

                System.out.println(
                    "Room Number: " + room.getRoomNumber()
                );

                System.out.println(
                    "Price Per Day: Rs." + room.getPricePerDay()
                );

                System.out.println("----------------------");

                found = true;
            }
        }

        if (!found) {
            System.out.println("No rooms available!");
        }
    }
}
