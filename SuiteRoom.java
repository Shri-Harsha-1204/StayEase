
package room;

public class SuiteRoom extends Room {

    public SuiteRoom(int roomNumber) {
        super(roomNumber, 4000);
    }

    @Override
    public double calculateCharges(int days) {
        return getPricePerDay() * days;
    }
}
