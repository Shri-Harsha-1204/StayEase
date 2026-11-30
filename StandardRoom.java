
package room;

public class StandardRoom extends Room {

    public StandardRoom(int roomNumber) {
        super(roomNumber, 1500);
    }

    @Override
    public double calculateCharges(int days) {
        return getPricePerDay() * days;
    }
}
