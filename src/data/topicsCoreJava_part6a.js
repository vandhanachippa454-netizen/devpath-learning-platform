// topicsCoreJava_part6a.js — Core Java: Enums, Java 8 Features, JDBC
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─── 1. ENUM BASICS ───────────────────────────────────────────────────────────
const TOPIC_ENUM_BASICS = {
  id: "enum-basics",
  title: "Enum Basics",
  courseId: "java-core",
  section: "enums-annotations",
  prev: "local-inner",
  next: "builtin-annotations",
  introduction: "Enums in Java are special classes that represent a fixed set of named constants. Unlike simple constants, enums can have fields, constructors, and methods, making them far more powerful than plain int or String constants.",
  realWorldAnalogy: {
    title: "Traffic Light",
    body: "A traffic light can only be RED, YELLOW, or GREEN — a fixed, known set of states. You never invent a fourth color at runtime. Java enums work the same way: the complete list of values is declared at compile time, preventing invalid states."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Declaring Enums — Fields, Constructors, and Utility Methods",
      explanation: "An enum is declared with the `enum` keyword. Each constant can carry data via a constructor. The compiler generates `values()` (all constants), `ordinal()` (0-based position), `name()` (string of constant name), and `valueOf(String)` (look up by name).",
      code: `// Planet enum with fields and constructor
public enum Planet {
    MERCURY(3.303e+23, 2.4397e6),
    VENUS  (4.869e+24, 6.0518e6),
    EARTH  (5.976e+24, 6.37814e6),
    MARS   (6.421e+23, 3.3972e6);

    private final double mass;   // kilograms
    private final double radius; // metres

    Planet(double mass, double radius) {
        this.mass   = mass;
        this.radius = radius;
    }

    static final double G = 6.67300E-11;

    double surfaceGravity() {
        return G * mass / (radius * radius);
    }

    double surfaceWeight(double otherMass) {
        return otherMass * surfaceGravity();
    }
}

// Using utility methods
public class EnumDemo {
    public static void main(String[] args) {
        // values() — iterate all constants
        for (Planet p : Planet.values()) {
            System.out.printf("%-10s ordinal=%d%n", p.name(), p.ordinal());
        }
        // valueOf() — look up by name
        Planet earth = Planet.valueOf("EARTH");
        System.out.println("Weight on Earth: " + earth.surfaceWeight(75));

        // ordinal and name
        System.out.println(Planet.MARS.ordinal()); // 3
        System.out.println(Planet.MARS.name());    // MARS
    }
}`
    },
    {
      step: 2,
      title: "Enum with Abstract Methods — Constant-Specific Bodies",
      explanation: "Each enum constant can override an abstract method defined in the enum body. This is called a constant-specific class body and allows polymorphic behaviour without external switch statements.",
      code: `public enum Operation {
    PLUS("+") {
        @Override
        public double apply(double x, double y) { return x + y; }
    },
    MINUS("-") {
        @Override
        public double apply(double x, double y) { return x - y; }
    },
    TIMES("*") {
        @Override
        public double apply(double x, double y) { return x * y; }
    },
    DIVIDE("/") {
        @Override
        public double apply(double x, double y) { return x / y; }
    };

    private final String symbol;

    Operation(String symbol) { this.symbol = symbol; }

    // Abstract method — each constant MUST provide its own implementation
    public abstract double apply(double x, double y);

    @Override
    public String toString() { return symbol; }
}

public class OperationDemo {
    public static void main(String[] args) {
        double x = 4, y = 2;
        for (Operation op : Operation.values()) {
            System.out.printf("%.0f %s %.0f = %.1f%n", x, op, y, op.apply(x, y));
        }
        // Output:
        // 4 + 2 = 6.0
        // 4 - 2 = 2.0
        // 4 * 2 = 8.0
        // 4 / 2 = 2.0
    }
}`
    },
    {
      step: 3,
      title: "EnumSet, EnumMap, and switch with Enums",
      explanation: "`EnumSet` is a high-performance Set implementation for enum types using bit vectors. `EnumMap` is a Map with enum keys. Both are far more efficient than `HashSet`/`HashMap` for enum types. Enums also work naturally in switch expressions.",
      code: `import java.util.EnumSet;
import java.util.EnumMap;

public enum Day { MON, TUE, WED, THU, FRI, SAT, SUN }

public class EnumCollections {
    public static void main(String[] args) {
        // EnumSet — allOf, of, range
        EnumSet<Day> weekend   = EnumSet.of(Day.SAT, Day.SUN);
        EnumSet<Day> workweek  = EnumSet.range(Day.MON, Day.FRI);
        EnumSet<Day> allDays   = EnumSet.allOf(Day.class);
        EnumSet<Day> copyWeek  = EnumSet.copyOf(workweek);

        System.out.println("Weekend:  " + weekend);   // [SAT, SUN]
        System.out.println("Workweek: " + workweek);  // [MON, TUE, WED, THU, FRI]

        // EnumMap — enum keys, any value type
        EnumMap<Day, String> schedule = new EnumMap<>(Day.class);
        schedule.put(Day.MON, "Team standup");
        schedule.put(Day.WED, "Code review");
        schedule.put(Day.FRI, "Retrospective");
        schedule.forEach((day, event) ->
            System.out.println(day + ": " + event));

        // switch with enum (traditional and expression style)
        Day today = Day.WED;
        String type = switch (today) {
            case MON, TUE, WED, THU, FRI -> "Weekday";
            case SAT, SUN                -> "Weekend";
        };
        System.out.println(today + " is a " + type);
    }
}`
    }
  ],
  keyTakeaways: [
    "Enums are full classes — they can have fields, constructors, and methods.",
    "values(), ordinal(), name(), and valueOf() are auto-generated for every enum.",
    "Abstract methods allow each constant to have its own behaviour (constant-specific bodies).",
    "EnumSet and EnumMap are more efficient than general-purpose collections for enum keys.",
    "Enums work seamlessly in switch statements and switch expressions."
  ],
  practiceQuestions: [
    mcq(
      "enum-basics-mcq1",
      "What does the `ordinal()` method return for the first constant of an enum?",
      ["1", "0", "The name of the constant as a String", "The hash code of the constant"],
      "0",
      "ordinal() returns the 0-based position of the constant in its declaration order. The first constant always has ordinal 0."
    ),
    mcq(
      "enum-basics-mcq2",
      "Which collection type uses a bit-vector internally for efficient storage of enum values?",
      ["HashSet", "TreeSet", "EnumSet", "LinkedHashSet"],
      "EnumSet",
      "EnumSet uses a bit-vector (a long or array of longs) internally, making all basic operations run in O(1) time and making it far more efficient than HashSet for enum types."
    ),
    coding(
      "enum-basics-coding1",
      "Define an enum `Season` with four constants (SPRING, SUMMER, AUTUMN, WINTER). Add a boolean field `isWarm` and a constructor. SPRING and SUMMER should be warm, AUTUMN and WINTER should not. Add a method `isWarm()` that returns the field. Then in main(), use EnumSet.of() to collect the warm seasons and print them.",
      `public enum Season {
    // TODO: declare constants with isWarm field
    ;

    private final boolean isWarm;

    // TODO: constructor

    // TODO: isWarm() method
}

public class SeasonDemo {
    public static void main(String[] args) {
        // TODO: create EnumSet of warm seasons and print
    }
}`,
      `import java.util.EnumSet;

public enum Season {
    SPRING(true),
    SUMMER(true),
    AUTUMN(false),
    WINTER(false);

    private final boolean isWarm;

    Season(boolean isWarm) {
        this.isWarm = isWarm;
    }

    public boolean isWarm() {
        return isWarm;
    }
}

public class SeasonDemo {
    public static void main(String[] args) {
        EnumSet<Season> warmSeasons = EnumSet.of(Season.SPRING, Season.SUMMER);
        System.out.println("Warm seasons: " + warmSeasons);
        // Output: Warm seasons: [SPRING, SUMMER]

        // Alternative: collect programmatically
        EnumSet<Season> warm2 = EnumSet.noneOf(Season.class);
        for (Season s : Season.values()) {
            if (s.isWarm()) warm2.add(s);
        }
        System.out.println("Warm seasons (programmatic): " + warm2);
    }
}`
    )
  ]
};

// ─── 2. BUILT-IN ANNOTATIONS ──────────────────────────────────────────────────
const TOPIC_BUILTIN_ANNOTATIONS = {
  id: "builtin-annotations",
  title: "Built-in Annotations",
  courseId: "java-core",
  section: "enums-annotations",
  prev: "enum-basics",
  next: "custom-annotations",
  introduction: "Java ships with a set of standard annotations that communicate intent to the compiler, tools, and runtime. Understanding them prevents common bugs and documents design decisions directly in code.",
  realWorldAnalogy: {
    title: "Road Signs",
    body: "Road signs don't change the road itself — they give extra meaning to what comes after them. A 'No Entry' sign doesn't build a wall; it communicates a rule. Java annotations work the same way: they attach metadata to code elements without altering the code's logic directly."
  },
  conceptSteps: [
    {
      step: 1,
      title: "@Override, @Deprecated, and @SuppressWarnings",
      explanation: "@Override asks the compiler to verify that the method actually overrides a superclass/interface method — catching typos at compile time. @Deprecated marks an API as obsolete. @SuppressWarnings silences specific compiler warnings by name.",
      code: `public class AnnotationBasics {

    // @Override — compile-time check
    static class Animal {
        public String sound() { return "..."; }
    }

    static class Dog extends Animal {
        @Override
        public String sound() { return "Woof"; }  // OK

        // @Override
        // public String soud() { return "Woof"; }  // compile error: typo caught!
    }

    // @Deprecated — marks API as obsolete
    static class OldApi {
        /**
         * @deprecated Use {@link #newMethod()} instead.
         */
        @Deprecated(since = "2.0", forRemoval = true)  // Java 9+
        public static void oldMethod() {
            System.out.println("Old method");
        }

        public static void newMethod() {
            System.out.println("New method");
        }
    }

    // @SuppressWarnings — silence named warnings
    @SuppressWarnings("unchecked")
    public static void rawTypeDemo() {
        java.util.List list = new java.util.ArrayList();  // raw type warning suppressed
        list.add("hello");
    }

    @SuppressWarnings({"deprecation", "unused"})
    public static void main(String[] args) {
        OldApi.oldMethod();  // deprecation warning suppressed
        Dog d = new Dog();
        System.out.println(d.sound());
    }
}`
    },
    {
      step: 2,
      title: "@FunctionalInterface, @SafeVarargs, and @Native",
      explanation: "@FunctionalInterface enforces that an interface has exactly one abstract method — a compile-time guard for lambda targets. @SafeVarargs suppresses heap-pollution warnings on varargs methods with generic types. @Native marks a constant field referenced from native code.",
      code: `import java.util.Arrays;
import java.util.List;

// @FunctionalInterface — enforces exactly ONE abstract method
@FunctionalInterface
interface Transformer<T, R> {
    R transform(T input);
    // Adding a second abstract method here would cause a compile error:
    // R transform2(T input);  // ERROR!

    // default and static methods are fine
    default Transformer<T, R> andLog() {
        return input -> {
            R result = this.transform(input);
            System.out.println("Transformed: " + input + " -> " + result);
            return result;
        };
    }
}

public class AnnotationDemo2 {

    // @SafeVarargs — suppresses heap pollution warning on generic varargs
    @SafeVarargs
    static <T> List<T> listOf(T... elements) {
        return Arrays.asList(elements);
    }

    // @Native — field may be referenced from native (JNI) code
    // (typically used in low-level library code)
    static class NativeConstants {
        @java.lang.annotation.Native
        public static final int MAX_BUFFER = 8192;
    }

    public static void main(String[] args) {
        // @FunctionalInterface used as lambda target
        Transformer<String, Integer> lengthOf = String::length;
        System.out.println(lengthOf.transform("Hello"));  // 5

        // @SafeVarargs in action — no unchecked warning
        List<String> names = listOf("Alice", "Bob", "Carol");
        System.out.println(names);
    }
}`
    },
    {
      step: 3,
      title: "Meta-Annotations — @Target, @Retention, @Documented, @Inherited",
      explanation: "Meta-annotations are annotations that annotate other annotations. @Target restricts where an annotation can appear. @Retention controls how long it survives (SOURCE, CLASS, RUNTIME). @Documented includes it in Javadoc. @Inherited lets subclasses inherit class-level annotations.",
      code: `import java.lang.annotation.*;

// @Target — WHERE the annotation can be applied
@Target({
    ElementType.TYPE,           // class, interface, enum
    ElementType.METHOD,         // method
    ElementType.FIELD,          // field
    ElementType.PARAMETER,      // method parameter
    ElementType.LOCAL_VARIABLE, // local variable
    ElementType.CONSTRUCTOR     // constructor
})
// @Retention — HOW LONG the annotation survives
// SOURCE  — discarded by compiler (e.g., @SuppressWarnings)
// CLASS   — kept in .class but not at runtime (default)
// RUNTIME — available via reflection at runtime
@Retention(RetentionPolicy.RUNTIME)
// @Documented — include in Javadoc output
@Documented
// @Inherited — subclasses inherit this annotation if placed on a class
@Inherited
public @interface Auditable {
    String author() default "unknown";
    String date();
}

// Usage
@Auditable(author = "Alice", date = "2025-01-15")
public class OrderService {

    @Auditable(author = "Bob", date = "2025-02-01")
    public void processOrder(int orderId) {
        System.out.println("Processing order " + orderId);
    }
}

// Reflection demo
public class MetaAnnotationDemo {
    public static void main(String[] args) throws Exception {
        // Class-level
        Auditable classAnn = OrderService.class.getAnnotation(Auditable.class);
        System.out.println("Class author: " + classAnn.author()); // Alice

        // Method-level
        var method = OrderService.class.getMethod("processOrder", int.class);
        Auditable methodAnn = method.getAnnotation(Auditable.class);
        System.out.println("Method author: " + methodAnn.author()); // Bob
        System.out.println("Method date:   " + methodAnn.date());   // 2025-02-01
    }
}`
    }
  ],
  keyTakeaways: [
    "@Override catches method-signature typos at compile time — always use it when overriding.",
    "@Deprecated(since, forRemoval) communicates that an API will be removed.",
    "@FunctionalInterface is a compile-time guard ensuring an interface is a valid lambda target.",
    "@Retention(RUNTIME) is required for annotations you want to read via reflection.",
    "@Target restricts where an annotation may appear; omitting it means it can appear anywhere."
  ],
  practiceQuestions: [
    mcq(
      "builtin-annotations-mcq1",
      "Which @Retention policy makes an annotation available at runtime via reflection?",
      ["RetentionPolicy.SOURCE", "RetentionPolicy.CLASS", "RetentionPolicy.RUNTIME", "RetentionPolicy.JAVADOC"],
      "RetentionPolicy.RUNTIME",
      "Only RetentionPolicy.RUNTIME causes the annotation to be retained in the JVM at runtime, making it readable through the Reflection API. SOURCE is discarded by the compiler; CLASS is kept in the .class file but not loaded into the JVM."
    ),
    mcq(
      "builtin-annotations-mcq2",
      "What happens if you add a second abstract method to an interface annotated with @FunctionalInterface?",
      [
        "It compiles fine but lambdas cannot target it",
        "A compile-time error is produced",
        "A runtime exception is thrown when a lambda is assigned",
        "The annotation is silently ignored"
      ],
      "A compile-time error is produced",
      "@FunctionalInterface instructs the compiler to enforce the single-abstract-method (SAM) constraint. Adding a second abstract method violates this constraint and produces an immediate compile error."
    ),
    coding(
      "builtin-annotations-coding1",
      "Create an annotation `@ReviewRequired` that: (1) can only be applied to methods, (2) is available at runtime, (3) has a String element `reviewer` with default value 'TBD' and a String element `reason` with no default. Then write a class `PaymentService` with one method annotated with it, and a main method that uses reflection to print the reviewer and reason for every method that carries this annotation.",
      `import java.lang.annotation.*;
import java.lang.reflect.Method;

// TODO: define @ReviewRequired annotation

public class PaymentService {
    // TODO: annotate this method
    public void refund(String txnId) {
        System.out.println("Refunding " + txnId);
    }

    public void charge(String txnId) {
        System.out.println("Charging " + txnId);
    }
}

public class ReviewScanner {
    public static void main(String[] args) {
        // TODO: iterate methods of PaymentService and print annotation details
    }
}`,
      `import java.lang.annotation.*;
import java.lang.reflect.Method;

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
@interface ReviewRequired {
    String reviewer() default "TBD";
    String reason();
}

class PaymentService {
    @ReviewRequired(reviewer = "SecurityTeam", reason = "Handles financial reversal")
    public void refund(String txnId) {
        System.out.println("Refunding " + txnId);
    }

    public void charge(String txnId) {
        System.out.println("Charging " + txnId);
    }
}

public class ReviewScanner {
    public static void main(String[] args) {
        for (Method m : PaymentService.class.getDeclaredMethods()) {
            if (m.isAnnotationPresent(ReviewRequired.class)) {
                ReviewRequired rr = m.getAnnotation(ReviewRequired.class);
                System.out.println("Method  : " + m.getName());
                System.out.println("Reviewer: " + rr.reviewer());
                System.out.println("Reason  : " + rr.reason());
                System.out.println("---");
            }
        }
        // Output:
        // Method  : refund
        // Reviewer: SecurityTeam
        // Reason  : Handles financial reversal
        // ---
    }
}`
    )
  ]
};

