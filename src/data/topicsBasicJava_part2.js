// src/data/topicsBasicJava_part2.js
// Basic Java — Topics 13–23

const mcq = (id, question, options, answer, explanation) => ({ type:"mcq", id, question, options, answer, explanation });
const coding = (id, question, starterCode, sampleSolution) => ({ type:"coding", id, question, starterCode, sampleSolution });

// ─── Topic 13: Strings ───────────────────────────────────────────────────────

const TOPIC_STRINGS = {
  id: "strings",
  title: "Strings",
  courseId: "java-basics",
  section: "java-api",
  prev: "abstraction",
  next: "exceptions",
  introduction: `Strings are one of the most commonly used types in Java, representing sequences of characters. In Java, String objects are immutable — once created, their content cannot be changed; any operation that appears to modify a string actually creates a new one. Java provides two ways to create strings: string literals (stored in the string pool) and the new keyword (stored on the heap). For frequent string modifications, the mutable StringBuilder and thread-safe StringBuffer classes are preferred for performance. Understanding string comparison, formatting, and manipulation methods is essential for almost every Java program you write.`,
  realWorldAnalogy: {
    title: "A Necklace of Beads",
    body: `Think of a String as a necklace of lettered beads. Immutability means you cannot swap or change any bead on the existing necklace — if you want "HELLO" changed to "JELLO", you must craft an entirely new necklace. StringBuilder is like a bead tray where you can freely add, remove, or rearrange beads before fastening the necklace. StringBuffer is the same tray but with a lock, so multiple people (threads) can use it safely at the same time.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating Strings and Immutability",
      explanation: `String literals are stored in the string pool — Java reuses the same object if the same literal already exists. Using new String() always creates a fresh heap object. Because strings are immutable, methods like toUpperCase() return a new String rather than modifying the original.`,
      code: `public class StringCreation {
    public static void main(String[] args) {
        // String literal — stored in string pool
        String s1 = "Hello";
        String s2 = "Hello";
        System.out.println(s1 == s2);        // true  (same pool object)

        // new String() — always a new heap object
        String s3 = new String("Hello");
        System.out.println(s1 == s3);        // false (different object)
        System.out.println(s1.equals(s3));   // true  (same content)

        // Immutability: s1 is NOT changed
        String s4 = s1.toUpperCase();
        System.out.println(s1);  // Hello  (unchanged)
        System.out.println(s4);  // HELLO  (new object)
    }
}`,
    },
    {
      step: 2,
      title: "Common String Methods",
      explanation: `The String class provides a rich set of methods for inspecting and transforming text. Key methods include length(), charAt(), substring(), indexOf(), contains(), replace(), split(), toLowerCase(), toUpperCase(), trim(), equals(), equalsIgnoreCase(), and compareTo(). Remember: all return new strings or primitives — the original is never modified.`,
      code: `public class StringMethods {
    public static void main(String[] args) {
        String text = "  Hello, Java World!  ";

        System.out.println(text.trim());                    // "Hello, Java World!"
        System.out.println(text.trim().length());           // 19
        System.out.println(text.trim().toLowerCase());      // "hello, java world!"
        System.out.println(text.trim().toUpperCase());      // "HELLO, JAVA WORLD!"

        String clean = text.trim();
        System.out.println(clean.charAt(0));                // H
        System.out.println(clean.indexOf("Java"));          // 7
        System.out.println(clean.contains("World"));        // true
        System.out.println(clean.substring(7, 11));         // Java
        System.out.println(clean.replace("Java", "Python")); // Hello, Python World!

        // Split
        String csv = "apple,banana,cherry";
        String[] fruits = csv.split(",");
        for (String f : fruits) System.out.println(f);
        // apple  banana  cherry

        // Comparison
        String a = "hello";
        String b = "Hello";
        System.out.println(a.equals(b));            // false
        System.out.println(a.equalsIgnoreCase(b));  // true
        System.out.println(a.compareTo(b));         // positive (lowercase > uppercase in ASCII)
    }
}`,
    },
    {
      step: 3,
      title: "StringBuilder — Mutable String Building",
      explanation: `When you concatenate strings in a loop with +, Java creates a new String object on every iteration — very wasteful. StringBuilder (in java.lang) uses an internal char array that grows as needed, making repeated modifications O(1) amortized. Key methods: append(), insert(), delete(), deleteCharAt(), replace(), reverse(), toString().`,
      code: `public class StringBuilderDemo {
    public static void main(String[] args) {
        // Bad: creates many temporary String objects
        // String result = "";
        // for (int i = 0; i < 5; i++) result += i;  // avoid in loops

        // Good: StringBuilder
        StringBuilder sb = new StringBuilder();
        sb.append("Hello");
        sb.append(", ");
        sb.append("Java");
        sb.append("!");
        System.out.println(sb.toString());       // Hello, Java!
        System.out.println(sb.length());         // 12

        sb.insert(5, " Beautiful");
        System.out.println(sb);                  // Hello Beautiful, Java!

        sb.delete(5, 15);
        System.out.println(sb);                  // Hello, Java!

        sb.reverse();
        System.out.println(sb);                  // !avaJ ,olleH

        // Building a sentence dynamically
        StringBuilder sentence = new StringBuilder();
        String[] words = {"The", "quick", "brown", "fox"};
        for (String w : words) {
            sentence.append(w).append(" ");
        }
        System.out.println(sentence.toString().trim()); // The quick brown fox
    }
}`,
    },
    {
      step: 4,
      title: "String.format() and String Concatenation",
      explanation: `String.format() uses printf-style format specifiers (%s for string, %d for integer, %f for float, %n for newline) to produce formatted output without messy concatenation. It returns a new String. The + operator also works for concatenation but can be verbose. String.valueOf() converts primitives to strings safely.`,
      code: `public class StringFormat {
    public static void main(String[] args) {
        String name = "Alice";
        int age = 30;
        double salary = 75000.5;

        // String.format
        String info = String.format("Name: %s | Age: %d | Salary: %.2f", name, age, salary);
        System.out.println(info);
        // Name: Alice | Age: 30 | Salary: 75000.50

        // Padding and alignment
        System.out.println(String.format("%-15s %5d", "Alice", 30));  // left-align name
        System.out.println(String.format("%-15s %5d", "Bob", 25));

        // Convert primitives to String
        int num = 42;
        String s1 = String.valueOf(num);       // "42"
        String s2 = Integer.toString(num);     // "42"
        String s3 = "" + num;                  // "42" (implicit)

        // Parse String to primitive
        int parsed = Integer.parseInt("123");
        double d = Double.parseDouble("3.14");
        System.out.println(parsed + d);        // 126.14
    }
}`,
    },
  ],
  keyTakeaways: [
    "Strings in Java are immutable — every modification returns a new String object.",
    "Use == only for reference equality; always use .equals() to compare string content.",
    "String literals go into the string pool; new String() always creates a heap object.",
    "Use StringBuilder (single thread) or StringBuffer (multi-thread) for heavy string manipulation inside loops.",
    "String.format() with %s/%d/%f produces clean, readable formatted output.",
    "Common pitfall: ignoring the return value of string methods (e.g., s.trim() without reassigning).",
  ],
  practiceQuestions: [
    mcq(
      "strings-mcq-1",
      "What does the following print?\nString s = \"hello\";\ns.toUpperCase();\nSystem.out.println(s);",
      ["HELLO", "hello", "Hello", "Compilation error"],
      1,
      "Strings are immutable. toUpperCase() returns a new String but does not modify s. The original s still holds \"hello\"."
    ),
    mcq(
      "strings-mcq-2",
      "Which class is preferred for building a string inside a loop in a single-threaded program?",
      ["String", "StringBuffer", "StringBuilder", "CharSequence"],
      2,
      "StringBuilder is preferred for single-threaded use because it is mutable and faster than String concatenation. StringBuffer is thread-safe but has overhead from synchronization."
    ),
    mcq(
      "strings-mcq-3",
      "What is the output of: \"Java\".substring(1, 3)?",
      ["Jav", "av", "ava", "va"],
      1,
      "substring(start, end) returns characters from index start (inclusive) to end (exclusive). Indices 1 and 2 give 'a' and 'v', so the result is \"av\"."
    ),
    coding(
      "strings-coding-1",
      "Write a method `countVowels(String s)` that returns the number of vowel characters (a, e, i, o, u — case-insensitive) in the given string.",
      `public class VowelCounter {
    public static int countVowels(String s) {
        // Your code here
    }

    public static void main(String[] args) {
        System.out.println(countVowels("Hello World")); // 3
        System.out.println(countVowels("Java"));        // 2
    }
}`,
      `public class VowelCounter {
    public static int countVowels(String s) {
        int count = 0;
        String lower = s.toLowerCase();
        for (char c : lower.toCharArray()) {
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(countVowels("Hello World")); // 3
        System.out.println(countVowels("Java"));        // 2
    }
}`
    ),
  ],
};

// ─── Topic 14: Exception Handling ────────────────────────────────────────────

const TOPIC_EXCEPTIONS = {
  id: "exceptions",
  title: "Exception Handling",
  courseId: "java-basics",
  section: "java-api",
  prev: "strings",
  next: "collections",
  introduction: `Exceptions are events that disrupt the normal flow of a program — things like dividing by zero, accessing a null reference, or failing to open a file. Java uses a structured exception-handling mechanism built around try-catch-finally blocks that lets you detect, handle, and recover from errors gracefully. The exception class hierarchy starts at Throwable, which branches into Error (JVM-level, usually unrecoverable) and Exception (application-level, handleable). Understanding the difference between checked and unchecked exceptions, and knowing when to throw versus catch, is a core Java skill.`,
  realWorldAnalogy: {
    title: "A Safety Net Under a Trapeze Artist",
    body: `Imagine a trapeze act: the artist's routine is the normal program flow. A missed catch is an exception. The safety net (try-catch) catches the fall and lets the show continue. The finally block is the stage crew that cleans up the mat regardless of whether the artist landed safely or in the net. Checked exceptions are the known risks the theatre management requires a safety plan for before the show starts. Unchecked exceptions are unexpected accidents that the crew handles as they happen.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Exception Hierarchy and try-catch-finally",
      explanation: `Throwable is the root. Error (OutOfMemoryError, StackOverflowError) should not be caught. Exception splits into checked exceptions (must be declared/caught at compile time — IOException, SQLException) and unchecked RuntimeExceptions (NullPointerException, ArrayIndexOutOfBoundsException, etc.). The finally block always executes whether an exception occurred or not — ideal for cleanup.`,
      code: `public class ExceptionBasics {
    public static void main(String[] args) {
        // Basic try-catch-finally
        try {
            int[] arr = new int[3];
            arr[5] = 10;  // ArrayIndexOutOfBoundsException
            System.out.println("This line never runs");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Caught: " + e.getMessage()); // Index 5 out of bounds for length 3
        } finally {
            System.out.println("Finally always runs — cleanup here");
        }

        // Multiple catch blocks (specific before general)
        try {
            String s = null;
            System.out.println(s.length()); // NullPointerException
        } catch (NullPointerException e) {
            System.out.println("Null reference caught");
        } catch (Exception e) {
            System.out.println("General exception: " + e.getMessage());
        }

        // Multi-catch (Java 7+)
        try {
            int result = Integer.parseInt("abc"); // NumberFormatException
        } catch (NumberFormatException | ArithmeticException e) {
            System.out.println("Parse or arithmetic error: " + e.getMessage());
        }
    }
}`,
    },
    {
      step: 2,
      title: "throw and throws Keywords",
      explanation: `Use throw to explicitly raise an exception inside a method. Use throws in the method signature to declare that a method may propagate a checked exception to its caller. This forces the caller to either catch it or declare throws as well, creating a chain of responsibility.`,
      code: `public class ThrowDemo {

    // throws declares a checked exception the caller must handle
    public static int divide(int a, int b) throws ArithmeticException {
        if (b == 0) {
            throw new ArithmeticException("Cannot divide by zero");
        }
        return a / b;
    }

    public static void validateAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Invalid age: " + age);
        }
        System.out.println("Valid age: " + age);
    }

    public static void main(String[] args) {
        try {
            System.out.println(divide(10, 2));   // 5
            System.out.println(divide(10, 0));   // throws
        } catch (ArithmeticException e) {
            System.out.println("Error: " + e.getMessage());
        }

        try {
            validateAge(25);   // Valid age: 25
            validateAge(-5);   // throws IllegalArgumentException
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}`,
    },
    {
      step: 3,
      title: "Custom Exceptions",
      explanation: `You can create your own exception classes by extending Exception (for checked) or RuntimeException (for unchecked). Custom exceptions make error types meaningful and allow callers to distinguish between different failure modes. Always provide a constructor that accepts a message string.`,
      code: `// Custom checked exception
class InsufficientFundsException extends Exception {
    private double amount;

    public InsufficientFundsException(double amount) {
        super("Insufficient funds. Shortfall: " + amount);
        this.amount = amount;
    }

    public double getAmount() { return amount; }
}

class BankAccount {
    private double balance;

    public BankAccount(double balance) { this.balance = balance; }

    public void withdraw(double amount) throws InsufficientFundsException {
        if (amount > balance) {
            throw new InsufficientFundsException(amount - balance);
        }
        balance -= amount;
        System.out.printf("Withdrew %.2f. Remaining: %.2f%n", amount, balance);
    }
}

public class CustomExceptionDemo {
    public static void main(String[] args) {
        BankAccount account = new BankAccount(500.0);
        try {
            account.withdraw(200.0);  // Withdrew 200.00. Remaining: 300.00
            account.withdraw(400.0);  // throws InsufficientFundsException
        } catch (InsufficientFundsException e) {
            System.out.println("Error: " + e.getMessage());
            System.out.println("Shortfall: " + e.getAmount());
        }
    }
}`,
    },
    {
      step: 4,
      title: "try-with-resources (AutoCloseable)",
      explanation: `Java 7 introduced try-with-resources to automatically close resources (files, database connections, streams) after the try block exits — even if an exception is thrown. Any class implementing AutoCloseable can be used. This eliminates the need for verbose finally blocks just to call close().`,
      code: `import java.io.*;

public class TryWithResources {
    public static void main(String[] args) {
        // Resource declared in try() is auto-closed after the block
        String filePath = "sample.txt";

        // Writing
        try (PrintWriter writer = new PrintWriter(new FileWriter(filePath))) {
            writer.println("Line 1: Hello");
            writer.println("Line 2: Java");
        } catch (IOException e) {
            System.out.println("Write error: " + e.getMessage());
        }

        // Reading — BufferedReader implements AutoCloseable
        try (BufferedReader reader = new BufferedReader(new FileReader(filePath))) {
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println("Read error: " + e.getMessage());
        }
        // reader.close() called automatically — no finally needed

        // Multiple resources (closed in reverse order)
        try (FileReader fr = new FileReader(filePath);
             BufferedReader br = new BufferedReader(fr)) {
            System.out.println("First line: " + br.readLine());
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}`,
    },
  ],
  keyTakeaways: [
    "Checked exceptions (IOException, SQLException) must be declared with throws or caught — enforced at compile time.",
    "Unchecked exceptions (RuntimeException subclasses) do not require declaration but should still be handled where appropriate.",
    "The finally block always executes — use it for guaranteed cleanup when not using try-with-resources.",
    "throw raises an exception; throws in a method signature declares that a method may propagate one.",
    "Prefer try-with-resources over finally for closing streams and connections — it is cleaner and safer.",
    "Create custom exceptions by extending Exception (checked) or RuntimeException (unchecked) for domain-specific error types.",
  ],
  practiceQuestions: [
    mcq(
      "exceptions-mcq-1",
      "Which block in a try-catch-finally construct is guaranteed to execute regardless of whether an exception is thrown?",
      ["try", "catch", "finally", "Both try and catch"],
      2,
      "The finally block always executes whether or not an exception is thrown or caught. It is used for cleanup operations like closing files or connections."
    ),
    mcq(
      "exceptions-mcq-2",
      "NullPointerException is a:",
      ["Checked exception", "Error", "Unchecked (Runtime) exception", "Custom exception"],
      2,
      "NullPointerException extends RuntimeException, which makes it an unchecked exception. The compiler does not require you to catch or declare it."
    ),
    mcq(
      "exceptions-mcq-3",
      "What is the purpose of the throws keyword in a method signature?",
      [
        "It throws an exception immediately",
        "It declares that the method may throw a checked exception that callers must handle",
        "It catches exceptions inside the method",
        "It prevents exceptions from propagating"
      ],
      1,
      "throws in a method signature (e.g., void readFile() throws IOException) tells the compiler that this method might throw that checked exception, forcing callers to handle or re-declare it."
    ),
    coding(
      "exceptions-coding-1",
      "Write a method `safeDivide(int a, int b)` that returns a/b. If b is 0, throw a custom exception called `DivisionByZeroException` (extend RuntimeException) with the message \"Division by zero is not allowed\". In main, call safeDivide(10, 0) inside a try-catch and print the exception message.",
      `class DivisionByZeroException extends RuntimeException {
    // Your constructor here
}

public class SafeDivision {
    public static int safeDivide(int a, int b) {
        // Your code here
    }

    public static void main(String[] args) {
        // Call safeDivide(10, 0) and handle the exception
    }
}`,
      `class DivisionByZeroException extends RuntimeException {
    public DivisionByZeroException(String message) {
        super(message);
    }
}

public class SafeDivision {
    public static int safeDivide(int a, int b) {
        if (b == 0) {
            throw new DivisionByZeroException("Division by zero is not allowed");
        }
        return a / b;
    }

    public static void main(String[] args) {
        try {
            System.out.println(safeDivide(10, 2));  // 5
            System.out.println(safeDivide(10, 0));  // throws
        } catch (DivisionByZeroException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}`
    ),
  ],
};

