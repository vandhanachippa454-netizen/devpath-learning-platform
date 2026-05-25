/* topicsJavaRoadmap.js — Complete Java Roadmap content (Phase 1–5 new topics) */

function mcq(id, question, options, answer, explanation) {
  return { type: "mcq", id, question, options, answer, explanation };
}
function coding(id, question, starterCode, sampleSolution) {
  return { type: "coding", id, question, starterCode, sampleSolution };
}

/* ── Phase 1: Input/Output (Scanner) ─────────────────────────── */
const TOPIC_IO_INPUT = {
  id: "io-input",
  title: "Input/Output (Scanner)",
  courseId: "java-basic",
  section: "phase1",
  prev: "operators",
  next: "control-flow",
  introduction: `Reading input from the user is fundamental to interactive programs. Java provides several ways to read console input. The most beginner-friendly is java.util.Scanner, which can read strings, integers, doubles, and entire lines. Understanding how to handle input/output is the first step toward building interactive applications.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Drive-Through Window",
    body: `System.in is the speaker where the customer talks (keyboard input).
Scanner is the employee listening and interpreting the order.
System.out is the window where the order is handed back (console output).

Just like an employee asks "What would you like?" and waits, Scanner waits for the user to type and press Enter, then processes the answer.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Using Scanner for Basic Input",
      explanation: "Import java.util.Scanner, create a Scanner linked to System.in, then call methods like nextInt(), nextDouble(), next(), and nextLine().",
      code: `import java.util.Scanner;

public class BasicInput {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter your name: ");
        String name = sc.nextLine();   // reads full line

        System.out.print("Enter your age: ");
        int age = sc.nextInt();        // reads integer

        System.out.print("Enter your GPA: ");
        double gpa = sc.nextDouble();  // reads decimal

        System.out.println("Name: " + name + ", Age: " + age + ", GPA: " + gpa);
        sc.close();  // always close when done
    }
}`
    },
    {
      step: 2,
      title: "Common Pitfall: nextInt() + nextLine()",
      explanation: "After nextInt() or nextDouble(), a leftover newline sits in the buffer. Calling nextLine() immediately after reads that empty newline. Fix: call sc.nextLine() once to consume it.",
      code: `import java.util.Scanner;

public class BufferFix {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter age: ");
        int age = sc.nextInt();
        sc.nextLine();  // consume leftover newline <-- FIX

        System.out.print("Enter city: ");
        String city = sc.nextLine();  // now reads correctly

        System.out.println(age + " years old, from " + city);
        sc.close();
    }
}`
    },
    {
      step: 3,
      title: "BufferedReader — Faster Input",
      explanation: "For competitive programming or large inputs, BufferedReader with InputStreamReader is faster than Scanner because it reads raw strings without parsing overhead.",
      code: `import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.IOException;

public class FastInput {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        System.out.print("Enter a number: ");
        int n = Integer.parseInt(br.readLine().trim());

        System.out.print("Enter your name: ");
        String name = br.readLine();

        System.out.println("Hello " + name + ", number is " + n);
    }
}`
    },
    {
      step: 4,
      title: "Formatted Output with printf",
      explanation: "System.out.printf() lets you format output using format specifiers: %d (integer), %f (float), %s (string), %n (newline), %.2f (2 decimal places).",
      code: `public class FormattedOutput {
    public static void main(String[] args) {
        String name  = "Alice";
        int    age   = 30;
        double salary = 75000.5;

        // printf formatting
        System.out.printf("Name   : %s%n", name);
        System.out.printf("Age    : %d years%n", age);
        System.out.printf("Salary : $%,.2f%n", salary);

        // String.format for building strings
        String report = String.format("%-10s | %3d | %8.2f", name, age, salary);
        System.out.println(report);
        // Alice      |  30 | 75000.50
    }
}`
    }
  ],
  keyTakeaways: [
    "Scanner(System.in) is the standard way to read user input in Java",
    "Use nextLine() for strings, nextInt() for integers, nextDouble() for decimals",
    "Always consume the leftover newline after nextInt()/nextDouble() before calling nextLine()",
    "BufferedReader is faster for large inputs — use in performance-critical code",
    "System.out.printf() provides C-style formatted output with format specifiers"
  ],
  practiceQuestions: [
    mcq("ioi-q1", "Which method reads an entire line including spaces?",
      ["next()", "nextLine()", "nextWord()", "readLine()"],
      1, "nextLine() reads the entire line until the newline character, including spaces. next() reads only one token (stops at whitespace)."),
    mcq("ioi-q2", "After calling sc.nextInt(), you call sc.nextLine() and it returns empty string. Why?",
      ["nextLine() always returns empty", "nextInt() consumed the newline too", "There is a buffer holding the leftover newline character", "Scanner is broken"],
      2, "nextInt() leaves the newline ('\\n') in the buffer. The subsequent nextLine() reads up to that leftover newline, returning an empty string."),
    coding("ioi-q3", "Write a program that reads a student's name, age, and marks (double), then prints a formatted report card.",
      `import java.util.Scanner;
public class ReportCard {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // TODO: read name, age, marks and print formatted output
    }
}`,
      `import java.util.Scanner;
public class ReportCard {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter name: ");
        String name = sc.nextLine();
        System.out.print("Enter age: ");
        int age = sc.nextInt();
        System.out.print("Enter marks: ");
        double marks = sc.nextDouble();
        System.out.println("=== Report Card ===");
        System.out.printf("Student : %s%n", name);
        System.out.printf("Age     : %d%n", age);
        System.out.printf("Marks   : %.1f / 100%n", marks);
        System.out.printf("Grade   : %s%n", marks >= 90 ? "A" : marks >= 75 ? "B" : marks >= 60 ? "C" : "F");
        sc.close();
    }
}`)
  ]
};

/* ── Phase 1: String Programs ─────────────────────────────────── */
const TOPIC_STRING_PROGRAMS = {
  id: "string-programs",
  title: "String Programs",
  courseId: "java-basic",
  section: "phase1",
  prev: "strings",
  next: "classes",
  introduction: `String manipulation programs are among the most common in Java interviews and real applications. Mastering patterns like reversal, palindrome detection, anagram checking, and frequency counting builds strong problem-solving instincts. These programs reinforce loops, arrays, HashMap, and String API methods simultaneously.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Decoding a Secret Message",
    body: `Imagine a spy receiving an encoded message.
Reversing the string = reading the message backwards to decode it.
Palindrome check = confirming the code word reads the same forwards and backwards ("RACECAR").
Anagram check = verifying two scrambled words use the same letters ("LISTEN" / "SILENT").
Frequency count = tallying how many times each letter appears to find the cipher key.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Reverse a String",
      explanation: "Multiple approaches: StringBuilder.reverse(), char array loop, or recursion. StringBuilder is the most concise.",
      code: `public class ReverseString {
    // Method 1: StringBuilder (recommended)
    static String reverseWithBuilder(String s) {
        return new StringBuilder(s).reverse().toString();
    }

    // Method 2: char array loop
    static String reverseWithLoop(String s) {
        char[] chars = s.toCharArray();
        int left = 0, right = chars.length - 1;
        while (left < right) {
            char temp = chars[left];
            chars[left++] = chars[right];
            chars[right--] = temp;
        }
        return new String(chars);
    }

    // Method 3: recursion
    static String reverseRecursive(String s) {
        if (s.length() <= 1) return s;
        return reverseRecursive(s.substring(1)) + s.charAt(0);
    }

    public static void main(String[] args) {
        System.out.println(reverseWithBuilder("Hello"));  // olleH
        System.out.println(reverseWithLoop("Java"));      // avaJ
        System.out.println(reverseRecursive("World"));    // dlroW
    }
}`
    },
    {
      step: 2,
      title: "Palindrome Check",
      explanation: "A string is a palindrome if it reads the same forwards and backwards. Compare with its reverse, or use two pointers from both ends.",
      code: `public class Palindrome {
    static boolean isPalindrome(String s) {
        // Normalize: lowercase, remove non-alphanumeric
        s = s.toLowerCase().replaceAll("[^a-z0-9]", "");
        int left = 0, right = s.length() - 1;
        while (left < right) {
            if (s.charAt(left) != s.charAt(right)) return false;
            left++;
            right--;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome("racecar"));          // true
        System.out.println(isPalindrome("A man a plan a canal Panama")); // true
        System.out.println(isPalindrome("hello"));            // false
        System.out.println(isPalindrome("Was it a car or a cat I saw")); // true
    }
}`
    },
    {
      step: 3,
      title: "Anagram Check",
      explanation: "Two strings are anagrams if they have the same characters with the same frequencies. Sort both strings and compare, or use a character frequency array.",
      code: `import java.util.Arrays;

public class Anagram {
    // Method 1: sort and compare
    static boolean isAnagramSort(String a, String b) {
        if (a.length() != b.length()) return false;
        char[] ca = a.toLowerCase().toCharArray();
        char[] cb = b.toLowerCase().toCharArray();
        Arrays.sort(ca);
        Arrays.sort(cb);
        return Arrays.equals(ca, cb);
    }

    // Method 2: frequency count (O(n) time)
    static boolean isAnagramFreq(String a, String b) {
        if (a.length() != b.length()) return false;
        int[] count = new int[26];
        for (char c : a.toLowerCase().toCharArray()) count[c - 'a']++;
        for (char c : b.toLowerCase().toCharArray()) count[c - 'a']--;
        for (int n : count) if (n != 0) return false;
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isAnagramSort("listen", "silent"));  // true
        System.out.println(isAnagramFreq("Triangle", "Integral")); // true
        System.out.println(isAnagramFreq("hello", "world"));    // false
    }
}`
    },
    {
      step: 4,
      title: "Character Frequency Count",
      explanation: "Count occurrences of each character using a HashMap or int array. Useful for finding duplicates, most frequent chars, or building histograms.",
      code: `import java.util.*;

public class FrequencyCount {
    static Map<Character, Integer> charFrequency(String s) {
        Map<Character, Integer> freq = new LinkedHashMap<>();
        for (char c : s.toCharArray()) {
            freq.put(c, freq.getOrDefault(c, 0) + 1);
        }
        return freq;
    }

    static char mostFrequent(String s) {
        Map<Character, Integer> freq = charFrequency(s);
        return Collections.max(freq.entrySet(),
            Map.Entry.comparingByValue()).getKey();
    }

    static String removeDuplicates(String s) {
        StringBuilder sb = new StringBuilder();
        Set<Character> seen = new LinkedHashSet<>();
        for (char c : s.toCharArray()) {
            if (seen.add(c)) sb.append(c);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        String word = "programming";
        System.out.println(charFrequency(word));
        // {p=1, r=2, o=1, g=2, a=1, m=2, i=1, n=1}
        System.out.println("Most frequent: " + mostFrequent(word)); // g or m or r
        System.out.println(removeDuplicates(word)); // progamin
    }
}`
    }
  ],
  keyTakeaways: [
    "StringBuilder.reverse() is the cleanest way to reverse a string in Java",
    "Palindrome check: normalize first (lowercase, remove spaces/punctuation), then use two pointers",
    "Anagram check: sort both strings or use a frequency count array for O(n) solution",
    "HashMap.getOrDefault(key, 0) + 1 is the standard pattern for frequency counting",
    "These patterns appear constantly in coding interviews — practice until they are automatic"
  ],
  practiceQuestions: [
    mcq("sp-q1", "What is the time complexity of checking anagrams using the frequency count method?",
      ["O(n log n)", "O(n^2)", "O(n)", "O(1)"],
      2, "The frequency count method iterates through each string once, giving O(n) time complexity. Sorting takes O(n log n)."),
    mcq("sp-q2", "Which Java class provides the most convenient built-in string reversal?",
      ["String", "StringBuffer", "StringBuilder", "Arrays"],
      2, "StringBuilder has a .reverse() method that reverses the contents in-place. StringBuffer also has it but is synchronized (slower for single-threaded use)."),
    coding("sp-q3", "Write a method that checks if a string has all unique characters (no duplicates). Return true if all characters are unique.",
      `public class UniqueChars {
    static boolean hasAllUnique(String s) {
        // TODO
        return false;
    }
    public static void main(String[] args) {
        System.out.println(hasAllUnique("abcde")); // true
        System.out.println(hasAllUnique("hello")); // false
    }
}`,
      `public class UniqueChars {
    static boolean hasAllUnique(String s) {
        boolean[] seen = new boolean[128]; // ASCII
        for (char c : s.toCharArray()) {
            if (seen[c]) return false;
            seen[c] = true;
        }
        return true;
    }
    public static void main(String[] args) {
        System.out.println(hasAllUnique("abcde")); // true
        System.out.println(hasAllUnique("hello")); // false
    }
}`)
  ]
};

/* ── Phase 2: Constructors & this keyword ─────────────────────── */
const TOPIC_CONSTRUCTORS = {
  id: "constructors",
  title: "Constructors & this keyword",
  courseId: "java-basic",
  section: "phase2",
  prev: "classes",
  next: "static-final",
  introduction: `A constructor is a special method that runs automatically when an object is created. It has the same name as the class and no return type. Constructors initialize the object's fields to meaningful values. The 'this' keyword refers to the current object instance and is used to distinguish instance variables from parameters when names conflict.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Car Factory Assembly Line",
    body: `When a car rolls off the assembly line (object creation with new), the factory configures it immediately:
- Default constructor: car gets factory defaults (red, 4 doors, basic features)
- Parameterized constructor: customer specifies color, doors, features
- Copy constructor: exact duplicate of another car (same specs)

'this' is like the car's serial number sticker saying "these specs belong to THIS car, not the template."`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Default and Parameterized Constructors",
      explanation: "Java provides a default no-arg constructor if you define none. Once you define any constructor, the default disappears. Parameterized constructors let callers set initial state.",
      code: `public class Student {
    String name;
    int    age;
    double gpa;

    // Default constructor (explicit)
    public Student() {
        this.name = "Unknown";
        this.age  = 0;
        this.gpa  = 0.0;
    }

    // Parameterized constructor
    public Student(String name, int age, double gpa) {
        this.name = name;   // 'this.name' = field, 'name' = parameter
        this.age  = age;
        this.gpa  = gpa;
    }

    @Override
    public String toString() {
        return name + " (age " + age + ", GPA " + gpa + ")";
    }

    public static void main(String[] args) {
        Student s1 = new Student();                    // default
        Student s2 = new Student("Alice", 20, 3.8);   // parameterized
        System.out.println(s1);  // Unknown (age 0, GPA 0.0)
        System.out.println(s2);  // Alice (age 20, GPA 3.8)
    }
}`
    },
    {
      step: 2,
      title: "Constructor Chaining with this()",
      explanation: "One constructor can call another constructor in the same class using this(). This avoids code duplication and must be the FIRST statement in the constructor body.",
      code: `public class Rectangle {
    int width, height;
    String color;

    // Most specific constructor
    public Rectangle(int width, int height, String color) {
        this.width  = width;
        this.height = height;
        this.color  = color;
    }

    // Chains to above — square with color
    public Rectangle(int side, String color) {
        this(side, side, color);  // must be FIRST line
    }

    // Chains to above — default black square
    public Rectangle(int side) {
        this(side, "black");
    }

    // Default 1x1 black square
    public Rectangle() {
        this(1);
    }

    @Override
    public String toString() {
        return color + " rectangle " + width + "x" + height;
    }

    public static void main(String[] args) {
        System.out.println(new Rectangle());           // black rectangle 1x1
        System.out.println(new Rectangle(5));          // black rectangle 5x5
        System.out.println(new Rectangle(3, "blue"));  // blue rectangle 3x3
        System.out.println(new Rectangle(4, 7, "red"));// red rectangle 4x7
    }
}`
    },
    {
      step: 3,
      title: "Copy Constructor",
      explanation: "A copy constructor takes an object of the same class and creates a new object with identical field values. It enables deep copying and avoids sharing mutable state.",
      code: `public class Point {
    int x, y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    // Copy constructor
    public Point(Point other) {
        this.x = other.x;
        this.y = other.y;
    }

    @Override
    public String toString() { return "(" + x + ", " + y + ")"; }

    public static void main(String[] args) {
        Point original = new Point(3, 4);
        Point copy     = new Point(original);  // copy constructor

        copy.x = 99;  // modify copy

        System.out.println(original);  // (3, 4)  — unchanged
        System.out.println(copy);      // (99, 4) — independent
    }
}`
    },
    {
      step: 4,
      title: "this keyword — all uses",
      explanation: "The 'this' keyword has three main uses: refer to current instance fields, call another constructor, and pass current object as an argument.",
      code: `public class Employee {
    String name;
    double salary;

    public Employee(String name, double salary) {
        this.name   = name;    // (1) resolve name ambiguity
        this.salary = salary;
    }

    public Employee(String name) {
        this(name, 50000.0);   // (2) call another constructor
    }

    // (3) pass current object as argument
    public void registerWith(Company company) {
        company.add(this);  // pass 'this' Employee to a Company
    }

    public Employee getSelf() {
        return this;  // (4) return current object (method chaining)
    }

    public Employee setName(String name) {
        this.name = name;
        return this;  // enables chaining
    }

    public static void main(String[] args) {
        Employee e = new Employee("Bob");
        System.out.println(e.name + " earns " + e.salary);
        // Bob earns 50000.0
    }
}`
    }
  ],
  keyTakeaways: [
    "Constructor has the same name as the class and no return type — not even void",
    "If you define any constructor, Java no longer provides the default no-arg constructor",
    "this() calls another constructor in the same class and must be the very first statement",
    "Copy constructors create independent copies — important for mutable objects",
    "this keyword resolves field/parameter name clashes and enables method chaining"
  ],
  practiceQuestions: [
    mcq("con-q1", "Which statement about this() is correct?",
      ["It can appear anywhere in a constructor body", "It must be the first statement in a constructor", "It calls the parent class constructor", "It is optional in all constructors"],
      1, "this() used to chain constructors must be the very first statement. super() for parent constructor also must be first — they cannot both appear together."),
    mcq("con-q2", "What happens if you define a parameterized constructor but no default constructor?",
      ["Java automatically adds a default constructor", "The class won't compile", "You can no longer create objects with new MyClass()", "Nothing changes"],
      2, "Once you define any constructor, Java removes the implicit default no-arg constructor. new MyClass() will fail unless you explicitly define a no-arg constructor."),
    coding("con-q3", "Create a Book class with title, author, and year fields. Add a full constructor, a constructor that defaults year to 2024, and a copy constructor.",
      `public class Book {
    String title, author;
    int year;
    // TODO: add constructors
}`,
      `public class Book {
    String title, author;
    int year;

    public Book(String title, String author, int year) {
        this.title  = title;
        this.author = author;
        this.year   = year;
    }

    public Book(String title, String author) {
        this(title, author, 2024);
    }

    public Book(Book other) {
        this(other.title, other.author, other.year);
    }

    @Override
    public String toString() {
        return title + " by " + author + " (" + year + ")";
    }

    public static void main(String[] args) {
        Book b1 = new Book("Clean Code", "Martin", 2008);
        Book b2 = new Book("Effective Java", "Bloch");
        Book b3 = new Book(b1);
        System.out.println(b1);
        System.out.println(b2);
        System.out.println(b3);
    }
}`)
  ]
};