// ─── 3. CUSTOM ANNOTATIONS ────────────────────────────────────────────────────
const TOPIC_CUSTOM_ANNOTATIONS = {
  id: "custom-annotations",
  title: "Custom Annotations",
  courseId: "java-core",
  section: "enums-annotations",
  prev: "builtin-annotations",
  next: "lambda",
  introduction: "Custom annotations let you attach structured metadata to any code element. Frameworks like Spring, Hibernate, and JUnit are built on custom annotations processed either at compile time (annotation processors) or at runtime (reflection).",
  realWorldAnalogy: {
    title: "Sticky Notes on a Document",
    body: "A sticky note attached to a page doesn't change the page's content — it adds instructions for whoever processes it ('sign here', 'review this section'). Custom annotations do the same: they attach instructions that tools, frameworks, or your own code can act on."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Defining Annotations — @interface, Element Types, and Defaults",
      explanation: "An annotation type is declared with `@interface`. Elements look like methods but can only return primitives, String, Class, enums, other annotations, or arrays thereof. Elements can have default values. A marker annotation has no elements.",
      code: `import java.lang.annotation.*;

// ── Marker annotation (no elements) ──
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface Transactional {}

// ── Single-element annotation (element named 'value' → shorthand syntax) ──
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.TYPE)
@interface Component {
    String value() default "";  // "value" enables @Component("myBean")
}

// ── Multi-element annotation with various types ──
@Retention(RetentionPolicy.RUNTIME)
@Target({ElementType.FIELD, ElementType.PARAMETER})
@interface NotNull {
    String message() default "Field must not be null";
    // Allowed element types: primitive, String, Class, enum, annotation, or array of these
}

// ── Annotation with array element ──
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.TYPE)
@interface Roles {
    String[] value();           // array — use @Roles({"ADMIN","USER"})
}

// ── Usage ──
@Component("orderService")
@Roles({"ADMIN", "MANAGER"})
public class OrderService {

    @NotNull(message = "Order ID must not be null")
    private String orderId;

    @Transactional
    public void placeOrder() {
        System.out.println("Placing order: " + orderId);
    }
}`
    },
    {
      step: 2,
      title: "Applying @Target and @Retention to Custom Annotations",
      explanation: "Choosing the correct @Target and @Retention is critical. RUNTIME retention is needed for reflection-based processing (frameworks). SOURCE retention is used for compile-time tools. The @Validated example shows a validator annotation with both.",
      code: `import java.lang.annotation.*;

// ── Validation annotation — checked at runtime ──
@Documented
@Target({ElementType.FIELD, ElementType.PARAMETER})
@Retention(RetentionPolicy.RUNTIME)
@interface Range {
    int min() default 0;
    int max() default Integer.MAX_VALUE;
    String message() default "Value out of range";
}

// ── Class-level annotation — runtime, inherited ──
@Documented
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@Inherited
@interface Validated {}

// ── Compile-time-only annotation (no runtime overhead) ──
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.SOURCE)   // discarded after compilation
@interface Todo {
    String value() default "";
}

// ── Applied to a model class ──
@Validated
public class Product {

    @Range(min = 1, max = 9999, message = "Price must be between 1 and 9999")
    private int price;

    @Range(min = 0, max = 500)
    private int stock;

    @Todo("Implement discount logic")
    public double discountedPrice(double pct) {
        return price * (1 - pct);
    }

    public Product(int price, int stock) {
        this.price = price;
        this.stock = stock;
    }
    // getters omitted for brevity
}`
    },
    {
      step: 3,
      title: "Reading Annotations via Reflection",
      explanation: "At runtime, `Class`, `Method`, `Field`, and `Constructor` objects all implement `AnnotatedElement`. Key methods: `getAnnotation(Class)`, `isAnnotationPresent(Class)`, `getAnnotations()`, and `getDeclaredAnnotations()`. This is how frameworks like Hibernate and Spring read your annotations.",
      code: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.Arrays;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.FIELD)
@interface Range {
    int min() default 0;
    int max() default Integer.MAX_VALUE;
    String message() default "Value out of range";
}

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.TYPE)
@interface Validated {}

@Validated
class Product {
    @Range(min = 1, max = 9999, message = "Price must be 1-9999")
    private int price;

    @Range(min = 0, max = 500)
    private int stock;

    private String name;  // no annotation

    public Product(int price, int stock, String name) {
        this.price = price; this.stock = stock; this.name = name;
    }
    public int getPrice() { return price; }
    public int getStock() { return stock; }
}

// Simple validator engine driven by annotations
public class AnnotationValidator {

    public static void validate(Object obj) throws IllegalAccessException {
        Class<?> clazz = obj.getClass();

        // Check class-level annotation
        if (!clazz.isAnnotationPresent(Validated.class)) {
            System.out.println("Class not marked @Validated — skipping");
            return;
        }

        // Iterate fields
        for (Field field : clazz.getDeclaredFields()) {
            field.setAccessible(true);

            if (field.isAnnotationPresent(Range.class)) {
                Range range = field.getAnnotation(Range.class);
                int value = (int) field.get(obj);

                if (value < range.min() || value > range.max()) {
                    System.out.printf("INVALID — field '%s' = %d: %s%n",
                        field.getName(), value, range.message());
                } else {
                    System.out.printf("OK      — field '%s' = %d (range %d-%d)%n",
                        field.getName(), value, range.min(), range.max());
                }
            }
        }

        // getAnnotations() — all annotations on a class
        System.out.println("All class annotations: " +
            Arrays.toString(clazz.getAnnotations()));
    }

    public static void main(String[] args) throws Exception {
        validate(new Product(50, 600, "Widget"));
        // OK      — field 'price' = 50 (range 1-9999)
        // INVALID — field 'stock' = 600: Value out of range
    }
}`
    }
  ],
  keyTakeaways: [
    "@interface declares an annotation type; elements behave like no-arg methods.",
    "Only primitives, String, Class, enum, annotation, or arrays of these are valid element types.",
    "RUNTIME retention is required to read annotations with reflection.",
    "Naming the single element 'value' enables the shorthand @MyAnnotation(\"literal\") syntax.",
    "The AnnotatedElement API (getAnnotation, isAnnotationPresent) is the gateway for reflective annotation processing."
  ],
  practiceQuestions: [
    mcq(
      "custom-annotations-mcq1",
      "Which element name allows the shorthand `@MyAnnotation(\"someValue\")` without naming the element explicitly?",
      ["name", "default", "value", "id"],
      "value",
      "When an annotation has a single element named exactly 'value', Java allows you to omit the element name in the usage: @MyAnnotation(\"hello\") is shorthand for @MyAnnotation(value = \"hello\")."
    ),
    mcq(
      "custom-annotations-mcq2",
      "Which method on a `Field` object checks whether a specific annotation is present?",
      ["hasAnnotation(Class)", "containsAnnotation(Class)", "isAnnotationPresent(Class)", "getAnnotation(Class) != null only"],
      "isAnnotationPresent(Class)",
      "isAnnotationPresent(Class) is the idiomatic null-safe check. getAnnotation() also works but returns null when absent, requiring a null check. isAnnotationPresent is clearer and preferred."
    ),
    coding(
      "custom-annotations-coding1",
      "Define an annotation `@MaxLength(value, message)` that targets fields and has RUNTIME retention. Apply it to a `User` class with a `username` field (max 20) and an `email` field (max 50). Write a `Validator.validate(Object)` method that iterates all fields, finds @MaxLength, and prints whether each String field's value is within the limit.",
      `import java.lang.annotation.*;
import java.lang.reflect.*;

// TODO: define @MaxLength annotation

class User {
    // TODO: annotate username (max=20) and email (max=50)
    private String username;
    private String email;

    public User(String username, String email) {
        this.username = username;
        this.email    = email;
    }
}

public class Validator {
    public static void validate(Object obj) throws IllegalAccessException {
        // TODO: use reflection to check @MaxLength on fields
    }

    public static void main(String[] args) throws Exception {
        validate(new User("alice", "alice@example.com"));           // both OK
        validate(new User("a_very_long_username_here", "b@c.io")); // username fails
    }
}`,
      `import java.lang.annotation.*;
import java.lang.reflect.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.FIELD)
@interface MaxLength {
    int value();
    String message() default "Exceeds maximum length";
}

class User {
    @MaxLength(value = 20, message = "Username too long (max 20)")
    private String username;

    @MaxLength(value = 50, message = "Email too long (max 50)")
    private String email;

    public User(String username, String email) {
        this.username = username;
        this.email    = email;
    }
}

public class Validator {
    public static void validate(Object obj) throws IllegalAccessException {
        for (Field field : obj.getClass().getDeclaredFields()) {
            field.setAccessible(true);
            if (field.isAnnotationPresent(MaxLength.class)) {
                MaxLength ml  = field.getAnnotation(MaxLength.class);
                Object    val = field.get(obj);
                if (val instanceof String s) {
                    if (s.length() > ml.value()) {
                        System.out.printf("FAIL — %s (%d chars): %s%n",
                            field.getName(), s.length(), ml.message());
                    } else {
                        System.out.printf("OK   — %s (%d/%d chars)%n",
                            field.getName(), s.length(), ml.value());
                    }
                }
            }
        }
    }

    public static void main(String[] args) throws Exception {
        validate(new User("alice", "alice@example.com"));
        System.out.println("---");
        validate(new User("a_very_long_username_here_xyz", "b@c.io"));
    }
}`
    )
  ]
};

// ─── 4. LAMBDA EXPRESSIONS ────────────────────────────────────────────────────
const TOPIC_LAMBDA = {
  id: "lambda",
  title: "Lambda Expressions",
  courseId: "java-core",
  section: "java8-features",
  prev: "custom-annotations",
  next: "functional-interfaces",
  introduction: "Lambda expressions, introduced in Java 8, allow you to treat blocks of code as data. They are the foundation of functional-style programming in Java, enabling concise representation of behavior that can be passed as arguments, returned from methods, or stored in variables.",
  realWorldAnalogy: {
    title: "Recipe Card",
    body: "Instead of sending a chef to cook for you, you write a compact recipe card with just the instructions. You can hand that card to anyone — a restaurant, a catering service, a friend — and they execute it in their own context. A lambda expression is exactly that: a compact set of instructions you can pass around and execute later."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Lambda Syntax — From Anonymous Class to Concise Lambda",
      explanation: "A lambda expression `(params) -> body` provides a concise way to implement a functional interface. The target type (the interface the lambda implements) is inferred from context. Parameter types can usually be inferred too.",
      code: `import java.util.Arrays;
import java.util.Comparator;
import java.util.List;

public class LambdaSyntax {
    public static void main(String[] args) {

        // ── Step 1: Full anonymous class ──
        Comparator<String> c1 = new Comparator<String>() {
            @Override
            public int compare(String a, String b) {
                return a.compareTo(b);
            }
        };

        // ── Step 2: Lambda with explicit parameter types ──
        Comparator<String> c2 = (String a, String b) -> { return a.compareTo(b); };

        // ── Step 3: Lambda with inferred parameter types ──
        Comparator<String> c3 = (a, b) -> a.compareTo(b);  // body is a single expr → return inferred

        // ── Step 4: Method reference (most concise) ──
        Comparator<String> c4 = String::compareTo;

        List<String> names = Arrays.asList("Charlie", "Alice", "Bob");
        names.sort(c3);
        System.out.println(names); // [Alice, Bob, Charlie]

        // Zero-param lambda: Runnable
        Runnable r = () -> System.out.println("Running in a lambda!");
        new Thread(r).start();

        // Single-param: no parens needed
        java.util.function.Consumer<String> printer = msg -> System.out.println(">> " + msg);
        printer.accept("Hello, Lambda!");
    }
}`
    },
    {
      step: 2,
      title: "Variable Capture — Effectively Final and Lambda vs Anonymous Class",
      explanation: "Lambdas can capture local variables from the enclosing scope, but those variables must be effectively final (not reassigned after initialization). Unlike anonymous classes, lambdas do not create a new scope for `this` — `this` inside a lambda refers to the enclosing instance.",
      code: `import java.util.function.Supplier;

public class LambdaCapture {

    private String instanceField = "instance field";

    public Supplier<String> captureDemo() {
        String localVar = "captured!";          // effectively final — never reassigned
        // localVar = "changed";                // uncommenting this → compile error in lambda below

        // Lambda captures localVar and 'this'
        return () -> instanceField + " + " + localVar;
    }

    // ── this reference difference ──
    public void thisDemo() {
        Runnable lambdaRunnable = () -> {
            // 'this' refers to LambdaCapture instance (enclosing class)
            System.out.println("Lambda this: " + this.getClass().getSimpleName());
        };

        Runnable anonRunnable = new Runnable() {
            @Override
            public void run() {
                // 'this' refers to the anonymous Runnable instance
                System.out.println("Anon this: " + this.getClass().getSimpleName());
            }
        };

        lambdaRunnable.run(); // Lambda this: LambdaCapture
        anonRunnable.run();   // Anon this: LambdaCapture$1
    }

    public static void main(String[] args) {
        LambdaCapture demo = new LambdaCapture();
        System.out.println(demo.captureDemo().get()); // instance field + captured!
        demo.thisDemo();
    }
}`
    },
    {
      step: 3,
      title: "Lambdas in Context — Comparator, Runnable, and Functional Interface Targets",
      explanation: "Lambdas can only appear where the compiler expects a functional interface. They can be used as method arguments, return values, or variable initializers. Common targets include `Comparator`, `Runnable`, `Callable`, `ActionListener`, and any `@FunctionalInterface`.",
      code: `import java.util.*;
import java.util.concurrent.Callable;
import java.util.function.Function;

public class LambdaContexts {
    public static void main(String[] args) throws Exception {

        // ── As a Comparator argument ──
        List<String> words = Arrays.asList("banana", "apple", "cherry", "date");
        words.sort((a, b) -> Integer.compare(a.length(), b.length())); // sort by length
        System.out.println(words); // [date, apple, banana, cherry]

        // Chaining comparators
        words.sort(Comparator.comparingInt(String::length)
                             .thenComparing(Comparator.naturalOrder()));
        System.out.println(words); // [date, apple, banana, cherry]

        // ── As a Runnable ──
        Runnable task = () -> System.out.println("Executing task on: " +
                                                  Thread.currentThread().getName());
        new Thread(task).start();

        // ── As a Callable (returns value, throws checked exception) ──
        Callable<Integer> computation = () -> {
            // can throw checked exceptions
            return 42 * 2;
        };
        System.out.println("Callable result: " + computation.call());

        // ── As a Function argument ──
        Function<String, String> shout = s -> s.toUpperCase() + "!";
        System.out.println(apply("hello", shout)); // HELLO!

        // ── Lambda returning a lambda ──
        Function<Integer, Function<Integer, Integer>> adder = x -> y -> x + y;
        System.out.println(adder.apply(3).apply(4)); // 7 — currying
    }

    // Lambda as parameter — the target type is the functional interface
    static <T, R> R apply(T input, Function<T, R> fn) {
        return fn.apply(input);
    }
}`
    }
  ],
  keyTakeaways: [
    "Lambda syntax: `(params) -> expression` or `(params) -> { statements; }`.",
    "Parameter types are usually inferred; single params don't need parentheses.",
    "Captured variables must be effectively final — not reassigned after capture.",
    "Inside a lambda, `this` refers to the enclosing class instance, unlike anonymous classes.",
    "Lambdas can only be used where a functional interface (single abstract method) is expected."
  ],
  practiceQuestions: [
    mcq(
      "lambda-mcq1",
      "Which of the following will cause a compile error when used in a lambda body?",
      [
        "Reading an instance field of the enclosing class",
        "Calling a static method of another class",
        "Reassigning a local variable that was declared outside the lambda",
        "Calling another lambda from within the lambda body"
      ],
      "Reassigning a local variable that was declared outside the lambda",
      "Lambdas can only capture local variables that are effectively final — meaning they are never reassigned after initialisation. Reassigning such a variable (even before the lambda declaration) causes a compile error."
    ),
    mcq(
      "lambda-mcq2",
      "What is the target type of the lambda in: `Runnable r = () -> System.out.println(\"hi\");`?",
      ["Function<Void, Void>", "Runnable", "Callable<Void>", "Supplier<Void>"],
      "Runnable",
      "The target type is determined by the type of the variable (or parameter) the lambda is assigned to. Here the variable is declared as Runnable, so the lambda implements Runnable's single abstract method run()."
    ),
    coding(
      "lambda-coding1",
      "Given a List<String> of product names, use lambdas (no method references) to: (1) sort the list by length descending, then alphabetically ascending for ties, (2) filter to names longer than 4 characters, (3) convert each remaining name to uppercase, and print all results.",
      `import java.util.*;
import java.util.stream.*;

public class LambdaPractice {
    public static void main(String[] args) {
        List<String> products = Arrays.asList(
            "pen", "notebook", "stapler", "clip", "tape", "folder", "glue"
        );
        // TODO: 1. Sort by length desc, then alpha asc for ties
        // TODO: 2. Filter names longer than 4 chars
        // TODO: 3. Convert to uppercase and print
    }
}`,
      `import java.util.*;
import java.util.stream.*;

public class LambdaPractice {
    public static void main(String[] args) {
        List<String> products = Arrays.asList(
            "pen", "notebook", "stapler", "clip", "tape", "folder", "glue"
        );

        // 1. Sort by length descending, then alphabetically ascending for ties
        List<String> sorted = new ArrayList<>(products);
        sorted.sort((a, b) -> {
            int cmp = Integer.compare(b.length(), a.length()); // desc length
            return cmp != 0 ? cmp : a.compareTo(b);           // then alpha asc
        });
        System.out.println("Sorted: " + sorted);

        // 2 & 3. Filter longer than 4 chars, uppercase, print
        sorted.stream()
              .filter(name -> name.length() > 4)
              .map(name -> name.toUpperCase())
              .forEach(name -> System.out.println(name));
        // Output:
        // NOTEBOOK
        // STAPLER
        // FOLDER
    }
}`
    )
  ]
};