// ─── Topic 15: Collections Basics ────────────────────────────────────────────

const TOPIC_COLLECTIONS = {
  id: "collections",
  title: "Collections Basics",
  courseId: "java-basics",
  section: "java-api",
  prev: "exceptions",
  next: "packages",
  introduction: `The Java Collections Framework provides a unified architecture for storing and manipulating groups of objects. Rather than working with raw arrays, collections offer dynamic sizing, built-in algorithms, and rich APIs. The three core interfaces are List (ordered, allows duplicates), Set (unordered, no duplicates), and Map (key-value pairs). Understanding which collection to use in a given situation — and why — is a frequently tested Java skill. The java.util.Collections utility class provides helpful static methods like sort, reverse, min, max, and shuffle that work on any List.`,
  realWorldAnalogy: {
    title: "Different Types of Containers",
    body: `Think of collections as different physical containers. ArrayList is like a numbered shopping list — items are ordered and you can have duplicates (two "milk" entries). HashSet is like a bag of unique coins — you drop coins in and it automatically rejects duplicates, but the order doesn't matter. HashMap is like a dictionary — every word (key) maps to exactly one definition (value), and you look things up by the word, not by page number. Choosing the right container for the job makes your code both clearer and faster.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "ArrayList — Dynamic Ordered List",
      explanation: `ArrayList implements the List interface and backs its data with a resizable array. It preserves insertion order and allows duplicate elements. Common methods: add(item), add(index, item), remove(index), get(index), set(index, item), size(), contains(item), indexOf(item), clear(), isEmpty(). Use Collections.sort() or list.sort() to sort.`,
      code: `import java.util.*;

public class ArrayListDemo {
    public static void main(String[] args) {
        List<String> fruits = new ArrayList<>();

        // Add
        fruits.add("Apple");
        fruits.add("Banana");
        fruits.add("Cherry");
        fruits.add("Banana");       // duplicates allowed
        fruits.add(1, "Mango");     // insert at index 1

        System.out.println(fruits);          // [Apple, Mango, Banana, Cherry, Banana]
        System.out.println(fruits.size());   // 5
        System.out.println(fruits.get(2));   // Banana

        // Remove
        fruits.remove("Banana");            // removes first occurrence
        System.out.println(fruits);          // [Apple, Mango, Cherry, Banana]

        // Search
        System.out.println(fruits.contains("Mango")); // true
        System.out.println(fruits.indexOf("Cherry")); // 2

        // Iterate
        for (String f : fruits) System.out.print(f + " ");
        System.out.println();

        // Sort
        Collections.sort(fruits);
        System.out.println(fruits);  // [Apple, Banana, Cherry, Mango]

        // Reverse
        Collections.reverse(fruits);
        System.out.println(fruits);  // [Mango, Cherry, Banana, Apple]
    }
}`,
    },
    {
      step: 2,
      title: "HashSet — Unique Elements Collection",
      explanation: `HashSet implements the Set interface and stores elements in a hash table. It guarantees no duplicates and has O(1) average performance for add, remove, and contains. The trade-off is that it does not preserve insertion order (use LinkedHashSet for ordered, TreeSet for sorted). Useful when you need to track whether something has been seen before.`,
      code: `import java.util.*;

public class HashSetDemo {
    public static void main(String[] args) {
        Set<String> uniqueWords = new HashSet<>();

        uniqueWords.add("java");
        uniqueWords.add("python");
        uniqueWords.add("java");     // duplicate — silently ignored
        uniqueWords.add("go");
        uniqueWords.add("python");   // duplicate — silently ignored

        System.out.println(uniqueWords.size());         // 3
        System.out.println(uniqueWords.contains("java")); // true
        System.out.println(uniqueWords);                // [java, go, python] (order varies)

        uniqueWords.remove("go");
        System.out.println(uniqueWords);                // [java, python]

        // Practical: find unique characters in a string
        String text = "programming";
        Set<Character> chars = new HashSet<>();
        for (char c : text.toCharArray()) chars.add(c);
        System.out.println("Unique chars: " + chars.size()); // 8

        // Set operations
        Set<Integer> setA = new HashSet<>(Arrays.asList(1, 2, 3, 4));
        Set<Integer> setB = new HashSet<>(Arrays.asList(3, 4, 5, 6));

        Set<Integer> intersection = new HashSet<>(setA);
        intersection.retainAll(setB);
        System.out.println("Intersection: " + intersection); // [3, 4]

        Set<Integer> union = new HashSet<>(setA);
        union.addAll(setB);
        System.out.println("Union: " + union); // [1, 2, 3, 4, 5, 6]
    }
}`,
    },
    {
      step: 3,
      title: "HashMap — Key-Value Pairs",
      explanation: `HashMap implements the Map interface and stores key-value pairs where each key is unique. Keys are hashed to provide O(1) average access time. Methods: put(key, value), get(key), containsKey(key), containsValue(value), remove(key), keySet(), values(), entrySet(), size(), getOrDefault(key, default). Iteration over entrySet() is the most common way to traverse all pairs.`,
      code: `import java.util.*;

public class HashMapDemo {
    public static void main(String[] args) {
        // Phone book: name → number
        Map<String, String> phoneBook = new HashMap<>();

        phoneBook.put("Alice", "555-1234");
        phoneBook.put("Bob", "555-5678");
        phoneBook.put("Charlie", "555-9012");
        phoneBook.put("Alice", "555-0000"); // overwrites existing key

        System.out.println(phoneBook.get("Alice"));           // 555-0000
        System.out.println(phoneBook.get("Unknown"));         // null
        System.out.println(phoneBook.getOrDefault("X", "N/A")); // N/A
        System.out.println(phoneBook.containsKey("Bob"));     // true
        System.out.println(phoneBook.size());                 // 3

        // Iterate keys
        for (String name : phoneBook.keySet()) {
            System.out.println(name + " -> " + phoneBook.get(name));
        }

        // Iterate entries (preferred)
        for (Map.Entry<String, String> entry : phoneBook.entrySet()) {
            System.out.println(entry.getKey() + ": " + entry.getValue());
        }

        // Word frequency counter
        String sentence = "the cat sat on the mat the cat";
        Map<String, Integer> freq = new HashMap<>();
        for (String word : sentence.split(" ")) {
            freq.put(word, freq.getOrDefault(word, 0) + 1);
        }
        System.out.println(freq); // {the=3, cat=2, sat=1, on=1, mat=1}
    }
}`,
    },
    {
      step: 4,
      title: "LinkedList, Iterator, and Collections Utility",
      explanation: `LinkedList implements both List and Deque. It excels at fast insertions/deletions at the front and back but is slower for random access. The Iterator pattern provides a unified way to traverse any collection. The Collections class (note: not the interface) offers static utility methods: sort, reverse, shuffle, min, max, frequency, unmodifiableList.`,
      code: `import java.util.*;

public class LinkedListAndIterator {
    public static void main(String[] args) {
        // LinkedList as a queue / deque
        LinkedList<String> queue = new LinkedList<>();
        queue.addLast("Task1");
        queue.addLast("Task2");
        queue.addLast("Task3");
        queue.addFirst("UrgentTask");

        System.out.println(queue);               // [UrgentTask, Task1, Task2, Task3]
        System.out.println(queue.removeFirst()); // UrgentTask
        System.out.println(queue.peekFirst());   // Task1 (no removal)

        // Iterator — safe removal while iterating
        List<Integer> numbers = new ArrayList<>(Arrays.asList(1, 2, 3, 4, 5, 6));
        Iterator<Integer> it = numbers.iterator();
        while (it.hasNext()) {
            int n = it.next();
            if (n % 2 == 0) it.remove(); // safe removal during iteration
        }
        System.out.println(numbers); // [1, 3, 5]

        // Collections utility methods
        List<Integer> nums = new ArrayList<>(Arrays.asList(3, 1, 4, 1, 5, 9, 2, 6));
        System.out.println("Min: " + Collections.min(nums));  // 1
        System.out.println("Max: " + Collections.max(nums));  // 9
        Collections.sort(nums);
        System.out.println("Sorted: " + nums);
        Collections.shuffle(nums);
        System.out.println("Shuffled: " + nums); // random order
    }
}`,
    },
  ],
  keyTakeaways: [
    "List (ArrayList) preserves order and allows duplicates; Set (HashSet) rejects duplicates; Map (HashMap) maps unique keys to values.",
    "ArrayList is best for frequent random access; LinkedList is best for frequent insertions/deletions at the ends.",
    "HashSet.contains() is O(1) average — far faster than ArrayList.contains() which is O(n).",
    "Always use entrySet() to iterate a HashMap when you need both key and value.",
    "Use Iterator.remove() (not list.remove()) when removing elements during iteration to avoid ConcurrentModificationException.",
    "The Collections utility class provides sort, reverse, min, max, shuffle as static helper methods for any List.",
  ],
  practiceQuestions: [
    mcq(
      "collections-mcq-1",
      "Which collection would you use to store a list of students where order matters and duplicates are allowed?",
      ["HashSet", "HashMap", "ArrayList", "TreeSet"],
      2,
      "ArrayList maintains insertion order and allows duplicate elements, making it the right choice when order and duplicates are both acceptable."
    ),
    mcq(
      "collections-mcq-2",
      "What does map.getOrDefault(\"key\", \"default\") return when \"key\" is not in the map?",
      ["null", "An exception", "\"default\"", "An empty string"],
      2,
      "getOrDefault returns the value mapped to the key if it exists, or the provided default value (\"default\") if the key is not found. It never throws an exception."
    ),
    mcq(
      "collections-mcq-3",
      "You add the same String \"hello\" to a HashSet three times. What is the size of the set?",
      ["3", "2", "1", "0"],
      2,
      "HashSet stores only unique elements. Adding a duplicate is silently ignored, so after three add(\"hello\") calls the set contains exactly one element and size() returns 1."
    ),
    coding(
      "collections-coding-1",
      "Write a method `wordFrequency(String sentence)` that returns a Map<String, Integer> containing the frequency of each word in the sentence (split by spaces, case-insensitive). Print the result in main for input \"Java is great and java is fun\".",
      `import java.util.*;

public class WordFreq {
    public static Map<String, Integer> wordFrequency(String sentence) {
        // Your code here
    }

    public static void main(String[] args) {
        System.out.println(wordFrequency("Java is great and java is fun"));
        // Expected: {java=2, is=2, great=1, and=1, fun=1}
    }
}`,
      `import java.util.*;

public class WordFreq {
    public static Map<String, Integer> wordFrequency(String sentence) {
        Map<String, Integer> freq = new HashMap<>();
        for (String word : sentence.toLowerCase().split(" ")) {
            freq.put(word, freq.getOrDefault(word, 0) + 1);
        }
        return freq;
    }

    public static void main(String[] args) {
        System.out.println(wordFrequency("Java is great and java is fun"));
        // {java=2, is=2, great=1, and=1, fun=1}
    }
}`
    ),
  ],
};

// ─── Topic 16: Packages ───────────────────────────────────────────────────────

const TOPIC_PACKAGES = {
  id: "packages",
  title: "Packages",
  courseId: "java-basics",
  section: "advanced-basics",
  prev: "collections",
  next: "fileio",
  introduction: `Packages in Java are namespaces that group related classes and interfaces together, much like folders in a file system. They prevent naming conflicts (two classes can have the same name if they are in different packages), control access between classes, and make large codebases easier to navigate. Every Java program implicitly uses java.lang, which is auto-imported and contains String, Math, System, Object, and other fundamental classes. You declare a package with the package keyword at the very top of a file, and bring in types from other packages with import statements.`,
  realWorldAnalogy: {
    title: "Folders in a Filing Cabinet",
    body: `Imagine a filing cabinet with labeled folders: HR, Finance, Engineering. Each folder holds documents (classes) related to that department. Two folders can each have a document called "Report" without conflict because the folder (package) makes them distinct — hr.Report vs finance.Report. When you need a document from another folder, you either walk to that folder each time (fully qualified name) or pull a copy to your desk (import statement) for easy access throughout the day.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Declaring and Naming Packages",
      explanation: `The package declaration must be the very first statement in a source file (before imports and the class declaration). The naming convention uses reverse domain name: com.companyname.module.submodule — all lowercase. The package name must match the directory structure on disk. A class without a package declaration belongs to the unnamed default package, which is fine for small demos but never used in real projects.`,
      code: `// File: src/com/devpath/utils/MathUtils.java
package com.devpath.utils;

public class MathUtils {

    // Private constructor — utility class, not meant to be instantiated
    private MathUtils() {}

    public static int add(int a, int b) {
        return a + b;
    }

    public static int multiply(int a, int b) {
        return a * b;
    }

    public static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }
}

// File: src/com/devpath/utils/StringUtils.java
package com.devpath.utils;

public class StringUtils {
    public static String reverse(String s) {
        return new StringBuilder(s).reverse().toString();
    }

    public static boolean isPalindrome(String s) {
        String clean = s.toLowerCase().replaceAll("[^a-z0-9]", "");
        return clean.equals(reverse(clean));
    }
}`,
    },
    {
      step: 2,
      title: "import Statements — Single, Wildcard, Static",
      explanation: `import lets you refer to a class by its simple name instead of the fully qualified name. Single-class imports (import com.devpath.utils.MathUtils) are preferred for clarity. Wildcard imports (import com.devpath.utils.*) import all public types in a package but do NOT import sub-packages. Static imports (import static java.lang.Math.PI) bring in a static member directly so you can write PI instead of Math.PI.`,
      code: `// File: src/com/devpath/app/Main.java
package com.devpath.app;

// Single-class import (preferred)
import com.devpath.utils.MathUtils;
import com.devpath.utils.StringUtils;

// Wildcard import — imports all public types in java.util
import java.util.*;

// Static import — use PI and sqrt directly without Math.
import static java.lang.Math.PI;
import static java.lang.Math.sqrt;

public class Main {
    public static void main(String[] args) {
        // Using imported utility class
        System.out.println(MathUtils.add(3, 4));          // 7
        System.out.println(MathUtils.isPrime(17));         // true
        System.out.println(StringUtils.reverse("hello"));  // olleh
        System.out.println(StringUtils.isPalindrome("racecar")); // true

        // Using wildcard-imported java.util classes
        List<String> list = new ArrayList<>();
        list.add("Java");
        System.out.println(list);

        // Static import in action
        double area = PI * sqrt(25) * sqrt(25);   // PI * 5 * 5
        System.out.printf("Circle area (r=5): %.2f%n", area); // 78.54

        // Fully qualified name (no import needed)
        java.time.LocalDate today = java.time.LocalDate.now();
        System.out.println("Today: " + today);
    }
}`,
    },
    {
      step: 3,
      title: "Built-in Packages and Access Rules",
      explanation: `Java ships with hundreds of packages. The most important ones are: java.lang (auto-imported — String, Math, System, Thread, Object), java.util (collections, Scanner, Date, Arrays, Collections), java.io (file I/O), java.math (BigInteger, BigDecimal), java.net (networking), java.sql (database). Access rules: public classes are visible everywhere; package-private (no modifier) classes are only visible within the same package.`,
      code: `// java.lang is auto-imported — no import needed
public class BuiltinPackages {
    public static void main(String[] args) {
        // java.lang
        System.out.println(Math.max(10, 20));     // 20
        System.out.println(Math.pow(2, 10));       // 1024.0
        System.out.println(Integer.MAX_VALUE);     // 2147483647
        System.out.println(Integer.toBinaryString(42)); // 101010

        // java.util
        import java.util.*;   // (this line normally goes at top of file)
        Scanner sc = new Scanner(System.in);
        Random rand = new Random();
        System.out.println(rand.nextInt(100)); // random 0–99

        // java.math — arbitrary precision
        import java.math.*;
        BigInteger big = new BigInteger("99999999999999999999999");
        System.out.println(big.multiply(BigInteger.TWO));

        BigDecimal precise = new BigDecimal("0.1").add(new BigDecimal("0.2"));
        System.out.println(precise); // 0.3 exactly (not 0.30000000000000004)
    }
}

// Package-private class — only visible within com.devpath.utils
class HelperClass {
    static void helper() { System.out.println("Internal helper"); }
}`,
    },
  ],
  keyTakeaways: [
    "The package declaration must be the first line of a Java source file and must match the directory structure.",
    "Naming convention: reverse domain name, all lowercase (com.company.module).",
    "java.lang is automatically imported — String, Math, System, Object are always available without import.",
    "Single-class imports are preferred over wildcard imports for code clarity and to avoid accidental name collisions.",
    "Static imports let you use static members (Math.PI, Collections.sort) without the class prefix.",
    "Package-private access (no modifier) restricts class/member visibility to within the same package.",
  ],
  practiceQuestions: [
    mcq(
      "packages-mcq-1",
      "Which package is automatically imported in every Java program without an explicit import statement?",
      ["java.util", "java.io", "java.lang", "java.math"],
      2,
      "java.lang is automatically imported by the Java compiler in every source file. It contains fundamental classes like String, Math, System, Object, Thread, and all wrapper types."
    ),
    mcq(
      "packages-mcq-2",
      "What is the correct location for a class declared as `package com.example.util;` named `Helper`?",
      [
        "Helper.java anywhere on the classpath",
        "com/example/util/Helper.java relative to the source root",
        "util/Helper.java",
        "example/Helper.java"
      ],
      1,
      "The package declaration must match the directory structure. com.example.util means the file must be at com/example/util/Helper.java relative to the source root."
    ),
    mcq(
      "packages-mcq-3",
      "What does `import java.util.*;` import?",
      [
        "All classes in java.util and its sub-packages",
        "Only the java.util.ArrayList class",
        "All public types directly inside java.util (not sub-packages)",
        "The entire Java standard library"
      ],
      2,
      "A wildcard import (.*) imports all public types directly inside the specified package. It does NOT import classes from sub-packages like java.util.logging."
    ),
    coding(
      "packages-coding-1",
      "Create a class `Calculator` in package `com.myapp.math` with a static method `circleArea(double radius)` that returns the area (Math.PI * r * r). Then write a `Main` class in package `com.myapp` that imports and uses it to print the area of a circle with radius 7.0.",
      `// File 1: com/myapp/math/Calculator.java
package com.myapp.math;

public class Calculator {
    public static double circleArea(double radius) {
        // Your code here
    }
}

// File 2: com/myapp/Main.java
package com.myapp;

// Add import here

public class Main {
    public static void main(String[] args) {
        // Print area of circle with radius 7.0
    }
}`,
      `// File 1: com/myapp/math/Calculator.java
package com.myapp.math;

public class Calculator {
    public static double circleArea(double radius) {
        return Math.PI * radius * radius;
    }
}

// File 2: com/myapp/Main.java
package com.myapp;

import com.myapp.math.Calculator;

public class Main {
    public static void main(String[] args) {
        double area = Calculator.circleArea(7.0);
        System.out.printf("Area of circle with radius 7.0: %.2f%n", area);
        // Area of circle with radius 7.0: 153.94
    }
}`
    ),
  ],
};