/* ── Phase 2: static & final Keywords ────────────────────────── */
const TOPIC_STATIC_FINAL = {
  id: "static-final",
  title: "static & final Keywords",
  courseId: "java-basic",
  section: "phase2",
  prev: "constructors",
  next: "encapsulation",
  introduction: `'static' means belonging to the class rather than any instance — static members are shared across all objects. 'final' means unchangeable — final variables cannot be reassigned, final methods cannot be overridden, and final classes cannot be extended. Together these keywords are crucial for designing constants, utility classes, and immutable objects.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A School",
    body: `static: The school's name on the front gate belongs to the SCHOOL, not to any one student. Every student shares it — that is a static field.

final: The school's founding year is carved in stone and can never change — that is a final variable. The principal's mandatory rule "Students must wear uniforms" cannot be overridden by any teacher — that is a final method.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "static Variables and Methods",
      explanation: "Static members belong to the Class, not to any object. All instances share the same static variable. Static methods can be called without creating an object.",
      code: `public class Counter {
    static int count = 0;   // shared across ALL instances
    String name;

    public Counter(String name) {
        this.name = name;
        count++;            // increments the shared counter
    }

    static int getCount() { return count; }  // static method

    public static void main(String[] args) {
        Counter a = new Counter("A");
        Counter b = new Counter("B");
        Counter c = new Counter("C");

        System.out.println(Counter.getCount());  // 3 (class-level call)
        System.out.println(a.count);             // 3 (same field!)
        System.out.println(b.count);             // 3
    }
}`
    },
    {
      step: 2,
      title: "static Blocks",
      explanation: "Static initialization blocks run once when the class is first loaded. Useful for complex static initialization that cannot be done in a single statement.",
      code: `import java.util.*;

public class Config {
    static final Map<String, String> SETTINGS;
    static final int MAX_CONNECTIONS;

    // static block — runs once at class loading
    static {
        System.out.println("Config class loading...");
        SETTINGS = new HashMap<>();
        SETTINGS.put("host", "localhost");
        SETTINGS.put("port", "8080");
        SETTINGS.put("timeout", "30");

        MAX_CONNECTIONS = Integer.parseInt(SETTINGS.get("port")) < 9000 ? 100 : 50;
    }

    public static void main(String[] args) {
        // "Config class loading..." prints here (first use)
        System.out.println(Config.SETTINGS);
        System.out.println(Config.MAX_CONNECTIONS); // 100
    }
}`
    },
    {
      step: 3,
      title: "final Variables and Constants",
      explanation: "A final variable can only be assigned once. Final instance variables must be initialized in the declaration or in the constructor. By convention, constants are UPPER_SNAKE_CASE.",
      code: `public class MathConstants {
    // Constants — static final: shared + unchangeable
    public static final double PI      = 3.14159265358979;
    public static final double E       = 2.71828182845905;
    public static final int    MAX_INT = Integer.MAX_VALUE;

    // final instance variable — must be set in constructor
    final String uuid;

    public MathConstants() {
        this.uuid = java.util.UUID.randomUUID().toString();
        // this.uuid = "other"; // COMPILE ERROR — already assigned
    }

    public static void main(String[] args) {
        // PI = 3.14; // COMPILE ERROR — cannot reassign final
        System.out.println("PI = " + PI);
        System.out.println("e  = " + E);

        final int x = 10;
        // x = 20; // COMPILE ERROR
        System.out.println("x = " + x);
    }
}`
    },
    {
      step: 4,
      title: "final Methods and Classes",
      explanation: "A final method cannot be overridden by subclasses. A final class cannot be extended at all. String, Integer, and other wrapper classes are final.",
      code: `// final class — cannot be extended
final class ImmutablePoint {
    final int x, y;
    ImmutablePoint(int x, int y) { this.x = x; this.y = y; }
}

// class ExtendedPoint extends ImmutablePoint {} // COMPILE ERROR

class Vehicle {
    // final method — cannot be overridden
    final void startEngine() {
        System.out.println("Engine starting: vroom!");
    }

    void accelerate() {  // NOT final — can be overridden
        System.out.println("Generic acceleration");
    }
}

class Car extends Vehicle {
    // @Override void startEngine() {} // COMPILE ERROR — final!

    @Override
    void accelerate() {           // OK — not final
        System.out.println("Car accelerating smoothly");
    }
}

// Java's String is final — you can't extend it:
// class MyString extends String {} // COMPILE ERROR`
    }
  ],
  keyTakeaways: [
    "static members belong to the class — shared by all instances, accessed via ClassName.member",
    "static blocks run once when the class is loaded — use for complex initialization",
    "final variables can be assigned only once — use UPPER_SNAKE_CASE for constants",
    "final methods cannot be overridden, final classes cannot be extended",
    "static final together = a constant visible across the entire program"
  ],
  practiceQuestions: [
    mcq("sf-q1", "What is the output of: class A { static int x = 0; A() { x++; } } if you create 3 A objects and print A.x?",
      ["0", "1", "3", "Compile error"],
      2, "x is static — shared across all instances. Each constructor call increments the same x. After 3 objects, A.x = 3."),
    mcq("sf-q2", "Which of these is a valid constant declaration in Java?",
      ["final int MAX = 100;", "static int MAX = 100;", "public static final int MAX = 100;", "const int MAX = 100;"],
      2, "Java uses 'public static final' for class-level constants. Java does NOT have a 'const' keyword (it is reserved but unused)."),
    coding("sf-q3", "Create a MathUtil utility class with static methods: square(n), cube(n), and a static final constant GOLDEN_RATIO = 1.618.",
      `public class MathUtil {
    // TODO: constant and static methods
}`,
      `public class MathUtil {
    public static final double GOLDEN_RATIO = 1.618033988749;

    public static long square(long n) { return n * n; }
    public static long cube(long n)   { return n * n * n; }

    public static void main(String[] args) {
        System.out.println(MathUtil.square(5));       // 25
        System.out.println(MathUtil.cube(3));         // 27
        System.out.println(MathUtil.GOLDEN_RATIO);    // 1.618...
    }
}`)
  ]
};

/* ── Phase 2: Encapsulation ───────────────────────────────────── */
const TOPIC_ENCAPSULATION = {
  id: "encapsulation",
  title: "Encapsulation",
  courseId: "java-basic",
  section: "phase2",
  prev: "static-final",
  next: "inheritance",
  introduction: `Encapsulation is one of the four pillars of OOP. It means bundling data (fields) and the methods that operate on that data inside a single unit (class), while restricting direct access to the data from outside. This is achieved by making fields private and providing public getter/setter methods. Encapsulation protects data integrity and makes code easier to maintain.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: An ATM Machine",
    body: `You cannot directly access the bank's database (private fields).
You use the ATM's buttons and screen (public methods: deposit, withdraw, checkBalance).
The ATM enforces rules: you cannot withdraw more than your balance, you cannot enter a negative amount.

The internal logic (balance validation, transaction logging) is hidden from you — that is encapsulation. You interact through a controlled interface.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Private Fields + Public Getters/Setters",
      explanation: "Make fields private so they cannot be accessed directly. Provide getters (read access) and setters (write access with validation).",
      code: `public class BankAccount {
    private String owner;
    private double balance;
    private String accountNumber;

    public BankAccount(String owner, double initialBalance) {
        this.owner         = owner;
        this.balance       = initialBalance < 0 ? 0 : initialBalance;
        this.accountNumber = generateAccountNumber();
    }

    // Getter — read-only access
    public double getBalance()       { return balance; }
    public String getOwner()         { return owner; }
    public String getAccountNumber() { return accountNumber; }

    // No setter for accountNumber — immutable after creation

    // Setter with validation
    public void setOwner(String owner) {
        if (owner == null || owner.isBlank())
            throw new IllegalArgumentException("Owner name cannot be empty");
        this.owner = owner;
    }

    public void deposit(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("Deposit must be positive");
        balance += amount;
    }

    public void withdraw(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("Amount must be positive");
        if (amount > balance) throw new IllegalStateException("Insufficient funds");
        balance -= amount;
    }

    private String generateAccountNumber() {
        return "ACC-" + (int)(Math.random() * 90000 + 10000);
    }
}`
    },
    {
      step: 2,
      title: "Why Encapsulation Matters — Without vs With",
      explanation: "Without encapsulation, any code can corrupt your object's state. With encapsulation, all changes go through validated methods.",
      code: `// BAD — No encapsulation
class BadAccount {
    public double balance;  // public — anyone can set it
}

BadAccount bad = new BadAccount();
bad.balance = -1000000;  // corrupt state! No validation.

// GOOD — Encapsulated
class GoodAccount {
    private double balance;

    public void deposit(double amount) {
        if (amount > 0) balance += amount;
        else throw new IllegalArgumentException("Negative deposit rejected");
    }

    public double getBalance() { return balance; }
}

GoodAccount good = new GoodAccount();
good.deposit(-1000000); // throws exception — invalid state prevented
// good.balance = -1000000; // COMPILE ERROR — private`
    },
    {
      step: 3,
      title: "Immutable Classes",
      explanation: "An immutable class is the extreme form of encapsulation — once created, its state never changes. Make fields final, no setters, return copies of mutable fields.",
      code: `public final class Money {
    private final double amount;
    private final String currency;

    public Money(double amount, String currency) {
        if (amount < 0) throw new IllegalArgumentException("Negative amount");
        this.amount   = amount;
        this.currency = currency;
    }

    public double getAmount()   { return amount; }
    public String getCurrency() { return currency; }

    // Operations return NEW objects — original unchanged
    public Money add(Money other) {
        if (!this.currency.equals(other.currency))
            throw new IllegalArgumentException("Currency mismatch");
        return new Money(this.amount + other.amount, this.currency);
    }

    @Override
    public String toString() { return amount + " " + currency; }

    public static void main(String[] args) {
        Money price    = new Money(29.99, "USD");
        Money tax      = new Money(2.40,  "USD");
        Money total    = price.add(tax);  // new object
        System.out.println(total);  // 32.39 USD
        System.out.println(price);  // 29.99 USD — unchanged
    }
}`
    }
  ],
  keyTakeaways: [
    "Make all fields private — never public, unless they are static final constants",
    "Provide getters for read access and setters with validation for write access",
    "Encapsulation prevents invalid states — a balance can never be negative if the setter blocks it",
    "Immutable classes (all final fields, no setters) are the strongest form of encapsulation",
    "Java's String class is a perfect example of encapsulation — you cannot change a String's chars directly"
  ],
  practiceQuestions: [
    mcq("enc-q1", "Which access modifier should fields typically have for encapsulation?",
      ["public", "protected", "private", "package-private (default)"],
      2, "Fields should be private to prevent direct external access. Public getters and setters provide controlled access with validation."),
    mcq("enc-q2", "Which of these describes an immutable class?",
      ["Fields are public final", "Fields are private, no setters, class is final", "Fields can be changed via reflection", "All methods are static"],
      1, "An immutable class has private final fields, no setters, is declared final (so it cannot be subclassed to break immutability), and constructors validate input."),
    coding("enc-q3", "Create an encapsulated Person class with private name (non-empty) and age (0-150). Add validation in setters.",
      `public class Person {
    // TODO: private fields, constructors, getters, setters with validation
}`,
      `public class Person {
    private String name;
    private int    age;

    public Person(String name, int age) {
        setName(name);
        setAge(age);
    }

    public String getName() { return name; }
    public int    getAge()  { return age;  }

    public void setName(String name) {
        if (name == null || name.isBlank())
            throw new IllegalArgumentException("Name cannot be blank");
        this.name = name.trim();
    }

    public void setAge(int age) {
        if (age < 0 || age > 150)
            throw new IllegalArgumentException("Age must be 0-150");
        this.age = age;
    }

    @Override
    public String toString() { return name + " (age " + age + ")"; }
}`)
  ]
};