// ─── 5. FUNCTIONAL INTERFACES ─────────────────────────────────────────────────
const TOPIC_FUNCTIONAL_INTERFACES = {
  id: "functional-interfaces",
  title: "Functional Interfaces",
  courseId: "java-core",
  section: "java8-features",
  prev: "lambda",
  next: "stream-api",
  introduction: "The `java.util.function` package provides a standard library of functional interfaces covering the most common patterns: testing a value (Predicate), transforming a value (Function), consuming a value (Consumer), and producing a value (Supplier). Understanding them removes the need to invent custom single-method interfaces for everyday tasks.",
  realWorldAnalogy: {
    title: "Math Functions",
    body: "In mathematics, a function takes an input and produces an output through a transformation. Java's functional interfaces formalise exactly this idea: Predicate tests, Function transforms, Consumer receives without returning, and Supplier produces without receiving. They are the vocabulary of functional programming in Java."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Core Four — Predicate, Function, Consumer, Supplier",
      explanation: "These four interfaces cover the overwhelming majority of functional-style use cases. Each is generic and comes with a `@FunctionalInterface` annotation.",
      code: `import java.util.function.*;
import java.util.List;

public class CoreFunctional {
    public static void main(String[] args) {

        // ── Predicate<T>  — T -> boolean (test) ──
        Predicate<String> isLong = s -> s.length() > 5;
        System.out.println(isLong.test("Hi"));      // false
        System.out.println(isLong.test("Hello!"));  // true

        // ── Function<T, R>  — T -> R (apply / transform) ──
        Function<String, Integer> strLen = String::length;
        System.out.println(strLen.apply("Lambda")); // 6

        // ── Consumer<T>  — T -> void (accept / side effect) ──
        Consumer<String> logger = msg -> System.out.println("[LOG] " + msg);
        logger.accept("Application started");

        // ── Supplier<T>  — () -> T (get / produce) ──
        Supplier<List<String>> listFactory = java.util.ArrayList::new;
        List<String> list = listFactory.get();
        list.add("item");
        System.out.println(list); // [item]

        // ── Practical example: filter list with Predicate ──
        List<String> names  = List.of("Alice", "Bob", "Charlotte", "Dan");
        names.stream()
             .filter(isLong)          // Predicate
             .map(strLen.andThen(     // Function composition
                 n -> "len=" + n))
             .forEach(logger);        // Consumer
    }
}`
    },
    {
      step: 2,
      title: "BiFunction, UnaryOperator, BinaryOperator, and Composition",
      explanation: "Bi-variants accept two inputs. Operator variants are specialisations where input and output types are the same. All functional interfaces support composition via default methods: `andThen`/`compose` for Functions, `and`/`or`/`negate` for Predicates.",
      code: `import java.util.function.*;

public class CompositionDemo {
    public static void main(String[] args) {

        // ── BiFunction<T, U, R> — (T, U) -> R ──
        BiFunction<String, Integer, String> repeat = (s, n) -> s.repeat(n);
        System.out.println(repeat.apply("ha", 3)); // hahaha

        // ── UnaryOperator<T> extends Function<T, T> ──
        UnaryOperator<String> trim  = String::trim;
        UnaryOperator<String> upper = String::toUpperCase;

        // Function.compose: upper.compose(trim) = trim THEN upper
        // Function.andThen:  trim.andThen(upper) = trim THEN upper  (same result)
        Function<String, String> cleanAndUpper = trim.andThen(upper);
        System.out.println(cleanAndUpper.apply("  hello  ")); // HELLO

        // ── BinaryOperator<T> extends BiFunction<T, T, T> ──
        BinaryOperator<Integer> add = (a, b) -> a + b;
        System.out.println(add.apply(3, 4)); // 7

        // ── Predicate composition: and / or / negate ──
        Predicate<Integer> isPositive = n -> n > 0;
        Predicate<Integer> isEven     = n -> n % 2 == 0;

        Predicate<Integer> isPositiveEven = isPositive.and(isEven);
        Predicate<Integer> isNegativeOrOdd = isPositive.negate().or(isEven.negate());

        System.out.println(isPositiveEven.test(4));     // true
        System.out.println(isPositiveEven.test(-4));    // false
        System.out.println(isNegativeOrOdd.test(-3));   // true

        // ── Consumer.andThen — chain side effects ──
        Consumer<String> log   = s -> System.out.print("[LOG] " + s);
        Consumer<String> audit = s -> System.out.println(" [AUDIT] " + s);
        Consumer<String> both  = log.andThen(audit);
        both.accept("event");  // [LOG] event [AUDIT] event
    }
}`
    },
    {
      step: 3,
      title: "Custom Functional Interfaces and Practical Pipelines",
      explanation: "You can define your own functional interfaces when the standard ones don't fit (e.g., checked exceptions, three parameters). Chaining standard interfaces together builds readable, composable data pipelines.",
      code: `import java.util.function.*;
import java.util.List;
import java.util.ArrayList;

// Custom functional interface — allows checked exception
@FunctionalInterface
interface CheckedFunction<T, R> {
    R apply(T t) throws Exception;

    // Wrap to a standard Function, converting checked → unchecked
    static <T, R> Function<T, R> wrap(CheckedFunction<T, R> fn) {
        return t -> {
            try {
                return fn.apply(t);
            } catch (Exception e) {
                throw new RuntimeException(e);
            }
        };
    }
}

// Custom: TriFunction
@FunctionalInterface
interface TriFunction<A, B, C, R> {
    R apply(A a, B b, C c);
}

public class PipelineDemo {

    // Generic pipeline builder
    static <T> List<T> processList(
            List<T> items,
            Predicate<T>  filter,
            Function<T,T> transform,
            Consumer<T>   output) {

        List<T> result = new ArrayList<>();
        for (T item : items) {
            if (filter.test(item)) {
                T transformed = transform.apply(item);
                output.accept(transformed);
                result.add(transformed);
            }
        }
        return result;
    }

    public static void main(String[] args) {

        // TriFunction example
        TriFunction<String, Integer, Boolean, String> format =
            (name, age, active) ->
                String.format("%s (age %d) — %s", name, age, active ? "active" : "inactive");
        System.out.println(format.apply("Alice", 30, true));
        // Alice (age 30) — active

        // Practical pipeline with standard functional interfaces
        List<String> names = List.of("Alice", "Bo", "Charlotte", "Dan", "Eleanor");

        Predicate<String>  longEnough  = s -> s.length() >= 4;
        Function<String,String> badge  = s -> "[ " + s.toUpperCase() + " ]";
        Consumer<String>   printer     = System.out::println;

        processList(names, longEnough, badge, printer);
        // [ ALICE ]
        // [ CHARLOTTE ]
        // [ ELEANOR ]

        // CheckedFunction wrapping — parse integers safely
        Function<String, Integer> safeParseInt =
            CheckedFunction.wrap(Integer::parseInt);
        List.of("1", "2", "three").stream()
            .map(s -> {
                try { return CheckedFunction.wrap(Integer::parseInt).apply(s); }
                catch (RuntimeException e) { return -1; }
            })
            .forEach(System.out::println); // 1  2  -1
    }
}`
    }
  ],
  keyTakeaways: [
    "Predicate<T> tests, Function<T,R> transforms, Consumer<T> consumes, Supplier<T> produces.",
    "BiFunction, UnaryOperator, and BinaryOperator handle two-argument and same-type cases.",
    "Predicates compose with and/or/negate; Functions compose with andThen/compose.",
    "Custom @FunctionalInterface is useful for checked exceptions or more than two parameters.",
    "Combining functional interfaces produces readable, composable processing pipelines."
  ],
  practiceQuestions: [
    mcq(
      "functional-interfaces-mcq1",
      "Which functional interface in java.util.function accepts a value and returns nothing?",
      ["Supplier<T>", "Function<T,Void>", "Consumer<T>", "Predicate<T>"],
      "Consumer<T>",
      "Consumer<T> represents an operation that accepts a single input and returns no result (void). Its single abstract method is accept(T t). Supplier produces without consuming; Predicate tests; Function transforms."
    ),
    mcq(
      "functional-interfaces-mcq2",
      "What does `f.compose(g)` produce when applied to x?",
      ["f(x) then g(result)", "g(x) then f(result)", "f(x) and g(x) in parallel", "g(f(x)) which is the same as f.andThen(g)"],
      "g(x) then f(result)",
      "Function.compose(g) applies g first, then f: compose means f(g(x)). This is the opposite of andThen, where f is applied first: andThen means g(f(x))."
    ),
    coding(
      "functional-interfaces-coding1",
      "Use java.util.function interfaces (no streams) to: (1) define a Predicate that checks if an integer is prime, (2) define a Function that maps an integer to its square, (3) define a Consumer that prints 'Square of N is S'. Then iterate 1–20, filter primes, square them, and print using these three interfaces composed together.",
      `import java.util.function.*;

public class FunctionalPractice {
    public static void main(String[] args) {
        // TODO: define isPrime Predicate<Integer>
        // TODO: define square Function<Integer, Integer>
        // TODO: define printSquare Consumer<Integer>
        // TODO: iterate 1-20, filter primes, square, print
    }
}`,
      `import java.util.function.*;

public class FunctionalPractice {

    public static void main(String[] args) {

        Predicate<Integer> isPrime = n -> {
            if (n < 2) return false;
            for (int i = 2; i <= Math.sqrt(n); i++) {
                if (n % i == 0) return false;
            }
            return true;
        };

        Function<Integer, Integer> square = n -> n * n;

        // Consumer chains: first store original n, then print with its square
        // We need original n inside consumer — compose with BiConsumer pattern
        // Simplest: capture inside a plain Consumer using a wrapper
        for (int i = 1; i <= 20; i++) {
            if (isPrime.test(i)) {
                int sq = square.apply(i);
                Consumer<Integer> printSquare = n -> System.out.println("Square of " + n + " is " + sq);
                printSquare.accept(i);
            }
        }
        // Output:
        // Square of 2 is 4
        // Square of 3 is 9
        // Square of 5 is 25
        // Square of 7 is 49
        // Square of 11 is 121
        // Square of 13 is 169
        // Square of 17 is 289
        // Square of 19 is 361
    }
}`
    )
  ]
};

// ─── 6. STREAM API ────────────────────────────────────────────────────────────
const TOPIC_STREAM_API = {
  id: "stream-api",
  title: "Stream API",
  courseId: "java-core",
  section: "java8-features",
  prev: "functional-interfaces",
  next: "method-references",
  introduction: "The Stream API, introduced in Java 8, provides a declarative, pipeline-based approach to processing sequences of elements. Streams support lazy evaluation, parallel execution, and a rich set of operations — all without mutating the source data.",
  realWorldAnalogy: {
    title: "Assembly Line",
    body: "A factory assembly line takes raw materials and passes them through a series of stations — filter station (reject defects), transformation station (paint, shape), collection station (box the product). Each station does one job. Java Streams work the same way: source → filter → map → collect, each step pure and composable."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating Streams and Intermediate Operations",
      explanation: "Streams are created from collections, arrays, or generators. Intermediate operations (filter, map, flatMap, sorted, distinct, limit, skip, peek) return a new Stream and are lazy — they do nothing until a terminal operation is invoked.",
      code: `import java.util.*;
import java.util.stream.*;

public class StreamIntermediate {
    public static void main(String[] args) {

        List<String> words = List.of("hello", "world", "java", "stream", "api", "hello");

        // filter — keep elements matching predicate
        // map — transform each element
        // distinct — remove duplicates
        // sorted — natural or custom order
        // limit / skip — pagination
        // peek — side-effect without consuming (useful for debugging)
        words.stream()
             .filter(w -> w.length() > 3)
             .map(String::toUpperCase)
             .distinct()
             .sorted()
             .peek(w -> System.out.print("peek:" + w + " "))
             .limit(3)
             .forEach(System.out::println);

        System.out.println();

        // flatMap — flatten nested collections
        List<List<Integer>> nested = List.of(List.of(1,2), List.of(3,4), List.of(5));
        nested.stream()
              .flatMap(Collection::stream)
              .forEach(n -> System.out.print(n + " "));
        System.out.println();

        // Stream.of, Arrays.stream, IntStream.range
        IntStream.range(1, 6)
                 .filter(n -> n % 2 == 0)
                 .forEach(n -> System.out.print(n + " "));
        System.out.println();

        // parallelStream — same API, parallel execution
        long count = words.parallelStream()
                          .filter(w -> w.contains("o"))
                          .count();
        System.out.println("Words with 'o': " + count);
    }
}`
    },
    {
      step: 2,
      title: "Terminal Operations — Collecting, Reducing, Matching",
      explanation: "Terminal operations consume the stream and produce a result or side effect. A stream can only be consumed once. Key terminals: collect, count, findFirst/Any, anyMatch/allMatch/noneMatch, reduce, forEach, toArray.",
      code: `import java.util.*;
import java.util.stream.*;

public class StreamTerminal {
    record Product(String name, String category, double price) {}

    public static void main(String[] args) {
        List<Product> products = List.of(
            new Product("Laptop",  "Electronics", 999.99),
            new Product("Phone",   "Electronics", 499.99),
            new Product("Desk",    "Furniture",   349.99),
            new Product("Chair",   "Furniture",   199.99),
            new Product("Monitor", "Electronics", 299.99)
        );

        // count
        long electronicsCount = products.stream()
            .filter(p -> p.category().equals("Electronics"))
            .count();
        System.out.println("Electronics: " + electronicsCount);

        // findFirst — Optional<T>
        Optional<Product> cheap = products.stream()
            .filter(p -> p.price() < 300)
            .findFirst();
        cheap.ifPresent(p -> System.out.println("Cheap: " + p.name()));

        // anyMatch / allMatch / noneMatch
        boolean anyOver900 = products.stream().anyMatch(p -> p.price() > 900);
        boolean allPositive = products.stream().allMatch(p -> p.price() > 0);
        System.out.println("Any > 900: " + anyOver900);
        System.out.println("All > 0:   " + allPositive);

        // reduce — fold all elements into one
        double totalPrice = products.stream()
            .mapToDouble(Product::price)
            .reduce(0.0, Double::sum);
        System.out.printf("Total: %.2f%n", totalPrice);

        // collect to List
        List<String> names = products.stream()
            .map(Product::name)
            .collect(Collectors.toList());
        System.out.println(names);

        // toArray
        Object[] arr = products.stream().map(Product::name).toArray();
        System.out.println(Arrays.toString(arr));
    }
}`
    },
    {
      step: 3,
      title: "Collectors — groupingBy, partitioningBy, joining, and More",
      explanation: "The Collectors utility class provides powerful reduction strategies. groupingBy produces a Map<K,List<T>>. partitioningBy splits into true/false buckets. joining concatenates strings. counting, summingInt, and toMap cover remaining common needs.",
      code: `import java.util.*;
import java.util.stream.*;

public class CollectorsDemo {
    record Product(String name, String category, double price) {}

    public static void main(String[] args) {
        List<Product> products = List.of(
            new Product("Laptop",  "Electronics", 999.99),
            new Product("Phone",   "Electronics", 499.99),
            new Product("Desk",    "Furniture",   349.99),
            new Product("Chair",   "Furniture",   199.99),
            new Product("Monitor", "Electronics", 299.99)
        );

        // groupingBy — Map<category, List<Product>>
        Map<String, List<Product>> byCategory = products.stream()
            .collect(Collectors.groupingBy(Product::category));
        byCategory.forEach((cat, list) ->
            System.out.println(cat + ": " + list.stream().map(Product::name).collect(Collectors.toList())));

        // groupingBy with downstream: count per category
        Map<String, Long> countByCategory = products.stream()
            .collect(Collectors.groupingBy(Product::category, Collectors.counting()));
        System.out.println(countByCategory);

        // partitioningBy
        Map<Boolean, List<Product>> partitioned = products.stream()
            .collect(Collectors.partitioningBy(p -> p.price() > 400));
        System.out.println("Expensive: " + partitioned.get(true).stream().map(Product::name).toList());
        System.out.println("Affordable: " + partitioned.get(false).stream().map(Product::name).toList());

        // joining
        String csv = products.stream()
            .map(Product::name)
            .collect(Collectors.joining(", ", "[", "]"));
        System.out.println(csv);

        // toMap
        Map<String, Double> priceMap = products.stream()
            .collect(Collectors.toMap(Product::name, Product::price));
        System.out.println("Laptop: " + priceMap.get("Laptop"));

        // averagingDouble
        double avgPrice = products.stream()
            .collect(Collectors.averagingDouble(Product::price));
        System.out.printf("Avg price: %.2f%n", avgPrice);

        // IntStream.rangeClosed
        List<Integer> squares = IntStream.rangeClosed(1, 5)
            .map(n -> n * n)
            .boxed()
            .collect(Collectors.toList());
        System.out.println(squares);
    }
}`
    }
  ],
  keyTakeaways: [
    "Intermediate operations are lazy — they are only executed when a terminal operation is called.",
    "A stream can only be consumed once; reuse the source collection to create a new stream.",
    "parallelStream() enables parallel processing with the same API as sequential streams.",
    "groupingBy and partitioningBy are the most powerful Collectors for data aggregation.",
    "Prefer method references over lambdas in stream pipelines for readability."
  ],
  practiceQuestions: [
    mcq(
      "stream-api-mcq1",
      "Which of the following is a terminal operation on a Stream?",
      ["filter(Predicate)", "map(Function)", "sorted()", "collect(Collector)"],
      "collect(Collector)",
      "collect() is a terminal operation — it triggers evaluation of the entire pipeline and produces a result. filter(), map(), and sorted() are intermediate operations that return a new Stream and are evaluated lazily."
    ),
    mcq(
      "stream-api-mcq2",
      "What does Collectors.groupingBy(Product::category) return?",
      [
        "A List<Product> sorted by category",
        "A Map<String, Long> of category to count",
        "A Map<String, List<Product>> of category to matching products",
        "A Set<String> of unique categories"
      ],
      "A Map<String, List<Product>> of category to matching products",
      "groupingBy with no downstream collector groups elements by the classifier function into a Map where each key maps to a List of all matching elements. Use Collectors.counting() as a downstream to get counts."
    ),
    coding(
      "stream-api-coding1",
      "Given a List of Employee records (name, department, salary), use the Stream API to: (1) find the highest-paid employee in each department using groupingBy + maxBy, (2) compute the average salary across all employees, (3) collect names of employees earning above the average into a sorted List.",
      `import java.util.*;
import java.util.stream.*;

public class StreamChallenge {
    record Employee(String name, String department, double salary) {}

    public static void main(String[] args) {
        List<Employee> employees = List.of(
            new Employee("Alice",   "Engineering", 95000),
            new Employee("Bob",     "Engineering", 87000),
            new Employee("Carol",   "Marketing",   72000),
            new Employee("Dan",     "Marketing",   68000),
            new Employee("Eve",     "Engineering", 102000),
            new Employee("Frank",   "HR",          61000)
        );
        // TODO: 1. Highest-paid per department
        // TODO: 2. Average salary
        // TODO: 3. Names earning above average, sorted
    }
}`,
      `import java.util.*;
import java.util.stream.*;

public class StreamChallenge {
    record Employee(String name, String department, double salary) {}

    public static void main(String[] args) {
        List<Employee> employees = List.of(
            new Employee("Alice",   "Engineering", 95000),
            new Employee("Bob",     "Engineering", 87000),
            new Employee("Carol",   "Marketing",   72000),
            new Employee("Dan",     "Marketing",   68000),
            new Employee("Eve",     "Engineering", 102000),
            new Employee("Frank",   "HR",          61000)
        );

        // 1. Highest-paid per department
        Map<String, Optional<Employee>> topByDept = employees.stream()
            .collect(Collectors.groupingBy(
                Employee::department,
                Collectors.maxBy(Comparator.comparingDouble(Employee::salary))
            ));
        topByDept.forEach((dept, emp) ->
            emp.ifPresent(e -> System.out.printf("%-15s top earner: %s (%.0f)%n",
                dept, e.name(), e.salary())));

        // 2. Average salary
        double avgSalary = employees.stream()
            .collect(Collectors.averagingDouble(Employee::salary));
        System.out.printf("Average salary: %.2f%n", avgSalary);

        // 3. Names above average, sorted
        List<String> aboveAvg = employees.stream()
            .filter(e -> e.salary() > avgSalary)
            .map(Employee::name)
            .sorted()
            .collect(Collectors.toList());
        System.out.println("Above average: " + aboveAvg);
    }
}`
    )
  ]
};