// â”€â”€â”€ Topic 17: File Handling Basics â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const TOPIC_FILEIO = {
  id: "fileio",
  title: "File Handling Basics",
  courseId: "java-basics",
  section: "advanced-basics",
  prev: "packages",
  next: "threads",
  introduction: `File I/O (Input/Output) lets your Java programs read from and write to the file system â€” storing data that persists after the program ends. Java provides the File class for working with file/directory metadata, and a set of stream and reader/writer classes for actual data transfer. Text-based I/O uses FileReader/FileWriter wrapped in BufferedReader/BufferedWriter for efficiency. Always handle IOExceptions and always close resources, making try-with-resources the preferred pattern for file operations.`,
  realWorldAnalogy: {
    title: "Reading and Writing in a Physical Notebook",
    body: `Think of a file as a physical notebook on a shelf. The File class is the label on the spine â€” you can check if it exists, read its size, or create a new empty notebook without opening it. FileWriter is the pen you use to write on the pages; BufferedWriter is writing on a notepad first and then copying all at once for efficiency. FileReader is your eyes scanning the pages; BufferedReader is reading one complete line at a time instead of one character at a time. Closing the notebook (close()) saves your work and puts it back on the shelf.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "File Class â€” Metadata and File Operations",
      explanation: `The java.io.File class represents a file or directory path. It does NOT read or write content; it only works with metadata. Key methods: exists(), createNewFile(), delete(), mkdir() / mkdirs(), isFile(), isDirectory(), length(), getName(), getAbsolutePath(), listFiles() (for directories), lastModified().`,
      code: `import java.io.*;

public class FileMetadata {
    public static void main(String[] args) throws IOException {
        File file = new File("notes.txt");

        if (!file.exists()) {
            boolean created = file.createNewFile();
            System.out.println("File created: " + created); // true
        }

        System.out.println("Name: " + file.getName());
        System.out.println("Absolute path: " + file.getAbsolutePath());
        System.out.println("Is file: " + file.isFile());           // true
        System.out.println("Is directory: " + file.isDirectory()); // false
        System.out.println("Size: " + file.length() + " bytes");

        File dir = new File("myFolder");
        if (!dir.exists()) {
            dir.mkdir();
            System.out.println("Directory created.");
        }

        File current = new File(".");
        File[] files = current.listFiles();
        if (files != null) {
            for (File f : files) {
                System.out.printf("%-20s %s%n",
                    f.getName(), f.isDirectory() ? "[DIR]" : f.length() + " bytes");
            }
        }

        file.delete();
        System.out.println("Deleted: " + !file.exists()); // true
    }
}`,
    },
    {
      step: 2,
      title: "Writing to Files",
      explanation: `FileWriter writes characters to a file, overwriting by default. Pass true as second argument to append instead of overwrite. Wrap with BufferedWriter for efficiency (reduces OS calls) and use PrintWriter for convenient println() / printf() methods. Always use try-with-resources so the writer is closed and data is flushed automatically.`,
      code: `import java.io.*;

public class WriteFile {
    public static void main(String[] args) {
        String filePath = "students.txt";

        // Write (overwrite mode)
        try (PrintWriter writer = new PrintWriter(new BufferedWriter(new FileWriter(filePath)))) {
            writer.println("Alice, 90");
            writer.println("Bob, 85");
            writer.println("Charlie, 92");
            writer.printf("Average: %.1f%n", (90 + 85 + 92) / 3.0);
        } catch (IOException e) {
            System.out.println("Write error: " + e.getMessage());
        }
        System.out.println("Written successfully.");

        // Append mode â€” pass true to FileWriter
        try (FileWriter fw = new FileWriter(filePath, true);
             BufferedWriter bw = new BufferedWriter(fw)) {
            bw.newLine();
            bw.write("Diana, 88");
            bw.newLine();
        } catch (IOException e) {
            System.out.println("Append error: " + e.getMessage());
        }
        System.out.println("Appended successfully.");
    }
}`,
    },
    {
      step: 3,
      title: "Reading from Files",
      explanation: `FileReader reads characters from a file. Wrap with BufferedReader to efficiently read entire lines using readLine(), which returns null at end of file. Files.readAllLines() (Java 7+, java.nio.file) reads all lines into a List<String> in one call â€” convenient for small files. Always check that the file exists before reading to avoid FileNotFoundException.`,
      code: `import java.io.*;
import java.nio.file.*;
import java.util.List;

public class ReadFile {
    public static void main(String[] args) {
        String filePath = "students.txt";

        // Method 1: BufferedReader line by line
        System.out.println("=== Reading line by line ===");
        try (BufferedReader reader = new BufferedReader(new FileReader(filePath))) {
            String line;
            int lineNumber = 1;
            while ((line = reader.readLine()) != null) {
                System.out.println(lineNumber++ + ": " + line);
            }
        } catch (IOException e) {
            System.out.println("Read error: " + e.getMessage());
        }

        // Method 2: Files.readAllLines (Java NIO â€” simpler for small files)
        System.out.println("=== Reading all at once ===");
        try {
            List<String> lines = Files.readAllLines(Path.of(filePath));
            System.out.println("Total lines: " + lines.size());
            lines.forEach(System.out::println);
        } catch (IOException e) {
            System.out.println("NIO read error: " + e.getMessage());
        }
    }
}`,
    },
  ],
  keyTakeaways: [
    "The File class manages metadata (exists, create, delete, list) but does not read or write content.",
    "Wrap FileWriter in BufferedWriter for efficient writes; use PrintWriter on top for println/printf convenience.",
    "Pass true to FileWriter constructor to append; without it the file is overwritten.",
    "BufferedReader.readLine() returns null at end of file â€” use this as the loop termination condition.",
    "Always use try-with-resources for file operations to guarantee streams are closed and buffers flushed.",
    "Files.readAllLines(Path.of(filePath)) is a concise Java NIO alternative for reading small text files.",
  ],
  practiceQuestions: [
    mcq(
      "fileio-mcq-1",
      "Which class would you use to efficiently read a text file line by line in Java?",
      ["FileReader", "FileInputStream", "BufferedReader", "PrintWriter"],
      2,
      "BufferedReader wraps a FileReader and provides the readLine() method which reads an entire line at a time. It also buffers reads for efficiency, reducing disk access operations."
    ),
    mcq(
      "fileio-mcq-2",
      "How do you open a FileWriter so it appends to an existing file instead of overwriting it?",
      ["new FileWriter(path, false)", "new FileWriter(path, true)", "new FileWriter(path, \"append\")", "new AppendFileWriter(path)"],
      1,
      "Passing true as the second argument to new FileWriter(path, true) opens the file in append mode. The default (or false) opens in overwrite mode."
    ),
    mcq(
      "fileio-mcq-3",
      "What does BufferedReader.readLine() return when the end of the file is reached?",
      ["An empty String \"\"", "A blank line", "null", "An EOFException"],
      2,
      "readLine() returns null when there are no more lines to read. The standard idiom is: while ((line = reader.readLine()) != null) { ... }"
    ),
    coding(
      "fileio-coding-1",
      "Write a program that creates a file called `numbers.txt`, writes the numbers 1 to 5 (one per line), then reads the file back and prints the sum of all numbers.",
      `import java.io.*;

public class FileSum {
    public static void main(String[] args) {
        String filePath = "numbers.txt";
        // Step 1: Write numbers 1-5 to the file
        // Step 2: Read the file and print the sum
    }
}`,
      `import java.io.*;

public class FileSum {
    public static void main(String[] args) {
        String filePath = "numbers.txt";

        try (PrintWriter writer = new PrintWriter(new FileWriter(filePath))) {
            for (int i = 1; i <= 5; i++) writer.println(i);
        } catch (IOException e) { System.out.println("Write error: " + e.getMessage()); return; }

        int sum = 0;
        try (BufferedReader reader = new BufferedReader(new FileReader(filePath))) {
            String line;
            while ((line = reader.readLine()) != null) sum += Integer.parseInt(line.trim());
        } catch (IOException e) { System.out.println("Read error: " + e.getMessage()); }

        System.out.println("Sum: " + sum); // Sum: 15
    }
}`
    ),
  ],
};

// â”€â”€â”€ Topic 18: Multithreading Basics â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const TOPIC_THREADS = {
  id: "threads",
  title: "Multithreading Basics",
  courseId: "java-basics",
  section: "advanced-basics",
  prev: "fileio",
  next: "java8",
  introduction: `Multithreading lets a Java program do multiple things simultaneously by running multiple threads within the same process. Threads share the same heap memory, making communication easy but also introducing risks like race conditions when threads access shared data without coordination. Java provides two primary ways to create threads: extending the Thread class and implementing the Runnable interface. The synchronized keyword is the simplest tool for preventing race conditions by ensuring only one thread executes a critical section at a time.`,
  realWorldAnalogy: {
    title: "Cooks Working Simultaneously in a Kitchen",
    body: `Imagine a restaurant kitchen where multiple cooks (threads) prepare dishes simultaneously. Each cook works independently and the kitchen gets orders done faster â€” that is the benefit of multithreading. But if two cooks both reach for the same ingredient at the same time, chaos results â€” that is a race condition. The kitchen rule 'only one cook at the pantry at a time' is synchronization. sleep() is a cook taking a short break. join() is waiting for a specific cook to finish their dish before serving the table.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating Threads â€” extend Thread vs implement Runnable",
      explanation: `Method 1: Extend Thread and override run(). Call start() (not run()) to launch the thread on a new OS thread. Method 2: Implement Runnable and pass it to new Thread(). Runnable is preferred because Java supports only single inheritance. Java 8+ lets you use lambdas as Runnable implementations.`,
      code: `// Method 1: Extend Thread
class DownloadThread extends Thread {
    private String filename;
    public DownloadThread(String filename) { super("Download-" + filename); this.filename = filename; }

    @Override
    public void run() {
        System.out.println(getName() + ": Starting download of " + filename);
        try { Thread.sleep(1000); } catch (InterruptedException e) { e.printStackTrace(); }
        System.out.println(getName() + ": Finished " + filename);
    }
}

// Method 2: Implement Runnable
class ProcessTask implements Runnable {
    private String task;
    public ProcessTask(String task) { this.task = task; }
    @Override
    public void run() { System.out.println(Thread.currentThread().getName() + ": Processing " + task); }
}

public class ThreadDemo {
    public static void main(String[] args) throws InterruptedException {
        DownloadThread t1 = new DownloadThread("file1.zip");
        DownloadThread t2 = new DownloadThread("file2.zip");
        t1.start();
        t2.start();

        Thread t3 = new Thread(new ProcessTask("report.pdf"), "Processor-1");
        t3.start();

        // Lambda (most concise)
        Thread t4 = new Thread(() -> System.out.println("Lambda thread running!"));
        t4.start();

        t1.join(); // main waits for t1
        t2.join();
        System.out.println("All downloads complete.");
    }
}`,
    },
    {
      step: 2,
      title: "Thread Lifecycle and Control Methods",
      explanation: `A Thread moves through states: NEW (created, not started) â†’ RUNNABLE (start() called) â†’ RUNNING (executing) â†’ BLOCKED/WAITING (sleeping, waiting for lock) â†’ TERMINATED (run() finished). sleep(ms) pauses the current thread. join() makes the calling thread wait for another to finish. yield() hints the scheduler to give other threads a turn.`,
      code: `public class ThreadLifecycle {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            System.out.println("Worker: started");
            try {
                Thread.sleep(2000);
                System.out.println("Worker: awake after sleep");
            } catch (InterruptedException e) {
                System.out.println("Worker: interrupted!");
                Thread.currentThread().interrupt();
            }
            System.out.println("Worker: finishing");
        });

        System.out.println("Before start: " + worker.getState()); // NEW
        worker.start();
        System.out.println("After start: "  + worker.getState()); // RUNNABLE

        Thread.sleep(500);
        System.out.println("During sleep: " + worker.getState()); // TIMED_WAITING

        worker.join();
        System.out.println("After join: "   + worker.getState()); // TERMINATED

        // Thread priority
        Thread high = new Thread(() -> System.out.println("High priority"));
        Thread low  = new Thread(() -> System.out.println("Low priority"));
        high.setPriority(Thread.MAX_PRIORITY); // 10
        low.setPriority(Thread.MIN_PRIORITY);  // 1
        high.start();
        low.start();
    }
}`,
    },
    {
      step: 3,
      title: "Race Conditions and the synchronized Keyword",
      explanation: `A race condition occurs when two threads read-modify-write shared data concurrently, producing incorrect results. The synchronized keyword places a monitor lock on an object: when one thread holds the lock, all other threads block until it is released. You can synchronize an entire method or just a specific block.`,
      code: `class SafeCounter {
    private int count = 0;

    // Synchronized method â€” only one thread at a time
    public synchronized void increment() { count++; }

    public synchronized int getCount() { return count; }
}

public class SyncDemo {
    public static void main(String[] args) throws InterruptedException {
        SafeCounter counter = new SafeCounter();

        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) counter.increment();
            });
            threads[i].start();
        }

        for (Thread t : threads) t.join();

        System.out.println("Final count: " + counter.getCount());
        // Always 10000 â€” would be random without synchronized
    }
}`,
    },
  ],
  keyTakeaways: [
    "Always call start() to launch a thread; calling run() directly runs it on the calling thread without creating a new one.",
    "Prefer implementing Runnable (or a lambda) over extending Thread to preserve single-inheritance flexibility.",
    "join() makes the calling thread wait for the target thread to terminate â€” essential when you need a thread's result.",
    "A race condition occurs when multiple threads access shared mutable state without synchronization.",
    "The synchronized keyword ensures only one thread at a time executes a synchronized block/method on the same object.",
    "Thread.sleep() pauses the current thread but does NOT release any held locks.",
  ],
  practiceQuestions: [
    mcq(
      "threads-mcq-1",
      "What is the difference between calling thread.start() and thread.run()?",
      [
        "There is no difference",
        "start() creates a new thread and calls run() inside it; run() executes on the current thread",
        "run() creates a new thread; start() executes on the current thread",
        "start() is deprecated"
      ],
      1,
      "start() asks the JVM to create a new OS thread and call run() inside it. Calling run() directly just executes the method body on the calling thread like any normal method call."
    ),
    mcq(
      "threads-mcq-2",
      "Which keyword prevents two threads from executing a method simultaneously on the same object?",
      ["volatile", "static", "synchronized", "transient"],
      2,
      "The synchronized keyword places a monitor lock on the object. Only one thread can hold the lock at a time, preventing concurrent execution of synchronized methods on the same instance."
    ),
    mcq(
      "threads-mcq-3",
      "What state is a thread in while Thread.sleep(1000) is executing?",
      ["BLOCKED", "WAITING", "TIMED_WAITING", "RUNNABLE"],
      2,
      "Thread.sleep() puts the thread in TIMED_WAITING state for the specified duration. BLOCKED is for waiting to acquire a lock; WAITING is indefinite (e.g., Object.wait())."
    ),
    coding(
      "threads-coding-1",
      "Create two threads using lambda Runnables: one prints even numbers 0, 2, 4, 6, 8, 10, the other prints odd numbers 1, 3, 5, 7, 9, 11. Start both and join them before printing 'Done'.",
      `public class EvenOddThreads {
    public static void main(String[] args) throws InterruptedException {
        Thread evenThread = new Thread(() -> { /* print evens */ });
        Thread oddThread  = new Thread(() -> { /* print odds  */ });
        // start, join, then print Done
    }
}`,
      `public class EvenOddThreads {
    public static void main(String[] args) throws InterruptedException {
        Thread evenThread = new Thread(() -> {
            for (int i = 0; i <= 10; i += 2) System.out.println("Even: " + i);
        });
        Thread oddThread = new Thread(() -> {
            for (int i = 1; i <= 11; i += 2) System.out.println("Odd: " + i);
        });
        evenThread.start();
        oddThread.start();
        evenThread.join();
        oddThread.join();
        System.out.println("Done");
    }
}`
    ),
  ],
};

