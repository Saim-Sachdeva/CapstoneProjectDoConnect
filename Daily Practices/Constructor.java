// Create one default constructor to initialize the fields as default values to calculate volume of the cube and one
// parameterized constructor to pass parameters and initialize them accordingly. You can pass 3 integer
// parameters at runtime
//(While using parameterized constructor, the program, should also display
// the output with the default constructor also)
package org.example.Day1;

import java.util.Scanner;

public class Constructor {

    int length;
    int breadth;
    int height;

    Constructor() {
        length = 10;
        breadth = 10;
        height = 10;
        System.out.println("Constructor without parameter");
        System.out.println("Volume is " + (length * breadth * height * 1.0));
    }

    Constructor(int l, int b, int h) {
        length = l;
        breadth = b;
        height = h;
        System.out.println("Constructor with parameter");
        System.out.println("Volume is " + (length * breadth * height * 1.0));
    }

    public static void main(String[] args) {

        Scanner s = new Scanner(System.in);

        Constructor c1 = new Constructor();

        int l = s.nextInt();
        int b = s.nextInt();
        int h = s.nextInt();

        Constructor c2 = new Constructor(l, b, h);

        s.close();
    }
}