// ─── 7. METHOD REFERENCES ─────────────────────────────────────────────────────
const TOPIC_METHOD_REFERENCES = {
  id: "method-references",
  title: "Method References",
  courseId: "java-core",
  section: "java8-features",
  prev: "stream-api",
  next: "optional",
  introduction: "Method references are a shorthand for lambdas that do nothing except call an existing method. They make code more readable by removing boilerplate when a lambda's only purpose is to delegate to a named method.",
  realWorldAnalogy: {
    title: "Speed Dial",
    body: "A speed dial does not make the call immediately — it stores a reference to a contact so you can trigger the call later. A method reference does the same: it captures a pointer to a method without invoking it, and passes that pointer to whoever needs to call it."
  },
  conceptSteps: [
    {
      step: 1,
      title: "The Four Types of Method References",
      explanation: "Java has four syntactic forms of method references, each targeting a different kind of method. All four are syntactic sugar for a lambda that calls exactly one method.",
      code: `import java.util.*;
import java.util.function.*;
import java.util.stream.*;

public class MethodRefTypes {
    static int doubleIt(int n) { return n * 2; }

    public static void main(String[] args) {

        // Type 1: Static method reference  ClassName::staticMethod
        // Lambda equivalent: n -> Integer.parseInt(n)
        Function<String, Integer> parseInt = Integer::parseInt;
        System.out.println(parseInt.apply("42")); // 42

        // Type 2: Instance method on a specific object  instance::method
        // Lambda equivalent: s -> System.out.println(s)
        Consumer<String> printer = System.out::println;
        printer.accept("Type 2: instance ref");

        // Type 3: Instance method on an arbitrary object of a type  Type::instanceMethod
        // Lambda equivalent: s -> s.toUpperCase()
        Function<String, String> upper = String::toUpperCase;
        System.out.println(upper.apply("hello")); // HELLO

        // Type 4: Constructor reference  ClassName::new
        // Lambda equivalent: () -> new ArrayList<>()
        Supplier<List<String>> listMaker = ArrayList::new;
        List<String> list = listMaker.get();
        list.add("item");
        System.out.println(list); // [item]

        // Combining all four in a stream pipeline
        List<String> numbers = List.of("3", "1", "4", "1", "5", "9");
        numbers.stream()
               .map(Integer::parseInt)           // Type 1
               .map(MethodRefTypes::doubleIt)    // Type 1
               .map(String::valueOf)             // Type 3
               .forEach(System.out::println);    // Type 2
    }
}`
    },
    {
      step: 2,
      title: "Method References vs Lambdas — Readability in Stream Pipelines",
      explanation: "Method references and lambdas are interchangeable when the lambda merely calls one method. Prefer method references for readability. Keep lambdas when there is logic beyond a single call.",
      code: `import java.util.*;
import java.util.stream.*;

public class MethodRefVsLambda {
    record Person(String name, int age) {
        boolean isAdult() { return age >= 18; }
    }

    static String format(Person p) {
        return p.name() + " (age " + p.age() + ")";
    }

    public static void main(String[] args) {
        List<Person> people = List.of(
            new Person("Alice", 25),
            new Person("Bob",   15),
            new Person("Carol", 30),
            new Person("Dan",   17)
        );

        // With lambdas
        List<String> lambdaResult = people.stream()
            .filter(p -> p.isAdult())
            .sorted((a, b) -> a.name().compareTo(b.name()))
            .map(p -> format(p))
            .collect(Collectors.toList());

        // With method references — same behaviour, more readable
        List<String> refResult = people.stream()
            .filter(Person::isAdult)              // Type 3
            .sorted(Comparator.comparing(Person::name)) // Type 3
            .map(MethodRefVsLambda::format)       // Type 1
            .collect(Collectors.toList());

        System.out.println(lambdaResult);
        System.out.println(refResult);
        // Both: [Alice (age 25), Carol (age 30)]

        // Keep lambdas when logic is more than a single call
        List<String> withLogic = people.stream()
            .filter(p -> p.age() > 16 && p.age() < 30)
            .map(p -> p.name().toUpperCase() + "!")
            .collect(Collectors.toList());
        System.out.println(withLogic);
    }
}`
    },
    {
      step: 3,
      title: "Constructor References as Factories and Arbitrary-Object Instance References",
      explanation: "Constructor references (ClassName::new) work as factory functions and integrate naturally with functional interfaces. Type-3 method references (instance method on an arbitrary object of a type) are especially useful for Comparators and string operations.",
      code: `import java.util.*;
import java.util.function.*;
import java.util.stream.*;

class Product {
    final String name;
    final double price;
    Product(String name, double price) { this.name = name; this.price = price; }
    @Override public String toString() { return name + "@" + price; }
}

public class ConstructorAndArbitraryRef {

    public static void main(String[] args) {

        // Constructor reference as factory
        BiFunction<String, Double, Product> factory = Product::new;
        Product p = factory.apply("Widget", 9.99);
        System.out.println(p); // Widget@9.99

        // Building a list from two parallel lists
        List<String> names  = List.of("Laptop", "Phone", "Tablet");
        List<Double>  prices = List.of(999.0, 499.0, 299.0);
        List<Product> products = new ArrayList<>();
        for (int i = 0; i < names.size(); i++) {
            products.add(factory.apply(names.get(i), prices.get(i)));
        }
        System.out.println(products);

        // Type-3: instance method on arbitrary object — String::compareToIgnoreCase
        List<String> tags = Arrays.asList("JAVA", "python", "Go", "kotlin", "rust");
        tags.sort(String::compareToIgnoreCase); // Type 3 as Comparator
        System.out.println(tags);

        // Type-3 for transformation
        List<String> words = List.of("  hello  ", "  world  ", "  java  ");
        List<String> trimmed = words.stream()
            .map(String::trim)
            .map(String::toUpperCase)
            .collect(Collectors.toList());
        System.out.println(trimmed); // [HELLO, WORLD, JAVA]

        // Array constructor reference
        IntFunction<String[]> arrayFactory = String[]::new;
        String[] arr = words.stream().map(String::trim).toArray(arrayFactory);
        System.out.println(Arrays.toString(arr));
    }
}`
    }
  ],
  keyTakeaways: [
    "Four types: static (Class::static), bound instance (obj::method), unbound instance (Type::method), constructor (Class::new).",
    "Method references are interchangeable with lambdas that call exactly one method.",
    "Prefer method references when the lambda body is a single method call.",
    "Constructor references work as factory functions with Function, BiFunction, or Supplier.",
    "Type-3 unbound references are especially useful as Comparators: String::compareToIgnoreCase."
  ],
  practiceQuestions: [
    mcq(
      "method-references-mcq1",
      "What type of method reference is `String::toUpperCase` when used as a `Function<String,String>`?",
      [
        "Static method reference",
        "Instance method reference on a specific object",
        "Instance method reference on an arbitrary object of a type",
        "Constructor reference"
      ],
      "Instance method reference on an arbitrary object of a type",
      "String::toUpperCase refers to the instance method toUpperCase() of the String class without binding to a specific String object. When used as Function<String,String>, the String provided at call time is the receiver. This is a Type-3 (unbound instance) method reference."
    ),
    mcq(
      "method-references-mcq2",
      "Which functional interface does `ArrayList::new` satisfy when it refers to the no-arg constructor?",
      ["Function<Integer, ArrayList>", "Supplier<ArrayList>", "Consumer<ArrayList>", "BiFunction<String, ArrayList, ArrayList>"],
      "Supplier<ArrayList>",
      "A no-arg constructor reference has the shape () -> T, which matches Supplier<T>.get(). Function would require an argument; Consumer does not return; BiFunction requires two arguments."
    ),
    coding(
      "method-references-coding1",
      "Replace every lambda in the following stream pipeline with a method reference where possible. Explain (in a comment) which type each reference is.",
      `import java.util.*;
import java.util.stream.*;

public class RefPractice {
    static boolean isEven(int n) { return n % 2 == 0; }
    static String tag(int n)     { return "<" + n + ">"; }

    public static void main(String[] args) {
        List<String> result = IntStream.rangeClosed(1, 10)
            .filter(n -> isEven(n))
            .map(n -> n * n)
            .mapToObj(n -> tag(n))
            .sorted((a, b) -> a.compareTo(b))
            .collect(Collectors.toList());
        System.out.println(result);
    }
}`,
      `import java.util.*;
import java.util.stream.*;

public class RefPractice {
    static boolean isEven(int n) { return n % 2 == 0; }
    static String tag(int n)     { return "<" + n + ">"; }

    public static void main(String[] args) {
        List<String> result = IntStream.rangeClosed(1, 10)
            .filter(RefPractice::isEven)    // Type 1: static method ref
            .map(n -> n * n)                // kept: contains logic (n*n)
            .mapToObj(RefPractice::tag)     // Type 1: static method ref
            .sorted(String::compareTo)      // Type 3: unbound instance ref
            .collect(Collectors.toList());
        System.out.println(result);
        // [<4>, <16>, <36>, <64>, <100>]
    }
}`
    )
  ]
};

// ─── 8. OPTIONAL CLASS ────────────────────────────────────────────────────────
const TOPIC_OPTIONAL = {
  id: "optional",
  title: "Optional Class",
  courseId: "java-core",
  section: "java8-features",
  prev: "method-references",
  next: "default-static-iface",
  introduction: "Optional<T>, introduced in Java 8, is a container that may or may not hold a non-null value. It provides a type-safe alternative to null references, eliminating NullPointerExceptions by forcing callers to explicitly handle the absent-value case.",
  realWorldAnalogy: {
    title: "Gift Box",
    body: "A gift box may or may not contain something. The polite thing is to always check before trying to take what is inside — you do not just reach in and assume. Optional works the same way: it wraps a potentially-absent value and forces you to decide what to do when nothing is there."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating Optionals and Safe Access Methods",
      explanation: "Optional.of() wraps a non-null value; Optional.ofNullable() accepts null; Optional.empty() creates an empty container. Avoid get() without checking — use orElse, orElseGet, or orElseThrow for safe access.",
      code: `import java.util.Optional;

public class OptionalCreation {
    public static void main(String[] args) {

        Optional<String> present  = Optional.of("Hello");
        Optional<String> nullable = Optional.ofNullable(null);
        Optional<String> explicit = Optional.empty();

        // isPresent / isEmpty (Java 11)
        System.out.println(present.isPresent());  // true
        System.out.println(nullable.isEmpty());   // true (Java 11+)

        // orElse — provide a default value
        String val1 = nullable.orElse("default");
        System.out.println(val1); // default

        // orElseGet — lazy default via Supplier
        String val2 = nullable.orElseGet(() -> "computed-default");
        System.out.println(val2); // computed-default

        // orElseThrow — throw when empty
        try {
            explicit.orElseThrow(() ->
                new IllegalStateException("Value is required"));
        } catch (IllegalStateException e) {
            System.out.println("Caught: " + e.getMessage());
        }

        // ifPresent — run consumer only when value exists
        present.ifPresent(v -> System.out.println("Got: " + v)); // Got: Hello
        nullable.ifPresent(v -> System.out.println("Never printed"));
    }
}`
    },
    {
      step: 2,
      title: "Transforming Optionals — map, flatMap, filter, ifPresentOrElse",
      explanation: "Optional supports map (transform the value if present), flatMap (when the mapping function itself returns Optional), filter (discard if predicate fails), and ifPresentOrElse (Java 9 — different actions for present and empty).",
      code: `import java.util.Optional;

public class OptionalTransform {
    record User(String name, Optional<String> email) {}
    record Email(String address) {
        Optional<String> domain() {
            int at = address.indexOf('@');
            return at >= 0 ? Optional.of(address.substring(at+1)) : Optional.empty();
        }
    }

    static Optional<User> findUser(int id) {
        if (id == 1) return Optional.of(new User("Alice", Optional.of("alice@example.com")));
        return Optional.empty();
    }

    public static void main(String[] args) {

        // map — transform value, stays Optional
        Optional<String> name = findUser(1).map(User::name);
        System.out.println(name.orElse("anonymous")); // Alice

        // flatMap — avoids Optional<Optional<T>>
        Optional<String> email = findUser(1).flatMap(User::email);
        System.out.println(email.orElse("no email")); // alice@example.com

        // Chaining: user -> email -> domain
        Optional<String> domain = findUser(1)
            .flatMap(User::email)
            .map(Email::new)
            .flatMap(Email::domain);
        System.out.println(domain.orElse("unknown")); // example.com

        // filter — empty if predicate fails
        Optional<String> longName = findUser(1)
            .map(User::name)
            .filter(n -> n.length() > 3);
        System.out.println(longName.orElse("short")); // Alice

        // ifPresentOrElse (Java 9)
        findUser(1).ifPresentOrElse(
            u -> System.out.println("Found: " + u.name()),
            ()  -> System.out.println("Not found")
        );
        findUser(99).ifPresentOrElse(
            u -> System.out.println("Found: " + u.name()),
            ()  -> System.out.println("Not found")
        );
    }
}`
    },
    {
      step: 3,
      title: "Optional as Return Type — Best Practices and Optional.stream()",
      explanation: "Optional is designed as a return type only — not for fields or parameters. It replaces null-check chains and makes absent values explicit in method contracts. Optional.stream() (Java 9) allows integrating Optionals into Stream pipelines cleanly.",
      code: `import java.util.*;
import java.util.stream.*;

public class OptionalBestPractices {
    record Config(String key, String value) {}

    // GOOD: Optional as return type
    static Optional<Config> findConfig(List<Config> configs, String key) {
        return configs.stream()
                      .filter(c -> c.key().equals(key))
                      .findFirst();
    }

    static String getTimeoutMessage(List<Config> configs) {
        return findConfig(configs, "timeout")
                .map(c -> "Timeout: " + c.value())
                .orElse("Timeout: default");
    }

    public static void main(String[] args) {
        List<Config> configs = List.of(
            new Config("host",    "localhost"),
            new Config("timeout", "30s"),
            new Config("retry",   "3")
        );

        System.out.println(getTimeoutMessage(configs));
        System.out.println(getTimeoutMessage(Collections.emptyList()));

        // Optional.stream() (Java 9) — flatMap filters out empty, unwraps present
        List<Optional<String>> optList = List.of(
            Optional.of("Alice"),
            Optional.empty(),
            Optional.of("Bob"),
            Optional.empty(),
            Optional.of("Carol")
        );

        List<String> names = optList.stream()
            .flatMap(Optional::stream)
            .collect(Collectors.toList());
        System.out.println(names); // [Alice, Bob, Carol]
    }
}`
    }
  ],
  keyTakeaways: [
    "Never call get() without isPresent()/isEmpty() — prefer orElse, orElseGet, or orElseThrow.",
    "Use Optional.ofNullable() when the source may be null; Optional.of() for guaranteed non-null.",
    "map/flatMap/filter work on Optional the same way they work on Stream.",
    "Optional is designed as a return type — avoid using it as a field or method parameter.",
    "Optional.stream() (Java 9) is the idiomatic way to filter-and-unwrap Optionals in a stream."
  ],
  practiceQuestions: [
    mcq(
      "optional-mcq1",
      "What is the difference between orElse(T) and orElseGet(Supplier<T>)?",
      [
        "They are identical in behaviour",
        "orElse evaluates the default eagerly; orElseGet evaluates it lazily only when the Optional is empty",
        "orElseGet evaluates the default eagerly; orElse evaluates it lazily",
        "orElse throws if the default is null; orElseGet does not"
      ],
      "orElse evaluates the default eagerly; orElseGet evaluates it lazily only when the Optional is empty",
      "orElse(T other) always evaluates 'other' regardless of whether the Optional is present. orElseGet(Supplier) only invokes the Supplier when the Optional is empty, making it preferred for expensive default computations."
    ),
    mcq(
      "optional-mcq2",
      "Why should Optional not be used as a method parameter?",
      [
        "It causes a compile error",
        "It is not serializable",
        "It forces callers to wrap values in Optional unnecessarily; use overloads or @Nullable instead",
        "Optional parameters are always null at runtime"
      ],
      "It forces callers to wrap values in Optional unnecessarily; use overloads or @Nullable instead",
      "Optional is designed to communicate that a return value may be absent. Using it as a parameter forces callers to wrap perfectly valid non-null values in Optional.of(), adding noise. Better alternatives are method overloading or a @Nullable annotation."
    ),
    coding(
      "optional-coding1",
      "Write a method findFirstExpensiveProduct(List<Product>, double minPrice) that returns an Optional<String> containing the name of the first product above minPrice. Demonstrate orElse, map, filter, and ifPresentOrElse on the result.",
      `import java.util.*;
import java.util.stream.*;

public class OptionalPractice {
    record Product(String name, double price) {}

    static Optional<String> findFirstExpensiveProduct(List<Product> products, double minPrice) {
        // TODO: implement using stream + filter + findFirst + map
        return Optional.empty();
    }

    public static void main(String[] args) {
        List<Product> products = List.of(
            new Product("Pen",     1.99),
            new Product("Notebook",8.99),
            new Product("Laptop",  999.99),
            new Product("Monitor", 299.99)
        );
        // TODO: demonstrate orElse, map, filter, ifPresentOrElse
    }
}`,
      `import java.util.*;
import java.util.stream.*;

public class OptionalPractice {
    record Product(String name, double price) {}

    static Optional<String> findFirstExpensiveProduct(List<Product> products, double minPrice) {
        return products.stream()
                       .filter(p -> p.price() > minPrice)
                       .findFirst()
                       .map(Product::name);
    }

    public static void main(String[] args) {
        List<Product> products = List.of(
            new Product("Pen",     1.99),
            new Product("Notebook",8.99),
            new Product("Laptop",  999.99),
            new Product("Monitor", 299.99)
        );

        // orElse
        String name = findFirstExpensiveProduct(products, 500.0).orElse("None found");
        System.out.println(name); // Laptop

        // map
        String badge = findFirstExpensiveProduct(products, 200.0)
            .map(n -> "*** " + n + " ***").orElse("None");
        System.out.println(badge); // *** Laptop ***

        // filter
        Optional<String> filtered = findFirstExpensiveProduct(products, 200.0)
            .filter(n -> n.startsWith("L"));
        System.out.println(filtered.orElse("Filtered out")); // Laptop

        // ifPresentOrElse
        findFirstExpensiveProduct(products, 2000.0).ifPresentOrElse(
            n  -> System.out.println("Found: " + n),
            () -> System.out.println("Nothing above 2000")
        );
    }
}`
    )
  ]
};

