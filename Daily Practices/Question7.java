//Write a function to reverse each word in a string.

package org.example.Day1;

public class Question7 {

    public static String reverseEachWord(String str) {
        String[] words = str.split(" ");
        String result = "";

        for (String word : words) {
            String reversed = "";
            for (int i = word.length() - 1; i >= 0; i--) {
                reversed += word.charAt(i);
            }
            result += reversed + " ";
        }

        return result.trim();
    }

    public static void main(String[] args) {
        String input = "Great Learning";
        System.out.println(reverseEachWord(input));
    }
}