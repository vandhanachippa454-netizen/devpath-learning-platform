/* topicsExtended.js — Java Core extras + DSA + Spring Boot + SQL */

function mcq(id, question, options, answer, explanation) {
  return { type: "mcq", id, question, options, answer, explanation };
}
function coding(id, question, starterCode, sampleSolution) {
  return { type: "coding", id, question, starterCode, sampleSolution };
}

/* ── Java Basics: Setup ─────────────────────────────────────── */
const TOPIC_SETUP = {
  id: "setup", title: "JDK Setup & First Program",
  courseId: "java-basic", section: "basics", prev: "intro", next: "variables",
  introduction: `Setting up Java means installing the JDK (Java Development Kit), which includes the compiler (javac), the runtime (JRE), and tools for development. Once installed, you write a .java file, compile it to bytecode, and run it with the JVM — all from the command line or an IDE like IntelliJ IDEA.`,
  realWorldAnalogy: {
    title: "The Kitchen Analogy",
    body: `JRE is the kitchen — the minimum environment needed to cook (run programs).\nJDK is the full chef's toolkit — includes the kitchen plus knives, measuring cups, and recipe books (compiler, debugger, javadoc).\nYou need the JDK to develop; end users only need the JRE to run your app.`
  },
  conceptSteps: [
    {
      step: 1, title: "JDK vs JRE vs JVM",
      explanation: "Understand the three layers before installing anything.",
      code: `// JVM — Java Virtual Machine
// Executes bytecode (.class files). Platform-specific binary.

// JRE — Java Runtime Environment
// JVM + core libraries (java.lang, java.util, etc.)
// Enough to RUN Java programs.

// JDK — Java Development Kit
// JRE + javac compiler + debugger + javadoc + other tools
// Required to WRITE and COMPILE Java programs.

// Modern Java (11+): JRE is bundled inside the JDK.
// Just install the JDK and you have everything.`
    },
    {
      step: 2, title: "Install JDK & Verify",
      explanation: "Download JDK 21 (LTS) from adoptium.net or oracle.com, run the installer, then verify.",
      code: `# In your terminal / command prompt:

# Check if Java is installed:
java -version
# Expected: openjdk version "21.0.x" ...

# Check compiler:
javac -version
# Expected: javac 21.0.x

# If 'java' is not found after install, set JAVA_HOME:
# Windows (System Properties → Environment Variables):
#   JAVA_HOME = C:\\Program Files\\Java\\jdk-21
#   PATH      = %PATH%;%JAVA_HOME%\\bin

# macOS / Linux:
export JAVA_HOME=$(/usr/libexec/java_home)
export PATH=$JAVA_HOME/bin:$PATH`
    },
    {
      step: 3, title: "Write & Run Hello World",
      explanation: "Every Java program lives inside a class. The entry point is always `public static void main(String[] args)`.",
      code: `// File: HelloWorld.java
// IMPORTANT: filename must match the public class name exactly

public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");   // prints to console
        System.out.println("Java version: " +
            System.getProperty("java.version"));
    }
}

// Compile from terminal:
//   javac HelloWorld.java   → creates HelloWorld.class
//
// Run:
//   java HelloWorld         → Hello, World!
//                              Java version: 21.x.x`
    },
    {
      step: 4, title: "Using an IDE (IntelliJ IDEA)",
      explanation: "IDEs give you auto-complete, debugging, and one-click run. IntelliJ Community Edition is free.",
      code: `// IntelliJ IDEA quick setup:
// 1. File → New Project → Java
// 2. Select JDK 21 from the dropdown
// 3. Create Main.java with this content:

public class Main {
    public static void main(String[] args) {
        // Press Shift+F10 or click the green ▶ button to run
        System.out.println("Running in IntelliJ!");

        // Useful shortcuts:
        // Ctrl+Space       → auto-complete
        // Shift+F6         → rename
        // Ctrl+Alt+L       → format code
        // Alt+Enter        → quick fixes
    }
}`
    }
  ],
  keyTakeaways: [
    "JDK = JRE + compiler tools; always install JDK for development",
    "Every Java program needs a public class whose name matches the filename",
    "javac compiles .java → .class; java runs .class files",
    "Set JAVA_HOME and add to PATH if 'java' command not found",
    "IntelliJ IDEA Community Edition is the recommended free IDE"
  ],
  practiceQuestions: [
    mcq("setup-q1","Which command compiles a Java source file?",["java","javac","jvm","jdk"],1,"javac is the Java compiler. It converts .java source files to .class bytecode files."),
    mcq("setup-q2","What must match the public class name in a Java file?",["Package name","Method name","Filename","Variable name"],2,"The filename must exactly match the public class name, including case. HelloWorld.java must contain public class HelloWorld."),
    coding("setup-c1","Write a Java program that prints your name and the current Java version.",
      `public class AboutMe {\n    public static void main(String[] args) {\n        // Print your name\n        // Print Java version using System.getProperty\n    }\n}`,
      `public class AboutMe {\n    public static void main(String[] args) {\n        System.out.println("Name: Your Name");\n        System.out.println("Java: " + System.getProperty("java.version"));\n    }\n}`)
  ]
};

/* ── Java Core: Abstraction & Interfaces ───────────────────── */
const TOPIC_ABSTRACTION = {
  id: "abstraction", title: "Abstraction & Interfaces",
  courseId: "java-basic", section: "core", prev: "polymorphism", next: "generics",
  introduction: `Abstraction hides implementation details and exposes only what's necessary. Java provides two mechanisms: abstract classes (partial implementation, shared state) and interfaces (pure contracts, multiple inheritance). Choosing between them is one of the most important design decisions in Java.`,
  realWorldAnalogy: {
    title: "Remote Control Analogy",
    body: `An interface is like a TV remote's button layout — it defines WHAT buttons exist (power, volume, channel) without saying HOW they work inside.\nAn abstract class is like a base remote that already implements common buttons (power, volume) but leaves channel-specific logic to each TV brand.\nYou use the remote (interface/abstract class) without knowing the internal circuit board (implementation).`
  },
  conceptSteps: [
    {
      step: 1, title: "Abstract Classes",
      explanation: "Abstract classes can have implemented methods, constructors, and fields. They can't be instantiated directly.",
      code: `// Abstract class — partially implemented blueprint
abstract class Shape {
    String color;  // field

    Shape(String color) { this.color = color; }  // constructor

    // Abstract method — subclasses MUST implement this
    abstract double area();

    // Concrete method — shared by all shapes
    void describe() {
        System.out.println(color + " shape, area = " + area());
    }
}

class Circle extends Shape {
    double radius;
    Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }

    @Override
    double area() { return Math.PI * radius * radius; }
}

class Rectangle extends Shape {
    double w, h;
    Rectangle(String color, double w, double h) {
        super(color); this.w = w; this.h = h;
    }
    @Override
    double area() { return w * h; }
}

// Usage
Shape s = new Circle("Red", 5.0);
s.describe();  // Red shape, area = 78.53...`
    },
    {
      step: 2, title: "Interfaces",
      explanation: "Interfaces define a contract — a set of methods a class must implement. A class can implement multiple interfaces.",
      code: `// Interface — pure contract (Java 8+: can have default/static methods)
interface Printable {
    void print();  // implicitly public abstract
}

interface Saveable {
    void save(String filename);

    // Default method (Java 8+) — optional override
    default String getFormat() { return "PDF"; }
}

// Class implementing multiple interfaces
class Report implements Printable, Saveable {
    String content;

    Report(String content) { this.content = content; }

    @Override
    public void print() {
        System.out.println("Printing: " + content);
    }

    @Override
    public void save(String filename) {
        System.out.println("Saving to " + filename + "." + getFormat());
    }
}

Report r = new Report("Q4 Sales");
r.print();           // Printing: Q4 Sales
r.save("report");    // Saving to report.PDF`
    },
    {
      step: 3, title: "Abstract Class vs Interface — When to Use",
      explanation: "Use abstract class for 'is-a' with shared state/behavior. Use interface for 'can-do' capabilities.",
      code: `// USE ABSTRACT CLASS when:
// - Subclasses share common fields or constructor logic
// - You want to provide partial implementation
abstract class Vehicle {
    int speed;  // shared field
    void accelerate() { speed += 10; }  // shared behavior
    abstract void fuelType();  // each vehicle defines this
}

// USE INTERFACE when:
// - Defining a capability/role (not a type hierarchy)
// - Multiple inheritance needed
interface Flyable  { void fly(); }
interface Swimmable { void swim(); }

class Duck extends Animal implements Flyable, Swimmable {
    public void fly()  { System.out.println("Duck flying"); }
    public void swim() { System.out.println("Duck swimming"); }
}

// FUNCTIONAL INTERFACE (Java 8+) — exactly one abstract method
@FunctionalInterface
interface Calculator {
    int compute(int a, int b);
}
// Used with lambda:
Calculator add = (a, b) -> a + b;
System.out.println(add.compute(3, 4));  // 7`
    }
  ],
  keyTakeaways: [
    "Abstract classes: can have fields, constructors, partial implementation; single inheritance",
    "Interfaces: pure contract, multiple implementation allowed, default methods since Java 8",
    "Use abstract class for shared state/behavior; use interface for capabilities",
    "@FunctionalInterface marks interfaces with exactly one abstract method (for lambdas)",
    "A class can extend ONE abstract class but implement MANY interfaces"
  ],
  practiceQuestions: [
    mcq("abs-q1","Which keyword makes a class non-instantiable and forces subclasses to implement methods?",["final","static","abstract","interface"],2,"'abstract' keyword on a class prevents direct instantiation. Abstract methods inside must be implemented by concrete subclasses."),
    mcq("abs-q2","How many interfaces can a Java class implement?",["Only 1","Only 2","Up to 5","Unlimited"],3,"Java supports implementing unlimited interfaces, enabling a form of multiple inheritance for behavior contracts."),
    coding("abs-c1","Create an interface Animal with methods speak() and move(). Implement it with Dog and Bird classes.",
      `interface Animal {\n    void speak();\n    void move();\n}\n\n// TODO: implement Dog and Bird`,
      `interface Animal {\n    void speak();\n    void move();\n}\nclass Dog implements Animal {\n    public void speak() { System.out.println("Woof!"); }\n    public void move()  { System.out.println("Dog runs"); }\n}\nclass Bird implements Animal {\n    public void speak() { System.out.println("Tweet!"); }\n    public void move()  { System.out.println("Bird flies"); }\n}`)
  ]
};