// ─── 9. DEFAULT AND STATIC METHODS IN INTERFACES ──────────────────────────────
const TOPIC_DEFAULT_STATIC_IFACE = {
  id: "default-static-iface",
  title: "Default and Static Methods in Interface",
  courseId: "java-core",
  section: "java8-features",
  prev: "optional",
  next: "jdbc-architecture",
  introduction: "Java 8 allowed interfaces to have concrete methods — default methods (inherited by implementors) and static methods (called on the interface itself). Java 9 added private methods to share code between defaults. These features enable API evolution without breaking existing implementations.",
  realWorldAnalogy: {
    title: "App Update with Default Features",
    body: "When an app update ships new default features, existing users keep working exactly as before without needing to change anything — but new users automatically get the new capabilities. Default methods in interfaces do the same: existing implementations continue to compile and run, while new ones can optionally override the new defaults."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Default Methods — Adding Behaviour Without Breaking Implementors",
      explanation: "A default method has a body and is inherited by all implementing classes. This allows API designers to add new methods to published interfaces without forcing every existing implementor to change. Implementors can override defaults if they want different behaviour.",
      code: `interface Sortable {
    java.util.List<?> getItems();

    default void sort() {
        System.out.println("Default sort on " + getItems().size() + " items");
    }

    default void sortDescending() {
        System.out.println("Default descending sort on " + getItems().size() + " items");
    }
}

class SimpleList implements Sortable {
    private java.util.List<Integer> items = java.util.List.of(3, 1, 4, 1, 5);
    @Override public java.util.List<Integer> getItems() { return items; }
    // sort() not overridden — inherits the default
}

class OptimizedList implements Sortable {
    private java.util.List<Integer> items = java.util.List.of(9, 2, 7);
    @Override public java.util.List<Integer> getItems() { return items; }

    @Override
    public void sort() {
        System.out.println("Optimized sort on " + items.size() + " items (custom)");
    }
    // sortDescending() still uses the default
}

public class DefaultMethodDemo {
    public static void main(String[] args) {
        Sortable s1 = new SimpleList();
        s1.sort();            // Default sort on 5 items
        s1.sortDescending();  // Default descending sort on 5 items

        Sortable s2 = new OptimizedList();
        s2.sort();            // Optimized sort on 3 items (custom)
        s2.sortDescending();  // Default descending sort on 3 items
    }
}`
    },
    {
      step: 2,
      title: "Diamond Problem — Conflict Resolution Rules",
      explanation: "When a class inherits the same default method from two interfaces, Java applies three rules: (1) classes always win over interfaces, (2) more specific interfaces win, (3) if still ambiguous, you must explicitly override and call the desired one via Interface.super.method().",
      code: `interface A {
    default String greet() { return "Hello from A"; }
}

interface B extends A {
    @Override
    default String greet() { return "Hello from B"; }  // B is more specific than A
}

interface C {
    default String greet() { return "Hello from C"; }
}

// Rule 1: Class wins over interface
class Greeter1 implements A {
    @Override
    public String greet() { return "Hello from Greeter1 (class wins)"; }
}

// Rule 2: More specific interface wins — B overrides A, so B's default is used
class Greeter2 implements A, B {
    // No override needed
}

// Rule 3: Ambiguous — must override and disambiguate
class Greeter3 implements B, C {
    @Override
    public String greet() {
        return B.super.greet() + " | " + C.super.greet();
    }
}

public class DiamondDemo {
    public static void main(String[] args) {
        System.out.println(new Greeter1().greet());
        // Hello from Greeter1 (class wins)

        System.out.println(new Greeter2().greet());
        // Hello from B

        System.out.println(new Greeter3().greet());
        // Hello from B | Hello from C
    }
}`
    },
    {
      step: 3,
      title: "Static Interface Methods and Private Interface Methods (Java 9)",
      explanation: "Static methods in interfaces belong to the interface itself — not inherited, called as InterfaceName.method(). Java 9 added private methods to interfaces, allowing shared implementation between default methods without exposing it to implementors.",
      code: `// Java 9+ — private methods in interfaces
interface StringProcessor {

    String process(String input);

    default String processAndLog(String input) {
        String result = process(input);
        log("Processed: " + input + " -> " + result);  // private helper
        return result;
    }

    default String processUpperAndLog(String input) {
        String result = process(input).toUpperCase();
        log("Upper result: " + result);                // same private helper
        return result;
    }

    // Private method — shared between defaults, not visible to implementors
    private void log(String message) {
        System.out.println("[StringProcessor] " + message);
    }

    // Static methods — utility, called via interface name, NOT inherited
    static StringProcessor trimmer() {
        return String::trim;
    }

    static StringProcessor reverser() {
        return input -> new StringBuilder(input).reverse().toString();
    }

    static boolean isBlank(String s) {
        return s == null || s.trim().isEmpty();
    }
}

public class StaticInterfaceDemo {
    public static void main(String[] args) {

        StringProcessor trim    = StringProcessor.trimmer();
        StringProcessor reverse = StringProcessor.reverser();
        System.out.println(trim.process("  hello  "));  // hello
        System.out.println(reverse.process("java"));    // avaj

        trim.processAndLog("  world  ");
        // [StringProcessor] Processed:   world   -> world

        reverse.processUpperAndLog("stream");
        // [StringProcessor] Upper result: MAERTS

        System.out.println(StringProcessor.isBlank(""));   // true
        System.out.println(StringProcessor.isBlank("hi")); // false

        // Static methods are NOT inherited — calling trim.isBlank() would be a compile error
    }
}`
    }
  ],
  keyTakeaways: [
    "Default methods enable backward-compatible API evolution — add methods without breaking implementors.",
    "Three diamond-problem rules: class wins, more-specific interface wins, ambiguous requires explicit override.",
    "Use InterfaceName.super.method() to call a specific interface's default from an overriding method.",
    "Static interface methods are utility methods on the interface; they are never inherited.",
    "Private interface methods (Java 9) eliminate code duplication between default methods."
  ],
  practiceQuestions: [
    mcq(
      "default-static-iface-mcq1",
      "A class implements two interfaces, both declaring `default void show()`. What is required?",
      [
        "The class inherits the method from the first interface listed",
        "The class inherits the method from the most recently compiled interface",
        "The class must override show() and may call either interface's default via Interface.super.show()",
        "A compile error occurs automatically — no action is needed"
      ],
      "The class must override show() and may call either interface's default via Interface.super.show()",
      "When a class inherits the same default method from two unrelated interfaces, the conflict is ambiguous and the compiler requires an explicit override. Inside the override you can delegate to a specific interface using Interface.super.show()."
    ),
    mcq(
      "default-static-iface-mcq2",
      "Which statement about static interface methods is true?",
      [
        "They are inherited by implementing classes",
        "They must be called via an instance of the implementing class",
        "They are called via the interface name and are not inherited by implementing classes",
        "They can be overridden by implementing classes"
      ],
      "They are called via the interface name and are not inherited by implementing classes",
      "Static interface methods belong to the interface type itself, not to instances or subtypes. They must be invoked as InterfaceName.method() and are never inherited by implementing classes or sub-interfaces."
    ),
    coding(
      "default-static-iface-coding1",
      "Define an interface Validator<T> with: (1) abstract boolean validate(T value), (2) default validateOrThrow(T) throwing IllegalArgumentException if false, (3) static Validator<String> nonEmpty() factory, (4) default Validator<T> and(Validator<T> other) returning a combined validator. Demonstrate chaining two validators.",
      `public interface Validator<T> {
    // TODO: abstract validate(T)
    // TODO: default validateOrThrow(T)
    // TODO: static nonEmpty()
    // TODO: default and(Validator<T>)
}

public class ValidatorDemo {
    public static void main(String[] args) {
        // TODO: chain nonEmpty and maxLength(10) validators
    }
}`,
      `interface Validator<T> {
    boolean validate(T value);

    default void validateOrThrow(T value) {
        if (!validate(value)) {
            throw new IllegalArgumentException("Validation failed for: " + value);
        }
    }

    static Validator<String> nonEmpty() {
        return s -> s != null && !s.isEmpty();
    }

    default Validator<T> and(Validator<T> other) {
        return value -> this.validate(value) && other.validate(value);
    }
}

public class ValidatorDemo {
    public static void main(String[] args) {
        Validator<String> nonEmpty = Validator.nonEmpty();
        Validator<String> maxLen10 = s -> s.length() <= 10;
        Validator<String> combined = nonEmpty.and(maxLen10);

        String[] tests = {"", "hello", "this-is-a-very-long-string"};
        for (String t : tests) {
            System.out.printf("'%s' -> %s%n", t, combined.validate(t) ? "OK" : "FAIL");
        }
        // '' -> FAIL
        // 'hello' -> OK
        // 'this-is-a-very-long-string' -> FAIL

        try {
            combined.validateOrThrow("hello");
            System.out.println("Passed: hello");
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }

        try {
            combined.validateOrThrow("");
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}`
    )
  ]
};

// ─── 10. JDBC ARCHITECTURE ────────────────────────────────────────────────────
const TOPIC_JDBC_ARCHITECTURE = {
  id: "jdbc-architecture",
  title: "JDBC Architecture",
  courseId: "java-core",
  section: "jdbc",
  prev: "default-static-iface",
  next: "jdbc-drivers",
  introduction: "JDBC (Java Database Connectivity) is the standard Java API for interacting with relational databases. It defines a driver-based architecture that allows the same Java code to communicate with any compliant database simply by swapping the driver.",
  realWorldAnalogy: {
    title: "Universal Power Adapter",
    body: "Your laptop (Java app) has one plug (JDBC API). Different countries have different outlet shapes (MySQL, PostgreSQL, Oracle). The right adapter (JDBC driver) lets your laptop plug into any outlet without redesigning the laptop. JDBC is that universal adapter standard."
  },
  conceptSteps: [
    {
      step: 1,
      title: "The Four-Layer Architecture",
      explanation: "JDBC has four layers: (1) Java Application issues SQL through the JDBC API, (2) JDBC API (java.sql.*) defines interfaces like Connection, Statement, ResultSet, (3) DriverManager routes to the right driver, (4) the JDBC Driver translates Java calls into database-specific wire protocol.",
      code: `/*
  JDBC Architecture (top to bottom):

  ┌─────────────────────────────────┐
  │        Java Application         │   Your code: business logic + SQL
  └──────────────┬──────────────────┘
                 │  uses
  ┌──────────────▼──────────────────┐
  │    JDBC API  (java.sql.*)       │   Interfaces: Connection, Statement,
  │                                 │   PreparedStatement, ResultSet, etc.
  └──────────────┬──────────────────┘
                 │  calls
  ┌──────────────▼──────────────────┐
  │        DriverManager            │   Routes getConnection() to correct driver
  └──────────────┬──────────────────┘
                 │  delegates
  ┌──────────────▼──────────────────┐
  │        JDBC Driver              │   Vendor-specific (MySQL Connector/J,
  │  (implements java.sql.Driver)   │   PostgreSQL JDBC Driver, H2 Driver…)
  └──────────────┬──────────────────┘
                 │  connects via TCP / native protocol
  ┌──────────────▼──────────────────┐
  │          Database               │   MySQL, PostgreSQL, Oracle, H2, SQLite…
  └─────────────────────────────────┘

  JDBC URL format:
    jdbc:<subprotocol>://<host>:<port>/<database>?<properties>

  Examples:
    jdbc:mysql://localhost:3306/mydb?useSSL=false
    jdbc:postgresql://db.host:5432/orders
    jdbc:h2:mem:testdb          (H2 in-memory)
    jdbc:h2:~/data/mydb         (H2 file-based)
    jdbc:sqlite:/path/to/db.sqlite
*/

// Minimal JDBC connection skeleton
import java.sql.*;

public class JdbcArchitectureDemo {
    public static void main(String[] args) throws SQLException {
        String url  = "jdbc:h2:mem:demo;DB_CLOSE_DELAY=-1";
        String user = "sa";
        String pass = "";

        // DriverManager is the entry point — it finds the right driver for the URL
        try (Connection conn = DriverManager.getConnection(url, user, pass)) {
            System.out.println("Connected! DB: " + conn.getMetaData().getDatabaseProductName());
            System.out.println("Driver:    " + conn.getMetaData().getDriverName());
            System.out.println("URL:       " + conn.getMetaData().getURL());
        }
        // Connection auto-closed by try-with-resources
    }
}`
    },
    {
      step: 2,
      title: "Key JDBC Classes and Interfaces",
      explanation: "The java.sql package defines the JDBC contract. Understanding the role of each class is essential before writing any database code.",
      code: `import java.sql.*;

/*
  Key JDBC types (all in java.sql):

  ── Interfaces (implemented by the driver) ──────────────────────────────────
  Connection          — represents a session with a database; creates statements
  Statement           — executes static SQL queries
  PreparedStatement   — precompiled parameterized SQL; extends Statement
  CallableStatement   — calls stored procedures; extends PreparedStatement
  ResultSet           — cursor over query results; row-by-row access
  DatabaseMetaData    — info about the DB (tables, columns, capabilities)
  ResultSetMetaData   — info about ResultSet columns (names, types, count)

  ── Classes ──────────────────────────────────────────────────────────────────
  DriverManager       — manages a list of drivers; creates Connections
  SQLException        — checked exception for all JDBC errors;
                        has SQLState, errorCode, next (chained exceptions)
  Types               — constants for SQL type codes (Types.VARCHAR = 12, etc.)

  ── JDBC URL patterns ──────────────────────────────────────────────────────
  MySQL:      jdbc:mysql://host:3306/dbname
  PostgreSQL: jdbc:postgresql://host:5432/dbname
  H2 memory:  jdbc:h2:mem:testdb
  H2 file:    jdbc:h2:~/mydb
  Oracle:     jdbc:oracle:thin:@host:1521:SID
  SQLite:     jdbc:sqlite:/path/to/file.db
*/

public class JdbcTypesDemo {
    static void printSQLException(SQLException e) {
        System.err.println("SQLState:   " + e.getSQLState());
        System.err.println("Error code: " + e.getErrorCode());
        System.err.println("Message:    " + e.getMessage());
        // Chained exceptions (e.g., multiple errors in a batch)
        Throwable t = e.getCause();
        if (t != null) System.err.println("Caused by: " + t);
    }

    public static void main(String[] args) {
        // Demonstrating SQLException fields
        try {
            throw new SQLException("Test error", "42000", 1064);
        } catch (SQLException e) {
            printSQLException(e);
        }
        System.out.println("Types.VARCHAR = " + Types.VARCHAR); // 12
        System.out.println("Types.INTEGER = " + Types.INTEGER); // 4
    }
}`
    },
    {
      step: 3,
      title: "DataSource vs DriverManager and Connection Pooling Concept",
      explanation: "DriverManager is simple but creates a new physical connection each time — expensive for web apps. DataSource (javax.sql.DataSource) is the production-grade alternative, supporting connection pooling. HikariCP is the industry-standard pool.",
      code: `import java.sql.*;
// javax.sql.DataSource — the production standard (shown conceptually)
// import com.zaxxer.hikari.HikariConfig;
// import com.zaxxer.hikari.HikariDataSource;

public class DataSourceVsDriverManager {

    // ── DriverManager approach — creates a new connection every call ──
    static Connection getViaDriverManager() throws SQLException {
        return DriverManager.getConnection(
            "jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1", "sa", "");
    }

    /*
    // ── DataSource approach with HikariCP (connection pool) ──
    static javax.sql.DataSource buildPool() {
        HikariConfig config = new HikariConfig();
        config.setJdbcUrl("jdbc:mysql://localhost:3306/mydb");
        config.setUsername("root");
        config.setPassword("secret");

        // Pool tuning
        config.setMaximumPoolSize(10);       // max 10 simultaneous connections
        config.setMinimumIdle(2);            // keep 2 connections warm
        config.setConnectionTimeout(30000);  // wait up to 30s for a connection
        config.setIdleTimeout(600000);       // retire idle connections after 10 min
        config.setMaxLifetime(1800000);      // replace connections after 30 min

        return new HikariDataSource(config);
    }
    */

    /*
    Connection Pooling Concept:
    ┌─────────────────────────────────────┐
    │           Connection Pool           │
    │   conn1 [IDLE]   conn2 [IN-USE]     │
    │   conn3 [IDLE]   conn4 [IDLE]       │
    └───────────────┬─────────────────────┘
                    │ borrow / return
              Application code

    1. App calls dataSource.getConnection() — borrows an existing connection
    2. App uses the connection (queries, updates)
    3. App calls connection.close() — returns to pool (NOT actually closed)
    4. Pool creates new physical connections if all are busy, up to maxPoolSize
    */

    public static void main(String[] args) throws SQLException {
        // Simple DriverManager demo
        try (Connection conn = getViaDriverManager()) {
            System.out.println("AutoCommit: " + conn.getAutoCommit()); // true by default
            System.out.println("Catalog:    " + conn.getCatalog());
            DatabaseMetaData meta = conn.getMetaData();
            System.out.println("DB:         " + meta.getDatabaseProductName());
            System.out.println("Version:    " + meta.getDatabaseProductVersion());
        }
    }
}`
    }
  ],
  keyTakeaways: [
    "JDBC separates your app from the database via a driver layer — swap the driver to change the DB.",
    "The core interfaces are Connection, Statement, PreparedStatement, ResultSet, and DatabaseMetaData.",
    "JDBC URLs follow the pattern jdbc:<subprotocol>://host:port/database.",
    "DriverManager is fine for demos; use a DataSource with a connection pool (HikariCP) in production.",
    "Connection, Statement, and ResultSet must all be closed — use try-with-resources."
  ],
  practiceQuestions: [
    mcq(
      "jdbc-architecture-mcq1",
      "Which JDBC interface represents a single session/connection to a database?",
      ["DriverManager", "Statement", "Connection", "ResultSet"],
      "Connection",
      "Connection represents an open session with a specific database. It is used to create Statement, PreparedStatement, and CallableStatement objects, and to manage transactions. DriverManager creates Connections; Statement executes SQL; ResultSet holds query results."
    ),
    mcq(
      "jdbc-architecture-mcq2",
      "What is the main advantage of a connection pool (DataSource) over plain DriverManager.getConnection()?",
      [
        "It automatically writes SQL for you",
        "It avoids the overhead of creating a new physical database connection for every request",
        "It stores query results in memory permanently",
        "It eliminates the need for a JDBC driver"
      ],
      "It avoids the overhead of creating a new physical database connection for every request",
      "Creating a physical TCP connection and authenticating with the database takes tens to hundreds of milliseconds. A pool maintains pre-built connections that are borrowed and returned, reducing latency to microseconds for high-throughput applications."
    ),
    coding(
      "jdbc-architecture-coding1",
      "Write a complete JDBC program that: (1) connects to H2 in-memory (jdbc:h2:mem:demo), (2) prints the database product name and driver name from DatabaseMetaData, (3) creates a table 'greeting' with a single VARCHAR column 'message', (4) inserts one row, (5) queries and prints it. Use try-with-resources throughout.",
      `import java.sql.*;

public class JdbcArchitecturePractice {
    public static void main(String[] args) {
        String url = "jdbc:h2:mem:demo;DB_CLOSE_DELAY=-1";
        // TODO: connect, print metadata, create table, insert, select
    }
}`,
      `import java.sql.*;

public class JdbcArchitecturePractice {
    public static void main(String[] args) throws SQLException {
        String url = "jdbc:h2:mem:demo;DB_CLOSE_DELAY=-1";

        try (Connection conn = DriverManager.getConnection(url, "sa", "")) {

            // 2. Print metadata
            DatabaseMetaData meta = conn.getMetaData();
            System.out.println("DB:     " + meta.getDatabaseProductName());
            System.out.println("Driver: " + meta.getDriverName());

            // 3. Create table
            try (Statement stmt = conn.createStatement()) {
                stmt.execute("CREATE TABLE greeting (message VARCHAR(100))");
            }

            // 4. Insert
            try (PreparedStatement ps = conn.prepareStatement(
                    "INSERT INTO greeting(message) VALUES(?)")) {
                ps.setString(1, "Hello, JDBC!");
                ps.executeUpdate();
            }

            // 5. Query and print
            try (Statement stmt = conn.createStatement();
                 ResultSet rs   = stmt.executeQuery("SELECT message FROM greeting")) {
                while (rs.next()) {
                    System.out.println("Row: " + rs.getString("message"));
                }
            }
        }
        // Output:
        // DB:     H2
        // Driver: H2 JDBC Driver
        // Row: Hello, JDBC!
    }
}`
    )
  ]
};