/* ── Phase 2: Inner Classes ──────────────────────────────────── */
const TOPIC_INNER_CLASSES = {
  id: "inner-classes",
  title: "Inner Classes",
  courseId: "java-basic",
  section: "phase2",
  prev: "abstraction",
  next: "enums",
  introduction: `Java allows you to define a class inside another class. These are called inner classes (or nested classes). They are used to logically group classes that are only used in one place, increase encapsulation, and create more readable and maintainable code. There are four types: member inner class, static nested class, local class, and anonymous class.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Car and Its Engine",
    body: `A Car contains an Engine - the Engine makes no sense outside a Car context.\nMember inner class = Engine that is tied to a specific Car instance.\nStatic nested class = A blueprint for an Engine that can be designed independently.\nAnonymous class = A one-time custom upgrade made on the spot.\nLocal class = A temporary helper class defined inside a single method.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Member Inner Class",
      explanation: "A non-static class defined inside another class. Has access to all members including private. Must be instantiated through an outer class instance.",
      code: `public class OuterClass {
    private int outerField = 10;

    class InnerClass {
        void display() {
            System.out.println("Outer field: " + outerField);
        }
    }

    public static void main(String[] args) {
        OuterClass outer = new OuterClass();
        OuterClass.InnerClass inner = outer.new InnerClass();
        inner.display();  // Outer field: 10
    }
}`
    },
    {
      step: 2,
      title: "Static Nested Class",
      explanation: "A static class inside another class. Does NOT have access to outer instance members. Can be instantiated without an outer class instance.",
      code: `public class LinkedList {
    static class Node {
        int data;
        Node next;
        Node(int data) { this.data = data; }
    }

    Node head;

    void addFirst(int data) {
        Node newNode = new Node(data);
        newNode.next = head;
        head = newNode;
    }

    public static void main(String[] args) {
        LinkedList.Node node = new LinkedList.Node(5);
        System.out.println(node.data);  // 5
    }
}`
    },
    {
      step: 3,
      title: "Anonymous Classes",
      explanation: "Defined and instantiated at the same time with no name. Used for one-time implementations of interfaces or abstract classes.",
      code: `interface Greeting {
    void sayHello(String name);
}

public class AnonDemo {
    public static void main(String[] args) {
        Greeting formal = new Greeting() {
            @Override
            public void sayHello(String name) {
                System.out.println("Good day, " + name);
            }
        };

        // Lambda replaces anonymous class for single-method interfaces
        Greeting lambda = name -> System.out.println("Hi " + name + "!");

        formal.sayHello("Alice");
        lambda.sayHello("Bob");
    }
}`
    },
    {
      step: 4,
      title: "Local Classes",
      explanation: "Defined inside a method body. Can access final or effectively-final local variables of the enclosing method.",
      code: `public class LocalClassDemo {
    void processData(String prefix) {
        class DataPrinter {
            void print(String data) {
                System.out.println(prefix + ": " + data);
            }
        }
        DataPrinter printer = new DataPrinter();
        printer.print("Alice");
        printer.print("Bob");
    }

    public static void main(String[] args) {
        new LocalClassDemo().processData("[INFO]");
    }
}`
    }
  ],
  keyTakeaways: [
    "Member inner classes have access to all outer class members including private fields",
    "Static nested classes do NOT need an outer instance - use when nested class stands independently",
    "Anonymous classes provide a one-time implementation of an interface or abstract class",
    "Lambda expressions replace anonymous classes for single-abstract-method interfaces",
    "Use inner classes to improve cohesion - keep related types together"
  ],
  practiceQuestions: [
    mcq("ic-q1", "Which inner class type requires an outer class instance to be created?",
      ["Static nested class", "Member inner class", "Anonymous class", "Local class"],
      1, "A member (non-static) inner class must be created through an outer class instance: outer.new Inner(). Static nested classes can be instantiated directly."),
    mcq("ic-q2", "What is a key difference between a static nested class and a member inner class?",
      ["Static nested class can be private; member inner cannot", "Static nested class cannot access outer instance members; member inner class can", "Member inner class can be instantiated without outer instance", "No difference"],
      1, "Static nested classes do not have access to the outer class's instance members. Member inner classes do - they hold an implicit reference to the outer instance."),
    coding("ic-q3", "Create a Calculator class with a static nested Operation class that supports +, -, *, /.",
      `public class Calculator {
    // TODO: static nested Operation class
}`,
      `public class Calculator {
    static class Operation {
        double calculate(double a, double b, String op) {
            return switch (op) {
                case "+" -> a + b;
                case "-" -> a - b;
                case "*" -> a * b;
                case "/" -> { if (b == 0) throw new ArithmeticException("Div by zero"); yield a / b; }
                default -> throw new IllegalArgumentException("Unknown: " + op);
            };
        }
    }
    public static void main(String[] args) {
        Calculator.Operation op = new Calculator.Operation();
        System.out.println(op.calculate(10, 3, "+"));  // 13.0
        System.out.println(op.calculate(10, 3, "/"));  // 3.333...
    }
}`)
  ]
};

/* ── Phase 2: Enums & Annotations ────────────────────────────── */
const TOPIC_ENUMS = {
  id: "enums",
  title: "Enums & Annotations",
  courseId: "java-basic",
  section: "phase2",
  prev: "inner-classes",
  next: "jvm",
  introduction: `Enums represent a fixed set of named constants and are type-safe alternatives to plain integer constants. Annotations are metadata attached to code elements that influence compiler behavior or are processed at runtime via reflection.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Traffic Lights and Labels",
    body: `Enum = a traffic light. It can only be RED, YELLOW, or GREEN. Type safety prevents setting it to "PURPLE" or 42.\n\nAnnotation = a sticky label on a file folder: "@URGENT", "@REVIEW". The label does not change the folder contents but tells handlers how to process it. @Override tells the compiler to verify the method actually overrides something.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Basic Enum Declaration and Usage",
      explanation: "Enums are declared with the 'enum' keyword. Each constant is an instance of the enum class. They support switch statements natively.",
      code: `public enum Day {
    MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY;

    public boolean isWeekend() {
        return this == SATURDAY || this == SUNDAY;
    }
}

public class EnumBasic {
    public static void main(String[] args) {
        Day today = Day.WEDNESDAY;
        System.out.println(today);             // WEDNESDAY
        System.out.println(today.ordinal());   // 2
        System.out.println(today.name());      // "WEDNESDAY"
        System.out.println(today.isWeekend()); // false

        switch (today) {
            case SATURDAY, SUNDAY -> System.out.println("Weekend!");
            default -> System.out.println("Work day!");
        }

        for (Day d : Day.values()) {
            System.out.print(d.isWeekend() ? d + "(W) " : d + " ");
        }
    }
}`
    },
    {
      step: 2,
      title: "Enums with Fields and Constructors",
      explanation: "Enums can have fields, constructors (always private), and methods. Ideal for representing rich constants.",
      code: `public enum Planet {
    MERCURY(3.303e+23, 2.4397e6),
    VENUS  (4.869e+24, 6.0518e6),
    EARTH  (5.976e+24, 6.37814e6),
    MARS   (6.421e+23, 3.3972e6);

    private final double mass;
    private final double radius;
    static final double G = 6.67300E-11;

    Planet(double mass, double radius) {
        this.mass = mass;
        this.radius = radius;
    }

    double surfaceGravity() { return G * mass / (radius * radius); }
    double surfaceWeight(double m) { return m * surfaceGravity(); }

    public static void main(String[] args) {
        double earthWeight = 75.0;
        double mass = earthWeight / EARTH.surfaceGravity();
        for (Planet p : values())
            System.out.printf("Weight on %-8s: %6.2f%n", p, p.surfaceWeight(mass));
    }
}`
    },
    {
      step: 3,
      title: "EnumSet and EnumMap",
      explanation: "EnumSet is a high-performance Set backed by a bit vector. EnumMap is a Map with enum keys. Both are faster than HashSet/HashMap for enum keys.",
      code: `import java.util.*;

enum Permission { READ, WRITE, EXECUTE, DELETE }

public class EnumCollections {
    public static void main(String[] args) {
        EnumSet<Permission> adminPerms = EnumSet.allOf(Permission.class);
        EnumSet<Permission> userPerms  = EnumSet.of(Permission.READ, Permission.WRITE);
        EnumSet<Permission> missing    = EnumSet.complementOf(userPerms);

        System.out.println(adminPerms); // [READ, WRITE, EXECUTE, DELETE]
        System.out.println(userPerms);  // [READ, WRITE]
        System.out.println(missing);    // [EXECUTE, DELETE]

        EnumMap<Permission, String> desc = new EnumMap<>(Permission.class);
        desc.put(Permission.READ,    "Can view files");
        desc.put(Permission.WRITE,   "Can edit files");
        desc.put(Permission.EXECUTE, "Can run programs");
        desc.put(Permission.DELETE,  "Can remove files");
        userPerms.forEach(p -> System.out.println(p + ": " + desc.get(p)));
    }
}`
    },
    {
      step: 4,
      title: "Built-in and Custom Annotations",
      explanation: "@Override, @Deprecated, @SuppressWarnings are built-in. Custom annotations use @interface, @Retention, and @Target.",
      code: `import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface LogExecution {
    String value() default "INFO";
    boolean logArgs() default false;
}

public class MyService {
    @Override
    public String toString() { return "MyService"; }

    @Deprecated
    public void oldMethod() { }

    @SuppressWarnings("unchecked")
    public void withRawType() {
        java.util.List list = new java.util.ArrayList();
        list.add("item");
    }

    @LogExecution(value = "DEBUG", logArgs = true)
    public void processOrder(String orderId) {
        System.out.println("Processing: " + orderId);
    }

    public static void main(String[] args) throws Exception {
        var method = MyService.class.getMethod("processOrder", String.class);
        LogExecution ann = method.getAnnotation(LogExecution.class);
        if (ann != null) {
            System.out.println("Log level: " + ann.value());
            System.out.println("Log args:  " + ann.logArgs());
        }
    }
}`
    }
  ],
  keyTakeaways: [
    "Enums are type-safe named constants — use them instead of int/String constants",
    "Enum constants are instances of the enum class and can have fields, constructors, and methods",
    "EnumSet and EnumMap are highly optimized for enum keys",
    "@Override, @Deprecated, and @SuppressWarnings are the most common built-in annotations",
    "Custom annotations with @Retention(RUNTIME) can be processed at runtime via reflection"
  ],
  practiceQuestions: [
    mcq("en-q1", "What does enum.ordinal() return?",
      ["The name as a String", "The 0-based position index", "A hash code", "The number of enum constants"],
      1, "ordinal() returns the position of the constant in its declaration, starting from 0."),
    mcq("en-q2", "Which annotation retention policy makes an annotation available at runtime?",
      ["RetentionPolicy.SOURCE", "RetentionPolicy.CLASS", "RetentionPolicy.RUNTIME", "RetentionPolicy.ALL"],
      2, "RUNTIME retention keeps annotation metadata in bytecode AND makes it accessible at runtime via reflection."),
    coding("en-q3", "Create a Season enum with SPRING, SUMMER, AUTUMN, WINTER, each with a temperature description. Add getDescription().",
      `public enum Season {
    // TODO
}`,
      `public enum Season {
    SPRING("10-20C, mild and blooming"),
    SUMMER("25-40C, hot and sunny"),
    AUTUMN("5-15C, cool and windy"),
    WINTER("-5 to 5C, cold and frosty");

    private final String description;
    Season(String d) { this.description = d; }
    public String getDescription() { return description; }

    public static void main(String[] args) {
        for (Season s : values())
            System.out.println(s + ": " + s.getDescription());
    }
}`)
  ]
};

/* ── Phase 4: Modern Java (9-21) ─────────────────────────────── */
const TOPIC_MODERN_JAVA = {
  id: "modern-java",
  title: "Modern Java (9-21)",
  courseId: "java-basic",
  section: "phase4",
  prev: "functional",
  next: "jdbc",
  introduction: `Java has evolved significantly since Java 8. Java 9-21 introduced Records, Sealed Classes, Pattern Matching, Text Blocks, Switch Expressions, var (local variable type inference), and Virtual Threads (Project Loom). These features make Java more concise, expressive, and performant. Java 21 is the current LTS release.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A City Evolving Over Decades",
    body: `Java 8 (2014) built the highway system (Streams, Lambdas).\nJava 9-11 added toll systems (Modules, HttpClient) and convenience tools (var).\nJava 14-16 opened smart buildings (Records, Pattern Matching preview).\nJava 17 LTS - the city modernized (Sealed Classes, Text Blocks stable).\nJava 21 LTS - the city got a metro system (Virtual Threads) and smart traffic (Pattern Matching switch).`
  },
  conceptSteps: [
    {
      step: 1,
      title: "var - Local Variable Type Inference (Java 10)",
      explanation: "var lets the compiler infer the type from the right-hand side. NOT dynamic typing - type is fixed at compile time. Cannot be used for fields, parameters, or return types.",
      code: `import java.util.*;

public class VarDemo {
    public static void main(String[] args) {
        // Before Java 10
        ArrayList<String> list1 = new ArrayList<String>();

        // Java 10+ with var
        var list2   = new ArrayList<String>();
        var name    = "Alice";     // String
        var count   = 42;          // int
        var numbers = List.of(1, 2, 3, 4, 5);

        for (var n : numbers) {
            System.out.print(n + " ");
        }
        // 1 2 3 4 5

        // var NOT allowed: fields, method params, return types
        // var x; // ERROR - cannot infer without initializer
    }
}`
    },
    {
      step: 2,
      title: "Records (Java 16) - Immutable Data Classes",
      explanation: "Records automatically generate constructor, accessors, equals(), hashCode(), and toString(). Perfect for DTOs and value objects.",
      code: `// Old verbose POJO
class PointOld {
    private final int x, y;
    public PointOld(int x, int y) { this.x=x; this.y=y; }
    public int x() { return x; }
    public int y() { return y; }
    // + equals, hashCode, toString...
}

// Java 16+ Record - all generated automatically!
public record Point(int x, int y) {
    // Compact constructor for validation
    public Point {
        if (x < 0 || y < 0) throw new IllegalArgumentException("Non-negative required");
    }

    public double distanceFromOrigin() {
        return Math.sqrt((double)x*x + (double)y*y);
    }
}

public class RecordDemo {
    public static void main(String[] args) {
        var p1 = new Point(3, 4);
        var p2 = new Point(3, 4);
        System.out.println(p1);             // Point[x=3, y=4]
        System.out.println(p1.x());         // 3
        System.out.println(p1.equals(p2));  // true
        System.out.println(p1.distanceFromOrigin()); // 5.0
    }
}`
    },
    {
      step: 3,
      title: "Sealed Classes (Java 17) and Pattern Matching",
      explanation: "Sealed classes restrict which classes can extend them. Pattern matching for instanceof eliminates casting. Switch expressions return values.",
      code: `// Sealed interface - only these implementations allowed
public sealed interface Shape permits Circle, Rectangle, Triangle {}
public record Circle(double radius)            implements Shape {}
public record Rectangle(double w, double h)   implements Shape {}
public record Triangle(double base, double h) implements Shape {}

public class PatternDemo {
    // Pattern matching switch - exhaustive, no default needed
    static double area(Shape shape) {
        return switch (shape) {
            case Circle c    -> Math.PI * c.radius() * c.radius();
            case Rectangle r -> r.w() * r.h();
            case Triangle t  -> 0.5 * t.base() * t.h();
        };
    }

    // Pattern matching for instanceof (Java 16)
    static void describe(Object obj) {
        if (obj instanceof String s && s.length() > 5) {
            System.out.println("Long string: " + s.toUpperCase());
        } else if (obj instanceof Integer i) {
            System.out.println("Integer doubled: " + (i * 2));
        }
    }

    public static void main(String[] args) {
        System.out.println(area(new Circle(5)));       // 78.54
        System.out.println(area(new Rectangle(4, 6))); // 24.0
        describe("HelloWorld");  // Long string: HELLOWORLD
        describe(21);            // Integer doubled: 42
    }
}`
    },
    {
      step: 4,
      title: "Virtual Threads (Java 21 - Project Loom)",
      explanation: "Virtual threads are lightweight JVM-managed threads. You can create millions of them. They look like regular threads but scale like async code.",
      code: `import java.util.concurrent.Executors;

public class VirtualThreadDemo {
    public static void main(String[] args) throws Exception {
        // Platform thread (OS thread) - expensive, ~thousands max
        Thread platform = new Thread(() -> System.out.println("Platform thread"));
        platform.start();

        // Virtual thread - cheap, millions possible
        Thread vThread = Thread.ofVirtual().name("vt-1").start(() ->
            System.out.println("Virtual? " + Thread.currentThread().isVirtual())
        );

        // Virtual thread executor - new virtual thread per task
        try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 0; i < 10_000; i++) {
                final int id = i;
                exec.submit(() -> {
                    Thread.sleep(10);  // blocking OK - won't block OS thread
                    return "Task " + id;
                });
            }
        }  // waits for all tasks

        System.out.println("10,000 tasks done!");
        vThread.join();
    }
}`
    },
    {
      step: 5,
      title: "Text Blocks (Java 15) and Switch Expressions (Java 14)",
      explanation: "Text blocks use triple quotes for multi-line strings. Switch expressions return a value and use arrow syntax.",
      code: `public class ModernSyntax {
    public static void main(String[] args) {
        // Text Block - no escaping needed
        String json = """
                {
                    "name": "Alice",
                    "age": 30
                }
                """;
        System.out.println(json);

        // Switch Expression returning a value
        int day = 3;
        String dayName = switch (day) {
            case 1 -> "Monday";
            case 2 -> "Tuesday";
            case 3 -> "Wednesday";
            case 4 -> "Thursday";
            case 5 -> "Friday";
            default -> "Weekend";
        };
        System.out.println(dayName);  // Wednesday

        // Switch with yield for blocks
        int result = switch (day) {
            case 1, 2, 3, 4, 5 -> {
                System.out.println("Weekday");
                yield day * 10;
            }
            default -> 0;
        };
        System.out.println(result);  // 30
    }
}`
    }
  ],
  keyTakeaways: [
    "var infers local variable types at compile time - reduces boilerplate without losing type safety",
    "Records replace verbose POJOs - auto-generate constructor, accessors, equals, hashCode, toString",
    "Sealed classes restrict the inheritance hierarchy enabling exhaustive switch without default",
    "Pattern matching for instanceof eliminates casting: if (obj instanceof String s)",
    "Virtual threads (Java 21) enable millions of concurrent tasks without OS thread overhead"
  ],
  practiceQuestions: [
    mcq("mj-q1", "Which statement about var in Java is true?",
      ["It makes Java dynamically typed", "The type is inferred at compile time and is fixed", "It can be used for field declarations", "Type changes at runtime"],
      1, "var is compile-time type inference. The type is determined from the initializer and is immutable. NOT dynamic typing. Cannot be used for fields, parameters, or return types."),
    mcq("mj-q2", "What does a Record automatically generate?",
      ["Only getters", "Constructor, accessors, equals(), hashCode(), toString()", "Setters and getters", "Only toString() and equals()"],
      1, "Records auto-generate: canonical constructor, accessor methods, equals(), hashCode(), toString(). They do NOT generate setters - records are immutable."),
    coding("mj-q3", "Create a record Person with name and age. Add a compact constructor that validates age > 0. Write a method returning 'Minor', 'Adult', or 'Senior'.",
      `// TODO: record Person with validation and ageGroup() method`,
      `public record Person(String name, int age) {
    public Person {
        if (age <= 0) throw new IllegalArgumentException("Age must be positive");
        if (name == null || name.isBlank()) throw new IllegalArgumentException("Name required");
    }

    public String ageGroup() {
        if (age < 18) return "Minor";
        if (age < 65) return "Adult";
        return "Senior";
    }

    public static void main(String[] args) {
        var p1 = new Person("Alice", 17);
        var p2 = new Person("Bob",   35);
        var p3 = new Person("Carol", 70);
        System.out.println(p1 + " -> " + p1.ageGroup());
        System.out.println(p2 + " -> " + p2.ageGroup());
        System.out.println(p3 + " -> " + p3.ageGroup());
    }
}`)
  ]
};