/* ── Java Core: Generics ────────────────────────────────────── */
const TOPIC_GENERICS = {
  id: "generics", title: "Generics",
  courseId: "java-basic", section: "core", prev: "abstraction", next: "collections",
  introduction: `Generics allow you to write type-safe code that works with any data type. Instead of writing separate Box classes for Integer, String, etc., you write Box<T> once. The compiler catches type errors at compile time instead of runtime, eliminating ClassCastException and reducing boilerplate.`,
  realWorldAnalogy: {
    title: "The Labeled Box Analogy",
    body: `A generic Box<T> is like a shipping container with a label specifying what's inside.\nBox<Books> only accepts books — if you try to put in electronics, the warehouse (compiler) rejects it immediately.\nWithout generics, you'd have one unlabeled box where anyone could put anything, causing confusion when you open it expecting books but find electronics (ClassCastException at runtime).`
  },
  conceptSteps: [
    {
      step: 1, title: "Generic Classes",
      explanation: "T is a type parameter placeholder. The actual type is specified when creating an instance.",
      code: `// Generic class — T is the type parameter
class Box<T> {
    private T value;

    Box(T value) { this.value = value; }

    T get() { return value; }
    void set(T value) { this.value = value; }

    @Override
    public String toString() { return "Box[" + value + "]"; }
}

// Usage — type is specified at creation
Box<Integer> intBox    = new Box<>(42);
Box<String>  strBox    = new Box<>("Hello");
Box<Double>  dblBox    = new Box<>(3.14);

System.out.println(intBox.get() * 2);  // 84
System.out.println(strBox.get().toUpperCase());  // HELLO

// Compiler prevents wrong types:
// intBox.set("text");  // COMPILE ERROR — good!`
    },
    {
      step: 2, title: "Generic Methods",
      explanation: "Methods can be generic independently of their class, useful for utility methods.",
      code: `class ArrayUtils {
    // Generic method — <T> declared before return type
    public static <T> void swap(T[] arr, int i, int j) {
        T temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }

    // Generic method that returns a value
    public static <T> T getFirst(T[] arr) {
        if (arr == null || arr.length == 0) return null;
        return arr[0];
    }
}

Integer[] nums = {1, 2, 3, 4, 5};
ArrayUtils.swap(nums, 0, 4);  // Type inferred as Integer
System.out.println(Arrays.toString(nums));  // [5, 2, 3, 4, 1]

String[] words = {"apple", "banana"};
System.out.println(ArrayUtils.getFirst(words));  // apple`
    },
    {
      step: 3, title: "Bounded Type Parameters & Wildcards",
      explanation: "Use extends to restrict which types are allowed. Use wildcards (?) for flexible method parameters.",
      code: `// Upper bounded: T must be Number or a subclass
class Statistics<T extends Number> {
    private List<T> numbers;

    Statistics(List<T> numbers) { this.numbers = numbers; }

    double average() {
        return numbers.stream()
            .mapToDouble(Number::doubleValue)
            .average().orElse(0);
    }
}

Statistics<Integer> intStats = new Statistics<>(List.of(1, 2, 3, 4, 5));
System.out.println(intStats.average());  // 3.0

// Statistics<String> s = ...;  // COMPILE ERROR — String doesn't extend Number

// Wildcards — for reading from unknown generic types
// ? extends T — read-only, accepts T and subtypes (covariant)
// ? super T   — write-only, accepts T and supertypes (contravariant)
void printList(List<?> list) {
    for (Object item : list) System.out.println(item);
}

void addNumbers(List<? super Integer> list) {
    list.add(1); list.add(2); list.add(3);
}`
    }
  ],
  keyTakeaways: [
    "Generics provide compile-time type safety, eliminating ClassCastException",
    "Type parameters (T, E, K, V) are replaced by actual types at compile time (type erasure at runtime)",
    "Bounded types (<T extends Number>) restrict which types are allowed",
    "Wildcards (<?>, <? extends T>, <? super T>) allow flexible method signatures",
    "The Collections Framework (List<E>, Map<K,V>) is built entirely on generics"
  ],
  practiceQuestions: [
    mcq("gen-q1","What does <T extends Comparable<T>> mean?",["T can be any type","T must implement Comparable","T extends a class called Comparable","T is optional"],1,"This bounds T to types that implement Comparable<T>, meaning they support compareTo(). Required for sorting operations."),
    mcq("gen-q2","When are generic type parameters erased in Java?",["At runtime","At compile time","Never","When the JVM restarts"],0,"Java uses 'type erasure' — generic type info is present at compile time for safety checks, but erased at runtime. Byte code uses raw types."),
    coding("gen-c1","Write a generic Pair<A,B> class that holds two values of possibly different types.",
      `class Pair<A, B> {\n    // TODO: fields, constructor, getters\n}`,
      `class Pair<A, B> {\n    private A first;\n    private B second;\n    Pair(A first, B second) { this.first = first; this.second = second; }\n    A getFirst()  { return first; }\n    B getSecond() { return second; }\n    public String toString() { return "(" + first + ", " + second + ")"; }\n}`)
  ]
};

/* ── Java Core: File I/O ────────────────────────────────────── */
const TOPIC_IO = {
  id: "io", title: "File I/O",
  courseId: "java-basic", section: "core", prev: "generics", next: null,
  introduction: `Java's I/O system lets you read from and write to files, streams, and network connections. The classic java.io package uses streams (InputStream/OutputStream for bytes, Reader/Writer for characters). Java NIO (java.nio.file) provides the modern Path/Files API that is simpler and more powerful.`,
  realWorldAnalogy: {
    title: "The Pipe & Bucket Analogy",
    body: `Reading a file is like filling a bucket from a tap — data flows through a pipe (stream) one piece at a time.\nBufferedReader wraps the pipe with a larger bucket, so instead of reading one drop (byte) at a time, you fill the bucket (buffer) first and read from there — much faster.\nTry-with-resources automatically turns off the tap when you're done, preventing leaks.`
  },
  conceptSteps: [
    {
      step: 1, title: "Writing to a File",
      explanation: "Use FileWriter wrapped in BufferedWriter for efficient text writing. Always use try-with-resources.",
      code: `import java.io.*;
import java.nio.file.*;

public class WriteDemo {
    public static void main(String[] args) throws IOException {

        // Modern NIO approach (recommended)
        Path path = Path.of("output.txt");
        Files.writeString(path, "Hello, File I/O!\\nLine 2\\nLine 3");
        System.out.println("Written with NIO");

        // Classic approach with BufferedWriter
        // try-with-resources auto-closes the writer
        try (BufferedWriter writer = new BufferedWriter(
                new FileWriter("classic.txt"))) {
            writer.write("First line");
            writer.newLine();
            writer.write("Second line");
        }  // writer.close() called automatically here

        // Append to existing file
        try (BufferedWriter writer = new BufferedWriter(
                new FileWriter("output.txt", true))) {  // true = append
            writer.newLine();
            writer.write("Appended line");
        }
    }
}`
    },
    {
      step: 2, title: "Reading from a File",
      explanation: "BufferedReader reads line by line efficiently. Files.readAllLines() is the simplest approach.",
      code: `import java.io.*;
import java.nio.file.*;
import java.util.List;

public class ReadDemo {
    public static void main(String[] args) throws IOException {

        // NIO — read all lines at once (good for small files)
        Path path = Path.of("output.txt");
        List<String> lines = Files.readAllLines(path);
        lines.forEach(System.out::println);

        // Classic BufferedReader — line by line (good for large files)
        try (BufferedReader reader = new BufferedReader(
                new FileReader("output.txt"))) {
            String line;
            int lineNum = 1;
            while ((line = reader.readLine()) != null) {
                System.out.println(lineNum++ + ": " + line);
            }
        }

        // NIO stream approach (lazy, memory efficient)
        Files.lines(path)
             .filter(l -> l.startsWith("A"))
             .forEach(System.out::println);
    }
}`
    },
    {
      step: 3, title: "File Operations with NIO",
      explanation: "java.nio.file.Files provides utilities to copy, move, delete, and check file metadata.",
      code: `import java.nio.file.*;

public class FileOpsDemo {
    public static void main(String[] args) throws Exception {
        Path src  = Path.of("source.txt");
        Path dest = Path.of("backup/source_copy.txt");

        // Create directories if missing
        Files.createDirectories(dest.getParent());

        // Copy (REPLACE_EXISTING prevents error if dest exists)
        Files.copy(src, dest, StandardCopyOption.REPLACE_EXISTING);

        // Move / rename
        Path renamed = Path.of("backup/renamed.txt");
        Files.move(dest, renamed);

        // Check file properties
        System.out.println("Exists:   " + Files.exists(src));
        System.out.println("Size:     " + Files.size(src) + " bytes");
        System.out.println("Readable: " + Files.isReadable(src));

        // Delete
        Files.deleteIfExists(renamed);

        // List directory contents
        try (var stream = Files.list(Path.of("."))) {
            stream.filter(Files::isRegularFile)
                  .forEach(System.out::println);
        }
    }
}`
    }
  ],
  keyTakeaways: [
    "Always use try-with-resources to ensure streams/readers/writers are closed",
    "BufferedReader/BufferedWriter dramatically improve performance by reducing disk I/O calls",
    "NIO (java.nio.file.Files, Path) is the modern API — prefer it over old File class",
    "Files.readAllLines() for small files; Files.lines() stream for large files",
    "FileWriter(path, true) appends; without true it overwrites"
  ],
  practiceQuestions: [
    mcq("io-q1","Which statement correctly reads all lines from a file using NIO?",
      ["new FileReader(path)","Files.readAllLines(path)","BufferedReader.readLine()","InputStream.read()"],
      1,"Files.readAllLines(Path) reads all lines into a List<String>. It's the cleanest NIO approach for small-medium text files."),
    mcq("io-q2","What does try-with-resources guarantee?",
      ["Faster execution","Resource is closed even if an exception occurs","File is created if missing","Buffer is flushed only on success"],
      1,"Try-with-resources calls close() on the resource in the finally block, ensuring cleanup even when exceptions are thrown."),
    coding("io-c1","Write a program that reads 'data.txt' and counts the number of lines containing the word 'error' (case-insensitive).",
      `import java.nio.file.*;\n\npublic class ErrorCounter {\n    public static void main(String[] args) throws Exception {\n        // TODO: count lines containing "error"\n    }\n}`,
      `import java.nio.file.*;\nimport java.util.concurrent.atomic.AtomicLong;\n\npublic class ErrorCounter {\n    public static void main(String[] args) throws Exception {\n        long count = Files.lines(Path.of("data.txt"))\n            .filter(line -> line.toLowerCase().contains("error"))\n            .count();\n        System.out.println("Error lines: " + count);\n    }\n}`)
  ]
};

