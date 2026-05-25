// topicsBasicJava_part1.js — Topics 1-12 for java-basics course

const mcq = (id, question, options, answer, explanation) => ({ type: "mcq", id, question, options, answer, explanation });
const coding = (id, question, starterCode, sampleSolution) => ({ type: "coding", id, question, starterCode, sampleSolution });

// ─────────────────────────────────────────────
// 1. TOPIC_INTRO
// ─────────────────────────────────────────────
const TOPIC_INTRO = {
  id: "intro",
  title: "Introduction to Java",
  courseId: "java-basics",
  section: "getting-started",
  prev: null,
  next: "setup",
  introduction:
    "Java is a high-level, object-oriented, platform-independent programming language created by James Gosling at Sun Microsystems in 1995. Its philosophy of 'Write Once, Run Anywhere' (WORA) means compiled Java code (bytecode) can run on any device that has a Java Virtual Machine (JVM). Java powers Android apps, enterprise backends, financial systems, and big data tools like Hadoop and Spark. The JDK (Java Development Kit) includes the compiler and JRE; the JRE (Java Runtime Environment) includes the JVM and standard libraries; the JVM executes the bytecode on the host OS.",
  realWorldAnalogy: {
    title: "The Universal Translator",
    body: "Imagine you write a letter in a special encoded language. Any post office in the world (JVM) can decode and deliver it to any recipient (OS/hardware). You write the letter once — the post offices handle the rest.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "What is Java?",
      explanation:
        "Java is an object-oriented, platform-independent, robust, secure, and multithreaded language. It was designed to have as few implementation dependencies as possible. The WORA principle means bytecode compiled on one platform runs on any platform with a JVM — Windows, macOS, Linux, or embedded systems.",
      code: `// HelloWorld.java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}

// Compile:
//   javac HelloWorld.java
// Run:
//   java HelloWorld
// Output:
//   Hello, World!`,
    },
    {
      step: 2,
      title: "JDK vs JRE vs JVM",
      explanation:
        "The JDK (Java Development Kit) is the full package for developers — it contains the compiler (javac), the JRE, and development tools. The JRE (Java Runtime Environment) is what end-users need to run Java programs — it contains the JVM and standard class libraries. The JVM (Java Virtual Machine) is the engine that loads, verifies, and executes bytecode on the host operating system.",
      code: `/*
  ┌──────────────────────────────────────────┐
  │  JDK  (Java Development Kit)             │
  │  ┌────────────────────────────────────┐  │
  │  │  JRE  (Java Runtime Environment)   │  │
  │  │  ┌──────────────────────────────┐  │  │
  │  │  │  JVM (Java Virtual Machine)  │  │  │
  │  │  │  - Class Loader              │  │  │
  │  │  │  - Bytecode Verifier         │  │  │
  │  │  │  - Execution Engine (JIT)    │  │  │
  │  │  └──────────────────────────────┘  │  │
  │  │  + Standard Libraries (java.*)     │  │
  │  └────────────────────────────────────┘  │
  │  + javac compiler, javadoc, jdb, jar     │
  └──────────────────────────────────────────┘
*/`,
    },
    {
      step: 3,
      title: "Java Program Structure",
      explanation:
        "Every Java program consists of at least one class. Execution starts from the main method, which must have the exact signature: public static void main(String[] args). The class name must match the filename. Statements end with semicolons, and code blocks are wrapped in curly braces.",
      code: `// File: HelloWorld.java
public class HelloWorld {          // class name matches filename

    // main method — entry point of every Java application
    public static void main(String[] args) {
        // 'public'  — accessible from anywhere
        // 'static'  — belongs to class, not an instance
        // 'void'    — returns nothing
        // 'main'    — JVM looks for this name
        // String[]  — command-line arguments

        System.out.println("Hello, World!"); // statement ends with ;
    }
}`,
    },
    {
      step: 4,
      title: "Compile and Run Cycle",
      explanation:
        "Java source code (.java) is compiled by javac into platform-independent bytecode (.class). The JVM then interprets (and JIT-compiles) the bytecode at runtime. This two-step process is what enables the WORA promise.",
      code: `// Step 1: Write source code
// File: HelloWorld.java

// Step 2: Compile — generates HelloWorld.class (bytecode)
//   javac HelloWorld.java

// Step 3: Run — JVM loads and executes the bytecode
//   java HelloWorld

// Verify your Java version:
//   java -version
//   javac -version

// Output after running:
//   Hello, World!`,
    },
  ],
  keyTakeaways: [
    "Java was created in 1995 by James Gosling at Sun Microsystems and is now maintained by Oracle.",
    "WORA (Write Once, Run Anywhere) is possible because Java compiles to bytecode, not native machine code.",
    "The JVM executes bytecode; the JRE contains the JVM + libraries; the JDK contains the JRE + development tools.",
    "Java is object-oriented, strongly typed, robust (memory management, exception handling), and multithreaded.",
    "Java programs must have a class with a main method as the entry point for execution.",
  ],
  practiceQuestions: [
    mcq(
      "intro-mcq-1",
      "Which component of the Java ecosystem is responsible for executing bytecode?",
      ["JDK", "JRE", "JVM", "javac"],
      "JVM",
      "The JVM (Java Virtual Machine) is the engine that loads and executes bytecode. The JDK is the full developer toolkit, the JRE is the runtime environment, and javac is just the compiler."
    ),
    mcq(
      "intro-mcq-2",
      "What does 'WORA' stand for in the context of Java?",
      ["Write Once, Run Anywhere", "Write Often, Run Always", "Write Once, Refactor Anywhere", "Write Online, Run Asynchronously"],
      "Write Once, Run Anywhere",
      "WORA stands for Write Once, Run Anywhere — Java code compiled to bytecode can run on any platform that has a JVM installed."
    ),
    mcq(
      "intro-mcq-3",
      "Which file extension does the Java compiler (javac) produce?",
      [".java", ".class", ".jar", ".exe"],
      ".class",
      "The javac compiler reads .java source files and produces .class files containing platform-independent bytecode."
    ),
    coding(
      "intro-coding-1",
      "Write a Java program that prints your name and the current year on separate lines.",
      `public class AboutMe {
    public static void main(String[] args) {
        // Print your name
        // Print the current year
    }
}`,
      `public class AboutMe {
    public static void main(String[] args) {
        System.out.println("Vandana Chippa");
        System.out.println("2026");
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 2. TOPIC_SETUP
// ─────────────────────────────────────────────
const TOPIC_SETUP = {
  id: "setup",
  title: "Setting Up Java Environment",
  courseId: "java-basics",
  section: "getting-started",
  prev: "intro",
  next: "syntax",
  introduction:
    "Before writing Java programs, you need to install the Java Development Kit (JDK). JDK 21 is the current LTS version and is recommended for new projects. After installation, you configure JAVA_HOME and PATH environment variables so the terminal can find `java` and `javac` commands from any directory. Modern IDEs like IntelliJ IDEA, VS Code, and Eclipse provide syntax highlighting, autocomplete, and integrated debugging to make development faster. Choosing the right IDE can significantly boost your productivity as a Java developer.",
  realWorldAnalogy: {
    title: "Setting Up a Workshop",
    body: "Before a carpenter starts building, they set up their workshop: install tools (JDK), organize them on the workbench (environment variables), and choose the right tool chest (IDE). Once the workshop is ready, building anything becomes systematic.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Install JDK 21",
      explanation:
        "Download JDK 21 from Oracle (oracle.com/java) or the open-source build from adoptium.net (Eclipse Temurin). After installation, verify it worked by opening a terminal and running the version commands. The version output confirms the JVM and compiler are correctly installed.",
      code: `// After installing JDK 21, open Terminal / Command Prompt:

// Check JVM version:
//   java -version
// Expected output:
//   java version "21.0.2" 2024-01-16 LTS
//   Java(TM) SE Runtime Environment (build 21.0.2+13-LTS-58)
//   Java HotSpot(TM) 64-Bit Server VM (build 21.0.2+13-LTS-58, mixed mode)

// Check compiler version:
//   javac -version
// Expected output:
//   javac 21.0.2`,
    },
    {
      step: 2,
      title: "Environment Variables",
      explanation:
        "JAVA_HOME tells build tools and IDEs where Java is installed. Adding the JDK's bin directory to PATH lets you run java and javac from any terminal location. These settings are persistent once configured in your OS.",
      code: `// Windows (Command Prompt — run as Administrator):
//   set JAVA_HOME=C:\\Program Files\\Java\\jdk-21
//   set PATH=%JAVA_HOME%\\bin;%PATH%
// For persistence, set them in System Properties → Environment Variables

// macOS / Linux (add to ~/.zshrc or ~/.bashrc):
//   export JAVA_HOME=$(/usr/libexec/java_home)   // macOS
//   export JAVA_HOME=/usr/lib/jvm/java-21-openjdk // Linux
//   export PATH=$JAVA_HOME/bin:$PATH

// Verify:
//   echo $JAVA_HOME           // Mac/Linux
//   echo %JAVA_HOME%          // Windows`,
    },
    {
      step: 3,
      title: "Choose an IDE",
      explanation:
        "IntelliJ IDEA Community Edition is the best free IDE for Java — it has smart code completion, refactoring tools, and integrated testing. VS Code with the 'Extension Pack for Java' is lightweight and great for beginners. Eclipse is widely used in enterprise environments. All three support creating, running, and debugging Java projects.",
      code: `// IntelliJ IDEA — Create first project:
// 1. Open IntelliJ IDEA → "New Project"
// 2. Select "Java" → JDK: 21
// 3. Project name: HelloWorld
// 4. Right-click src → New → Java Class → HelloWorld
// 5. Type the code below and press the green ▶ Run button

// VS Code — Install extensions:
// 1. Open Extensions (Ctrl+Shift+X)
// 2. Search "Extension Pack for Java" by Microsoft → Install
// 3. Open a folder → Create HelloWorld.java`,
    },
    {
      step: 4,
      title: "Your First Program",
      explanation:
        "Once your environment is set up, create a file named HelloWorld.java. The filename must exactly match the public class name, including capitalisation. Every Java program starts execution from the main method.",
      code: `// File: HelloWorld.java
// public  — class is accessible from anywhere
// class   — keyword to define a class
// HelloWorld — class name must match filename

public class HelloWorld {

    // Entry point of the program
    // public  — JVM must access it from outside
    // static  — JVM calls it without creating an object
    // void    — returns nothing
    // main    — the name JVM looks for
    // String[] args — command-line arguments (can be empty)
    public static void main(String[] args) {

        // System.out is the standard output stream
        // println prints the message and moves to a new line
        System.out.println("Hello, World!");
    }
}

// Compile:  javac HelloWorld.java
// Run:      java HelloWorld
// Output:   Hello, World!`,
    },
  ],
  keyTakeaways: [
    "JDK 21 is the current LTS version; always install the JDK (not just JRE) for development.",
    "JAVA_HOME and PATH environment variables must be set so the terminal can find java and javac.",
    "IntelliJ IDEA Community is the recommended IDE for Java beginners due to its smart completion and debugging tools.",
    "The Java source filename must exactly match the public class name (case-sensitive).",
  ],
  practiceQuestions: [
    mcq(
      "setup-mcq-1",
      "Which environment variable should point to your JDK installation directory?",
      ["JAVA_PATH", "JAVA_HOME", "JDK_ROOT", "JAVA_DIR"],
      "JAVA_HOME",
      "JAVA_HOME is the standard environment variable that points to the JDK installation directory. Build tools like Maven and Gradle use JAVA_HOME to locate the JDK."
    ),
    mcq(
      "setup-mcq-2",
      "What must be true about a Java source file name and the public class it contains?",
      [
        "The file name can be anything",
        "The file name must match the public class name exactly (case-sensitive)",
        "The file name must be all lowercase",
        "The file name must end with Main.java",
      ],
      "The file name must match the public class name exactly (case-sensitive)",
      "Java requires the source file name to exactly match the public class name including capitalisation. HelloWorld.java must contain public class HelloWorld."
    ),
    coding(
      "setup-coding-1",
      "Write a Java program that prints 'Welcome to Java!' and today's date using java.time.LocalDate.",
      `import java.time.LocalDate;

public class WelcomeJava {
    public static void main(String[] args) {
        // Print welcome message
        // Print today's date using LocalDate.now()
    }
}`,
      `import java.time.LocalDate;

public class WelcomeJava {
    public static void main(String[] args) {
        System.out.println("Welcome to Java!");
        System.out.println("Today's date: " + LocalDate.now());
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 3. TOPIC_SYNTAX
// ─────────────────────────────────────────────
const TOPIC_SYNTAX = {
  id: "syntax",
  title: "Basic Syntax",
  courseId: "java-basics",
  section: "language-basics",
  prev: "setup",
  next: "io",
  introduction:
    "Java syntax defines the rules for writing valid Java programs. Every Java program must have at least one class, and execution begins from the main method. Java is case-sensitive, uses semicolons to end statements, and employs braces for code blocks. Understanding primitive data types, variables, type casting, and operators forms the foundation for all Java programming.",
  realWorldAnalogy: {
    title: "Grammar Rules of a Language",
    body: "Just as English has grammar — nouns, verbs, punctuation — Java has syntax: classes (paragraphs), methods (sentences), statements ending with ; (period). Breaking syntax rules causes compile errors just like breaking grammar rules makes sentences incomprehensible.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Class Structure and Comments",
      explanation:
        "A Java file contains a class declaration. Inside the class, methods contain statements. Java supports three comment styles: single-line (//) for brief notes, multi-line (/* */) for longer explanations, and Javadoc (/** */) for generating API documentation.",
      code: `/**
 * Javadoc comment — used to generate HTML documentation.
 * @author  Your Name
 * @version 1.0
 */
public class SyntaxDemo {

    /* Multi-line comment:
       Used for longer explanations
       spanning multiple lines.      */

    public static void main(String[] args) {
        // Single-line comment — quick note on this line
        System.out.println("Learning Java syntax!");
    }
}`,
    },
    {
      step: 2,
      title: "Variables and Primitive Data Types",
      explanation:
        "Java has 8 primitive types. byte(1 byte), short(2 bytes), int(4 bytes), and long(8 bytes) hold integers. float(4 bytes) and double(8 bytes) hold decimals. boolean(1 byte) holds true/false. char(2 bytes) holds a single Unicode character. Variables must be declared with a type before use.",
      code: `public class PrimitiveTypes {
    public static void main(String[] args) {
        byte   smallNum  = 127;           // range: -128 to 127
        short  shortNum  = 32767;         // range: -32,768 to 32,767
        int    age       = 25;            // range: ~-2 billion to 2 billion
        long   bigNum    = 9876543210L;   // L suffix required for long literals
        float  price     = 9.99f;         // f suffix required for float literals
        double pi        = 3.14159265358; // default decimal type
        boolean isJavaFun = true;         // only true or false
        char    grade    = 'A';           // single quotes for char

        System.out.println("Age: " + age);
        System.out.println("Pi: " + pi);
        System.out.println("Is Java fun? " + isJavaFun);
        System.out.println("Grade: " + grade);
    }
}`,
    },
    {
      step: 3,
      title: "Type Casting",
      explanation:
        "Widening (implicit) casting happens automatically when converting a smaller type to a larger type — no data loss. Narrowing (explicit) casting must be done manually using the (type) syntax and may lose precision or data, since you are fitting a larger type into a smaller container.",
      code: `public class TypeCasting {
    public static void main(String[] args) {
        // Widening (automatic): smaller → larger
        int myInt    = 100;
        long myLong  = myInt;     // int → long (automatic)
        double myDbl = myLong;    // long → double (automatic)
        System.out.println("Widening: " + myInt + " → " + myLong + " → " + myDbl);

        // Narrowing (explicit): larger → smaller — may lose data
        double salary  = 99.99;
        int truncated  = (int) salary;  // cast required; decimal part dropped
        System.out.println("Narrowing: " + salary + " → " + truncated);

        // char ↔ int
        char letter  = 'A';
        int  ascii   = letter;    // widening: char → int
        char back    = (char) 66; // narrowing: int → char
        System.out.println("char 'A' as int: " + ascii); // 65
        System.out.println("int 66 as char: " + back);   // B
    }
}`,
    },
    {
      step: 4,
      title: "Operators",
      explanation:
        "Java provides arithmetic, relational, logical, assignment, ternary, and bitwise operators. Arithmetic operators perform math. Relational operators compare values and return boolean. Logical operators combine boolean expressions. The ternary operator is a compact if-else. Bitwise operators work at the binary level.",
      code: `public class Operators {
    public static void main(String[] args) {
        int a = 10, b = 3;

        // Arithmetic: + - * / % (modulus)
        System.out.println(a + b);  // 13
        System.out.println(a - b);  // 7
        System.out.println(a * b);  // 30
        System.out.println(a / b);  // 3  (integer division — truncates)
        System.out.println(a % b);  // 1  (remainder)

        // Relational: == != < > <= >=
        System.out.println(a > b);  // true
        System.out.println(a == b); // false

        // Logical: && (AND)  || (OR)  ! (NOT)
        boolean x = true, y = false;
        System.out.println(x && y); // false
        System.out.println(x || y); // true
        System.out.println(!x);     // false

        // Assignment: = += -= *= /=
        a += 5;  // a = a + 5 → 15
        System.out.println("a after += 5: " + a);

        // Ternary: condition ? valueIfTrue : valueIfFalse
        String result = (a > 10) ? "greater" : "not greater";
        System.out.println(result); // greater

        // Bitwise: & | ^ ~ << >>
        System.out.println(5 & 3);  // 1  (AND bits)
        System.out.println(5 | 3);  // 7  (OR  bits)
        System.out.println(5 << 1); // 10 (left shift = multiply by 2)
    }
}`,
    },
  ],
  keyTakeaways: [
    "Java is case-sensitive and requires every statement to end with a semicolon.",
    "The 8 primitive types are: byte, short, int, long, float, double, boolean, and char.",
    "Widening conversion (small to large) is automatic; narrowing conversion (large to small) requires an explicit cast.",
    "Long literals require an L suffix (100L) and float literals require an f suffix (3.14f).",
    "The ternary operator (condition ? a : b) is a concise alternative to simple if-else assignments.",
  ],
  practiceQuestions: [
    mcq(
      "syntax-mcq-1",
      "What is the default data type for a decimal literal like 3.14 in Java?",
      ["float", "double", "decimal", "long"],
      "double",
      "In Java, decimal literals without a suffix are of type double (64-bit). To make a float literal, you must add the 'f' suffix: 3.14f."
    ),
    mcq(
      "syntax-mcq-2",
      "Which of the following will cause a compile error?",
      ["long x = 100;", "float f = 3.14f;", "int i = 3.14;", "char c = 'A';"],
      "int i = 3.14;",
      "3.14 is a double literal; assigning it to an int without an explicit cast causes a compile error because it is a narrowing conversion that must be explicit."
    ),
    mcq(
      "syntax-mcq-3",
      "What is the result of 10 % 3 in Java?",
      ["3", "1", "0", "3.33"],
      "1",
      "The % (modulus) operator returns the remainder of integer division. 10 divided by 3 is 3 with a remainder of 1, so 10 % 3 = 1."
    ),
    coding(
      "syntax-coding-1",
      "Write a Java program to swap two integers without using a third variable (use arithmetic operators).",
      `public class SwapWithoutTemp {
    public static void main(String[] args) {
        int a = 15;
        int b = 27;
        System.out.println("Before: a=" + a + ", b=" + b);
        // Swap a and b without a temp variable
        // Print the result
    }
}`,
      `public class SwapWithoutTemp {
    public static void main(String[] args) {
        int a = 15;
        int b = 27;
        System.out.println("Before: a=" + a + ", b=" + b);

        a = a + b; // a = 42
        b = a - b; // b = 42 - 27 = 15
        a = a - b; // a = 42 - 15 = 27

        System.out.println("After:  a=" + a + ", b=" + b);
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 4. TOPIC_IO
// ─────────────────────────────────────────────
const TOPIC_IO = {
  id: "io",
  title: "Input and Output",
  courseId: "java-basics",
  section: "language-basics",
  prev: "syntax",
  next: "control-stmts",
  introduction:
    "Java programs communicate with users through input and output operations. For output, System.out.println() prints with a newline, System.out.print() prints without, and System.out.printf() formats output like C's printf. For input, the Scanner class from java.util reads data typed by the user. Reading input correctly — and closing the Scanner when done — is an important habit to build early.",
  realWorldAnalogy: {
    title: "A Mailbox",
    body: "Output is like sending a letter — you print (send) information to the user. Input is like receiving mail — the Scanner collects what the user types and delivers it to your program. Just like you close the mailbox after retrieving mail, you close the Scanner after use.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Output with System.out",
      explanation:
        "System.out is the standard output stream. println() prints and moves to the next line. print() prints without a newline. printf() allows formatted output using format specifiers. System.err prints to the error stream, usually displayed in red in IDEs.",
      code: `public class OutputDemo {
    public static void main(String[] args) {
        System.out.println("Hello!");          // prints + newline
        System.out.print("No newline here. "); // prints, no newline
        System.out.print("Same line.\\n");     // \\n adds a newline manually

        // printf — formatted output
        String name  = "Alice";
        int    age   = 30;
        double gpa   = 3.875;
        System.out.printf("Name: %s, Age: %d, GPA: %.2f%n", name, age, gpa);
        // %s = String, %d = integer, %f = float/double, %.2f = 2 decimal places
        // %n = platform-specific newline (preferred over \\n in printf)

        // System.err — error output stream
        System.err.println("This is an error message.");
    }
}`,
    },
    {
      step: 2,
      title: "Scanner — Reading Strings and Numbers",
      explanation:
        "The Scanner class (java.util.Scanner) reads input from System.in (keyboard). Import it before using. next() reads one word, nextLine() reads a full line, nextInt()/nextDouble()/nextBoolean() read specific types. Always close the Scanner after use to release the resource.",
      code: `import java.util.Scanner;

public class ScannerDemo {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in); // attach to keyboard

        System.out.print("Enter your name: ");
        String name = scanner.nextLine();  // reads full line including spaces

        System.out.print("Enter your age: ");
        int age = scanner.nextInt();       // reads an integer

        System.out.print("Enter your GPA: ");
        double gpa = scanner.nextDouble(); // reads a decimal number

        System.out.println("----------------------------");
        System.out.println("Name : " + name);
        System.out.println("Age  : " + age);
        System.out.printf( "GPA  : %.2f%n", gpa);

        scanner.close(); // important: release the resource
    }
}`,
    },
    {
      step: 3,
      title: "Formatted Output",
      explanation:
        "printf and String.format use the same format specifiers. %d for integers, %s for strings, %f for floating-point, %.2f for 2 decimal places, %n for a newline, %-10s for left-aligned in a 10-char field. String.format returns a formatted string rather than printing it.",
      code: `public class FormattedOutput {
    public static void main(String[] args) {
        // Print a formatted table
        System.out.printf("%-15s %5s %8s%n", "Name", "Age", "GPA");
        System.out.printf("%-15s %5d %8.2f%n", "Alice",   22, 3.85);
        System.out.printf("%-15s %5d %8.2f%n", "Bob",     20, 3.42);
        System.out.printf("%-15s %5d %8.2f%n", "Charlie", 23, 3.91);
        // %-15s = left-align string in 15 chars
        // %5d   = right-align int in 5 chars
        // %8.2f = right-align float, 8 wide, 2 decimal places

        // String.format — builds a formatted string
        String msg = String.format("Total students: %d", 3);
        System.out.println(msg);
    }
}`,
    },
    {
      step: 4,
      title: "BufferedReader",
      explanation:
        "BufferedReader is an alternative to Scanner that reads input more efficiently. It wraps an InputStreamReader around System.in and reads entire lines. It is faster for large amounts of input and commonly used in competitive programming. It throws IOException so the method must declare it or handle it.",
      code: `import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.IOException;

public class BufferedReaderDemo {
    public static void main(String[] args) throws IOException {
        // Wrap System.in with InputStreamReader, then BufferedReader
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        System.out.print("Enter your city: ");
        String city = br.readLine(); // reads a full line as String

        System.out.print("Enter your zip code: ");
        int zip = Integer.parseInt(br.readLine()); // parse String → int

        System.out.println("City: " + city + ", ZIP: " + zip);

        br.close();
    }
}`,
    },
  ],
  keyTakeaways: [
    "System.out.println() adds a newline; System.out.print() does not; System.out.printf() formats output.",
    "Scanner reads user input from the keyboard; import java.util.Scanner and close it after use.",
    "nextLine() reads a full line; next() reads one word; nextInt()/nextDouble() read numbers.",
    "Printf format specifiers: %s (String), %d (integer), %f (float), %.2f (2 decimal places), %n (newline).",
  ],
  practiceQuestions: [
    mcq(
      "io-mcq-1",
      "Which Scanner method reads an entire line of text including spaces?",
      ["next()", "nextLine()", "nextString()", "readLine()"],
      "nextLine()",
      "nextLine() reads the rest of the current line including spaces and returns a String. next() only reads one token (word) up to the first whitespace."
    ),
    mcq(
      "io-mcq-2",
      "What format specifier would you use in printf to print a double with exactly 2 decimal places?",
      ["%d", "%s", "%.2f", "%2d"],
      "%.2f",
      "%.2f means: use floating-point format (%f) with a precision of 2 decimal places (.2). For example, printf(\"%.2f\", 3.14159) outputs 3.14."
    ),
    coding(
      "io-coding-1",
      "Write a program that reads a student's name, age, and GPA from the user, then prints a formatted report card.",
      `import java.util.Scanner;

public class ReportCard {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        // Read name (String), age (int), GPA (double)
        // Print a formatted report card
        scanner.close();
    }
}`,
      `import java.util.Scanner;

public class ReportCard {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter student name: ");
        String name = scanner.nextLine();

        System.out.print("Enter age: ");
        int age = scanner.nextInt();

        System.out.print("Enter GPA: ");
        double gpa = scanner.nextDouble();

        System.out.println("========== REPORT CARD ==========");
        System.out.printf("Student Name : %s%n", name);
        System.out.printf("Age          : %d years%n", age);
        System.out.printf("GPA          : %.2f / 4.00%n", gpa);
        String grade = gpa >= 3.5 ? "A" : gpa >= 3.0 ? "B" : gpa >= 2.0 ? "C" : "D";
        System.out.printf("Letter Grade : %s%n", grade);
        System.out.println("=================================");

        scanner.close();
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 5. TOPIC_CONTROL_STMTS
// ─────────────────────────────────────────────
const TOPIC_CONTROL_STMTS = {
  id: "control-stmts",
  title: "Control Statements",
  courseId: "java-basics",
  section: "control-flow",
  prev: "io",
  next: "arrays",
  introduction:
    "Control statements determine the flow of execution in a Java program. Without them, programs would execute sequentially top-to-bottom with no decisions or repetition. Conditional statements (if/else, switch) choose which code to run; looping statements (for, while, do-while, for-each) repeat code; jump statements (break, continue, return) alter flow within loops and methods. Mastering control flow is essential for writing any non-trivial program.",
  realWorldAnalogy: {
    title: "Traffic Signals",
    body: "if/else is a traffic light — green means go, red means stop, yellow means slow. A switch is a roundabout — choose your exit. for/while loops are roundabouts you keep circling until the condition to exit is met. break is taking an emergency exit; continue is skipping one lane.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "if / else if / else and Ternary",
      explanation:
        "The if statement executes a block when a condition is true. else if chains additional conditions. else handles all remaining cases. Conditions must be boolean expressions. The ternary operator is a compact way to express a simple if-else that returns a value.",
      code: `public class GradeClassifier {
    public static void main(String[] args) {
        int score = 78;

        // if / else if / else
        if (score >= 90) {
            System.out.println("Grade: A");
        } else if (score >= 80) {
            System.out.println("Grade: B");
        } else if (score >= 70) {
            System.out.println("Grade: C");
        } else if (score >= 60) {
            System.out.println("Grade: D");
        } else {
            System.out.println("Grade: F");
        }

        // Ternary: same logic for pass/fail
        String result = (score >= 60) ? "Pass" : "Fail";
        System.out.println("Result: " + result);
    }
}`,
    },
    {
      step: 2,
      title: "switch Statement and Switch Expression (Java 14+)",
      explanation:
        "The traditional switch tests a variable against constant values. Without a break, execution falls through to the next case. Java 14+ introduced switch expressions with the arrow (->) syntax that prevent fall-through and can return a value.",
      code: `public class DayOfWeek {
    public static void main(String[] args) {
        int day = 3;

        // Traditional switch — needs break to prevent fall-through
        switch (day) {
            case 1: System.out.println("Monday");    break;
            case 2: System.out.println("Tuesday");   break;
            case 3: System.out.println("Wednesday"); break;
            case 4: System.out.println("Thursday");  break;
            case 5: System.out.println("Friday");    break;
            default: System.out.println("Weekend");
        }

        // Switch expression (Java 14+) — no fall-through, can assign result
        String dayName = switch (day) {
            case 1 -> "Monday";
            case 2 -> "Tuesday";
            case 3 -> "Wednesday";
            case 4 -> "Thursday";
            case 5 -> "Friday";
            default -> "Weekend";
        };
        System.out.println("Day: " + dayName); // Wednesday
    }
}`,
    },
    {
      step: 3,
      title: "for, while, do-while Loops",
      explanation:
        "Use for when you know the number of iterations. Use while when you repeat until a condition changes. do-while always runs at least once because the condition is checked after the body. All three print 1 to 10 in the code below.",
      code: `public class LoopTypes {
    public static void main(String[] args) {
        // for loop — best when iteration count is known
        System.out.print("for:     ");
        for (int i = 1; i <= 10; i++) {
            System.out.print(i + " ");
        }
        System.out.println();

        // while loop — best when condition-driven
        System.out.print("while:   ");
        int i = 1;
        while (i <= 10) {
            System.out.print(i + " ");
            i++;
        }
        System.out.println();

        // do-while — body executes at least once
        System.out.print("do-while:");
        int j = 1;
        do {
            System.out.print(j + " ");
            j++;
        } while (j <= 10);
        System.out.println();
    }
}`,
    },
    {
      step: 4,
      title: "Enhanced for-each Loop",
      explanation:
        "The for-each loop simplifies iterating over arrays and collections. It reads as 'for each element in the collection'. You cannot modify the collection size during iteration and do not have access to the index. It is cleaner and less error-prone than index-based loops for simple traversal.",
      code: `import java.util.ArrayList;

public class ForEachDemo {
    public static void main(String[] args) {
        // for-each over an int array
        int[] numbers = {10, 20, 30, 40, 50};
        System.out.print("Array:      ");
        for (int num : numbers) {
            System.out.print(num + " ");
        }
        System.out.println();

        // for-each over an ArrayList
        ArrayList<String> fruits = new ArrayList<>();
        fruits.add("Apple");
        fruits.add("Banana");
        fruits.add("Cherry");
        System.out.print("ArrayList:  ");
        for (String fruit : fruits) {
            System.out.print(fruit + " ");
        }
        System.out.println();
    }
}`,
    },
    {
      step: 5,
      title: "break, continue, and Labels",
      explanation:
        "break exits the nearest enclosing loop or switch. continue skips the rest of the current iteration and moves to the next. Labels allow break and continue to target an outer loop — useful for breaking out of nested loops.",
      code: `public class JumpStatements {
    public static void main(String[] args) {
        // break — exit loop when first prime found
        System.out.print("First prime > 10: ");
        for (int n = 11; n <= 100; n++) {
            boolean isPrime = true;
            for (int d = 2; d <= Math.sqrt(n); d++) {
                if (n % d == 0) { isPrime = false; break; }
            }
            if (isPrime) { System.out.println(n); break; }
        }

        // continue — skip even numbers
        System.out.print("Odd 1-10: ");
        for (int k = 1; k <= 10; k++) {
            if (k % 2 == 0) continue; // skip even
            System.out.print(k + " ");
        }
        System.out.println();

        // Labeled break — exit outer loop from inner loop
        outer:
        for (int row = 1; row <= 3; row++) {
            for (int col = 1; col <= 3; col++) {
                if (row == 2 && col == 2) {
                    System.out.println("Breaking at row=2,col=2");
                    break outer; // exits both loops
                }
                System.out.print("[" + row + "," + col + "] ");
            }
        }
    }
}`,
    },
  ],
  keyTakeaways: [
    "Use if/else if/else for multi-way branching; the ternary operator is a concise single-expression alternative.",
    "switch/switch-expression tests a single variable against constant cases; Java 14+ arrow syntax prevents fall-through.",
    "for loops are ideal for known iteration counts; while is condition-driven; do-while always runs at least once.",
    "for-each is the cleanest way to iterate arrays/collections when you don't need the index.",
    "break exits a loop; continue skips to the next iteration; labels let you target an outer loop.",
  ],
  practiceQuestions: [
    mcq(
      "cs-mcq-1",
      "Which loop guarantees its body executes at least once?",
      ["for", "while", "do-while", "for-each"],
      "do-while",
      "In a do-while loop, the condition is checked after the body executes, so the body always runs at least once even if the condition is initially false."
    ),
    mcq(
      "cs-mcq-2",
      "In a traditional switch statement, what happens if a 'break' is omitted after a case?",
      ["Compile error", "The program skips all remaining cases", "Execution falls through to the next case", "A runtime exception is thrown"],
      "Execution falls through to the next case",
      "Without break, execution continues into the next case regardless of whether it matches. This is called 'fall-through' and is sometimes intentional but usually a bug."
    ),
    mcq(
      "cs-mcq-3",
      "Which statement skips the current loop iteration and moves to the next one?",
      ["break", "return", "continue", "skip"],
      "continue",
      "continue skips the remaining statements in the current loop body and proceeds to the next iteration (or the loop condition check)."
    ),
    coding(
      "cs-coding-1",
      "Write a program using a while loop to print the multiplication table for a number entered by the user (1 to 10).",
      `import java.util.Scanner;

public class MultiplicationTable {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();
        // Print multiplication table using a while loop
        sc.close();
    }
}`,
      `import java.util.Scanner;

public class MultiplicationTable {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        System.out.println("Multiplication Table for " + num + ":");
        int i = 1;
        while (i <= 10) {
            System.out.printf("%d x %2d = %d%n", num, i, num * i);
            i++;
        }
        sc.close();
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 6. TOPIC_ARRAYS
// ─────────────────────────────────────────────
const TOPIC_ARRAYS = {
  id: "arrays",
  title: "Arrays",
  courseId: "java-basics",
  section: "core-concepts",
  prev: "control-stmts",
  next: "methods",
  introduction:
    "An array is a fixed-size, ordered collection of elements of the same data type. Arrays are the simplest data structure in Java and are stored in contiguous memory locations. Elements are accessed by zero-based index. Java supports 1D arrays, 2D arrays (arrays of arrays), and jagged arrays. The java.util.Arrays class provides utility methods for sorting, searching, and copying arrays.",
  realWorldAnalogy: {
    title: "Numbered Storage Lockers",
    body: "Imagine a row of numbered lockers at a gym. Each locker holds one item (element), lockers are numbered starting from 0 (index), all lockers are the same size (same type), and the total number of lockers is fixed when built (fixed size). You can instantly go to locker 5 (random access) without checking all previous ones.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Declaring and Initializing 1D Arrays",
      explanation:
        "Arrays can be declared with the type followed by []. You allocate with new type[size] or use an initializer list {}. The length property (not a method) returns the size. Array indices go from 0 to length-1; accessing outside this range throws ArrayIndexOutOfBoundsException.",
      code: `public class ArrayBasics {
    public static void main(String[] args) {
        // Method 1: Declare then allocate (elements default to 0)
        int[] scores = new int[5];
        scores[0] = 90;
        scores[1] = 85;
        scores[2] = 92;
        scores[3] = 78;
        scores[4] = 88;

        // Method 2: Declare and initialize with literal values
        String[] fruits = {"Apple", "Banana", "Cherry", "Date"};

        // Method 3: Declare separately, then assign
        double[] prices;
        prices = new double[]{9.99, 4.49, 12.00};

        System.out.println("Number of scores: " + scores.length); // 5
        System.out.println("First fruit: "      + fruits[0]);     // Apple
        System.out.println("Last price: "       + prices[2]);     // 12.0
    }
}`,
    },
    {
      step: 2,
      title: "Traversal and Operations",
      explanation:
        "Loop through arrays with a for or for-each loop. Common operations include computing the sum, finding the minimum and maximum, and linear search (checking each element one by one). For sorted arrays, binary search is more efficient.",
      code: `public class ArrayOperations {
    public static void main(String[] args) {
        int[] nums = {34, 7, 23, 32, 5, 62};

        int sum = 0;
        int max = nums[0];
        int min = nums[0];

        for (int n : nums) {       // for-each traversal
            sum += n;
            if (n > max) max = n;
            if (n < min) min = n;
        }

        System.out.println("Sum: " + sum);        // 163
        System.out.println("Max: " + max);        // 62
        System.out.println("Min: " + min);        // 5
        System.out.printf("Avg: %.2f%n", (double) sum / nums.length); // 27.17

        // Linear search
        int target = 23;
        int foundAt = -1;
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] == target) { foundAt = i; break; }
        }
        System.out.println("Found " + target + " at index: " + foundAt); // 2
    }
}`,
    },
    {
      step: 3,
      title: "2D Arrays",
      explanation:
        "A 2D array is an array of arrays — each element of the outer array is itself an array (a row). Declare with type[][] name. Access with name[row][col]. Nested for loops traverse rows and columns.",
      code: `public class TwoDArray {
    public static void main(String[] args) {
        // Declare and initialize a 3x3 matrix
        int[][] matrix = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };

        // Print the matrix using nested loops
        System.out.println("3x3 Matrix:");
        for (int row = 0; row < matrix.length; row++) {
            for (int col = 0; col < matrix[row].length; col++) {
                System.out.printf("%3d", matrix[row][col]);
            }
            System.out.println(); // newline after each row
        }

        // Accessing a specific element
        System.out.println("Center element: " + matrix[1][1]); // 5

        // Sum of all elements
        int total = 0;
        for (int[] row : matrix)
            for (int val : row)
                total += val;
        System.out.println("Sum of all elements: " + total); // 45
    }
}`,
    },
    {
      step: 4,
      title: "Arrays Utility Class",
      explanation:
        "java.util.Arrays provides static methods: sort() for sorting, fill() to fill with a value, copyOf() to copy with a new size, toString() to print the array as a string, and binarySearch() to search in a sorted array.",
      code: `import java.util.Arrays;

public class ArraysUtility {
    public static void main(String[] args) {
        int[] nums = {5, 3, 8, 1, 9, 2, 7};

        // Arrays.toString — readable representation
        System.out.println("Original: " + Arrays.toString(nums));

        // Arrays.sort — sorts in ascending order (in-place)
        Arrays.sort(nums);
        System.out.println("Sorted:   " + Arrays.toString(nums));

        // Arrays.binarySearch — only works on sorted arrays
        int idx = Arrays.binarySearch(nums, 8);
        System.out.println("Index of 8: " + idx); // 5

        // Arrays.fill — set all elements to a value
        int[] filled = new int[5];
        Arrays.fill(filled, 42);
        System.out.println("Filled: " + Arrays.toString(filled)); // [42,42,42,42,42]

        // Arrays.copyOf — copy with new length (pads with 0 if longer)
        int[] copy = Arrays.copyOf(nums, 4);
        System.out.println("First 4: " + Arrays.toString(copy));
    }
}`,
    },
  ],
  keyTakeaways: [
    "Arrays are fixed-size and store elements of the same type; they are zero-indexed.",
    "Declare with type[] name and allocate with new type[size] or a literal initializer {}.",
    "ArrayIndexOutOfBoundsException is thrown when accessing an invalid index.",
    "java.util.Arrays provides sort, fill, copyOf, toString, and binarySearch utility methods.",
  ],
  practiceQuestions: [
    mcq(
      "arrays-mcq-1",
      "What is the index of the last element in an array of size n?",
      ["n", "n-1", "n+1", "0"],
      "n-1",
      "Java arrays are zero-indexed. The first element is at index 0 and the last is at index n-1. Accessing index n throws ArrayIndexOutOfBoundsException."
    ),
    mcq(
      "arrays-mcq-2",
      "Which Arrays method converts an array to a readable string like '[1, 2, 3]'?",
      ["Arrays.print()", "Arrays.toString()", "Arrays.display()", "Arrays.asString()"],
      "Arrays.toString()",
      "Arrays.toString(array) returns a string representation of the array like [1, 2, 3]. Without it, printing an array directly gives a memory address."
    ),
    mcq(
      "arrays-mcq-3",
      "What exception is thrown when you access an array with an invalid index?",
      ["NullPointerException", "IllegalArgumentException", "ArrayIndexOutOfBoundsException", "IndexException"],
      "ArrayIndexOutOfBoundsException",
      "Accessing an array with an index less than 0 or greater than or equal to the array's length throws ArrayIndexOutOfBoundsException at runtime."
    ),
    coding(
      "arrays-coding-1",
      "Write a program to find the second largest element in an integer array without sorting.",
      `public class SecondLargest {
    public static void main(String[] args) {
        int[] arr = {34, 7, 23, 32, 5, 62, 48};
        // Find the second largest element without sorting
        // Print the result
    }
}`,
      `public class SecondLargest {
    public static void main(String[] args) {
        int[] arr = {34, 7, 23, 32, 5, 62, 48};

        int largest = Integer.MIN_VALUE;
        int second  = Integer.MIN_VALUE;

        for (int num : arr) {
            if (num > largest) {
                second  = largest;
                largest = num;
            } else if (num > second && num != largest) {
                second = num;
            }
        }

        if (second == Integer.MIN_VALUE) {
            System.out.println("No second largest element found.");
        } else {
            System.out.println("Second largest: " + second); // 48
        }
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 7. TOPIC_METHODS
// ─────────────────────────────────────────────
const TOPIC_METHODS = {
  id: "methods",
  title: "Methods",
  courseId: "java-basics",
  section: "core-concepts",
  prev: "arrays",
  next: "oop-basics",
  introduction:
    "Methods are named blocks of reusable code that perform a specific task. They allow you to avoid repeating code (DRY principle), make programs easier to read, and break complex problems into smaller pieces. A method has an access modifier, return type, name, parameters, and a body. Java supports method overloading — multiple methods with the same name but different parameter lists. Recursion is when a method calls itself to solve a problem by reducing it to a simpler version.",
  realWorldAnalogy: {
    title: "Restaurant Kitchen",
    body: "You (the caller) place an order (method call) with specific customizations (parameters). The kitchen (method body) prepares it and hands back a dish (return value). You don't need to know how the chef cooked it — just place the order and receive the result. Overloading is like ordering 'pasta' — the kitchen makes different pasta based on whether you said 'with chicken' or 'vegetarian'.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Defining and Calling Methods",
      explanation:
        "A method is defined inside a class with: [accessModifier] [static] returnType methodName(parameters) { body }. void methods perform an action without returning a value. Methods with a return type must have a return statement. Call a method by its name followed by parentheses.",
      code: `public class MethodBasics {

    // void method — performs action, returns nothing
    public static void printGreeting(String name) {
        System.out.println("Hello, " + name + "!");
    }

    // method that returns a value
    public static int add(int a, int b) {
        return a + b; // must return an int
    }

    public static void main(String[] args) {
        printGreeting("Alice");     // Hello, Alice!
        printGreeting("Bob");       // Hello, Bob!

        int sum = add(10, 25);
        System.out.println("10 + 25 = " + sum); // 35

        // Return value can be used directly
        System.out.println("5 + 7 = " + add(5, 7)); // 12
    }
}`,
    },
    {
      step: 2,
      title: "Method Parameters and Return Types",
      explanation:
        "Primitives are passed by value — the method gets a copy and cannot change the original. Objects/arrays are passed by reference — the method can modify the object's state. A method can accept multiple parameters of different types and return any type.",
      code: `public class MethodParams {

    // Multiple parameters, returns double
    public static double rectangleArea(double width, double height) {
        return width * height;
    }

    // Primitive passed by value — original unchanged
    public static void tryToDouble(int num) {
        num = num * 2; // only modifies the local copy
        System.out.println("Inside method: " + num);
    }

    // Array passed by reference — changes affect original
    public static void doubleArray(int[] arr) {
        for (int i = 0; i < arr.length; i++) {
            arr[i] *= 2;
        }
    }

    public static void main(String[] args) {
        System.out.println("Area: " + rectangleArea(5.0, 3.0)); // 15.0

        int x = 10;
        tryToDouble(x);
        System.out.println("After call: " + x); // 10 — unchanged

        int[] nums = {1, 2, 3};
        doubleArray(nums);
        System.out.println("Array[0] after doubleArray: " + nums[0]); // 2 — changed
    }
}`,
    },
    {
      step: 3,
      title: "Method Overloading",
      explanation:
        "Method overloading allows multiple methods with the same name but different parameter lists (different types, count, or order). The compiler selects the correct version at compile time based on the arguments. Return type alone does not distinguish overloaded methods.",
      code: `public class ShapeArea {

    // area of circle (1 param: radius)
    public static double area(double radius) {
        return Math.PI * radius * radius;
    }

    // area of rectangle (2 params: width, height)
    public static double area(double width, double height) {
        return width * height;
    }

    // area of triangle (3 params: base, height — overload by count)
    public static double area(double base, double height, boolean isTriangle) {
        return 0.5 * base * height;
    }

    public static void main(String[] args) {
        System.out.printf("Circle    (r=5):      %.2f%n", area(5.0));
        System.out.printf("Rectangle (4x6):      %.2f%n", area(4.0, 6.0));
        System.out.printf("Triangle  (b=3,h=4):  %.2f%n", area(3.0, 4.0, true));
    }
}`,
    },
    {
      step: 4,
      title: "Recursion",
      explanation:
        "A recursive method calls itself. Every recursive method must have a base case (stop condition) that does not recurse, and a recursive case that moves towards the base case. Each call creates a new stack frame. Deep recursion can cause StackOverflowError.",
      code: `public class Recursion {

    // Factorial: n! = n * (n-1) * ... * 1
    // Base case: factorial(0) = 1
    public static long factorial(int n) {
        if (n == 0) return 1;         // base case
        return n * factorial(n - 1);  // recursive case
    }

    // Fibonacci: fib(n) = fib(n-1) + fib(n-2)
    // Base cases: fib(0)=0, fib(1)=1
    public static int fibonacci(int n) {
        if (n <= 0) return 0;          // base case 1
        if (n == 1) return 1;          // base case 2
        return fibonacci(n - 1) + fibonacci(n - 2); // recursive case
    }

    public static void main(String[] args) {
        System.out.println("5! = " + factorial(5));    // 120
        System.out.println("10! = " + factorial(10));  // 3628800

        System.out.print("Fibonacci sequence (first 10): ");
        for (int i = 0; i < 10; i++) {
            System.out.print(fibonacci(i) + " ");
        }
        // 0 1 1 2 3 5 8 13 21 34
    }
}`,
    },
  ],
  keyTakeaways: [
    "Methods promote code reuse (DRY) and improve readability by dividing programs into named tasks.",
    "Primitives are passed by value; objects/arrays are passed by reference — changes inside a method affect the original object.",
    "Method overloading allows the same method name with different parameter lists; the compiler picks the right version.",
    "Recursive methods must have a base case to avoid infinite recursion and StackOverflowError.",
    "The method signature consists of the method name plus its parameter types — not the return type.",
  ],
  practiceQuestions: [
    mcq(
      "methods-mcq-1",
      "Which of the following correctly demonstrates method overloading?",
      [
        "Two methods with the same name, same parameters, different return types",
        "Two methods with the same name, different parameter types",
        "Two methods with different names, same parameters",
        "A method calling itself",
      ],
      "Two methods with the same name, different parameter types",
      "Method overloading requires methods with the same name but different parameter lists (type, count, or order). Return type alone is not enough to differentiate overloaded methods."
    ),
    mcq(
      "methods-mcq-2",
      "What is the base case of a recursive factorial method?",
      ["factorial(1) = 1", "factorial(0) = 0", "factorial(0) = 1", "factorial(n) = n"],
      "factorial(0) = 1",
      "The standard base case for factorial is factorial(0) = 1 (by mathematical definition, 0! = 1). This stops the recursion."
    ),
    mcq(
      "methods-mcq-3",
      "What happens when you pass a primitive int to a method and modify it inside the method?",
      [
        "The original variable is modified",
        "A compile error occurs",
        "The original variable is unchanged — a copy was passed",
        "An exception is thrown",
      ],
      "The original variable is unchanged — a copy was passed",
      "Java passes primitives by value, meaning a copy of the value is given to the method. Changes to the parameter inside the method do not affect the original variable."
    ),
    coding(
      "methods-coding-1",
      "Write overloaded methods named 'max' that return the maximum of: two ints, two doubles, and three ints.",
      `public class MaxOverload {
    // max of two ints
    // max of two doubles
    // max of three ints

    public static void main(String[] args) {
        System.out.println(max(3, 7));
        System.out.println(max(3.5, 2.1));
        System.out.println(max(4, 9, 2));
    }
}`,
      `public class MaxOverload {

    public static int max(int a, int b) {
        return (a > b) ? a : b;
    }

    public static double max(double a, double b) {
        return (a > b) ? a : b;
    }

    public static int max(int a, int b, int c) {
        return max(max(a, b), c); // reuse the two-int version
    }

    public static void main(String[] args) {
        System.out.println(max(3, 7));       // 7
        System.out.println(max(3.5, 2.1));   // 3.5
        System.out.println(max(4, 9, 2));    // 9
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 8. TOPIC_OOP_BASICS
// ─────────────────────────────────────────────
const TOPIC_OOP_BASICS = {
  id: "oop-basics",
  title: "OOP Basics",
  courseId: "java-basics",
  section: "core-concepts",
  prev: "methods",
  next: "encapsulation",
  introduction:
    "Object-Oriented Programming (OOP) is a programming paradigm that models real-world entities as objects. In Java, a class is a blueprint defining attributes (fields) and behaviors (methods), while an object is a specific instance created from that blueprint. Java supports four OOP pillars: encapsulation, inheritance, polymorphism, and abstraction. Understanding how to create classes, instantiate objects, and work with constructors and the this keyword is the foundation of all Java development.",
  realWorldAnalogy: {
    title: "Blueprint vs House",
    body: "A class is an architectural blueprint for a house — it defines how many rooms, doors, and windows there are, but isn't itself a house. An object is an actual house built from that blueprint. You can build multiple houses (objects) from the same blueprint (class), each with different paint colors (field values) but the same structure.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Defining a Class and Creating Objects",
      explanation:
        "A class groups related fields (data) and methods (behavior). The new keyword allocates memory and calls the constructor to create an object. Each object has its own copy of instance fields. Methods are shared across all instances.",
      code: `public class Dog {
    // Instance fields — each Dog object has its own values
    String name;
    String breed;
    int    age;

    // Instance method — behaviour of a Dog
    public void bark() {
        System.out.println(name + " says: Woof!");
    }

    public void introduce() {
        System.out.println("I am " + name + ", a " + breed + " aged " + age);
    }

    public static void main(String[] args) {
        // Create two Dog objects from the same class
        Dog dog1 = new Dog();
        dog1.name  = "Buddy";
        dog1.breed = "Labrador";
        dog1.age   = 3;

        Dog dog2 = new Dog();
        dog2.name  = "Max";
        dog2.breed = "Poodle";
        dog2.age   = 5;

        dog1.bark();       // Buddy says: Woof!
        dog1.introduce();  // I am Buddy, a Labrador aged 3
        dog2.bark();       // Max says: Woof!
    }
}`,
    },
    {
      step: 2,
      title: "Constructors",
      explanation:
        "A constructor has the same name as the class and no return type. It runs when an object is created with new. If you don't define one, Java provides a default no-arg constructor. You can overload constructors. Constructor chaining uses this() to call another constructor in the same class.",
      code: `public class Dog {
    String name;
    String breed;
    int    age;

    // Default (no-arg) constructor
    public Dog() {
        name  = "Unknown";
        breed = "Mixed";
        age   = 0;
    }

    // Parameterized constructor
    public Dog(String name, String breed, int age) {
        this.name  = name;   // 'this' distinguishes field from parameter
        this.breed = breed;
        this.age   = age;
    }

    // Constructor chaining — calls parameterized constructor
    public Dog(String name) {
        this(name, "Unknown", 0); // must be first statement
    }

    public static void main(String[] args) {
        Dog d1 = new Dog();
        Dog d2 = new Dog("Buddy", "Labrador", 3);
        Dog d3 = new Dog("Rex");

        System.out.println(d1.name + " | " + d1.breed); // Unknown | Mixed
        System.out.println(d2.name + " | " + d2.breed); // Buddy | Labrador
        System.out.println(d3.name + " | " + d3.breed); // Rex | Unknown
    }
}`,
    },
    {
      step: 3,
      title: "The this Keyword",
      explanation:
        "this refers to the current object instance. It is used to disambiguate instance fields from constructor/method parameters with the same name, to call another constructor with this(), and to pass the current object as an argument to another method.",
      code: `public class Person {
    String name;
    int    age;

    public Person(String name, int age) {
        // Without 'this', 'name' on both sides refers to the parameter
        this.name = name; // this.name = instance field; name = parameter
        this.age  = age;
    }

    public void printInfo() {
        System.out.println("Name: " + this.name + ", Age: " + this.age);
        // 'this.name' is explicit; just 'name' works here too since no ambiguity
    }

    // Pass current object to another method
    public void register(Registrar r) {
        r.add(this); // pass current Person object
    }

    public static void main(String[] args) {
        Person p = new Person("Alice", 30);
        p.printInfo(); // Name: Alice, Age: 30
    }
}`,
    },
    {
      step: 4,
      title: "Static vs Instance Members",
      explanation:
        "Static members (fields/methods) belong to the class and are shared by all instances. Instance members belong to individual objects. Static fields are useful for data shared across all objects (like a counter). Access static members with the class name, not an object reference.",
      code: `public class BankAccount {
    // Static field — shared by ALL accounts
    static double interestRate = 0.035; // 3.5% for all accounts
    static int    totalAccounts = 0;    // count all accounts ever created

    // Instance fields — unique per account
    String owner;
    double balance;

    public BankAccount(String owner, double initialBalance) {
        this.owner   = owner;
        this.balance = initialBalance;
        totalAccounts++; // update class-level counter
    }

    // Instance method — operates on THIS account's balance
    public void deposit(double amount) {
        balance += amount;
    }

    // Static method — no 'this', no access to instance fields
    public static void setInterestRate(double rate) {
        interestRate = rate;
    }

    public static void main(String[] args) {
        BankAccount a1 = new BankAccount("Alice", 1000.0);
        BankAccount a2 = new BankAccount("Bob",   500.0);

        System.out.println("Total accounts: " + BankAccount.totalAccounts); // 2
        System.out.println("Interest rate:  " + BankAccount.interestRate);  // 0.035

        BankAccount.setInterestRate(0.04);
        System.out.println("New rate: " + BankAccount.interestRate); // 0.04 for ALL
    }
}`,
    },
  ],
  keyTakeaways: [
    "A class is a blueprint; an object is an instance created with the new keyword.",
    "Constructors have the same name as the class, no return type, and run when an object is created.",
    "this refers to the current object and is used to resolve naming conflicts between fields and parameters.",
    "Static members belong to the class (shared); instance members belong to individual objects (unique per object).",
    "You can overload constructors just like you overload methods — different parameter lists.",
  ],
  practiceQuestions: [
    mcq(
      "oop-mcq-1",
      "What keyword is used to create a new object in Java?",
      ["create", "make", "new", "object"],
      "new",
      "The 'new' keyword allocates memory on the heap for a new object and invokes the class constructor. Example: Dog d = new Dog();"
    ),
    mcq(
      "oop-mcq-2",
      "What is the output of accessing a static field that has been incremented in a constructor, after creating two objects?",
      ["1", "2", "0", "Compile error"],
      "2",
      "Static fields are shared by all instances. Each constructor call increments the same static counter, so after creating two objects the counter is 2."
    ),
    mcq(
      "oop-mcq-3",
      "What does 'this()' inside a constructor do?",
      [
        "Creates a new object of the same class",
        "Calls the superclass constructor",
        "Calls another constructor in the same class (constructor chaining)",
        "Returns the current object",
      ],
      "Calls another constructor in the same class (constructor chaining)",
      "this() calls another constructor in the same class and must be the first statement. It avoids code duplication when multiple constructors share initialization logic."
    ),
    coding(
      "oop-coding-1",
      "Create a Rectangle class with width and height fields, a parameterized constructor, and methods area() and perimeter().",
      `public class Rectangle {
    // Declare fields: width and height

    // Parameterized constructor

    // area() method

    // perimeter() method

    public static void main(String[] args) {
        Rectangle r = new Rectangle(5.0, 3.0);
        System.out.println("Area: " + r.area());
        System.out.println("Perimeter: " + r.perimeter());
    }
}`,
      `public class Rectangle {
    double width;
    double height;

    public Rectangle(double width, double height) {
        this.width  = width;
        this.height = height;
    }

    public double area() {
        return width * height;
    }

    public double perimeter() {
        return 2 * (width + height);
    }

    public static void main(String[] args) {
        Rectangle r = new Rectangle(5.0, 3.0);
        System.out.println("Area:      " + r.area());       // 15.0
        System.out.println("Perimeter: " + r.perimeter()); // 16.0
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 9. TOPIC_ENCAPSULATION
// ─────────────────────────────────────────────
const TOPIC_ENCAPSULATION = {
  id: "encapsulation",
  title: "Encapsulation",
  courseId: "java-basics",
  section: "oop-pillars",
  prev: "oop-basics",
  next: "inheritance",
  introduction:
    "Encapsulation is the OOP principle of bundling data (fields) and the methods that operate on that data within a single class, while restricting direct access to internal state. In Java, this is achieved by declaring fields as private and providing public getter and setter methods. Encapsulation allows you to add validation logic in setters, change internal implementation without affecting external code, and protect object state from invalid modifications.",
  realWorldAnalogy: {
    title: "ATM Machine",
    body: "An ATM encapsulates your bank account. You cannot reach into the ATM and change your balance directly (private field). Instead, you use the ATM's buttons (public methods) to deposit, withdraw, or check balance. The ATM enforces rules — you can't withdraw more than your balance (validation in setter/method).",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Access Modifiers",
      explanation:
        "Java has four access levels. private — accessible only within the same class. default (no keyword) — accessible within the same package. protected — accessible in the same package and subclasses. public — accessible from anywhere. For encapsulation, fields are private and methods are public.",
      code: `public class AccessDemo {
    private   int secretCode = 1234;   // only this class
    int       packageLevel  = 10;     // same package (default)
    protected String family = "Smith"; // same package + subclasses
    public    String name   = "Alice"; // everyone

    // Private helper method — only used inside this class
    private void validate() {
        System.out.println("Internal validation");
    }

    // Public method exposes controlled access to private data
    public boolean checkCode(int code) {
        return this.secretCode == code;
    }
}
/*  Scope summary:
    Modifier     | Same Class | Same Package | Subclass | World
    -------------|------------|--------------|----------|-------
    private      |    YES     |      NO      |    NO    |  NO
    default      |    YES     |     YES      |    NO    |  NO
    protected    |    YES     |     YES      |   YES    |  NO
    public       |    YES     |     YES      |   YES    | YES
*/`,
    },
    {
      step: 2,
      title: "Getters and Setters",
      explanation:
        "Getters (getFieldName) return a field value. Setters (setFieldName) set it — and can include validation. For boolean fields, use isFieldName() as the getter. Encapsulated classes with only private fields and public accessors are called JavaBeans.",
      code: `public class BankAccount {
    private String owner;
    private double balance;
    private boolean active;

    public BankAccount(String owner, double initialBalance) {
        this.owner  = owner;
        setBalance(initialBalance); // use setter for validation
        this.active = true;
    }

    // Getter — read-only access to owner
    public String getOwner() { return owner; }

    // Getter for balance
    public double getBalance() { return balance; }

    // Getter for boolean (is-prefix convention)
    public boolean isActive() { return active; }

    // Setter with validation — balance cannot be negative
    public void setBalance(double balance) {
        if (balance < 0) {
            throw new IllegalArgumentException("Balance cannot be negative");
        }
        this.balance = balance;
    }

    // Business methods with encapsulated logic
    public void deposit(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("Deposit must be positive");
        balance += amount;
    }

    public void withdraw(double amount) {
        if (amount > balance) throw new IllegalArgumentException("Insufficient funds");
        balance -= amount;
    }
}`,
    },
    {
      step: 3,
      title: "Data Hiding Benefits",
      explanation:
        "When fields are private, you can change the internal representation without breaking code that uses your class. Callers only depend on the public interface (method signatures), not the internal data structure. This is called loose coupling.",
      code: `// BEFORE — public field (fragile)
public class TemperatureBad {
    public double celsius; // anyone can set to -999 — no validation!
}

// AFTER — private field + controlled access (robust)
public class Temperature {
    private double celsius;

    public Temperature(double celsius) { setCelsius(celsius); }

    public double getCelsius() { return celsius; }

    public void setCelsius(double celsius) {
        if (celsius < -273.15) { // absolute zero check
            throw new IllegalArgumentException("Below absolute zero!");
        }
        this.celsius = celsius;
    }

    // Derived value — no separate field needed; callers don't need to know
    public double getFahrenheit() {
        return (celsius * 9.0 / 5.0) + 32;
    }

    public static void main(String[] args) {
        Temperature t = new Temperature(100.0);
        System.out.println(t.getCelsius()    + "°C"); // 100.0°C
        System.out.println(t.getFahrenheit() + "°F"); // 212.0°F
    }
}`,
    },
  ],
  keyTakeaways: [
    "Encapsulation bundles data and methods in a class while restricting direct field access.",
    "Declare fields as private and provide public getters and setters to control access.",
    "Setters can include validation logic to prevent objects from entering an invalid state.",
    "Changing internal implementation (private fields) does not break external code that uses public methods.",
  ],
  practiceQuestions: [
    mcq(
      "enc-mcq-1",
      "Which access modifier makes a field accessible only within its own class?",
      ["public", "protected", "default", "private"],
      "private",
      "private restricts access to only the class in which it is declared. This is the access level used for fields in encapsulation."
    ),
    mcq(
      "enc-mcq-2",
      "What is the correct getter naming convention for a boolean field named 'active'?",
      ["getActive()", "isActive()", "active()", "returnActive()"],
      "isActive()",
      "JavaBeans convention specifies that boolean getters use the 'is' prefix: isActive(). Non-boolean getters use the 'get' prefix."
    ),
    mcq(
      "enc-mcq-3",
      "Why is encapsulation useful when the internal implementation of a class changes?",
      [
        "It forces all callers to rewrite their code",
        "It makes the class run faster",
        "Callers depend on the public interface, not internals, so they are unaffected",
        "It automatically updates subclasses",
      ],
      "Callers depend on the public interface, not internals, so they are unaffected",
      "Encapsulation hides the internal details behind a stable public interface. If you change how data is stored internally, external code using getters/setters continues to work without modification."
    ),
    coding(
      "enc-coding-1",
      "Create an Employee class with private fields id, name, and salary. Add a setter for salary that rejects negative values.",
      `public class Employee {
    // private fields: id, name, salary

    // constructor

    // getters for all fields

    // setter for salary with validation (reject negative values)

    public static void main(String[] args) {
        Employee e = new Employee(1, "Alice", 50000.0);
        System.out.println(e.getName() + ": $" + e.getSalary());
        e.setSalary(60000.0);
        System.out.println("After raise: $" + e.getSalary());
        // Try invalid: e.setSalary(-1000); // should throw exception
    }
}`,
      `public class Employee {
    private int    id;
    private String name;
    private double salary;

    public Employee(int id, String name, double salary) {
        this.id   = id;
        this.name = name;
        setSalary(salary); // use setter for validation
    }

    public int    getId()     { return id; }
    public String getName()   { return name; }
    public double getSalary() { return salary; }

    public void setSalary(double salary) {
        if (salary < 0) {
            throw new IllegalArgumentException("Salary cannot be negative: " + salary);
        }
        this.salary = salary;
    }

    public static void main(String[] args) {
        Employee e = new Employee(1, "Alice", 50000.0);
        System.out.println(e.getName() + ": $" + e.getSalary()); // Alice: $50000.0
        e.setSalary(60000.0);
        System.out.println("After raise: $" + e.getSalary());    // $60000.0
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 10. TOPIC_INHERITANCE
// ─────────────────────────────────────────────
const TOPIC_INHERITANCE = {
  id: "inheritance",
  title: "Inheritance",
  courseId: "java-basics",
  section: "oop-pillars",
  prev: "encapsulation",
  next: "polymorphism",
  introduction:
    "Inheritance allows a class (subclass/child) to acquire the fields and methods of another class (superclass/parent) using the extends keyword. It promotes code reuse and establishes an IS-A relationship — a Dog IS-A Animal. Java supports single and multilevel inheritance but not multiple inheritance through classes (to avoid the diamond problem). The super keyword accesses parent class members, and @Override annotation marks methods that override parent implementations.",
  realWorldAnalogy: {
    title: "Parent and Child",
    body: "A child inherits traits from their parents — eye color, height potential — but also develops their own unique traits. In Java, a subclass inherits all non-private fields and methods from the superclass. The child can also override inherited behaviors (like a child who learns piano differently from their parent) using @Override.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "extends Keyword and IS-A Relationship",
      explanation:
        "The extends keyword creates an inheritance relationship. The subclass inherits all public and protected fields/methods from the superclass. Private members are NOT inherited directly (though they exist and can be accessed via inherited public methods). Java does not support multiple inheritance with classes.",
      code: `// Superclass (parent)
public class Animal {
    String name;
    int    age;

    public Animal(String name, int age) {
        this.name = name;
        this.age  = age;
    }

    public void eat() {
        System.out.println(name + " is eating.");
    }

    public void breathe() {
        System.out.println(name + " is breathing.");
    }
}

// Subclass (child) — Dog IS-A Animal
public class Dog extends Animal {
    String breed;

    public Dog(String name, int age, String breed) {
        super(name, age); // call Animal's constructor
        this.breed = breed;
    }

    public void bark() {
        System.out.println(name + " says: Woof!");
    }

    public static void main(String[] args) {
        Dog d = new Dog("Buddy", 3, "Labrador");
        d.eat();    // inherited from Animal
        d.breathe();// inherited from Animal
        d.bark();   // defined in Dog
        System.out.println(d.name + " is a " + d.breed);
    }
}`,
    },
    {
      step: 2,
      title: "Method Overriding and @Override",
      explanation:
        "A subclass can redefine a method inherited from the superclass — this is overriding. The overriding method must have the same name, return type (or covariant), and parameters. @Override annotation tells the compiler to verify the override, catching typos. The overriding method cannot have more restrictive access.",
      code: `public class Animal {
    String name;
    public Animal(String name) { this.name = name; }

    public void makeSound() {
        System.out.println(name + " makes a generic sound.");
    }
}

public class Dog extends Animal {
    public Dog(String name) { super(name); }

    @Override // compiler verifies this actually overrides a parent method
    public void makeSound() {
        System.out.println(name + " says: Woof!");
    }
}

public class Cat extends Animal {
    public Cat(String name) { super(name); }

    @Override
    public void makeSound() {
        System.out.println(name + " says: Meow!");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Animal("Generic");
        Dog    d = new Dog("Buddy");
        Cat    c = new Cat("Whiskers");

        a.makeSound(); // Generic makes a generic sound.
        d.makeSound(); // Buddy says: Woof!
        c.makeSound(); // Whiskers says: Meow!
    }
}`,
    },
    {
      step: 3,
      title: "super Keyword",
      explanation:
        "super() calls the parent class constructor and must be the first statement in a subclass constructor. super.methodName() calls the parent's version of an overridden method. This is useful when the child wants to extend the parent's behaviour rather than fully replace it.",
      code: `public class Vehicle {
    String make;
    int    year;

    public Vehicle(String make, int year) {
        this.make = make;
        this.year = year;
    }

    public void describe() {
        System.out.println(year + " " + make);
    }
}

public class Car extends Vehicle {
    String model;
    int    doors;

    public Car(String make, int year, String model, int doors) {
        super(make, year); // MUST be first — calls Vehicle(make, year)
        this.model = model;
        this.doors = doors;
    }

    @Override
    public void describe() {
        super.describe();  // prints "2022 Toyota" first
        System.out.println("  Model: " + model + ", Doors: " + doors);
    }

    public static void main(String[] args) {
        Car car = new Car("Toyota", 2022, "Camry", 4);
        car.describe();
        // 2022 Toyota
        //   Model: Camry, Doors: 4
    }
}`,
    },
    {
      step: 4,
      title: "final, instanceof, Multilevel Inheritance",
      explanation:
        "final class cannot be extended (e.g., String). final method cannot be overridden. instanceof checks if an object is of a particular type. Multilevel inheritance chains classes: Animal → Mammal → Dog.",
      code: `// Multilevel inheritance: 3 levels
public class Animal {
    public void breathe() { System.out.println("Breathing"); }
}

public class Mammal extends Animal {
    public void feedYoung() { System.out.println("Feeding young with milk"); }
}

public class Dog extends Mammal {
    public void bark() { System.out.println("Woof!"); }
}

// final class — cannot be extended
final class Singleton { /* ... */ }
// class SubSingleton extends Singleton { } // COMPILE ERROR

public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog();
        dog.breathe();   // from Animal
        dog.feedYoung(); // from Mammal
        dog.bark();      // from Dog

        // instanceof operator
        System.out.println(dog instanceof Dog);    // true
        System.out.println(dog instanceof Mammal); // true
        System.out.println(dog instanceof Animal); // true

        Animal a = new Dog();
        if (a instanceof Dog d) { // pattern matching (Java 16+)
            d.bark();
        }
    }
}`,
    },
  ],
  keyTakeaways: [
    "extends creates an IS-A relationship; subclasses inherit all non-private members of the superclass.",
    "@Override annotates methods that redefine a parent's method; the compiler verifies the override is correct.",
    "super() calls the parent constructor (must be the first statement); super.method() calls the parent's method.",
    "Java supports single and multilevel inheritance but not multiple inheritance via classes.",
    "final class prevents inheritance; final method prevents overriding; instanceof tests the type of an object.",
  ],
  practiceQuestions: [
    mcq(
      "inh-mcq-1",
      "Which keyword is used to call the parent class constructor from a subclass?",
      ["this()", "parent()", "super()", "base()"],
      "super()",
      "super() calls the parent class constructor and must be the first statement in the subclass constructor. If not explicitly called, Java inserts a no-arg super() automatically."
    ),
    mcq(
      "inh-mcq-2",
      "Can a subclass override a private method of its superclass?",
      [
        "Yes, using @Override",
        "No — private methods are not inherited and cannot be overridden",
        "Yes, but only with a protected method",
        "No — only final methods can be overridden",
      ],
      "No — private methods are not inherited and cannot be overridden",
      "Private methods are not visible to subclasses, so they cannot be overridden. A subclass can define a method with the same name, but it is a new method, not an override."
    ),
    mcq(
      "inh-mcq-3",
      "What does instanceof return when checking if a Dog object is an instance of Animal (assuming Dog extends Animal)?",
      ["false", "true", "null", "Compile error"],
      "true",
      "instanceof walks up the inheritance chain. A Dog IS-A Mammal IS-A Animal, so (dog instanceof Animal) returns true."
    ),
    coding(
      "inh-coding-1",
      "Create a Shape class with a color field and a describe() method. Create Circle and Rectangle subclasses that override describe() to include their specific dimensions.",
      `public class Shape {
    // color field, constructor, describe()
}

class Circle extends Shape {
    // radius field, constructor, override describe()
}

class Rectangle extends Shape {
    // width and height fields, constructor, override describe()
}`,
      `public class Shape {
    String color;

    public Shape(String color) {
        this.color = color;
    }

    public void describe() {
        System.out.println("A " + color + " shape.");
    }
}

class Circle extends Shape {
    double radius;

    public Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }

    @Override
    public void describe() {
        System.out.printf("A %s circle with radius %.1f (area=%.2f)%n",
            color, radius, Math.PI * radius * radius);
    }
}

class Rectangle extends Shape {
    double width, height;

    public Rectangle(String color, double width, double height) {
        super(color);
        this.width  = width;
        this.height = height;
    }

    @Override
    public void describe() {
        System.out.printf("A %s rectangle %.1f x %.1f (area=%.2f)%n",
            color, width, height, width * height);
    }

    public static void main(String[] args) {
        Shape s  = new Shape("grey");
        Circle c = new Circle("red", 5.0);
        Rectangle r = new Rectangle("blue", 4.0, 6.0);
        s.describe();
        c.describe();
        r.describe();
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 11. TOPIC_POLYMORPHISM
// ─────────────────────────────────────────────
const TOPIC_POLYMORPHISM = {
  id: "polymorphism",
  title: "Polymorphism",
  courseId: "java-basics",
  section: "oop-pillars",
  prev: "inheritance",
  next: "abstraction",
  introduction:
    "Polymorphism means 'many forms' — the ability of a single interface to represent different underlying types. In Java there are two types: compile-time polymorphism (method overloading, resolved at compile time) and runtime polymorphism (method overriding + upcasting, resolved at runtime via dynamic dispatch). Runtime polymorphism allows you to write code that works with superclass references but executes the correct subclass behavior, making systems flexible and extensible.",
  realWorldAnalogy: {
    title: "Universal Remote Control",
    body: "The same 'channel up' button on a universal remote works on a Sony TV, a Samsung TV, or an LG TV — each responds differently to the same command. The remote (parent reference) sends the same signal (method call), but each TV (subclass object) responds in its own way (method overriding). You don't need to know which brand is connected — it just works.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Compile-Time Polymorphism (Overloading)",
      explanation:
        "Method overloading (already covered in Methods) is compile-time polymorphism. The compiler decides which method to call based on the method signature at compile time. It is also called static dispatch.",
      code: `public class Printer {

    // Overloaded print methods — compiler picks based on argument type
    public static void print(int value) {
        System.out.println("Integer: " + value);
    }

    public static void print(String value) {
        System.out.println("String: " + value);
    }

    public static void print(double value) {
        System.out.printf("Double: %.2f%n", value);
    }

    public static void main(String[] args) {
        print(42);       // compiler chooses print(int)    → Integer: 42
        print("Hello");  // compiler chooses print(String) → String: Hello
        print(3.14);     // compiler chooses print(double) → Double: 3.14
    }
}`,
    },
    {
      step: 2,
      title: "Runtime Polymorphism — Upcasting",
      explanation:
        "Upcasting assigns a subclass object to a superclass reference. The reference type determines what you can call (compile-time), but the actual object type determines which implementation runs (runtime). This separation is the heart of runtime polymorphism.",
      code: `class Animal {
    String name;
    public Animal(String name) { this.name = name; }
    public void makeSound() {
        System.out.println(name + " makes a generic sound.");
    }
}

class Dog extends Animal {
    public Dog(String name) { super(name); }
    @Override
    public void makeSound() { System.out.println(name + " says: Woof!"); }
}

class Cat extends Animal {
    public Cat(String name) { super(name); }
    @Override
    public void makeSound() { System.out.println(name + " says: Meow!"); }
}

public class PolymorphismDemo {
    public static void main(String[] args) {
        // Upcasting — Animal reference, Dog/Cat object
        Animal a1 = new Dog("Buddy");  // upcast: Dog → Animal
        Animal a2 = new Cat("Luna");   // upcast: Cat → Animal

        a1.makeSound(); // RUNTIME: calls Dog's makeSound → "Buddy says: Woof!"
        a2.makeSound(); // RUNTIME: calls Cat's makeSound → "Luna says: Meow!"

        // Downcasting — retrieve subclass-specific functionality
        if (a1 instanceof Dog dog) {
            dog.bark(); // 'bark' only exists on Dog
        }
    }
}`,
    },
    {
      step: 3,
      title: "Dynamic Method Dispatch",
      explanation:
        "When an overridden method is called on a superclass reference, Java determines the actual runtime type of the object and calls the appropriate version. This allows you to write code that works generically with a parent type but behaves specifically for each subclass.",
      code: `class Animal {
    String name;
    public Animal(String name) { this.name = name; }
    public void makeSound() { System.out.println(name + ": ..."); }
}
class Dog    extends Animal { public Dog(String n)   { super(n); } @Override public void makeSound() { System.out.println(name + ": Woof!"); } }
class Cat    extends Animal { public Cat(String n)   { super(n); } @Override public void makeSound() { System.out.println(name + ": Meow!"); } }
class Bird   extends Animal { public Bird(String n)  { super(n); } @Override public void makeSound() { System.out.println(name + ": Tweet!"); } }

public class DynamicDispatch {
    // Method accepts any Animal — works with all subclasses
    public static void makeItSpeak(Animal animal) {
        animal.makeSound(); // JVM picks the right version at runtime
    }

    public static void main(String[] args) {
        Animal[] zoo = { new Dog("Rex"), new Cat("Mittens"), new Bird("Tweety") };

        // Same loop, same method call — different behaviour per object
        for (Animal a : zoo) {
            makeItSpeak(a);
        }
        // Rex: Woof!
        // Mittens: Meow!
        // Tweety: Tweet!
    }
}`,
    },
    {
      step: 4,
      title: "Covariant Return Types",
      explanation:
        "An overriding method in a subclass can return a subtype of the parent method's return type. This is called a covariant return type. It allows more specific return types without breaking the contract of the parent.",
      code: `class Animal {
    public String name;
    public Animal(String name) { this.name = name; }

    // Parent method returns Animal
    public Animal create(String name) {
        return new Animal(name);
    }
}

class Dog extends Animal {
    public String breed;
    public Dog(String name) { super(name); this.breed = "Mixed"; }

    // Overriding with covariant return type: Dog is a subtype of Animal
    @Override
    public Dog create(String name) { // returns Dog instead of Animal
        return new Dog(name);
    }
}

public class CovariantDemo {
    public static void main(String[] args) {
        Dog factory = new Dog("Factory");

        // Returns Dog directly — no cast needed
        Dog newDog = factory.create("Rover");
        System.out.println("Created: " + newDog.name); // Rover

        // Via parent reference — still works
        Animal a = new Dog("Spike");
        Animal created = a.create("Buddy"); // calls Dog's create()
        System.out.println("Created via Animal ref: " + created.name);
    }
}`,
    },
  ],
  keyTakeaways: [
    "Compile-time polymorphism (overloading) is resolved by the compiler based on method signatures.",
    "Runtime polymorphism is achieved by overriding methods and upcasting subclass objects to parent references.",
    "Dynamic dispatch: the JVM determines the actual object type at runtime and calls the correct overridden method.",
    "Polymorphism lets you write general code that works with a parent type and automatically adapts to subclasses.",
  ],
  practiceQuestions: [
    mcq(
      "poly-mcq-1",
      "At what point does Java determine which overridden method to call when using a parent reference?",
      ["Compile time", "Runtime", "Class loading time", "Never — it always calls the parent's version"],
      "Runtime",
      "Java uses dynamic dispatch to resolve overridden method calls at runtime based on the actual type of the object, not the reference type."
    ),
    mcq(
      "poly-mcq-2",
      "Which of the following is an example of compile-time polymorphism?",
      ["Method overriding", "Upcasting", "Method overloading", "instanceof"],
      "Method overloading",
      "Method overloading is resolved at compile time by the compiler based on the method signature. This is compile-time (static) polymorphism. Method overriding is runtime (dynamic) polymorphism."
    ),
    mcq(
      "poly-mcq-3",
      "What is upcasting in Java?",
      [
        "Converting a subclass object to a superclass reference",
        "Converting a superclass object to a subclass reference",
        "Casting a primitive to an object",
        "Casting a double to an int",
      ],
      "Converting a subclass object to a superclass reference",
      "Upcasting assigns a subclass object to a superclass (or interface) reference. It is always safe and implicit. Example: Animal a = new Dog();"
    ),
    coding(
      "poly-coding-1",
      "Create a Payment superclass with a pay(double amount) method. Create CreditCard, PayPal, and Bitcoin subclasses. Write a checkout() method that accepts a Payment and calls pay().",
      `public class Payment {
    public void pay(double amount) {
        System.out.println("Processing payment of $" + amount);
    }
}

// Create CreditCard, PayPal, Bitcoin subclasses overriding pay()

// Write checkout(Payment p, double amount) that calls p.pay(amount)`,
      `public class Payment {
    public void pay(double amount) {
        System.out.println("Processing payment of $" + amount);
    }
}

class CreditCard extends Payment {
    @Override
    public void pay(double amount) {
        System.out.printf("CreditCard charged: $%.2f%n", amount);
    }
}

class PayPal extends Payment {
    @Override
    public void pay(double amount) {
        System.out.printf("PayPal transfer: $%.2f%n", amount);
    }
}

class Bitcoin extends Payment {
    @Override
    public void pay(double amount) {
        System.out.printf("Bitcoin payment: $%.2f (converted to BTC)%n", amount);
    }
}

class Shop {
    // Accepts any Payment subclass — runtime polymorphism
    public static void checkout(Payment p, double amount) {
        System.out.println("Checkout initiated...");
        p.pay(amount);
        System.out.println("Payment complete.");
    }

    public static void main(String[] args) {
        checkout(new CreditCard(), 99.99);
        checkout(new PayPal(),     49.50);
        checkout(new Bitcoin(),    200.00);
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 12. TOPIC_ABSTRACTION
// ─────────────────────────────────────────────
const TOPIC_ABSTRACTION = {
  id: "abstraction",
  title: "Abstraction",
  courseId: "java-basics",
  section: "oop-pillars",
  prev: "polymorphism",
  next: "strings",
  introduction:
    "Abstraction hides implementation complexity and exposes only what is necessary. In Java, abstraction is achieved through abstract classes and interfaces. An abstract class can have both abstract methods (no body, must be implemented by subclasses) and concrete methods. An interface defines a contract — a set of methods a class must implement. Java 8 added default and static methods to interfaces. A class can implement multiple interfaces but extend only one class.",
  realWorldAnalogy: {
    title: "TV Remote",
    body: "When you press 'volume up' on your TV remote, you don't need to know the electronic circuits that amplify the audio signal — you just know it gets louder. The remote (interface/abstract class) provides the buttons (method signatures) while the TV internals (concrete implementation) handle the actual work.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Abstract Classes",
      explanation:
        "An abstract class is declared with the abstract keyword. It cannot be instantiated directly. It may contain abstract methods (signature only, no body) that subclasses must implement, and concrete methods with a full implementation. Abstract classes can have constructors, fields, and non-abstract methods.",
      code: `// Abstract class — cannot be instantiated
public abstract class Shape {
    String color;

    // Constructor — called by subclasses via super()
    public Shape(String color) {
        this.color = color;
    }

    // Abstract method — no body, subclass MUST implement
    public abstract double area();

    // Abstract method
    public abstract double perimeter();

    // Concrete method — available to all subclasses as-is
    public void printInfo() {
        System.out.printf("%s %s (area=%.2f, perimeter=%.2f)%n",
            color, getClass().getSimpleName(), area(), perimeter());
    }
}

// Concrete subclass — must implement all abstract methods
class Circle extends Shape {
    double radius;

    public Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }

    @Override
    public double area()      { return Math.PI * radius * radius; }

    @Override
    public double perimeter() { return 2 * Math.PI * radius; }

    public static void main(String[] args) {
        // Shape s = new Shape("red"); // ERROR: cannot instantiate abstract class
        Circle c = new Circle("red", 5);
        c.printInfo(); // red Circle (area=78.54, perimeter=31.42)
    }
}`,
    },
    {
      step: 2,
      title: "Interfaces",
      explanation:
        "An interface is a pure contract — it declares what a class must do without specifying how. All fields in an interface are implicitly public static final (constants). Pre-Java 8, all methods were abstract. A class uses implements (not extends) and can implement multiple interfaces.",
      code: `// Interface — a contract of capabilities
public interface Drawable {
    void draw(); // implicitly public abstract
}

public interface Resizable {
    void resize(double factor); // implicitly public abstract
}

// Class implementing multiple interfaces
public class Circle implements Drawable, Resizable {
    double radius;
    String color;

    public Circle(double radius, String color) {
        this.radius = radius;
        this.color  = color;
    }

    @Override
    public void draw() {
        System.out.printf("Drawing a %s circle with radius %.1f%n", color, radius);
    }

    @Override
    public void resize(double factor) {
        radius *= factor;
        System.out.printf("Resized to radius %.1f%n", radius);
    }

    public static void main(String[] args) {
        Circle c = new Circle(5.0, "blue");
        c.draw();          // Drawing a blue circle with radius 5.0
        c.resize(2.0);     // Resized to radius 10.0
        c.draw();          // Drawing a blue circle with radius 10.0

        // Interface reference — polymorphism
        Drawable d = new Circle(3.0, "red");
        d.draw();
    }
}`,
    },
    {
      step: 3,
      title: "Default and Static Interface Methods (Java 8+)",
      explanation:
        "Java 8 added default methods (with a body) to interfaces so existing implementations don't break when new methods are added. Static interface methods belong to the interface and cannot be overridden. They provide utility functions related to the interface.",
      code: `public interface Printable {
    // Abstract method — must be implemented
    String getContent();

    // Default method — has a body; classes can override or use as-is
    default void printInfo() {
        System.out.println("Content: " + getContent());
        System.out.println("Length:  " + getContent().length() + " chars");
    }

    // Static method — called on the interface name, not on an instance
    static String version() {
        return "Printable Interface v1.0";
    }
}

class Document implements Printable {
    private String text;

    public Document(String text) { this.text = text; }

    @Override
    public String getContent() { return text; }

    // Can optionally override the default method
    // If not overridden, the default version is used
}

public class InterfaceDemo {
    public static void main(String[] args) {
        Document doc = new Document("Hello, Java Interfaces!");
        doc.printInfo();   // uses default implementation

        // Static method called on interface type
        System.out.println(Printable.version());
    }
}`,
    },
    {
      step: 4,
      title: "Abstract Class vs Interface Comparison",
      explanation:
        "Use an abstract class when subclasses share common state (fields) or common behaviour. Use an interface when you want to define a capability (can-do) that unrelated classes can implement. A class can implement many interfaces but extend only one class.",
      code: `/*
  ┌────────────────────────┬──────────────────────┬──────────────────────┐
  │ Feature                │ Abstract Class        │ Interface             │
  ├────────────────────────┼──────────────────────┼──────────────────────┤
  │ Instantiation          │ No                   │ No                   │
  │ Fields                 │ Yes (any type)        │ Only constants        │
  │ Constructors           │ Yes                  │ No                   │
  │ Concrete methods       │ Yes                  │ default/static only  │
  │ Multiple inheritance   │ No (single extends)  │ Yes (many implements)│
  │ Use case               │ IS-A (shared state)  │ CAN-DO (capability)  │
  └────────────────────────┴──────────────────────┴──────────────────────┘
*/

// IS-A → Abstract class: all vehicles share speed/fuel logic
abstract class Vehicle {
    int speed;
    public abstract void fuelType();
    public void accelerate() { speed += 10; }
}

// CAN-DO → Interface: unrelated things can both be Serializable
interface Serializable { String serialize(); }
interface Loggable     { void log(); }

class ElectricCar extends Vehicle
        implements Serializable, Loggable {

    @Override public void fuelType()  { System.out.println("Electric"); }
    @Override public String serialize() { return "{type:electric,speed:" + speed + "}"; }
    @Override public void log()         { System.out.println("ElectricCar at " + speed + " km/h"); }
}`,
    },
  ],
  keyTakeaways: [
    "Abstract classes cannot be instantiated; they define a partial implementation for subclasses to complete.",
    "Abstract methods have no body — subclasses must implement them or also be abstract.",
    "Interfaces define a pure contract; a class can implement multiple interfaces but extend only one class.",
    "Java 8+ interfaces can have default (with body) and static methods without breaking existing implementations.",
    "Use abstract classes for IS-A relationships with shared state; use interfaces for CAN-DO capabilities.",
  ],
  practiceQuestions: [
    mcq(
      "abs-mcq-1",
      "Which statement about abstract classes is correct?",
      [
        "Abstract classes can be instantiated with new",
        "Abstract classes cannot have constructors",
        "Abstract classes can have both abstract and concrete methods",
        "Abstract classes cannot have fields",
      ],
      "Abstract classes can have both abstract and concrete methods",
      "Abstract classes can mix abstract methods (no body, must be overridden) and concrete methods (with body, inherited as-is). They cannot be instantiated but can have constructors and fields."
    ),
    mcq(
      "abs-mcq-2",
      "How many interfaces can a single Java class implement?",
      ["Only one", "At most two", "At most three", "Any number"],
      "Any number",
      "A Java class can implement any number of interfaces, separated by commas. This provides a form of multiple inheritance for behavior (but not state)."
    ),
    mcq(
      "abs-mcq-3",
      "What did Java 8 add to interfaces that was not available before?",
      [
        "Abstract methods",
        "Constants (public static final fields)",
        "Default and static methods with a body",
        "The ability to be instantiated",
      ],
      "Default and static methods with a body",
      "Java 8 introduced default methods (with a body, can be overridden) and static methods (with a body, called on the interface) to interfaces. This allowed adding new methods to existing interfaces without breaking all implementing classes."
    ),
    coding(
      "abs-coding-1",
      "Create an interface Animal with eat() and sleep() methods. Create an abstract class Pet implementing Animal with a name field. Create Dog and Cat concrete classes.",
      `interface Animal {
    // eat() and sleep() methods
}

abstract class Pet implements Animal {
    // name field, constructor
}

class Dog extends Pet {
    // implement eat(), sleep(), add fetch() method
}

class Cat extends Pet {
    // implement eat(), sleep(), add purr() method
}`,
      `interface Animal {
    void eat();
    void sleep();
}

abstract class Pet implements Animal {
    String name;

    public Pet(String name) {
        this.name = name;
    }
}

class Dog extends Pet {
    public Dog(String name) { super(name); }

    @Override
    public void eat()   { System.out.println(name + " eats kibble."); }

    @Override
    public void sleep() { System.out.println(name + " sleeps in a dog bed."); }

    public void fetch() { System.out.println(name + " fetches the ball!"); }
}

class Cat extends Pet {
    public Cat(String name) { super(name); }

    @Override
    public void eat()   { System.out.println(name + " eats fish."); }

    @Override
    public void sleep() { System.out.println(name + " sleeps on the couch."); }

    public void purr()  { System.out.println(name + " purrs..."); }

    public static void main(String[] args) {
        Dog dog = new Dog("Rex");
        Cat cat = new Cat("Whiskers");

        dog.eat();   dog.sleep();   dog.fetch();
        cat.eat();   cat.sleep();   cat.purr();

        // Polymorphism — Animal reference
        Animal[] animals = { new Dog("Buddy"), new Cat("Luna") };
        for (Animal a : animals) {
            a.eat();
            a.sleep();
        }
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// EXPORT
// ─────────────────────────────────────────────
export const BASIC_JAVA_REGISTRY_PART1 = {
  "java-basics::getting-started::intro":       TOPIC_INTRO,
  "java-basics::getting-started::setup":       TOPIC_SETUP,
  "java-basics::language-basics::syntax":      TOPIC_SYNTAX,
  "java-basics::language-basics::io":          TOPIC_IO,
  "java-basics::control-flow::control-stmts":  TOPIC_CONTROL_STMTS,
  "java-basics::core-concepts::arrays":        TOPIC_ARRAYS,
  "java-basics::core-concepts::methods":       TOPIC_METHODS,
  "java-basics::core-concepts::oop-basics":    TOPIC_OOP_BASICS,
  "java-basics::oop-pillars::encapsulation":   TOPIC_ENCAPSULATION,
  "java-basics::oop-pillars::inheritance":     TOPIC_INHERITANCE,
  "java-basics::oop-pillars::polymorphism":    TOPIC_POLYMORPHISM,
  "java-basics::oop-pillars::abstraction":     TOPIC_ABSTRACTION,
};
