/* ─────────────────────────────────────────────────────────────
   FULL TOPIC CONTENT  –  DevPath Learning Platform
   Source reference: tpointtech.com (re-structured & enhanced)
   ─────────────────────────────────────────────────────────────
   This file covers Java Basics topics.
   Core/DSA/Spring/SQL topics are in topicsCore.js
   ───────────────────────────────────────────────────────────── */

export { TOPIC_REGISTRY as CORE_REGISTRY, getTopicContent as getCoreTopicContent } from './topicsCore.js';

// ── Shared practice helper ──────────────────────────────────
const mcq = (id, question, options, answer, explanation) => ({
  type: "mcq", id, question, options, answer, explanation,
});
const coding = (id, question, starterCode, sampleSolution) => ({
  type: "coding", id, question, starterCode, sampleSolution,
});

// ═══════════════════════════════════════════════════════════
//  JAVA BASICS
// ═══════════════════════════════════════════════════════════

export const TOPIC_INTRO = {
  id: "intro",
  title: "Introduction to Java",
  courseId: "java-basic",
  section: "basics",
  prev: null,
  next: "setup",

  introduction: `Java is a high-level, class-based, object-oriented programming language designed to have as few implementation dependencies as possible. It was originally developed by James Gosling at Sun Microsystems and released in 1995.

The central idea behind Java is "Write Once, Run Anywhere" (WORA) — meaning compiled Java code can run on all platforms that support Java without recompilation. Today Java powers billions of devices: Android apps, enterprise backend systems, ATM software, space applications, and much more.`,

  realWorldAnalogy: {
    title: "Real-World Analogy: The Universal Power Adapter",
    body: `Imagine you have an electronic device (your Java program).
Different countries have different power sockets (Windows, Linux, Mac).
A universal adapter (JVM) lets your device work everywhere.

Your Java code → Electronic device
JVM            → Universal adapter
Operating System → Power socket type

You write the code once, the JVM handles running it on every platform.`,
  },

  conceptSteps: [
    {
      step: 1,
      title: "Why Java? Key Features",
      explanation: `Java was designed with specific goals that made it revolutionary:
• Simple — Syntax derived from C/C++ but removes complex features (pointers, operator overloading)
• Object-Oriented — Everything is an object; promotes modular, reusable design
• Platform Independent — Bytecode runs on any OS with a JVM
• Secure — No explicit pointer arithmetic; runs inside JVM sandbox
• Robust — Strong type checking, exception handling, automatic garbage collection
• Multithreaded — Built-in support for concurrent programming
• High Performance — JIT compiler optimizes bytecode at runtime`,
      code: `// Java's "Hello, World!" — the simplest Java program
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        System.out.println("Java: Write Once, Run Anywhere!");
    }
}
// Output:
// Hello, World!
// Java: Write Once, Run Anywhere!`,
    },
    {
      step: 2,
      title: "How Java Code Runs",
      explanation: `Java has a unique two-step execution model:

Step 1 — Compilation:
  javac HelloWorld.java  →  HelloWorld.class (bytecode)

Step 2 — Execution:
  java HelloWorld  →  JVM interprets/JIT-compiles bytecode → Machine code

Unlike C/C++ which compiles directly to machine code (platform-specific),
Java compiles to bytecode (platform-neutral), which the JVM then runs on any OS.`,
      code: `/*  Java Execution Pipeline
    ┌──────────────┐    javac     ┌──────────────┐    JVM     ┌──────────────┐
    │  Source Code │  ─────────▶  │   Bytecode   │  ───────▶  │  Machine     │
    │ (.java file) │              │ (.class file) │            │   Output     │
    └──────────────┘              └──────────────┘            └──────────────┘

    Platform-specific             Platform-neutral           Platform-specific
*/

// Compile in terminal:
// javac HelloWorld.java

// Run in terminal:
// java HelloWorld`,
    },
    {
      step: 3,
      title: "JDK vs JRE vs JVM",
      explanation: `Three components that are often confused:

JVM (Java Virtual Machine)
  → Executes bytecode. Runtime environment only. Platform-specific.

JRE (Java Runtime Environment)
  → JVM + standard libraries (java.lang, java.util…).
  → Needed to RUN Java programs. No compiler included.

JDK (Java Development Kit)
  → JRE + compiler (javac) + debugger + tools.
  → Needed to DEVELOP Java programs.

Rule of thumb:
  Just running Java apps? Install JRE.
  Writing Java code?    Install JDK.`,
      code: `// Check your Java version in terminal:
// java -version       → shows JRE version
// javac -version      → shows JDK compiler version

// A typical output:
// java version "21.0.1" 2023-10-17 LTS
// Java(TM) SE Runtime Environment (build 21.0.1+12-LTS)
// Java HotSpot(TM) 64-Bit Server VM (build 21.0.1+12-LTS, mixed mode)`,
    },
  ],

  keyTakeaways: [
    "Java was created by James Gosling at Sun Microsystems in 1995",
    "'Write Once, Run Anywhere' — bytecode runs on any JVM regardless of OS",
    "JDK contains the compiler; JRE contains only the runtime; JVM executes bytecode",
    "Java is object-oriented, secure, robust, and multithreaded by design",
    "Every Java application starts execution from the main() method",
  ],

  practiceQuestions: [
    mcq("intro-q1", "What does JVM stand for?",
      ["Java Virtual Memory", "Java Virtual Machine", "Java Variable Method", "Just Virtual Machine"],
      1, "JVM stands for Java Virtual Machine — the runtime engine that executes Java bytecode."),
    mcq("intro-q2", "Which component do you need to compile Java source code?",
      ["JRE", "JVM", "JDK", "SDK"],
      2, "The JDK (Java Development Kit) includes javac (the compiler). JRE only runs programs, it cannot compile them."),
    mcq("intro-q3", "What is the output of: System.out.println(2 + 3 + \" Java\");",
      ["23 Java", "5 Java", "2 3 Java", "Compiler Error"],
      1, "Operators evaluate left-to-right: 2+3=5 first (both ints), then 5+\" Java\"=\"5 Java\"."),
    coding("intro-c1",
      "Write a Java program that prints your name, age, and your favorite programming language on separate lines.",
      `public class AboutMe {
    public static void main(String[] args) {
        // TODO: Print your name
        // TODO: Print your age
        // TODO: Print your favorite language
    }
}`,
      `public class AboutMe {
    public static void main(String[] args) {
        System.out.println("Name: Alex");
        System.out.println("Age: 22");
        System.out.println("Favorite Language: Java");
    }
}`),
  ],
};

