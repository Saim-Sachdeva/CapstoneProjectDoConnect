// Create a superClass Vehicle that has a method noOfWheels() of return type void and accepts no parameters.
// Create two subclasses Scooter and Car which has method noOfWheels()
//
//noOfWheels() of Vehicle should display “No of wheels undefined”.
//
//noOfWheels() of Scooter should display “No of wheels 2”.
//
//noOfWheels() of Car should display “No of wheels 4”.
package org.example.Day1;

public class Vehicle {

    void noOfWheels() {
        System.out.println("No of wheels undefined");
    }

    public static void main(String[] args) {

        Vehicle v;

        v = new Vehicle();
        v.noOfWheels();

        v = new Scooter();
        v.noOfWheels();

        v = new Car();
        v.noOfWheels();
    }
}

class Scooter extends Vehicle {
    void noOfWheels() {
        System.out.println("No of wheels 2");
    }
}

class Car extends Vehicle {
    void noOfWheels() {
        System.out.println("No of wheels 4");
    }
}