/* ── Phase 4: Java Memory Management ─────────────────────────── */
const TOPIC_MEMORY = {
  id: "memory",
  title: "Java Memory Management",
  courseId: "java-basic",
  section: "phase4",
  prev: "jdbc",
  next: "design-patterns",
  introduction: `Understanding Java memory management helps you write efficient programs and diagnose memory issues. The JVM divides memory into Heap (objects), Stack (frames/locals), and Metaspace (class metadata). The GC automatically reclaims heap memory, but you still need to avoid memory leaks and understand GC tuning for production.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Restaurant Kitchen",
    body: `Heap = the main prep area where all dishes (objects) are made. The chef (GC) clears finished dishes.\nStack = each cook's personal workspace - temporary ingredients for one recipe, cleaned after.\nMetaspace = the recipe book shelf - class blueprints stored permanently.\nGC = the busboy who clears tables (heap) when dishes are no longer needed.\nMemory leak = a dish never cleared because someone keeps holding a reference to it.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Heap and Stack - What Goes Where",
      explanation: "Stack is for method frames and primitives (LIFO, fast, auto-cleaned). Heap is for all objects (managed by GC).",
      code: `public class MemoryLayout {
    static int instanceCount = 0;   // Metaspace (class level)
    int id;                          // Heap (inside object)
    String name;                     // reference on Heap, String object on Heap

    public MemoryLayout(int id, String name) {
        // local params 'id', 'name' -> Stack frame
        this.id   = id;    // this.id on Heap
        this.name = name;
        instanceCount++;
    }

    public static void main(String[] args) {
        // args -> Stack
        int x = 5;                        // primitive -> Stack
        MemoryLayout obj = new MemoryLayout(1, "Alice");
        // obj reference -> Stack, object -> Heap
        System.out.println("id=" + obj.id + " count=" + instanceCount);
        // After main() returns: Stack frame popped
        // obj reference gone -> object on Heap becomes GC-eligible
    }
}`
    },
    {
      step: 2,
      title: "GC Generations and Algorithms",
      explanation: "Heap is divided into Young (Eden + Survivor) and Old generations. Minor GC cleans Young, Major GC cleans Old. G1GC is default; ZGC targets ultra-low latency.",
      code: `/*
HEAP GENERATIONS:
+-----------------------------+------------------------------+
| Young Generation            | Old Generation (Tenured)     |
|  Eden | Survivor S0 | S1   | Long-lived objects            |
+-----------------------------+------------------------------+

Minor GC: cleans Young Generation (fast, frequent)
Major GC: cleans Old Generation (slower)
Full GC:  cleans entire heap (stop-the-world)

JVM tuning flags:
  -Xms512m          initial heap size
  -Xmx2g            maximum heap size
  -XX:+UseG1GC      G1 GC (default Java 9+)
  -XX:+UseZGC       ZGC (ultra-low latency, Java 15+)
  -Xss512k          thread stack size
  -verbose:gc       print GC events
*/
public class RuntimeMemory {
    public static void main(String[] args) {
        Runtime rt    = Runtime.getRuntime();
        long max      = rt.maxMemory()   / 1024 / 1024;
        long total    = rt.totalMemory() / 1024 / 1024;
        long free     = rt.freeMemory()  / 1024 / 1024;
        System.out.println("Max:   " + max   + " MB");
        System.out.println("Total: " + total + " MB");
        System.out.println("Used:  " + (total - free) + " MB");
    }
}`
    },
    {
      step: 3,
      title: "WeakReference, SoftReference, PhantomReference",
      explanation: "Strong (normal) prevents GC. Weak is GC-eligible at next collection. Soft is GC-eligible under memory pressure. WeakHashMap auto-removes entries when keys have no strong reference.",
      code: `import java.lang.ref.*;
import java.util.WeakHashMap;

public class ReferenceTypes {
    public static void main(String[] args) throws InterruptedException {
        // Weak reference - GC'd at next minor GC
        WeakReference<String> weak = new WeakReference<>(new String("WeakObj"));
        System.out.println("Before GC: " + weak.get());  // WeakObj
        System.gc();
        Thread.sleep(100);
        System.out.println("After GC:  " + weak.get());   // null

        // Soft reference - only GC'd when JVM needs memory (good for caches)
        SoftReference<byte[]> cache = new SoftReference<>(new byte[1024]);

        // WeakHashMap - entries removed when key has no strong reference
        WeakHashMap<Object, String> map = new WeakHashMap<>();
        Object key = new Object();
        map.put(key, "value");
        System.out.println("Size before: " + map.size()); // 1
        key = null;
        System.gc();
        Thread.sleep(100);
        System.out.println("Size after:  " + map.size()); // 0
    }
}`
    },
    {
      step: 4,
      title: "Memory Leaks - Common Causes and Prevention",
      explanation: "Memory leaks happen when objects are no longer needed but still referenced. Common causes: static collections, unreleased listeners, unclosed resources.",
      code: `import java.util.*;

public class MemoryLeakExamples {

    // LEAK 1: Static collection accumulates forever
    static List<byte[]> badCache = new ArrayList<>();
    static void badCacheAdd() { badCache.add(new byte[1024*1024]); }

    // FIX: Use bounded cache or WeakHashMap
    static Map<String, byte[]> goodCache = new WeakHashMap<>();

    // LEAK 2: Unclosed resources
    static void badResourceUse() throws Exception {
        java.io.InputStream is = new java.io.FileInputStream("file.txt");
        // LEAK if exception thrown before is.close()
        is.close();
    }

    // FIX: try-with-resources - auto-closes even on exception
    static void goodResourceUse() throws Exception {
        try (var is = new java.io.FileInputStream("file.txt")) {
            // is.close() called automatically
            int b = is.read();
        }
    }

    // LEAK 3: Non-static inner class holds outer reference
    // Even if outer object "goes out of scope", its fields stay alive
    // FIX: use static nested class if outer reference not needed
    static class SafeNested {
        void doWork() { System.out.println("No outer reference!"); }
    }
}`
    }
  ],
  keyTakeaways: [
    "Heap stores all objects; Stack stores method frames and primitives - Stack is auto-cleaned, Heap needs GC",
    "G1GC is default (Java 9+), balances throughput and latency; ZGC achieves sub-millisecond pauses",
    "WeakReference allows GC to collect the object; use WeakHashMap for memory-sensitive caches",
    "Common memory leaks: unbounded static collections, unreleased listeners, unclosed streams",
    "Always use try-with-resources for AutoCloseable resources to prevent leaks"
  ],
  practiceQuestions: [
    mcq("mem-q1", "Which memory area stores object instance data?",
      ["Stack", "Metaspace", "Heap", "PC Register"],
      2, "All objects (created with 'new') are stored on the Heap. Stack stores stack frames, local variables, and primitive values."),
    mcq("mem-q2", "What type of reference allows GC to collect the object as soon as there are no strong references?",
      ["SoftReference", "PhantomReference", "WeakReference", "StrongReference"],
      2, "WeakReference allows the object to be GC'd at the next cycle. SoftReference is only collected under memory pressure."),
    coding("mem-q3", "Implement an LRU cache using LinkedHashMap that evicts the oldest entry when size exceeds the maximum.",
      `import java.util.*;
public class LRUCache<K, V> {
    // TODO: implement using LinkedHashMap
}`,
      `import java.util.*;
public class LRUCache<K, V> extends LinkedHashMap<K, V> {
    private final int maxSize;

    public LRUCache(int maxSize) {
        super(maxSize, 0.75f, true);  // accessOrder=true
        this.maxSize = maxSize;
    }

    @Override
    protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
        return size() > maxSize;
    }

    public static void main(String[] args) {
        LRUCache<Integer, String> cache = new LRUCache<>(3);
        cache.put(1, "one");
        cache.put(2, "two");
        cache.put(3, "three");
        cache.get(1);          // access 1 - moves to most recent
        cache.put(4, "four");  // evicts 2 (least recently used)
        System.out.println(cache.containsKey(2)); // false
        System.out.println(cache.containsKey(1)); // true
    }
}`)
  ]
};

/* ── Phase 4: Design Patterns ────────────────────────────────── */
const TOPIC_DESIGN_PATTERNS = {
  id: "design-patterns",
  title: "Design Patterns",
  courseId: "java-basic",
  section: "phase4",
  prev: "memory",
  next: "solid",
  introduction: `Design patterns are proven, reusable solutions to commonly occurring problems in software design. Introduced by the "Gang of Four" (GoF) in 1994, they are categorized as Creational (object creation), Structural (object composition), and Behavioral (object communication). Knowing them helps you write maintainable, flexible code and communicate solutions clearly with other developers.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Architectural Blueprints",
    body: `Design patterns are like architectural blueprints for buildings.\nSingleton = The White House - there is exactly ONE, and everyone knows where it is.\nFactory = A car dealership - you ask for "a sedan" and the dealer handles which model to give you.\nBuilder = A custom PC shop - you specify components (CPU, RAM, GPU) and they assemble it.\nObserver = A newspaper subscription - when news is published, all subscribers are notified.\nStrategy = GPS navigation - you choose "fastest route" or "avoid tolls" and the algorithm switches.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Singleton Pattern",
      explanation: "Ensures only ONE instance of a class exists and provides a global access point. Thread-safe double-checked locking or enum singleton are the recommended approaches.",
      code: `// Thread-safe Singleton with double-checked locking
public class DatabaseConnection {
    private static volatile DatabaseConnection instance;
    private String url;

    private DatabaseConnection(String url) {
        this.url = url;
        System.out.println("Connected to: " + url);
    }

    public static DatabaseConnection getInstance() {
        if (instance == null) {
            synchronized (DatabaseConnection.class) {
                if (instance == null) {
                    instance = new DatabaseConnection("jdbc:postgresql://localhost/mydb");
                }
            }
        }
        return instance;
    }

    public void query(String sql) {
        System.out.println("Executing on " + url + ": " + sql);
    }
}

// Enum Singleton - simplest, thread-safe, handles serialization
public enum AppConfig {
    INSTANCE;
    private String apiKey = "secret-key-123";
    public String getApiKey() { return apiKey; }
}

public class SingletonDemo {
    public static void main(String[] args) {
        DatabaseConnection db1 = DatabaseConnection.getInstance();
        DatabaseConnection db2 = DatabaseConnection.getInstance();
        System.out.println(db1 == db2);  // true - same instance

        AppConfig config = AppConfig.INSTANCE;
        System.out.println(config.getApiKey());
    }
}`
    },
    {
      step: 2,
      title: "Factory Method Pattern",
      explanation: "Defines an interface for creating objects but lets subclasses decide which class to instantiate. Decouples object creation from usage.",
      code: `// Product interface
interface Notification {
    void send(String message);
}

// Concrete products
class EmailNotification implements Notification {
    private String email;
    EmailNotification(String email) { this.email = email; }
    @Override public void send(String msg) {
        System.out.println("Email to " + email + ": " + msg);
    }
}

class SMSNotification implements Notification {
    private String phone;
    SMSNotification(String phone) { this.phone = phone; }
    @Override public void send(String msg) {
        System.out.println("SMS to " + phone + ": " + msg);
    }
}

class PushNotification implements Notification {
    private String deviceId;
    PushNotification(String id) { this.deviceId = id; }
    @Override public void send(String msg) {
        System.out.println("Push to " + deviceId + ": " + msg);
    }
}

// Factory
class NotificationFactory {
    public static Notification create(String type, String recipient) {
        return switch (type.toLowerCase()) {
            case "email" -> new EmailNotification(recipient);
            case "sms"   -> new SMSNotification(recipient);
            case "push"  -> new PushNotification(recipient);
            default -> throw new IllegalArgumentException("Unknown: " + type);
        };
    }
}

public class FactoryDemo {
    public static void main(String[] args) {
        Notification n1 = NotificationFactory.create("email", "alice@example.com");
        Notification n2 = NotificationFactory.create("sms",   "+1234567890");
        Notification n3 = NotificationFactory.create("push",  "device-abc123");
        n1.send("Welcome!");
        n2.send("Your OTP is 4521");
        n3.send("New message arrived");
    }
}`
    },
    {
      step: 3,
      title: "Builder Pattern",
      explanation: "Constructs complex objects step by step. Separates construction from representation. Prevents telescoping constructors (too many constructor params).",
      code: `public class HttpRequest {
    private final String method;
    private final String url;
    private final java.util.Map<String, String> headers;
    private final String body;
    private final int timeoutMs;

    private HttpRequest(Builder b) {
        this.method    = b.method;
        this.url       = b.url;
        this.headers   = java.util.Collections.unmodifiableMap(b.headers);
        this.body      = b.body;
        this.timeoutMs = b.timeoutMs;
    }

    @Override public String toString() {
        return method + " " + url + " (timeout=" + timeoutMs + "ms, headers=" + headers + ")";
    }

    public static class Builder {
        private final String method;
        private final String url;
        private java.util.Map<String, String> headers = new java.util.HashMap<>();
        private String body    = "";
        private int timeoutMs  = 5000;

        public Builder(String method, String url) {
            this.method = method;
            this.url    = url;
        }
        public Builder header(String k, String v) { headers.put(k, v); return this; }
        public Builder body(String body)           { this.body = body;  return this; }
        public Builder timeout(int ms)             { timeoutMs = ms;    return this; }
        public HttpRequest build()                 { return new HttpRequest(this); }
    }

    public static void main(String[] args) {
        HttpRequest req = new HttpRequest.Builder("POST", "https://api.example.com/users")
            .header("Content-Type", "application/json")
            .header("Authorization", "Bearer token123")
            .body("{\"name\":\"Alice\"}")
            .timeout(3000)
            .build();
        System.out.println(req);
    }
}`
    },
    {
      step: 4,
      title: "Observer Pattern",
      explanation: "Defines a one-to-many dependency: when one object changes state, all dependents are notified automatically. Used in event systems, MVC, reactive programming.",
      code: `import java.util.*;

interface StockObserver {
    void onPriceChange(String symbol, double price);
}

class StockMarket {
    private final List<StockObserver> observers = new ArrayList<>();
    private final Map<String, Double> prices    = new HashMap<>();

    public void subscribe(StockObserver obs)   { observers.add(obs); }
    public void unsubscribe(StockObserver obs) { observers.remove(obs); }

    public void updatePrice(String symbol, double price) {
        prices.put(symbol, price);
        observers.forEach(obs -> obs.onPriceChange(symbol, price));
    }
}

class AlertSystem implements StockObserver {
    private final double threshold;
    AlertSystem(double t) { this.threshold = t; }
    @Override public void onPriceChange(String sym, double price) {
        if (price > threshold) System.out.println("ALERT: " + sym + " hit " + price);
    }
}

class Portfolio implements StockObserver {
    @Override public void onPriceChange(String sym, double price) {
        System.out.printf("Portfolio update: %-5s = $%.2f%n", sym, price);
    }
}

public class ObserverDemo {
    public static void main(String[] args) {
        StockMarket market = new StockMarket();
        market.subscribe(new Portfolio());
        market.subscribe(new AlertSystem(150.0));
        market.updatePrice("AAPL", 155.0);
        market.updatePrice("GOOG", 140.0);
    }
}`
    },
    {
      step: 5,
      title: "Strategy Pattern",
      explanation: "Defines a family of algorithms, encapsulates each one, and makes them interchangeable. Lets the algorithm vary independently from clients that use it.",
      code: `import java.util.*;

@FunctionalInterface
interface SortStrategy {
    void sort(int[] arr);
}

class BubbleSort implements SortStrategy {
    @Override public void sort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n-1; i++)
            for (int j = 0; j < n-i-1; j++)
                if (arr[j] > arr[j+1]) {
                    int t = arr[j]; arr[j] = arr[j+1]; arr[j+1] = t;
                }
        System.out.println("BubbleSort result: " + Arrays.toString(arr));
    }
}

class QuickSort implements SortStrategy {
    @Override public void sort(int[] arr) {
        Arrays.sort(arr);  // simplified
        System.out.println("QuickSort result:  " + Arrays.toString(arr));
    }
}

class Sorter {
    private SortStrategy strategy;
    public Sorter(SortStrategy s) { this.strategy = s; }
    public void setStrategy(SortStrategy s) { this.strategy = s; }
    public void sort(int[] arr) { strategy.sort(arr); }
}

public class StrategyDemo {
    public static void main(String[] args) {
        int[] data = {5, 3, 8, 1, 9, 2};
        Sorter sorter = new Sorter(new BubbleSort());
        sorter.sort(data.clone());

        sorter.setStrategy(new QuickSort());
        sorter.sort(data.clone());

        // Lambda as strategy (since SortStrategy is @FunctionalInterface)
        sorter.setStrategy(arr -> {
            Arrays.sort(arr);
            System.out.println("Lambda sort:       " + Arrays.toString(arr));
        });
        sorter.sort(data.clone());
    }
}`
    }
  ],
  keyTakeaways: [
    "Creational patterns (Singleton, Factory, Builder) control object creation",
    "Behavioral patterns (Observer, Strategy) manage object communication and algorithms",
    "Singleton: use enum singleton or double-checked locking for thread safety",
    "Builder pattern eliminates telescoping constructors and enables fluent APIs",
    "Strategy pattern uses composition over inheritance to swap algorithms at runtime"
  ],
  practiceQuestions: [
    mcq("dp-q1", "Which design pattern ensures only one instance of a class exists?",
      ["Factory", "Builder", "Singleton", "Observer"],
      2, "Singleton pattern restricts instantiation to one object and provides a global access point. Common uses: database connections, config managers, loggers."),
    mcq("dp-q2", "Which pattern is best for constructing complex objects with many optional parameters?",
      ["Singleton", "Observer", "Factory", "Builder"],
      3, "Builder pattern separates construction from representation, allowing step-by-step configuration. It prevents 'telescoping constructor' anti-pattern."),
    coding("dp-q3", "Implement a simple Factory for creating different shapes (Circle, Square, Triangle) that all implement a draw() method.",
      `interface Shape { void draw(); }
public class ShapeFactory {
    // TODO: create(String type) method
}`,
      `interface Shape { void draw(); }
class Circle   implements Shape { @Override public void draw() { System.out.println("Drawing Circle");   } }
class Square   implements Shape { @Override public void draw() { System.out.println("Drawing Square");   } }
class Triangle implements Shape { @Override public void draw() { System.out.println("Drawing Triangle"); } }

public class ShapeFactory {
    public static Shape create(String type) {
        return switch (type.toLowerCase()) {
            case "circle"   -> new Circle();
            case "square"   -> new Square();
            case "triangle" -> new Triangle();
            default -> throw new IllegalArgumentException("Unknown shape: " + type);
        };
    }
    public static void main(String[] args) {
        ShapeFactory.create("circle").draw();
        ShapeFactory.create("square").draw();
        ShapeFactory.create("triangle").draw();
    }
}`)
  ]
};