// ─── 11. JDBC DRIVERS ─────────────────────────────────────────────────────────
const TOPIC_JDBC_DRIVERS = {
  id: "jdbc-drivers",
  title: "JDBC Drivers",
  courseId: "java-core",
  section: "jdbc",
  prev: "jdbc-architecture",
  next: "jdbc-connectivity",
  introduction: "A JDBC driver is the vendor-supplied implementation of the java.sql.Driver interface that translates generic JDBC calls into the database's native protocol. Understanding driver types helps you make the right choice for performance, portability, and deployment.",
  realWorldAnalogy: {
    title: "Language Interpreter",
    body: "A Type-4 driver is like a native speaker — they speak the database's language directly with no translation overhead. Earlier driver types needed extra interpreters (ODBC bridges, middleware servers) that added latency and complexity. Modern Java always uses Type 4."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Driver Types 1–3 (Legacy)",
      explanation: "The four JDBC driver types define how the driver connects to the database. Types 1-3 are mostly obsolete but appear in exam questions and legacy systems.",
      code: `/*
  ── Type 1: JDBC-ODBC Bridge ────────────────────────────────────────────────
  - Translates JDBC calls to ODBC (Open Database Connectivity) calls
  - Requires ODBC driver installed on every client machine
  - Platform-dependent (Windows only in practice)
  - Removed from Java 8+ standard library
  - Performance: worst (two translation layers)
  - Status: OBSOLETE

  ── Type 2: Native-API Driver ───────────────────────────────────────────────
  - Converts JDBC calls to vendor-specific native client library calls
  - Requires native library installed on every client machine
  - Partially Java, partially native code
  - Example: Oracle OCI (Oracle Call Interface) driver
  - Platform-dependent
  - Status: RARE (used in specific Oracle deployments)

  ── Type 3: Network Protocol Driver (Middleware) ────────────────────────────
  - Pure Java driver that communicates with a middleware server
  - Middleware translates to database-specific protocol
  - Client is database-independent; server-side translation happens in middleware
  - Adds an extra network hop
  - Example: Weblogic RMI driver (historical)
  - Status: RARE / NICHE

  Comparison Table:
  Type | Pure Java | Platform Dep. | Direct to DB | Status
  ─────┼───────────┼───────────────┼──────────────┼─────────
    1  |    No     |     Yes       |     No       | Obsolete
    2  |  Partial  |     Yes       |     Yes      | Rare
    3  |    Yes    |     No        |     No       | Rare
    4  |    Yes    |     No        |     Yes      | Standard ✓
*/
public class DriverTypesInfo {
    // This class is informational — no runtime code for Types 1-3
    // Type 4 demo follows in the next step
}`
    },
    {
      step: 2,
      title: "Type 4 Drivers — The Modern Standard",
      explanation: "Type 4 (Thin / Pure Java) drivers are entirely written in Java, communicate directly with the database over TCP/IP using the database's native protocol, require no native libraries, and are the only type used in modern development. They are distributed as plain .jar files.",
      code: `/*
  ── Type 4: Thin / Pure Java Driver ────────────────────────────────────────
  - 100% Java, no native libraries
  - Communicates directly with the database using its native wire protocol
  - Platform independent — runs on any JVM
  - Distributed as a single .jar file
  - Best performance after connection establishment
  - Status: STANDARD — use this for all new projects

  Popular Type 4 drivers:
  ┌────────────────┬──────────────────────────┬─────────────────────────────┐
  │ Database       │ Artifact (Maven)         │ Driver class                │
  ├────────────────┼──────────────────────────┼─────────────────────────────┤
  │ MySQL          │ mysql:mysql-connector-j  │ com.mysql.cj.jdbc.Driver    │
  │ PostgreSQL     │ org.postgresql:postgresql│ org.postgresql.Driver       │
  │ H2 (embedded)  │ com.h2database:h2        │ org.h2.Driver               │
  │ SQLite         │ org.xerial:sqlite-jdbc   │ org.sqlite.JDBC             │
  │ Oracle         │ com.oracle.database.jdbc │ oracle.jdbc.OracleDriver    │
  └────────────────┴──────────────────────────┴─────────────────────────────┘

  Maven dependency example (H2 — zero-install, perfect for learning):
    <dependency>
        <groupId>com.h2database</groupId>
        <artifactId>h2</artifactId>
        <version>2.2.224</version>
    </dependency>

  Gradle:
    implementation 'com.h2database:h2:2.2.224'
*/

import java.sql.*;

public class Type4DriverDemo {
    public static void main(String[] args) throws SQLException {
        // H2 is a Type 4 driver included in h2.jar — no install needed
        String url = "jdbc:h2:mem:type4demo;DB_CLOSE_DELAY=-1";
        try (Connection conn = DriverManager.getConnection(url, "sa", "")) {
            DatabaseMetaData meta = conn.getMetaData();
            System.out.println("Driver name:    " + meta.getDriverName());
            System.out.println("Driver version: " + meta.getDriverVersion());
            System.out.println("JDBC major:     " + meta.getJDBCMajorVersion());
            System.out.println("JDBC minor:     " + meta.getJDBCMinorVersion());
        }
    }
}`
    },
    {
      step: 3,
      title: "Driver Registration — SPI Auto-Registration and Class.forName",
      explanation: "Since Java 6, JDBC drivers self-register via the Service Provider Interface (SPI): the driver jar contains META-INF/services/java.sql.Driver listing the driver class. DriverManager loads it automatically when the jar is on the classpath. Class.forName is only needed for legacy drivers.",
      code: `import java.sql.*;
import java.util.Enumeration;

public class DriverRegistrationDemo {

    public static void main(String[] args) throws Exception {

        /*
          Auto-registration (Java 6+ SPI — recommended):
          ─────────────────────────────────────────────
          The driver jar includes the file:
            META-INF/services/java.sql.Driver
          containing one line:
            com.mysql.cj.jdbc.Driver

          When the jar is on the classpath, the JVM's ServiceLoader
          finds and instantiates the driver class automatically.
          No code needed — just add the jar and call DriverManager.getConnection().
        */

        // Trigger auto-loading by attempting a connection (SPI kicks in)
        try (Connection conn = DriverManager.getConnection(
                "jdbc:h2:mem:spi_demo;DB_CLOSE_DELAY=-1", "sa", "")) {
            System.out.println("Connected via SPI auto-registration");
        }

        // List all currently registered drivers
        System.out.println("Registered drivers:");
        Enumeration<Driver> drivers = DriverManager.getDrivers();
        while (drivers.hasMoreElements()) {
            Driver d = drivers.nextElement();
            System.out.println("  " + d.getClass().getName() +
                               " (JDBC " + d.getMajorVersion() + "." + d.getMinorVersion() + ")");
        }

        /*
          Legacy Class.forName approach (pre-Java 6 or non-SPI drivers):
          ───────────────────────────────────────────────────────────────
          Class.forName("com.mysql.cj.jdbc.Driver");
          // Forces classloading → static initializer runs → driver registers itself
          // with DriverManager via DriverManager.registerDriver(new Driver())

          You still see this in old tutorials but it is unnecessary
          with modern drivers and Java 6+.
        */

        // Deregister a driver (useful in tests or container shutdown)
        Driver h2 = DriverManager.getDriver("jdbc:h2:");
        DriverManager.deregisterDriver(h2);
        System.out.println("H2 driver deregistered");
    }
}`
    }
  ],
  keyTakeaways: [
    "Type 4 (Pure Java) drivers are the standard — 100% Java, no native libraries, single .jar.",
    "Types 1 and 2 are obsolete; Type 3 is rare; always use Type 4 for new projects.",
    "Java 6+ SPI auto-registration: just add the driver jar to the classpath — no Class.forName needed.",
    "Class.forName(driverClass) is a legacy pattern still seen in old code and tutorials.",
    "Popular drivers: mysql-connector-j (MySQL), postgresql (PostgreSQL), h2 (H2), sqlite-jdbc (SQLite)."
  ],
  practiceQuestions: [
    mcq(
      "jdbc-drivers-mcq1",
      "Which JDBC driver type communicates directly with the database using its native wire protocol and is written entirely in Java?",
      ["Type 1 (JDBC-ODBC Bridge)", "Type 2 (Native-API)", "Type 3 (Network Protocol)", "Type 4 (Pure Java / Thin)"],
      "Type 4 (Pure Java / Thin)",
      "Type 4 drivers are 100% Java, communicate directly with the database over TCP/IP using the database vendor's native protocol, require no native libraries, and are distributed as a single .jar. They are the standard choice for all modern Java database applications."
    ),
    mcq(
      "jdbc-drivers-mcq2",
      "In Java 6+, how does a JDBC driver automatically register itself with DriverManager?",
      [
        "The developer calls DriverManager.registerDriver() in a static block",
        "Class.forName() is called automatically at JVM startup for all jars",
        "The driver jar includes META-INF/services/java.sql.Driver listing the driver class, and ServiceLoader loads it",
        "The JDBC specification requires every driver to implement a main() method"
      ],
      "The driver jar includes META-INF/services/java.sql.Driver listing the driver class, and ServiceLoader loads it",
      "Java's Service Provider Interface (SPI) mechanism uses ServiceLoader to find and instantiate service providers. A JDBC driver jar that includes META-INF/services/java.sql.Driver with its class name is automatically discovered and loaded when the jar is on the classpath."
    ),
    coding(
      "jdbc-drivers-coding1",
      "Write a utility method printDriverInfo() that lists all JDBC drivers currently registered with DriverManager, printing each driver's class name, major version, and minor version. Then call it after establishing an H2 in-memory connection.",
      `import java.sql.*;
import java.util.Enumeration;

public class DriverInfoPrinter {
    static void printDriverInfo() {
        // TODO: iterate DriverManager.getDrivers() and print each
    }

    public static void main(String[] args) throws SQLException {
        // TODO: open H2 connection to trigger auto-registration
        // TODO: call printDriverInfo()
    }
}`,
      `import java.sql.*;
import java.util.Enumeration;

public class DriverInfoPrinter {
    static void printDriverInfo() {
        System.out.println("Registered JDBC Drivers:");
        Enumeration<Driver> drivers = DriverManager.getDrivers();
        int count = 0;
        while (drivers.hasMoreElements()) {
            Driver d = drivers.nextElement();
            System.out.printf("  [%d] %s  (JDBC %d.%d)%n",
                ++count,
                d.getClass().getName(),
                d.getMajorVersion(),
                d.getMinorVersion());
        }
        if (count == 0) System.out.println("  (none registered)");
    }

    public static void main(String[] args) throws SQLException {
        // Opening a connection triggers SPI auto-registration of H2 driver
        try (Connection conn = DriverManager.getConnection(
                "jdbc:h2:mem:drivertest;DB_CLOSE_DELAY=-1", "sa", "")) {
            System.out.println("Connected to: " +
                conn.getMetaData().getDatabaseProductName());
        }
        printDriverInfo();
        // Output:
        // Connected to: H2
        // Registered JDBC Drivers:
        //   [1] org.h2.Driver  (JDBC 4.2)
    }
}`
    )
  ]
};

