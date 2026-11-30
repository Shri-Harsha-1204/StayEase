
package room;

public class DeluxeRoom extends Room {

    public DeluxeRoom(int roomNumber) {
        super(roomNumber, 2500);
    }

    @Override
    public double calculateCharges(int days) {
        return getPricePerDay() * days;
    }
}