/* ── Java Advanced: Functional Programming ──────────────────── */
const TOPIC_FUNCTIONAL = {
  id: "functional", title: "Functional Programming",
  courseId: "java-basic", section: "advanced", prev: "streams", next: "jdbc",
  introduction: `Java 8 introduced lambda expressions and functional interfaces, bringing functional programming to Java. Instead of creating anonymous inner classes, you write concise lambdas. Combined with method references and the Optional class, this style produces cleaner, more expressive code.`,
  realWorldAnalogy: {
    title: "The Recipe Card Analogy",
    body: `A lambda is like a recipe written on a card — it's a piece of behavior you can pass around, store in a variable, and execute later.\nBefore Java 8, you needed a full class (a huge cookbook) just to express one recipe.\nNow you write: (ingredients) -> mix and bake — concise, portable, shareable.`
  },
  conceptSteps: [
    {
      step: 1, title: "Lambda Expressions",
      explanation: "Lambdas implement functional interfaces inline, replacing anonymous classes.",
      code: `import java.util.*;

// Before Java 8 — anonymous class
Comparator<String> oldWay = new Comparator<String>() {
    @Override
    public int compare(String a, String b) { return a.compareTo(b); }
};

// Lambda — same thing, much shorter
Comparator<String> lambda = (a, b) -> a.compareTo(b);

// Even shorter with method reference
Comparator<String> methodRef = String::compareTo;

List<String> names = new ArrayList<>(List.of("Charlie","Alice","Bob"));
names.sort(lambda);
System.out.println(names);  // [Alice, Bob, Charlie]

// Lambda stored in a variable
Runnable greet = () -> System.out.println("Hello from lambda!");
greet.run();  // Hello from lambda!

// Lambda with multiple parameters and body
// (params) -> { statements; return value; }
java.util.function.BiFunction<Integer,Integer,Integer> power =
    (base, exp) -> {
        int result = 1;
        for (int i = 0; i < exp; i++) result *= base;
        return result;
    };
System.out.println(power.apply(2, 10));  // 1024`
    },
    {
      step: 2, title: "Built-in Functional Interfaces",
      explanation: "java.util.function provides ready-made functional interfaces for common patterns.",
      code: `import java.util.function.*;

// Function<T, R> — takes T, returns R
Function<String, Integer> strLen = String::length;
System.out.println(strLen.apply("Hello"));  // 5

// Chaining functions
Function<String, String> trim   = String::trim;
Function<String, String> upper  = String::toUpperCase;
Function<String, String> process = trim.andThen(upper);
System.out.println(process.apply("  hello  "));  // HELLO

// Predicate<T> — takes T, returns boolean
Predicate<Integer> isEven   = n -> n % 2 == 0;
Predicate<Integer> isPositive = n -> n > 0;
Predicate<Integer> evenAndPositive = isEven.and(isPositive);
System.out.println(evenAndPositive.test(4));   // true
System.out.println(evenAndPositive.test(-2));  // false

// Consumer<T> — takes T, returns void
Consumer<String> printer = System.out::println;
printer.accept("Consumed!");

// Supplier<T> — takes nothing, returns T
Supplier<List<String>> listMaker = ArrayList::new;
List<String> newList = listMaker.get();`
    },
    {
      step: 3, title: "Optional — Avoiding NullPointerException",
      explanation: "Optional<T> wraps a value that may or may not be present, forcing explicit null handling.",
      code: `import java.util.Optional;

// Without Optional — NPE risk
String name = getUserName(id);  // might return null
System.out.println(name.toUpperCase());  // NPE if null!

// With Optional — explicit handling
Optional<String> optName = Optional.ofNullable(getUserName(id));

// Check and get
if (optName.isPresent()) {
    System.out.println(optName.get().toUpperCase());
}

// Functional style
optName.ifPresent(n -> System.out.println(n.toUpperCase()));

// Transform safely
String upper = optName.map(String::toUpperCase)
                      .orElse("GUEST");

// Chain operations
Optional<Integer> length = optName
    .filter(n -> n.length() > 2)
    .map(String::length);
System.out.println(length.orElse(0));

// Create Optional
Optional<String> empty    = Optional.empty();
Optional<String> present  = Optional.of("value");       // throws if null
Optional<String> nullable = Optional.ofNullable(null);  // safe`
    }
  ],
  keyTakeaways: [
    "Lambda: (params) -> expression or (params) -> { body; } — implements @FunctionalInterface",
    "Method references (Class::method) are shorthand lambdas for existing methods",
    "Function, Predicate, Consumer, Supplier — core functional interfaces in java.util.function",
    "Optional<T> makes null handling explicit, preventing NullPointerException",
    "Lambdas + Streams + Optional together form the functional programming style in Java 8+"
  ],
  practiceQuestions: [
    mcq("fn-q1","Which functional interface takes a value and returns nothing?",["Function","Supplier","Consumer","Predicate"],2,"Consumer<T> accepts one argument and returns void. Used for side effects like printing or saving."),
    mcq("fn-q2","What does Optional.orElse(default) do?",["Throws if empty","Returns value if present, else default","Always returns default","Converts to null"],1,"orElse returns the contained value if present, or the provided default value if the Optional is empty."),
    coding("fn-c1","Use Predicate and Function to filter a list to even numbers only, then double each.",
      `import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class FunctionalDemo {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1,2,3,4,5,6,7,8);\n        // TODO: filter evens, then double each\n    }\n}`,
      `import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class FunctionalDemo {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1,2,3,4,5,6,7,8);\n        Predicate<Integer> isEven = n -> n % 2 == 0;\n        Function<Integer,Integer> doubled = n -> n * 2;\n        List<Integer> result = numbers.stream()\n            .filter(isEven)\n            .map(doubled)\n            .collect(Collectors.toList());\n        System.out.println(result);  // [4, 8, 12, 16]\n    }\n}`)
  ]
};

/* ── Java Advanced: JDBC ────────────────────────────────────── */
const TOPIC_JDBC = {
  id: "jdbc", title: "JDBC & Databases",
  courseId: "java-basic", section: "advanced", prev: "functional", next: "design-patterns",
  introduction: `JDBC (Java Database Connectivity) is the standard API for connecting Java applications to relational databases. It provides a uniform interface that works with MySQL, PostgreSQL, Oracle, and others — just change the JDBC driver and connection URL. The DAO (Data Access Object) pattern keeps database logic separate from business logic.`,
  realWorldAnalogy: {
    title: "The Translator Analogy",
    body: `JDBC is like a universal translator at a UN conference. Each country (database) speaks a different language (MySQL, PostgreSQL, Oracle). The translator (JDBC driver) converts your standard English (Java JDBC API) into each country's language.\nYou speak the same English regardless of who you're talking to — just swap translators for each database.`
  },
  conceptSteps: [
    {
      step: 1, title: "Connecting to a Database",
      explanation: "DriverManager.getConnection() establishes the database connection using a JDBC URL.",
      code: `import java.sql.*;

public class JDBCDemo {
    // Connection URL format: jdbc:driver://host:port/database
    static final String URL  = "jdbc:mysql://localhost:3306/mydb";
    static final String USER = "root";
    static final String PASS = "password";

    public static void main(String[] args) {
        // try-with-resources auto-closes the connection
        try (Connection conn = DriverManager.getConnection(URL, USER, PASS)) {
            System.out.println("Connected! DB: " +
                conn.getMetaData().getDatabaseProductName());

            // Check connection
            if (!conn.isClosed()) {
                System.out.println("Connection is open");
            }
        } catch (SQLException e) {
            System.err.println("Connection failed: " + e.getMessage());
            System.err.println("SQLState: " + e.getSQLState());
        }
    }
}
// Maven dependency (pom.xml):
// <dependency>
//   <groupId>com.mysql</groupId>
//   <artifactId>mysql-connector-j</artifactId>
//   <version>8.3.0</version>
// </dependency>`
    },
    {
      step: 2, title: "Querying with PreparedStatement",
      explanation: "Always use PreparedStatement for parameterized queries — it prevents SQL injection and is more efficient.",
      code: `// NEVER do this — SQL injection risk!
// String sql = "SELECT * FROM users WHERE name = '" + name + "'";

// ALWAYS use PreparedStatement
String sql = "SELECT id, name, email FROM users WHERE age > ? AND city = ?";

try (Connection conn = DriverManager.getConnection(URL, USER, PASS);
     PreparedStatement ps = conn.prepareStatement(sql)) {

    ps.setInt(1, 18);       // ? index starts at 1
    ps.setString(2, "NYC");

    try (ResultSet rs = ps.executeQuery()) {
        while (rs.next()) {
            int    id    = rs.getInt("id");
            String name  = rs.getString("name");
            String email = rs.getString("email");
            System.out.printf("%-5d %-20s %s%n", id, name, email);
        }
    }
} catch (SQLException e) {
    e.printStackTrace();
}`
    },
    {
      step: 3, title: "Insert, Update, Delete & DAO Pattern",
      explanation: "executeUpdate() returns number of affected rows. DAO separates database logic from business logic.",
      code: `// DAO Pattern — keeps SQL out of business classes
public class UserDAO {
    private final Connection conn;
    public UserDAO(Connection conn) { this.conn = conn; }

    public int create(String name, String email) throws SQLException {
        String sql = "INSERT INTO users (name, email) VALUES (?, ?)";
        try (PreparedStatement ps = conn.prepareStatement(sql,
                Statement.RETURN_GENERATED_KEYS)) {
            ps.setString(1, name);
            ps.setString(2, email);
            int affected = ps.executeUpdate();
            try (ResultSet keys = ps.getGeneratedKeys()) {
                if (keys.next()) return keys.getInt(1);  // generated ID
            }
            return -1;
        }
    }

    public boolean update(int id, String newEmail) throws SQLException {
        String sql = "UPDATE users SET email = ? WHERE id = ?";
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, newEmail);
            ps.setInt(2, id);
            return ps.executeUpdate() > 0;
        }
    }

    public boolean delete(int id) throws SQLException {
        try (PreparedStatement ps = conn.prepareStatement(
                "DELETE FROM users WHERE id = ?")) {
            ps.setInt(1, id);
            return ps.executeUpdate() > 0;
        }
    }
}

// Transactions
conn.setAutoCommit(false);
try {
    dao.transfer(fromId, toId, amount);
    conn.commit();
} catch (SQLException e) {
    conn.rollback();
    throw e;
}`
    }
  ],
  keyTakeaways: [
    "JDBC URL format: jdbc:driver://host:port/database — change URL to switch databases",
    "Always use PreparedStatement with ? placeholders — never concatenate user input (SQL injection)",
    "try-with-resources ensures Connection, Statement, ResultSet are all closed properly",
    "executeQuery() for SELECT; executeUpdate() for INSERT/UPDATE/DELETE (returns row count)",
    "DAO pattern separates database code from business logic for testability and maintainability"
  ],
  practiceQuestions: [
    mcq("jdbc-q1","Why must you use PreparedStatement instead of Statement?",
      ["Better performance only","Prevents SQL injection and improves performance","Supports transactions","Easier syntax"],
      1,"PreparedStatement parameterizes queries with ?, preventing SQL injection attacks and enabling the DB to cache the query plan for better performance."),
    mcq("jdbc-q2","What does executeUpdate() return?",
      ["A ResultSet","The generated key","Number of rows affected","True/false"],
      2,"executeUpdate() returns an int — the number of rows affected by the INSERT, UPDATE, or DELETE statement."),
    coding("jdbc-c1","Write a method that finds a user by ID and returns their name, or null if not found.",
      `public String findNameById(Connection conn, int id) throws SQLException {\n    // TODO: query users table for given id\n    return null;\n}`,
      `public String findNameById(Connection conn, int id) throws SQLException {\n    String sql = "SELECT name FROM users WHERE id = ?";\n    try (PreparedStatement ps = conn.prepareStatement(sql)) {\n        ps.setInt(1, id);\n        try (ResultSet rs = ps.executeQuery()) {\n            return rs.next() ? rs.getString("name") : null;\n        }\n    }\n}`)
  ]
};

/* ── DSA: Stacks ────────────────────────────────────────────── */
const TOPIC_STACKS = {
  id: "stacks", title: "Stacks",
  courseId: "dsa", section: "basics", prev: "linked-list", next: "queues",
  introduction: `A Stack is a Last-In First-Out (LIFO) data structure — like a pile of plates. You can only add (push) or remove (pop) from the top. Stacks power function call management, undo/redo operations, expression evaluation, and backtracking algorithms.`,
  realWorldAnalogy: {
    title: "Stack of Plates",
    body: `Imagine a stack of plates in a cafeteria. You can only place a new plate on top (push) or take the top plate (pop). You can't take a plate from the middle without removing those above it.\nYour browser's Back button is a stack — each page visited is pushed; clicking Back pops the current page and goes to the previous one.`
  },
  conceptSteps: [
    {
      step: 1, title: "Stack Operations & ArrayDeque",
      explanation: "Java's recommended Stack implementation is ArrayDeque (not the legacy Stack class which extends Vector).",
      code: `import java.util.ArrayDeque;
import java.util.Deque;

// ArrayDeque is the preferred Stack in Java (faster than Stack class)
Deque<Integer> stack = new ArrayDeque<>();

// Push — add to top
stack.push(10);
stack.push(20);
stack.push(30);
System.out.println(stack);  // [30, 20, 10]

// Peek — view top without removing
System.out.println(stack.peek());  // 30 (still in stack)

// Pop — remove from top
System.out.println(stack.pop());   // 30
System.out.println(stack.pop());   // 20
System.out.println(stack);         // [10]

// Check empty and size
System.out.println(stack.isEmpty());  // false
System.out.println(stack.size());     // 1

// All operations: O(1) time complexity`
    },
    {
      step: 2, title: "Balanced Parentheses Problem",
      explanation: "The classic stack application: verify that brackets are properly matched and nested.",
      code: `public static boolean isBalanced(String s) {
    Deque<Character> stack = new ArrayDeque<>();

    for (char c : s.toCharArray()) {
        // Push opening brackets
        if (c == '(' || c == '{' || c == '[') {
            stack.push(c);
        }
        // For closing brackets, check matching opener
        else if (c == ')' || c == '}' || c == ']') {
            if (stack.isEmpty()) return false;  // no opener
            char top = stack.pop();
            if ((c == ')' && top != '(') ||
                (c == '}' && top != '{') ||
                (c == ']' && top != '[')) {
                return false;  // mismatch
            }
        }
    }
    return stack.isEmpty();  // all openers matched
}

System.out.println(isBalanced("({[]})"));   // true
System.out.println(isBalanced("({[})"));    // false
System.out.println(isBalanced("((())"));    // false`
    },
    {
      step: 3, title: "Implementing a Stack from Scratch",
      explanation: "Understanding the internals by building your own generic Stack.",
      code: `class Stack<T> {
    private Object[] data;
    private int top = -1;
    private int capacity;

    Stack(int capacity) {
        this.capacity = capacity;
        this.data = new Object[capacity];
    }

    void push(T item) {
        if (top == capacity - 1) throw new RuntimeException("Stack overflow");
        data[++top] = item;
    }

    @SuppressWarnings("unchecked")
    T pop() {
        if (isEmpty()) throw new RuntimeException("Stack underflow");
        T item = (T) data[top];
        data[top--] = null;  // help GC
        return item;
    }

    @SuppressWarnings("unchecked")
    T peek() {
        if (isEmpty()) throw new RuntimeException("Empty stack");
        return (T) data[top];
    }

    boolean isEmpty() { return top == -1; }
    int size()        { return top + 1; }
}`
    }
  ],
  keyTakeaways: [
    "Stack is LIFO — Last In, First Out; push/pop/peek are O(1)",
    "Use ArrayDeque in Java (not the legacy Stack class which is synchronized and slower)",
    "Applications: function call stack, undo/redo, balanced brackets, DFS traversal, expression evaluation",
    "Stack overflow occurs when push is called on a full bounded stack",
    "Java's call stack itself is a stack — each method call pushes a frame, return pops it"
  ],
  practiceQuestions: [
    mcq("stk-q1","What is the time complexity of push and pop operations on a stack?",["O(n)","O(log n)","O(1)","O(n²)"],2,"Stack push and pop always operate on the top element, requiring no traversal. Both are O(1) constant time."),
    mcq("stk-q2","Which Java class is recommended for stack operations?",["java.util.Stack","java.util.ArrayDeque","java.util.LinkedList","java.util.Vector"],1,"ArrayDeque is recommended over the legacy Stack class because it's faster (not synchronized) and implements Deque interface."),
    coding("stk-c1","Use a stack to reverse a string.",
      `import java.util.*;\npublic class ReverseString {\n    public static String reverse(String s) {\n        // TODO: use a stack to reverse\n        return "";\n    }\n}`,
      `import java.util.*;\npublic class ReverseString {\n    public static String reverse(String s) {\n        Deque<Character> stack = new ArrayDeque<>();\n        for (char c : s.toCharArray()) stack.push(c);\n        StringBuilder sb = new StringBuilder();\n        while (!stack.isEmpty()) sb.append(stack.pop());\n        return sb.toString();\n    }\n    public static void main(String[] args) {\n        System.out.println(reverse("hello")); // olleh\n    }\n}`)
  ]
};