/* ── Phase 4: SOLID Principles ───────────────────────────────── */
const TOPIC_SOLID = {
  id: "solid",
  title: "SOLID Principles",
  courseId: "java-basic",
  section: "phase4",
  prev: "design-patterns",
  next: "networking",
  introduction: `SOLID is an acronym for five object-oriented design principles that make software more maintainable, extensible, and understandable. Introduced by Robert C. Martin (Uncle Bob), they guide developers away from code that is fragile, rigid, and hard to change. Following SOLID leads to loosely coupled, highly cohesive designs.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Well-Run Restaurant",
    body: `SRP: Each chef has ONE role - pastry chef only makes desserts. No one does everything.\nOCP: Add a new dish by creating a new recipe - don't modify existing working recipes.\nLSP: Any substitute chef can take over a station without breaking the kitchen's flow.\nISP: Waitstaff don't need to know how to cook - only relevant skills per role.\nDIP: The kitchen depends on a "Supplier" interface, not a specific vendor - easy to swap.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "S - Single Responsibility Principle (SRP)",
      explanation: "A class should have only ONE reason to change. If a class handles multiple concerns, split it. Each class should do ONE thing well.",
      code: `// VIOLATION: One class does too many things
class BadUserService {
    public void saveUser(User user)    { /* DB logic */ }
    public void sendEmail(User user)   { /* Email logic */ }
    public String generateReport()     { /* Report logic */ }
    // 3 reasons to change: DB schema, email provider, report format
}

// FIX: Split into focused classes
class UserRepository {
    public void save(User user) {
        System.out.println("Saving user to DB: " + user.getName());
    }
    public User findById(int id) { return new User(id, "Alice"); }
}

class EmailService {
    public void sendWelcomeEmail(User user) {
        System.out.println("Sending welcome email to " + user.getEmail());
    }
}

class UserReportGenerator {
    public String generate(List<User> users) {
        return "Report: " + users.size() + " users";
    }
}

// Each class has ONE responsibility - ONE reason to change`
    },
    {
      step: 2,
      title: "O - Open/Closed Principle (OCP)",
      explanation: "Software entities should be OPEN for extension but CLOSED for modification. Add new behavior by creating new code, not by changing existing working code.",
      code: `// VIOLATION: Must modify existing method to add new discount type
class BadDiscountCalculator {
    double calculate(String type, double price) {
        if (type.equals("seasonal")) return price * 0.9;
        if (type.equals("member"))   return price * 0.8;
        // Adding "student" discount requires modifying this method!
        return price;
    }
}

// FIX: Open for extension via polymorphism
interface DiscountStrategy {
    double apply(double price);
}

class SeasonalDiscount implements DiscountStrategy {
    @Override public double apply(double price) { return price * 0.9; }
}
class MemberDiscount  implements DiscountStrategy {
    @Override public double apply(double price) { return price * 0.8; }
}
class StudentDiscount implements DiscountStrategy {
    @Override public double apply(double price) { return price * 0.75; }
}
// Adding VIPDiscount requires NO modification to existing code!

class DiscountCalculator {
    double calculate(DiscountStrategy strategy, double price) {
        return strategy.apply(price);  // closed to modification
    }
}

public class OCPDemo {
    public static void main(String[] args) {
        DiscountCalculator calc = new DiscountCalculator();
        System.out.println(calc.calculate(new MemberDiscount(),  100)); // 80.0
        System.out.println(calc.calculate(new StudentDiscount(), 100)); // 75.0
    }
}`
    },
    {
      step: 3,
      title: "L - Liskov Substitution Principle (LSP)",
      explanation: "Objects of a subclass should be substitutable for objects of the superclass without breaking the program. If subclass violates parent contract, LSP is broken.",
      code: `// VIOLATION: Square extends Rectangle but breaks its contract
class BadRectangle {
    protected int width, height;
    void setWidth(int w)  { this.width  = w; }
    void setHeight(int h) { this.height = h; }
    int area() { return width * height; }
}

class BadSquare extends BadRectangle {
    @Override void setWidth(int w)  { this.width = this.height = w; } // breaks contract!
    @Override void setHeight(int h) { this.width = this.height = h; }
}
// Test: BadRectangle r = new BadSquare(); r.setWidth(5); r.setHeight(4);
// Expected area: 20, Actual: 16 (LSP VIOLATION!)

// FIX: Don't force IS-A when it violates behavior
interface Shape { int area(); }

class Rectangle implements Shape {
    protected int width, height;
    Rectangle(int w, int h) { width=w; height=h; }
    @Override public int area() { return width * height; }
}

class Square implements Shape {
    private int side;
    Square(int side) { this.side = side; }
    @Override public int area() { return side * side; }
}

// Both behave correctly as Shape - LSP satisfied
public class LSPDemo {
    static void printArea(Shape s) { System.out.println("Area: " + s.area()); }
    public static void main(String[] args) {
        printArea(new Rectangle(5, 4));  // Area: 20
        printArea(new Square(5));        // Area: 25
    }
}`
    },
    {
      step: 4,
      title: "I - Interface Segregation Principle (ISP)",
      explanation: "No client should be forced to implement methods it does not use. Split fat interfaces into smaller, focused ones.",
      code: `// VIOLATION: Fat interface forces classes to implement irrelevant methods
interface BadWorker {
    void work();
    void eat();
    void sleep();
    void managePeople(); // robots can't eat/sleep/manage!
}

class Robot implements BadWorker {
    @Override public void work()         { System.out.println("Robot working"); }
    @Override public void eat()          { throw new UnsupportedOperationException("Robots don't eat"); }
    @Override public void sleep()        { throw new UnsupportedOperationException("Robots don't sleep"); }
    @Override public void managePeople() { throw new UnsupportedOperationException("Robots don't manage"); }
}

// FIX: Segregated interfaces - implement only what's relevant
interface Workable  { void work(); }
interface Eatable   { void eat(); }
interface Sleepable { void sleep(); }
interface Manageable{ void managePeople(); }

class HumanWorker implements Workable, Eatable, Sleepable {
    @Override public void work()  { System.out.println("Human working"); }
    @Override public void eat()   { System.out.println("Human eating");  }
    @Override public void sleep() { System.out.println("Human sleeping");}
}

class RobotWorker implements Workable {
    @Override public void work() { System.out.println("Robot working efficiently"); }
    // No forced empty implementations!
}

class Manager implements Workable, Manageable {
    @Override public void work()         { System.out.println("Manager working"); }
    @Override public void managePeople() { System.out.println("Managing team");   }
}`
    },
    {
      step: 5,
      title: "D - Dependency Inversion Principle (DIP)",
      explanation: "High-level modules should not depend on low-level modules. Both should depend on abstractions. Abstractions should not depend on details.",
      code: `// VIOLATION: High-level class directly depends on low-level class
class MySQLDatabase {
    public void save(String data) { System.out.println("Saving to MySQL: " + data); }
}

class BadOrderService {
    private MySQLDatabase db = new MySQLDatabase(); // tight coupling!
    public void placeOrder(String order) { db.save(order); } // can't swap DB!
}

// FIX: Both depend on abstraction (interface)
interface Database {
    void save(String data);
    String findById(int id);
}

class MySQLDb implements Database {
    @Override public void save(String d)     { System.out.println("MySQL: " + d); }
    @Override public String findById(int id) { return "MySQL record " + id; }
}

class MongoDb implements Database {
    @Override public void save(String d)     { System.out.println("MongoDB: " + d); }
    @Override public String findById(int id) { return "Mongo doc " + id; }
}

class OrderService {
    private final Database db;  // depends on abstraction
    public OrderService(Database db) { this.db = db; } // injected!

    public void placeOrder(String order) { db.save(order); }
}

public class DIPDemo {
    public static void main(String[] args) {
        OrderService mysqlService = new OrderService(new MySQLDb());
        OrderService mongoService = new OrderService(new MongoDb());
        mysqlService.placeOrder("Order #1");  // MySQL: Order #1
        mongoService.placeOrder("Order #2");  // MongoDB: Order #2
        // Swap DB with zero change to OrderService!
    }
}`
    }
  ],
  keyTakeaways: [
    "SRP: one class, one reason to change - split classes that do too many things",
    "OCP: extend behavior by adding new code (subclasses), not modifying existing code",
    "LSP: subclasses must honor the contract of their parent - substitutability must hold",
    "ISP: prefer many small interfaces over one fat interface - clients only implement what they use",
    "DIP: depend on abstractions (interfaces), not concrete implementations - enables easy swapping"
  ],
  practiceQuestions: [
    mcq("sol-q1", "A class that handles both business logic AND database persistence violates which principle?",
      ["OCP", "LSP", "SRP", "DIP"],
      2, "SRP (Single Responsibility Principle) - the class has two reasons to change: business logic changes and database schema changes. These should be in separate classes."),
    mcq("sol-q2", "Which principle is violated when a subclass throws UnsupportedOperationException for inherited methods?",
      ["SRP", "OCP", "LSP", "ISP"],
      2, "LSP (Liskov Substitution Principle) - if a subclass cannot fulfill the parent's contract, it cannot substitute the parent. Throwing UnsupportedOperationException breaks the contract."),
    coding("sol-q3", "Demonstrate DIP: create a Logger interface, then FileLogger and ConsoleLogger implementations. Create a Service class that takes Logger via constructor injection.",
      `interface Logger { void log(String msg); }
public class Service {
    // TODO: inject Logger, implement doWork() that logs
}`,
      `interface Logger { void log(String msg); }

class ConsoleLogger implements Logger {
    @Override public void log(String msg) { System.out.println("[CONSOLE] " + msg); }
}

class FileLogger implements Logger {
    @Override public void log(String msg) { System.out.println("[FILE] Writing: " + msg); }
}

class Service {
    private final Logger logger;
    public Service(Logger logger) { this.logger = logger; }
    public void doWork(String task) {
        logger.log("Starting: " + task);
        System.out.println("Executing: " + task);
        logger.log("Done: " + task);
    }
}

public class DIPTest {
    public static void main(String[] args) {
        new Service(new ConsoleLogger()).doWork("process orders");
        new Service(new FileLogger()).doWork("generate report");
    }
}`)
  ]
};