// â”€â”€â”€ Topic 19: Java 8 Basics â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const TOPIC_JAVA8 = {
  id: "java8",
  title: "Java 8 Basics",
  courseId: "java-basics",
  section: "advanced-basics",
  prev: "threads",
  next: "jdbc",
  introduction: `Java 8 (released 2014) was the most transformative Java release in years, introducing lambda expressions, the Stream API, Optional, and default methods in interfaces. Lambdas eliminate boilerplate anonymous inner classes, making code that works with functions far more concise. The Stream API brings a declarative, pipeline-based style of processing collections â€” similar to SQL queries or assembly lines. Optional helps eliminate NullPointerExceptions by forcing explicit handling of potentially absent values. These features are now standard in virtually every modern Java codebase.`,
  realWorldAnalogy: {
    title: "A Factory Assembly Line",
    body: `Think of a Stream as a factory assembly line. Raw materials (your collection) enter one end. Each station on the line is an operation: a filter station removes defective parts, a map station transforms each part, a sorted station arranges them, a limit station takes only the first N. At the end, a terminal operation (collect, forEach, reduce) packages the finished product. You describe what to do at each station without worrying about the belt mechanics â€” the Stream handles iteration internally.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Lambda Expressions and Functional Interfaces",
      explanation: `A lambda is an anonymous function: (parameters) -> body. It implements a @FunctionalInterface â€” an interface with exactly one abstract method. Key built-in ones: Predicate<T> (test â†’ boolean), Function<T,R> (apply â†’ R), Consumer<T> (accept â†’ void), Supplier<T> (get â†’ T). Method references (ClassName::method) are shorthand lambdas.`,
      code: `import java.util.*;
import java.util.function.*;

public class LambdaDemo {
    public static void main(String[] args) {
        // Before Java 8
        Runnable r1 = new Runnable() { @Override public void run() { System.out.println("Old way"); } };

        // Lambda equivalent
        Runnable r2 = () -> System.out.println("Lambda way");
        r1.run(); r2.run();

        // Predicate<T> â€” takes T, returns boolean
        Predicate<Integer> isEven = n -> n % 2 == 0;
        System.out.println(isEven.test(4));  // true
        System.out.println(isEven.test(7));  // false

        // Function<T,R> â€” takes T, returns R
        Function<String, Integer> strLen = s -> s.length();
        System.out.println(strLen.apply("Hello")); // 5

        // Consumer<T> â€” takes T, returns void
        Consumer<String> printer = s -> System.out.println(">> " + s);
        printer.accept("Java 8"); // >> Java 8

        // Supplier<T> â€” takes nothing, returns T
        Supplier<Double> random = () -> Math.random();
        System.out.println(random.get());

        // Sorting with lambda
        List<String> names = Arrays.asList("Charlie", "Alice", "Bob");
        names.sort((a, b) -> a.compareTo(b));
        System.out.println(names); // [Alice, Bob, Charlie]

        // Method reference shorthand
        names.forEach(System.out::println);
    }
}`,
    },
    {
      step: 2,
      title: "Stream API â€” Filter, Map, Collect",
      explanation: `A Stream is a sequence of elements supporting aggregate operations. Intermediate operations (filter, map, sorted, distinct, limit, skip) return a new Stream and are lazy. Terminal operations (forEach, collect, reduce, count, findFirst, min, max, anyMatch) consume the stream and produce a result. Streams are not reusable â€” a new one must be created for each pipeline.`,
      code: `import java.util.*;
import java.util.stream.*;

public class StreamDemo {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

        // filter â†’ map â†’ collect
        List<Integer> evenSquares = numbers.stream()
            .filter(n -> n % 2 == 0)   // 2,4,6,8,10
            .map(n -> n * n)            // 4,16,36,64,100
            .collect(Collectors.toList());
        System.out.println(evenSquares); // [4, 16, 36, 64, 100]

        // count
        long count = numbers.stream().filter(n -> n > 5).count();
        System.out.println("Numbers > 5: " + count); // 5

        // reduce â€” sum
        int sum = numbers.stream().reduce(0, Integer::sum);
        System.out.println("Sum: " + sum); // 55

        // distinct, sorted, limit
        List<Integer> data = Arrays.asList(5, 3, 8, 3, 1, 5, 9, 2);
        List<Integer> result = data.stream()
            .distinct().sorted().limit(5)
            .collect(Collectors.toList());
        System.out.println(result); // [1, 2, 3, 5, 8]

        // String stream with joining
        List<String> words = Arrays.asList("hello", "java", "stream", "api", "world");
        String joined = words.stream()
            .filter(w -> w.length() > 4)
            .map(String::toUpperCase)
            .sorted()
            .collect(Collectors.joining(", "));
        System.out.println(joined); // HELLO, STREAM, WORLD

        // findFirst
        numbers.stream().filter(n -> n > 7).findFirst()
            .ifPresent(n -> System.out.println("First > 7: " + n)); // 8
    }
}`,
    },
    {
      step: 3,
      title: "Optional â€” Null-Safe Values",
      explanation: `Optional<T> is a container that may or may not hold a non-null value. It forces you to explicitly handle the absent case, eliminating accidental NPEs. Key methods: Optional.of(v) (throws if null), Optional.ofNullable(v) (safe), isPresent(), orElse(default), orElseGet(supplier), orElseThrow(), ifPresent(consumer), map(function).`,
      code: `import java.util.Optional;