// ─── 12. DATABASE CONNECTIVITY ────────────────────────────────────────────────
const TOPIC_JDBC_CONNECTIVITY = {
  id: "jdbc-connectivity",
  title: "Database Connectivity",
  courseId: "java-core",
  section: "jdbc",
  prev: "jdbc-drivers",
  next: "jdbc-statement",
  introduction: "Database connectivity is the practical foundation of JDBC: opening a connection, executing basic SQL, and releasing resources correctly. Getting these fundamentals right prevents connection leaks, ensures data consistency, and avoids the most common JDBC runtime errors.",
  realWorldAnalogy: {
    title: "Phone Call to a Database",
    body: "You dial the database's number (URL), provide your credentials, and a call is established (Connection). You speak SQL commands (queries/updates), the database responds. When done, you hang up (close the connection). Just as leaving a call open wastes the phone line, an unclosed Connection wastes server resources."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Opening a Connection — DriverManager.getConnection()",
      explanation: "DriverManager.getConnection(url, user, password) returns a Connection object. The default state is autoCommit=true (each statement is committed immediately). Always use try-with-resources to guarantee the Connection is closed even if an exception occurs.",
      code: `import java.sql.*;

public class ConnectionBasics {
    public static void main(String[] args) throws SQLException {

        // ── Three overloads of getConnection ──
        // 1. URL only (credentials embedded in URL or no auth)
        // Connection c1 = DriverManager.getConnection("jdbc:h2:mem:test;DB_CLOSE_DELAY=-1");

        // 2. URL + user + password (most common)
        String url  = "jdbc:h2:mem:conn_demo;DB_CLOSE_DELAY=-1";
        String user = "sa";
        String pass = "";

        // 3. URL + Properties
        // java.util.Properties props = new java.util.Properties();
        // props.setProperty("user", "sa");
        // props.setProperty("password", "");
        // Connection c3 = DriverManager.getConnection(url, props);

        // try-with-resources — connection is closed automatically
        try (Connection conn = DriverManager.getConnection(url, user, pass)) {

            System.out.println("Connected: " + conn.getMetaData().getDatabaseProductName());
            System.out.println("AutoCommit: " + conn.getAutoCommit()); // true by default

            // Change autoCommit for transactional control
            conn.setAutoCommit(false);
            System.out.println("AutoCommit after setAutoCommit(false): " + conn.getAutoCommit());

            // Connection properties
            System.out.println("Catalog:   " + conn.getCatalog());
            System.out.println("Schema:    " + conn.getSchema());
            System.out.println("Read-only: " + conn.isReadOnly());

            conn.setAutoCommit(true); // restore before close
        }
        // Connection is closed here — no need for finally block
    }
}`
    },
    {
      step: 2,
      title: "Full CRUD Example with H2 In-Memory Database",
      explanation: "H2 is an embedded Java database — no installation needed. It's perfect for learning and unit testing. This example shows a complete create-table, insert, select cycle using try-with-resources throughout.",
      code: `import java.sql.*;

public class H2CrudDemo {
    static final String URL = "jdbc:h2:mem:employees;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection(URL, "sa", "")) {

            // ── Create table ──
            try (Statement stmt = conn.createStatement()) {
                stmt.execute("""
                    CREATE TABLE employee (
                        id      INT          PRIMARY KEY AUTO_INCREMENT,
                        name    VARCHAR(100) NOT NULL,
                        dept    VARCHAR(50),
                        salary  DOUBLE
                    )
                """);
                System.out.println("Table created");
            }

            // ── Insert rows ──
            String insertSql = "INSERT INTO employee(name, dept, salary) VALUES(?,?,?)";
            try (PreparedStatement ps = conn.prepareStatement(insertSql)) {
                Object[][] data = {
                    {"Alice", "Engineering", 95000.0},
                    {"Bob",   "Marketing",   72000.0},
                    {"Carol", "Engineering", 88000.0}
                };
                for (Object[] row : data) {
                    ps.setString(1, (String)  row[0]);
                    ps.setString(2, (String)  row[1]);
                    ps.setDouble(3, (Double)  row[2]);
                    ps.executeUpdate();
                }
                System.out.println("3 rows inserted");
            }

            // ── Select all ──
            try (Statement stmt = conn.createStatement();
                 ResultSet rs   = stmt.executeQuery(
                     "SELECT id, name, dept, salary FROM employee ORDER BY salary DESC")) {
                System.out.println("id | name  | dept        | salary");
                System.out.println("---+-------+-------------+--------");
                while (rs.next()) {
                    System.out.printf("%2d | %-5s | %-11s | %.0f%n",
                        rs.getInt("id"),
                        rs.getString("name"),
                        rs.getString("dept"),
                        rs.getDouble("salary"));
                }
            }
        }
    }
}`
    },
    {
      step: 3,
      title: "Common Connection Errors, Properties, and Transaction Isolation",
      explanation: "Understanding connection errors saves debugging time. Connection properties (passed via URL or Properties object) configure behaviour like SSL and timeouts. Transaction isolation levels control how concurrent transactions see each other's changes.",
      code: `import java.sql.*;

public class ConnectionAdvanced {
    public static void main(String[] args) {

        // ── Common connection errors ──
        // 1. Wrong URL / missing driver
        try {
            DriverManager.getConnection("jdbc:nonexistent://host/db", "u", "p");
        } catch (SQLException e) {
            System.out.println("Missing driver: " + e.getMessage());
        }

        // 2. Wrong credentials (H2 demo — wrong password)
        try {
            DriverManager.getConnection("jdbc:h2:mem:test2;DB_CLOSE_DELAY=-1", "sa", "wrong");
        } catch (SQLException e) {
            System.out.println("Auth error SQLState: " + e.getSQLState());
        }

        // ── Transaction isolation levels ──
        /*
          TRANSACTION_NONE            (0) — transactions not supported
          TRANSACTION_READ_UNCOMMITTED(1) — dirty reads allowed
          TRANSACTION_READ_COMMITTED  (2) — no dirty reads (most DBs default)
          TRANSACTION_REPEATABLE_READ (4) — no dirty or non-repeatable reads (MySQL InnoDB default)
          TRANSACTION_SERIALIZABLE    (8) — full isolation; slowest
        */
        try (Connection conn = DriverManager.getConnection(
                "jdbc:h2:mem:isolation;DB_CLOSE_DELAY=-1", "sa", "")) {

            System.out.println("Default isolation: " + conn.getTransactionIsolation());
            // H2 default: 2 (READ_COMMITTED)

            conn.setTransactionIsolation(Connection.TRANSACTION_SERIALIZABLE);
            System.out.println("After set: " + conn.getTransactionIsolation()); // 8

            // ── Connection URL properties ──
            // MySQL example (conceptual — not executed here):
            // jdbc:mysql://host:3306/db
            //   ?useSSL=true
            //   &requireSSL=true
            //   &connectTimeout=5000
            //   &socketTimeout=30000
            //   &autoReconnect=true
            //   &serverTimezone=UTC

            System.out.println("Connection is valid: " + conn.isValid(2)); // timeout 2s
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}`
    }
  ],
  keyTakeaways: [
    "DriverManager.getConnection(url, user, password) is the standard way to open a connection.",
    "Default autoCommit=true means every statement is immediately committed.",
    "Always use try-with-resources for Connection, Statement, and ResultSet to prevent resource leaks.",
    "H2 (jdbc:h2:mem:name) is an embedded in-memory database ideal for learning and testing.",
    "Transaction isolation levels (READ_COMMITTED, REPEATABLE_READ, SERIALIZABLE) control concurrent data visibility."
  ],
  practiceQuestions: [
    mcq(
      "jdbc-connectivity-mcq1",
      "What is the default autoCommit setting when a JDBC Connection is opened?",
      ["false — you must call commit() for every statement", "true — every statement is committed immediately", "Depends on the database vendor", "Depends on the isolation level"],
      "true — every statement is committed immediately",
      "JDBC connections start with autoCommit=true by default. In this mode each executeUpdate() or executeQuery() is wrapped in its own implicit transaction that is committed before the method returns. Set autoCommit(false) to manage transactions manually."
    ),
    mcq(
      "jdbc-connectivity-mcq2",
      "Which transaction isolation level prevents dirty reads but allows non-repeatable reads?",
      ["TRANSACTION_READ_UNCOMMITTED", "TRANSACTION_READ_COMMITTED", "TRANSACTION_REPEATABLE_READ", "TRANSACTION_SERIALIZABLE"],
      "TRANSACTION_READ_COMMITTED",
      "READ_COMMITTED (level 2) prevents dirty reads (you cannot read uncommitted data from other transactions) but allows non-repeatable reads (a second read of the same row within a transaction can return different data if another transaction committed between the two reads)."
    ),
    coding(
      "jdbc-connectivity-coding1",
      "Write a program that: (1) opens an H2 in-memory connection with autoCommit disabled, (2) creates a 'product' table (id INT PK, name VARCHAR, price DOUBLE), (3) inserts two rows in one transaction and commits, (4) deliberately causes an error (insert a duplicate primary key), catches the SQLException, and rolls back, (5) queries and prints the final rows to confirm only the committed rows exist.",
      `import java.sql.*;

public class TransactionDemo {
    static final String URL = "jdbc:h2:mem:txdemo;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        // TODO: manual transaction with commit and rollback
    }
}`,
      `import java.sql.*;

public class TransactionDemo {
    static final String URL = "jdbc:h2:mem:txdemo;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection(URL, "sa", "")) {
            conn.setAutoCommit(false); // disable auto-commit

            // 2. Create table
            try (Statement s = conn.createStatement()) {
                s.execute("CREATE TABLE product(id INT PRIMARY KEY, name VARCHAR(50), price DOUBLE)");
            }
            conn.commit(); // commit DDL

            // 3. Insert two rows and commit
            try (PreparedStatement ps = conn.prepareStatement(
                    "INSERT INTO product VALUES(?,?,?)")) {
                ps.setInt(1, 1); ps.setString(2, "Pen");    ps.setDouble(3, 1.99); ps.executeUpdate();
                ps.setInt(1, 2); ps.setString(2, "Pencil"); ps.setDouble(3, 0.99); ps.executeUpdate();
                conn.commit();
                System.out.println("Committed 2 rows");
            }

            // 4. Attempt duplicate — triggers rollback
            try (PreparedStatement ps = conn.prepareStatement(
                    "INSERT INTO product VALUES(?,?,?)")) {
                ps.setInt(1, 1); ps.setString(2, "Duplicate"); ps.setDouble(3, 9.99);
                ps.executeUpdate(); // will throw — id=1 already exists
                conn.commit();
            } catch (SQLException e) {
                System.out.println("Error: " + e.getMessage().split("\\n")[0]);
                conn.rollback();
                System.out.println("Rolled back");
            }

            // 5. Query final state
            try (Statement s = conn.createStatement();
                 ResultSet rs = s.executeQuery("SELECT id, name, price FROM product")) {
                System.out.println("Final rows:");
                while (rs.next()) {
                    System.out.printf("  %d | %-7s | %.2f%n",
                        rs.getInt(1), rs.getString(2), rs.getDouble(3));
                }
                // Final rows:
                //   1 | Pen     | 1.99
                //   2 | Pencil  | 0.99
            }
        }
    }
}`
    )
  ]
};

// ─── 13. STATEMENT AND PREPAREDSTATEMENT ──────────────────────────────────────
const TOPIC_JDBC_STATEMENT = {
  id: "jdbc-statement",
  title: "Statement and PreparedStatement",
  courseId: "java-core",
  section: "jdbc",
  prev: "jdbc-connectivity",
  next: "jdbc-resultset",
  introduction: "Statement and PreparedStatement are the two main ways to execute SQL in JDBC. PreparedStatement is almost always preferred: it prevents SQL injection, allows the database to cache the execution plan, and is cleaner to write for parameterised queries.",
  realWorldAnalogy: {
    title: "Template Contract",
    body: "A Statement is like handwriting each contract from scratch every time — error-prone and slow. A PreparedStatement is a pre-printed template with blank fields (?) you fill in. The template is checked and approved once; you just fill in the blanks for each use. Faster, safer, and consistent."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Statement — executeQuery, executeUpdate, and the SQL Injection Risk",
      explanation: "Statement is created via conn.createStatement(). Use executeQuery() for SELECT (returns ResultSet), executeUpdate() for INSERT/UPDATE/DELETE (returns row count), and execute() when you don't know the type. Never concatenate user input into SQL — it opens SQL injection attacks.",
      code: `import java.sql.*;

public class StatementDemo {
    static final String URL = "jdbc:h2:mem:stmtdemo;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection(URL, "sa", "")) {

            // Setup
            try (Statement s = conn.createStatement()) {
                s.execute("CREATE TABLE user(id INT PRIMARY KEY, username VARCHAR(50), role VARCHAR(20))");
                s.executeUpdate("INSERT INTO user VALUES(1,'alice','ADMIN')");
                s.executeUpdate("INSERT INTO user VALUES(2,'bob','USER')");
                s.executeUpdate("INSERT INTO user VALUES(3,'carol','USER')");
            }

            // executeQuery — returns ResultSet
            try (Statement s = conn.createStatement();
                 ResultSet rs = s.executeQuery("SELECT * FROM user WHERE role='USER'")) {
                while (rs.next()) {
                    System.out.println(rs.getInt("id") + " - " + rs.getString("username"));
                }
            }

            // executeUpdate — returns int (rows affected)
            try (Statement s = conn.createStatement()) {
                int rows = s.executeUpdate("UPDATE user SET role='MODERATOR' WHERE id=2");
                System.out.println("Updated rows: " + rows); // 1
            }

            // ── SQL INJECTION RISK with Statement ──
            // BAD: never do this!
            String userInput = "' OR '1'='1";  // attacker-controlled
            // String sql = "SELECT * FROM user WHERE username='" + userInput + "'";
            // This would return ALL rows — injected condition is always true
            // With Statement, the injected SQL executes unchanged.

            System.out.println("Statement demo complete");
        }
    }
}`
    },
    {
      step: 2,
      title: "PreparedStatement — Parameterised SQL, Type Safety, and Performance",
      explanation: "PreparedStatement precompiles the SQL with ? placeholders. Parameters are set via typed setter methods. The ? are never interpreted as SQL, making injection impossible. The database parses the query once and caches the plan.",
      code: `import java.sql.*;

public class PreparedStatementDemo {
    static final String URL = "jdbc:h2:mem:psdemo;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection(URL, "sa", "")) {

            // Setup
            try (Statement s = conn.createStatement()) {
                s.execute("CREATE TABLE product(id INT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(100), price DOUBLE, stock INT)");
            }

            // ── INSERT with PreparedStatement ──
            String insertSql = "INSERT INTO product(name, price, stock) VALUES(?,?,?)";
            try (PreparedStatement ps = conn.prepareStatement(insertSql,
                    Statement.RETURN_GENERATED_KEYS)) {  // request auto-generated key

                ps.setString(1, "Laptop");
                ps.setDouble(2, 999.99);
                ps.setInt(3, 50);
                ps.executeUpdate();

                // Retrieve auto-generated key
                try (ResultSet keys = ps.getGeneratedKeys()) {
                    if (keys.next()) System.out.println("Generated ID: " + keys.getInt(1));
                }
            }

            // ── SELECT with PreparedStatement ──
            String selectSql = "SELECT id, name, price FROM product WHERE price < ?";
            try (PreparedStatement ps = conn.prepareStatement(selectSql)) {
                ps.setDouble(1, 1000.0);      // 1-based index
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        System.out.printf("%d | %-10s | %.2f%n",
                            rs.getInt("id"), rs.getString("name"), rs.getDouble("price"));
                    }
                }
            }

            // ── NULL handling ──
            String insertNull = "INSERT INTO product(name, price, stock) VALUES(?,?,?)";
            try (PreparedStatement ps = conn.prepareStatement(insertNull)) {
                ps.setString(1, "Unknown");
                ps.setNull(2, Types.DOUBLE);  // explicit NULL
                ps.setInt(3, 0);
                ps.executeUpdate();
                System.out.println("Inserted row with NULL price");
            }

            // ── Injection prevention demo ──
            String attackInput = "'; DROP TABLE product; --";
            String safeSql = "SELECT * FROM product WHERE name = ?";
            try (PreparedStatement ps = conn.prepareStatement(safeSql)) {
                ps.setString(1, attackInput);  // treated as a literal string, NOT SQL
                try (ResultSet rs = ps.executeQuery()) {
                    System.out.println("Injection attempt safely blocked, rows: "
                        + (rs.next() ? "found" : "none"));
                }
            }
        }
    }
}`
    },
    {
      step: 3,
      title: "CallableStatement and Batch Processing",
      explanation: "CallableStatement calls stored procedures using the {call proc(?,?)} syntax. Batch processing (addBatch/executeBatch) groups multiple statements into one round-trip to the database, dramatically improving performance for bulk inserts or updates.",
      code: `import java.sql.*;

public class CallableAndBatch {
    static final String URL = "jdbc:h2:mem:batchdemo;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection(URL, "sa", "")) {

            // ── Setup ──
            try (Statement s = conn.createStatement()) {
                s.execute("CREATE TABLE log(id INT AUTO_INCREMENT PRIMARY KEY, msg VARCHAR(200))");

                // H2 stored procedure (alias for Java method)
                s.execute("""
                    CREATE ALIAS IF NOT EXISTS ADD_LOG FOR
                    "java.lang.String.valueOf"
                """);
            }

            // ── Batch INSERT with PreparedStatement ──
            String insertSql = "INSERT INTO log(msg) VALUES(?)";
            conn.setAutoCommit(false);

            try (PreparedStatement ps = conn.prepareStatement(insertSql)) {
                for (int i = 1; i <= 1000; i++) {
                    ps.setString(1, "Log entry #" + i);
                    ps.addBatch();               // stage the statement
                    if (i % 100 == 0) {
                        int[] counts = ps.executeBatch(); // send 100 at a time
                        System.out.println("Batch " + (i/100) + " executed: " + counts.length + " rows");
                    }
                }
                conn.commit();
            }

            // Verify total count
            try (Statement s = conn.createStatement();
                 ResultSet rs = s.executeQuery("SELECT COUNT(*) FROM log")) {
                rs.next();
                System.out.println("Total log entries: " + rs.getLong(1)); // 1000
            }

            // ── CallableStatement (conceptual — stored procedure syntax) ──
            /*
              For a real stored procedure:
                {call procedure_name(?, ?)}     -- IN/OUT parameters
                {? = call function_name(?)}     -- function with return value

              Example with MySQL:
                try (CallableStatement cs = conn.prepareCall("{call get_user_by_id(?)}")) {
                    cs.setInt(1, 42);           // IN parameter
                    try (ResultSet rs = cs.executeQuery()) {
                        while (rs.next()) {
                            System.out.println(rs.getString("name"));
                        }
                    }
                }

              OUT parameter example:
                try (CallableStatement cs = conn.prepareCall("{call count_orders(?,?)}")) {
                    cs.setString(1, "PENDING");     // IN
                    cs.registerOutParameter(2, Types.INTEGER); // OUT
                    cs.execute();
                    int count = cs.getInt(2);       // read OUT parameter
                }
            */
            System.out.println("Batch and callable demo complete");
        }
    }
}`
    }
  ],
  keyTakeaways: [
    "Never concatenate user input into SQL with Statement — always use PreparedStatement for user-supplied values.",
    "PreparedStatement uses ? placeholders set via setString/setInt/setDouble/setNull (1-based index).",
    "PreparedStatement prevents SQL injection by treating parameters as data, never as SQL.",
    "Batch processing (addBatch/executeBatch) reduces round-trips and dramatically speeds up bulk operations.",
    "CallableStatement uses {call proc(?,?)} syntax for stored procedures and supports OUT parameters."
  ],
  practiceQuestions: [
    mcq(
      "jdbc-statement-mcq1",
      "Why is PreparedStatement preferred over Statement for user-input queries?",
      [
        "PreparedStatement is faster to create than Statement",
        "PreparedStatement prevents SQL injection by treating parameters as literals, not SQL",
        "PreparedStatement automatically commits transactions",
        "Statement cannot execute SELECT queries"
      ],
      "PreparedStatement prevents SQL injection by treating parameters as literals, not SQL",
      "PreparedStatement separates SQL structure (the template) from data (the ? parameters). The database parses the template once and parameters are always treated as data values, so malicious SQL embedded in a parameter cannot alter the query structure."
    ),
    mcq(
      "jdbc-statement-mcq2",
      "What does executeBatch() return?",
      [
        "A ResultSet containing all affected rows",
        "A boolean indicating whether all batched statements succeeded",
        "An int[] where each element is the update count for the corresponding batched statement",
        "The total number of rows affected across all batched statements"
      ],
      "An int[] where each element is the update count for the corresponding batched statement",
      "executeBatch() returns int[] where index i contains the update count for the i-th addBatch() call. The value may be Statement.SUCCESS_NO_INFO (-2) if the driver cannot determine the count per statement, or Statement.EXECUTE_FAILED (-3) for a failure."
    ),
    coding(
      "jdbc-statement-coding1",
      "Using an H2 in-memory database, demonstrate the SQL injection vulnerability with Statement, then show how PreparedStatement neutralises the same attack. Print a clear 'VULNERABLE' / 'SAFE' indicator for each attempt.",
      `import java.sql.*;

public class InjectionDemo {
    static final String URL = "jdbc:h2:mem:injection;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        // TODO: create users table, insert two rows
        // TODO: simulate login with Statement using injected input
        // TODO: simulate same login with PreparedStatement
    }
}`,
      `import java.sql.*;

public class InjectionDemo {
    static final String URL = "jdbc:h2:mem:injection;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection(URL, "sa", "")) {

            // Setup
            try (Statement s = conn.createStatement()) {
                s.execute("CREATE TABLE users(id INT PRIMARY KEY, username VARCHAR(50), password VARCHAR(50))");
                s.executeUpdate("INSERT INTO users VALUES(1,'alice','secret123')");
                s.executeUpdate("INSERT INTO users VALUES(2,'bob','pass456')");
            }

            String attackUser = "' OR '1'='1";
            String attackPass = "anything";

            // ── VULNERABLE: Statement with string concatenation ──
            String vulnSql = "SELECT * FROM users WHERE username='" + attackUser
                           + "' AND password='" + attackPass + "'";
            try (Statement s = conn.createStatement();
                 ResultSet rs = s.executeQuery(vulnSql)) {
                int count = 0;
                while (rs.next()) count++;
                System.out.println("VULNERABLE — rows returned: " + count
                    + " (attacker logged in as " + count + " users!)");
            }

            // ── SAFE: PreparedStatement ──
            String safeSql = "SELECT * FROM users WHERE username=? AND password=?";
            try (PreparedStatement ps = conn.prepareStatement(safeSql)) {
                ps.setString(1, attackUser);
                ps.setString(2, attackPass);
                try (ResultSet rs = ps.executeQuery()) {
                    int count = 0;
                    while (rs.next()) count++;
                    System.out.println("SAFE — rows returned: " + count
                        + " (attack neutralised)");
                }
            }
            // Output:
            // VULNERABLE — rows returned: 2 (attacker logged in as 2 users!)
            // SAFE — rows returned: 0 (attack neutralised)
        }
    }
}`
    )
  ]
};

