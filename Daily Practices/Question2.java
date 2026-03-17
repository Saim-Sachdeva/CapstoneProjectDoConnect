// Write a program that takes two boolean values as input and performs
// logical operations (AND, OR) on them using the logical operators& print the result.
package org.example.Day1;
import java.util.Scanner;

public class Question2 {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        boolean a = sc.nextBoolean();
        boolean b = sc.nextBoolean();


        System.out.println(a && b);


        System.out.println(a || b);

        sc.close();
    }
}