public class OptionalDemo {
    public static Optional<String> findUserById(int id) {
        if (id == 1) return Optional.of("Alice");
        if (id == 2) return Optional.of("Bob");
        return Optional.empty();
    }

    public static void main(String[] args) {
        Optional<String> user1 = findUserById(1);
        Optional<String> user3 = findUserById(99);

        // isPresent + get
        if (user1.isPresent()) System.out.println("Found: " + user1.get()); // Found: Alice

        // orElse â€” default value
        System.out.println(user3.orElse("Unknown")); // Unknown

        // orElseGet â€” lazy (supplier only called when empty)
        System.out.println(user3.orElseGet(() -> "Guest_" + 42)); // Guest_42

        // ifPresent â€” action only if value exists
        user1.ifPresent(n -> System.out.println("Hello, " + n + "!")); // Hello, Alice!
        user3.ifPresent(n -> System.out.println("Never prints"));

        // map â€” transform if present
        Optional<Integer> len = user1.map(String::length);
        System.out.println(len.orElse(0)); // 5

        // orElseThrow
        try {
            user3.orElseThrow(() -> new RuntimeException("User not found"));
        } catch (RuntimeException e) {
            System.out.println(e.getMessage()); // User not found
        }
    }
}`,
    },
    {
      step: 4,
      title: "Default and Static Methods in Interfaces",
      explanation: `Java 8 allows interfaces to have default methods (concrete implementations subclasses inherit or override) and static methods (called on the interface itself). This lets library authors add new methods to existing interfaces without breaking all implementations.`,
      code: `interface Greeter {
    String greet(String name); // abstract

    default String greetLoud(String name) {
        return greet(name).toUpperCase();
    }

    static String defaultName() { return "World"; }
}

class FormalGreeter implements Greeter {
    @Override public String greet(String name) { return "Good day, " + name; }
    // inherits greetLoud for free
}

class CasualGreeter implements Greeter {
    @Override public String greet(String name) { return "Hey " + name + "!"; }
    @Override public String greetLoud(String name) { return "*** " + greet(name).toUpperCase() + " ***"; }
}

public class DefaultMethodDemo {
    public static void main(String[] args) {
        FormalGreeter f = new FormalGreeter();
        System.out.println(f.greet("Alice"));     // Good day, Alice
        System.out.println(f.greetLoud("Alice")); // GOOD DAY, ALICE

        CasualGreeter c = new CasualGreeter();
        System.out.println(c.greet("Bob"));       // Hey Bob!
        System.out.println(c.greetLoud("Bob"));   // *** HEY BOB! ***

        System.out.println(Greeter.defaultName()); // World
    }
}`,
    },
  ],
  keyTakeaways: [
    "Lambda expressions implement @FunctionalInterface types â€” the most common are Predicate, Function, Consumer, and Supplier.",
    "Stream operations are either intermediate (lazy, return Stream) or terminal (eager, consume stream and produce result).",
    "Always call a terminal operation on a Stream â€” without it, intermediate operations never execute.",
    "Optional forces explicit handling of absent values; use orElse/orElseGet/ifPresent instead of raw null checks.",
    "Default interface methods allow adding new behaviour to existing interfaces without breaking implementing classes.",
    "Method references (Class::method) are concise shorthand for lambdas that simply delegate to an existing method.",
  ],
  practiceQuestions: [
    mcq(
      "java8-mcq-1",
      "Which functional interface takes one argument and returns a boolean?",
      ["Function<T,R>", "Consumer<T>", "Predicate<T>", "Supplier<T>"],
      2,
      "Predicate<T> has the single abstract method test(T t) returning boolean. It is used for filtering and condition checks, e.g. in stream.filter(predicate)."
    ),
    mcq(
      "java8-mcq-2",
      "What is the difference between Optional.of(value) and Optional.ofNullable(value)?",
      [
        "They are identical",
        "of() throws NullPointerException if value is null; ofNullable() returns Optional.empty() instead",
        "ofNullable() throws NullPointerException if value is null",
        "of() is for primitives"
      ],
      1,
      "Optional.of(null) immediately throws NullPointerException. Optional.ofNullable(null) safely returns an empty Optional. Use ofNullable when the value might legitimately be null."
    ),
    mcq(
      "java8-mcq-3",
      "Which Stream operation is a terminal operation?",
      ["filter()", "map()", "sorted()", "collect()"],
      3,
      "collect() is a terminal operation that consumes the stream and produces a result (e.g., a List). filter, map, and sorted are intermediate operations that return a new Stream."
    ),
    coding(
      "java8-coding-1",
      "Given List [1, 3, 5, 7, 9, 2, 8], use the Stream API to: filter numbers >= 5, square each, collect to List, then print the sum using reduce.",
      `import java.util.*;
import java.util.stream.*;

public class StreamPractice {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 3, 5, 7, 9, 2, 8);
        // filter >= 5, square, collect
        List<Integer> result = /* your pipeline */;
        System.out.println("Filtered and squared: " + result);
        int sum = /* reduce */;
        System.out.println("Sum: " + sum);
    }
}`,
      `import java.util.*;
import java.util.stream.*;