// ─── 14. RESULTSET ────────────────────────────────────────────────────────────
const TOPIC_JDBC_RESULTSET = {
  id: "jdbc-resultset",
  title: "ResultSet",
  courseId: "java-core",
  section: "jdbc",
  prev: "jdbc-statement",
  next: "heap-stack",
  introduction: "ResultSet is the JDBC interface that represents the rows returned by a SELECT query. It acts as a cursor that starts before the first row and moves forward (or in any direction for scrollable result sets). Understanding how to iterate, read, and type-safely extract data from a ResultSet is essential for every JDBC program.",
  realWorldAnalogy: {
    title: "Spreadsheet Cursor",
    body: "Imagine a cursor in a spreadsheet that starts above row 1. You call next() to move it down one row. Once on a row, you call getCell('ColumnName') to read a specific cell. When next() returns false, you have gone past the last row. The spreadsheet itself (the data) does not move — only the cursor does."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Iterating ResultSet — next(), Column Access by Name and Index",
      explanation: "next() advances the cursor and returns false when there are no more rows. Columns can be accessed by 1-based index (getInt(1)) or by name (getInt('id')). By-name access is more readable and tolerant of SELECT column reordering.",
      code: `import java.sql.*;

public class ResultSetBasics {
    static final String URL = "jdbc:h2:mem:rsdemo;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection(URL, "sa", "")) {

            // Setup
            try (Statement s = conn.createStatement()) {
                s.execute("""
                    CREATE TABLE book(
                        id       INT PRIMARY KEY AUTO_INCREMENT,
                        title    VARCHAR(100),
                        author   VARCHAR(100),
                        price    DOUBLE,
                        in_stock BOOLEAN
                    )
                """);
                s.execute("INSERT INTO book(title, author, price, in_stock) VALUES('Clean Code','Robert Martin',35.99,TRUE)");
                s.execute("INSERT INTO book(title, author, price, in_stock) VALUES('Effective Java','Joshua Bloch',45.00,TRUE)");
                s.execute("INSERT INTO book(title, author, price, in_stock) VALUES('Refactoring','Martin Fowler',42.50,FALSE)");
            }

            // ── Iterate with column names (preferred) ──
            try (Statement s = conn.createStatement();
                 ResultSet rs = s.executeQuery("SELECT * FROM book")) {

                System.out.println("id | title                  | author          | price  | stock");
                System.out.println("---+------------------------+-----------------+--------+------");

                while (rs.next()) {
                    // By column name — readable and order-independent
                    int     id      = rs.getInt("id");
                    String  title   = rs.getString("title");
                    String  author  = rs.getString("author");
                    double  price   = rs.getDouble("price");
                    boolean inStock = rs.getBoolean("in_stock");

                    System.out.printf("%2d | %-22s | %-15s | %6.2f | %s%n",
                        id, title, author, price, inStock ? "YES" : "NO");
                }
            }

            // ── By column index (1-based) ──
            try (Statement s = conn.createStatement();
                 ResultSet rs = s.executeQuery("SELECT id, title FROM book WHERE in_stock=TRUE")) {
                System.out.println("In-stock books:");
                while (rs.next()) {
                    System.out.println("  " + rs.getInt(1) + ": " + rs.getString(2));
                }
            }

            // ── Checking for NULL values ──
            // After calling any getter, check wasNull() for SQL NULLs
            try (Statement s = conn.createStatement();
                 ResultSet rs = s.executeQuery("SELECT price FROM book WHERE id=1")) {
                if (rs.next()) {
                    double price = rs.getDouble("price");
                    if (rs.wasNull()) System.out.println("Price is NULL");
                    else System.out.println("Price: " + price);
                }
            }
        }
    }
}`
    },
    {
      step: 2,
      title: "ResultSet Types and Concurrency Modes",
      explanation: "The default ResultSet is forward-only and read-only. Scrollable ResultSets allow moving backward and jumping to specific rows. Updatable ResultSets allow modifying data through the ResultSet itself. These are specified when creating the Statement.",
      code: `import java.sql.*;

public class ResultSetTypes {
    static final String URL = "jdbc:h2:mem:rstype;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection(URL, "sa", "")) {

            try (Statement s = conn.createStatement()) {
                s.execute("CREATE TABLE score(id INT PRIMARY KEY, player VARCHAR(50), points INT)");
                s.executeUpdate("INSERT INTO score VALUES(1,'Alice',100)");
                s.executeUpdate("INSERT INTO score VALUES(2,'Bob',200)");
                s.executeUpdate("INSERT INTO score VALUES(3,'Carol',150)");
            }

            /*
              ResultSet Type constants:
              TYPE_FORWARD_ONLY       — cursor moves forward only (default, fastest)
              TYPE_SCROLL_INSENSITIVE — scroll in any direction; insensitive to DB changes
              TYPE_SCROLL_SENSITIVE   — scroll in any direction; sensitive to DB changes

              Concurrency constants:
              CONCUR_READ_ONLY   — cannot update data through ResultSet (default)
              CONCUR_UPDATABLE   — can update rows through ResultSet
            */

            // ── Scrollable ResultSet ──
            try (Statement s = conn.createStatement(
                    ResultSet.TYPE_SCROLL_INSENSITIVE,
                    ResultSet.CONCUR_READ_ONLY);
                 ResultSet rs = s.executeQuery("SELECT id, player, points FROM score ORDER BY id")) {

                // Move to last row to get count
                rs.last();
                System.out.println("Total rows: " + rs.getRow());  // 3

                // Move back to first
                rs.first();
                System.out.println("First: " + rs.getString("player")); // Alice

                // Absolute positioning (1-based)
                rs.absolute(2);
                System.out.println("Row 2: " + rs.getString("player")); // Bob

                // Relative movement
                rs.relative(-1);
                System.out.println("Moved -1: " + rs.getString("player")); // Alice

                // beforeFirst / afterLast
                rs.beforeFirst();
                System.out.println("Before first, isBeforeFirst: " + rs.isBeforeFirst());
            }

            // ── Updatable ResultSet ──
            try (Statement s = conn.createStatement(
                    ResultSet.TYPE_SCROLL_INSENSITIVE,
                    ResultSet.CONCUR_UPDATABLE);
                 ResultSet rs = s.executeQuery("SELECT id, player, points FROM score")) {

                while (rs.next()) {
                    if (rs.getString("player").equals("Alice")) {
                        rs.updateInt("points", 120);   // modify value in current row
                        rs.updateRow();                 // write to database
                        System.out.println("Updated Alice's score to 120");
                    }
                }
            }
        }
    }
}`
    },
    {
      step: 3,
      title: "ResultSetMetaData and Closing Resources in the Right Order",
      explanation: "ResultSetMetaData provides column count, names, and SQL types at runtime — useful for generic database utilities. Resources must be closed in reverse order of opening: ResultSet first, then Statement, then Connection. try-with-resources handles this automatically.",
      code: `import java.sql.*;

public class ResultSetMetaDataDemo {
    static final String URL = "jdbc:h2:mem:rsmeta;DB_CLOSE_DELAY=-1";

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection(URL, "sa", "")) {

            // Setup
            try (Statement s = conn.createStatement()) {
                s.execute("CREATE TABLE employee(id INT, name VARCHAR(100), dept VARCHAR(50), salary DOUBLE)");
                s.executeUpdate("INSERT INTO employee VALUES(1,'Alice','Engineering',95000)");
                s.executeUpdate("INSERT INTO employee VALUES(2,'Bob','Marketing',72000)");
            }

            // ── ResultSetMetaData — inspect columns at runtime ──
            try (Statement s = conn.createStatement();
                 ResultSet rs = s.executeQuery("SELECT * FROM employee")) {

                ResultSetMetaData meta = rs.getMetaData();
                int columnCount = meta.getColumnCount();

                System.out.println("Column count: " + columnCount);
                System.out.printf("%-4s %-20s %-15s %-10s%n",
                    "#", "Column Name", "Type Name", "Display Size");
                System.out.println("-".repeat(55));

                for (int i = 1; i <= columnCount; i++) {
                    System.out.printf("%-4d %-20s %-15s %-10d%n",
                        i,
                        meta.getColumnName(i),
                        meta.getColumnTypeName(i),
                        meta.getColumnDisplaySize(i));
                }

                // Generic row printer using metadata
                System.out.println("\nData:");
                while (rs.next()) {
                    StringBuilder row = new StringBuilder();
                    for (int i = 1; i <= columnCount; i++) {
                        if (i > 1) row.append(" | ");
                        row.append(rs.getObject(i));
                    }
                    System.out.println(row);
                }
            }

            // ── Correct resource closing order ──
            // try-with-resources closes in REVERSE declaration order
            // rs closed first, then stmt, then conn — correct JDBC order
            // Manual order (old style):
            // ResultSet rs = null; Statement stmt = null; Connection conn = null;
            // try { ... }
            // finally {
            //     if (rs   != null) try { rs.close();   } catch(SQLException e) {}
            //     if (stmt != null) try { stmt.close(); } catch(SQLException e) {}
            //     if (conn != null) try { conn.close(); } catch(SQLException e) {}
            // }
            System.out.println("Resources closed correctly via try-with-resources");
        }
    }
}`
    }
  ],
  keyTakeaways: [
    "next() returns false when the cursor moves past the last row — the loop condition for iterating.",
    "Access columns by name (getString('col')) for clarity; by 1-based index for performance-critical code.",
    "Call wasNull() after a getter to detect SQL NULL values (getInt returns 0 for NULL, not null).",
    "Scrollable ResultSets (TYPE_SCROLL_INSENSITIVE) allow absolute/relative/last/first navigation.",
    "Close resources in reverse order: ResultSet first, then Statement, then Connection — try-with-resources does this automatically."
  ],
  practiceQuestions: [
    mcq(
      "jdbc-resultset-mcq1",
      "What does rs.next() return when called on an empty ResultSet?",
      ["It throws NoSuchElementException", "It returns null", "It returns false immediately on the first call", "It returns true and the cursor stays at an empty row"],
      "It returns false immediately on the first call",
      "next() positions the cursor on the next row and returns true if a row exists. For an empty ResultSet, the very first call to next() finds no row and returns false. The while(rs.next()) idiom handles both empty and non-empty ResultSets correctly."
    ),
    mcq(
      "jdbc-resultset-mcq2",
      "Which ResultSet type allows the cursor to move to any row (forward and backward) but does not reflect changes made to the underlying data after the ResultSet was opened?",
      ["TYPE_FORWARD_ONLY", "TYPE_SCROLL_INSENSITIVE", "TYPE_SCROLL_SENSITIVE", "CONCUR_UPDATABLE"],
      "TYPE_SCROLL_INSENSITIVE",
      "TYPE_SCROLL_INSENSITIVE provides scrollability (absolute/relative/first/last navigation) while taking a snapshot of the data at query time. Changes committed by other transactions after the ResultSet is opened are not visible. TYPE_SCROLL_SENSITIVE would reflect those changes."
    ),
    coding(
      "jdbc-resultset-coding1",
      "Write a generic printTable(Connection conn, String tableName) method that uses ResultSetMetaData to print any table's column names as a header row, then prints all data rows. Demonstrate it on two different tables: 'department' (id, name) and 'employee' (id, name, dept_id, salary).",
      `import java.sql.*;

public class GenericTablePrinter {

    static void printTable(Connection conn, String tableName) throws SQLException {
        // TODO: use ResultSetMetaData to print column headers and all rows
    }

    public static void main(String[] args) throws SQLException {
        String url = "jdbc:h2:mem:generic;DB_CLOSE_DELAY=-1";
        try (Connection conn = DriverManager.getConnection(url, "sa", "")) {
            // TODO: create and populate department and employee tables
            // TODO: call printTable for each
        }
    }
}`,
      `import java.sql.*;

public class GenericTablePrinter {

    static void printTable(Connection conn, String tableName) throws SQLException {
        String sql = "SELECT * FROM " + tableName;
        try (Statement s  = conn.createStatement();
             ResultSet rs = s.executeQuery(sql)) {

            ResultSetMetaData meta   = rs.getMetaData();
            int               cols   = meta.getColumnCount();
            int               colWidth = 14;

            // Header
            System.out.println("\n=== " + tableName.toUpperCase() + " ===");
            StringBuilder header = new StringBuilder();
            StringBuilder sep    = new StringBuilder();
            for (int i = 1; i <= cols; i++) {
                header.append(String.format("%-" + colWidth + "s", meta.getColumnName(i)));
                sep.append("-".repeat(colWidth));
            }
            System.out.println(header);
            System.out.println(sep);

            // Rows
            int rowCount = 0;
            while (rs.next()) {
                StringBuilder row = new StringBuilder();
                for (int i = 1; i <= cols; i++) {
                    Object val = rs.getObject(i);
                    row.append(String.format("%-" + colWidth + "s",
                        val == null ? "NULL" : val.toString()));
                }
                System.out.println(row);
                rowCount++;
            }
            System.out.println("(" + rowCount + " rows)");
        }
    }

    public static void main(String[] args) throws SQLException {
        String url = "jdbc:h2:mem:generic;DB_CLOSE_DELAY=-1";
        try (Connection conn = DriverManager.getConnection(url, "sa", "")) {

            try (Statement s = conn.createStatement()) {
                s.execute("CREATE TABLE department(id INT PRIMARY KEY, name VARCHAR(50))");
                s.executeUpdate("INSERT INTO department VALUES(1,'Engineering')");
                s.executeUpdate("INSERT INTO department VALUES(2,'Marketing')");

                s.execute("CREATE TABLE employee(id INT PRIMARY KEY, name VARCHAR(50), dept_id INT, salary DOUBLE)");
                s.executeUpdate("INSERT INTO employee VALUES(1,'Alice',1,95000)");
                s.executeUpdate("INSERT INTO employee VALUES(2,'Bob',2,72000)");
                s.executeUpdate("INSERT INTO employee VALUES(3,'Carol',1,88000)");
            }

            printTable(conn, "department");
            printTable(conn, "employee");
        }
    }
}`
    )
  ]
};

// ─── EXPORT ───────────────────────────────────────────────────────────────────
export const CORE_JAVA_PART6A = {
  "java-core::enums-annotations::enum-basics":         TOPIC_ENUM_BASICS,
  "java-core::enums-annotations::builtin-annotations": TOPIC_BUILTIN_ANNOTATIONS,
  "java-core::enums-annotations::custom-annotations":  TOPIC_CUSTOM_ANNOTATIONS,
  "java-core::java8-features::lambda":                 TOPIC_LAMBDA,
  "java-core::java8-features::functional-interfaces":  TOPIC_FUNCTIONAL_INTERFACES,
  "java-core::java8-features::stream-api":             TOPIC_STREAM_API,
  "java-core::java8-features::method-references":      TOPIC_METHOD_REFERENCES,
  "java-core::java8-features::optional":               TOPIC_OPTIONAL,
  "java-core::java8-features::default-static-iface":   TOPIC_DEFAULT_STATIC_IFACE,
  "java-core::jdbc::jdbc-architecture":                TOPIC_JDBC_ARCHITECTURE,
  "java-core::jdbc::jdbc-drivers":                     TOPIC_JDBC_DRIVERS,
  "java-core::jdbc::jdbc-connectivity":                TOPIC_JDBC_CONNECTIVITY,
  "java-core::jdbc::jdbc-statement":                   TOPIC_JDBC_STATEMENT,
  "java-core::jdbc::jdbc-resultset":                   TOPIC_JDBC_RESULTSET,
};