/* ── DSA: Queues ────────────────────────────────────────────── */
const TOPIC_QUEUES = {
  id: "queues", title: "Queues",
  courseId: "dsa", section: "basics", prev: "stacks", next: "hashing",
  introduction: `A Queue is a First-In First-Out (FIFO) data structure — like a line at a ticket counter. Elements are added at the rear (enqueue) and removed from the front (dequeue). Queues are essential for BFS traversal, task scheduling, message passing, and producer-consumer patterns.`,
  realWorldAnalogy: {
    title: "The Ticket Counter Line",
    body: `People join a queue at the back and are served from the front. The first person to arrive is the first to be served — fair ordering.\nIn computing: print jobs in a printer queue, HTTP requests in a web server, messages in a Kafka topic — all use FIFO ordering.`
  },
  conceptSteps: [
    {
      step: 1, title: "Queue Operations with LinkedList & ArrayDeque",
      explanation: "Java's Queue interface is implemented by LinkedList (standard) and ArrayDeque (faster for most use cases).",
      code: `import java.util.*;

Queue<String> queue = new LinkedList<>();

// Enqueue — add to rear
queue.offer("Alice");   // offer returns false if full (safe)
queue.offer("Bob");
queue.offer("Charlie");
System.out.println(queue);  // [Alice, Bob, Charlie]

// Peek — view front without removing
System.out.println(queue.peek());    // Alice

// Dequeue — remove from front
System.out.println(queue.poll());    // Alice
System.out.println(queue.poll());    // Bob
System.out.println(queue);           // [Charlie]

// Throwing variants (throw exception on failure)
queue.add("David");    // throws IllegalStateException if full
queue.element();       // throws NoSuchElementException if empty
queue.remove();        // throws NoSuchElementException if empty

System.out.println("Size: " + queue.size());
System.out.println("Empty: " + queue.isEmpty());`
    },
    {
      step: 2, title: "PriorityQueue — Ordered Processing",
      explanation: "PriorityQueue serves elements by priority (natural order or custom comparator), not insertion order.",
      code: `import java.util.PriorityQueue;
import java.util.Comparator;

// Min-heap by default (smallest element first)
PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.offer(30); pq.offer(10); pq.offer(20);

System.out.println(pq.poll());  // 10 (smallest)
System.out.println(pq.poll());  // 20
System.out.println(pq.poll());  // 30

// Max-heap using reverse comparator
PriorityQueue<Integer> maxPQ =
    new PriorityQueue<>(Comparator.reverseOrder());
maxPQ.offer(30); maxPQ.offer(10); maxPQ.offer(20);
System.out.println(maxPQ.poll());  // 30 (largest)

// Custom objects — by deadline (urgency)
PriorityQueue<Task> taskQueue = new PriorityQueue<>(
    Comparator.comparingInt(t -> t.priority));
taskQueue.offer(new Task("Deploy", 1));   // priority 1 = urgent
taskQueue.offer(new Task("Docs", 3));
taskQueue.offer(new Task("Test", 2));

while (!taskQueue.isEmpty()) {
    System.out.println(taskQueue.poll().name);
}
// Output: Deploy, Test, Docs`
    },
    {
      step: 3, title: "Queue for BFS (Breadth-First Search)",
      explanation: "Queues naturally implement BFS — process current level before going deeper.",
      code: `// BFS on a graph using Queue
import java.util.*;

public static void bfs(Map<Integer, List<Integer>> graph, int start) {
    Set<Integer>   visited = new HashSet<>();
    Queue<Integer> queue   = new LinkedList<>();

    queue.offer(start);
    visited.add(start);

    while (!queue.isEmpty()) {
        int node = queue.poll();
        System.out.print(node + " ");

        for (int neighbor : graph.getOrDefault(node, List.of())) {
            if (!visited.contains(neighbor)) {
                visited.add(neighbor);
                queue.offer(neighbor);
            }
        }
    }
}

// Example graph: 1-2-3-4 with 1 connected to 2,3 and 2 connected to 4
Map<Integer, List<Integer>> graph = Map.of(
    1, List.of(2, 3),
    2, List.of(4),
    3, List.of(4),
    4, List.of()
);
bfs(graph, 1);  // 1 2 3 4`
    }
  ],
  keyTakeaways: [
    "Queue is FIFO — First In, First Out; enqueue at rear, dequeue from front",
    "Use offer/poll (return null on failure) over add/remove (throw exceptions)",
    "PriorityQueue orders by priority, not insertion order — backed by a min-heap",
    "BFS traversal uses a queue to process nodes level by level",
    "ArrayDeque is faster than LinkedList for most queue use cases"
  ],
  practiceQuestions: [
    mcq("que-q1","What is the order of removal in a Queue?",["Last in, first out","First in, first out","Random","Sorted order"],1,"Queue follows FIFO — the first element added is the first to be removed, like a real-world line."),
    mcq("que-q2","Which Queue implementation orders elements by their natural ordering?",["LinkedList","ArrayDeque","PriorityQueue","Stack"],2,"PriorityQueue maintains a heap ordering — elements are dequeued in natural (or comparator-defined) order, not insertion order."),
    coding("que-c1","Use a queue to print the first K unique integers from a stream.",
      `import java.util.*;\npublic class KUnique {\n    public static List<Integer> firstKUnique(int[] stream, int k) {\n        // TODO\n        return List.of();\n    }\n}`,
      `import java.util.*;\npublic class KUnique {\n    public static List<Integer> firstKUnique(int[] stream, int k) {\n        List<Integer> result = new ArrayList<>();\n        Set<Integer> seen = new HashSet<>();\n        for (int n : stream) {\n            if (seen.add(n)) {\n                result.add(n);\n                if (result.size() == k) break;\n            }\n        }\n        return result;\n    }\n}`)
  ]
};

/* ── Spring Boot: REST API ──────────────────────────────────── */
const TOPIC_REST_API = {
  id: "rest-api", title: "Building REST APIs",
  courseId: "spring-boot", section: "basics", prev: "starters", next: "dependency-injection",
  introduction: `Spring Boot makes building REST APIs simple with @RestController. You annotate a class, map methods to HTTP endpoints with @GetMapping/@PostMapping, and Spring handles serialization (Java objects ↔ JSON), routing, and error responses automatically.`,
  realWorldAnalogy: {
    title: "The Restaurant Analogy",
    body: `Your REST API is a restaurant menu. Each @GetMapping/@PostMapping is a menu item.\nThe client (browser/app) is a customer who places orders (HTTP requests).\n@RestController is the chef who receives orders and returns dishes (JSON responses).\nHTTP methods are order types: GET = ask for menu; POST = place order; PUT = modify order; DELETE = cancel.`
  },
  conceptSteps: [
    {
      step: 1, title: "Your First REST Controller",
      explanation: "@RestController + @RequestMapping sets up the base URL. @GetMapping handles GET requests.",
      code: `import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    // In-memory store (replace with DB in real app)
    private final List<Product> products = new ArrayList<>(List.of(
        new Product(1L, "Laptop",  999.0),
        new Product(2L, "Mouse",   29.0),
        new Product(3L, "Monitor", 299.0)
    ));

    // GET /api/products → returns all products as JSON
    @GetMapping
    public List<Product> getAll() {
        return products;
    }

    // GET /api/products/1 → returns product with id=1
    @GetMapping("/{id}")
    public ResponseEntity<Product> getById(@PathVariable Long id) {
        return products.stream()
            .filter(p -> p.getId().equals(id))
            .findFirst()
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
}

// Product DTO
record Product(Long id, String name, double price) {}`
    },
    {
      step: 2, title: "POST, PUT, DELETE Endpoints",
      explanation: "@RequestBody deserializes JSON from the request body into a Java object automatically.",
      code: `@RestController
@RequestMapping("/api/products")
public class ProductController {
    private final List<Product> products = new ArrayList<>();
    private long nextId = 1;

    // POST /api/products — create new product
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)   // returns 201 instead of 200
    public Product create(@RequestBody @Valid ProductRequest req) {
        Product p = new Product(nextId++, req.name(), req.price());
        products.add(p);
        return p;
    }

    // PUT /api/products/1 — update existing product
    @PutMapping("/{id}")
    public ResponseEntity<Product> update(
            @PathVariable Long id,
            @RequestBody ProductRequest req) {
        for (int i = 0; i < products.size(); i++) {
            if (products.get(i).id().equals(id)) {
                Product updated = new Product(id, req.name(), req.price());
                products.set(i, updated);
                return ResponseEntity.ok(updated);
            }
        }
        return ResponseEntity.notFound().build();
    }

    // DELETE /api/products/1
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)  // 204
    public void delete(@PathVariable Long id) {
        products.removeIf(p -> p.id().equals(id));
    }

    record ProductRequest(String name, double price) {}
}`
    },
    {
      step: 3, title: "Query Parameters & Global Exception Handling",
      explanation: "@RequestParam reads URL query parameters. @ControllerAdvice provides centralized error handling.",
      code: `// Query params: GET /api/products?minPrice=100&category=electronics
@GetMapping("/search")
public List<Product> search(
        @RequestParam(defaultValue = "0") double minPrice,
        @RequestParam(required = false) String category) {
    return products.stream()
        .filter(p -> p.price() >= minPrice)
        .toList();
}

// Global exception handler
@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(NotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
            .body(new ErrorResponse(ex.getMessage(), 404));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(
            MethodArgumentNotValidException ex) {
        String msg = ex.getBindingResult().getFieldErrors().stream()
            .map(fe -> fe.getField() + ": " + fe.getDefaultMessage())
            .collect(Collectors.joining(", "));
        return ResponseEntity.badRequest()
            .body(new ErrorResponse(msg, 400));
    }
}

record ErrorResponse(String message, int status) {}`
    }
  ],
  keyTakeaways: [
    "@RestController = @Controller + @ResponseBody; automatically serializes to JSON",
    "@GetMapping/@PostMapping/@PutMapping/@DeleteMapping map HTTP verbs to methods",
    "@PathVariable reads path segments (/api/products/{id}); @RequestParam reads query strings",
    "ResponseEntity gives full control over status code and headers",
    "@ControllerAdvice centralizes exception handling across all controllers"
  ],
  practiceQuestions: [
    mcq("rest-q1","Which annotation maps a method to handle POST /api/users?",["@RequestMapping","@GetMapping","@PostMapping","@ResponseBody"],2,"@PostMapping is the shorthand for @RequestMapping(method=POST). It maps the method to handle HTTP POST requests."),
    mcq("rest-q2","What HTTP status should a successful POST (create) return?",["200 OK","201 Created","204 No Content","202 Accepted"],1,"201 Created indicates a resource was successfully created. Use @ResponseStatus(HttpStatus.CREATED) or return ResponseEntity.created(uri)."),
    coding("rest-c1","Write a Spring Boot controller with GET /api/greet?name=Alice that returns 'Hello, Alice!'",
      `@RestController\n@RequestMapping("/api")\npublic class GreetController {\n    // TODO\n}`,
      `@RestController\n@RequestMapping("/api")\npublic class GreetController {\n    @GetMapping("/greet")\n    public String greet(@RequestParam(defaultValue = "World") String name) {\n        return "Hello, " + name + "!";\n    }\n}`)
  ]
};

