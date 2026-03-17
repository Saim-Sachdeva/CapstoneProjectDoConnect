// Write a program that takes input from the user and creates an object of a class named 'Person'. The 'Person' class should have two member variables: 'name' and 'age'. The program should prompt the user to enter their name and age,
// create a 'Person' object with the entered values, and then display the name and age of the person.
package org.example.Day1;

import java.util.Scanner;

public class Person {

    String personName;
    int personAge;

    public static void main(String[] args) {

        Scanner input = new Scanner(System.in);

        String enteredName = input.nextLine();
        int enteredAge = input.nextInt();

        Person obj = new Person();

        obj.personName = enteredName;
        obj.personAge = enteredAge;

        System.out.println("Name: " + obj.personName);
        System.out.println("Age: " + obj.personAge);

        input.close();
    }
}