/* ── Phase 4: Java Networking ────────────────────────────────── */
const TOPIC_NETWORKING = {
  id: "networking",
  title: "Java Networking",
  courseId: "java-basic",
  section: "phase4",
  prev: "solid",
  next: "reflection",
  introduction: `Java provides robust networking APIs in the java.net package. You can build TCP socket servers and clients, make HTTP requests using the modern HttpClient (Java 11+), and handle URL connections. Networking is the backbone of distributed systems, microservices, and any client-server application.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Phone Call vs Email",
    body: `TCP Socket = A phone call. You establish a connection first, then talk back and forth in real time. Both sides stay connected until one hangs up.\nHTTP = Like sending a letter (request) and receiving a reply (response). Each exchange is independent.\nServerSocket = The receptionist at a company who answers incoming calls and routes them.\nHttpClient = A personal assistant who drafts letters and handles the postal process for you.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "TCP Socket Server and Client",
      explanation: "ServerSocket listens on a port. When a client connects, accept() returns a Socket. Both sides communicate via InputStream and OutputStream.",
      code: `// TCP Server
import java.net.*;
import java.io.*;

class EchoServer {
    public static void main(String[] args) throws Exception {
        ServerSocket server = new ServerSocket(8080);
        System.out.println("Server listening on port 8080...");

        while (true) {
            Socket client = server.accept();  // blocks until client connects
            System.out.println("Client connected: " + client.getInetAddress());

            // Handle client in new thread for concurrency
            new Thread(() -> {
                try (client;
                     BufferedReader in  = new BufferedReader(new InputStreamReader(client.getInputStream()));
                     PrintWriter    out = new PrintWriter(client.getOutputStream(), true)) {
                    String line;
                    while ((line = in.readLine()) != null) {
                        System.out.println("Received: " + line);
                        out.println("ECHO: " + line);  // echo back
                    }
                } catch (IOException e) { e.printStackTrace(); }
            }).start();
        }
    }
}

// TCP Client
class EchoClient {
    public static void main(String[] args) throws Exception {
        try (Socket socket = new Socket("localhost", 8080);
             PrintWriter   out = new PrintWriter(socket.getOutputStream(), true);
             BufferedReader in = new BufferedReader(new InputStreamReader(socket.getInputStream()));
             BufferedReader console = new BufferedReader(new InputStreamReader(System.in))) {

            String line;
            while ((line = console.readLine()) != null) {
                out.println(line);
                System.out.println(in.readLine());
            }
        }
    }
}`
    },
    {
      step: 2,
      title: "HttpClient (Java 11+) — Modern HTTP",
      explanation: "Java 11 introduced java.net.http.HttpClient as a modern, fluent replacement for HttpURLConnection. Supports HTTP/2, async requests, and WebSockets.",
      code: `import java.net.URI;
import java.net.http.*;
import java.net.http.HttpResponse.BodyHandlers;

public class HttpClientDemo {
    public static void main(String[] args) throws Exception {
        HttpClient client = HttpClient.newBuilder()
            .version(HttpClient.Version.HTTP_2)
            .connectTimeout(java.time.Duration.ofSeconds(10))
            .build();

        // GET request
        HttpRequest getReq = HttpRequest.newBuilder()
            .uri(URI.create("https://jsonplaceholder.typicode.com/posts/1"))
            .GET()
            .header("Accept", "application/json")
            .build();

        HttpResponse<String> response = client.send(getReq, BodyHandlers.ofString());
        System.out.println("Status: " + response.statusCode());
        System.out.println("Body:   " + response.body().substring(0, 100));

        // POST request
        String json = "{\"title\":\"foo\",\"body\":\"bar\",\"userId\":1}";
        HttpRequest postReq = HttpRequest.newBuilder()
            .uri(URI.create("https://jsonplaceholder.typicode.com/posts"))
            .POST(HttpRequest.BodyPublishers.ofString(json))
            .header("Content-Type", "application/json")
            .build();

        HttpResponse<String> postResp = client.send(postReq, BodyHandlers.ofString());
        System.out.println("Created: " + postResp.statusCode()); // 201

        // Async GET
        client.sendAsync(getReq, BodyHandlers.ofString())
              .thenApply(HttpResponse::body)
              .thenAccept(body -> System.out.println("Async: " + body.substring(0, 50)))
              .join();
    }
}`
    },
    {
      step: 3,
      title: "URL and URLConnection",
      explanation: "For simple HTTP requests or reading from URLs, java.net.URL and URLConnection provide a lightweight API without external libraries.",
      code: `import java.net.*;
import java.io.*;

public class URLDemo {
    public static void main(String[] args) throws Exception {
        // Parse URL components
        URL url = new URL("https://api.example.com:443/users?page=1#top");
        System.out.println("Protocol: " + url.getProtocol()); // https
        System.out.println("Host:     " + url.getHost());     // api.example.com
        System.out.println("Port:     " + url.getPort());     // 443
        System.out.println("Path:     " + url.getPath());     // /users
        System.out.println("Query:    " + url.getQuery());    // page=1

        // Read content from URL
        URL apiUrl = new URL("https://jsonplaceholder.typicode.com/todos/1");
        HttpURLConnection conn = (HttpURLConnection) apiUrl.openConnection();
        conn.setRequestMethod("GET");
        conn.setConnectTimeout(5000);
        conn.setReadTimeout(5000);

        int status = conn.getResponseCode();
        System.out.println("Status: " + status);

        try (BufferedReader reader = new BufferedReader(
                new InputStreamReader(conn.getInputStream()))) {
            StringBuilder sb = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) sb.append(line);
            System.out.println("Response: " + sb);
        } finally {
            conn.disconnect();
        }
    }
}`
    }
  ],
  keyTakeaways: [
    "ServerSocket listens; Socket connects - use InputStream/OutputStream for TCP communication",
    "Handle each client in a separate thread (or virtual thread) for concurrent connections",
    "HttpClient (Java 11+) supports HTTP/1.1, HTTP/2, async, and WebSocket - prefer it over HttpURLConnection",
    "sendAsync() returns CompletableFuture for non-blocking HTTP requests",
    "Always close sockets and connections in finally blocks or use try-with-resources"
  ],
  practiceQuestions: [
    mcq("net-q1", "Which Java class is used to create a server that accepts incoming TCP connections?",
      ["Socket", "ServerSocket", "HttpClient", "URLConnection"],
      1, "ServerSocket binds to a port and calls accept() to wait for incoming client connections. Each accepted connection returns a Socket for bidirectional communication."),
    mcq("net-q2", "Which HTTP method is used by HttpRequest.BodyPublishers.ofString(json)?",
      ["GET", "DELETE", "POST (when combined with .POST())", "PUT"],
      2, "BodyPublishers.ofString() creates a body publisher for string data, typically used with .POST() or .PUT(). The HTTP method is set separately with .GET(), .POST(), .PUT() etc."),
    coding("net-q3", "Write a method that uses HttpClient to fetch JSON from a URL and return the response body as a String.",
      `import java.net.*;
import java.net.http.*;
public class HttpFetcher {
    public static String fetch(String url) throws Exception {
        // TODO
        return null;
    }
}`,
      `import java.net.*;
import java.net.http.*;
import java.net.http.HttpResponse.BodyHandlers;

public class HttpFetcher {
    public static String fetch(String url) throws Exception {
        HttpClient client = HttpClient.newHttpClient();
        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create(url))
            .GET()
            .build();
        HttpResponse<String> response = client.send(request, BodyHandlers.ofString());
        if (response.statusCode() != 200)
            throw new RuntimeException("HTTP " + response.statusCode());
        return response.body();
    }

    public static void main(String[] args) throws Exception {
        String json = fetch("https://jsonplaceholder.typicode.com/posts/1");
        System.out.println(json.substring(0, 100));
    }
}`)
  ]
};

/* ── Phase 4: Reflection API ─────────────────────────────────── */
const TOPIC_REFLECTION = {
  id: "reflection",
  title: "Reflection API",
  courseId: "java-basic",
  section: "phase4",
  prev: "networking",
  next: "servlets",
  introduction: `Java Reflection allows a running program to examine and modify its own structure at runtime - classes, methods, fields, constructors, and annotations. It is the foundation of frameworks like Spring, Hibernate, and JUnit. While powerful, use it carefully - reflection bypasses access control and is slower than direct calls.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: An X-Ray Machine",
    body: `Normally when you look at a person, you see the outside (public API). An X-ray machine (Reflection) lets you see inside - the skeleton structure (fields), organs (methods), and connections (constructors).\n\nFrameworks like Spring use reflection to "x-ray" your classes, find @Autowired annotations, and wire dependencies automatically - without you writing any wiring code.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Getting Class Objects",
      explanation: "The entry point to reflection is a Class object. Get it three ways: .class literal, getClass(), or Class.forName() for dynamic loading.",
      code: `public class ReflectionEntry {
    public static void main(String[] args) throws ClassNotFoundException {
        // 3 ways to get a Class object
        Class<String>  c1 = String.class;           // 1. .class literal (compile-time)
        Class<?>       c2 = "hello".getClass();     // 2. getClass() on instance
        Class<?>       c3 = Class.forName("java.lang.String"); // 3. dynamic (runtime)

        System.out.println(c1 == c2);  // true - same Class object
        System.out.println(c1 == c3);  // true

        // Inspect class metadata
        System.out.println("Name:       " + c1.getName());        // java.lang.String
        System.out.println("Simple:     " + c1.getSimpleName());  // String
        System.out.println("Package:    " + c1.getPackageName()); // java.lang
        System.out.println("Interface?  " + c1.isInterface());    // false
        System.out.println("Abstract?   " + java.lang.reflect.Modifier.isAbstract(c1.getModifiers())); // false
        System.out.println("Superclass: " + c1.getSuperclass().getSimpleName()); // Object
    }
}`
    },
    {
      step: 2,
      title: "Inspecting and Invoking Methods",
      explanation: "getDeclaredMethods() returns all methods (including private). getMethods() returns only public methods (including inherited). invoke() calls a method on an instance.",
      code: `import java.lang.reflect.*;

class Calculator {
    public  int  add(int a, int b)      { return a + b; }
    public  int  multiply(int a, int b) { return a * b; }
    private int  square(int n)          { return n * n; }
}

public class MethodReflection {
    public static void main(String[] args) throws Exception {
        Class<?> clazz = Calculator.class;

        // List all declared methods (including private)
        for (Method m : clazz.getDeclaredMethods()) {
            System.out.printf("%-10s %s(%s)%n",
                m.getReturnType().getSimpleName(),
                m.getName(),
                java.util.Arrays.stream(m.getParameterTypes())
                    .map(Class::getSimpleName)
                    .reduce((a,b) -> a+","+b).orElse(""));
        }

        // Invoke public method
        Calculator calc = new Calculator();
        Method add = clazz.getMethod("add", int.class, int.class);
        int result = (int) add.invoke(calc, 3, 4);
        System.out.println("add(3,4) = " + result);  // 7

        // Invoke PRIVATE method (bypass access control)
        Method square = clazz.getDeclaredMethod("square", int.class);
        square.setAccessible(true);  // bypass private!
        int sq = (int) square.invoke(calc, 5);
        System.out.println("square(5) = " + sq);  // 25
    }
}`
    },
    {
      step: 3,
      title: "Inspecting and Modifying Fields",
      explanation: "getDeclaredFields() returns all fields. setAccessible(true) allows reading/writing private fields. Used heavily by serialization frameworks and ORMs.",
      code: `import java.lang.reflect.*;

class Person {
    public  String  name;
    private int     age;
    private double  salary;
}

public class FieldReflection {
    public static void main(String[] args) throws Exception {
        Person p = new Person();
        p.name = "Alice";

        Class<?> clazz = p.getClass();

        // List all fields
        for (Field f : clazz.getDeclaredFields()) {
            System.out.printf("%-10s %s%n",
                f.getType().getSimpleName(), f.getName());
        }

        // Set private field
        Field age = clazz.getDeclaredField("age");
        age.setAccessible(true);
        age.set(p, 30);  // set private field!

        Field salary = clazz.getDeclaredField("salary");
        salary.setAccessible(true);
        salary.set(p, 75000.0);

        // Read fields
        System.out.println("Name:   " + p.name);
        System.out.println("Age:    " + age.get(p));       // 30
        System.out.println("Salary: " + salary.get(p));    // 75000.0
    }
}`
    },
    {
      step: 4,
      title: "Annotation Processing at Runtime",
      explanation: "Frameworks like Spring use reflection to find and process annotations at runtime. getAnnotation() reads annotation values from classes, methods, and fields.",
      code: `import java.lang.annotation.*;
import java.lang.reflect.*;

@Retention(RetentionPolicy.RUNTIME)
@Target({ElementType.METHOD, ElementType.FIELD})
@interface Validate {
    boolean required() default true;
    int maxLength()    default 255;
}

class UserForm {
    @Validate(required = true, maxLength = 50)
    public String username;

    @Validate(required = true)
    public String email;

    public String nickname;  // no @Validate

    @Validate
    public void submit() { System.out.println("Submitting..."); }
}

public class AnnotationProcessor {
    static void processValidations(Object form) throws Exception {
        for (Field f : form.getClass().getFields()) {
            Validate v = f.getAnnotation(Validate.class);
            if (v != null) {
                Object value = f.get(form);
                if (v.required() && (value == null || value.toString().isBlank()))
                    System.out.println("REQUIRED field missing: " + f.getName());
                else if (value != null && value.toString().length() > v.maxLength())
                    System.out.println("TOO LONG: " + f.getName());
                else
                    System.out.println("VALID: " + f.getName() + " = " + value);
            }
        }
    }

    public static void main(String[] args) throws Exception {
        UserForm form = new UserForm();
        form.username = "alice_dev";
        // email left null - required violation
        processValidations(form);
    }
}`
    }
  ],
  keyTakeaways: [
    "Class.forName() enables dynamic class loading - used by JDBC drivers and plugin systems",
    "getDeclaredMethods/Fields() returns private members; getMethods/Fields() returns only public",
    "setAccessible(true) bypasses access control - powerful but breaks encapsulation, use sparingly",
    "Annotation processing via reflection is how Spring, Hibernate, and JUnit work internally",
    "Reflection is slower than direct calls - avoid in hot code paths; use in framework/tooling code"
  ],
  practiceQuestions: [
    mcq("ref-q1", "What does setAccessible(true) do on a private field?",
      ["Makes the field public permanently", "Allows reflection to read/write the field bypassing access control", "Throws an exception", "Copies the field to a public class"],
      1, "setAccessible(true) suppresses access checking for that specific reflection operation, allowing reads/writes of private fields. It does NOT change the field's actual access modifier."),
    mcq("ref-q2", "Which method returns ALL methods of a class including private ones?",
      ["getMethods()", "getDeclaredMethods()", "getAllMethods()", "getPrivateMethods()"],
      1, "getDeclaredMethods() returns all methods declared in the class (public, protected, private) but NOT inherited methods. getMethods() returns public methods including inherited ones."),
    coding("ref-q3", "Write a method that uses reflection to print all method names and their return types for any given object.",
      `import java.lang.reflect.*;
public class Inspector {
    public static void inspect(Object obj) {
        // TODO: print method names and return types
    }
}`,
      `import java.lang.reflect.*;
public class Inspector {
    public static void inspect(Object obj) {
        Class<?> clazz = obj.getClass();
        System.out.println("Methods of: " + clazz.getSimpleName());
        for (Method m : clazz.getDeclaredMethods()) {
            System.out.printf("  %s %s(%d params)%n",
                m.getReturnType().getSimpleName(),
                m.getName(),
                m.getParameterCount());
        }
    }

    public static void main(String[] args) {
        inspect("Hello");         // String methods
        inspect(new java.util.ArrayList<>());  // ArrayList methods
    }
}`)
  ]
};

