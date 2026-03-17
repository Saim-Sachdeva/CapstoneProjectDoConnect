// Write a program that takes two integers as input and compares them using relational operators.
// Print 'true' if the first integer is greater than the second integer, and 'false' otherwise.

package org.example.Day1;
import java.util.Scanner;

public class Question3{
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int a = sc.nextInt();
        int b = sc.nextInt();

        System.out.println(a > b);

        sc.close();
    }
}