// ── Variables & Data Types ──────────────────────────────────
export const TOPIC_VARIABLES = {
  id: "variables",
  title: "Variables & Data Types",
  courseId: "java-basic",
  section: "basics",
  prev: "setup",
  next: "operators",

  introduction: `A variable is a named memory location that stores a value during program execution. Think of it as a labelled box — the label is the variable name, and the box holds the data.

Every variable in Java must have a declared type. Java has 8 primitive data types (the building blocks) and non-primitive types like String, arrays, and objects.`,

  realWorldAnalogy: {
    title: "Real-World Analogy: Labelled Containers",
    body: `Imagine a kitchen shelf with labelled containers:
• "Sugar" jar holds only sugar (int → only integers)
• "Temperature" thermometer holds decimals (double → decimal numbers)
• "Name tag" holds text (String → text)
• "Light switch" is ON or OFF (boolean → true/false)

Each container has a specific type — you can't pour sugar into a thermometer.
Java's type system works the same way: the type defines what a variable can hold.`,
  },

  conceptSteps: [
    {
      step: 1,
      title: "8 Primitive Data Types",
      explanation: `Java has exactly 8 built-in primitive types:

Type      Size    Range                       Default   Example
──────────────────────────────────────────────────────────────
byte      8-bit   -128 to 127                 0         byte b = 100;
short    16-bit   -32,768 to 32,767           0         short s = 5000;
int      32-bit   -2.1B to 2.1B              0         int i = 100000;
long     64-bit   -9.2Q to 9.2Q             0L         long l = 5000000L;
float    32-bit   ~6-7 decimal digits        0.0f       float f = 3.14f;
double   64-bit   ~15-16 decimal digits      0.0        double d = 3.14159;
char     16-bit   Unicode 0–65,535           \\u0000    char c = 'A';
boolean   1-bit   true or false              false      boolean flag = true;`,
      code: `public class DataTypesDemo {
    public static void main(String[] args) {
        byte   age        = 25;
        short  year       = 2024;
        int    population = 1_400_000_000;  // underscores allowed!
        long   distance   = 9_460_730_472_580_800L;
        float  price      = 9.99f;
        double pi         = 3.141592653589793;
        char   grade      = 'A';
        boolean isJavaFun = true;

        System.out.println("Age: "        + age);
        System.out.println("Year: "       + year);
        System.out.println("Population: " + population);
        System.out.println("Price: "      + price);
        System.out.println("Pi: "         + pi);
        System.out.println("Grade: "      + grade);
        System.out.println("Java fun? "   + isJavaFun);
    }
}`,
    },
    {
      step: 2,
      title: "Three Types of Variables",
      explanation: `Java has three categories of variables based on where they are declared:

1. LOCAL VARIABLES
   → Declared inside a method
   → Exist only while the method runs
   → Must be initialized before use (no default value)
   → Cannot use 'static' keyword

2. INSTANCE VARIABLES
   → Declared inside a class, outside any method
   → Each object gets its own copy
   → Have default values (int→0, boolean→false, String→null)
   → Exist as long as the object exists

3. STATIC (CLASS) VARIABLES
   → Declared with 'static' keyword
   → Shared across ALL objects of the class
   → Only one copy in memory regardless of how many objects exist`,
      code: `public class VariableTypes {
    // 2. INSTANCE VARIABLE — belongs to each object
    String name = "Unknown";
    int age = 0;

    // 3. STATIC VARIABLE — shared across all objects
    static int objectCount = 0;

    VariableTypes(String name, int age) {
        // 1. LOCAL VARIABLE — exists only in this constructor
        String greeting = "Hello, " + name + "!";
        System.out.println(greeting);

        this.name = name;
        this.age  = age;
        objectCount++;
    }

    public static void main(String[] args) {
        VariableTypes p1 = new VariableTypes("Alice", 25);
        VariableTypes p2 = new VariableTypes("Bob",   30);

        System.out.println(p1.name);          // Alice (instance)
        System.out.println(p2.name);          // Bob   (instance)
        System.out.println(VariableTypes.objectCount); // 2 (shared static)
    }
}`,
    },
    {
      step: 3,
      title: "Type Casting",
      explanation: `Sometimes you need to convert a value from one type to another.

WIDENING (Implicit) Casting — smaller → larger — safe, automatic
  byte → short → int → long → float → double

NARROWING (Explicit) Casting — larger → smaller — may lose data, requires (type)`,
      code: `public class TypeCasting {
    public static void main(String[] args) {
        // WIDENING — automatic (no data loss)
        int    intVal    = 9;
        double doubleVal = intVal;   // int → double automatically
        System.out.println(doubleVal); // 9.0

        // NARROWING — must be explicit
        double price    = 9.99;
        int    intPrice = (int) price; // double → int, decimal dropped!
        System.out.println(intPrice);  // 9 (NOT 10!)

        // Char to int (gets Unicode value)
        char   c = 'A';
        int    n = c;
        System.out.println(n);   // 65

        // Int to char
        int    code = 66;
        char   ch   = (char) code;
        System.out.println(ch);  // B
    }
}`,
    },
  ],

  keyTakeaways: [
    "Java has 8 primitive types: byte, short, int, long, float, double, char, boolean",
    "Local variables have no default value and must be initialized before use",
    "Instance variables belong to each object; static variables are shared across all objects",
    "Widening casting is automatic; narrowing casting requires explicit (type) syntax",
    "Use 'L' suffix for long literals and 'f' for float literals",
  ],

  practiceQuestions: [
    mcq("var-q1", "Which data type would you use to store a person's age (0–150)?",
      ["long", "double", "byte", "char"],
      2, "byte ranges from -128 to 127, which covers any realistic age value. It's the most memory-efficient choice."),
    mcq("var-q2", "What is the output of: int x = 5; double y = x; System.out.println(y);",
      ["5", "5.0", "Error", "0.0"],
      1, "Widening conversion from int to double is automatic. 5 becomes 5.0."),
    mcq("var-q3", "What happens when you cast double 9.99 to int?",
      ["Rounds to 10", "Throws exception", "Becomes 9 (truncated)", "Becomes 9.0"],
      2, "Narrowing cast truncates (drops) the decimal part. 9.99 → 9. It does NOT round."),
    coding("var-c1",
      "Declare variables for a student record: name (String), age (int), GPA (double), isEnrolled (boolean). Print each on a new line.",
      `public class StudentRecord {
    public static void main(String[] args) {
        // Declare variables here

        // Print them
    }
}`,
      `public class StudentRecord {
    public static void main(String[] args) {
        String  name       = "Alice";
        int     age        = 20;
        double  gpa        = 3.85;
        boolean isEnrolled = true;

        System.out.println("Name: "       + name);
        System.out.println("Age: "        + age);
        System.out.println("GPA: "        + gpa);
        System.out.println("Enrolled: "   + isEnrolled);
    }
}`),
  ],
};