/* ── Phase 5: Servlets & JSP ─────────────────────────────────── */
const TOPIC_SERVLETS = {
  id: "servlets",
  title: "Servlets & JSP",
  courseId: "java-basic",
  section: "phase5",
  prev: "reflection",
  next: "testing",
  introduction: `Java Servlets are server-side programs that handle HTTP requests and responses. They run inside a servlet container (like Apache Tomcat). Before Spring Boot, Servlets + JSP was the standard way to build Java web applications. Understanding servlets helps you understand how all Java web frameworks work under the hood - Spring MVC is itself built on top of DispatcherServlet.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Restaurant with Waitstaff",
    body: `Servlet Container (Tomcat) = The restaurant building.\nServlet = A waiter who handles specific table sections (URL patterns).\nHttpServletRequest = The customer's order slip arriving at the kitchen.\nHttpServletResponse = The tray of food going back to the customer.\ndoGet() = "Can I see the menu?" - reading data.\ndoPost() = "I'll have the pasta" - submitting data.\nJSP = The menu printed from a template with today's specials filled in dynamically.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Servlet Lifecycle",
      explanation: "The container manages the lifecycle: init() once at startup, service() for each request (calls doGet/doPost/etc.), destroy() once at shutdown.",
      code: `import jakarta.servlet.*;
import jakarta.servlet.http.*;
import jakarta.servlet.annotation.*;
import java.io.*;

@WebServlet(name = "HelloServlet", urlPatterns = {"/hello"})
public class HelloServlet extends HttpServlet {

    // Called ONCE when servlet is first loaded
    @Override
    public void init() throws ServletException {
        System.out.println("HelloServlet initialized");
        // load config, open DB connections, etc.
    }

    // Called for each GET request to /hello
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {

        String name = req.getParameter("name");  // ?name=Alice
        if (name == null) name = "World";

        resp.setContentType("text/html;charset=UTF-8");

        try (PrintWriter out = resp.getWriter()) {
            out.println("<!DOCTYPE html><html><body>");
            out.println("<h1>Hello, " + name + "!</h1>");
            out.println("</body></html>");
        }
    }

    // Called for each POST request to /hello
    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {
        String username = req.getParameter("username");
        String password = req.getParameter("password");
        // process login...
        resp.sendRedirect("/dashboard");  // redirect after POST
    }

    // Called ONCE when servlet is unloaded
    @Override
    public void destroy() {
        System.out.println("HelloServlet destroyed - cleaning up");
    }
}`
    },
    {
      step: 2,
      title: "Request and Response — Key Methods",
      explanation: "HttpServletRequest provides access to params, headers, session, body. HttpServletResponse lets you set status, headers, content type, and write the body.",
      code: `@WebServlet("/api/user")
public class UserApiServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws IOException {

        // Request info
        String method  = req.getMethod();          // GET
        String path    = req.getRequestURI();      // /api/user
        String query   = req.getQueryString();     // id=42&format=json
        String id      = req.getParameter("id");   // "42"
        String auth    = req.getHeader("Authorization");
        String ip      = req.getRemoteAddr();

        // Session
        HttpSession session = req.getSession(true); // create if not exists
        session.setAttribute("userId", id);
        Object stored = session.getAttribute("userId");

        // Response
        resp.setStatus(HttpServletResponse.SC_OK);  // 200
        resp.setContentType("application/json;charset=UTF-8");
        resp.setHeader("X-Custom-Header", "my-value");

        try (PrintWriter out = resp.getWriter()) {
            out.printf("{\"id\":\"%s\",\"path\":\"%s\"}%n", id, path);
        }
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp)
            throws IOException {
        // Read JSON body
        StringBuilder body = new StringBuilder();
        try (BufferedReader reader = req.getReader()) {
            String line;
            while ((line = reader.readLine()) != null) body.append(line);
        }
        System.out.println("Body: " + body);
        resp.setStatus(HttpServletResponse.SC_CREATED);  // 201
    }
}`
    },
    {
      step: 3,
      title: "Filters and Listeners",
      explanation: "Filters intercept requests before and after the servlet processes them. Listeners respond to lifecycle events. Used for logging, auth, compression.",
      code: `import jakarta.servlet.*;
import jakarta.servlet.annotation.*;

// Filter - runs before/after every request matching URL pattern
@WebFilter("/*")  // applies to all URLs
public class LoggingFilter implements Filter {

    @Override
    public void doFilter(ServletRequest request, ServletResponse response,
                         FilterChain chain) throws IOException, ServletException {

        HttpServletRequest  req  = (HttpServletRequest) request;
        HttpServletResponse resp = (HttpServletResponse) response;

        long start = System.currentTimeMillis();
        System.out.println(">> " + req.getMethod() + " " + req.getRequestURI());

        chain.doFilter(request, response);  // pass to next filter or servlet

        long duration = System.currentTimeMillis() - start;
        System.out.println("<< " + resp.getStatus() + " in " + duration + "ms");
    }
}

// Listener - responds to application lifecycle events
@WebListener
public class AppStartupListener implements ServletContextListener {

    @Override
    public void contextInitialized(ServletContextEvent event) {
        System.out.println("Application started! Loading config...");
        event.getServletContext().setAttribute("appName", "MyApp");
    }

    @Override
    public void contextDestroyed(ServletContextEvent event) {
        System.out.println("Application stopping! Releasing resources...");
    }
}`
    }
  ],
  keyTakeaways: [
    "Servlet lifecycle: init() once, service()/doGet()/doPost() per request, destroy() once",
    "@WebServlet annotation maps URL patterns to servlet classes without web.xml",
    "HttpSession stores user state across requests; invalidate it on logout",
    "Filters intercept all matching requests for cross-cutting concerns like logging and auth",
    "Spring MVC's DispatcherServlet is itself a Servlet - understanding servlets demystifies Spring"
  ],
  practiceQuestions: [
    mcq("srv-q1", "Which servlet method is called only ONCE when the servlet is first loaded?",
      ["doGet()", "service()", "init()", "destroy()"],
      2, "init() is called once by the container when the servlet is instantiated. service() is called for every request. destroy() is called once when the servlet is unloaded."),
    mcq("srv-q2", "Which method sends the client to a different URL?",
      ["resp.setStatus(302)", "resp.forward()", "resp.sendRedirect(url)", "req.redirect(url)"],
      2, "resp.sendRedirect(url) sends a 302 response that instructs the browser to make a new request to the specified URL. req.getRequestDispatcher().forward() forwards internally without browser redirect."),
    coding("srv-q3", "Write a servlet at /greet that reads a 'name' query parameter and returns a JSON response.",
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.*;
import java.io.*;

@WebServlet("/greet")
public class GreetServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws IOException {
        // TODO: read 'name' param, return JSON {"message": "Hello, {name}!"}
    }
}`,
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.*;
import java.io.*;

@WebServlet("/greet")
public class GreetServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws IOException {
        String name = req.getParameter("name");
        if (name == null || name.isBlank()) name = "World";

        resp.setContentType("application/json;charset=UTF-8");
        resp.setStatus(HttpServletResponse.SC_OK);

        try (PrintWriter out = resp.getWriter()) {
            out.printf("{\"message\":\"Hello, %s!\"}%n", name);
        }
    }
}`)
  ]
};

/* ── Phase 5: Testing - JUnit & Mockito ──────────────────────── */
const TOPIC_TESTING = {
  id: "testing",
  title: "Testing - JUnit & Mockito",
  courseId: "java-basic",
  section: "phase5",
  prev: "servlets",
  next: "logging",
  introduction: `Testing is a professional discipline that separates good developers from great ones. JUnit 5 is the standard Java testing framework; Mockito is the most popular mocking library. Together they let you write unit tests that are fast, isolated, and reliable. Test-Driven Development (TDD) uses tests to guide design before writing implementation.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Quality Control in a Factory",
    body: `Unit tests = testing each component individually before assembly. Test the engine alone, not the whole car.\nMocking = using a dummy engine (mock) to test just the steering assembly - isolate what you are testing.\n@BeforeEach = cleaning the test bench before each component test.\n@ParameterizedTest = running the same quality check with 10 different component sizes.\nassertThrows = verifying the safety valve releases correctly under pressure.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "JUnit 5 Basics - @Test, @BeforeEach, @AfterEach",
      explanation: "Annotate test methods with @Test. Use @BeforeEach for setup and @AfterEach for teardown. Assert results with Assertions.assertEquals, assertTrue, assertNotNull, etc.",
      code: `import org.junit.jupiter.api.*;
import static org.junit.jupiter.api.Assertions.*;

class Calculator {
    int add(int a, int b)      { return a + b; }
    int divide(int a, int b)   {
        if (b == 0) throw new ArithmeticException("Cannot divide by zero");
        return a / b;
    }
}

class CalculatorTest {
    Calculator calc;

    @BeforeEach
    void setUp() {
        calc = new Calculator();  // fresh instance before each test
        System.out.println("Setting up...");
    }

    @AfterEach
    void tearDown() {
        System.out.println("Tearing down...");
    }

    @Test
    @DisplayName("Addition: 2 + 3 should equal 5")
    void testAdd() {
        assertEquals(5, calc.add(2, 3));
        assertEquals(0, calc.add(-1, 1));
        assertEquals(-4, calc.add(-2, -2));
    }

    @Test
    void testDivide() {
        assertEquals(5, calc.divide(10, 2));
        assertEquals(3, calc.divide(9, 3));
    }

    @Test
    void testDivideByZeroThrows() {
        // assertThrows verifies exception is thrown
        ArithmeticException ex = assertThrows(ArithmeticException.class,
            () -> calc.divide(10, 0));
        assertEquals("Cannot divide by zero", ex.getMessage());
    }

    @Test
    @Disabled("Work in progress")
    void skippedTest() {
        fail("This test is not ready yet");
    }
}`
    },
    {
      step: 2,
      title: "@ParameterizedTest - Test Multiple Inputs",
      explanation: "Instead of duplicating tests for different values, use @ParameterizedTest with @ValueSource, @CsvSource, or @MethodSource to run the same test logic with multiple data sets.",
      code: `import org.junit.jupiter.params.*;
import org.junit.jupiter.params.provider.*;
import static org.junit.jupiter.api.Assertions.*;

class StringUtils {
    static boolean isPalindrome(String s) {
        String clean = s.toLowerCase().replaceAll("[^a-z0-9]", "");
        String rev   = new StringBuilder(clean).reverse().toString();
        return clean.equals(rev);
    }

    static int stringLength(String s) { return s == null ? 0 : s.length(); }
}

class StringUtilsTest {

    @ParameterizedTest
    @ValueSource(strings = {"racecar", "level", "madam", "aba"})
    void testPalindromes(String word) {
        assertTrue(StringUtils.isPalindrome(word));
    }

    @ParameterizedTest
    @ValueSource(strings = {"hello", "java", "testing"})
    void testNonPalindromes(String word) {
        assertFalse(StringUtils.isPalindrome(word));
    }

    @ParameterizedTest
    @CsvSource({
        "hello, 5",
        "Java,  4",
        "'', 0"
    })
    void testStringLength(String input, int expectedLength) {
        assertEquals(expectedLength, StringUtils.stringLength(input.trim()));
    }
}`
    },
    {
      step: 3,
      title: "Mockito - @Mock and @InjectMocks",
      explanation: "Mockito creates mock objects that simulate dependencies. Use when(mock.method()).thenReturn(value) to stub behavior. Verify interactions with verify(mock).",
      code: `import org.junit.jupiter.api.*;
import org.mockito.*;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

// Service and its dependency
interface UserRepository {
    User findById(int id);
    void save(User user);
}

class UserService {
    private final UserRepository repo;
    UserService(UserRepository repo) { this.repo = repo; }

    String getUserName(int id) {
        User user = repo.findById(id);
        if (user == null) throw new RuntimeException("User not found: " + id);
        return user.getName();
    }

    void createUser(String name) {
        User user = new User(0, name);
        repo.save(user);
    }
}

class UserServiceTest {
    @Mock
    UserRepository mockRepo;

    @InjectMocks
    UserService userService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);  // initializes @Mock, @InjectMocks
    }

    @Test
    void testGetUserName_found() {
        // ARRANGE: stub the mock
        when(mockRepo.findById(1)).thenReturn(new User(1, "Alice"));

        // ACT
        String name = userService.getUserName(1);

        // ASSERT
        assertEquals("Alice", name);
        verify(mockRepo, times(1)).findById(1);  // verify called once
    }

    @Test
    void testGetUserName_notFound() {
        when(mockRepo.findById(99)).thenReturn(null);
        assertThrows(RuntimeException.class, () -> userService.getUserName(99));
    }

    @Test
    void testCreateUser() {
        userService.createUser("Bob");
        // Verify save was called with a User whose name is "Bob"
        verify(mockRepo).save(argThat(u -> u.getName().equals("Bob")));
    }
}`
    }
  ],
  keyTakeaways: [
    "@Test marks a test method; @BeforeEach runs setup before each test; @AfterEach runs cleanup",
    "assertThrows() is the clean way to test that an exception is thrown with the right message",
    "@ParameterizedTest with @CsvSource or @ValueSource eliminates duplicate test methods",
    "Mockito @Mock creates a fake dependency; when().thenReturn() stubs its behavior",
    "@InjectMocks creates the class under test and injects mocks into it automatically"
  ],
  practiceQuestions: [
    mcq("test-q1", "Which annotation creates a mock object in Mockito?",
      ["@Spy", "@Mock", "@InjectMocks", "@Stub"],
      1, "@Mock creates a mock object. @Spy wraps a real object but can spy on calls. @InjectMocks creates the object being tested and injects mocks into it."),
    mcq("test-q2", "How do you verify that a mock method was called exactly twice?",
      ["verify(mock, 2).method()", "verify(mock).method(); verify(mock).method();", "verify(mock, times(2)).method()", "assertCalled(mock, 2)"],
      2, "verify(mock, times(2)).method() verifies the method was called exactly twice. Other options: atLeastOnce(), atMost(n), never()."),
    coding("test-q3", "Write a JUnit 5 test for a BankAccount class with deposit() and withdraw() methods, including a test for overdraft exception.",
      `import org.junit.jupiter.api.*;
import static org.junit.jupiter.api.Assertions.*;

class BankAccountTest {
    BankAccount account;

    @BeforeEach
    void setUp() { account = new BankAccount(100.0); }

    // TODO: testDeposit, testWithdraw, testOverdraftThrows
}`,
      `import org.junit.jupiter.api.*;
import static org.junit.jupiter.api.Assertions.*;

class BankAccount {
    private double balance;
    BankAccount(double initial) { this.balance = initial; }
    void deposit(double amt)  { if (amt <= 0) throw new IllegalArgumentException(); balance += amt; }
    void withdraw(double amt) { if (amt > balance) throw new IllegalStateException("Overdraft"); balance -= amt; }
    double getBalance()       { return balance; }
}

class BankAccountTest {
    BankAccount account;

    @BeforeEach
    void setUp() { account = new BankAccount(100.0); }

    @Test
    void testDeposit() {
        account.deposit(50.0);
        assertEquals(150.0, account.getBalance(), 0.001);
    }

    @Test
    void testWithdraw() {
        account.withdraw(30.0);
        assertEquals(70.0, account.getBalance(), 0.001);
    }

    @Test
    void testOverdraftThrows() {
        assertThrows(IllegalStateException.class, () -> account.withdraw(200.0));
    }

    @Test
    void testNegativeDepositThrows() {
        assertThrows(IllegalArgumentException.class, () -> account.deposit(-10.0));
    }
}`)
  ]
};

