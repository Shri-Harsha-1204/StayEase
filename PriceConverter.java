
package billing;

public class PriceConverter {

    public static void main(String[] args) {

        // Autoboxing: primitive int to Integer object
        int roomPrice = 2500;
        Integer boxedPrice = roomPrice;

        // Unboxing: Integer object to primitive int
        Integer storedPrice = 4000;
        int finalPrice = storedPrice;

        System.out.println("StayEase Price Details");
        System.out.println("Autoboxing Price: " + boxedPrice);
        System.out.println("Unboxing Price: " + finalPrice);
    }
}