public class StreamPractice {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 3, 5, 7, 9, 2, 8);

        List<Integer> result = numbers.stream()
            .filter(n -> n >= 5)
            .map(n -> n * n)
            .collect(Collectors.toList());
        System.out.println("Filtered and squared: " + result); // [25, 49, 81, 64]

        int sum = result.stream().reduce(0, Integer::sum);
        System.out.println("Sum: " + sum); // 219
    }
}`
    ),
  ],
};

// â”€â”€â”€ Topic 20: Basic JDBC â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const TOPIC_JDBC = {
  id: "jdbc",
  title: "Basic JDBC",
  courseId: "java-basics",
  section: "advanced-basics",
  prev: "java8",
  next: "programs",
  introduction: `JDBC (Java Database Connectivity) is the standard Java API for connecting to relational databases and executing SQL statements. It provides a uniform interface regardless of the underlying database (MySQL, PostgreSQL, H2, Oracle), with database-specific drivers doing the translation. The core JDBC objects are: DriverManager (establishes connections), Connection (represents a session), Statement / PreparedStatement (executes SQL), and ResultSet (holds query results). Always use PreparedStatement over Statement to prevent SQL injection attacks and improve performance.`,
  realWorldAnalogy: {
    title: "A Phone Call to a Database",
    body: `Think of JDBC as making a phone call to a database. DriverManager.getConnection() is dialing the number â€” the URL is the phone number, user/password are credentials. Connection is the open call. Statement or PreparedStatement is how you form your sentences (SQL). ResultSet is the answer you hear back. Hanging up (close()) ends the call. Leaving a phone off the hook wastes resources â€” unclosed connections exhaust the connection pool.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "JDBC Architecture and Connection",
      explanation: `JDBC requires a driver JAR on the classpath. H2 is an in-memory database perfect for learning â€” no installation needed. The connection URL for H2 in-memory mode is jdbc:h2:mem:dbname. For MySQL: jdbc:mysql://host:port/dbname. DriverManager.getConnection(url, user, password) returns a Connection. Since Java 6, drivers are auto-loaded via ServiceLoader â€” no Class.forName() needed.`,
      code: `import java.sql.*;

public class JdbcConnection {
    static final String URL  = "jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1";
    static final String USER = "sa";
    static final String PASS = "";

    public static void main(String[] args) {
        try (Connection conn = DriverManager.getConnection(URL, USER, PASS)) {
            System.out.println("Connected: " + conn.getMetaData().getDatabaseProductName());
            // Connected: H2
            System.out.println("Auto-commit: " + conn.getAutoCommit()); // true
            System.out.println("Valid: " + conn.isValid(2));            // true
        } catch (SQLException e) {
            System.out.println("Failed: " + e.getMessage());
            System.out.println("SQLState: " + e.getSQLState());
        }
    }
}
// Maven dependency:
// <dependency>
//   <groupId>com.h2database</groupId><artifactId>h2</artifactId><version>2.2.224</version>
// </dependency>`,
    },
    {
      step: 2,
      title: "DDL and DML with Statement",
      explanation: `Statement is used for static SQL with no parameters. executeUpdate() runs INSERT/UPDATE/DELETE/CREATE and returns the affected row count. executeQuery() runs SELECT and returns a ResultSet. ResultSet is a cursor â€” call next() to advance row by row, then use getInt(col)/getString(col) to read values. Column indices start at 1 (or use the column name string).`,
      code: `import java.sql.*;

public class StatementDemo {
    static final String URL = "jdbc:h2:mem:school;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection(URL, "sa", "");
             Statement stmt = conn.createStatement()) {

            // CREATE TABLE
            stmt.executeUpdate(
                "CREATE TABLE IF NOT EXISTS students (" +
                "  id INT PRIMARY KEY AUTO_INCREMENT," +
                "  name VARCHAR(100)," +
                "  grade INT)"
            );

            // INSERT
            stmt.executeUpdate("INSERT INTO students (name, grade) VALUES ('Alice', 90)");
            stmt.executeUpdate("INSERT INTO students (name, grade) VALUES ('Bob', 85)");
            stmt.executeUpdate("INSERT INTO students (name, grade) VALUES ('Charlie', 92)");

            // SELECT
            ResultSet rs = stmt.executeQuery("SELECT * FROM students ORDER BY grade DESC");
            System.out.println("ID | Name    | Grade");
            while (rs.next()) {
                System.out.printf("%2d | %-7s | %d%n",
                    rs.getInt("id"), rs.getString("name"), rs.getInt("grade"));
            }
            rs.close();
        }
    }
}`,
    },
    {
      step: 3,
      title: "PreparedStatement â€” Safe and Reusable",
      explanation: `PreparedStatement precompiles SQL with ? placeholders and binds values safely, preventing SQL injection because values are never interpreted as SQL. It is also faster for repeated executions. Use setInt(i,v), setString(i,v), setDouble(i,v) to bind â€” indices start at 1.`,
      code: `import java.sql.*;

public class PreparedStatementDemo {
    static final String URL = "jdbc:h2:mem:bank;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection(URL, "sa", "")) {

            try (Statement s = conn.createStatement()) {
                s.executeUpdate("CREATE TABLE accounts (id INT PRIMARY KEY, owner VARCHAR(50), balance DOUBLE)");
            }

            // INSERT with PreparedStatement
            String insertSQL = "INSERT INTO accounts VALUES (?, ?, ?)";
            try (PreparedStatement ps = conn.prepareStatement(insertSQL)) {
                ps.setInt(1, 1); ps.setString(2, "Alice"); ps.setDouble(3, 1000.0);
                ps.executeUpdate();

                ps.setInt(1, 2); ps.setString(2, "Bob"); ps.setDouble(3, 750.0);
                ps.executeUpdate();
            }

            // SELECT with parameter
            try (PreparedStatement ps = conn.prepareStatement(
                    "SELECT * FROM accounts WHERE balance > ? ORDER BY balance DESC")) {
                ps.setDouble(1, 800.0);
                ResultSet rs = ps.executeQuery();
                while (rs.next()) {
                    System.out.printf("%-10s: $%.2f%n",
                        rs.getString("owner"), rs.getDouble("balance"));
                }
                // Alice: $1000.00
            }

            // UPDATE
            try (PreparedStatement ps = conn.prepareStatement(
                    "UPDATE accounts SET balance = balance + ? WHERE id = ?")) {
                ps.setDouble(1, 200.0); ps.setInt(2, 2);
                System.out.println("Updated rows: " + ps.executeUpdate()); // 1
            }
        }
    }
}`,
    },
  ],
  keyTakeaways: [
    "JDBC provides a database-agnostic API; swap the driver JAR and connection URL to change databases without rewriting logic.",
    "Always use PreparedStatement with ? placeholders â€” never concatenate user input into SQL strings.",
    "ResultSet rows are accessed with next() in a while loop; column indices start at 1, or use column name strings.",
    "Use try-with-resources on Connection, Statement, and ResultSet to guarantee they are always closed.",
    "executeQuery() is for SELECT (returns ResultSet); executeUpdate() is for INSERT/UPDATE/DELETE/DDL (returns row count).",
    "H2 in-memory (jdbc:h2:mem:name) is ideal for learning and testing â€” no server installation required.",
  ],
  practiceQuestions: [
    mcq(
      "jdbc-mcq-1",
      "Why should PreparedStatement be preferred over Statement when SQL includes user input?",
      [
        "PreparedStatement is faster to type",
        "PreparedStatement prevents SQL injection by treating parameters as data, not SQL syntax",
        "Statement does not support SELECT queries",
        "PreparedStatement auto-commits transactions"
      ],
      1,
      "When user input is concatenated into a SQL string, attackers can inject malicious SQL. PreparedStatement uses parameterized queries (?) where values are always treated as data."
    ),
    mcq(
      "jdbc-mcq-2",
      "Which JDBC method executes a SELECT query?",
      ["executeUpdate()", "execute()", "executeQuery()", "executeSelect()"],
      2,
      "executeQuery() executes a SELECT and returns a ResultSet. executeUpdate() is for INSERT, UPDATE, DELETE, and DDL statements."
    ),
    mcq(
      "jdbc-mcq-3",
      "What does ResultSet.next() return when there are no more rows?",
      ["0", "null", "An empty row", "false"],
      3,
      "ResultSet.next() returns true if a row exists and the cursor advanced, false when all rows are processed. Standard idiom: while (rs.next()) { ... }"
    ),
    coding(
      "jdbc-coding-1",
      "Using H2 in-memory DB: (1) create table `products(id INT PK, name VARCHAR, price DOUBLE)`, (2) insert 3 products via PreparedStatement, (3) select and print all with price > 10.0.",
      `import java.sql.*;

public class ProductDB {
    static final String URL = "jdbc:h2:mem:shop;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection(URL, "sa", "")) {
            // 1. Create table
            // 2. Insert 3 products with PreparedStatement
            // 3. Select where price > 10.0
        }
    }
}`,
      `import java.sql.*;

public class ProductDB {
    static final String URL = "jdbc:h2:mem:shop;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection(URL, "sa", "")) {

            try (Statement s = conn.createStatement()) {
                s.executeUpdate("CREATE TABLE products (id INT PRIMARY KEY, name VARCHAR(100), price DOUBLE)");
            }

            try (PreparedStatement ps = conn.prepareStatement("INSERT INTO products VALUES (?,?,?)")) {
                ps.setInt(1,1); ps.setString(2,"Notebook");  ps.setDouble(3,5.99);  ps.executeUpdate();
                ps.setInt(1,2); ps.setString(2,"Java Book"); ps.setDouble(3,49.99); ps.executeUpdate();
                ps.setInt(1,3); ps.setString(2,"USB Cable"); ps.setDouble(3,12.50); ps.executeUpdate();
            }

            try (PreparedStatement ps = conn.prepareStatement(
                    "SELECT * FROM products WHERE price > ? ORDER BY price")) {
                ps.setDouble(1, 10.0);
                ResultSet rs = ps.executeQuery();
                System.out.println("Products with price > 10.0:");
                while (rs.next()) {
                    System.out.printf("  %d. %-12s $%.2f%n",
                        rs.getInt("id"), rs.getString("name"), rs.getDouble("price"));
                }
            }
        }
    }
}`
    ),
  ],
};


// â”€â”€â”€ Topic 21: Mini Practice Programs â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const TOPIC_PROGRAMS = {
  id: "programs",
  title: "Mini Practice Programs",
  courseId: "java-basics",
  section: "practice-career",
  prev: "jdbc",
  next: "best-practices",
  introduction: `The best way to consolidate Java fundamentals is to write complete, working programs from scratch. This topic presents five categories of mini programs that appear constantly in college assignments, technical interviews, and coding practice platforms. Each program exercises a different skill: switch logic, mathematical reasoning, nested loops, array manipulation, and string processing. Work through each program yourself before reading the solution â€” the struggle is where real learning happens.`,
  realWorldAnalogy: {
    title: "Gym Exercises for Your Code Muscles",
    body: `Think of these mini programs as gym exercises â€” each one targets a specific muscle group. The calculator works your switch/arithmetic muscle. Number programs exercise your loop and math logic. Pattern programs train your nested-loop spatial thinking. Array programs build your indexing and in-place manipulation skills. String programs sharpen your character-level processing. Just like a balanced workout prevents weak spots, regularly practicing all five categories makes you a well-rounded Java developer.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Calculator â€” Switch-Based Menu",
      explanation: `A switch-based calculator demonstrates clean branching logic and input validation. Key checks: division by zero, invalid operator. Use a do-while loop to allow multiple calculations. This pattern is common in menu-driven console applications.`,
      code: `import java.util.Scanner;

public class Calculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char choice;

        do {
            System.out.print("Enter first number: ");
            double a = sc.nextDouble();
            System.out.print("Enter operator (+, -, *, /): ");
            char op = sc.next().charAt(0);
            System.out.print("Enter second number: ");
            double b = sc.nextDouble();

            double result;
            switch (op) {
                case '+': result = a + b; System.out.printf("%.2f + %.2f = %.2f%n", a, b, result); break;
                case '-': result = a - b; System.out.printf("%.2f - %.2f = %.2f%n", a, b, result); break;
                case '*': result = a * b; System.out.printf("%.2f * %.2f = %.2f%n", a, b, result); break;
                case '/':
                    if (b == 0) System.out.println("Error: Division by zero!");
                    else { result = a / b; System.out.printf("%.2f / %.2f = %.2f%n", a, b, result); }
                    break;
                default: System.out.println("Unknown operator: " + op);
            }

            System.out.print("Calculate again? (y/n): ");
            choice = sc.next().charAt(0);
        } while (choice == 'y' || choice == 'Y');

        System.out.println("Goodbye!");
        sc.close();
    }
}`,
    },
    {
      step: 2,
      title: "Number Programs â€” Prime, Palindrome, Factorial, Fibonacci",
      explanation: `These are among the most frequently asked interview and lab programs. Prime: check divisibility up to sqrt(n). Palindrome: compare number with its reverse. Factorial: iterative and recursive. Fibonacci: iterative is preferred for large n to avoid stack overflow.`,
      code: `public class NumberPrograms {

    // 1. Check prime
    static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++)
            if (n % i == 0) return false;
        return true;
    }

    // 2. Check palindrome number
    static boolean isPalindrome(int n) {
        int original = n, reversed = 0;
        while (n > 0) { reversed = reversed * 10 + n % 10; n /= 10; }
        return original == reversed;
    }

    // 3. Factorial (iterative)
    static long factorial(int n) {
        long result = 1;
        for (int i = 2; i <= n; i++) result *= i;
        return result;
    }

    // 4. Fibonacci series â€” first N terms
    static void fibonacci(int n) {
        int a = 0, b = 1;
        System.out.print("Fibonacci(" + n + "): ");
        for (int i = 0; i < n; i++) {
            System.out.print(a + (i < n - 1 ? ", " : ""));
            int temp = a + b; a = b; b = temp;
        }
        System.out.println();
    }

    public static void main(String[] args) {
        // Prime
        System.out.print("Primes up to 30: ");
        for (int i = 2; i <= 30; i++) if (isPrime(i)) System.out.print(i + " ");
        System.out.println();

        // Palindrome
        int[] tests = {121, 123, 1331, 456};
        for (int t : tests) System.out.println(t + " -> palindrome: " + isPalindrome(t));

        // Factorial
        for (int i = 0; i <= 10; i++) System.out.println(i + "! = " + factorial(i));

        // Fibonacci first 10
        fibonacci(10); // 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
    }
}`,
    },
    {
      step: 3,
      title: "Pattern Programs â€” Star and Number Patterns",
      explanation: `Pattern programs test your understanding of nested loops. The outer loop controls rows; the inner loop(s) control columns (spaces and characters). Carefully work out the relationship between the row index and the number of characters to print before coding.`,
      code: `public class PatternPrograms {
    public static void main(String[] args) {
        int n = 5;

        // 1. Right triangle star pattern
        System.out.println("Right triangle:");
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) System.out.print("* ");
            System.out.println();
        }
        // *
        // * *
        // * * *
        // * * * *
        // * * * * *

        // 2. Pyramid (centred)
        System.out.println("Pyramid:");
        for (int i = 1; i <= n; i++) {
            for (int s = 1; s <= n - i; s++) System.out.print(" ");
            for (int j = 1; j <= 2 * i - 1; j++) System.out.print("*");
            System.out.println();
        }

        // 3. Number pattern (Floyd's triangle)
        System.out.println("Floyd's triangle:");
        int num = 1;
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) System.out.print(num++ + " ");
            System.out.println();
        }
        // 1
        // 2 3
        // 4 5 6
        // 7 8 9 10
        // 11 12 13 14 15
    }
}`,
    },
    {
      step: 4,
      title: "Array Programs â€” Second Largest, Reverse, Remove Duplicates",
      explanation: `Array manipulation programs are staples of technical interviews. Second largest: single pass tracking largest and second-largest. Reverse: swap elements from both ends moving inward. Remove duplicates: use a boolean[] seen array or LinkedHashSet to preserve order.`,
      code: `import java.util.*;

public class ArrayPrograms {

    // 1. Find second largest element
    static int secondLargest(int[] arr) {
        int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
        for (int x : arr) {
            if (x > first) { second = first; first = x; }
            else if (x > second && x != first) second = x;
        }
        return second;
    }

    // 2. Reverse array in-place
    static void reverse(int[] arr) {
        int left = 0, right = arr.length - 1;
        while (left < right) {
            int temp = arr[left]; arr[left] = arr[right]; arr[right] = temp;
            left++; right--;
        }
    }

    // 3. Remove duplicates preserving order
    static int[] removeDuplicates(int[] arr) {
        LinkedHashSet<Integer> seen = new LinkedHashSet<>();
        for (int x : arr) seen.add(x);
        return seen.stream().mapToInt(Integer::intValue).toArray();
    }

    public static void main(String[] args) {
        int[] arr = {3, 1, 4, 1, 5, 9, 2, 6, 5, 3};

        System.out.println("Array: " + Arrays.toString(arr));
        System.out.println("Second largest: " + secondLargest(arr)); // 6

        reverse(arr);
        System.out.println("Reversed: " + Arrays.toString(arr));

        int[] unique = removeDuplicates(new int[]{3,1,4,1,5,9,2,6,5,3});
        System.out.println("No duplicates: " + Arrays.toString(unique)); // [3,1,4,5,9,2,6]
    }
}`,
    },
    {
      step: 5,
      title: "String Programs â€” Vowels, Anagram, Reverse Words",
      explanation: `String manipulation programs are equally common. Count vowels: iterate chars and check. Anagram: sort both strings and compare, or use a frequency map. Reverse words in a sentence: split by space, reverse the array, rejoin.`,
      code: `import java.util.Arrays;

public class StringPrograms {

    // 1. Count vowels
    static int countVowels(String s) {
        int count = 0;
        for (char c : s.toLowerCase().toCharArray())
            if ("aeiou".indexOf(c) >= 0) count++;
        return count;
    }

    // 2. Check anagram
    static boolean isAnagram(String a, String b) {
        char[] ca = a.toLowerCase().toCharArray();
        char[] cb = b.toLowerCase().toCharArray();
        Arrays.sort(ca); Arrays.sort(cb);
        return Arrays.equals(ca, cb);
    }

