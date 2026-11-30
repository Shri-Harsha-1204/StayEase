
package room;

public abstract class Room {

    private int roomNumber;
    private double pricePerDay;
    private boolean available;

    // Constructor
    public Room(int roomNumber, double pricePerDay) {
        this.roomNumber = roomNumber;
        this.pricePerDay = pricePerDay;
        this.available = true;
    }

    // Getters
    public int getRoomNumber() {
        return roomNumber;
    }

    public double getPricePerDay() {
        return pricePerDay;
    }

    public boolean isAvailable() {
        return available;
    }

    // Update room availability
    public void setAvailable(boolean available) {
        this.available = available;
    }

    // Abstract method
    public abstract double calculateCharges(int days);

}