/* ── Spring Boot: Dependency Injection ─────────────────────── */
const TOPIC_DI = {
  id: "dependency-injection", title: "Dependency Injection",
  courseId: "spring-boot", section: "core", prev: "rest-api", next: "spring-data",
  introduction: `Dependency Injection (DI) is the core of Spring Framework. Instead of creating objects manually with new, you declare what you need and Spring provides (injects) it. This makes components loosely coupled, easily testable, and replaceable. Spring's IoC container manages the lifecycle of all beans.`,
  realWorldAnalogy: {
    title: "The Assembly Line",
    body: `Without DI: you're a chef who grows their own vegetables, raises animals, and makes every ingredient from scratch.\nWith DI: you're a chef in a restaurant — the supplier (Spring IoC) delivers ingredients (dependencies) to you. You focus on cooking.\nIf the supplier changes (different database, different email service), you don't need to change your kitchen — just tell the supplier to deliver something different.`
  },
  conceptSteps: [
    {
      step: 1, title: "Spring Stereotypes & Component Scanning",
      explanation: "@Component, @Service, @Repository, @Controller tell Spring to manage those beans. @SpringBootApplication enables component scanning.",
      code: `// @Repository — data layer (also translates SQL exceptions)
@Repository
public class UserRepository {
    public User findById(Long id) { /* DB call */ return null; }
    public void save(User user)   { /* DB call */ }
}

// @Service — business logic layer
@Service
public class UserService {
    private final UserRepository repo;  // injected by Spring

    // Constructor injection — RECOMMENDED
    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    public User getUser(Long id) {
        User u = repo.findById(id);
        if (u == null) throw new NotFoundException("User " + id);
        return u;
    }
}

// @RestController — web layer
@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService service;  // injected

    public UserController(UserService service) { this.service = service; }

    @GetMapping("/{id}")
    public User get(@PathVariable Long id) { return service.getUser(id); }
}`
    },
    {
      step: 2, title: "Constructor vs Field Injection",
      explanation: "Constructor injection is always preferred — it makes dependencies explicit and enables easy testing.",
      code: `// ❌ Field injection — avoid in production code
@Service
public class OrderService {
    @Autowired  // Spring injects via reflection (fragile, hard to test)
    private PaymentService payment;
}

// ✅ Constructor injection — PREFERRED
@Service
public class OrderService {
    private final PaymentService payment;

    // If there's only one constructor, @Autowired is optional
    public OrderService(PaymentService payment) {
        this.payment = payment;
    }
}

// Testing with constructor injection — no Spring context needed!
class OrderServiceTest {
    @Test
    void testOrder() {
        PaymentService mockPayment = mock(PaymentService.class);
        OrderService service = new OrderService(mockPayment);  // simple!
        // test...
    }
}

// ✅ Lombok @RequiredArgsConstructor — auto-generates constructor
@Service
@RequiredArgsConstructor
public class OrderService {
    private final PaymentService payment;  // final → included in constructor
}`
    },
    {
      step: 3, title: "@Bean, @Configuration & Profiles",
      explanation: "@Configuration classes define beans explicitly when you need more control over creation.",
      code: `// @Configuration — bean factory class
@Configuration
public class AppConfig {

    // @Bean — Spring manages this object's lifecycle
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }

    @Bean
    public ModelMapper modelMapper() {
        ModelMapper mapper = new ModelMapper();
        mapper.getConfiguration().setMatchingStrategy(MatchingStrategies.STRICT);
        return mapper;
    }
}

// @Profile — different beans per environment
@Configuration
public class DataSourceConfig {

    @Bean
    @Profile("dev")   // active when spring.profiles.active=dev
    public DataSource devDataSource() {
        return new EmbeddedDatabaseBuilder()
            .setType(EmbeddedDatabaseType.H2).build();
    }

    @Bean
    @Profile("prod")  // active when spring.profiles.active=prod
    public DataSource prodDataSource() {
        return DataSourceBuilder.create()
            .url("jdbc:postgresql://prod-db:5432/app").build();
    }
}

// application.properties:
// spring.profiles.active=dev`
    }
  ],
  keyTakeaways: [
    "IoC: Spring creates and wires beans; you just declare dependencies",
    "Prefer constructor injection — explicit, testable, works with final fields",
    "@Component, @Service, @Repository, @Controller are all component-scan eligible",
    "@Configuration + @Bean for custom bean creation with full control",
    "@Profile lets you have environment-specific beans (dev/test/prod)"
  ],
  practiceQuestions: [
    mcq("di-q1","Which injection method is recommended in Spring Boot?",["Field injection (@Autowired on field)","Setter injection","Constructor injection","XML injection"],2,"Constructor injection is recommended: dependencies are explicit, fields can be final, and unit testing doesn't require Spring context."),
    mcq("di-q2","What does @Service annotation do?",["Maps HTTP requests","Marks class as a Spring-managed service bean","Connects to database","Creates REST endpoints"],1,"@Service marks the class as a Spring-managed bean in the service layer. Spring detects it via component scanning and manages its lifecycle."),
    coding("di-c1","Create a EmailService bean and inject it into a NotificationService using constructor injection.",
      `@Service\npublic class EmailService {\n    public void send(String to, String msg) {\n        System.out.println("Sending to " + to + ": " + msg);\n    }\n}\n\n@Service\npublic class NotificationService {\n    // TODO: inject EmailService via constructor\n    public void notify(String user, String msg) {\n        // TODO: use emailService.send\n    }\n}`,
      `@Service\npublic class EmailService {\n    public void send(String to, String msg) {\n        System.out.println("Sending to " + to + ": " + msg);\n    }\n}\n@Service\npublic class NotificationService {\n    private final EmailService emailService;\n    public NotificationService(EmailService emailService) {\n        this.emailService = emailService;\n    }\n    public void notify(String user, String msg) {\n        emailService.send(user, msg);\n    }\n}`)
  ]
};

/* ── SQL: DDL ───────────────────────────────────────────────── */
const TOPIC_DDL = {
  id: "ddl", title: "DDL — CREATE, ALTER, DROP",
  courseId: "sql", section: "basics", prev: "intro-sql", next: "dml",
  introduction: `DDL (Data Definition Language) defines the structure of your database — tables, columns, constraints, and indexes. CREATE builds new objects, ALTER modifies them, DROP removes them. Getting the schema right is critical because changing it later in production can be costly.`,
  realWorldAnalogy: {
    title: "Blueprint Analogy",
    body: `DDL is the architect's blueprint. CREATE TABLE is drawing a room; ALTER TABLE is renovating it; DROP TABLE is demolishing it.\nConstraints (PRIMARY KEY, FOREIGN KEY, UNIQUE) are the building codes — rules that ensure structural integrity of the data.`
  },
  conceptSteps: [
    {
      step: 1, title: "CREATE TABLE with Constraints",
      explanation: "Define columns with data types and constraints to enforce data integrity at the database level.",
      code: `-- Create a users table with common constraints
CREATE TABLE users (
    id         BIGSERIAL    PRIMARY KEY,         -- auto-increment PK
    email      VARCHAR(255) NOT NULL UNIQUE,      -- required + unique
    username   VARCHAR(50)  NOT NULL,
    first_name VARCHAR(100),                      -- nullable
    last_name  VARCHAR(100),
    age        INT          CHECK (age >= 0 AND age <= 150),
    role       VARCHAR(20)  DEFAULT 'USER',       -- default value
    created_at TIMESTAMPTZ  DEFAULT CURRENT_TIMESTAMP,
    is_active  BOOLEAN      DEFAULT TRUE
);

-- Create orders table with foreign key
CREATE TABLE orders (
    id         BIGSERIAL PRIMARY KEY,
    user_id    BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    total      DECIMAL(10, 2) NOT NULL CHECK (total >= 0),
    status     VARCHAR(20) DEFAULT 'PENDING',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Composite unique constraint
CREATE TABLE user_roles (
    user_id BIGINT REFERENCES users(id),
    role    VARCHAR(50),
    PRIMARY KEY (user_id, role)  -- composite primary key
);`
    },
    {
      step: 2, title: "ALTER TABLE",
      explanation: "Modify existing tables — add/drop columns, rename, add constraints, change data types.",
      code: `-- Add a new column
ALTER TABLE users ADD COLUMN phone VARCHAR(20);

-- Add column with constraint
ALTER TABLE users ADD COLUMN bio TEXT;

-- Drop a column
ALTER TABLE users DROP COLUMN bio;

-- Rename a column
ALTER TABLE users RENAME COLUMN username TO user_handle;

-- Change column type (be careful — may fail if data incompatible)
ALTER TABLE users ALTER COLUMN phone TYPE VARCHAR(30);

-- Add a constraint to existing table
ALTER TABLE users ADD CONSTRAINT chk_email
    CHECK (email LIKE '%@%.%');

-- Add a foreign key
ALTER TABLE orders ADD CONSTRAINT fk_orders_users
    FOREIGN KEY (user_id) REFERENCES users(id);

-- Drop a constraint
ALTER TABLE users DROP CONSTRAINT chk_email;

-- Rename table
ALTER TABLE user_roles RENAME TO roles;`
    },
    {
      step: 3, title: "DROP, TRUNCATE & CREATE INDEX",
      explanation: "Remove objects carefully — DROP is permanent. CREATE INDEX speeds up queries on large tables.",
      code: `-- DROP TABLE — removes table and all data permanently
DROP TABLE IF EXISTS temp_data;  -- IF EXISTS prevents error

-- TRUNCATE — removes all rows but keeps table structure (faster than DELETE)
TRUNCATE TABLE logs;              -- immediate, not logged per-row
TRUNCATE TABLE orders RESTART IDENTITY;  -- resets auto-increment

-- CREATE INDEX — speeds up SELECT WHERE and JOIN on large tables
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_orders_user  ON orders(user_id);

-- Composite index — best for queries filtering on both columns
CREATE INDEX idx_orders_status_date ON orders(status, created_at);

-- Unique index (alternative to UNIQUE constraint)
CREATE UNIQUE INDEX idx_users_phone ON users(phone)
    WHERE phone IS NOT NULL;  -- partial index

-- Full-text search index (PostgreSQL)
CREATE INDEX idx_users_name_fts ON users
    USING GIN (to_tsvector('english', first_name || ' ' || last_name));

-- View indexes
SELECT indexname, indexdef FROM pg_indexes
WHERE tablename = 'users';`
    }
  ],
  keyTakeaways: [
    "CREATE TABLE defines structure; always specify data types and constraints upfront",
    "PRIMARY KEY = NOT NULL + UNIQUE; FOREIGN KEY enforces referential integrity",
    "ALTER TABLE modifies structure; test on dev before running in production",
    "DROP removes permanently; use IF EXISTS to avoid errors; TRUNCATE is faster than DELETE ALL",
    "Indexes speed up reads but slow down writes; add indexes for frequently queried columns"
  ],
  practiceQuestions: [
    mcq("ddl-q1","Which constraint ensures no two rows have the same value in a column?",["PRIMARY KEY","NOT NULL","UNIQUE","FOREIGN KEY"],2,"UNIQUE constraint ensures all values in the column are distinct. PRIMARY KEY also implies uniqueness but additionally means the row identifier."),
    mcq("ddl-q2","What is the difference between DROP TABLE and TRUNCATE TABLE?",
      ["No difference","DROP removes structure+data; TRUNCATE removes only data","TRUNCATE removes structure; DROP removes data","Both are reversible"],
      1,"DROP TABLE removes the table definition and all data permanently. TRUNCATE removes all rows but preserves the table structure for future use."),
    coding("ddl-c1","Write SQL to create a products table with id (PK), name, price (must be positive), and category columns.",
      `-- Create products table\n-- TODO`,
      `CREATE TABLE products (\n    id       BIGSERIAL    PRIMARY KEY,\n    name     VARCHAR(200) NOT NULL,\n    price    DECIMAL(10,2) NOT NULL CHECK (price > 0),\n    category VARCHAR(100),\n    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP\n);`)
  ]
};

