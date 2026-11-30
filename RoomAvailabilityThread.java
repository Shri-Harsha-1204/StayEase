
package availability;

public class RoomAvailabilityThread extends Thread {

    public RoomAvailabilityThread() {
        super("StayEase Availability Checker");
    }

    @Override
    public void run() {

        System.out.println("Checking room availability...");

        try {
            Thread.sleep(2000);

            System.out.println("Room availability check completed!");

        } catch (InterruptedException e) {
            System.out.println("Availability check interrupted.");
            Thread.currentThread().interrupt();
        }
    }
}
