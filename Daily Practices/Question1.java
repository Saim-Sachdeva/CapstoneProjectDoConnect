// Write a program that takes two numbers as input from the user and performs arithmetic operations on them using
// the arithmetic operators (sum, difference, product, quotient, remainder) in Java.

package org.example.Day1;

import java.util.Scanner;

public class Question1 {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int a = sc.nextInt();
        int b = sc.nextInt();

        System.out.println("Sum: " + (a + b));
        System.out.println("Difference: " + (a - b));
        System.out.println("Product: " + (a * b));

        if (b != 0) {
            System.out.println("Quotient: " + (a / b));
            System.out.println("Remainder: " + (a % b));
        } else {
            System.out.println("Quotient: Cannot divide by zero");
            System.out.println("Remainder: Not defined");
        }

        sc.close();
    }
}