/* ── Phase 5: Logging - SLF4J & Log4j ───────────────────────── */
const TOPIC_LOGGING = {
  id: "logging",
  title: "Logging - SLF4J & Log4j",
  courseId: "java-basic",
  section: "phase5",
  prev: "testing",
  next: "build-tools",
  introduction: `Logging is essential for diagnosing production issues. SLF4J (Simple Logging Facade for Java) provides a unified API; Logback or Log4j2 are the implementations. Never use System.out.println in production - use a proper logging framework that supports log levels, file rotation, structured logging, and MDC (Mapped Diagnostic Context) for correlation IDs.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: An Aircraft Black Box",
    body: `System.out.println = shouting status updates during a flight. Useless after the fact.\nLogging framework = the aircraft's black box. Records everything with timestamps and severity.\nLog levels = different colored alert lights: DEBUG (green/info), INFO (blue), WARN (yellow), ERROR (red).\nLog rotation = the black box erases old recordings to make room for new ones.\nMDC = stamping every log entry with the flight number so you can filter just one flight's logs.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "SLF4J + Logback Setup and Log Levels",
      explanation: "Add SLF4J API + Logback dependencies. Get a Logger with LoggerFactory.getLogger(). Use trace/debug/info/warn/error log levels appropriately.",
      code: `// Maven dependencies (pom.xml):
// <dependency>
//   <groupId>ch.qos.logback</groupId>
//   <artifactId>logback-classic</artifactId>
//   <version>1.4.14</version>
// </dependency>
// (logback-classic pulls in slf4j-api automatically)

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class UserService {
    // Best practice: static final logger, named after the class
    private static final Logger log = LoggerFactory.getLogger(UserService.class);

    public void createUser(String name, String email) {
        log.debug("Creating user: name={}, email={}", name, email);
        // NEVER: log.debug("Creating user: " + name + email); // inefficient concat if DEBUG off

        try {
            // ... create user logic ...
            log.info("User created successfully: {}", email);
        } catch (Exception e) {
            log.error("Failed to create user: {}", email, e);  // pass exception as last arg!
            throw e;
        }
    }

    public void processPayment(double amount) {
        if (amount > 10000) {
            log.warn("Large payment detected: {} - flagging for review", amount);
        }
        log.trace("Processing payment: {}", amount);  // very verbose, dev only
    }
}
// Log levels (least to most severe):
// TRACE < DEBUG < INFO < WARN < ERROR
// Set threshold in config: only log at INFO+ in production`
    },
    {
      step: 2,
      title: "Logback Configuration (logback.xml)",
      explanation: "Configure Logback via src/main/resources/logback.xml. Set log levels per package, configure console and file appenders, enable rolling files.",
      code: `<!-- src/main/resources/logback.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<configuration>

  <!-- Console appender with colored output -->
  <appender name="CONSOLE" class="ch.qos.logback.core.ConsoleAppender">
    <encoder>
      <pattern>%d{HH:mm:ss.SSS} [%thread] %-5level %logger{36} - %msg%n</pattern>
    </encoder>
  </appender>

  <!-- Rolling file appender - rotates daily, keeps 30 days -->
  <appender name="FILE" class="ch.qos.logback.core.rolling.RollingFileAppender">
    <file>logs/application.log</file>
    <rollingPolicy class="ch.qos.logback.core.rolling.TimeBasedRollingPolicy">
      <fileNamePattern>logs/application.%d{yyyy-MM-dd}.log.gz</fileNamePattern>
      <maxHistory>30</maxHistory>
      <totalSizeCap>1GB</totalSizeCap>
    </rollingPolicy>
    <encoder>
      <pattern>%d{yyyy-MM-dd HH:mm:ss.SSS} [%thread] %-5level %logger{50} - %msg%n</pattern>
    </encoder>
  </appender>

  <!-- Your app: DEBUG level -->
  <logger name="com.myapp" level="DEBUG" additivity="false">
    <appender-ref ref="CONSOLE" />
    <appender-ref ref="FILE" />
  </logger>

  <!-- Frameworks: INFO only - reduce noise -->
  <logger name="org.springframework" level="INFO" />
  <logger name="org.hibernate"       level="WARN" />

  <!-- Root: WARN for everything else -->
  <root level="WARN">
    <appender-ref ref="CONSOLE" />
  </root>

</configuration>`
    },
    {
      step: 3,
      title: "MDC - Mapped Diagnostic Context",
      explanation: "MDC attaches contextual data (like request ID, user ID) to every log entry within a thread. Essential for tracing a single user's request through microservices.",
      code: `import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.slf4j.MDC;
import java.util.UUID;

public class RequestProcessor {
    private static final Logger log = LoggerFactory.getLogger(RequestProcessor.class);

    public void processRequest(String userId, String action) {
        // Set MDC values for this request's thread
        MDC.put("requestId", UUID.randomUUID().toString().substring(0, 8));
        MDC.put("userId",    userId);

        try {
            log.info("Request started: {}", action);
            doBusinessLogic(action);
            log.info("Request completed: {}", action);
        } catch (Exception e) {
            log.error("Request failed: {}", action, e);
        } finally {
            MDC.clear();  // ALWAYS clear at end of request
        }
    }

    private void doBusinessLogic(String action) {
        log.debug("Processing step 1 for: {}", action);
        log.debug("Processing step 2 for: {}", action);
    }

    // logback.xml pattern with MDC:
    // %d [%X{requestId}] [user:%X{userId}] %-5level %logger - %msg%n
    // Output: 14:23:01 [a1b2c3d4] [user:alice] INFO  Service - Request started: LOGIN
}`
    },
    {
      step: 4,
      title: "Structured Logging - JSON Format",
      explanation: "In production, especially in containerized environments, JSON log output enables easy parsing by log aggregation systems (ELK Stack, Splunk, Datadog).",
      code: `<!-- For JSON logging, add logstash-logback-encoder: -->
<!-- <dependency>
  <groupId>net.logstash.logback</groupId>
  <artifactId>logstash-logback-encoder</artifactId>
  <version>7.4</version>
</dependency> -->

<!-- logback.xml for JSON output: -->
<!--
<appender name="JSON" class="ch.qos.logback.core.ConsoleAppender">
  <encoder class="net.logstash.logback.encoder.LogstashEncoder">
    <includeMdc>true</includeMdc>
  </encoder>
</appender>
-->

// Result: each log line is a JSON object:
// {"@timestamp":"2024-01-15T14:23:01.123Z",
//  "level":"INFO",
//  "logger":"UserService",
//  "message":"User created: alice@example.com",
//  "requestId":"a1b2c3",
//  "userId":"42",
//  "thread":"main"}

// Structured log with extra fields using StructuredArguments:
import static net.logstash.logback.argument.StructuredArguments.*;

public class StructuredLoggingDemo {
    private static final Logger log = LoggerFactory.getLogger(StructuredLoggingDemo.class);

    void logOrder(String orderId, double amount, String status) {
        log.info("Order processed",
            kv("orderId", orderId),
            kv("amount", amount),
            kv("status", status));
        // JSON: {..., "orderId":"ORD-123", "amount":99.99, "status":"COMPLETED"}
    }
}`
    }
  ],
  keyTakeaways: [
    "Use SLF4J API with Logback implementation - the standard in modern Java applications",
    "Use parameterized logging: log.info('User: {}', name) NOT 'User: ' + name (avoids string concat if level off)",
    "Log levels: TRACE/DEBUG for dev, INFO for business events, WARN for anomalies, ERROR for failures",
    "MDC.put()/MDC.clear() attaches per-request context to all log lines - essential for distributed tracing",
    "Always configure rolling file appenders in production to prevent disk space exhaustion"
  ],
  practiceQuestions: [
    mcq("log-q1", "Which is the correct way to log in SLF4J to avoid unnecessary string concatenation?",
      ["log.debug(\"User: \" + name)", "log.debug(\"User: {}\", name)", "log.debug(String.format(\"User: %s\", name))", "System.out.println(\"User: \" + name)"],
      1, "Parameterized logging log.debug('User: {}', name) only constructs the string if DEBUG level is enabled. String concatenation always runs even when the message will be discarded."),
    mcq("log-q2", "What is MDC used for?",
      ["Changing log levels at runtime", "Attaching per-request context data to log entries", "Routing logs to different files", "Masking sensitive data"],
      1, "MDC (Mapped Diagnostic Context) attaches key-value pairs to the current thread's log context. All log statements in that thread automatically include those values - essential for correlating logs across a request."),
    coding("log-q3", "Write a class with an SLF4J logger that logs at DEBUG when entering a method and ERROR with exception when it fails.",
      `import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class PaymentService {
    // TODO: logger, processPayment method with debug entry log and error exception log
}`,
      `import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class PaymentService {
    private static final Logger log = LoggerFactory.getLogger(PaymentService.class);

    public void processPayment(String orderId, double amount) {
        log.debug("Entering processPayment: orderId={}, amount={}", orderId, amount);
        try {
            if (amount <= 0) throw new IllegalArgumentException("Invalid amount: " + amount);
            // ... payment logic ...
            log.info("Payment processed: orderId={}, amount={}", orderId, amount);
        } catch (Exception e) {
            log.error("Payment failed: orderId={}, amount={}", orderId, amount, e);
            throw e;
        }
    }
}`)
  ]
};

/* ── Phase 5: Maven & Gradle ─────────────────────────────────── */
const TOPIC_BUILD_TOOLS = {
  id: "build-tools",
  title: "Maven & Gradle",
  courseId: "java-basic",
  section: "phase5",
  prev: "logging",
  next: "proj-calculator",
  introduction: `Build tools automate compilation, dependency management, testing, packaging, and deployment. Maven uses XML (pom.xml) with convention over configuration. Gradle uses Groovy or Kotlin DSL (build.gradle) and is faster due to incremental builds and a build cache. Both download dependencies from Maven Central and can be extended with plugins.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Car Manufacturing Robot",
    body: `Maven = a strict assembly line robot that follows a fixed sequence of steps (lifecycle phases): fetch parts (download dependencies), check quality (test), assemble (compile), package (JAR), ship (deploy). Every car (project) is built the same way.\n\nGradle = a smarter robot that can skip steps it already did (incremental builds), reuse parts from a warehouse (build cache), and customize the assembly process with scripts (DSL). Much faster for large factories.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Maven pom.xml Structure",
      explanation: "pom.xml (Project Object Model) defines the project. Key sections: coordinates (groupId, artifactId, version), dependencies, build plugins, and properties.",
      code: `<!-- pom.xml - complete example -->
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
                             http://maven.apache.org/xsd/maven-4.0.0.xsd">

  <modelVersion>4.0.0</modelVersion>

  <!-- Project Coordinates - unique identifier -->
  <groupId>com.mycompany</groupId>
  <artifactId>my-app</artifactId>
  <version>1.0.0-SNAPSHOT</version>
  <packaging>jar</packaging>

  <name>My Application</name>

  <!-- Properties - reusable values -->
  <properties>
    <java.version>21</java.version>
    <maven.compiler.source>21</maven.compiler.source>
    <maven.compiler.target>21</maven.compiler.target>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    <junit.version>5.10.1</junit.version>
    <logback.version>1.4.14</logback.version>
  </properties>

  <!-- Dependencies -->
  <dependencies>
    <!-- Runtime dependency -->
    <dependency>
      <groupId>ch.qos.logback</groupId>
      <artifactId>logback-classic</artifactId>
      <version>\${logback.version}</version>
    </dependency>

    <!-- Test-only dependency (scope=test) -->
    <dependency>
      <groupId>org.junit.jupiter</groupId>
      <artifactId>junit-jupiter</artifactId>
      <version>\${junit.version}</version>
      <scope>test</scope>
    </dependency>

    <dependency>
      <groupId>org.mockito</groupId>
      <artifactId>mockito-core</artifactId>
      <version>5.8.0</version>
      <scope>test</scope>
    </dependency>
  </dependencies>

  <build>
    <plugins>
      <!-- Compiler plugin -->
      <plugin>
        <groupId>org.apache.maven.plugins</groupId>
        <artifactId>maven-compiler-plugin</artifactId>
        <version>3.12.1</version>
        <configuration>
          <release>21</release>
        </configuration>
      </plugin>

      <!-- Surefire plugin - runs tests -->
      <plugin>
        <groupId>org.apache.maven.plugins</groupId>
        <artifactId>maven-surefire-plugin</artifactId>
        <version>3.2.3</version>
      </plugin>
    </plugins>
  </build>
</project>`
    },
    {
      step: 2,
      title: "Maven Lifecycle Phases",
      explanation: "Maven's default lifecycle has phases that run in sequence. Running a later phase automatically runs all earlier ones. Common phases: validate, compile, test, package, install, deploy.",
      code: `# Maven lifecycle commands:

mvn validate      # Validate project structure
mvn compile       # Compile source code -> target/classes/
mvn test          # Run tests with Surefire
mvn package       # Create JAR/WAR -> target/my-app-1.0.0.jar
mvn verify        # Run integration tests
mvn install       # Install JAR to local ~/.m2/repository
mvn deploy        # Upload to remote Maven repository

# Useful flags:
mvn clean package              # clean build output first
mvn package -DskipTests        # skip tests (faster)
mvn dependency:tree            # view dependency tree
mvn dependency:resolve         # download all dependencies
mvn versions:display-dependency-updates  # check for newer versions

# Multi-module: run from parent pom
mvn install -pl module-name    # build specific module
mvn install -am                # also build dependencies

# Dependency scopes:
# compile (default) - on all classpaths
# test    - test compile and run only
# provided - compile but not packaged (servlet-api)
# runtime - runtime and test only (JDBC driver)
# system  - local JAR file path`
    },
    {
      step: 3,
      title: "Gradle build.gradle (Groovy DSL)",
      explanation: "Gradle uses build.gradle with Groovy or Kotlin syntax. Faster than Maven due to incremental builds. tasks run in a DAG (directed acyclic graph).",
      code: `// build.gradle (Groovy DSL)
plugins {
    id 'java'
    id 'application'
}

group   = 'com.mycompany'
version = '1.0.0'

java {
    sourceCompatibility = JavaVersion.VERSION_21
    targetCompatibility = JavaVersion.VERSION_21
}

application {
    mainClass = 'com.mycompany.Main'
}

repositories {
    mavenCentral()
}

dependencies {
    // Runtime
    implementation 'ch.qos.logback:logback-classic:1.4.14'

    // Test only
    testImplementation platform('org.junit:junit-bom:5.10.1')
    testImplementation 'org.junit.jupiter:junit-jupiter'
    testImplementation 'org.mockito:mockito-core:5.8.0'
    testRuntimeOnly 'org.junit.platform:junit-platform-launcher'
}

test {
    useJUnitPlatform()  // enable JUnit 5
    testLogging { events "passed", "skipped", "failed" }
}

// Custom task
tasks.register('printVersion') {
    doLast {
        println "Version: " + project.version
    }
}`
    },
    {
      step: 4,
      title: "Gradle Kotlin DSL (build.gradle.kts)",
      explanation: "Modern projects use Kotlin DSL for type-safety and IDE completion. File is build.gradle.kts.",
      code: `// build.gradle.kts (Kotlin DSL)
plugins {
    kotlin("jvm") version "1.9.21"
    application
}

group   = "com.mycompany"
version = "1.0.0"

kotlin { jvmToolchain(21) }

application { mainClass.set("com.mycompany.MainKt") }

repositories { mavenCentral() }

dependencies {
    implementation("ch.qos.logback:logback-classic:1.4.14")
    testImplementation(platform("org.junit:junit-bom:5.10.1"))
    testImplementation("org.junit.jupiter:junit-jupiter")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}

tasks.test {
    useJUnitPlatform()
}

// Common Gradle commands:
// ./gradlew build           - compile + test + JAR
// ./gradlew test            - run tests
// ./gradlew run             - run application
// ./gradlew clean build     - clean then build
// ./gradlew dependencies    - view dependency tree
// ./gradlew tasks           - list all tasks
// ./gradlew --build-cache build  - use build cache (much faster)`
    }
  ],
  keyTakeaways: [
    "Maven uses pom.xml with fixed lifecycle (validate, compile, test, package, install, deploy)",
    "Gradle uses build.gradle with flexible task graph - incremental builds make it faster for large projects",
    "Dependency scopes: compile (default), test, provided, runtime control where deps are available",
    "mvn dependency:tree / ./gradlew dependencies show the full transitive dependency tree",
    "Both tools download from Maven Central - coordinates are groupId:artifactId:version"
  ],
  practiceQuestions: [
    mcq("bt-q1", "Which Maven lifecycle phase creates the JAR file?",
      ["compile", "install", "package", "deploy"],
      2, "The 'package' phase creates the JAR/WAR in the target/ directory. 'install' copies it to the local .m2 repository. 'deploy' uploads to a remote repository."),
    mcq("bt-q2", "Which Maven dependency scope is used for libraries that should only be available during testing?",
      ["compile", "runtime", "provided", "test"],
      3, "The 'test' scope means the dependency is only on the test compile and test runtime classpaths. JUnit and Mockito should always use <scope>test</scope>."),
    coding("bt-q3", "Write a minimal pom.xml for a Java 21 project with JUnit 5 as a test dependency.",
      `<!-- Create a minimal pom.xml with Java 21 and JUnit 5 -->`,
      `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
         http://maven.apache.org/xsd/maven-4.0.0.xsd">

  <modelVersion>4.0.0</modelVersion>
  <groupId>com.example</groupId>
  <artifactId>my-app</artifactId>
  <version>1.0.0</version>

  <properties>
    <maven.compiler.release>21</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  </properties>

  <dependencies>
    <dependency>
      <groupId>org.junit.jupiter</groupId>
      <artifactId>junit-jupiter</artifactId>
      <version>5.10.1</version>
      <scope>test</scope>
    </dependency>
  </dependencies>

  <build>
    <plugins>
      <plugin>
        <groupId>org.apache.maven.plugins</groupId>
        <artifactId>maven-surefire-plugin</artifactId>
        <version>3.2.3</version>
      </plugin>
    </plugins>
  </build>
</project>`)
  ]
};

/* ── Registry and Exports ────────────────────────────────────── */
export const JAVA_ROADMAP_REGISTRY = {
  "java-basic::phase1::io-input":        TOPIC_IO_INPUT,
  "java-basic::phase1::string-programs": TOPIC_STRING_PROGRAMS,
  "java-basic::phase2::constructors":    TOPIC_CONSTRUCTORS,
  "java-basic::phase2::static-final":    TOPIC_STATIC_FINAL,
  "java-basic::phase2::encapsulation":   TOPIC_ENCAPSULATION,
  "java-basic::phase2::inner-classes":   TOPIC_INNER_CLASSES,
  "java-basic::phase2::enums":           TOPIC_ENUMS,
  "java-basic::phase4::modern-java":     TOPIC_MODERN_JAVA,
  "java-basic::phase4::memory":          TOPIC_MEMORY,
  "java-basic::phase4::design-patterns": TOPIC_DESIGN_PATTERNS,
  "java-basic::phase4::solid":           TOPIC_SOLID,
  "java-basic::phase4::networking":      TOPIC_NETWORKING,
  "java-basic::phase4::reflection":      TOPIC_REFLECTION,
  "java-basic::phase5::servlets":        TOPIC_SERVLETS,
  "java-basic::phase5::testing":         TOPIC_TESTING,
  "java-basic::phase5::logging":         TOPIC_LOGGING,
  "java-basic::phase5::build-tools":     TOPIC_BUILD_TOOLS,
};

export function getJavaRoadmapContent(courseId, sectionId, topicId) {
  return JAVA_ROADMAP_REGISTRY[`${courseId}::${sectionId}::${topicId}`] || null;
}