// ── Operators ───────────────────────────────────────────────
export const TOPIC_OPERATORS = {
  id: "operators",
  title: "Operators",
  courseId: "java-basic",
  section: "basics",
  prev: "variables",
  next: "control-flow",

  introduction: `Operators are special symbols that perform operations on variables and values. Java provides a rich set of operators for arithmetic, comparison, logical decisions, and more. Understanding operators is essential because they form the foundation of all expressions in Java.`,

  realWorldAnalogy: {
    title: "Real-World Analogy: The Calculator",
    body: `Think of a calculator:
• +, -, *, / are arithmetic operators — just like math
• == is like asking "Is this equal?" on a price tag scanner
• && means "this AND that must both be true" — like a lock needing both a key AND a code
• || means "either this OR that" — like a door opening with either a key OR a code card
• ! means NOT — like flipping a switch

Operators let your code make decisions and compute values, just like a calculator does for numbers.`,
  },

  conceptSteps: [
    {
      step: 1,
      title: "Arithmetic & Assignment Operators",
      explanation: `Arithmetic operators perform mathematical calculations.
Assignment operators assign values (with optional operation).`,
      code: `public class ArithmeticDemo {
    public static void main(String[] args) {
        int a = 10, b = 3;

        // Arithmetic operators
        System.out.println(a + b);   // 13  Addition
        System.out.println(a - b);   // 7   Subtraction
        System.out.println(a * b);   // 30  Multiplication
        System.out.println(a / b);   // 3   Division (integer, truncates!)
        System.out.println(a % b);   // 1   Modulus (remainder)

        // Increment / Decrement
        int x = 5;
        System.out.println(x++);    // 5  (post: use THEN increment)
        System.out.println(x);      // 6
        System.out.println(++x);    // 7  (pre: increment THEN use)

        // Compound assignment
        int n = 10;
        n += 5;   // n = n + 5 = 15
        n -= 3;   // n = n - 3 = 12
        n *= 2;   // n = n * 2 = 24
        n /= 4;   // n = n / 4 = 6
        n %= 4;   // n = n % 4 = 2
        System.out.println(n);       // 2
    }
}`,
    },
    {
      step: 2,
      title: "Relational & Logical Operators",
      explanation: `Relational operators compare two values and return boolean (true/false).
Logical operators combine boolean expressions.`,
      code: `public class LogicalDemo {
    public static void main(String[] args) {
        int a = 10, b = 20;

        // Relational operators (return boolean)
        System.out.println(a == b);  // false
        System.out.println(a != b);  // true
        System.out.println(a > b);   // false
        System.out.println(a < b);   // true
        System.out.println(a >= 10); // true
        System.out.println(b <= 20); // true

        // Logical operators
        boolean x = true, y = false;
        System.out.println(x && y);  // false  (AND: both must be true)
        System.out.println(x || y);  // true   (OR: at least one true)
        System.out.println(!x);      // false  (NOT: reverse)

        // Short-circuit evaluation
        int i = 0;
        // If first condition is false, second is NOT evaluated:
        if (a < 5 && (++i > 0)) { }
        System.out.println(i);  // 0 — second part was skipped!
    }
}`,
    },
    {
      step: 3,
      title: "Ternary Operator",
      explanation: `The ternary operator is a compact if-else in one line.
Syntax: condition ? valueIfTrue : valueIfFalse

It's great for simple conditional assignments, but avoid nesting them (hard to read).`,
      code: `public class TernaryDemo {
    public static void main(String[] args) {
        int age = 20;

        // Traditional if-else:
        String result1;
        if (age >= 18) {
            result1 = "Adult";
        } else {
            result1 = "Minor";
        }

        // Same with ternary — one line!
        String result2 = (age >= 18) ? "Adult" : "Minor";

        System.out.println(result1);  // Adult
        System.out.println(result2);  // Adult

        // Finding max of two numbers
        int a = 15, b = 25;
        int max = (a > b) ? a : b;
        System.out.println("Max: " + max);  // Max: 25

        // Absolute value
        int num = -7;
        int abs = (num < 0) ? -num : num;
        System.out.println("Abs: " + abs);  // Abs: 7
    }
}`,
    },
  ],

  keyTakeaways: [
    "% (modulus) gives the remainder — great for even/odd checks: n % 2 == 0",
    "Integer division truncates: 10 / 3 = 3, NOT 3.33",
    "Post-increment (x++) uses value then increments; pre-increment (++x) increments then uses",
    "&& (AND) and || (OR) use short-circuit evaluation for performance",
    "Ternary operator: condition ? trueValue : falseValue — use for simple one-liners",
  ],

  practiceQuestions: [
    mcq("op-q1", "What is the result of 10 % 3?",
      ["3", "1", "0", "3.33"],
      1, "The % operator returns the remainder of division. 10 ÷ 3 = 3 remainder 1."),
    mcq("op-q2", "What does x++ do vs ++x?",
      ["Both increment before use", "x++ increments after use; ++x increments before use", "Both are identical", "x++ decrements"],
      1, "Post-increment (x++) returns the current value then increments. Pre-increment (++x) increments first then returns the new value."),
    mcq("op-q3", "What is: (true && false) || (!false)?",
      ["false", "true", "null", "Error"],
      1, "true && false = false. !false = true. false || true = true."),
    coding("op-c1",
      "Write a program that takes two integers a=15, b=4 and prints: sum, difference, product, quotient, remainder, and whether a is greater than b.",
      `public class OperatorsPractice {
    public static void main(String[] args) {
        int a = 15, b = 4;
        // Print sum, difference, product, quotient, remainder
        // Print whether a > b
    }
}`,
      `public class OperatorsPractice {
    public static void main(String[] args) {
        int a = 15, b = 4;
        System.out.println("Sum: "        + (a + b));
        System.out.println("Difference: " + (a - b));
        System.out.println("Product: "    + (a * b));
        System.out.println("Quotient: "   + (a / b));
        System.out.println("Remainder: "  + (a % b));
        System.out.println("a > b: "      + (a > b));
    }
}`),
  ],
};