    // 3. Reverse words in a sentence
    static String reverseWords(String sentence) {
        String[] words = sentence.trim().split("\\s+");
        StringBuilder sb = new StringBuilder();
        for (int i = words.length - 1; i >= 0; i--) {
            sb.append(words[i]);
            if (i > 0) sb.append(" ");
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(countVowels("Hello World"));    // 3
        System.out.println(countVowels("Java Programming")); // 5

        System.out.println(isAnagram("listen", "silent")); // true
        System.out.println(isAnagram("hello", "world"));   // false
        System.out.println(isAnagram("Astronomer", "Moon starer")); // false (spaces differ)

        System.out.println(reverseWords("Java is awesome"));   // awesome is Java
        System.out.println(reverseWords("Hello World Java"));  // Java World Hello
    }
}`,
    },
  ],
  keyTakeaways: [
    "Always check edge cases: division by zero in calculators, n < 2 for prime, empty arrays for second-largest.",
    "Check primality up to sqrt(n) â€” iterating all the way to n is wasteful and will TLE on large inputs.",
    "Nested-loop patterns: outer loop = rows, inner loops = spaces and characters; derive counts from the row index.",
    "Reverse an array in-place with two pointers (left/right) swapping toward the center â€” O(n) time, O(1) space.",
    "Use LinkedHashSet to remove duplicates while preserving insertion order.",
    "For anagram checking, sorting both char arrays and comparing with Arrays.equals() is the cleanest O(n log n) approach.",
  ],
  practiceQuestions: [
    mcq(
      "programs-mcq-1",
      "What is the most efficient upper bound to check when testing if n is prime?",
      ["n/2", "n-1", "sqrt(n)", "n/3"],
      2,
      "If n has a factor larger than sqrt(n), its paired factor must be smaller than sqrt(n) â€” which would already have been found. Checking up to sqrt(n) is sufficient and reduces from O(n) to O(sqrt(n))."
    ),
    mcq(
      "programs-mcq-2",
      "Which data structure is best for removing duplicates from an array while preserving insertion order?",
      ["HashSet", "TreeSet", "LinkedHashSet", "ArrayList"],
      2,
      "LinkedHashSet combines HashSet's uniqueness guarantee with a doubly-linked list that maintains insertion order. TreeSet would sort the elements, which may not be desired."
    ),
    mcq(
      "programs-mcq-3",
      "How does the anagram check work using sorting?",
      [
        "Compare string lengths only",
        "Sort both char arrays alphabetically and compare them with Arrays.equals()",
        "Check if each character of s1 exists in s2",
        "Count vowels in both strings"
      ],
      1,
      "Anagrams are rearrangements of the same characters. Sorting both char arrays produces the same sequence if and only if the strings are anagrams. Arrays.equals() then confirms a match."
    ),
    coding(
      "programs-coding-1",
      "Write a method `isPalindrome(int n)` that returns true if n is a palindrome number (e.g., 121, 1331). Then print all palindrome numbers from 100 to 999.",
      `public class PalindromeNumbers {
    public static boolean isPalindrome(int n) {
        // Your code here
    }

    public static void main(String[] args) {
        // Print all palindromes from 100 to 999
    }
}`,
      `public class PalindromeNumbers {
    public static boolean isPalindrome(int n) {
        int original = n, reversed = 0;
        while (n > 0) {
            reversed = reversed * 10 + n % 10;
            n /= 10;
        }
        return original == reversed;
    }

    public static void main(String[] args) {
        System.out.print("Palindromes 100-999: ");
        for (int i = 100; i <= 999; i++) {
            if (isPalindrome(i)) System.out.print(i + " ");
        }
        System.out.println();
        // 101 111 121 131 ... 999
    }
}`
    ),
  ],
};

// â”€â”€â”€ Topic 22: Best Practices â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const TOPIC_BEST_PRACTICES = {
  id: "best-practices",
  title: "Best Practices",
  courseId: "java-basics",
  section: "practice-career",
  prev: "programs",
  next: "interview",
  introduction: `Writing code that works is only half the job â€” writing code that other developers (including your future self) can read, maintain, and extend is equally important. Java has well-established conventions for naming, formatting, and structure that the entire ecosystem follows. Beyond style, common beginner mistakes like using == to compare strings, ignoring resource leaks, or catching Exception too broadly create subtle bugs that are hard to trace. Internalising these practices early in your learning journey will make you stand out in code reviews and technical interviews.`,
  realWorldAnalogy: {
    title: "Traffic Laws for Code",
    body: `Best practices are like traffic laws â€” technically you can drive on the wrong side of the road and might survive, but you will cause accidents and frustrate everyone around you. Naming conventions are lane markings: they let every driver instantly understand the layout. Meaningful variable names are road signs: cryptic ones cause confusion and wrong turns. DRY (Don't Repeat Yourself) is like roundabouts replacing four separate traffic lights â€” one well-placed solution beats four independent copies. These rules exist because millions of developers sharing a codebase is exactly as complex as millions of drivers sharing roads.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Naming Conventions",
      explanation: `Java naming is not optional â€” violating it makes your code unrecognisable to other Java developers. PascalCase for class/interface/enum names. camelCase for method and variable names. UPPER_SNAKE_CASE for constants (static final). All lowercase (with dots) for package names. Acronyms: HTMLParser not HtmlParser is debated, but most style guides say HtmlParser.`,
      code: `// CORRECT naming conventions
package com.devpath.utils;           // package: all lowercase

public class CustomerService {       // class: PascalCase

    // Constants: UPPER_SNAKE_CASE
    private static final int MAX_RETRY_COUNT = 3;
    private static final String DEFAULT_HOST = "localhost";

    // Fields/variables: camelCase
    private String customerName;
    private int orderCount;

    // Methods: camelCase, verb phrases
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public boolean isEligibleForDiscount() { return orderCount > 10; }

    // â”€â”€ WRONG â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    // public class customerService { }    // class should be PascalCase
    // private String CustomerName;        // field should be camelCase
    // private static final int maxRetry;  // constant should be UPPER_SNAKE_CASE
    // public String GetName() { }         // method should start lowercase
}`,
    },
    {
      step: 2,
      title: "Meaningful Names and DRY Principle",
      explanation: `Cryptic single-letter names force readers to decode your intent. Use names that tell a story. DRY (Don't Repeat Yourself): if you copy-paste code, extract it into a method. Repetition creates maintenance debt â€” you fix a bug in one copy and forget the other three. YAGNI (You Aren't Gonna Need It): don't build features speculatively; code only what is needed now.`,
      code: `// â”€â”€ BAD: cryptic names â”€â”€
int d = 365;
for (int i = 0; i < d; i++) {
    if (i % 7 == 0) x++;
}

// â”€â”€ GOOD: intention-revealing names â”€â”€
int daysInYear = 365;
int weekCount = 0;
for (int dayIndex = 0; dayIndex < daysInYear; dayIndex++) {
    if (dayIndex % 7 == 0) weekCount++;
}

// â”€â”€ BAD: repeated logic (violates DRY) â”€â”€
double totalPriceWithTax1 = 100.0 + 100.0 * 0.18;
double totalPriceWithTax2 = 250.0 + 250.0 * 0.18;
double totalPriceWithTax3 = 75.0  + 75.0  * 0.18;

// â”€â”€ GOOD: extract to a method â”€â”€
double addTax(double price) {
    return price + price * 0.18;
}
double total1 = addTax(100.0);
double total2 = addTax(250.0);
double total3 = addTax(75.0);

// â”€â”€ BAD: boolean blindness â”€â”€
void process(boolean b1, boolean b2, boolean b3) { }
process(true, false, true); // What does each bool mean?

// â”€â”€ GOOD: named parameters via constants or enums â”€â”€
void process(boolean isUrgent, boolean requiresApproval, boolean notifyManager) { }`,
    },
    {
      step: 3,
      title: "Common Beginner Mistakes",
      explanation: `These mistakes appear in almost every beginner's code and in interview 'spot the bug' questions. Memorise each pattern and its correct alternative.`,
      code: `import java.util.*;

public class CommonMistakes {
    public static void main(String[] args) {

        // â”€â”€ MISTAKE 1: == vs .equals() for Strings â”€â”€
        String s1 = new String("hello");
        String s2 = new String("hello");
        System.out.println(s1 == s2);       // false (different objects!) BAD
        System.out.println(s1.equals(s2));  // true  GOOD

        // â”€â”€ MISTAKE 2: Integer overflow â”€â”€
        int bigNum = 2_000_000;
        int bad  = bigNum * bigNum;           // overflow! result is negative
        long good = (long) bigNum * bigNum;   // cast first, then multiply
        System.out.println("bad:  " + bad);   // -1474836480 (wrong)
        System.out.println("good: " + good);  // 4000000000000 (correct)

        // â”€â”€ MISTAKE 3: ConcurrentModificationException â”€â”€
        List<String> list = new ArrayList<>(Arrays.asList("a", "b", "c"));
        // BAD: modifying list while iterating
        // for (String item : list) { if (item.equals("b")) list.remove(item); }

        // GOOD: use Iterator.remove()
        Iterator<String> it = list.iterator();
        while (it.hasNext()) {
            if (it.next().equals("b")) it.remove();
        }
        System.out.println(list); // [a, c]

        // â”€â”€ MISTAKE 4: Catching Exception too broadly â”€â”€
        // BAD
        try { /* ... */ } catch (Exception e) { /* swallows everything */ }

        // GOOD: catch specific exceptions
        try { int n = Integer.parseInt("abc"); }
        catch (NumberFormatException e) { System.out.println("Not a number: " + e.getMessage()); }

        // â”€â”€ MISTAKE 5: Null reference without check â”€â”€
        String value = null;
        // BAD: value.length() throws NPE
        // GOOD:
        if (value != null) System.out.println(value.length());
        // Or use Optional / Objects.requireNonNullElse
        System.out.println(Objects.requireNonNullElse(value, "default").length()); // 7
    }
}`,
    },
    {
      step: 4,
      title: "Code Formatting and Self-Documenting Code",
      explanation: `Consistent formatting lets readers focus on logic instead of style. Java community standard (Google/Oracle): 4-space indentation (not tabs), opening brace on the same line, blank lines between methods, lines under 100 characters. Self-documenting code uses expressive names so that comments explain *why*, not *what*. Use comments for non-obvious business logic, not for describing obvious code like // increment i.`,
      code: `// â”€â”€ BAD: poor formatting and comments â”€â”€
public class bad{
public static void main(String[] args){
// declare variable x
int x=0;
// loop 10 times
for(int i=0;i<10;i++){x+=i;} // add i to x
System.out.println(x);}}

// â”€â”€ GOOD: clean formatting and purposeful comments â”€â”€
public class TriangleNumberCalculator {

    /**
     * Computes the Nth triangle number (sum of 1..n).
     * Formula: n * (n + 1) / 2 â€” avoids O(n) loop entirely.
     */
    public static int triangleNumber(int n) {
        return n * (n + 1) / 2;
    }

    public static void main(String[] args) {
        int n = 10;
        int result = triangleNumber(n);

        // Triangle numbers are used in combinatorics (choosing pairs from n items)
        System.out.printf("Triangle number T(%d) = %d%n", n, result);
    }
}`,
    },
  ],
  keyTakeaways: [
    "PascalCase for classes, camelCase for methods/variables, UPPER_SNAKE_CASE for constants â€” memorise these; they are non-negotiable in Java.",
    "Always use .equals() (not ==) to compare String content; == checks object identity.",
    "DRY: if you find yourself copy-pasting code, extract a method â€” repeated logic becomes a bug multiplier.",
    "Catch the most specific exception type possible; catching Exception broadly hides bugs and makes debugging painful.",
    "Prefer try-with-resources over manual close() in finally blocks to prevent resource leaks.",
    "Write code that reads like prose â€” a well-named method needs no comment explaining what it does.",
  ],
  practiceQuestions: [
    mcq(
      "bp-mcq-1",
      "What is the correct naming convention for a Java constant representing maximum connections?",
      ["maxConnections", "MaxConnections", "MAX_CONNECTIONS", "max-connections"],
      2,
      "Java constants (static final fields) use UPPER_SNAKE_CASE: MAX_CONNECTIONS. This distinguishes them visually from regular variables and is universally followed in Java code."
    ),
    mcq(
      "bp-mcq-2",
      "Which of the following correctly compares two String objects for equal content?",
      ["s1 == s2", "s1 = s2", "s1.equals(s2)", "s1.compareTo(s2) == 1"],
      2,
      "equals() compares the character content of two String objects. == compares object references (memory addresses) and will return false for two separate String objects even if they contain the same text."
    ),
    mcq(
      "bp-mcq-3",
      "What does the DRY principle stand for, and what does it recommend?",
      [
        "Do Repeat Yourself â€” always duplicate logic for clarity",
        "Don't Run Yourself â€” avoid recursion",
        "Don't Repeat Yourself â€” extract duplicated logic into reusable methods",
        "Do Refactor Yearly â€” schedule periodic code rewrites"
      ],
      2,
      "DRY stands for Don't Repeat Yourself. When the same logic appears in multiple places, it should be extracted into a single method or class. This makes bugs easier to fix and code easier to extend."
    ),
    coding(
      "bp-coding-1",
      "Refactor the following bad code to follow Java best practices (naming, DRY, no == for strings):\n```java\nString s1 = new String(\"admin\");\nString s2 = \"admin\";\nif (s1 == s2) System.out.println(\"match\");\nint x = 100 + 100 * 0.2;\nint y = 200 + 200 * 0.2;\nint z = 50  + 50  * 0.2;\n```",
      `public class Refactored {
    // Apply: use .equals(), extract repeated tax logic, fix types
    public static void main(String[] args) {
        String s1 = new String("admin");
        String s2 = "admin";
        if (s1 == s2) System.out.println("match");

        int x = 100 + 100 * 0.2; // wrong type too
        int y = 200 + 200 * 0.2;
        int z = 50  + 50  * 0.2;
    }
}`,
      `public class Refactored {

    private static final double TAX_RATE = 0.2;

    public static double addTax(double price) {
        return price + price * TAX_RATE;
    }

    public static void main(String[] args) {
        String inputUser    = new String("admin");
        String expectedUser = "admin";

        if (inputUser.equals(expectedUser)) {
            System.out.println("match");
        }

        double totalA = addTax(100.0);
        double totalB = addTax(200.0);
        double totalC = addTax(50.0);

        System.out.printf("%.2f, %.2f, %.2f%n", totalA, totalB, totalC);
        // 120.00, 240.00, 60.00
    }
}`
    ),
  ],
};