/* ── SQL: Joins ─────────────────────────────────────────────── */
const TOPIC_JOINS = {
  id: "joins", title: "JOINs",
  courseId: "sql", section: "basics", prev: "select", next: "subqueries",
  introduction: `JOINs combine rows from two or more tables based on a related column. They're the heart of relational database queries. Understanding INNER, LEFT, RIGHT, FULL OUTER, and SELF joins is fundamental to writing useful database queries.`,
  realWorldAnalogy: {
    title: "The Attendance + Grade Sheet",
    body: `INNER JOIN = students who are on BOTH the attendance AND grade sheet.\nLEFT JOIN = all students on the attendance list; if no grade exists, leave it blank.\nRIGHT JOIN = all students with grades; if they skipped attendance, show them anyway.\nFULL OUTER JOIN = all students from both lists, blanks where data is missing.`
  },
  conceptSteps: [
    {
      step: 1, title: "INNER JOIN",
      explanation: "Returns only rows with matching values in BOTH tables.",
      code: `-- Sample tables
-- employees: id, name, dept_id, salary
-- departments: id, name, manager_id

-- INNER JOIN — only employees WITH a matching department
SELECT e.name AS employee, d.name AS department, e.salary
FROM employees e
INNER JOIN departments d ON e.dept_id = d.id
ORDER BY d.name, e.salary DESC;

-- Multiple JOINs
SELECT e.name, d.name AS dept, m.name AS manager
FROM employees e
INNER JOIN departments d ON e.dept_id = d.id
INNER JOIN employees m  ON d.manager_id = m.id;   -- self-referencing

-- JOIN with WHERE filter
SELECT e.name, d.name AS dept
FROM employees e
JOIN departments d ON e.dept_id = d.id
WHERE d.name = 'Engineering' AND e.salary > 80000;`
    },
    {
      step: 2, title: "LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN",
      explanation: "Outer joins preserve rows from one or both tables even when there's no match.",
      code: `-- LEFT JOIN — all employees, even those without a department
SELECT e.name, COALESCE(d.name, 'No Department') AS dept
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.id;
-- Employees with NULL dept_id will appear with 'No Department'

-- Find employees WITHOUT a department (anti-join pattern)
SELECT e.name
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.id
WHERE d.id IS NULL;  -- no matching department

-- RIGHT JOIN — all departments, even empty ones
SELECT d.name AS dept, COUNT(e.id) AS headcount
FROM employees e
RIGHT JOIN departments d ON e.dept_id = d.id
GROUP BY d.name;

-- FULL OUTER JOIN — all rows from both tables
SELECT e.name, d.name
FROM employees e
FULL OUTER JOIN departments d ON e.dept_id = d.id;
-- Shows unmatched rows from both sides with NULLs`
    },
    {
      step: 3, title: "CROSS JOIN & SELF JOIN",
      explanation: "CROSS JOIN produces a cartesian product. SELF JOIN joins a table to itself.",
      code: `-- CROSS JOIN — every combination (cartesian product)
-- Useful for generating test data or combinations
SELECT c.color, s.size
FROM colors c CROSS JOIN sizes s;
-- If colors has 3 rows and sizes has 4, result has 3×4=12 rows

-- SELF JOIN — a table joined to itself
-- Find employees and their managers (both in employees table)
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;

-- Find pairs of employees in the same department
SELECT a.name AS emp1, b.name AS emp2, a.dept_id
FROM employees a
JOIN employees b ON a.dept_id = b.dept_id
WHERE a.id < b.id;  -- a.id < b.id prevents (A,B) and (B,A) duplicates

-- JOIN with aggregation
SELECT d.name, COUNT(e.id) AS count, AVG(e.salary) AS avg_salary
FROM departments d
LEFT JOIN employees e ON e.dept_id = d.id
GROUP BY d.id, d.name
HAVING COUNT(e.id) > 2
ORDER BY avg_salary DESC;`
    }
  ],
  keyTakeaways: [
    "INNER JOIN: rows matching in BOTH tables; most common type",
    "LEFT JOIN: all rows from left table + matching from right (NULLs for no match)",
    "RIGHT JOIN: all rows from right table + matching from left (rarely needed — rewrite as LEFT)",
    "FULL OUTER JOIN: all rows from both tables, NULLs where no match",
    "Anti-join: LEFT JOIN + WHERE right.id IS NULL finds unmatched rows"
  ],
  practiceQuestions: [
    mcq("join-q1","Which JOIN returns only rows with matching values in both tables?",["LEFT JOIN","RIGHT JOIN","INNER JOIN","FULL OUTER JOIN"],2,"INNER JOIN returns the intersection — only rows where the join condition is true in both tables."),
    mcq("join-q2","How do you find customers who have NEVER placed an order?",
      ["INNER JOIN orders","LEFT JOIN orders WHERE order.id IS NULL","RIGHT JOIN orders","CROSS JOIN orders"],
      1,"Use LEFT JOIN to keep all customers, then filter WHERE order column IS NULL — this is the anti-join pattern for 'not in related table'."),
    coding("join-c1","Write SQL to list all departments and the number of employees in each (include empty departments).",
      `-- tables: employees(id, name, dept_id), departments(id, name)\n-- TODO`,
      `SELECT d.name AS department,\n       COUNT(e.id) AS employee_count\nFROM departments d\nLEFT JOIN employees e ON e.dept_id = d.id\nGROUP BY d.id, d.name\nORDER BY employee_count DESC;`)
  ]
};

/* ── Kafka: Introduction ────────────────────────────────────── */
const TOPIC_KAFKA_INTRO = {
  id: "intro-kafka", title: "Kafka Introduction",
  courseId: "kafka", section: "basics", prev: null, next: "topics",
  introduction: `Apache Kafka is a distributed event streaming platform built for high-throughput, fault-tolerant, real-time data pipelines. Originally created at LinkedIn, it handles trillions of events per day at companies like Netflix, Uber, and Airbnb. Kafka stores streams of records in topics and lets many producers write and many consumers read simultaneously.`,
  realWorldAnalogy: {
    title: "The Newspaper Publishing Analogy",
    body: `Kafka is like a newspaper distribution system.\nProducers are journalists who publish articles (events) to sections (topics).\nThe newspaper archive (broker) stores every issue ever published.\nConsumers are subscribers who can read any issue at any time — even weeks-old issues — and each has their own reading progress.\nMultiple subscribers can read the same newspaper simultaneously without affecting each other.`
  },
  conceptSteps: [
    {
      step: 1, title: "Why Kafka? The Problem It Solves",
      explanation: "Traditional point-to-point messaging doesn't scale. Kafka decouples producers from consumers.",
      code: `// WITHOUT Kafka: tight coupling
// Service A calls Service B directly
// Problems:
//   - If B is down, A fails
//   - B can't keep up → A blocks
//   - Adding service C means changing A

// WITH Kafka: loose coupling via events
// Service A → publishes "UserRegistered" event → Kafka topic
//
// Service B (Email)    → subscribes, sends welcome email
// Service C (Analytics)→ subscribes, updates user count
// Service D (CRM)     → subscribes, creates CRM record
//
// Benefits:
// - A doesn't know about B, C, D
// - B, C, D process at their own pace
// - New consumers can be added without changing A
// - Events are stored and replayable
// - Handles millions of events/second

// Real-world Kafka use cases:
// 1. Activity tracking  — every click/view at LinkedIn
// 2. Log aggregation    — collecting logs from 1000s of servers
// 3. Stream processing  — real-time fraud detection
// 4. Event sourcing     — rebuilding state from event history
// 5. Metrics            — monitoring dashboards`
    },
    {
      step: 2, title: "Core Concepts: Broker, Topic, Partition, Offset",
      explanation: "Understanding Kafka's data model is key to using it correctly.",
      code: `/*
  KAFKA CLUSTER
  ┌─────────────────────────────────────────────────────┐
  │  BROKER 1          BROKER 2          BROKER 3        │
  │  (server)          (server)          (server)        │
  └─────────────────────────────────────────────────────┘

  TOPIC: "user-events"  (replication-factor=3, partitions=4)
  ┌─────────────────────────────────────────────────────┐
  │  Partition 0: [msg0] [msg1] [msg2] [msg3]  ← append │
  │  Partition 1: [msg0] [msg1] [msg2]          ← append │
  │  Partition 2: [msg0] [msg1] [msg3]          ← append │
  │  Partition 3: [msg0] [msg1]                 ← append │
  └─────────────────────────────────────────────────────┘
  Each message has an OFFSET (position within partition)
  Messages are IMMUTABLE once written
  Retention: default 7 days (configurable, even forever)

  Consumer tracks its own offset per partition:
  Consumer A: { partition-0: offset-3, partition-1: offset-2 }
  Consumer B: { partition-0: offset-1, partition-1: offset-0 }
  (B is behind, can catch up without affecting A)
*/`
    },
    {
      step: 3, title: "Quick Start: Spring Boot + Kafka",
      explanation: "Set up a Spring Boot Kafka producer and consumer in minutes.",
      code: `// application.properties
spring.kafka.bootstrap-servers=localhost:9092
spring.kafka.consumer.group-id=my-app
spring.kafka.consumer.auto-offset-reset=earliest

// Producer — sends messages to a topic
@Service
public class OrderProducer {
    private final KafkaTemplate<String, String> kafka;

    public OrderProducer(KafkaTemplate<String, String> kafka) {
        this.kafka = kafka;
    }

    public void publishOrder(String orderId) {
        kafka.send("orders", orderId, "Order placed: " + orderId);
        System.out.println("Published: " + orderId);
    }
}

// Consumer — listens for messages
@Service
public class OrderConsumer {

    @KafkaListener(topics = "orders", groupId = "fulfillment")
    public void handle(String message,
                       @Header(KafkaHeaders.RECEIVED_PARTITION) int partition,
                       @Header(KafkaHeaders.OFFSET) long offset) {
        System.out.printf("Received [partition=%d offset=%d]: %s%n",
            partition, offset, message);
    }
}

// Docker Compose for local Kafka:
// docker run -p 9092:9092 apache/kafka:3.7.0`
    }
  ],
  keyTakeaways: [
    "Kafka is a distributed log — events are written once and consumed many times",
    "Topics are divided into partitions for parallelism; each partition is ordered",
    "Consumers track their own offsets — they can replay events by resetting the offset",
    "Kafka retains messages for a configurable period (default 7 days)",
    "Producer-consumer decoupling: producers and consumers evolve independently"
  ],
  practiceQuestions: [
    mcq("kfk-q1","What is an offset in Kafka?",
      ["Size of a message","Consumer group ID","Position of a message within a partition","Replication factor"],
      2,"The offset is a sequential integer that uniquely identifies each message within a partition. Consumers track their offset to know where to continue reading."),
    mcq("kfk-q2","What happens to a Kafka topic message after it's consumed?",
      ["It's deleted","It stays in the topic until retention expires","It moves to a dead-letter queue","It's archived to S3 automatically"],
      1,"Unlike traditional queues, Kafka doesn't delete messages after consumption. Messages stay until the retention period (default 7 days) expires, enabling replay."),
    coding("kfk-c1","Write a Kafka producer config that sets compression to snappy and batch size to 32KB.",
      `@Configuration\npublic class KafkaProducerConfig {\n    @Bean\n    public ProducerFactory<String, String> producerFactory() {\n        Map<String, Object> props = new HashMap<>();\n        // TODO: add compression and batch size\n        return new DefaultKafkaProducerFactory<>(props);\n    }\n}`,
      `@Configuration\npublic class KafkaProducerConfig {\n    @Bean\n    public ProducerFactory<String, String> producerFactory() {\n        Map<String, Object> props = new HashMap<>();\n        props.put(ProducerConfig.BOOTSTRAP_SERVERS_CONFIG, "localhost:9092");\n        props.put(ProducerConfig.KEY_SERIALIZER_CLASS_CONFIG, StringSerializer.class);\n        props.put(ProducerConfig.VALUE_SERIALIZER_CLASS_CONFIG, StringSerializer.class);\n        props.put(ProducerConfig.COMPRESSION_TYPE_CONFIG, "snappy");\n        props.put(ProducerConfig.BATCH_SIZE_CONFIG, 32 * 1024);  // 32KB\n        props.put(ProducerConfig.LINGER_MS_CONFIG, 5);  // wait 5ms to batch\n        return new DefaultKafkaProducerFactory<>(props);\n    }\n}`)
  ]
};

