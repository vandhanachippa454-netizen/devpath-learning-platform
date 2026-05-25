// topicsAdvancedJava_part9.js — Advanced Java: Design Patterns + Deployment
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// 1. Singleton Pattern
// ─────────────────────────────────────────────
const TOPIC_SINGLETON = {
  id: "singleton",
  title: "Singleton Pattern",
  courseId: "java-advanced",
  section: "design-patterns",
  prev: "rmi",
  next: "factory",

  introduction:
    "The Singleton pattern ensures that a class has only one instance throughout the JVM lifetime and provides a global access point to it. " +
    "It is one of the most recognisable GoF creational patterns and is used wherever exactly one shared resource is needed: a Logger, a database connection pool, an application-wide configuration object, or a thread pool. " +
    "The naive implementation (eager initialisation) is simple but always creates the instance even if it is never used; later evolutions trade simplicity for lazy creation and thread safety. " +
    "Modern Java best practice is either the Bill Pugh static-holder idiom or an enum singleton, which is also immune to Reflection and Serialization attacks that can break other implementations.",

  realWorldAnalogy: {
    title: "The President of a Country",
    body:
      "A country has exactly one president at any given time. No matter how many citizens (threads) request 'the president', they all get a reference to the same person — a new president is not created for each request. " +
      "If the position is vacant the country holds an election the first time it is needed (lazy init), but once elected the same person serves every subsequent request. " +
      "The Singleton pattern works the same way: only one instance ever exists and every caller shares it."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Eager Initialisation and Lazy Initialisation",
      explanation:
        "Eager initialisation creates the instance as a static final field — the JVM guarantees it is created once during class loading, so it is inherently thread-safe. " +
        "The downside is that the object is created even when never used. " +
        "Lazy initialisation delays creation to the first `getInstance()` call; the plain version is not thread-safe because two threads can simultaneously see `instance == null` and both create objects.",
      code:
`// ── Eager initialisation (always thread-safe, simple) ──
public class EagerSingleton {
    private static final EagerSingleton INSTANCE = new EagerSingleton();
    private EagerSingleton() {}                          // private constructor
    public static EagerSingleton getInstance() { return INSTANCE; }
}

// ── Lazy initialisation (NOT thread-safe — for illustration only) ──
public class LazySingleton {
    private static LazySingleton instance;
    private LazySingleton() {}
    public static LazySingleton getInstance() {
        if (instance == null) {                          // race condition here!
            instance = new LazySingleton();
        }
        return instance;
    }
}`
    },
    {
      step: 2,
      title: "Thread-Safe Implementations: Synchronized Method and Double-Checked Locking",
      explanation:
        "Adding `synchronized` to `getInstance()` fixes the race condition but forces every caller to acquire a lock, slowing throughput significantly after the instance is created. " +
        "Double-checked locking (DCL) solves this: the first `if` skips the lock when the instance is already set, and the inner `if` inside the `synchronized` block guards the actual creation. " +
        "The `volatile` keyword is mandatory — without it the JVM can reorder the assignment and publish a partially-constructed object to other threads.",
      code:
`// ── Synchronized method (thread-safe, but every call acquires lock) ──
public class SyncSingleton {
    private static SyncSingleton instance;
    private SyncSingleton() {}
    public static synchronized SyncSingleton getInstance() {
        if (instance == null) instance = new SyncSingleton();
        return instance;
    }
}

// ── Double-checked locking (fast after first init, volatile required) ──
public class DCLSingleton {
    private static volatile DCLSingleton instance;     // volatile is critical
    private DCLSingleton() {}
    public static DCLSingleton getInstance() {
        if (instance == null) {                        // 1st check — no lock
            synchronized (DCLSingleton.class) {
                if (instance == null) {                // 2nd check — inside lock
                    instance = new DCLSingleton();
                }
            }
        }
        return instance;
    }
}`
    },
    {
      step: 3,
      title: "Bill Pugh Static Holder, Enum Singleton, and Breaking Singletons",
      explanation:
        "The Bill Pugh (static-holder) idiom is the recommended approach when an enum is not suitable: a private static inner class holds the instance and is loaded lazily by the JVM the first time `getInstance()` is called — no `synchronized` required. " +
        "An enum singleton is the safest choice: Java guarantees that enum values are instantiated once and the serialisation mechanism never creates additional instances. " +
        "Singletons can be broken by Reflection (call the private constructor), Serialisation (readObject creates a new instance), or cloning — the enum idiom prevents all three.",
      code:
`// ── Bill Pugh static holder (best for class-based singleton) ──
public class BillPughSingleton {
    private BillPughSingleton() {}
    private static class Holder {                      // loaded lazily by JVM
        static final BillPughSingleton INSTANCE = new BillPughSingleton();
    }
    public static BillPughSingleton getInstance() { return Holder.INSTANCE; }
}

// ── Enum singleton (safest — reflection + serialisation proof) ──
public enum EnumSingleton {
    INSTANCE;
    public void doSomething() { System.out.println("Singleton action"); }
}
// Usage: EnumSingleton.INSTANCE.doSomething();

// ── Breaking via Reflection (works against class-based, not enum) ──
Constructor<BillPughSingleton> c =
        BillPughSingleton.class.getDeclaredConstructor();
c.setAccessible(true);
BillPughSingleton broken = c.newInstance(); // different instance!`
    }
  ],

  keyTakeaways: [
    "Singleton ensures one instance per JVM; use it for Logger, DB connection pool, config, and thread pool.",
    "Eager init is the simplest thread-safe option; use it when the object is always needed.",
    "Double-checked locking requires a `volatile` field to prevent publication of a partially-constructed object.",
    "The Bill Pugh static-holder idiom gives lazy init + thread safety without any `synchronized` overhead.",
    "Enum singletons are immune to Reflection, Serialisation, and cloning attacks — prefer them when possible.",
    "A private constructor alone is not enough: guard against Serialisation with `readResolve()` in non-enum singletons."
  ],

  practiceQuestions: [
    mcq(
      "singleton-q1",
      "Why must the `instance` field be declared `volatile` in the double-checked locking (DCL) singleton?",
      [
        "To make the field visible across multiple ClassLoaders.",
        "To prevent the JVM from reordering the write and publishing a partially-constructed object to other threads.",
        "To allow the field to be garbage-collected when not in use.",
        "Because `synchronized` blocks cannot read non-volatile static fields."
      ],
      "To prevent the JVM from reordering the write and publishing a partially-constructed object to other threads.",
      "Without `volatile`, the JVM and CPU are free to reorder the steps inside `new Singleton()`. Another thread could see a non-null reference to an object whose constructor has not yet finished, leading to subtle bugs. `volatile` establishes a happens-before relationship that prevents this reordering."
    ),
    mcq(
      "singleton-q2",
      "Which singleton implementation is immune to both Reflection and Serialisation attacks?",
      [
        "Eager initialisation with a static final field.",
        "Double-checked locking with a volatile field.",
        "Bill Pugh static-holder idiom.",
        "Enum singleton."
      ],
      "Enum singleton.",
      "Java's enum mechanism guarantees that enum constants are instantiated exactly once by the JVM. The serialisation framework never calls the enum constructor during deserialization, and `setAccessible` on an enum constructor throws an `IllegalArgumentException`, making it immune to both reflection and serialisation attacks."
    ),
    coding(
      "singleton-c1",
      "Implement a thread-safe `Logger` singleton using the Bill Pugh static-holder idiom. The Logger should have a `log(String message)` method that prints `[LOG] <message>` to stdout. Demonstrate that two calls to `Logger.getInstance()` return the same object using `==`.",
`public class Logger {
    // TODO: private constructor

    // TODO: static inner Holder class

    // TODO: getInstance() method

    // TODO: log(String message) method

    public static void main(String[] args) {
        // TODO: get two references and verify they are the same instance
        // TODO: log a message
    }
}`,
`public class Logger {
    private Logger() {}

    private static class Holder {
        static final Logger INSTANCE = new Logger();
    }

    public static Logger getInstance() {
        return Holder.INSTANCE;
    }

    public void log(String message) {
        System.out.println("[LOG] " + message);
    }

    public static void main(String[] args) {
        Logger a = Logger.getInstance();
        Logger b = Logger.getInstance();
        System.out.println("Same instance: " + (a == b)); // true
        a.log("Application started");
        b.log("Another message from same logger");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 2. Factory Pattern
// ─────────────────────────────────────────────
const TOPIC_FACTORY = {
  id: "factory",
  title: "Factory Pattern",
  courseId: "java-advanced",
  section: "design-patterns",
  prev: "singleton",
  next: "builder-pattern",

  introduction:
    "The Factory patterns are GoF creational patterns that decouple object creation from the code that uses the object — callers ask for 'a Shape' without caring whether they get a Circle or Rectangle. " +
    "Simple Factory (not an official GoF pattern) uses a single static method to decide which concrete type to instantiate based on a parameter. " +
    "Factory Method elevates this to a class hierarchy: a superclass defines the creator method and subclasses override it to return different product types. " +
    "Abstract Factory goes one level higher — it is a factory of factories that creates families of related objects, such as a complete set of UI widgets for Windows vs Mac without the client ever referencing the concrete classes. " +
    "Real-world Java examples include Spring's `BeanFactory`, JDBC's `DriverManager.getConnection()`, and the XML API's `DocumentBuilderFactory`.",

  realWorldAnalogy: {
    title: "A Vehicle Manufacturing Plant",
    body:
      "A vehicle plant receives an order for 'a vehicle' and decides internally whether to build a Car, Truck, or Motorcycle based on the order type. " +
      "The customer (client code) simply says 'give me a vehicle that can drive()' — they do not manage the assembly process or know which factory floor produced it. " +
      "An Abstract Factory is like a conglomerate that owns separate plants for Cars and Motorcycles; each plant produces a full family of related parts (engine, wheels, body) that are guaranteed to be compatible with each other."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Simple Factory — Static Creation Method",
      explanation:
        "A Simple Factory centralises the `if/switch` logic that selects a concrete class into one static method. " +
        "It is not a GoF pattern but is widely used (e.g., `Calendar.getInstance()`, `NumberFormat.getInstance()`). " +
        "The client depends only on the product interface (`Shape`) and the factory class — it never imports the concrete types `Circle` or `Rectangle`.",
      code:
`// Product interface
public interface Shape {
    double area();
    void draw();
}

// Concrete products
public class Circle implements Shape {
    private double radius;
    Circle(double r) { this.radius = r; }
    public double area() { return Math.PI * radius * radius; }
    public void draw() { System.out.println("Drawing Circle r=" + radius); }
}

public class Rectangle implements Shape {
    private double w, h;
    Rectangle(double w, double h) { this.w = w; this.h = h; }
    public double area() { return w * h; }
    public void draw() { System.out.println("Drawing Rectangle " + w + "x" + h); }
}

// Simple Factory
public class ShapeFactory {
    public static Shape create(String type, double... dims) {
        return switch (type.toLowerCase()) {
            case "circle"    -> new Circle(dims[0]);
            case "rectangle" -> new Rectangle(dims[0], dims[1]);
            default          -> throw new IllegalArgumentException("Unknown: " + type);
        };
    }
}

// Client
Shape s = ShapeFactory.create("circle", 5.0);
s.draw(); // Drawing Circle r=5.0`
    },
    {
      step: 2,
      title: "Factory Method — Subclass Decides the Concrete Type",
      explanation:
        "Factory Method defines a `createProduct()` method in the creator (abstract) class and lets each concrete creator subclass override it to return the product type it specialises in. " +
        "This follows the Open/Closed Principle: adding a new product (Triangle) means adding a new subclass — no existing code changes. " +
        "Spring's `FactoryBean<T>` interface is a direct application of this pattern.",
      code:
`// Abstract creator
public abstract class ShapeCreator {
    public abstract Shape createShape();          // factory method
    public void renderShape() {                   // template method using factory
        Shape s = createShape();
        System.out.println("Area: " + s.area());
        s.draw();
    }
}

// Concrete creators
public class CircleCreator extends ShapeCreator {
    private double radius;
    CircleCreator(double r) { this.radius = r; }
    @Override public Shape createShape() { return new Circle(radius); }
}

public class RectangleCreator extends ShapeCreator {
    private double w, h;
    RectangleCreator(double w, double h) { this.w = w; this.h = h; }
    @Override public Shape createShape() { return new Rectangle(w, h); }
}

// Client only knows about ShapeCreator, not Circle/Rectangle
ShapeCreator creator = new CircleCreator(7.0);
creator.renderShape();`
    },
    {
      step: 3,
      title: "Abstract Factory — Families of Related Objects",
      explanation:
        "Abstract Factory defines an interface for creating a family of related products (Button + Checkbox) without specifying their concrete classes. " +
        "Switching the entire UI theme from Windows to Mac requires only changing which factory implementation is injected — all client code stays the same. " +
        "Abstract Factory is heavier than Factory Method; use it when multiple products must be consistent with each other.",
      code:
`// Product interfaces
interface Button  { void render(); }
interface Checkbox { void render(); }

// Windows family
class WinButton  implements Button  { public void render() { System.out.println("Windows Button");  } }
class WinCheckbox implements Checkbox { public void render() { System.out.println("Windows Checkbox"); } }

// Mac family
class MacButton  implements Button  { public void render() { System.out.println("Mac Button");  } }
class MacCheckbox implements Checkbox { public void render() { System.out.println("Mac Checkbox"); } }

// Abstract factory interface
interface UIFactory {
    Button   createButton();
    Checkbox createCheckbox();
}

// Concrete factories
class WindowsUIFactory implements UIFactory {
    public Button   createButton()   { return new WinButton(); }
    public Checkbox createCheckbox() { return new WinCheckbox(); }
}

class MacUIFactory implements UIFactory {
    public Button   createButton()   { return new MacButton(); }
    public Checkbox createCheckbox() { return new MacCheckbox(); }
}

// Client — works with any UIFactory
UIFactory factory = new MacUIFactory();          // swap for WindowsUIFactory
factory.createButton().render();                 // Mac Button
factory.createCheckbox().render();               // Mac Checkbox`
    }
  ],

  keyTakeaways: [
    "Simple Factory centralises object creation logic in one static method — not a GoF pattern but very practical.",
    "Factory Method lets subclasses decide which concrete class to instantiate — follows Open/Closed Principle.",
    "Abstract Factory creates families of related objects; swapping the factory swaps the entire product family.",
    "All factory patterns decouple client code from concrete types, making the system easier to extend and test.",
    "Spring BeanFactory, JDBC DriverManager.getConnection(), and DocumentBuilderFactory are real-world Java examples.",
    "Prefer Factory Method when you have one product hierarchy; use Abstract Factory when products come in families."
  ],

  practiceQuestions: [
    mcq(
      "factory-q1",
      "Which factory variant is best when you need to ensure that a set of related objects (e.g., Button + Checkbox + TextField) are always created together in a compatible family?",
      [
        "Simple Factory with a switch statement.",
        "Factory Method with a single abstract creator.",
        "Abstract Factory with a factory interface.",
        "Singleton with lazy initialisation."
      ],
      "Abstract Factory with a factory interface.",
      "Abstract Factory is designed precisely for creating families of related products. A single factory interface guarantees that all products (Button, Checkbox, TextField) come from the same compatible family (e.g., Windows or Mac), preventing mismatches like a Windows Button paired with a Mac Checkbox."
    ),
    mcq(
      "factory-q2",
      "What is the key difference between Factory Method and Simple Factory?",
      [
        "Simple Factory uses an interface; Factory Method uses a static method.",
        "Factory Method defines the creation logic in subclasses via an overridden method; Simple Factory uses a single static method.",
        "Factory Method always returns a singleton; Simple Factory creates a new object each time.",
        "There is no difference — they are both GoF patterns."
      ],
      "Factory Method defines the creation logic in subclasses via an overridden method; Simple Factory uses a single static method.",
      "Simple Factory concentrates all creation logic in one static method (not a GoF pattern). Factory Method is a GoF pattern that defines an abstract creator class with a factory method; each concrete subclass overrides this method to return a specific product type, following the Open/Closed Principle."
    ),
    coding(
      "factory-c1",
      "Implement a `PaymentFactory` using the Factory Method pattern. Define a `Payment` interface with a `pay(double amount)` method. Create two concrete implementations: `CreditCardPayment` and `UpiPayment`. Create abstract `PaymentCreator` and two concrete subclasses. In `main`, demonstrate polymorphic payment using both creators.",
`public interface Payment {
    void pay(double amount);
}

// TODO: CreditCardPayment implements Payment
// TODO: UpiPayment implements Payment

public abstract class PaymentCreator {
    public abstract Payment createPayment();
    public void processPayment(double amount) {
        // TODO: use createPayment() and call pay()
    }
}

// TODO: CreditCardCreator extends PaymentCreator
// TODO: UpiCreator extends PaymentCreator

class Main {
    public static void main(String[] args) {
        // TODO: use both creators to process payments
    }
}`,
`public interface Payment {
    void pay(double amount);
}

class CreditCardPayment implements Payment {
    public void pay(double amount) {
        System.out.printf("Paid $%.2f via Credit Card%n", amount);
    }
}

class UpiPayment implements Payment {
    public void pay(double amount) {
        System.out.printf("Paid $%.2f via UPI%n", amount);
    }
}

abstract class PaymentCreator {
    public abstract Payment createPayment();
    public void processPayment(double amount) {
        Payment p = createPayment();
        p.pay(amount);
    }
}

class CreditCardCreator extends PaymentCreator {
    public Payment createPayment() { return new CreditCardPayment(); }
}

class UpiCreator extends PaymentCreator {
    public Payment createPayment() { return new UpiPayment(); }
}

class Main {
    public static void main(String[] args) {
        PaymentCreator cc = new CreditCardCreator();
        cc.processPayment(150.00);

        PaymentCreator upi = new UpiCreator();
        upi.processPayment(75.50);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 3. Builder Pattern
// ─────────────────────────────────────────────
const TOPIC_BUILDER_PATTERN = {
  id: "builder-pattern",
  title: "Builder Pattern",
  courseId: "java-advanced",
  section: "design-patterns",
  prev: "factory",
  next: "dao-pattern",

  introduction:
    "The Builder pattern constructs complex objects step-by-step, separating the construction process from the representation. " +
    "It is the cure for the 'telescoping constructor anti-pattern' — when a class has many optional parameters, a constructor explosion with every combination is unreadable and error-prone. " +
    "A Builder collects parameters via a fluent API (`return this` after each setter), enforces required fields, and produces an immutable object in its final `build()` call. " +
    "Lombok's `@Builder` annotation generates the boilerplate automatically. The pattern appears throughout Java: `StringBuilder`, JPA's `CriteriaBuilder`, Spring's `UriComponentsBuilder`, and `MockMvcRequestBuilders` all follow this idiom.",

  realWorldAnalogy: {
    title: "Ordering a Custom Sandwich",
    body:
      "When ordering a custom sandwich you specify each ingredient separately: bread type, filling, sauces, extras. " +
      "The cashier (Builder) records each choice, validates that mandatory items (bread) are selected, and only when you say 'done' does the kitchen assemble and hand you the finished sandwich (immutable object). " +
      "You never interact with a half-built sandwich — you either get the complete product or an error message saying a required ingredient is missing."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Telescoping Constructor Problem and the Builder Solution",
      explanation:
        "When a class has many fields — some required, some optional — developers add constructors for every combination, producing unreadable call sites like `new Person('Alice', 30, null, null, 'Engineering', null)`. " +
        "A Builder replaces this with a fluent, self-documenting API. Only the `build()` method creates the target object, allowing validation to run just once at the end.",
      code:
`// ── Anti-pattern: telescoping constructors ──
public class HttpRequest {
    HttpRequest(String url) { ... }
    HttpRequest(String url, String method) { ... }
    HttpRequest(String url, String method, int timeout) { ... }
    // ... 8 more combinations
}

// ── Builder solves it cleanly ──
public class HttpRequest {
    private final String url;          // required
    private final String method;       // required
    private final int    timeout;      // optional, default 30
    private final String body;         // optional

    private HttpRequest(Builder b) {   // private: only Builder can create it
        this.url     = b.url;
        this.method  = b.method;
        this.timeout = b.timeout;
        this.body    = b.body;
    }

    // ── Static inner Builder ──
    public static class Builder {
        private final String url;
        private final String method;
        private int    timeout = 30;
        private String body;

        public Builder(String url, String method) { // required params in ctor
            this.url    = url;
            this.method = method;
        }
        public Builder timeout(int t) { this.timeout = t; return this; }
        public Builder body(String b) { this.body    = b; return this; }
        public HttpRequest build()    { return new HttpRequest(this); }
    }
}

// Usage: readable, no positional guessing
HttpRequest req = new HttpRequest.Builder("https://api.example.com", "POST")
        .timeout(60)
        .body("{\"key\":\"value\"}")
        .build();`
    },
    {
      step: 2,
      title: "Validation in build() and Immutable Objects",
      explanation:
        "The `build()` method is the single place to validate the accumulated state before constructing the final object. " +
        "Because the constructor is private, the only way to obtain an instance is through `build()`, guaranteeing that invalid objects never exist. " +
        "The resulting object should declare its fields `final` so callers cannot mutate it after creation — a key benefit over JavaBeans setters.",
      code:
`public class Person {
    private final String name;    // required
    private final int    age;     // required, must be > 0
    private final String email;   // optional

    private Person(Builder b) {
        this.name  = b.name;
        this.age   = b.age;
        this.email = b.email;
    }

    // Getters only — no setters → immutable
    public String getName()  { return name; }
    public int    getAge()   { return age; }
    public String getEmail() { return email; }

    public static class Builder {
        private String name;
        private int    age;
        private String email = "";   // optional with default

        public Builder name(String n)  { this.name  = n; return this; }
        public Builder age(int a)      { this.age   = a; return this; }
        public Builder email(String e) { this.email = e; return this; }

        public Person build() {
            if (name == null || name.isBlank())
                throw new IllegalStateException("name is required");
            if (age <= 0)
                throw new IllegalStateException("age must be positive");
            return new Person(this);
        }
    }
}

// Usage
Person p = new Person.Builder()
        .name("Alice")
        .age(30)
        .email("alice@example.com")
        .build();`
    },
    {
      step: 3,
      title: "Lombok @Builder and Real-World Builder APIs",
      explanation:
        "Lombok's `@Builder` annotation generates the entire Builder boilerplate at compile time: static `builder()` method, inner `Builder` class with fluent setters, and `build()`. " +
        "Use `@Builder.Default` to specify default values for optional fields. " +
        "`StringBuilder` is the classic Java example of the builder concept — each `append()` returns `this` enabling chaining. " +
        "Spring's `UriComponentsBuilder` and JPA's `CriteriaBuilder` follow the same pattern in production frameworks.",
      code:
`// ── Lombok @Builder ──
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class Product {
    private String name;                        // required
    private double price;                       // required
    @Builder.Default private int stock = 100;   // optional with default
    @Builder.Default private String category = "General";
}

// Usage generated by Lombok
Product p = Product.builder()
        .name("Laptop")
        .price(999.99)
        .stock(50)
        .build();

// ── StringBuilder: classic fluent builder ──
String sql = new StringBuilder()
        .append("SELECT * FROM users")
        .append(" WHERE age > 18")
        .append(" ORDER BY name")
        .toString();

// ── Spring UriComponentsBuilder ──
URI uri = UriComponentsBuilder.fromHttpUrl("https://api.example.com")
        .path("/users/{id}")
        .queryParam("format", "json")
        .buildAndExpand(42)
        .toUri();`
    }
  ],

  keyTakeaways: [
    "Builder eliminates the telescoping constructor anti-pattern by providing a fluent, step-by-step API.",
    "Required parameters should be enforced in the Builder constructor; optional ones get defaults.",
    "Validation in `build()` ensures invalid objects are never created — the private constructor prevents direct instantiation.",
    "The built object should be immutable (final fields, no setters) for thread safety and predictability.",
    "Lombok @Builder generates all boilerplate automatically; use @Builder.Default for optional fields.",
    "StringBuilder, UriComponentsBuilder, and JPA CriteriaBuilder are prominent Builder-pattern examples in the Java ecosystem."
  ],

  practiceQuestions: [
    mcq(
      "builder-q1",
      "What is the primary problem the Builder pattern solves compared to a class with many constructor overloads?",
      [
        "It allows creating multiple instances of the same object simultaneously.",
        "It removes the need for a constructor entirely.",
        "It eliminates the telescoping constructor anti-pattern and makes construction readable and validatable.",
        "It ensures only one instance is ever created, like a Singleton."
      ],
      "It eliminates the telescoping constructor anti-pattern and makes construction readable and validatable.",
      "When a class has many optional parameters, constructor overloads proliferate (telescoping constructors) and call sites become confusing positional guesses. Builder replaces all overloads with a fluent, named-parameter-style API and centralises validation in a single build() method."
    ),
    mcq(
      "builder-q2",
      "Which Lombok annotation auto-generates a static builder() method, an inner Builder class with fluent setters, and a build() method?",
      [
        "@Data",
        "@AllArgsConstructor",
        "@Builder",
        "@Value"
      ],
      "@Builder",
      "Lombok's @Builder annotation processes the class at compile time and generates: a static builder() factory method, a static inner Builder class with a fluent setter for each field, and a build() method that constructs the target object. @Data generates getters/setters/equals/hashCode/toString but not a builder."
    ),
    coding(
      "builder-c1",
      "Implement a `DatabaseConfig` class using the Builder pattern (without Lombok). Required fields: `host` (String) and `port` (int). Optional fields: `username` (String, default 'root'), `password` (String, default ''), `maxConnections` (int, default 10). Validate in `build()` that port is between 1 and 65535. Demonstrate usage in `main`.",
`public class DatabaseConfig {
    // TODO: declare final fields

    private DatabaseConfig(Builder b) {
        // TODO: assign fields from builder
    }

    // TODO: getters

    @Override
    public String toString() {
        // TODO: return readable representation
        return "";
    }

    public static class Builder {
        // TODO: required and optional fields with defaults

        // TODO: fluent setters

        public DatabaseConfig build() {
            // TODO: validate port range
            return new DatabaseConfig(this);
        }
    }

    public static void main(String[] args) {
        // TODO: build a DatabaseConfig and print it
    }
}`,
`public class DatabaseConfig {
    private final String host;
    private final int    port;
    private final String username;
    private final String password;
    private final int    maxConnections;

    private DatabaseConfig(Builder b) {
        this.host           = b.host;
        this.port           = b.port;
        this.username       = b.username;
        this.password       = b.password;
        this.maxConnections = b.maxConnections;
    }

    public String getHost()           { return host; }
    public int    getPort()           { return port; }
    public String getUsername()       { return username; }
    public int    getMaxConnections() { return maxConnections; }

    @Override
    public String toString() {
        return "DatabaseConfig{host='" + host + "', port=" + port
                + ", user='" + username + "', maxConn=" + maxConnections + "}";
    }

    public static class Builder {
        private final String host;
        private final int    port;
        private String username       = "root";
        private String password       = "";
        private int    maxConnections = 10;

        public Builder(String host, int port) {
            this.host = host;
            this.port = port;
        }

        public Builder username(String u)       { this.username       = u; return this; }
        public Builder password(String p)       { this.password       = p; return this; }
        public Builder maxConnections(int m)    { this.maxConnections = m; return this; }

        public DatabaseConfig build() {
            if (port < 1 || port > 65535)
                throw new IllegalArgumentException("port must be 1-65535, got: " + port);
            return new DatabaseConfig(this);
        }
    }

    public static void main(String[] args) {
        DatabaseConfig cfg = new DatabaseConfig.Builder("db.prod.example.com", 5432)
                .username("admin")
                .password("s3cr3t")
                .maxConnections(20)
                .build();
        System.out.println(cfg);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 4. DAO Pattern
// ─────────────────────────────────────────────
const TOPIC_DAO_PATTERN = {
  id: "dao-pattern",
  title: "DAO Pattern",
  courseId: "java-advanced",
  section: "design-patterns",
  prev: "builder-pattern",
  next: "mvc-dp",

  introduction:
    "The Data Access Object (DAO) pattern abstracts all data-storage operations behind an interface, completely hiding whether data lives in a relational database, a file, an in-memory cache, or a NoSQL store from the rest of the application. " +
    "The layered architecture is: Service layer (business rules) → DAO interface (contract) → DAO implementation (JDBC, Hibernate, or Spring Data JPA) → Database. " +
    "Because the service only depends on the interface, you can swap JDBC for Hibernate without touching business logic, and you can inject a mock DAO in unit tests without a real database. " +
    "Spring Data JPA's `JpaRepository` is the industry-standard evolution of this pattern — it auto-generates common DAO methods from method name conventions.",

  realWorldAnalogy: {
    title: "A Library Catalogue Desk",
    body:
      "When you ask a librarian 'find me all books by Tolkien', you do not care whether books are stored alphabetically, by genre, in a digital system, or in a warehouse. " +
      "The librarian (DAO) knows the physical layout and retrieves them for you. " +
      "If the library moves from card catalogues to a computerised system, you still make the same request — the DAO implementation changes but your interaction does not."
  },

  conceptSteps: [
    {
      step: 1,
      title: "DAO Interface and Entity Model",
      explanation:
        "Define the DAO as a Java interface listing every persistence operation the application needs: `findById`, `findAll`, `save`, `update`, `delete`. " +
        "The entity (plain Java object) represents a single database row. " +
        "Keeping the interface in a separate package from the implementation enforces the dependency-inversion principle: high-level code depends on the abstraction, not the detail.",
      code:
`// Entity
public class Employee {
    private int    id;
    private String name;
    private String department;
    private double salary;

    public Employee(int id, String name, String department, double salary) {
        this.id = id; this.name = name;
        this.department = department; this.salary = salary;
    }
    // Getters and setters omitted for brevity
    public int    getId()         { return id; }
    public String getName()       { return name; }
    public String getDepartment() { return department; }
    public double getSalary()     { return salary; }
    public void   setName(String n)   { this.name = n; }
    public void   setSalary(double s) { this.salary = s; }
}

// DAO Interface — the only thing the Service layer sees
public interface EmployeeDAO {
    void            save(Employee e);
    Employee        findById(int id);
    List<Employee>  findAll();
    void            update(Employee e);
    void            delete(int id);
    List<Employee>  findByDepartment(String dept);
}`
    },
    {
      step: 2,
      title: "JDBC DAO Implementation",
      explanation:
        "The concrete JDBC implementation fulfils every method of the DAO interface using `Connection`, `PreparedStatement`, and `ResultSet`. " +
        "The Service layer injects this implementation at runtime — typically via a constructor — and never imports any JDBC class itself. " +
        "Replacing `JdbcEmployeeDAOImpl` with `HibernateEmployeeDAOImpl` or `InMemoryEmployeeDAOImpl` (for tests) requires zero changes in the Service.",
      code:
`public class JdbcEmployeeDAOImpl implements EmployeeDAO {
    private final Connection connection;

    public JdbcEmployeeDAOImpl(Connection connection) {
        this.connection = connection;
    }

    @Override
    public void save(Employee e) {
        String sql = "INSERT INTO employees(id,name,department,salary) VALUES(?,?,?,?)";
        try (PreparedStatement ps = connection.prepareStatement(sql)) {
            ps.setInt(1, e.getId());
            ps.setString(2, e.getName());
            ps.setString(3, e.getDepartment());
            ps.setDouble(4, e.getSalary());
            ps.executeUpdate();
        } catch (SQLException ex) { throw new RuntimeException(ex); }
    }

    @Override
    public Employee findById(int id) {
        String sql = "SELECT * FROM employees WHERE id = ?";
        try (PreparedStatement ps = connection.prepareStatement(sql)) {
            ps.setInt(1, id);
            ResultSet rs = ps.executeQuery();
            if (rs.next())
                return new Employee(rs.getInt("id"), rs.getString("name"),
                                    rs.getString("department"), rs.getDouble("salary"));
        } catch (SQLException ex) { throw new RuntimeException(ex); }
        return null;
    }

    @Override public List<Employee> findAll()              { /* similar */ return List.of(); }
    @Override public void           update(Employee e)     { /* UPDATE   */ }
    @Override public void           delete(int id)         { /* DELETE   */ }
    @Override public List<Employee> findByDepartment(String d) { /* WHERE dept=? */ return List.of(); }
}`
    },
    {
      step: 3,
      title: "Spring Data JPA as the Modern DAO and Generic DAO",
      explanation:
        "Spring Data JPA auto-implements the DAO interface by extending `JpaRepository<Employee, Integer>` — no SQL or boilerplate needed. " +
        "Method names like `findByDepartment` are parsed by Spring at startup to generate the correct JPQL query. " +
        "For non-Spring projects a `GenericDAO<T, ID>` base interface extracts the five standard CRUD operations so each entity's DAO only adds entity-specific query methods.",
      code:
`// ── Spring Data JPA (modern approach) ──
@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Integer> {
    // Spring generates: SELECT e FROM Employee e WHERE e.department = ?1
    List<Employee> findByDepartment(String department);
    // Spring generates: SELECT e FROM Employee e WHERE e.salary > ?1
    List<Employee> findBySalaryGreaterThan(double minSalary);
}

// Service uses repository directly — no SQL, no boilerplate
@Service
public class EmployeeService {
    private final EmployeeRepository repo;
    EmployeeService(EmployeeRepository repo) { this.repo = repo; }

    public Employee hire(Employee e)            { return repo.save(e); }
    public List<Employee> getTeam(String dept)  { return repo.findByDepartment(dept); }
}

// ── Generic DAO base interface (non-Spring projects) ──
public interface GenericDAO<T, ID> {
    void   save(T entity);
    T      findById(ID id);
    List<T> findAll();
    void   update(T entity);
    void   delete(ID id);
}`
    }
  ],

  keyTakeaways: [
    "DAO separates business logic from persistence details — Services depend on the DAO interface, never on JDBC or Hibernate classes.",
    "Swapping the DAO implementation (JDBC → Hibernate, real → mock) requires zero changes in the Service layer.",
    "The DAO interface should be in a separate package from implementations to enforce the Dependency Inversion Principle.",
    "Spring Data JPA's JpaRepository is the industry-standard DAO: it auto-generates CRUD and query methods from interface method names.",
    "A GenericDAO<T, ID> base interface avoids repeating the five CRUD signatures in every entity-specific DAO.",
    "Injecting a mock DAO in unit tests makes the Service layer fully testable without a real database."
  ],

  practiceQuestions: [
    mcq(
      "dao-q1",
      "What is the primary benefit of programming the Service layer to the DAO *interface* rather than a concrete JDBC implementation?",
      [
        "It makes the application run faster by avoiding reflection.",
        "It allows the persistence technology to be swapped or mocked without changing business logic.",
        "It ensures all SQL queries are validated at compile time.",
        "It automatically generates database tables from Java classes."
      ],
      "It allows the persistence technology to be swapped or mocked without changing business logic.",
      "The Service layer only imports the DAO interface. Swapping from JDBC to Hibernate (or injecting an in-memory mock for testing) is simply a matter of providing a different implementation at runtime — the Service code is untouched. This is the Dependency Inversion Principle in action."
    ),
    mcq(
      "dao-q2",
      "In Spring Data JPA, what does extending `JpaRepository<Employee, Integer>` provide automatically?",
      [
        "Only the save() and findById() methods.",
        "Full CRUD methods (save, findById, findAll, delete, etc.) plus pagination and sorting support.",
        "Auto-generated REST endpoints for the entity.",
        "A JDBC connection pool configured for the entity."
      ],
      "Full CRUD methods (save, findById, findAll, delete, etc.) plus pagination and sorting support.",
      "JpaRepository extends CrudRepository (save, findById, findAll, delete, count) and PagingAndSortingRepository (findAll with Pageable/Sort), giving you a complete data access layer with no boilerplate. Spring generates the implementation at startup using JDK dynamic proxies."
    ),
    coding(
      "dao-c1",
      "Create a `ProductDAO` interface with methods: `save(Product)`, `findById(int)`, `findAll()`, `delete(int)`. Implement an `InMemoryProductDAO` that stores products in a `HashMap<Integer, Product>`. Write a `ProductService` that uses the DAO interface to add and retrieve products. Demonstrate in `main`.",
`public class Product {
    private int id;
    private String name;
    private double price;
    // TODO: constructor, getters
}

public interface ProductDAO {
    // TODO: save, findById, findAll, delete
}

public class InMemoryProductDAO implements ProductDAO {
    // TODO: HashMap storage and method implementations
}

public class ProductService {
    private final ProductDAO dao;
    // TODO: constructor, addProduct(), getProduct(), listAll()
}

class Main {
    public static void main(String[] args) {
        // TODO: wire service with InMemoryProductDAO and test it
    }
}`,
`import java.util.*;

class Product {
    private int id;
    private String name;
    private double price;

    Product(int id, String name, double price) {
        this.id = id; this.name = name; this.price = price;
    }
    int    getId()    { return id; }
    String getName()  { return name; }
    double getPrice() { return price; }

    @Override public String toString() {
        return "Product{id=" + id + ", name='" + name + "', price=" + price + "}";
    }
}

interface ProductDAO {
    void           save(Product p);
    Product        findById(int id);
    List<Product>  findAll();
    void           delete(int id);
}

class InMemoryProductDAO implements ProductDAO {
    private final Map<Integer, Product> store = new HashMap<>();

    public void          save(Product p)   { store.put(p.getId(), p); }
    public Product       findById(int id)  { return store.get(id); }
    public List<Product> findAll()         { return new ArrayList<>(store.values()); }
    public void          delete(int id)    { store.remove(id); }
}

class ProductService {
    private final ProductDAO dao;
    ProductService(ProductDAO dao) { this.dao = dao; }

    public void    addProduct(Product p)    { dao.save(p); }
    public Product getProduct(int id)       { return dao.findById(id); }
    public List<Product> listAll()          { return dao.findAll(); }
}

class Main {
    public static void main(String[] args) {
        ProductService service = new ProductService(new InMemoryProductDAO());
        service.addProduct(new Product(1, "Laptop",  999.99));
        service.addProduct(new Product(2, "Mouse",    29.99));
        service.addProduct(new Product(3, "Keyboard", 79.99));

        System.out.println(service.getProduct(2));
        service.listAll().forEach(System.out::println);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 5. MVC Pattern
// ─────────────────────────────────────────────
const TOPIC_MVC_DP = {
  id: "mvc-dp",
  title: "MVC Pattern",
  courseId: "java-advanced",
  section: "design-patterns",
  prev: "dao-pattern",
  next: "war-jar",

  introduction:
    "Model-View-Controller (MVC) is a GoF architectural pattern that divides an application into three collaborating components: the Model owns data and business rules, the View renders the Model to the user, and the Controller handles user input and coordinates updates between Model and View. " +
    "The pattern predates the web — Java Swing uses it natively (JTable is the View, TableModel is the Model). " +
    "Web frameworks like Spring MVC adapt it: the DispatcherServlet acts as Front Controller, `@Controller` methods select the View, and domain objects or DTOs are the Model. " +
    "Related variants — MVP (Model-View-Presenter) and MVVM (Model-View-ViewModel) — address testability concerns by removing the View's direct reference to the Model.",

  realWorldAnalogy: {
    title: "A Restaurant",
    body:
      "The kitchen (Model) holds ingredients and knows how to prepare dishes — it has no idea what diners look like. " +
      "The waiter (Controller) takes the diner's order, passes it to the kitchen, and brings the finished dish back. " +
      "The menu and plating (View) present information to the diner — the diner interacts only with the menu and the waiter, never walking into the kitchen. " +
      "Changing the menu layout (View) or the kitchen process (Model) does not require changing the other component."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Model, View, and Controller Responsibilities",
      explanation:
        "Model: encapsulates application data and business rules; notifies observers (Views) of changes. It has zero knowledge of the UI. " +
        "View: subscribes to the Model and re-renders when the Model changes; also captures raw user gestures and delegates them to the Controller. " +
        "Controller: receives user actions from the View, updates the Model, and selects which View to display next. " +
        "This strict separation means the same Model can power a web UI, a desktop GUI, and a REST API simultaneously.",
      code:
`// ── Model ──
public class TaskModel {
    private final List<String>      tasks     = new ArrayList<>();
    private final List<Runnable>    listeners = new ArrayList<>();

    public void addTask(String task) {
        tasks.add(task);
        listeners.forEach(Runnable::run);    // notify all Views
    }

    public void removeTask(int index) {
        tasks.remove(index);
        listeners.forEach(Runnable::run);
    }

    public List<String> getTasks()           { return Collections.unmodifiableList(tasks); }
    public void addChangeListener(Runnable l){ listeners.add(l); }
}

// ── View (console) ──
public class TaskView {
    public void display(List<String> tasks) {
        System.out.println("=== Task List ===");
        for (int i = 0; i < tasks.size(); i++)
            System.out.println((i + 1) + ". " + tasks.get(i));
    }
    public void showMessage(String msg) { System.out.println("[INFO] " + msg); }
}

// ── Controller ──
public class TaskController {
    private final TaskModel model;
    private final TaskView  view;

    public TaskController(TaskModel model, TaskView view) {
        this.model = model;
        this.view  = view;
        model.addChangeListener(() -> view.display(model.getTasks()));
    }

    public void addTask(String task) {
        if (task == null || task.isBlank()) { view.showMessage("Task cannot be empty."); return; }
        model.addTask(task);
    }

    public void removeTask(int index) { model.removeTask(index - 1); }
}`
    },
    {
      step: 2,
      title: "Spring Web MVC Flow and DispatcherServlet",
      explanation:
        "Spring Web MVC is an adaptation of MVC for HTTP: (1) Client sends HTTP request to `DispatcherServlet` (Front Controller). " +
        "(2) `HandlerMapping` identifies the matching `@Controller` method. " +
        "(3) The controller method processes the request, populates a `Model`, and returns a view name string. " +
        "(4) `ViewResolver` maps the view name to a Thymeleaf / JSP template. " +
        "(5) The View merges the model data with the template and writes the HTML response. " +
        "REST controllers (`@RestController`) skip the ViewResolver and write JSON/XML directly to the response body.",
      code:
`// Spring MVC Controller example
@Controller
@RequestMapping("/tasks")
public class TaskController {
    private final TaskService taskService;

    TaskController(TaskService taskService) { this.taskService = taskService; }

    @GetMapping
    public String listTasks(Model model) {
        model.addAttribute("tasks", taskService.findAll()); // populate Model
        return "tasks/list";                                 // ViewResolver → tasks/list.html
    }

    @PostMapping
    public String addTask(@RequestParam String title, RedirectAttributes ra) {
        taskService.create(title);
        ra.addFlashAttribute("message", "Task added!");
        return "redirect:/tasks";
    }
}

// REST variant — returns JSON, no ViewResolver
@RestController
@RequestMapping("/api/tasks")
public class TaskRestController {
    private final TaskService taskService;
    TaskRestController(TaskService s) { this.taskService = s; }

    @GetMapping  public List<Task> list()                  { return taskService.findAll(); }
    @PostMapping public Task       create(@RequestBody Task t) { return taskService.create(t.getTitle()); }
}`
    },
    {
      step: 3,
      title: "MVC Variants: MVP and MVVM",
      explanation:
        "MVP (Model-View-Presenter): the View becomes a passive interface; the Presenter (not the View) calls Model methods and then tells the View what to display. " +
        "The View has no reference to the Model, making View logic trivially unit-testable. Used in Android development and GWT. " +
        "MVVM (Model-View-ViewModel): the ViewModel exposes observable properties; the View binds to them so any Model change auto-updates the UI without explicit controller calls. " +
        "Used in JavaFX (with `Property` bindings), Angular, and Vue.js. " +
        "Choose MVC for server-rendered web, MVP for testable desktop UIs, and MVVM for reactive/data-binding frameworks.",
      code:
`// ── MVP: Presenter drives the View ──
public interface TaskView {         // View is a pure interface
    void showTasks(List<String> tasks);
    void showError(String message);
}

public class TaskPresenter {
    private final TaskModel model;
    private final TaskView  view;   // Presenter holds View reference, not vice-versa

    TaskPresenter(TaskModel model, TaskView view) {
        this.model = model; this.view = view;
    }

    public void onAddTaskClicked(String title) {
        if (title.isBlank()) { view.showError("Title required"); return; }
        model.addTask(title);
        view.showTasks(model.getTasks());   // Presenter tells View what to render
    }
}

// ── MVVM: ViewModel with JavaFX Properties ──
public class TaskViewModel {
    private final ObservableList<String> tasks = FXCollections.observableArrayList();
    private final StringProperty newTaskTitle  = new SimpleStringProperty("");

    public ObservableList<String> getTasks()        { return tasks; }
    public StringProperty         newTaskTitleProperty() { return newTaskTitle; }

    public void addTask() {
        String title = newTaskTitle.get().trim();
        if (!title.isEmpty()) { tasks.add(title); newTaskTitle.set(""); }
    }
}
// In FXML: <TextField fx:id="taskField" text="\${viewModel.newTaskTitle}" />`
    }
  ],

  keyTakeaways: [
    "Model owns data and business rules; View renders data; Controller coordinates — no component should take on another's responsibility.",
    "The Model-View observer relationship means the View re-renders automatically when the Model changes.",
    "Spring DispatcherServlet is a Front Controller that routes HTTP requests to @Controller methods.",
    "@RestController skips the ViewResolver and serialises the return value directly to JSON/XML.",
    "MVP makes the View a passive interface, improving testability by keeping all logic in the Presenter.",
    "MVVM uses data bindings so View and ViewModel stay in sync without explicit update calls — ideal for reactive UIs."
  ],

  practiceQuestions: [
    mcq(
      "mvc-dp-q1",
      "In a Spring Web MVC application, which component is responsible for mapping an HTTP request to the correct @Controller method?",
      [
        "ViewResolver",
        "DispatcherServlet acting as Front Controller with HandlerMapping.",
        "The @Controller annotation itself.",
        "The embedded Tomcat server."
      ],
      "DispatcherServlet acting as Front Controller with HandlerMapping.",
      "DispatcherServlet receives every request and delegates to HandlerMapping to find the matching controller method. It then invokes that method, receives the model and view name, and passes them to ViewResolver. DispatcherServlet is the central 'Front Controller' of the entire Spring MVC pipeline."
    ),
    mcq(
      "mvc-dp-q2",
      "What is the key distinction between MVP and classic MVC regarding the View?",
      [
        "In MVP the View directly calls Model methods; in MVC it does not.",
        "In MVP the View is a passive interface with no reference to the Model; the Presenter drives all View updates.",
        "MVP and MVC are identical — MVP is just a newer name for MVC.",
        "In MVP the Controller is replaced by a ViewModel that uses data binding."
      ],
      "In MVP the View is a passive interface with no reference to the Model; the Presenter drives all View updates.",
      "Classic MVC allows the View to observe the Model directly. MVP removes this coupling: the View exposes an interface (showTasks, showError) and the Presenter calls those methods after interacting with the Model. The View never imports the Model, making it trivially replaceable and unit-testable."
    ),
    coding(
      "mvc-dp-c1",
      "Implement a simple console MVC for a counter application. The `CounterModel` holds an integer count with `increment()`, `decrement()`, `reset()`, and `getCount()`. The `CounterView` has a `display(int count)` method. The `CounterController` wires them together with `increment()`, `decrement()`, and `reset()` methods that update the model and refresh the view. Write a `main` that demonstrates incrementing twice, decrementing once, and resetting.",
`class CounterModel {
    // TODO: private count field, increment, decrement, reset, getCount
}

class CounterView {
    // TODO: display(int count) prints "Count: <count>"
}

class CounterController {
    // TODO: constructor(model, view), increment(), decrement(), reset()
    // each method updates model then calls view.display(model.getCount())
}

class Main {
    public static void main(String[] args) {
        // TODO: create model, view, controller and demonstrate
    }
}`,
`class CounterModel {
    private int count = 0;
    public void increment() { count++; }
    public void decrement() { count--; }
    public void reset()     { count = 0; }
    public int  getCount()  { return count; }
}

class CounterView {
    public void display(int count) {
        System.out.println("Count: " + count);
    }
}

class CounterController {
    private final CounterModel model;
    private final CounterView  view;

    CounterController(CounterModel model, CounterView view) {
        this.model = model;
        this.view  = view;
    }

    public void increment() { model.increment(); view.display(model.getCount()); }
    public void decrement() { model.decrement(); view.display(model.getCount()); }
    public void reset()     { model.reset();     view.display(model.getCount()); }
}

class Main {
    public static void main(String[] args) {
        CounterController ctrl = new CounterController(new CounterModel(), new CounterView());
        ctrl.increment(); // Count: 1
        ctrl.increment(); // Count: 2
        ctrl.decrement(); // Count: 1
        ctrl.reset();     // Count: 0
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 6. WAR and JAR Files
// ─────────────────────────────────────────────
const TOPIC_WAR_JAR = {
  id: "war-jar",
  title: "WAR and JAR Files",
  courseId: "java-advanced",
  section: "deployment",
  prev: "mvc-dp",
  next: "tomcat",

  introduction:
    "JAR (Java ARchive) and WAR (Web ARchive) are zip-based packaging formats that bundle compiled classes and resources for distribution and deployment. " +
    "A standard JAR contains `.class` files, a `MANIFEST.MF` that optionally declares a `Main-Class` for executable JARs, and library dependencies. " +
    "A Fat/Uber JAR (produced by Spring Boot's Maven plugin) bundles all transitive dependencies inside one JAR so it can be launched with a simple `java -jar app.jar`. " +
    "A WAR file follows a strict directory layout (`WEB-INF/classes`, `WEB-INF/lib`, `WEB-INF/web.xml`) understood by servlet containers like Tomcat, so they can unpack and run the web application. " +
    "Enterprise EAR files (bundling multiple WARs and EJB JARs) are rare in modern microservice architectures.",

  realWorldAnalogy: {
    title: "Packed Suitcases",
    body:
      "A JAR is like a carry-on bag: it contains everything a specific piece of software needs (your clothes/classes) neatly packed in a known format. " +
      "A Fat JAR is like a bag that also contains a complete wardrobe for every possible occasion — self-contained, no borrowing from the airline (runtime classpath). " +
      "A WAR is like a bag designed specifically for a hotel stay (servlet container): it follows the hotel's rules about which compartment holds which items (WEB-INF/classes, WEB-INF/lib), and the hotel (Tomcat) knows exactly where to look for each one."
  },

  conceptSteps: [
    {
      step: 1,
      title: "JAR Structure, MANIFEST.MF, and Maven Packaging",
      explanation:
        "The `META-INF/MANIFEST.MF` file inside a JAR defines metadata: `Main-Class` makes the JAR executable (`java -jar app.jar`), `Class-Path` lists external JARs, and `Implementation-Version` stores the build version. " +
        "Running `mvn package` with the `maven-jar-plugin` produces `target/app.jar`. " +
        "The Spring Boot Maven plugin's `repackage` goal rewrites the JAR to a Fat JAR with a custom launcher that extracts and loads nested dependency JARs.",
      code:
`# META-INF/MANIFEST.MF (inside a standard executable JAR)
Manifest-Version: 1.0
Main-Class: com.example.Main
Implementation-Title: My Application
Implementation-Version: 1.0.0

# pom.xml — standard JAR (default packaging)
<packaging>jar</packaging>

# pom.xml — Spring Boot Fat JAR (repackages to embed all deps)
<build>
  <plugins>
    <plugin>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-maven-plugin</artifactId>
    </plugin>
  </plugins>
</build>

# Build and run Fat JAR
mvn clean package
java -jar target/myapp-1.0.0.jar

# Inspect JAR contents
jar tf target/myapp-1.0.0.jar | head -20`
    },
    {
      step: 2,
      title: "WAR Structure and Servlet Container Deployment",
      explanation:
        "A WAR file has a mandatory directory structure: `WEB-INF/classes/` holds compiled servlets and other classes; `WEB-INF/lib/` holds dependency JARs; `WEB-INF/web.xml` is the deployment descriptor (optional since Servlet 3.0 with annotation-based config). " +
        "Static resources (HTML, CSS, JS, images) go in the WAR root or `WEB-INF/resources/`. " +
        "Deploying to Tomcat is as simple as copying the WAR into `$TOMCAT_HOME/webapps/` — Tomcat auto-deploys it when it detects the file.",
      code:
`# WAR directory layout
myapp.war
├── index.html                    # static resources at WAR root
├── css/
│   └── style.css
├── WEB-INF/
│   ├── web.xml                   # deployment descriptor
│   ├── classes/
│   │   └── com/example/
│   │       ├── HelloServlet.class
│   │       └── AppConfig.class
│   └── lib/
│       ├── spring-webmvc-6.1.jar
│       └── jackson-databind-2.16.jar
└── META-INF/
    └── MANIFEST.MF

# pom.xml — set packaging to war
<packaging>war</packaging>

# Deploy to Tomcat (copy WAR to webapps folder)
cp target/myapp.war $TOMCAT_HOME/webapps/

# Tomcat auto-deploys and the app is reachable at:
# http://localhost:8080/myapp/`
    },
    {
      step: 3,
      title: "Spring Boot WAR and Choosing JAR vs WAR",
      explanation:
        "By default Spring Boot produces a Fat JAR with an embedded Tomcat. To deploy on an external Tomcat, change `<packaging>war</packaging>` and extend `SpringBootServletInitializer`, overriding `configure()` to register the application. " +
        "The `spring-boot-starter-tomcat` dependency must be declared `<scope>provided</scope>` so the embedded Tomcat is not packaged (the external Tomcat provides it). " +
        "Rule of thumb: use Fat JAR for microservices and cloud deployments (simpler, self-contained); use WAR when you must deploy to an organisation-managed Tomcat or JBoss cluster.",
      code:
`// Spring Boot: extend SpringBootServletInitializer for WAR deployment
@SpringBootApplication
public class MyApplication extends SpringBootServletInitializer {
    @Override
    protected SpringApplicationBuilder configure(SpringApplicationBuilder builder) {
        return builder.sources(MyApplication.class);
    }
    public static void main(String[] args) {
        SpringApplication.run(MyApplication.class, args);
    }
}

// pom.xml changes for WAR
<packaging>war</packaging>

<dependencies>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-tomcat</artifactId>
    <scope>provided</scope>   <!-- exclude embedded Tomcat from WAR -->
  </dependency>
</dependencies>

// JAR vs WAR decision guide:
// Fat JAR  → Docker, Kubernetes, cloud functions, simple systemd service
// WAR      → existing Tomcat/JBoss fleet, shared server, enterprise mandate`
    }
  ],

  keyTakeaways: [
    "A JAR is a zip of .class files + MANIFEST.MF; declaring Main-Class makes it executable with java -jar.",
    "Spring Boot's maven plugin creates a Fat/Uber JAR that embeds all dependencies — no external classpath needed.",
    "WAR requires the WEB-INF/classes, WEB-INF/lib, and optionally WEB-INF/web.xml structure for servlet containers.",
    "Deploying a WAR to Tomcat is as simple as copying it into $TOMCAT_HOME/webapps/.",
    "Spring Boot WAR requires extending SpringBootServletInitializer and marking spring-boot-starter-tomcat as provided.",
    "Choose Fat JAR for modern cloud/container deployments; use WAR only when an external Tomcat/JBoss is required."
  ],

  practiceQuestions: [
    mcq(
      "war-jar-q1",
      "Which Maven configuration is required to exclude the embedded Tomcat from a Spring Boot WAR file intended for an external Tomcat server?",
      [
        "Set spring-boot-starter-web scope to 'test'.",
        "Remove the spring-boot-maven-plugin from the build.",
        "Declare spring-boot-starter-tomcat with scope 'provided'.",
        "Set the packaging element to 'ear' instead of 'war'."
      ],
      "Declare spring-boot-starter-tomcat with scope 'provided'.",
      "Marking spring-boot-starter-tomcat as 'provided' tells Maven not to include Tomcat JARs in the WAR's WEB-INF/lib. The external Tomcat container provides these JARs at runtime. Without this, you'd have two conflicting Tomcat instances — the embedded one inside the WAR and the external container."
    ),
    mcq(
      "war-jar-q2",
      "Where should compiled servlet `.class` files be placed inside a WAR file?",
      [
        "In the WAR root directory alongside HTML files.",
        "In META-INF/classes/.",
        "In WEB-INF/classes/.",
        "In WEB-INF/lib/ alongside JAR dependencies."
      ],
      "In WEB-INF/classes/.",
      "The WAR specification defines WEB-INF/classes/ as the location for compiled Java classes (servlets, filters, listeners, etc.). WEB-INF/lib/ is for JAR dependencies. The WAR root holds static resources (HTML, CSS, JS). WEB-INF/ itself is not directly accessible by client browsers — only the servlet container reads it."
    ),
    coding(
      "war-jar-c1",
      "Write the Maven `pom.xml` snippet (just the relevant sections) to configure a Spring Boot project to produce both a runnable Fat JAR (default) AND, when a `war` profile is active, switch to WAR packaging with embedded Tomcat excluded. Also write the Java class that enables WAR deployment.",
`<!-- pom.xml: default packaging is jar -->
<packaging>???</packaging>

<dependencies>
  <!-- TODO: add web starter -->
  <!-- TODO: add tomcat as provided for WAR profile -->
</dependencies>

<build>
  <plugins>
    <!-- TODO: spring-boot-maven-plugin -->
  </plugins>
</build>

<!-- TODO: profiles section for 'war' profile -->

// TODO: Java class that extends SpringBootServletInitializer`,
`<!-- pom.xml default: produces Fat JAR -->
<packaging>jar</packaging>

<dependencies>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
  </dependency>
</dependencies>

<build>
  <plugins>
    <plugin>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-maven-plugin</artifactId>
    </plugin>
  </plugins>
</build>

<profiles>
  <profile>
    <id>war</id>
    <packaging>war</packaging>
    <dependencies>
      <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-tomcat</artifactId>
        <scope>provided</scope>
      </dependency>
    </dependencies>
  </profile>
</profiles>

// Java: enable WAR deployment on external Tomcat
@SpringBootApplication
public class Application extends SpringBootServletInitializer {
    @Override
    protected SpringApplicationBuilder configure(SpringApplicationBuilder builder) {
        return builder.sources(Application.class);
    }
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}
// Build WAR: mvn clean package -P war
// Deploy:    cp target/app.war $TOMCAT_HOME/webapps/`
    )
  ]
};

// ─────────────────────────────────────────────
// 7. Apache Tomcat
// ─────────────────────────────────────────────
const TOPIC_TOMCAT = {
  id: "tomcat",
  title: "Apache Tomcat",
  courseId: "java-advanced",
  section: "deployment",
  prev: "war-jar",
  next: "app-deployment",

  introduction:
    "Apache Tomcat is an open-source servlet container and HTTP server maintained by the Apache Software Foundation. " +
    "It implements the Java Servlet and JavaServer Pages (JSP) specifications and is the most widely deployed Java web server in the world. " +
    "Tomcat's architecture has three main engines: Catalina (the servlet engine that processes Servlet API calls), Coyote (the HTTP/HTTPS connector that handles raw TCP/IP), and Jasper (the JSP compiler that converts JSP files to servlets). " +
    "Tomcat 9 targets Jakarta EE 8 (Servlet 4.0, still under the `javax.*` namespace); Tomcat 10+ migrates to the `jakarta.*` namespace mandated by Jakarta EE 9 and later — a breaking change that requires updating all imports in existing applications.",

  realWorldAnalogy: {
    title: "A Post Office",
    body:
      "Tomcat is like a post office building. The entrance counter (Coyote) accepts incoming letters (HTTP requests) from the street (internet). " +
      "The mail-sorting department (Catalina) reads the address (URL path) and routes each letter to the correct mailbox tenant (web application WAR). " +
      "The print shop on the upper floor (Jasper) handles letters written in a special template language (JSP) by converting them into standard typed letters before delivery. " +
      "Multiple tenants (web applications) share the same building without interfering with each other."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Tomcat Architecture: Catalina, Coyote, and Jasper",
      explanation:
        "Catalina is the core servlet container. It manages the lifecycle of web applications, dispatches requests to the correct servlet, and handles session management. " +
        "Coyote is the connector layer; it listens on TCP ports (8080 for HTTP, 8443 for HTTPS, 8009 for legacy AJP to Apache httpd) and translates raw bytes into `HttpServletRequest` objects passed to Catalina. " +
        "Jasper compiles `.jsp` files into Java servlet source code the first time they are requested, caches the compiled bytecode in the `work/` directory, and auto-recompiles when the JSP file changes.",
      code:
`# Tomcat directory layout
$CATALINA_HOME/
├── bin/                   # startup.sh, shutdown.sh, catalina.sh
├── conf/
│   ├── server.xml         # main config: Connectors, Hosts, Contexts
│   ├── context.xml        # per-webapp defaults (data sources, valve)
│   ├── web.xml            # global servlet mappings and defaults
│   └── tomcat-users.xml   # manager-app credentials
├── webapps/               # drop WAR files here for auto-deployment
│   ├── ROOT/              # app served at http://host/
│   ├── manager/           # Tomcat Manager web UI
│   └── myapp.war          # your application
├── logs/
│   ├── catalina.out       # main log
│   └── localhost.YYYY-MM-DD.log
├── work/
│   └── Catalina/localhost/myapp/  # Jasper compiled JSP classes
└── temp/`
    },
    {
      step: 2,
      title: "Configuring Connectors in server.xml",
      explanation:
        "The `<Connector>` element in `server.xml` defines how Coyote listens for requests. The default HTTP connector on port 8080 can be tuned with `maxThreads` (max concurrent requests), `connectionTimeout` (milliseconds), and `URIEncoding`. " +
        "HTTPS requires a `<Connector>` with `scheme='https'`, a keystore, and either Java JSSE (traditional) or OpenSSL (via `OpenSSLImplementation`). " +
        "The AJP connector (port 8009) is used when Apache httpd proxies to Tomcat via mod_jk; disable it if not needed for security.",
      code:
`<!-- conf/server.xml: common connector configurations -->

<!-- HTTP Connector (default) -->
<Connector port="8080"
           protocol="HTTP/1.1"
           maxThreads="200"
           connectionTimeout="20000"
           URIEncoding="UTF-8"
           redirectPort="8443" />

<!-- HTTPS Connector (TLS with Java keystore) -->
<Connector port="8443"
           protocol="org.apache.coyote.http11.Http11NioProtocol"
           maxThreads="150"
           SSLEnabled="true"
           scheme="https"
           secure="true">
  <SSLHostConfig>
    <Certificate certificateKeystoreFile="conf/keystore.jks"
                 certificateKeystorePassword="changeit"
                 type="RSA" />
  </SSLHostConfig>
</Connector>

<!-- AJP Connector — disable in server.xml if not using mod_jk -->
<!-- <Connector protocol="AJP/1.3" address="::1" port="8009" ... /> -->`
    },
    {
      step: 3,
      title: "Tomcat 9 vs Tomcat 10: javax → jakarta Namespace Migration",
      explanation:
        "Jakarta EE 9 (2020) renamed all `javax.*` packages to `jakarta.*` following Oracle's refusal to grant the trademark to the Eclipse Foundation. " +
        "Tomcat 9 implements Servlet 4.0 under `javax.servlet.*`. Tomcat 10.0+ implements Servlet 5.0+ under `jakarta.servlet.*`. " +
        "Applications compiled against Tomcat 9 (`javax`) will throw `ClassNotFoundException` or `NoClassDefFoundError` on Tomcat 10 without recompilation against the new Jakarta API. " +
        "The Apache Tomcat Migration Tool (`migrate.sh`) can batch-rename imports automatically.",
      code:
`// Tomcat 9 / Jakarta EE 8 (javax namespace)
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/hello")
public class HelloServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws javax.servlet.ServletException, java.io.IOException {
        resp.getWriter().println("Hello from Tomcat 9!");
    }
}

// Tomcat 10+ / Jakarta EE 9+ (jakarta namespace — breaking change)
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/hello")
public class HelloServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws jakarta.servlet.ServletException, java.io.IOException {
        resp.getWriter().println("Hello from Tomcat 10+!");
    }
}

# Use Apache Migration Tool to auto-convert javax → jakarta
java -jar migration-1.0.8.jar -source ./old-webapp -destination ./new-webapp`
    }
  ],

  keyTakeaways: [
    "Tomcat's three engines: Catalina (servlet container), Coyote (HTTP/AJP connector), Jasper (JSP compiler).",
    "server.xml controls ports, thread pools, TLS settings, and virtual hosts; webapps/ is the auto-deploy directory.",
    "Tomcat 9 uses javax.servlet.*; Tomcat 10+ uses jakarta.servlet.* — a breaking namespace change.",
    "The AJP connector (8009) should be disabled unless you are proxying from Apache httpd with mod_jk.",
    "Jasper compiles JSPs to servlets on first access and caches bytecode in work/ for performance.",
    "The Manager web app (/manager) allows remote WAR deployment and server monitoring via browser or Maven plugin."
  ],

  practiceQuestions: [
    mcq(
      "tomcat-q1",
      "Which Tomcat component is responsible for accepting raw HTTP TCP connections and translating them into HttpServletRequest objects?",
      [
        "Catalina",
        "Jasper",
        "Coyote",
        "The Manager application"
      ],
      "Coyote",
      "Coyote is Tomcat's HTTP/1.1 connector. It listens on the configured TCP port (default 8080), handles the raw socket I/O, and constructs HttpServletRequest/HttpServletResponse objects that Catalina then dispatches to the correct servlet. Catalina is the servlet engine, and Jasper handles JSP compilation."
    ),
    mcq(
      "tomcat-q2",
      "What breaking change was introduced in Tomcat 10 that requires recompilation of applications from Tomcat 9?",
      [
        "The webapps/ directory was renamed to deployments/.",
        "All javax.servlet.* packages were renamed to jakarta.servlet.*.",
        "Tomcat 10 dropped support for HTTPS connectors.",
        "The server.xml format changed from XML to YAML."
      ],
      "All javax.servlet.* packages were renamed to jakarta.servlet.*.",
      "Jakarta EE 9 renamed all javax.* APIs to jakarta.* after Oracle withheld the javax trademark. Tomcat 10 implements the jakarta.servlet.* API. Applications compiled against javax.servlet (Tomcat 9) throw ClassNotFoundException on Tomcat 10 without recompilation. Apache provides a migration tool to automate the import renaming."
    ),
    coding(
      "tomcat-c1",
      "Write a complete `HelloServlet` class (using the Tomcat 10 / Jakarta EE 9 `jakarta.*` namespace) that responds to GET `/greet?name=Alice` with `Hello, Alice!` and to GET `/greet` (no name param) with `Hello, World!`. Include the `@WebServlet` annotation.",
`// Use jakarta.* imports (Tomcat 10+)
// TODO: imports

// TODO: @WebServlet annotation

public class HelloServlet /* TODO: extend correct class */ {
    @Override
    protected void doGet(/* TODO: params */) /* TODO: throws */ {
        // TODO: read 'name' param, default to "World"
        // TODO: write "Hello, <name>!" to response
    }
}`,
`import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;

@WebServlet("/greet")
public class HelloServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {
        String name = req.getParameter("name");
        if (name == null || name.isBlank()) name = "World";

        resp.setContentType("text/plain;charset=UTF-8");
        try (PrintWriter out = resp.getWriter()) {
            out.println("Hello, " + name + "!");
        }
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 8. Application Deployment
// ─────────────────────────────────────────────
const TOPIC_APP_DEPLOYMENT = {
  id: "app-deployment",
  title: "Application Deployment",
  courseId: "java-advanced",
  section: "deployment",
  prev: "tomcat",
  next: "env-config",

  introduction:
    "Deploying a Java application means making a packaged artifact (JAR or WAR) available to run in a target environment. " +
    "Traditional deployment copies a WAR into a Tomcat `webapps/` folder and relies on the server administrator to manage the process. " +
    "Modern deployment packages the entire application — JRE included — into a Docker image, pushed to a registry and pulled by Kubernetes. " +
    "A CI/CD pipeline automates the journey from a `git push` to a production deployment: source compiles to artifact, tests run, Docker image is built and pushed, and Kubernetes rolls out the new version with zero downtime using a rolling update strategy.",

  realWorldAnalogy: {
    title: "Opening a New Restaurant Branch",
    body:
      "Traditional deployment is like a head chef hand-delivering a printed recipe book to each restaurant location and hoping the local kitchen has all the same ingredients (dependencies). " +
      "Docker is like shipping a complete, fully-equipped pop-up kitchen container — same contents, same environment, anywhere in the world. " +
      "Kubernetes is the logistics company that decides how many container kitchens to run, replaces broken ones automatically, and rolls out a new menu one kitchen at a time so diners never see a service interruption."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Traditional and Spring Boot Fat-JAR Deployment",
      explanation:
        "Traditional WAR deployment: copy `myapp.war` to `$TOMCAT_HOME/webapps/` and Tomcat deploys it at startup or hot-deploys it while running. " +
        "Spring Boot Fat-JAR deployment: run `java -jar app.jar` directly (embedded Tomcat is inside). " +
        "For Linux production servers, register the JAR as a `systemd` service so it restarts on failure and starts on boot. " +
        "An Nginx reverse proxy in front handles TLS termination, load balancing, and serves static files efficiently.",
      code:
`# ── systemd unit file: /etc/systemd/system/myapp.service ──
[Unit]
Description=My Spring Boot Application
After=network.target

[Service]
User=appuser
WorkingDirectory=/opt/myapp
ExecStart=/usr/bin/java -jar /opt/myapp/app.jar \
    --spring.profiles.active=prod \
    --server.port=8080
SuccessExitStatus=143
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target

# Enable and start
sudo systemctl daemon-reload
sudo systemctl enable myapp
sudo systemctl start  myapp
sudo systemctl status myapp

# ── Nginx reverse proxy (TLS termination) ──
server {
    listen 443 ssl;
    server_name app.example.com;
    ssl_certificate     /etc/letsencrypt/live/app.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/app.example.com/privkey.pem;

    location / {
        proxy_pass         http://127.0.0.1:8080;
        proxy_set_header   Host              $host;
        proxy_set_header   X-Real-IP         $remote_addr;
        proxy_set_header   X-Forwarded-Proto https;
    }
}`
    },
    {
      step: 2,
      title: "Docker: Multi-Stage Builds and Container Deployment",
      explanation:
        "A multi-stage Dockerfile first builds the JAR inside a Maven image (all build tools available) and then copies only the final JAR into a minimal JRE runtime image. " +
        "This keeps the production image small (no `mvn`, no source code) and reduces the attack surface. " +
        "Build the image with `docker build`, push it to a registry, and run it with `docker run`. " +
        "In production, Docker Compose orchestrates multi-container stacks (app + database + cache) with a single `docker-compose up`.",
      code:
`# ── Dockerfile (multi-stage build) ──
# Stage 1: Build
FROM maven:3.9-eclipse-temurin-21 AS builder
WORKDIR /build
COPY pom.xml .
RUN mvn dependency:go-offline -q        # cache deps layer
COPY src/ src/
RUN mvn package -DskipTests -q

# Stage 2: Runtime (small JRE-only image)
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /build/target/app.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]

# ── Build and run ──
docker build -t myapp:1.0.0 .
docker run -d -p 8080:8080 \
    -e SPRING_PROFILES_ACTIVE=prod \
    --name myapp \
    myapp:1.0.0

# ── docker-compose.yml (app + postgres) ──
version: "3.9"
services:
  app:
    image: myapp:1.0.0
    ports: ["8080:8080"]
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://db:5432/appdb
    depends_on: [db]
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: appdb
      POSTGRES_PASSWORD: secret`
    },
    {
      step: 3,
      title: "Kubernetes Deployment and Zero-Downtime Rolling Updates",
      explanation:
        "A Kubernetes `Deployment` YAML declares the desired state: which image, how many replicas, resource limits, and the rolling update strategy. " +
        "A `Service` exposes the pods via a stable ClusterIP (internal) or LoadBalancer (external) IP — clients never talk to individual pods. " +
        "A rolling update (`maxUnavailable: 0`, `maxSurge: 1`) brings up new pods before terminating old ones, ensuring zero downtime. " +
        "Readiness probes (`/actuator/health`) gate traffic: a pod only receives requests when it is fully initialised.",
      code:
`# ── k8s/deployment.yaml ──
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp
spec:
  replicas: 3
  selector:
    matchLabels: { app: myapp }
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 0   # never take pods offline before new ones are ready
      maxSurge: 1         # allow one extra pod during rollout
  template:
    metadata:
      labels: { app: myapp }
    spec:
      containers:
        - name: myapp
          image: registry.example.com/myapp:1.0.0
          ports: [{ containerPort: 8080 }]
          env:
            - { name: SPRING_PROFILES_ACTIVE, value: prod }
          readinessProbe:
            httpGet: { path: /actuator/health, port: 8080 }
            initialDelaySeconds: 20
            periodSeconds: 5
---
# ── k8s/service.yaml ──
apiVersion: v1
kind: Service
metadata: { name: myapp-svc }
spec:
  type: LoadBalancer
  selector: { app: myapp }
  ports: [{ port: 80, targetPort: 8080 }]

# Deploy
kubectl apply -f k8s/
# Rolling update: just push a new image tag
kubectl set image deployment/myapp myapp=registry.example.com/myapp:1.1.0`
    },
  ],

  keyTakeaways: [
    "Register Spring Boot Fat JARs as systemd services for reliable process management on Linux servers.",
    "Multi-stage Docker builds keep production images small by separating the Maven build environment from the JRE runtime.",
    "Kubernetes Deployments with RollingUpdate strategy and readiness probes enable zero-downtime releases.",
    "A Kubernetes Service provides a stable IP/DNS in front of dynamically scheduled pods.",
    "CI/CD pipeline: code push → mvn package → docker build/push → kubectl rollout = fully automated delivery.",
    "Never hard-code configuration (DB URLs, secrets) in Dockerfiles or Kubernetes YAML — externalise via environment variables or ConfigMaps."
  ],

  practiceQuestions: [
    mcq(
      "app-deployment-q1",
      "In a multi-stage Dockerfile for a Spring Boot application, what is the main benefit of using a separate build stage (Maven image) and a runtime stage (JRE image)?",
      [
        "It allows the application to be deployed on both Linux and Windows simultaneously.",
        "It produces a smaller production image by excluding build tools and source code from the final image.",
        "It enables the Docker image to connect to Kubernetes without additional configuration.",
        "It automatically generates Kubernetes Deployment YAML from the Dockerfile."
      ],
      "It produces a smaller production image by excluding build tools and source code from the final image.",
      "The build stage uses a full Maven + JDK image (hundreds of MB) with all the tools needed to compile and package. The runtime stage starts fresh from a minimal JRE-only base image and copies only the final app.jar. This yields a much smaller production image (no Maven, no source code, no JDK) with a reduced attack surface."
    ),
    mcq(
      "app-deployment-q2",
      "What Kubernetes resource provides a stable IP address and DNS name so client applications can reach pods even as they are recreated during rolling updates?",
      [
        "ConfigMap",
        "Deployment",
        "Service",
        "PersistentVolumeClaim"
      ],
      "Service",
      "Individual pods get new IP addresses each time they are scheduled. A Kubernetes Service provides a stable virtual IP (ClusterIP) and DNS name that always routes to the matching live pods via label selectors. During a rolling update, the Service seamlessly shifts traffic from old pods to new ones as they pass their readiness probes."
    ),
    coding(
      "app-deployment-c1",
      "Write a minimal multi-stage `Dockerfile` for a Spring Boot application. Stage 1 uses `maven:3.9-eclipse-temurin-21` to build the JAR (skip tests). Stage 2 uses `eclipse-temurin:21-jre-alpine` to run it. The final image should expose port 8080 and set the active profile to `prod` via an ENV instruction.",
`# Stage 1: Build
FROM ??? AS builder
WORKDIR /build
# TODO: copy pom.xml and download deps
# TODO: copy source and package

# Stage 2: Runtime
FROM ???
WORKDIR /app
# TODO: copy JAR from builder
# TODO: expose port
# TODO: set SPRING_PROFILES_ACTIVE env var
# TODO: entry point`,
`# Stage 1: Build
FROM maven:3.9-eclipse-temurin-21 AS builder
WORKDIR /build
COPY pom.xml .
RUN mvn dependency:go-offline -q
COPY src/ src/
RUN mvn package -DskipTests -q

# Stage 2: Runtime
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /build/target/*.jar app.jar
EXPOSE 8080
ENV SPRING_PROFILES_ACTIVE=prod
ENTRYPOINT ["java", "-jar", "app.jar"]`
    )
  ]
};

// ─────────────────────────────────────────────
// 9. Environment Configuration
// ─────────────────────────────────────────────
const TOPIC_ENV_CONFIG = {
  id: "env-config",
  title: "Environment Configuration",
  courseId: "java-advanced",
  section: "deployment",
  prev: "app-deployment",
  next: "iv-servlet-vs-jsp",

  introduction:
    "The Twelve-Factor App methodology's third factor states: 'store config in the environment', not in code or version-controlled files. " +
    "Configuration includes anything that varies between environments: database URLs, API keys, feature flags, thread-pool sizes. " +
    "Java applications can receive configuration from OS environment variables (highest priority in Spring Boot), `.properties`/`.yml` files, Kubernetes ConfigMaps and Secrets, HashiCorp Vault, or cloud-managed stores like AWS Parameter Store and Secrets Manager. " +
    "Spring Boot's `@Value` and `@ConfigurationProperties` bind external configuration to Java fields, while Spring Profiles (`application-prod.properties`) let you maintain one codebase for all environments without `if (env == 'prod')` branches.",

  realWorldAnalogy: {
    title: "A Restaurant's Secret Sauce Recipe",
    body:
      "The chef's recipe (code) stays the same in every city. " +
      "But each city's restaurant manager (environment) provides the local ingredients list (configuration): which local suppliers to use, the regional spice preferences, and the health-board contact number. " +
      "These are pinned to the kitchen wall (environment variables) — not written into the recipe book — so changing a supplier does not require reprinting the entire cookbook (redeploying the application)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Spring Boot Config Priority and Spring Profiles",
      explanation:
        "Spring Boot resolves configuration from many sources in priority order: (1) OS environment variables and JVM system properties override everything. " +
        "(2) `application-{profile}.properties` overrides `application.properties`. " +
        "(3) `application.properties` is the base. " +
        "Activating a profile via `SPRING_PROFILES_ACTIVE=prod` or `--spring.profiles.active=prod` causes Spring Boot to also load `application-prod.properties`, with its values taking precedence over the base file. " +
        "This lets you maintain one codebase while having dev, test, staging, and prod configurations side by side.",
      code:
`# application.properties (base — all environments)
server.port=8080
app.name=MyService
spring.datasource.driver-class-name=org.postgresql.Driver
logging.level.com.example=INFO

# application-dev.properties (dev only)
spring.datasource.url=jdbc:postgresql://localhost:5432/devdb
spring.datasource.username=dev_user
spring.datasource.password=dev_pass
logging.level.com.example=DEBUG   # verbose logging in dev

# application-prod.properties (prod only — no secrets here!)
spring.datasource.url=\${DB_URL}           # read from env var
spring.datasource.username=\${DB_USER}     # read from env var
spring.datasource.password=\${DB_PASSWORD} # read from env var
logging.level.com.example=WARN

# Activate prod profile
export SPRING_PROFILES_ACTIVE=prod
java -jar app.jar`
    },
    {
      step: 2,
      title: "@Value, @ConfigurationProperties, and Never Committing Secrets",
      explanation:
        "`@Value(\"${property.key}\")` injects a single property into a field; use `${key:default}` to provide a fallback. " +
        "`@ConfigurationProperties(prefix=\"app\")` binds an entire property subtree to a Java class — type-safe, IDE-autocomplete-friendly, and validatable with `@Validated`. " +
        "Never commit secrets (passwords, API keys) to Git, even in private repos. " +
        "Add `application-prod.properties`, `.env`, and `secrets.properties` to `.gitignore`. " +
        "Inject secrets at runtime via environment variables, Kubernetes Secrets, or a secrets manager.",
      code:
`// ── @Value injection ──
@RestController
public class InfoController {
    @Value("\${app.name}")
    private String appName;

    @Value("\${server.port:8080}")        // default 8080 if not set
    private int port;

    @GetMapping("/info")
    public String info() { return appName + " on port " + port; }
}

// ── @ConfigurationProperties (preferred for grouped config) ──
@Configuration
@ConfigurationProperties(prefix = "app.datasource")
@Validated
public class DataSourceConfig {
    @NotBlank private String url;
    @NotBlank private String username;
    private String password = "";       // injected from env at runtime
    @Min(1) @Max(50)
    private int maxPoolSize = 10;

    // Getters and setters omitted for brevity
}

# application.properties
app.datasource.url=\${DB_URL}
app.datasource.username=\${DB_USER}
app.datasource.password=\${DB_PASSWORD}
app.datasource.max-pool-size=20

# .gitignore — NEVER commit these
application-prod.properties
.env
secrets.properties
*.key
*.pem`
    },
    {
      step: 3,
      title: "Kubernetes ConfigMap/Secret, Vault, and AWS Parameter Store",
      explanation:
        "Kubernetes `ConfigMap` stores non-sensitive configuration key-value pairs and mounts them as environment variables or volume files in pods. " +
        "`Secret` (base64-encoded) stores sensitive values; use RBAC to restrict access. " +
        "HashiCorp Vault is the enterprise standard for secrets management: it issues short-lived dynamic credentials, rotates them automatically, and maintains an audit trail. " +
        "AWS Parameter Store (free, SSM) and Secrets Manager (paid, auto-rotation) are managed cloud alternatives that integrate with Spring Boot via the `spring-cloud-aws` starter.",
      code:
`# ── Kubernetes ConfigMap (non-sensitive) ──
apiVersion: v1
kind: ConfigMap
metadata: { name: myapp-config }
data:
  SPRING_PROFILES_ACTIVE: prod
  APP_MAX_POOL_SIZE: "20"
  LOG_LEVEL: WARN

# ── Kubernetes Secret (sensitive — base64 in YAML, real value in cluster) ──
apiVersion: v1
kind: Secret
metadata: { name: myapp-secrets }
type: Opaque
data:
  DB_URL:      amRiYzpwb3N0Z3Jlc3FsOi8v...   # base64
  DB_USER:     YWRtaW4=
  DB_PASSWORD: c3VwZXJzZWNyZXQ=

# ── Reference in Deployment ──
env:
  - name: SPRING_PROFILES_ACTIVE
    valueFrom:
      configMapKeyRef: { name: myapp-config, key: SPRING_PROFILES_ACTIVE }
  - name: DB_PASSWORD
    valueFrom:
      secretKeyRef: { name: myapp-secrets, key: DB_PASSWORD }

# ── Spring Cloud AWS + Parameter Store (application.properties) ──
# spring.config.import=aws-parameterstore:/config/myapp/
# Parameters stored at /config/myapp/db.url, /config/myapp/db.password
# are auto-injected into Spring's Environment at startup`
    },
  ],

  keyTakeaways: [
    "Store config in environment variables, not in code — the 12-Factor App principle #3.",
    "Spring Boot profile (application-prod.properties) overrides base properties; SPRING_PROFILES_ACTIVE activates it.",
    "OS environment variables and JVM system properties have the highest priority in Spring Boot's config hierarchy.",
    "@ConfigurationProperties is preferred over @Value for grouped configuration — type-safe and IDE-friendly.",
    "Never commit secrets to Git; inject them at runtime via env vars, Kubernetes Secrets, Vault, or AWS Parameter Store.",
    "Kubernetes ConfigMap holds non-sensitive config; Secret holds sensitive values — restrict Secret access with RBAC."
  ],

  practiceQuestions: [
    mcq(
      "env-config-q1",
      "In Spring Boot's configuration priority order, which source has the highest precedence?",
      [
        "application.properties in the JAR.",
        "application-prod.properties on the classpath.",
        "OS environment variables and JVM system properties (-D flags).",
        "@Value annotations in Java source code."
      ],
      "OS environment variables and JVM system properties (-D flags).",
      "Spring Boot resolves configuration from many sources in a defined order. OS environment variables and JVM system properties (-Dkey=value) override all file-based sources including application-{profile}.properties and application.properties. This design lets operations teams inject runtime config (DB URLs, secrets) without touching the packaged artifact."
    ),
    mcq(
      "env-config-q2",
      "What is the correct way to reference a sensitive value (e.g., DB password) in `application-prod.properties` so it is not committed to Git?",
      [
        "db.password=hardcoded_secret_value",
        "db.password=${DB_PASSWORD} — reference an environment variable that is injected at runtime.",
        "db.password=ENCRYPTED:xyz123 — Spring decrypts it automatically.",
        "db.password=@Secret(name='db-pass') — Spring Cloud annotation."
      ],
      "db.password=${DB_PASSWORD} — reference an environment variable that is injected at runtime.",
      "Using ${DB_PASSWORD} tells Spring Boot's Environment to resolve the value from an OS environment variable (or JVM property) named DB_PASSWORD at runtime. The properties file itself contains no secret and is safe to commit. The actual secret is injected by the deployment platform (Kubernetes Secret, CI/CD vault, or systemd EnvironmentFile)."
    ),
    coding(
      "env-config-c1",
      "Create a Spring Boot `@ConfigurationProperties` class `AppConfig` with prefix `app` that binds: `name` (String, required), `maxRetries` (int, default 3), `apiUrl` (String, required). Add JSR-303 `@NotBlank` on String fields. Also write an `application.properties` snippet that reads `apiUrl` from an environment variable `EXTERNAL_API_URL` and sets the other values directly. Finally, show how to inject `AppConfig` into a `@Service`.",
`// AppConfig.java
// TODO: @Configuration, @ConfigurationProperties(prefix="app"), @Validated
public class AppConfig {
    // TODO: fields with validation annotations
    // TODO: getters and setters
}

// application.properties
# TODO: app.name, app.max-retries, app.api-url (from env var)

// AppService.java
// TODO: @Service with AppConfig injected via constructor`,
`import jakarta.validation.constraints.NotBlank;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;
import org.springframework.validation.annotation.Validated;

@Configuration
@ConfigurationProperties(prefix = "app")
@Validated
public class AppConfig {
    @NotBlank
    private String name;

    private int maxRetries = 3;

    @NotBlank
    private String apiUrl;

    public String getName()           { return name; }
    public void   setName(String n)   { this.name = n; }
    public int    getMaxRetries()     { return maxRetries; }
    public void   setMaxRetries(int r){ this.maxRetries = r; }
    public String getApiUrl()         { return apiUrl; }
    public void   setApiUrl(String u) { this.apiUrl = u; }
}

# application.properties
app.name=PaymentService
app.max-retries=5
app.api-url=\${EXTERNAL_API_URL}    # injected from OS env var at runtime

// AppService.java
import org.springframework.stereotype.Service;

@Service
public class AppService {
    private final AppConfig config;

    AppService(AppConfig config) { this.config = config; }

    public void process() {
        System.out.println("Calling " + config.getApiUrl()
                + " (max retries: " + config.getMaxRetries() + ")");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────
export const ADV_JAVA_PART9 = {
  "java-advanced::design-patterns::singleton":       TOPIC_SINGLETON,
  "java-advanced::design-patterns::factory":         TOPIC_FACTORY,
  "java-advanced::design-patterns::builder-pattern": TOPIC_BUILDER_PATTERN,
  "java-advanced::design-patterns::dao-pattern":     TOPIC_DAO_PATTERN,
  "java-advanced::design-patterns::mvc-dp":          TOPIC_MVC_DP,
  "java-advanced::deployment::war-jar":              TOPIC_WAR_JAR,
  "java-advanced::deployment::tomcat":               TOPIC_TOMCAT,
  "java-advanced::deployment::app-deployment":       TOPIC_APP_DEPLOYMENT,
  "java-advanced::deployment::env-config":           TOPIC_ENV_CONFIG,
};