// ── Control Flow ────────────────────────────────────────────
export const TOPIC_CONTROL_FLOW = {
  id: "control-flow",
  title: "Control Flow",
  courseId: "java-basic",
  section: "basics",
  prev: "operators",
  next: "loops",

  introduction: `Control flow statements determine the order in which code executes. Without them, Java programs would run top-to-bottom with no decisions. With if/else and switch, your program can make smart choices based on conditions — just like a human decision tree.`,

  realWorldAnalogy: {
    title: "Real-World Analogy: Traffic Lights & Road Signs",
    body: `Imagine driving through a city:
• A traffic light (if/else) — "If green, go. Else if yellow, slow down. Else stop."
• A roundabout exit selector (switch) — "Take exit 1 for Home, exit 2 for Work, exit 3 for Shop."
• A GPS re-routing check (nested if) — "If on highway AND speed > 100, alert driver."

Control flow gives your program a road map with decision points — directing which code runs under which conditions.`,
  },

  conceptSteps: [
    {
      step: 1,
      title: "if, if-else, if-else-if",
      explanation: `The most fundamental decision-making structure.
• if       → runs block only when condition is true
• if-else  → runs one block or the other
• if-else-if → chains multiple conditions`,
      code: `public class IfElseDemo {
    public static void main(String[] args) {
        int marks = 72;

        // if-else-if ladder (grading system)
        if (marks >= 90) {
            System.out.println("Grade: A+ — Outstanding!");
        } else if (marks >= 80) {
            System.out.println("Grade: A — Excellent!");
        } else if (marks >= 70) {
            System.out.println("Grade: B — Good");
        } else if (marks >= 60) {
            System.out.println("Grade: C — Average");
        } else if (marks >= 50) {
            System.out.println("Grade: D — Pass");
        } else {
            System.out.println("Grade: F — Fail");
        }
        // Output: Grade: B — Good

        // Nested if (blood donation eligibility)
        int age    = 22;
        int weight = 60;
        if (age >= 18) {
            if (weight > 50) {
                System.out.println("Eligible to donate blood!");
            } else {
                System.out.println("Weight too low.");
            }
        } else {
            System.out.println("Must be 18+ to donate.");
        }
    }
}`,
    },
    {
      step: 2,
      title: "switch Statement",
      explanation: `Switch is cleaner than a long if-else-if chain when comparing one variable against many exact values.
Java 14+ has the modern "switch expression" with arrows (→) and no fall-through.`,
      code: `public class SwitchDemo {
    public static void main(String[] args) {
        int day = 3;

        // Traditional switch
        switch (day) {
            case 1: System.out.println("Monday");   break;
            case 2: System.out.println("Tuesday");  break;
            case 3: System.out.println("Wednesday");break;
            case 4: System.out.println("Thursday"); break;
            case 5: System.out.println("Friday");   break;
            default: System.out.println("Weekend"); break;
        }
        // Output: Wednesday

        // Modern switch expression (Java 14+) — no break needed!
        String season = "WINTER";
        String desc = switch (season) {
            case "SPRING" -> "Flowers bloom";
            case "SUMMER" -> "Hot and sunny";
            case "AUTUMN" -> "Leaves fall";
            case "WINTER" -> "Cold and snowy";
            default        -> "Unknown season";
        };
        System.out.println(desc);  // Cold and snowy

        // Switch with multiple labels (Java 14+)
        int month = 4;
        int days = switch (month) {
            case 1, 3, 5, 7, 8, 10, 12 -> 31;
            case 4, 6, 9, 11            -> 30;
            case 2                      -> 28;
            default -> throw new IllegalArgumentException("Invalid month");
        };
        System.out.println("Days in month " + month + ": " + days); // 30
    }
}`,
    },
  ],

  keyTakeaways: [
    "if-else-if ladder evaluates top-to-bottom — first true condition wins",
    "Always include a default case in switch to handle unexpected values",
    "Forgetting break in traditional switch causes fall-through (executes next cases too)",
    "Modern switch expressions (Java 14+) use -> and eliminate the need for break",
    "Use switch when comparing one variable against multiple exact constant values",
  ],

  practiceQuestions: [
    mcq("cf-q1", "What happens if you forget 'break' in a switch case?",
      ["Compile error", "Only that case runs", "Falls through to next cases", "Program exits"],
      2, "Without break, execution 'falls through' to the next case and continues until a break or the end of switch."),
    mcq("cf-q2", "Which is best for checking if a number is positive, negative, or zero?",
      ["switch", "if-else-if", "for loop", "while loop"],
      1, "if-else-if is ideal for range/condition checks. switch works best with exact value matching, not ranges."),
    mcq("cf-q3", "What is the output: int x=5; if(x>3){ if(x>10) System.out.print(\"A\"); else System.out.print(\"B\"); }",
      ["A", "B", "AB", "Nothing"],
      1, "x>3 is true (enter outer if). x>10 is false (skip A). Else runs: prints B."),
    coding("cf-c1",
      "Write a program that determines if a year is a leap year. A year is a leap year if: divisible by 4 AND (not divisible by 100 OR divisible by 400).",
      `public class LeapYear {
    public static void main(String[] args) {
        int year = 2024;
        // Check if leap year and print result
    }
}`,
      `public class LeapYear {
    public static void main(String[] args) {
        int year = 2024;
        boolean isLeap = (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0);
        if (isLeap) {
            System.out.println(year + " is a Leap Year");
        } else {
            System.out.println(year + " is NOT a Leap Year");
        }
        // Output: 2024 is a Leap Year
    }
}`),
  ],
};