/* ── AWS: Cloud Computing Introduction ─────────────────────── */
const TOPIC_CLOUD_INTRO = {
  id: "cloud-intro", title: "Cloud Computing Intro",
  courseId: "aws", section: "basics", prev: null, next: "ec2",
  introduction: `Cloud computing provides on-demand access to computing resources — servers, storage, databases, networking — over the internet, with pay-per-use pricing. AWS (Amazon Web Services) is the world's largest cloud provider, with 33% market share. Instead of buying physical servers, you rent capacity from AWS and scale instantly.`,
  realWorldAnalogy: {
    title: "The Electricity Grid Analogy",
    body: `Before electricity grids, every factory had to build its own power plant. Today, you just plug in and pay for what you use.\nCloud computing did the same for computing infrastructure. Before AWS, companies bought servers, hired staff to maintain them, and over-provisioned for peak loads.\nNow you "plug in" to AWS and pay only for the compute, storage, and bandwidth you actually use — scaling up in minutes for peak traffic and scaling down when not needed.`
  },
  conceptSteps: [
    {
      step: 1, title: "Service Models: IaaS, PaaS, SaaS",
      explanation: "Different abstraction levels — the higher up the stack, the less you manage.",
      code: `/*
  ON-PREMISES: You manage everything
  ┌────────────────────────────────────┐
  │ Application   ← you               │
  │ Data          ← you               │
  │ Runtime       ← you               │
  │ Middleware    ← you               │
  │ OS            ← you               │
  │ Virtualization← you               │
  │ Servers       ← you               │
  │ Storage       ← you               │
  │ Networking    ← you               │
  └────────────────────────────────────┘

  IaaS (Infrastructure): AWS EC2, S3, VPC
  ┌────────────────────────────────────┐
  │ Application   ← you               │
  │ Data          ← you               │
  │ Runtime       ← you               │
  │ Middleware    ← you               │
  │ OS            ← you               │
  │ Virtualization← AWS manages       │
  │ Servers       ← AWS manages       │
  └────────────────────────────────────┘

  PaaS (Platform): Elastic Beanstalk, RDS
  ┌────────────────────────────────────┐
  │ Application   ← you               │
  │ Data          ← you               │
  │ Runtime       ← AWS manages       │
  │ OS            ← AWS manages       │
  └────────────────────────────────────┘

  SaaS (Software): Gmail, Salesforce, Jira
  ┌────────────────────────────────────┐
  │ Everything    ← provider manages  │
  │ You just USE the software         │
  └────────────────────────────────────┘
*/`
    },
    {
      step: 2, title: "AWS Regions, Availability Zones & Edge Locations",
      explanation: "AWS's global infrastructure provides high availability and low latency worldwide.",
      code: `/*
  AWS GLOBAL INFRASTRUCTURE (2024):
  ├── 33 Regions (geographic areas: us-east-1, eu-west-1, ap-southeast-1...)
  │     Each Region is a separate geographic area
  │     Data doesn't leave a Region without explicit permission
  │
  ├── 105 Availability Zones (AZs) — 3+ per Region
  │     Each AZ = 1+ data centers with independent power/cooling/networking
  │     AZs in a Region are connected by low-latency private fiber
  │     Deploy across AZs for fault tolerance
  │
  └── 600+ Edge Locations (CloudFront CDN points of presence)
        Cache content close to users worldwide

  CHOOSING A REGION:
  1. Compliance — data residency laws (GDPR → EU regions)
  2. Latency    — choose region closest to your users
  3. Cost       — prices vary by region (us-east-1 is usually cheapest)
  4. Services   — not all services in all regions

  AVAILABILITY ZONE BEST PRACTICE:
  ┌──── us-east-1 (N. Virginia) ────────────────────┐
  │  AZ: us-east-1a    AZ: us-east-1b    us-east-1c │
  │  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
  │  │ App      │  │ App      │  │ App      │       │
  │  │ Server   │  │ Server   │  │ Server   │       │
  │  └────┬─────┘  └────┬─────┘  └────┬─────┘       │
  │  (if 1a fails, 1b and 1c keep serving traffic)   │
  └─────────────────────────────────────────────────┘
*/`
    },
    {
      step: 3, title: "AWS Free Tier & Core Services Overview",
      explanation: "AWS offers a free tier for learning. Key services every developer needs to know.",
      code: `/*
  AWS FREE TIER (always free or 12-month trial):
  ┌─────────────────────────────────────────────────┐
  │ Service          Free Tier Limit                 │
  │─────────────────────────────────────────────────│
  │ EC2              750 hrs/month (t2.micro)        │
  │ S3               5 GB storage                   │
  │ RDS              750 hrs/month (db.t3.micro)     │
  │ Lambda           1M requests/month               │
  │ CloudFront       1 TB data transfer              │
  │ DynamoDB         25 GB storage                   │
  └─────────────────────────────────────────────────┘

  CORE AWS SERVICES BY CATEGORY:
  Compute:    EC2, Lambda, ECS, EKS, Fargate
  Storage:    S3, EBS, EFS, Glacier
  Database:   RDS, DynamoDB, ElastiCache, Redshift
  Networking: VPC, Route53, CloudFront, API Gateway
  Security:   IAM, KMS, Secrets Manager, WAF
  DevOps:     CodePipeline, CodeBuild, CloudFormation
  Monitoring: CloudWatch, X-Ray, CloudTrail

  Getting started:
  1. Create AWS account (aws.amazon.com)
  2. Enable MFA on root account
  3. Create IAM user (never use root for daily tasks)
  4. Install AWS CLI: aws configure
*/

// AWS CLI example
// aws configure
// AWS Access Key ID: AKIA...
// AWS Secret Access Key: ****
// Default region: us-east-1
// Default output format: json`
    }
  ],
  keyTakeaways: [
    "IaaS → PaaS → SaaS: increasing abstraction, decreasing control over infrastructure",
    "AWS has 33+ Regions; deploy across 3+ Availability Zones for high availability",
    "Pay-as-you-go: no upfront costs, scale instantly, stop paying when you stop using",
    "Free tier: EC2 t2.micro (750hrs), S3 (5GB), Lambda (1M requests) — perfect for learning",
    "Always use IAM users/roles — never use root account for daily operations"
  ],
  practiceQuestions: [
    mcq("aws-q1","What is the difference between a Region and an Availability Zone?",
      ["Same thing","Region is a group of AZs; AZ is a data center cluster within a Region","AZ is bigger than Region","Region is a single data center"],
      1,"A Region is a geographic area containing 2+ Availability Zones. Each AZ is one or more physically separate data centers with independent power and networking."),
    mcq("aws-q2","Which AWS service model gives you the most control over the OS and runtime?",
      ["SaaS","PaaS","IaaS","FaaS"],
      2,"IaaS (like EC2) gives you a virtual machine where you control the OS, runtime, middleware, and application. PaaS/SaaS abstract these layers away."),
    coding("aws-c1","Write AWS CLI commands to list all S3 buckets and create a new one called 'my-app-assets'.",
      `# TODO: AWS CLI commands`,
      `# List all S3 buckets\naws s3 ls\n\n# Create a new bucket (bucket names must be globally unique)\naws s3 mb s3://my-app-assets-$(date +%s) --region us-east-1\n\n# Or with explicit name\naws s3api create-bucket \\\n  --bucket my-app-assets \\\n  --region us-east-1\n\n# List contents of bucket\naws s3 ls s3://my-app-assets/`)
  ]
};

