// Find the sum of the digits using recursion
package org.example.Day1;

import java.util.Scanner;

public class Question9 {

    public static int digitSum(int num) {
        if (num == 0) {
            return 0;
        }
        return (num % 10) + digitSum(num / 10);
    }

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        int number = sc.nextInt();

        System.out.println(digitSum(number));

        sc.close();
    }
}