// ── Loops ───────────────────────────────────────────────────
export const TOPIC_LOOPS = {
  id: "loops",
  title: "Loops",
  courseId: "java-basic",
  section: "basics",
  prev: "control-flow",
  next: "arrays",

  introduction: `Loops allow you to execute a block of code repeatedly without writing it multiple times. Instead of writing System.out.println("Hello") 100 times, you write it once inside a loop that runs 100 times.

Java provides four loop types: for, while, do-while, and the enhanced for-each — each suited for different scenarios.`,

  realWorldAnalogy: {
    title: "Real-World Analogy: Assembly Line Robots",
    body: `Think of a car factory assembly line:
• for loop  → Robot welds exactly 200 cars per shift (fixed count known in advance)
• while loop → Robot works while parts are available (condition-based, unknown count)
• do-while  → Robot makes at least 1 car, then checks if more parts exist (run at least once)
• for-each  → Quality inspector checks each car in today's delivery (iterate over a collection)

The right loop depends on whether you know the count upfront or are checking a condition.`,
  },

  conceptSteps: [
    {
      step: 1,
      title: "for Loop",
      explanation: `Best when you know exactly how many times to loop.
Structure: initialization ; condition ; update
All three parts are optional (but semicolons are required).`,
      code: `public class ForLoopDemo {
    public static void main(String[] args) {
        // Basic for loop — print 1 to 5
        for (int i = 1; i <= 5; i++) {
            System.out.print(i + " ");
        }
        // Output: 1 2 3 4 5

        System.out.println();

        // Count down
        for (int i = 10; i >= 1; i--) {
            System.out.print(i + " ");
        }
        // Output: 10 9 8 7 6 5 4 3 2 1

        System.out.println();

        // Factorial using for loop
        int n = 5, factorial = 1;
        for (int i = 1; i <= n; i++) {
            factorial *= i;  // factorial = factorial * i
        }
        System.out.println("5! = " + factorial);  // 120

        // Nested loops — multiplication table
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= 3; j++) {
                System.out.printf("%4d", i * j);
            }
            System.out.println();
        }
        // Output:
        //    1   2   3
        //    2   4   6
        //    3   6   9
    }
}`,
    },
    {
      step: 2,
      title: "while & do-while Loops",
      explanation: `while  → checks condition BEFORE each iteration (may never run)
do-while → checks condition AFTER each iteration (runs at least once)`,
      code: `public class WhileLoopDemo {
    public static void main(String[] args) {
        // while loop — print powers of 2 while < 100
        int power = 1;
        while (power < 100) {
            System.out.print(power + " ");
            power *= 2;
        }
        // Output: 1 2 4 8 16 32 64
        System.out.println();

        // while — user input simulation (sum until 0)
        int[] inputs = {5, 3, 8, 0};  // simulating user input
        int idx = 0, sum = 0;
        while (inputs[idx] != 0) {
            sum += inputs[idx];
            idx++;
        }
        System.out.println("Sum: " + sum);  // Sum: 16

        // do-while — runs at LEAST once
        int num = 100;
        do {
            System.out.println("Value: " + num);  // prints even though condition is false
            num++;
        } while (num < 5);  // false from start, but body ran once!
        // Output: Value: 100

        // do-while — menu simulation
        int choice;
        int attempt = 0;
        do {
            attempt++;
            choice = (attempt == 1) ? 0 : 1;  // first time invalid, second valid
            System.out.println("Menu shown, choice: " + choice);
        } while (choice != 1);
    }
}`,
    },
    {
      step: 3,
      title: "for-each Loop & break/continue",
      explanation: `for-each (enhanced for) iterates over arrays and collections cleanly — no index needed.
break  → immediately exits the loop
continue → skips current iteration, moves to next`,
      code: `public class ForEachDemo {
    public static void main(String[] args) {
        // for-each over array
        String[] languages = {"Java", "Python", "Go", "Rust", "Kotlin"};
        for (String lang : languages) {
            System.out.println("Language: " + lang);
        }

        // break — exit when found
        int[] numbers = {2, 5, 8, 3, 7, 1, 9};
        int target = 3;
        for (int num : numbers) {
            if (num == target) {
                System.out.println("Found " + target + "!");
                break;  // stop searching
            }
        }

        // continue — skip even numbers
        System.out.print("Odd numbers: ");
        for (int i = 1; i <= 10; i++) {
            if (i % 2 == 0) continue;  // skip evens
            System.out.print(i + " ");
        }
        // Output: Odd numbers: 1 3 5 7 9
    }
}`,
    },
  ],

  keyTakeaways: [
    "for loop: use when iteration count is known upfront",
    "while loop: use when condition-based, iteration count unknown",
    "do-while: use when body must execute at least once (e.g., menus)",
    "for-each: cleanest way to iterate over arrays and collections",
    "break exits the loop; continue skips to the next iteration",
  ],

  practiceQuestions: [
    mcq("loop-q1", "What is the difference between while and do-while?",
      ["No difference", "while checks condition before; do-while checks after (runs at least once)", "do-while is faster", "while can't use break"],
      1, "do-while always executes its body at least once because the condition check is at the bottom."),
    mcq("loop-q2", "What does 'continue' do inside a loop?",
      ["Exits the loop", "Restarts the entire program", "Skips to the next iteration", "Pauses execution"],
      2, "continue skips the rest of the current iteration's body and jumps to the next iteration's condition check."),
    mcq("loop-q3", "What is the output of: for(int i=0;i<3;i++){ System.out.print(i+\" \"); }",
      ["1 2 3", "0 1 2", "0 1 2 3", "1 2 3 4"],
      1, "i starts at 0, runs while i<3, so prints 0, 1, 2 then stops when i becomes 3."),
    coding("loop-c1",
      "Write a program that prints the Fibonacci series up to n=10 terms: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34",
      `public class Fibonacci {
    public static void main(String[] args) {
        int n = 10;
        // Print first n Fibonacci numbers
    }
}`,
      `public class Fibonacci {
    public static void main(String[] args) {
        int n = 10;
        int a = 0, b = 1;
        System.out.print(a + " " + b + " ");
        for (int i = 2; i < n; i++) {
            int c = a + b;
            System.out.print(c + " ");
            a = b;
            b = c;
        }
        // Output: 0 1 1 2 3 5 8 13 21 34
    }
}`),
  ],
};