// â”€â”€â”€ Topic 23: Interview Basics â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const TOPIC_INTERVIEW = {
  id: "interview",
  title: "Interview Basics",
  courseId: "java-basics",
  section: "practice-career",
  prev: "best-practices",
  next: null,
  introduction: `Technical interviews for Java developer roles almost always include a set of classic conceptual questions that probe your understanding of the language fundamentals rather than just syntax. This topic covers the 15 most frequently asked Java interview questions with clear, concise answers. Each answer is written to be usable in a real interview â€” concrete, accurate, and supported by a code snippet where helpful. Study these until you can explain each concept in your own words without notes.`,
  realWorldAnalogy: {
    title: "A Mock Exam Before the Real Test",
    body: `Preparing for a Java interview without reviewing these questions is like taking an exam without reading the syllabus. These 15 questions appear in over 80% of entry-level Java interviews because they efficiently test whether a candidate truly understands the language or just copied code from tutorials. Knowing the questions in advance lets you think deeply about the answers rather than drawing a blank under pressure. The goal is not to memorise scripts â€” it is to understand the concepts well enough to answer variations and follow-up questions confidently.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "JVM/JDK/JRE, OOP Pillars, == vs equals, Stack vs Heap",
      explanation: `Q1-Q4 cover Java's foundational concepts. These are almost guaranteed in every Java interview.`,
      code: `// Q1: JDK vs JRE vs JVM
// JVM (Java Virtual Machine): runs bytecode, provides platform independence.
//      Handles memory management (GC), JIT compilation, class loading.
// JRE (Java Runtime Environment): JVM + standard libraries. Needed to RUN Java apps.
// JDK (Java Development Kit): JRE + compiler (javac) + debugger + tools. Needed to DEVELOP.
// Hierarchy: JDK âŠƒ JRE âŠƒ JVM

// Q2: OOP Four Pillars
// Encapsulation   â€” bundle data + methods; hide internals with private + getters/setters
// Inheritance     â€” child class reuses parent via extends; IS-A relationship
// Polymorphism    â€” same method, different behaviour per type (overriding/overloading)
// Abstraction     â€” hide complexity, show only essential features (abstract class/interface)

// Q3: == vs .equals()
String a = new String("hello");
String b = new String("hello");
System.out.println(a == b);       // false â€” different heap objects
System.out.println(a.equals(b));  // true  â€” same character content
// Rule: use == for primitives and null checks; use .equals() for object content comparison

// Q4: Stack vs Heap Memory
// Stack: stores method call frames, local variables, references. LIFO. Per-thread. Fast.
//        Automatically freed when method returns.
// Heap:  stores all objects (new ...) and class-level static data.
//        Shared across threads. Managed by Garbage Collector.
int x = 5;            // x stored on stack
String s = new String("hi"); // reference 's' on stack, object on heap`,
    },
    {
      step: 2,
      title: "Checked vs Unchecked, Abstract Class vs Interface, String Immutability",
      explanation: `Q5-Q7 are about Java's type system and design decisions. The abstract class vs interface question has evolved with Java 8 default methods.`,
      code: `// Q5: Checked vs Unchecked Exceptions
// Checked:   compile-time enforcement. Must catch or declare throws.
//            Examples: IOException, SQLException, ClassNotFoundException
// Unchecked: subclass of RuntimeException. No compiler enforcement.
//            Examples: NPE, ArrayIndexOutOfBoundsException, ClassCastException
// Rule of thumb: use checked for recoverable conditions; unchecked for programming errors

// Q6: Abstract Class vs Interface (Java 8+)
// Abstract Class:                          | Interface:
//   can have constructors                  |   no constructors
//   can have state (instance fields)       |   only constants (static final)
//   single inheritance (extends)           |   multiple implementation (implements)
//   can have abstract AND concrete methods |   abstract + default + static methods
// Use abstract class when: sharing code among closely related classes
// Use interface when: defining a contract/capability for unrelated classes

abstract class Shape { abstract double area(); void describe() { System.out.println("Shape"); } }
interface Drawable  { void draw(); default void drawOutline() { System.out.println("outline"); } }

// Q7: Why are Strings immutable?
// 1. String Pool: reuse literals safely (two variables can share the same object)
// 2. Thread safety: immutable objects are inherently thread-safe
// 3. Security: class names, file paths, network params can't be changed after validation
// 4. Hash code caching: HashMap uses String keys â€” immutability lets hashCode() be cached
String s = "hello";   // stored in pool
s = s.toUpperCase();  // creates NEW string "HELLO"; "hello" is NOT modified`,
    },
    {
      step: 3,
      title: "final/finally/finalize, Overloading vs Overriding, ArrayList vs LinkedList",
      explanation: `Q8-Q10 are commonly tested because candidates often confuse the similar-sounding terms. Distinguish them with a concrete one-liner for each.`,
      code: `// Q8: final vs finally vs finalize
// final     â€” keyword: final variable=constant, final method=cannot override, final class=cannot extend
// finally   â€” block in try-catch that always executes (cleanup)
// finalize  â€” method called by GC before object is destroyed (deprecated Java 9+, avoid)

final int MAX = 100;              // constant
// MAX = 200;                     // compile error

try { } catch(Exception e) { } finally { System.out.println("always runs"); }

// Q9: Method Overloading vs Overriding
// Overloading: same method name, different parameter list, in the SAME class. Compile-time.
// Overriding:  child class redefines parent's method with same signature. Runtime polymorphism.

class MathHelper {
    int add(int a, int b)          { return a + b; }         // overload 1
    double add(double a, double b) { return a + b; }         // overload 2
    int add(int a, int b, int c)   { return a + b + c; }     // overload 3
}

class Animal { void sound() { System.out.println("..."); } }
class Dog extends Animal {
    @Override void sound() { System.out.println("Woof"); }   // override
}

// Q10: ArrayList vs LinkedList
// ArrayList:    backed by array. O(1) random access get(i). O(n) insert/delete at middle.
//               Best for: frequent reads, index-based access.
// LinkedList:   doubly linked list. O(n) random access. O(1) insert/delete at ends.
//               Best for: queue/deque operations, frequent add/remove at front/back.
// Memory: LinkedList uses more memory per element (stores prev+next pointers).`,
    },
    {
      step: 4,
      title: "HashMap vs Hashtable, GC, static keyword, this vs super, Polymorphism",
      explanation: `Q11-Q15 round out the essential interview set. The static keyword and this/super questions test understanding of Java's object model. End with a clear polymorphism example.`,
      code: `// Q11: HashMap vs Hashtable
// HashMap:    NOT synchronised. Allows one null key, multiple null values. Faster.
//             Use in single-threaded code. Introduced Java 2.
// Hashtable:  synchronised (thread-safe). No null keys or values. Slower. Legacy.
//             Prefer ConcurrentHashMap over Hashtable in multi-threaded code.

// Q12: Java Memory Management and Garbage Collection
// GC automatically reclaims memory from objects no longer reachable.
// No manual free() â€” Java GC runs in the background.
// Generations: Young (Eden + Survivor) â†’ Old (Tenured) â†’ Metaspace (class metadata)
// GC algorithms: Serial, Parallel, G1 (default Java 9+), ZGC, Shenandoah.
// Cannot force GC: System.gc() is a hint, not a command.

// Q13: static keyword uses
// static field:  shared across all instances (class-level state)
// static method: called on class, not instance; cannot access 'this' or instance fields
// static block:  runs once when class is loaded (initialisation)
// static class:  nested static class â€” does not need outer class instance
class Counter {
    static int count = 0;                    // shared across all Counter objects
    Counter() { count++; }
    static int getCount() { return count; }  // no 'this'
}

// Q14: this vs super
// this  â€” reference to current object; used to call own constructors (this(...)) or resolve field shadowing
// super â€” reference to parent class; used to call parent constructor (super(...)) or parent method (super.method())
class Parent { String name = "Parent"; void show() { System.out.println("Parent show"); } }
class Child extends Parent {
    String name = "Child";
    Child() { super(); }  // calls Parent()
    void show() {
        System.out.println(this.name);  // Child
        System.out.println(super.name); // Parent
        super.show();                   // Parent show
    }
}

// Q15: Polymorphism with example
// Polymorphism = "many forms" â€” same reference type, different runtime behaviour
Animal animal;
animal = new Dog(); animal.sound();  // Woof   (runtime type Dog)
animal = new Cat(); animal.sound();  // Meow   (runtime type Cat â€” assuming Cat overrides sound())
// The method resolved at RUNTIME based on the actual object, not the declared type.
// This is dynamic dispatch / late binding â€” the core of OOP extensibility.`,
    },
  ],
  keyTakeaways: [
    "JDK contains JRE which contains JVM â€” developers need JDK; end users only need JRE.",
    "== compares references; .equals() compares content â€” this single distinction prevents dozens of bugs.",
    "Abstract class vs Interface: use abstract class for shared state/code among related types; use interface for a contract across unrelated types.",
    "final=constant/no-override/no-extend, finally=cleanup block, finalize=deprecated GC hook â€” three different things.",
    "Overloading is compile-time (same name, different params); overriding is runtime (child redefines parent's method).",
    "Polymorphism is the mechanism by which a reference of type Animal can call the Dog-specific sound() â€” the runtime type determines the method invoked.",
  ],
  practiceQuestions: [
    mcq(
      "interview-mcq-1",
      "Which of the following is NOT a characteristic of an interface in Java 8+?",
      [
        "Can contain default methods with a body",
        "Can contain static methods",
        "Can have instance fields (non-static, non-final)",
        "Can be implemented by multiple classes"
      ],
      2,
      "Interfaces cannot have instance fields (non-static, non-final). All fields in an interface are implicitly public static final (constants). Only abstract classes can have instance state."
    ),
    mcq(
      "interview-mcq-2",
      "What is the key difference between method overloading and method overriding?",
      [
        "Overloading is in the child class; overriding is in the same class",
        "Overloading uses different parameter lists in the same class; overriding redefines a parent's method in a child class",
        "Overloading requires @Override annotation; overriding does not",
        "There is no difference"
      ],
      1,
      "Overloading: same class, same name, different parameters â€” resolved at compile time. Overriding: child redefines parent's method with same signature â€” resolved at runtime via dynamic dispatch."
    ),
    mcq(
      "interview-mcq-3",
      "Where are local variables stored in Java memory?",
      ["Heap", "Stack", "Metaspace", "String Pool"],
      1,
      "Local variables and method call frames are stored on the Stack. Objects created with new are on the Heap. The Stack is per-thread and LIFO; memory is freed automatically when the method returns."
    ),
    coding(
      "interview-coding-1",
      "Demonstrate polymorphism: create an abstract class `Shape` with abstract method `area()`. Create `Circle` (area = PI*r*r) and `Rectangle` (area = w*h) subclasses. Store both in a Shape[] array and print each area using a loop â€” without checking the type inside the loop.",
      `public class PolymorphismDemo {

    abstract static class Shape {
        // abstract area() method
    }

    static class Circle extends Shape {
        double radius;
        // constructor and area()
    }

    static class Rectangle extends Shape {
        double width, height;
        // constructor and area()
    }

    public static void main(String[] args) {
        Shape[] shapes = { /* circle r=5, rectangle 4x6 */ };
        for (Shape s : shapes) {
            // print area â€” no instanceof check needed
        }
    }
}`,
      `public class PolymorphismDemo {

    abstract static class Shape {
        abstract double area();
    }

    static class Circle extends Shape {
        double radius;
        Circle(double r) { this.radius = r; }
        @Override double area() { return Math.PI * radius * radius; }
    }

    static class Rectangle extends Shape {
        double width, height;
        Rectangle(double w, double h) { this.width = w; this.height = h; }
        @Override double area() { return width * height; }
    }

    public static void main(String[] args) {
        Shape[] shapes = {
            new Circle(5),
            new Rectangle(4, 6)
        };

        for (Shape s : shapes) {
            System.out.printf("%s area: %.2f%n",
                s.getClass().getSimpleName(), s.area());
        }
        // Circle area: 78.54
        // Rectangle area: 24.00
    }
}`
    ),
  ],
};

// â”€â”€â”€ Registry Export â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export const BASIC_JAVA_REGISTRY_PART2 = {
  "java-basics::java-api::strings":              TOPIC_STRINGS,
  "java-basics::java-api::exceptions":           TOPIC_EXCEPTIONS,
  "java-basics::java-api::collections":          TOPIC_COLLECTIONS,
  "java-basics::advanced-basics::packages":      TOPIC_PACKAGES,
  "java-basics::advanced-basics::fileio":        TOPIC_FILEIO,
  "java-basics::advanced-basics::threads":       TOPIC_THREADS,
  "java-basics::advanced-basics::java8":         TOPIC_JAVA8,
  "java-basics::advanced-basics::jdbc":          TOPIC_JDBC,
  "java-basics::practice-career::programs":      TOPIC_PROGRAMS,
  "java-basics::practice-career::best-practices": TOPIC_BEST_PRACTICES,
  "java-basics::practice-career::interview":     TOPIC_INTERVIEW,
};