/* ── Kubernetes: Introduction ───────────────────────────────── */
const TOPIC_K8S_INTRO = {
  id: "k8s-intro", title: "Kubernetes Introduction",
  courseId: "kubernetes", section: "basics", prev: null, next: "pods",
  introduction: `Kubernetes (K8s) is an open-source container orchestration platform originally created by Google. It automates deployment, scaling, and management of containerized applications. Instead of manually running Docker containers, you declare the desired state and Kubernetes ensures it's always maintained — if a container crashes, K8s restarts it automatically.`,
  realWorldAnalogy: {
    title: "The Airport Ground Control",
    body: `Docker containers are airplanes. Running them manually is like manually directing every airplane with no control tower.\nKubernetes is the airport ground control system: it knows which runways (nodes) are available, assigns airplanes (containers) to runways, reroutes when a runway is blocked (node fails), and manages take-off schedules (deployments and scaling).`
  },
  conceptSteps: [
    {
      step: 1, title: "K8s Architecture: Control Plane & Worker Nodes",
      explanation: "Kubernetes has a master (control plane) that orchestrates worker nodes where containers actually run.",
      code: `/*
  KUBERNETES CLUSTER ARCHITECTURE
  ┌─────────────────────────────────────────────────────────┐
  │  CONTROL PLANE (Master Node)                            │
  │  ┌─────────────┐ ┌──────────┐ ┌────────────────────┐  │
  │  │ API Server  │ │Scheduler │ │Controller Manager   │  │
  │  │(kubectl     │ │(assigns  │ │(watches desired vs  │  │
  │  │ talks here) │ │pods to   │ │ actual state)       │  │
  │  └─────────────┘ │nodes)    │ └────────────────────┘  │
  │                  └──────────┘                          │
  │  ┌──────────────────────────────────────────────────┐  │
  │  │ etcd (distributed key-value store — cluster state│  │
  │  └──────────────────────────────────────────────────┘  │
  └─────────────────────────────────────────────────────────┘

  WORKER NODES (where your containers run)
  ┌───────────────────────┐  ┌───────────────────────┐
  │  NODE 1               │  │  NODE 2               │
  │  ┌──────┐ ┌────────┐  │  │  ┌──────┐ ┌────────┐  │
  │  │kubelet│ │kube-  │  │  │  │kubelet│ │kube-  │  │
  │  │      │ │proxy  │  │  │  │      │ │proxy  │  │
  │  └──────┘ └────────┘  │  │  └──────┘ └────────┘  │
  │  ┌──────────────────┐ │  │  ┌──────────────────┐ │
  │  │ Pod (containers) │ │  │  │ Pod (containers) │ │
  │  └──────────────────┘ │  │  └──────────────────┘ │
  └───────────────────────┘  └───────────────────────┘
*/`
    },
    {
      step: 2, title: "kubectl — The K8s CLI",
      explanation: "kubectl is your command-line interface to interact with the Kubernetes API server.",
      code: `# Install kubectl and set up a local cluster with minikube
# minikube start  (creates a local single-node K8s cluster)

# Cluster info
kubectl cluster-info
kubectl get nodes         # list all worker nodes
kubectl describe node minikube  # detailed node info

# Common resource commands
kubectl get pods          # list pods in default namespace
kubectl get pods -A       # list pods in ALL namespaces
kubectl get pods -o wide  # with IP and node info

kubectl describe pod my-pod  # detailed pod info
kubectl logs my-pod          # container logs
kubectl logs -f my-pod       # follow (tail -f) logs

# Execute a command inside a running container
kubectl exec -it my-pod -- /bin/bash

# Apply a YAML manifest
kubectl apply -f deployment.yaml
kubectl delete -f deployment.yaml

# Scaling
kubectl scale deployment my-app --replicas=5

# Port-forward for local testing (no Ingress needed)
kubectl port-forward pod/my-pod 8080:8080`
    },
    {
      step: 3, title: "Your First Deployment YAML",
      explanation: "Kubernetes is declarative — you describe WHAT you want, not HOW to achieve it.",
      code: `# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-spring-app
  labels:
    app: spring-app
spec:
  replicas: 3               # run 3 copies at all times
  selector:
    matchLabels:
      app: spring-app
  template:
    metadata:
      labels:
        app: spring-app
    spec:
      containers:
      - name: spring-app
        image: myrepo/spring-app:1.0.0
        ports:
        - containerPort: 8080
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"    # 250 millicores = 0.25 CPU
          limits:
            memory: "512Mi"
            cpu: "500m"
        env:
        - name: SPRING_PROFILES_ACTIVE
          value: "prod"
        livenessProbe:
          httpGet:
            path: /actuator/health
            port: 8080
          initialDelaySeconds: 30
          periodSeconds: 10
---
# service.yaml
apiVersion: v1
kind: Service
metadata:
  name: my-spring-app-svc
spec:
  selector:
    app: spring-app
  ports:
  - port: 80
    targetPort: 8080
  type: LoadBalancer`
    }
  ],
  keyTakeaways: [
    "K8s manages desired state: declare what you want, K8s makes it happen and keeps it that way",
    "Control plane (API server, scheduler, controller manager, etcd) orchestrates worker nodes",
    "kubectl is the CLI for all K8s operations: apply, get, describe, logs, exec",
    "YAML manifests are declarative — version-controlled infrastructure",
    "K8s automatically restarts crashed containers, reschedules from failed nodes, scales on demand"
  ],
  practiceQuestions: [
    mcq("k8s-q1","What is the role of etcd in Kubernetes?",
      ["Container runtime","Distributed store for cluster state","Load balancer","Monitoring system"],
      1,"etcd is a distributed key-value store that holds the entire state of the Kubernetes cluster — what nodes exist, what pods are running, what the desired state is."),
    mcq("k8s-q2","Which command shows all pods across all namespaces?",
      ["kubectl get pods","kubectl get pods -n all","kubectl get pods -A","kubectl list pods"],
      2,"kubectl get pods -A (or --all-namespaces) shows pods in all namespaces. Default command only shows the 'default' namespace."),
    coding("k8s-c1","Write a kubectl command to scale a deployment called 'api-server' to 5 replicas.",
      `# Write the kubectl command to scale\n# deployment: api-server\n# replicas: 5`,
      `# Scale the deployment\nkubectl scale deployment api-server --replicas=5\n\n# Verify the scaling\nkubectl get deployment api-server\nkubectl get pods -l app=api-server\n\n# Or update the YAML and apply:\n# spec:\n#   replicas: 5\nkubectl apply -f deployment.yaml`)
  ]
};

/* ── AI Agents: LLMs & Prompting ───────────────────────────── */
const TOPIC_LLM_INTRO = {
  id: "llm-intro", title: "LLMs & Prompting",
  courseId: "ai-agents", section: "basics", prev: null, next: "langchain",
  introduction: `Large Language Models (LLMs) like GPT-4, Claude, and Gemini are neural networks trained on vast text corpora that can generate human-like text, answer questions, write code, and reason about complex topics. Understanding how to communicate effectively with LLMs — prompt engineering — is the foundation for building AI-powered applications.`,
  realWorldAnalogy: {
    title: "The Expert Consultant",
    body: `An LLM is like a brilliant consultant who has read every book, paper, and website that existed before their training cutoff. They have broad knowledge but no memory of your previous conversations.\nTo get good answers, you need to brief them well: give context (system prompt), ask precisely (user prompt), and specify the format you need (output constraints).\nPrompt engineering is the skill of briefing this consultant effectively.`
  },
  conceptSteps: [
    {
      step: 1, title: "How LLMs Work (Conceptually)",
      explanation: "LLMs predict the next token based on context. Temperature controls randomness.",
      code: `// LLMs work by predicting "what comes next"
// Input:  "The capital of France is"
// Output: "Paris" (most likely next token)

// TOKENS — not words; roughly 4 chars each
// "Hello, world!" → ["Hello", ",", " world", "!"] → 4 tokens
// GPT-4 context: 128k tokens ≈ 100k words
// Claude 3: 200k tokens

// TEMPERATURE controls randomness (0.0 to 2.0):
// temperature=0.0 → deterministic, always same output (code, facts)
// temperature=0.7 → balanced creativity (general assistant)
// temperature=1.5 → very creative, sometimes incoherent (poetry)

// TOP_P (nucleus sampling) — alternative to temperature
// top_p=0.9 → consider only top 90% probability tokens

// SIMPLE API CALL with OpenAI SDK
const OpenAI = require('openai');
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const response = await client.chat.completions.create({
    model: "gpt-4o",
    temperature: 0.7,
    max_tokens: 500,
    messages: [
        { role: "system",  content: "You are a helpful coding assistant." },
        { role: "user",    content: "Explain recursion with a simple example." }
    ]
});
console.log(response.choices[0].message.content);`
    },
    {
      step: 2, title: "Prompt Engineering Techniques",
      explanation: "The quality of your prompt directly determines the quality of the output.",
      code: `// ❌ VAGUE PROMPT — poor results
"Tell me about sorting"

// ✅ SPECIFIC PROMPT — better results
"Explain QuickSort algorithm to a Java developer who knows
 basic recursion. Include: 1) the key idea in one sentence,
 2) Java code with comments, 3) time complexity."

// ZERO-SHOT: ask directly
"Classify this review as positive/negative: 'The product broke after 2 days'"

// FEW-SHOT: provide examples (show input→output pairs)
// Review: "Amazing quality!" → Positive
// Review: "Stopped working after a week" → Negative
// Review: "Decent but overpriced" → ?

// CHAIN-OF-THOUGHT: ask to reason step by step
"Solve this math problem step by step:
 If a train travels 120km in 2 hours then 180km in 3 hours,
 what is its average speed for the whole journey?"

// ROLE PROMPTING
"You are a senior Java architect with 20 years of experience.
 Review this code and identify SOLID principle violations..."

// STRUCTURED OUTPUT
"Extract the following as JSON:
 Text: 'John Smith, age 30, joined on Jan 15, 2024'
 Required fields: name, age, joinDate (ISO format)"`
    },
    {
      step: 3, title: "Building a Simple LLM Application",
      explanation: "A practical example combining system prompt, user message, and structured output.",
      code: `// Code review assistant with structured output
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

async function reviewCode(code, language) {
    const systemPrompt = "You are an expert " + language + " code reviewer. " +
        "Respond ONLY in JSON: {score, issues:[{severity,description,line}], suggestions, summary}";

    const response = await client.messages.create({
        model: "claude-opus-4-7",
        max_tokens: 1024,
        system: systemPrompt,
        messages: [{
            role: "user",
            content: "Review this " + language + " code:\\n" + code
        }]
    });

    const text = response.content[0].text;
    return JSON.parse(text);  // parse structured JSON response
}

// Usage
const review = await reviewCode(\`
    public String getUser(int id) {
        String sql = "SELECT * FROM users WHERE id=" + id;  // SQL injection!
        return db.query(sql);
    }
\`, "Java");

console.log(review.issues);
// [{ severity: "high", description: "SQL injection vulnerability", line: 2 }]`
    }
  ],
  keyTakeaways: [
    "LLMs predict next tokens; temperature controls randomness (0=deterministic, 1+=creative)",
    "System prompt sets context/persona; user prompt is the actual request",
    "Few-shot prompting: give examples to guide output format and style",
    "Chain-of-thought: ask to 'think step by step' for complex reasoning tasks",
    "Request structured JSON output for programmatic use; validate before parsing"
  ],
  practiceQuestions: [
    mcq("llm-q1","What does temperature=0 mean in an LLM API call?",
      ["The model is turned off","Deterministic output — same input always produces same output","Maximum creativity","Faster inference"],
      1,"Temperature=0 makes the model always select the most probable next token, producing deterministic, consistent output. Ideal for factual or code generation tasks."),
    mcq("llm-q2","What is few-shot prompting?",
      ["Using a small LLM","Prompting with only 3 words","Providing examples in the prompt to guide output","Running inference on low memory"],
      2,"Few-shot prompting includes example input-output pairs in the prompt to show the model the pattern you want, improving accuracy without fine-tuning."),
    coding("llm-c1","Write a Python function that calls an LLM to summarize text in exactly 2 sentences.",
      `import anthropic\n\ndef summarize(text: str) -> str:\n    client = anthropic.Anthropic()\n    # TODO: call Claude to summarize in exactly 2 sentences\n    pass`,
      `import anthropic\n\ndef summarize(text: str) -> str:\n    client = anthropic.Anthropic()\n    message = client.messages.create(\n        model="claude-opus-4-7",\n        max_tokens=200,\n        messages=[{\n            "role": "user",\n            "content": f"Summarize the following text in EXACTLY 2 sentences:\\n\\n{text}"\n        }]\n    )\n    return message.content[0].text`)
  ]
};

/* ── EXTENDED REGISTRY ──────────────────────────────────────── */
export const EXTENDED_REGISTRY = {
  // Java Basics
  "java-basic::basics::setup":              TOPIC_SETUP,
  // Java Core
  "java-basic::core::abstraction":          TOPIC_ABSTRACTION,
  "java-basic::core::generics":             TOPIC_GENERICS,
  "java-basic::core::io":                   TOPIC_IO,
  // Java Advanced
  "java-basic::advanced::functional":       TOPIC_FUNCTIONAL,
  "java-basic::advanced::jdbc":             TOPIC_JDBC,
  // DSA
  "dsa::basics::stacks":                    TOPIC_STACKS,
  "dsa::basics::queues":                    TOPIC_QUEUES,
  // Spring Boot
  "spring-boot::basics::rest-api":          TOPIC_REST_API,
  "spring-boot::core::dependency-injection":TOPIC_DI,
  // SQL
  "sql::basics::ddl":                       TOPIC_DDL,
  "sql::basics::joins":                     TOPIC_JOINS,
  // Kafka
  "kafka::basics::intro-kafka":             TOPIC_KAFKA_INTRO,
  // AWS
  "aws::basics::cloud-intro":               TOPIC_CLOUD_INTRO,
  // Kubernetes
  "kubernetes::basics::k8s-intro":          TOPIC_K8S_INTRO,
  // AI Agents
  "ai-agents::basics::llm-intro":           TOPIC_LLM_INTRO,
};

export function getExtendedTopicContent(courseId, sectionId, topicId) {
  return EXTENDED_REGISTRY[`${courseId}::${sectionId}::${topicId}`] || null;
}