// ── Arrays ──────────────────────────────────────────────────
export const TOPIC_ARRAYS = {
  id: "arrays",
  title: "Arrays",
  courseId: "java-basic",
  section: "basics",
  prev: "loops",
  next: "strings",

  introduction: `An array is a fixed-size, ordered collection of elements of the same type stored in contiguous memory locations. Arrays are the foundation of data storage in Java — and understanding them is essential before moving to advanced data structures.

Key fact: Arrays in Java are objects, meaning they are created with 'new' and live on the heap.`,

  realWorldAnalogy: {
    title: "Real-World Analogy: Apartment Building",
    body: `An array is like an apartment building:
• The building has a fixed number of floors (fixed array size)
• Each floor (element) holds exactly one family (one value)
• Every floor is numbered starting from 0 (zero-based indexing)
• To visit apartment 3, you go to floor index 2 (0-indexed!)
• All floors house the same type (all residential — same data type)

You can't add a new floor after the building is built (arrays are fixed size).
For that, you'd need ArrayList — the "expandable building."`,
  },

  conceptSteps: [
    {
      step: 1,
      title: "Declaring, Creating & Initializing Arrays",
      explanation: `Three ways to declare an array:
  int[] arr;      // preferred style
  int []arr;      // valid
  int arr[];      // C-style, avoid

Two ways to create:
  1. new keyword: int[] arr = new int[5];   (default values: 0/false/null)
  2. Literal:     int[] arr = {10, 20, 30}; (size inferred automatically)`,
      code: `public class ArrayBasics {
    public static void main(String[] args) {
        // Method 1: new keyword (elements default to 0)
        int[] scores = new int[5];
        scores[0] = 95;
        scores[1] = 87;
        scores[2] = 76;
        scores[3] = 92;
        scores[4] = 88;

        // Method 2: array literal
        String[] days = {"Mon", "Tue", "Wed", "Thu", "Fri"};

        // Access elements
        System.out.println("First score: " + scores[0]);  // 95
        System.out.println("Last day: "    + days[4]);    // Fri

        // Array length
        System.out.println("Length: " + scores.length);   // 5

        // Iterate with for
        int sum = 0;
        for (int i = 0; i < scores.length; i++) {
            sum += scores[i];
        }
        System.out.println("Sum: " + sum);        // 438
        System.out.println("Avg: " + sum / scores.length); // 87

        // Iterate with for-each (cleaner)
        for (String day : days) {
            System.out.print(day + " ");
        }
        // Mon Tue Wed Thu Fri
    }
}`,
    },
    {
      step: 2,
      title: "2D Arrays & Common Operations",
      explanation: `A 2D array is an array of arrays — like a table with rows and columns.
Perfect for matrices, grids, game boards, and spreadsheet-like data.`,
      code: `import java.util.Arrays;

public class Array2D {
    public static void main(String[] args) {
        // 2D array — 3 rows, 4 columns
        int[][] matrix = {
            {1, 2, 3, 4},
            {5, 6, 7, 8},
            {9, 10,11,12}
        };

        // Access: [row][column]
        System.out.println(matrix[1][2]);  // 7

        // Print entire matrix
        for (int[] row : matrix) {
            for (int val : row) {
                System.out.printf("%4d", val);
            }
            System.out.println();
        }

        // Useful array utilities
        int[] nums = {5, 2, 8, 1, 9, 3};

        Arrays.sort(nums);                        // sort in place
        System.out.println(Arrays.toString(nums)); // [1, 2, 3, 5, 8, 9]

        int idx = Arrays.binarySearch(nums, 5);    // binary search (sorted array)
        System.out.println("Index of 5: " + idx);  // 3

        int[] copy = Arrays.copyOf(nums, 4);        // copy first 4 elements
        System.out.println(Arrays.toString(copy));  // [1, 2, 3, 5]

        // ArrayIndexOutOfBoundsException — most common array error!
        try {
            System.out.println(nums[10]); // index 10 doesn't exist!
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}`,
    },
  ],

  keyTakeaways: [
    "Arrays are zero-indexed — first element is at index 0, last at index length-1",
    "Array size is fixed at creation — use ArrayList for dynamic sizing",
    "Accessing an index outside 0 to length-1 throws ArrayIndexOutOfBoundsException",
    "Arrays.sort(), Arrays.toString(), Arrays.copyOf() are your best utility friends",
    "2D arrays are declared as int[][] and accessed as array[row][column]",
  ],

  practiceQuestions: [
    mcq("arr-q1", "What is the index of the last element in an array of size 10?",
      ["10", "9", "0", "11"],
      1, "Arrays are zero-indexed. Size 10 means valid indices are 0-9. Last index = size - 1 = 9."),
    mcq("arr-q2", "What is the default value of an int array element in Java?",
      ["null", "-1", "0", "undefined"],
      2, "Numeric array elements default to 0. Boolean defaults to false. Object references default to null."),
    mcq("arr-q3", "Which exception is thrown when accessing arr[15] if arr has size 10?",
      ["NullPointerException", "IndexOutOfBoundsException", "ArrayIndexOutOfBoundsException", "IllegalArgumentException"],
      2, "Java throws ArrayIndexOutOfBoundsException when accessing an array with an invalid index."),
    coding("arr-c1",
      "Find the maximum and minimum values in an array {3, 7, 1, 9, 4, 6, 2} without using Arrays.sort().",
      `public class MinMax {
    public static void main(String[] args) {
        int[] arr = {3, 7, 1, 9, 4, 6, 2};
        // Find max and min
    }
}`,
      `public class MinMax {
    public static void main(String[] args) {
        int[] arr = {3, 7, 1, 9, 4, 6, 2};
        int max = arr[0], min = arr[0];
        for (int num : arr) {
            if (num > max) max = num;
            if (num < min) min = num;
        }
        System.out.println("Max: " + max);  // Max: 9
        System.out.println("Min: " + min);  // Min: 1
    }
}`),
  ],
};

