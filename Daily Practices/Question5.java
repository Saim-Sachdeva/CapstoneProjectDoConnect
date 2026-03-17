// Write a program to find the sum of the elements present inside the array.
package org.example.Day1;


import java.util.Scanner;
public class Question5 {

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        int size = input.nextInt();
        int[] arr = new int[size];

        for (int i = 0; i < size; i++) {
            arr[i] = input.nextInt();
        }

        sumArray(arr,size);

    }

    public static void sumArray(int[] arr,int size)
    {
        int sum = 0;

        for (int i = 0; i < size; i++) {
            sum = sum + arr[i];
        }

        System.out.println("the sum of the elements in the array = " + sum);

    }
}