// ── Strings ─────────────────────────────────────────────────
export const TOPIC_STRINGS = {
  id: "strings",
  title: "Strings",
  courseId: "java-basic",
  section: "basics",
  prev: "arrays",
  next: "jvm",

  introduction: `String is one of the most-used types in Java. A String represents a sequence of characters and is an object of the java.lang.String class.

The most important thing to know: Strings in Java are IMMUTABLE — once created, their value cannot be changed. Any operation that appears to modify a string actually creates a new String object.`,

  realWorldAnalogy: {
    title: "Real-World Analogy: Marble Engraving",
    body: `Imagine text engraved on marble:
• Once engraved, you can't change it (immutable)
• To "change" it, you engrave a new piece of marble with the new text
• The old marble still exists unchanged in memory until cleaned up (garbage collected)
• String pool = a shared gallery — if the same text already exists, point to the same marble

StringBuilder = a whiteboard — you can write, erase, and modify as needed, much more efficiently for frequent changes.`,
  },

  conceptSteps: [
    {
      step: 1,
      title: "Creating Strings & String Pool",
      explanation: `Two ways to create strings — they behave differently:
1. String literal → stored in the String Pool (shared, efficient)
2. new String() → always creates a new object on heap (avoid unless necessary)

== compares references (addresses); equals() compares actual content.`,
      code: `public class StringCreation {
    public static void main(String[] args) {
        // String literal → stored in String Pool
        String s1 = "Hello";
        String s2 = "Hello";  // reuses same object from pool!

        // new keyword → new heap object every time
        String s3 = new String("Hello");
        String s4 = new String("Hello");

        // == compares REFERENCES (memory addresses)
        System.out.println(s1 == s2);     // true  (same pool object)
        System.out.println(s3 == s4);     // false (different heap objects)
        System.out.println(s1 == s3);     // false (pool vs heap)

        // .equals() compares CONTENT (always use this!)
        System.out.println(s1.equals(s2));     // true
        System.out.println(s1.equals(s3));     // true
        System.out.println(s3.equals(s4));     // true

        // String length
        System.out.println(s1.length());  // 5

        // Strings are immutable!
        String str = "Java";
        str.toUpperCase();                // creates NEW string — original unchanged
        System.out.println(str);          // still "Java"
        str = str.toUpperCase();          // NOW we capture the new string
        System.out.println(str);          // "JAVA"
    }
}`,
    },
    {
      step: 2,
      title: "Essential String Methods",
      explanation: `Java's String class comes packed with 60+ methods. Here are the most essential ones every developer uses daily.`,
      code: `public class StringMethods {
    public static void main(String[] args) {
        String s = "  Hello, Java World!  ";

        System.out.println(s.trim());               // "Hello, Java World!" (removes spaces)
        System.out.println(s.trim().toLowerCase()); // "hello, java world!"
        System.out.println(s.trim().toUpperCase()); // "HELLO, JAVA WORLD!"

        String clean = s.trim();
        System.out.println(clean.length());         // 19
        System.out.println(clean.charAt(0));        // H
        System.out.println(clean.indexOf("Java"));  // 7  (position of "Java")
        System.out.println(clean.contains("World"));// true
        System.out.println(clean.startsWith("Hello")); // true
        System.out.println(clean.endsWith("!"));       // true

        // Substring (start inclusive, end exclusive)
        System.out.println(clean.substring(7));      // "Java World!"
        System.out.println(clean.substring(7, 11));  // "Java"

        // Replace
        System.out.println(clean.replace("Java", "Python")); // "Hello, Python World!"

        // Split
        String csv = "Alice,Bob,Charlie,Dave";
        String[] names = csv.split(",");
        for (String name : names) {
            System.out.println(name);
        }
        // Alice  Bob  Charlie  Dave

        // String.format (like printf)
        String formatted = String.format("Name: %-10s Age: %3d", "Alice", 25);
        System.out.println(formatted);  // "Name: Alice      Age:  25"
    }
}`,
    },
    {
      step: 3,
      title: "StringBuilder — Mutable Strings",
      explanation: `For heavy string manipulation (especially in loops), use StringBuilder.
Each String concatenation with + creates a new object. StringBuilder modifies in-place — much faster for many operations.`,
      code: `public class StringBuilderDemo {
    public static void main(String[] args) {
        // BAD — creates 1000 String objects!
        // String result = "";
        // for (int i = 0; i < 1000; i++) result += i;

        // GOOD — StringBuilder modifies in-place
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 5; i++) {
            sb.append(i);
            if (i < 5) sb.append(", ");
        }
        System.out.println(sb.toString());  // 1, 2, 3, 4, 5

        // StringBuilder methods
        StringBuilder s = new StringBuilder("Hello");
        s.append(" World");           // Hello World
        s.insert(5, ",");             // Hello, World
        s.replace(7, 12, "Java");     // Hello, Java
        s.delete(5, 7);               // Hello Java
        s.reverse();                  // avaJ olleH

        System.out.println(s);        // avaJ olleH

        // String → int conversion
        String num = "42";
        int parsed = Integer.parseInt(num);
        System.out.println(parsed + 8);  // 50

        // int → String conversion
        int n = 100;
        String str = String.valueOf(n);
        System.out.println("Number is: " + str);
    }
}`,
    },
  ],

  keyTakeaways: [
    "Strings are immutable — operations create new String objects, not modify existing ones",
    "Always use .equals() to compare string content, never ==",
    "String Pool: literals are shared; new String() always creates a separate heap object",
    "Use StringBuilder for heavy/looped string manipulation — it's far more efficient",
    "Integer.parseInt() converts String→int; String.valueOf() converts int→String",
  ],

  practiceQuestions: [
    mcq("str-q1", "Why should you use .equals() instead of == to compare Strings?",
      ["equals() is faster", "== compares references (memory address), equals() compares content", "== doesn't work for Strings", "No difference"],
      1, "== checks if two variables point to the same object in memory. equals() checks if the actual character content is the same. Always use equals() for content comparison."),
    mcq("str-q2", "What does String immutability mean?",
      ["Strings cannot be assigned to variables", "String content cannot be changed after creation", "Strings cannot be compared", "Strings are always uppercase"],
      1, "Once a String object is created, its character sequence cannot be modified. Methods like toUpperCase() return a new String."),
    mcq("str-q3", "Which class should you use for frequent string modifications in a loop?",
      ["String", "StringPool", "StringBuilder", "StringArray"],
      2, "StringBuilder is mutable and modifies in-place, making it much more efficient than String concatenation in loops."),
    coding("str-c1",
      "Write a program to count how many vowels are in a given string (case insensitive). Input: 'Hello World', Expected output: 3",
      `public class CountVowels {
    public static void main(String[] args) {
        String text = "Hello World";
        // Count vowels (a,e,i,o,u) case-insensitive
    }
}`,
      `public class CountVowels {
    public static void main(String[] args) {
        String text  = "Hello World";
        String lower = text.toLowerCase();
        int count = 0;
        for (char c : lower.toCharArray()) {
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                count++;
            }
        }
        System.out.println("Vowels: " + count);  // Vowels: 3
    }
}`),
  ],
};

// ── Basics Topic Registry ─────────────────────────────────────
export const BASICS_REGISTRY = {
  "java-basic::basics::intro":        TOPIC_INTRO,
  "java-basic::basics::variables":    TOPIC_VARIABLES,
  "java-basic::basics::operators":    TOPIC_OPERATORS,
  "java-basic::basics::control-flow": TOPIC_CONTROL_FLOW,
  "java-basic::basics::loops":        TOPIC_LOOPS,
  "java-basic::basics::arrays":       TOPIC_ARRAYS,
  "java-basic::basics::strings":      TOPIC_STRINGS,
};

export function getBasicTopicContent(courseId, sectionId, topicId) {
  return BASICS_REGISTRY[`${courseId}::${sectionId}::${topicId}`] || null;
}
