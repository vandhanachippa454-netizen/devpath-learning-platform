// topicsCoreJava_part1.js — Core Java: OOP Concepts
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// 1. Classes and Objects
// ─────────────────────────────────────────────
const TOPIC_OOP_CLASSES_OBJECTS = {
  id: "oop-classes-objects",
  title: "Classes and Objects",
  courseId: "java-core",
  section: "oop-concepts",
  prev: null,
  next: "oop-constructors",

  introduction:
    "A class is a blueprint that defines the structure and behavior of objects; it lives in the JVM's Metaspace as class metadata while every object created from it resides on the Heap. " +
    "Java classes can contain fields (state), methods (behavior), constructors, instance initializer blocks, and static initializer blocks — each serving a distinct lifecycle role. " +
    "Understanding the object lifecycle — creation via `new`, active use, and eligibility for garbage collection — is essential for writing memory-efficient Java applications. " +
    "The `equals`/`hashCode` contract ensures objects behave correctly as keys in hash-based collections and in equality comparisons.",

  realWorldAnalogy: {
    title: "Architectural Blueprint vs. Built Houses",
    body:
      "A class is like an architect's blueprint for a house — it specifies the number of rooms, the layout, and the features, but it is not a house itself. " +
      "Every time you call `new House()`, you construct an actual house (an object) in memory using that blueprint. " +
      "The blueprint (class metadata) is stored once in a special area (Metaspace), while each built house (object) occupies its own plot of land on the Heap. " +
      "Just as two houses built from the same blueprint are distinct structures with their own addresses, two Java objects created from the same class are independent instances."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Class Anatomy: Fields, Methods, and Initializer Blocks",
      explanation:
        "A class body can contain: (1) instance fields that store per-object state, (2) static fields shared across all instances, (3) instance methods that operate on object state, " +
        "(4) an instance initializer block `{ }` that runs before every constructor, and (5) a static initializer block `static { }` that runs once when the class is first loaded by the ClassLoader.",
      code:
`public class Person {
    // Static field — shared across all Person instances
    private static int totalPersons = 0;

    // Instance fields
    private String name;
    private int age;

    // Static initializer block — runs once on class load
    static {
        System.out.println("Person class loaded into Metaspace.");
        totalPersons = 0;
    }

    // Instance initializer block — runs before every constructor
    {
        totalPersons++;
        System.out.println("Instance initializer: creating person #" + totalPersons);
    }

    // Constructor
    public Person(String name, int age) {
        this.name = name;
        this.age  = age;
    }

    public static int getTotalPersons() { return totalPersons; }
    public String getName()             { return name; }
    public int    getAge()              { return age; }
}`
    },
    {
      step: 2,
      title: "Memory Model: Metaspace and Heap",
      explanation:
        "When the JVM first references a class it loads the class metadata (field descriptors, method bytecode, static fields) into Metaspace (formerly PermGen). " +
        "Each `new Person(...)` call allocates a fresh object on the Heap; the object holds its instance fields plus a hidden reference to its class metadata. " +
        "Local variables and method call frames live on the Stack, while actual object data always lives on the Heap.",
      code:
`// Stack: holds references p1, p2
// Heap:  holds the actual Person objects
Person p1 = new Person("Alice", 30);   // Heap allocation #1
Person p2 = new Person("Bob",   25);   // Heap allocation #2

// p1 and p2 are independent objects; changing one does not affect the other
System.out.println(Person.getTotalPersons()); // 2

// When p1 goes out of scope (or is set to null), the object becomes
// eligible for Garbage Collection — the GC reclaims that Heap memory.
p1 = null;  // object formerly referenced by p1 is now GC-eligible`
    },
    {
      step: 3,
      title: "Object Lifecycle: Creation, Use, and GC Eligibility",
      explanation:
        "An object's lifecycle has three phases: (1) Creation — `new` allocates Heap memory, runs the constructor, and returns a reference; " +
        "(2) Active use — the reference is reachable from a live thread, so the GC will not collect it; " +
        "(3) GC eligibility — once no live thread can reach the object (no strong references remain), the GC may reclaim its Heap memory. " +
        "The `finalize()` method (deprecated since Java 9) was called before collection; prefer `try-with-resources` and `Cleaner` instead.",
      code:
`public static void demonstrateLifecycle() {
    // Phase 1: Creation
    Person p = new Person("Carol", 28);

    // Phase 2: Active use
    System.out.println("Hello, " + p.getName());

    // Phase 3: GC eligibility — p goes out of scope at end of method
    // OR explicitly:
    p = null;
    System.gc(); // hint to run GC (not guaranteed)
}`
    },
    {
      step: 4,
      title: "equals() and hashCode() Contract",
      explanation:
        "By default, `equals()` compares object references (same as `==`), and `hashCode()` returns a JVM-assigned integer. " +
        "You must override both together: if `a.equals(b)` is true then `a.hashCode()` must equal `b.hashCode()`. " +
        "This contract is required for correct behavior in `HashMap`, `HashSet`, and other hash-based collections. " +
        "Failing to override `hashCode()` when overriding `equals()` causes objects to 'disappear' inside hash collections.",
      code:
`@Override
public boolean equals(Object o) {
    if (this == o) return true;           // same reference
    if (!(o instanceof Person)) return false;
    Person other = (Person) o;
    return age == other.age && name.equals(other.name);
}

@Override
public int hashCode() {
    // Must be consistent with equals
    return java.util.Objects.hash(name, age);
}

@Override
public String toString() {
    return "Person{name='" + name + "', age=" + age + "}";
}`
    }
  ],

  keyTakeaways: [
    "A class is a blueprint stored in Metaspace; every `new` call creates a distinct object on the Heap.",
    "Static initializer blocks run once when the class is loaded; instance initializer blocks run before every constructor.",
    "Objects become eligible for garbage collection when no live thread holds a strong reference to them.",
    "Always override `hashCode()` whenever you override `equals()` to satisfy the contract required by hash-based collections.",
    "Instance fields belong to individual objects; static fields are shared by all instances of the class.",
    "Prefer `Objects.hash(...)` and `Objects.equals(...)` from `java.util` to write concise, null-safe `hashCode`/`equals` implementations."
  ],

  practiceQuestions: [
    mcq(
      "oop-co-q1",
      "Where does Java store class metadata (field descriptors, method bytecode, static fields) after a class is loaded?",
      ["Heap", "Stack", "Metaspace", "Code Cache"],
      "Metaspace",
      "Since Java 8, class metadata is stored in Metaspace (native memory), replacing the older PermGen space. The Heap holds object instances, and the Stack holds method frames and local references."
    ),
    mcq(
      "oop-co-q2",
      "Which statement about the equals/hashCode contract is TRUE?",
      [
        "If a.equals(b) is true, a.hashCode() and b.hashCode() may differ.",
        "If a.hashCode() == b.hashCode(), then a.equals(b) must be true.",
        "If a.equals(b) is true, then a.hashCode() must equal b.hashCode().",
        "hashCode() is only relevant for sorting, not equality."
      ],
      "If a.equals(b) is true, then a.hashCode() must equal b.hashCode().",
      "The contract states: equal objects must have equal hash codes. Two objects with the same hash code are NOT required to be equal (hash collision). Violating this rule causes objects to be 'lost' in HashMap/HashSet."
    ),
    coding(
      "oop-co-c1",
      "Create a `Book` class with fields `title` (String) and `isbn` (String). Add a static field `bookCount` that tracks the total number of Book objects ever created. Override `equals()` and `hashCode()` based on `isbn` alone (ISBNs uniquely identify books). Override `toString()` to return `Book{title='...', isbn='...'}`. Write a `main` method that creates two Book objects and prints the book count.",
`public class Book {
    // TODO: declare fields: title, isbn, static bookCount

    // TODO: constructor that increments bookCount

    // TODO: override equals() — based on isbn only

    // TODO: override hashCode() — based on isbn only

    // TODO: override toString()

    public static void main(String[] args) {
        // TODO: create two books, print bookCount
    }
}`,
`public class Book {
    private String title;
    private String isbn;
    private static int bookCount = 0;

    public Book(String title, String isbn) {
        this.title = title;
        this.isbn  = isbn;
        bookCount++;
    }

    public static int getBookCount() { return bookCount; }
    public String getTitle()         { return title; }
    public String getIsbn()          { return isbn; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Book)) return false;
        return isbn.equals(((Book) o).isbn);
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(isbn);
    }

    @Override
    public String toString() {
        return "Book{title='" + title + "', isbn='" + isbn + "'}";
    }

    public static void main(String[] args) {
        Book b1 = new Book("Effective Java", "978-0134685991");
        Book b2 = new Book("Clean Code",     "978-0132350884");
        System.out.println(Book.getBookCount()); // 2
        System.out.println(b1);                  // Book{title='Effective Java', isbn='978-0134685991'}
        System.out.println(b1.equals(b2));       // false
        Book b3 = new Book("Effective Java 3rd Ed", "978-0134685991");
        System.out.println(b1.equals(b3));       // true (same ISBN)
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 2. Constructors
// ─────────────────────────────────────────────
const TOPIC_OOP_CONSTRUCTORS = {
  id: "oop-constructors",
  title: "Constructors",
  courseId: "java-core",
  section: "oop-concepts",
  prev: "oop-classes-objects",
  next: "oop-this",

  introduction:
    "A constructor is a special method-like block that initializes a newly allocated object; it shares the class name and has no return type. " +
    "Java supports constructor overloading so you can create objects with different combinations of initial data, and constructor chaining (via `this()` or `super()`) eliminates code duplication across overloads. " +
    "A copy constructor creates a new object whose fields are initialized from an existing instance of the same class, providing a clean way to clone mutable objects. " +
    "Private constructors are a key tool for enforcing design patterns such as Singleton and utility classes where instantiation must be controlled.",

  realWorldAnalogy: {
    title: "Vehicle Assembly Line",
    body:
      "Think of constructors as different assembly-line configurations for building a car. " +
      "The no-argument constructor is like building a basic model with all default options; the parameterized constructor is like a custom order where the buyer specifies engine size, color, and trim. " +
      "Constructor chaining is like one assembly stage handing a partially built car to the next stage — instead of each stage starting from scratch, each builds on the previous work. " +
      "A private constructor is like a factory that deliberately has no public entrance — customers cannot walk in and build their own car; they must go through an official showroom (factory method)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Default, Parameterized, and Copy Constructors",
      explanation:
        "If you write no constructor Java inserts a public no-arg default constructor for you; once you write any constructor the default is suppressed. " +
        "A parameterized constructor accepts arguments to initialize fields at the moment of creation, avoiding a separate setter phase. " +
        "A copy constructor takes an instance of the same class and copies its fields, enabling a 'deep' or 'shallow' copy strategy.",
      code:
`public class BankAccount {
    private String owner;
    private double balance;
    private String accountNumber;

    // No-arg constructor — assigns defaults
    public BankAccount() {
        this("Unknown", 0.0, "ACC-0000");
    }

    // Parameterized constructor
    public BankAccount(String owner, double balance, String accountNumber) {
        this.owner         = owner;
        this.balance       = balance;
        this.accountNumber = accountNumber;
    }

    // Copy constructor — creates an independent clone
    public BankAccount(BankAccount source) {
        this(source.owner, source.balance, source.accountNumber);
    }
}`
    },
    {
      step: 2,
      title: "Constructor Overloading",
      explanation:
        "Multiple constructors with different parameter lists give callers flexibility in how they create objects. " +
        "Java resolves which constructor to call at compile time by matching the argument types — this is the same mechanism as method overloading. " +
        "Keeping overloaded constructors concise by delegating to a single 'master' constructor via `this()` ensures validation logic lives in one place.",
      code:
`public class BankAccount {
    private String owner;
    private double balance;
    private String accountNumber;

    // 1-arg: only owner, derive account number automatically
    public BankAccount(String owner) {
        this(owner, 0.0, generateAccountNumber());
    }

    // 2-arg: owner + initial balance
    public BankAccount(String owner, double initialBalance) {
        this(owner, initialBalance, generateAccountNumber());
    }

    // Master constructor — all validation here
    public BankAccount(String owner, double balance, String accountNumber) {
        if (balance < 0) throw new IllegalArgumentException("Balance cannot be negative");
        this.owner         = owner;
        this.balance       = balance;
        this.accountNumber = accountNumber;
    }

    private static String generateAccountNumber() {
        return "ACC-" + (int)(Math.random() * 9000 + 1000);
    }
}`
    },
    {
      step: 3,
      title: "Constructor Chaining with this() and super()",
      explanation:
        "`this(args)` must be the FIRST statement in a constructor; it delegates to another constructor in the SAME class, enabling the DRY principle. " +
        "`super(args)` also must be the FIRST statement; it delegates to a constructor in the PARENT class. " +
        "If you write neither, Java silently inserts `super()` (no-arg parent constructor), which fails at compile time if the parent has no no-arg constructor.",
      code:
`public class SavingsAccount extends BankAccount {
    private double interestRate;

    // Calls BankAccount(owner, balance, accountNumber) via super()
    public SavingsAccount(String owner, double balance, String accountNumber, double interestRate) {
        super(owner, balance, accountNumber);   // MUST be first
        this.interestRate = interestRate;
    }

    // Delegates to sibling constructor via this()
    public SavingsAccount(String owner) {
        this(owner, 0.0, "SAV-0000", 0.03);    // MUST be first
    }
}`
    },
    {
      step: 4,
      title: "Private Constructors: Singleton and Utility Classes",
      explanation:
        "Declaring a constructor `private` prevents any external code from calling `new ClassName()`. " +
        "The Singleton pattern uses a private constructor plus a static factory method (`getInstance()`) that returns the single shared instance. " +
        "Utility classes (like `java.lang.Math`) declare a private no-arg constructor to signal that the class should never be instantiated.",
      code:
`// Singleton pattern
public class DatabaseConnection {
    private static DatabaseConnection instance;

    private DatabaseConnection() {
        System.out.println("Connecting to DB...");
    }

    public static DatabaseConnection getInstance() {
        if (instance == null) {
            instance = new DatabaseConnection();
        }
        return instance;
    }
}

// Utility class — should never be instantiated
public final class MathUtils {
    private MathUtils() {
        throw new UnsupportedOperationException("Utility class");
    }

    public static int square(int n) { return n * n; }
}`
    }
  ],

  keyTakeaways: [
    "If you declare any constructor, Java no longer provides the default no-arg constructor; add it explicitly if needed.",
    "Use `this(args)` to chain to another constructor in the same class — it must be the very first statement.",
    "Use `super(args)` to call a parent constructor — also must be the very first statement, and Java inserts `super()` implicitly if omitted.",
    "A copy constructor gives you explicit control over shallow vs. deep copying, unlike `Object.clone()` which has pitfalls.",
    "Private constructors enforce Singleton pattern (one instance) and prevent instantiation of utility classes.",
    "Funnel all constructor overloads through one 'master' constructor to keep validation logic in a single place."
  ],

  practiceQuestions: [
    mcq(
      "oop-con-q1",
      "What happens if you define a parameterized constructor in a class but no no-arg constructor, and then write `new MyClass()`?",
      [
        "Java automatically provides a no-arg constructor, so it compiles fine.",
        "A compile-time error occurs because there is no matching no-arg constructor.",
        "A runtime NullPointerException is thrown.",
        "The parameterized constructor is called with default argument values."
      ],
      "A compile-time error occurs because there is no matching no-arg constructor.",
      "Java only inserts a default no-arg constructor when NO constructor is defined at all. Once you define any constructor, you must explicitly provide a no-arg constructor if you want `new MyClass()` to compile."
    ),
    mcq(
      "oop-con-q2",
      "In a constructor, `this(args)` and `super(args)` must both appear as the FIRST statement. What happens if you try to put BOTH in the same constructor?",
      [
        "Both execute; `this()` runs first, then `super()`.",
        "Compile error — only one of `this()` or `super()` can appear as the first statement.",
        "The compiler chooses whichever is more appropriate.",
        "Only `super()` executes; `this()` is ignored."
      ],
      "Compile error — only one of `this()` or `super()` can appear as the first statement.",
      "A constructor can contain either `this(args)` or `super(args)` as its first statement, but not both. `this()` delegates to another constructor in the same class, which eventually calls `super()` up the chain anyway."
    ),
    coding(
      "oop-con-c1",
      "Create a `Product` class with fields `name` (String), `price` (double), and `quantity` (int). Provide three constructors: (1) one that takes all three fields, (2) one that takes only `name` and `price` (quantity defaults to 1), and (3) a copy constructor. The master constructor should throw `IllegalArgumentException` if price is negative or quantity is less than 1. Demonstrate all three in `main`.",
`public class Product {
    private String name;
    private double price;
    private int quantity;

    // TODO: master constructor with validation

    // TODO: two-arg constructor delegating to master

    // TODO: copy constructor

    public String toString() {
        return "Product{name='" + name + "', price=" + price + ", qty=" + quantity + "}";
    }

    public static void main(String[] args) {
        // TODO: demonstrate all constructors
    }
}`,
`public class Product {
    private String name;
    private double price;
    private int quantity;

    // Master constructor
    public Product(String name, double price, int quantity) {
        if (price < 0)    throw new IllegalArgumentException("Price cannot be negative: " + price);
        if (quantity < 1) throw new IllegalArgumentException("Quantity must be >= 1: " + quantity);
        this.name     = name;
        this.price    = price;
        this.quantity = quantity;
    }

    // Two-arg — quantity defaults to 1
    public Product(String name, double price) {
        this(name, price, 1);
    }

    // Copy constructor
    public Product(Product source) {
        this(source.name, source.price, source.quantity);
    }

    @Override
    public String toString() {
        return "Product{name='" + name + "', price=" + price + ", qty=" + quantity + "}";
    }

    public static void main(String[] args) {
        Product p1 = new Product("Laptop", 999.99, 5);
        Product p2 = new Product("Mouse", 29.99);        // quantity = 1
        Product p3 = new Product(p1);                    // copy

        System.out.println(p1); // Product{name='Laptop', price=999.99, qty=5}
        System.out.println(p2); // Product{name='Mouse', price=29.99, qty=1}
        System.out.println(p3); // Product{name='Laptop', price=999.99, qty=5}

        try {
            new Product("Invalid", -5.0);
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 3. this Keyword
// ─────────────────────────────────────────────
const TOPIC_OOP_THIS = {
  id: "oop-this",
  title: "this Keyword",
  courseId: "java-core",
  section: "oop-concepts",
  prev: "oop-constructors",
  next: "oop-static",

  introduction:
    "The `this` keyword is a reference to the current object — the instance on which the method or constructor is currently executing. " +
    "Its most common use is disambiguating instance fields from constructor/method parameters that share the same name, but it has several other powerful applications. " +
    "Calling `this()` in a constructor delegates to another constructor in the same class, enabling constructor chaining without code duplication. " +
    "Returning `this` from methods enables the fluent Builder pattern, allowing multiple method calls to be chained in a single expression.",

  realWorldAnalogy: {
    title: "Self-Reference in Legal Documents",
    body:
      "In a legal contract, the phrase 'the undersigned' refers to the person who signed the document — a self-reference that unambiguously identifies which party is being discussed when the context might otherwise be unclear. " +
      "`this` in Java works the same way: it is the object's way of saying 'I am referring to myself, not to some local variable with the same name.' " +
      "When a contract clause says 'the undersigned may delegate tasks to the undersigned's representative,' the repetition of 'the undersigned' avoids ambiguity — just as `this.name = name` avoids the field/parameter ambiguity in Java constructors."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Disambiguating Fields from Parameters",
      explanation:
        "When a constructor or method parameter has the same name as an instance field, the parameter shadows the field. " +
        "Writing `this.fieldName` explicitly refers to the instance field, while bare `fieldName` refers to the local parameter. " +
        "Some teams avoid this entirely by prefixing fields (e.g., `_name`) or using a different naming convention, but `this.field = param` is the most idiomatic Java style.",
      code:
`public class Point {
    private double x;
    private double y;

    public Point(double x, double y) {
        // Without 'this', x = x assigns the parameter to itself — a bug!
        this.x = x;   // 'this.x' is the field; 'x' is the parameter
        this.y = y;
    }

    public void translate(double x, double y) {
        this.x += x;   // adds parameter x to field x
        this.y += y;
    }

    @Override
    public String toString() { return "(" + x + ", " + y + ")"; }
}`
    },
    {
      step: 2,
      title: "this() — Constructor Chaining",
      explanation:
        "`this(args)` must be the FIRST statement in a constructor and routes execution to a sibling constructor in the same class that matches the argument types. " +
        "This prevents duplicating initialization logic: all validation and assignment is in one place (the 'master' constructor) and lighter overloads delegate to it. " +
        "The chain must not be circular — `A` calling `B` calling `A` is a compile error.",
      code:
`public class Rectangle {
    private double width;
    private double height;
    private String color;

    // Master constructor
    public Rectangle(double width, double height, String color) {
        this.width  = width;
        this.height = height;
        this.color  = color;
    }

    // Delegates to master — default color
    public Rectangle(double width, double height) {
        this(width, height, "white");   // MUST be first statement
    }

    // Square — delegates to the two-arg constructor above
    public Rectangle(double side) {
        this(side, side);              // chains: this(side, side, "white")
    }
}`
    },
    {
      step: 3,
      title: "Passing this as an Argument",
      explanation:
        "You can pass `this` to another method or constructor to give it a reference to the current object. " +
        "This is commonly used in event listener registration (`button.addListener(this)`) and in patterns where one object registers itself with another. " +
        "Be cautious of 'escaping this' in constructors — passing `this` before the constructor finishes can expose a partially initialized object to other threads.",
      code:
`public class EventSource {
    private String name;
    private EventLogger logger;

    public EventSource(String name, EventLogger logger) {
        this.name   = name;
        this.logger = logger;
        logger.register(this);  // passing 'this' to register with logger
    }

    public void fireEvent(String event) {
        logger.log(this, event);  // pass current object for context
    }

    public String getName() { return name; }
}`
    },
    {
      step: 4,
      title: "Returning this — The Builder / Fluent Pattern",
      explanation:
        "A method that returns `this` (the current object) allows calls to be chained: `obj.setA(1).setB(2).setC(3)`. " +
        "This is the foundation of the Builder design pattern and fluent APIs like Java's `StringBuilder`. " +
        "It makes code more readable by collapsing multiple mutating statements into a single expressive line.",
      code:
`public class QueryBuilder {
    private String table;
    private String condition;
    private int limit = -1;

    public QueryBuilder from(String table) {
        this.table = table;
        return this;               // enables chaining
    }

    public QueryBuilder where(String condition) {
        this.condition = condition;
        return this;
    }

    public QueryBuilder limit(int n) {
        this.limit = n;
        return this;
    }

    public String build() {
        String sql = "SELECT * FROM " + table;
        if (condition != null) sql += " WHERE " + condition;
        if (limit > 0)         sql += " LIMIT " + limit;
        return sql;
    }
}

// Usage — fluent chaining via 'return this'
String sql = new QueryBuilder()
        .from("employees")
        .where("salary > 50000")
        .limit(10)
        .build();
// => "SELECT * FROM employees WHERE salary > 50000 LIMIT 10"`
    },
    {
      step: 5,
      title: "this Cannot Be Used in Static Context",
      explanation:
        "Static methods belong to the class, not to any specific instance, so there is no 'current object' and therefore no `this` reference. " +
        "Attempting to use `this` inside a static method is a compile-time error. " +
        "If you need object-level behavior inside a utility method, pass the object explicitly as a parameter instead.",
      code:
`public class Counter {
    private int count = 0;

    public void increment() {
        this.count++;       // valid: 'this' refers to the Counter instance
    }

    public static void reset(Counter c) {
        // this.count = 0;  // COMPILE ERROR: 'this' not allowed in static context
        c.count = 0;        // correct: pass the object explicitly
    }
}`
    }
  ],

  keyTakeaways: [
    "`this` refers to the current object instance and is only valid in non-static (instance) methods and constructors.",
    "Use `this.field = param` to resolve shadowing when a parameter name matches an instance field name.",
    "`this(args)` delegates to another constructor in the same class and must be the first statement; use it to centralize initialization logic.",
    "Passing `this` to other methods or registering it as a listener is valid but avoid 'escaping this' from a constructor before initialization completes.",
    "Returning `this` from setter-style methods enables the fluent/builder pattern, making object construction readable and expressive.",
    "Using `this` in a static method is a compile-time error because static context has no associated object instance."
  ],

  practiceQuestions: [
    mcq(
      "oop-this-q1",
      "What does `this()` (with no arguments) do when used as the first statement of a constructor?",
      [
        "Calls the no-arg constructor of the superclass.",
        "Calls the no-arg constructor of the current class.",
        "Creates a new instance of the current class.",
        "Prints the current object's memory address."
      ],
      "Calls the no-arg constructor of the current class.",
      "`this()` calls another constructor in the SAME class (constructor chaining). To call the parent's no-arg constructor you use `super()`. `this()` does not create a new instance — it just redirects initialization to a sibling constructor."
    ),
    mcq(
      "oop-this-q2",
      "Which of the following is a compile-time error?",
      [
        "Returning `this` from an instance method.",
        "Passing `this` as an argument to a method.",
        "Using `this.fieldName` inside an instance method.",
        "Using `this` inside a static method."
      ],
      "Using `this` inside a static method.",
      "Static methods are not associated with any object instance, so the `this` reference does not exist in a static context. The compiler reports this as an error: 'Cannot use this in a static context'."
    ),
    coding(
      "oop-this-c1",
      "Implement a `Pizza` class using the fluent Builder pattern. The class should have fields: `size` (String), `crust` (String), `toppings` (String). Add methods `setSize(String)`, `setCrust(String)`, and `addTopping(String)` — each returning `this` for chaining. Also add a two-arg constructor that uses `this()` to delegate to a three-arg master constructor with a default topping of 'cheese'. Add a `describe()` method that prints the pizza details.",
`public class Pizza {
    private String size;
    private String crust;
    private String toppings;

    // TODO: master constructor (size, crust, toppings)

    // TODO: two-arg constructor delegating via this()

    // TODO: setSize — returns this

    // TODO: setCrust — returns this

    // TODO: addTopping — returns this

    public void describe() {
        // TODO: print pizza details
    }

    public static void main(String[] args) {
        // TODO: demonstrate chaining and this() delegation
    }
}`,
`public class Pizza {
    private String size;
    private String crust;
    private String toppings;

    // Master constructor
    public Pizza(String size, String crust, String toppings) {
        this.size     = size;
        this.crust    = crust;
        this.toppings = toppings;
    }

    // Two-arg delegates via this() — default topping is "cheese"
    public Pizza(String size, String crust) {
        this(size, crust, "cheese");
    }

    public Pizza setSize(String size) {
        this.size = size;
        return this;           // fluent — return current object
    }

    public Pizza setCrust(String crust) {
        this.crust = crust;
        return this;
    }

    public Pizza addTopping(String topping) {
        this.toppings = (toppings == null) ? topping : toppings + ", " + topping;
        return this;
    }

    public void describe() {
        System.out.println("Pizza: " + size + " | Crust: " + crust + " | Toppings: " + toppings);
    }

    public static void main(String[] args) {
        // Fluent chaining via 'return this'
        new Pizza("Large", "thin")
                .addTopping("mushrooms")
                .addTopping("peppers")
                .describe();
        // Pizza: Large | Crust: thin | Toppings: cheese, mushrooms, peppers

        // this() delegation — default topping
        Pizza p2 = new Pizza("Medium", "thick");
        p2.describe();
        // Pizza: Medium | Crust: thick | Toppings: cheese
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 4. static Keyword
// ─────────────────────────────────────────────
const TOPIC_OOP_STATIC = {
  id: "oop-static",
  title: "static Keyword",
  courseId: "java-core",
  section: "oop-concepts",
  prev: "oop-this",
  next: "oop-final",

  introduction:
    "The `static` keyword declares that a member belongs to the class itself rather than to any particular instance. " +
    "Static variables are initialized once and shared across all instances, making them ideal for counters, constants, and caches. " +
    "Static methods can be called without creating an object (e.g., `Math.sqrt()`), but they cannot access instance fields or use `this`. " +
    "Static initializer blocks run exactly once when the JVM first loads the class, providing a hook for complex initialization that cannot be done in a field declaration.",

  realWorldAnalogy: {
    title: "Company-Wide Policy vs. Individual Employee Rules",
    body:
      "Imagine a company where each employee (object) has their own personal desk (instance fields) and personal work methods. " +
      "However, the company also has policies that apply to everyone — the company name, the WiFi password, the number of employees hired total. " +
      "These company-wide facts are 'static': they do not belong to any one employee; they belong to the company as a whole. " +
      "Static methods are like the HR hotline — you can call HR (the class) directly without going through a specific employee (instance), but HR cannot tell you about a specific employee's personal desk arrangement because HR operates at the company level."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Static Variables — Shared Class-Level State",
      explanation:
        "A static variable (also called a class variable) exists once in memory regardless of how many instances are created. " +
        "All instances read from and write to the same memory location. " +
        "Typical uses: counting instances, caching computed values, defining class-wide constants (typically combined with `final`).",
      code:
`public class Counter {
    private static int count = 0;   // one copy, shared by all instances
    private int id;

    public Counter() {
        count++;           // increment the shared counter
        this.id = count;   // assign a unique id to this instance
    }

    public static int getCount() { return count; }
    public int getId()            { return id; }
}

// Demonstration
Counter a = new Counter();  // count = 1
Counter b = new Counter();  // count = 2
Counter c = new Counter();  // count = 3
System.out.println(Counter.getCount()); // 3 — accessed via class, not instance`
    },
    {
      step: 2,
      title: "Static Methods — No this, No Instance Access",
      explanation:
        "Static methods belong to the class and can be called as `ClassName.method()`. " +
        "They cannot access instance fields or call instance methods directly (no `this` reference exists). " +
        "They CAN access other static members. Use them for utility/helper operations that do not depend on object state.",
      code:
`public final class MathUtil {
    // Prevent instantiation of utility class
    private MathUtil() {}

    public static int factorial(int n) {
        if (n < 0) throw new IllegalArgumentException("n must be >= 0");
        int result = 1;
        for (int i = 2; i <= n; i++) result *= i;
        return result;
    }

    public static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }
}

// Called on the class — no object needed
System.out.println(MathUtil.factorial(5)); // 120
System.out.println(MathUtil.isPrime(17));  // true`
    },
    {
      step: 3,
      title: "Static Initializer Blocks",
      explanation:
        "A static block `static { ... }` runs once when the class is loaded by the ClassLoader, before any constructor or static method call. " +
        "Use it for initialization that requires more logic than a simple field assignment — loading configuration, populating a lookup map, or establishing a resource pool. " +
        "Multiple static blocks execute in the order they appear in the class.",
      code:
`import java.util.HashMap;
import java.util.Map;

public class HttpStatusMessages {
    private static final Map<Integer, String> STATUS_MAP;

    // Static block — runs once when class is first loaded
    static {
        STATUS_MAP = new HashMap<>();
        STATUS_MAP.put(200, "OK");
        STATUS_MAP.put(201, "Created");
        STATUS_MAP.put(400, "Bad Request");
        STATUS_MAP.put(401, "Unauthorized");
        STATUS_MAP.put(404, "Not Found");
        STATUS_MAP.put(500, "Internal Server Error");
        System.out.println("HttpStatusMessages class loaded, " + STATUS_MAP.size() + " codes registered.");
    }

    public static String getMessage(int code) {
        return STATUS_MAP.getOrDefault(code, "Unknown Status");
    }
}`
    },
    {
      step: 4,
      title: "Static Nested Classes and Static Imports",
      explanation:
        "A static nested class is a class declared inside another class with `static`. It does NOT hold a reference to an instance of the outer class (unlike a regular inner class). " +
        "Static import (`import static`) lets you use static members of another class without the class name prefix — commonly used with `Math`, `Assert` (in tests), and similar utility classes.",
      code:
`// Static nested class
public class Outer {
    private static int outerStatic = 42;

    public static class StaticNested {
        public void show() {
            System.out.println("Outer static: " + outerStatic); // can access outer's statics
        }
    }
}

// Usage — no Outer instance needed
Outer.StaticNested nested = new Outer.StaticNested();
nested.show();

// Static import
import static java.lang.Math.PI;
import static java.lang.Math.sqrt;

double circumference = 2 * PI * 5;   // no 'Math.' prefix needed
double hypotenuse    = sqrt(9 + 16);`
    }
  ],

  keyTakeaways: [
    "Static variables exist once per class, not once per object — every instance shares the same static field.",
    "Static methods cannot use `this`, cannot access instance fields, and cannot call instance methods directly.",
    "Static initializer blocks execute once when the class is loaded — useful for complex initialization like populating maps or loading config.",
    "Static nested classes do not implicitly hold a reference to an outer class instance, making them more memory-efficient than inner classes.",
    "Static imports (`import static`) reduce verbosity when frequently using constants or utility methods from another class.",
    "Prefer `static final` fields for true constants; by convention, name them in UPPER_SNAKE_CASE."
  ],

  practiceQuestions: [
    mcq(
      "oop-static-q1",
      "A class has a static variable `int count = 0`. Three objects are created, each incrementing `count` in their constructor. What is the value of `count` after creating all three objects?",
      ["0", "1", "3", "Each object has its own count, so the answer cannot be determined."],
      "3",
      "A static variable is shared across all instances. Each constructor call increments the SAME `count` variable, so after three objects are created the value is 3."
    ),
    mcq(
      "oop-static-q2",
      "Which statement about static methods is CORRECT?",
      [
        "Static methods can access instance fields directly.",
        "Static methods can use the `this` keyword.",
        "Static methods can only be called on an instance, not on the class name.",
        "Static methods can access other static fields and call other static methods."
      ],
      "Static methods can access other static fields and call other static methods.",
      "Static methods operate at the class level with no `this` reference, so they cannot access instance fields or call instance methods directly. They CAN freely access static fields and other static methods of the same (or other) classes."
    ),
    coding(
      "oop-static-c1",
      "Create a `StudentRegistry` class with: (1) a static variable `enrolledCount` tracking the total number of students, (2) a static final constant `MAX_STUDENTS = 100`, (3) a static initializer block that prints a message when the class loads, (4) an instance method `enroll()` that increments `enrolledCount` if under the limit, and (5) a static method `getEnrolledCount()`. Write a `main` that creates three students and prints enrollment info.",
`public class StudentRegistry {
    // TODO: static final MAX_STUDENTS = 100
    // TODO: static enrolledCount = 0
    private String studentName;

    // TODO: static initializer block

    public StudentRegistry(String name) {
        this.studentName = name;
    }

    // TODO: enroll() instance method

    // TODO: getEnrolledCount() static method

    public static void main(String[] args) {
        // TODO: create 3 students, enroll them, print count
    }
}`,
`public class StudentRegistry {
    public static final int MAX_STUDENTS = 100;
    private static int enrolledCount = 0;
    private String studentName;
    private boolean isEnrolled = false;

    static {
        System.out.println("StudentRegistry loaded. Capacity: " + MAX_STUDENTS);
    }

    public StudentRegistry(String name) {
        this.studentName = name;
    }

    public void enroll() {
        if (isEnrolled) {
            System.out.println(studentName + " is already enrolled.");
            return;
        }
        if (enrolledCount >= MAX_STUDENTS) {
            System.out.println("Cannot enroll " + studentName + ": registry is full.");
            return;
        }
        enrolledCount++;
        isEnrolled = true;
        System.out.println(studentName + " enrolled. Total: " + enrolledCount);
    }

    public static int getEnrolledCount() { return enrolledCount; }

    public static void main(String[] args) {
        StudentRegistry s1 = new StudentRegistry("Alice");
        StudentRegistry s2 = new StudentRegistry("Bob");
        StudentRegistry s3 = new StudentRegistry("Carol");

        s1.enroll();
        s2.enroll();
        s3.enroll();
        s1.enroll(); // already enrolled

        System.out.println("Total enrolled: " + StudentRegistry.getEnrolledCount()); // 3
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 5. final Keyword
// ─────────────────────────────────────────────
const TOPIC_OOP_FINAL = {
  id: "oop-final",
  title: "final Keyword",
  courseId: "java-core",
  section: "oop-concepts",
  prev: "oop-static",
  next: "oop-encapsulation",

  introduction:
    "The `final` keyword in Java conveys immutability or prevent-extension intent at three levels: variables, methods, and classes. " +
    "A `final` variable can only be assigned once, providing a constant whose value cannot accidentally change after initialization. " +
    "A `final` method cannot be overridden by subclasses, locking down critical behavior; a `final` class cannot be subclassed at all — `String` and wrapper types like `Integer` are classic examples. " +
    "Java 8 introduced 'effectively final' — a variable that is never reassigned after initialization qualifies for use in lambda expressions and anonymous inner classes without the `final` keyword.",

  realWorldAnalogy: {
    title: "Constitutional Amendments vs. Ordinary Laws",
    body:
      "An ordinary law can be amended or overturned by a simple majority — it is mutable. " +
      "A constitutional provision, however, is far harder to change; think of it as 'effectively final' for the life of the government. " +
      "A `final` variable is like engraving a value in stone — once written it cannot be altered. " +
      "A `final` class is like a sealed, ratified treaty — no one can extend it or revise its terms. " +
      "A `final` method is like a specific clause that sub-organizations must follow exactly — they can add new clauses but cannot change this one."
  },

  conceptSteps: [
    {
      step: 1,
      title: "final Variables — Constants and Blank Finals",
      explanation:
        "A `final` local variable or field can be assigned only once. Attempting a second assignment is a compile error. " +
        "A `static final` field is a class constant, conventionally named in UPPER_SNAKE_CASE (e.g., `MAX_SIZE`, `PI`). " +
        "A 'blank final' is a `final` instance field that is NOT assigned at declaration; it MUST be assigned in every constructor, giving different instances different immutable values.",
      code:
`public class Circle {
    // Compile-time constant (static final)
    public static final double PI = 3.14159265358979;

    // Blank final — assigned in constructor, then immutable
    private final double radius;

    public Circle(double radius) {
        if (radius <= 0) throw new IllegalArgumentException("Radius must be positive");
        this.radius = radius;   // only assignment allowed
    }

    public double area()        { return PI * radius * radius; }
    public double circumference(){ return 2 * PI * radius; }

    // radius = 10;  // COMPILE ERROR — cannot reassign final field
}`
    },
    {
      step: 2,
      title: "final Methods — Preventing Override",
      explanation:
        "Marking a method `final` prevents any subclass from overriding it. " +
        "This is useful when a method implements an invariant that must hold true regardless of how the class is subclassed. " +
        "The Template Method pattern sometimes uses `final` to lock the algorithm skeleton while still allowing subclasses to fill in the steps.",
      code:
`public class Account {
    private double balance;

    public Account(double initialBalance) {
        this.balance = initialBalance;
    }

    // final — subclasses cannot override this security-critical logic
    public final void transfer(Account target, double amount) {
        if (amount <= 0 || amount > this.balance)
            throw new IllegalArgumentException("Invalid transfer amount");
        this.balance  -= amount;
        target.balance += amount;
    }

    public double getBalance() { return balance; }
}

public class SavingsAccount extends Account {
    public SavingsAccount(double balance) { super(balance); }

    // public void transfer(...) { ... }  // COMPILE ERROR — cannot override final method
}`
    },
    {
      step: 3,
      title: "final Classes — Preventing Subclassing",
      explanation:
        "A `final` class cannot be extended. This guarantees complete control over the class's behavior — no one can override any method. " +
        "`String`, `Integer`, `Double`, and all other primitive wrapper types in Java are `final`. " +
        "Making your own class `final` is appropriate for immutable value types or security-sensitive classes where subclassing could create vulnerabilities.",
      code:
`// final class — cannot be subclassed
public final class ImmutablePoint {
    private final double x;
    private final double y;

    public ImmutablePoint(double x, double y) {
        this.x = x;
        this.y = y;
    }

    public double getX() { return x; }
    public double getY() { return y; }

    // Returns a NEW point — original is unchanged
    public ImmutablePoint translate(double dx, double dy) {
        return new ImmutablePoint(x + dx, y + dy);
    }

    @Override
    public String toString() { return "(" + x + ", " + y + ")"; }
}

// public class MutablePoint extends ImmutablePoint { }  // COMPILE ERROR`
    },
    {
      step: 4,
      title: "Effectively Final — Java 8 Lambdas",
      explanation:
        "A variable is 'effectively final' if it is initialized once and never reassigned after that, even without the `final` keyword. " +
        "Java 8 requires that variables captured by lambda expressions and anonymous inner classes be either `final` or effectively final. " +
        "This ensures thread safety: the lambda may be executed in a different thread and needs a stable, frozen snapshot of captured variables.",
      code:
`import java.util.Arrays;
import java.util.List;

public class EffectivelyFinalDemo {
    public static void main(String[] args) {
        int multiplier = 3;    // effectively final — never reassigned

        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5);
        numbers.stream()
               .map(n -> n * multiplier)   // OK: multiplier is effectively final
               .forEach(System.out::println);

        // multiplier = 5;  // Uncommenting this makes it NOT effectively final
        //                  // => compile error in the lambda above
    }
}`
    }
  ],

  keyTakeaways: [
    "A `final` variable can be assigned exactly once; after that, any reassignment is a compile-time error.",
    "Blank finals are `final` instance fields not assigned at declaration — they must be assigned in every constructor.",
    "A `final` method locks its implementation: subclasses can add methods but cannot override the `final` one.",
    "A `final` class is the strongest guarantee — it cannot be extended at all; `String` and primitive wrappers use this.",
    "Effectively final (Java 8+): a variable that is never reassigned qualifies for use inside lambdas and anonymous classes without explicit `final`.",
    "`static final` constants should follow UPPER_SNAKE_CASE naming convention and are initialized at class-load time."
  ],

  practiceQuestions: [
    mcq(
      "oop-final-q1",
      "What is a 'blank final' in Java?",
      [
        "A final variable with value 0 or null.",
        "A final instance field that is NOT initialized at declaration and must be assigned in every constructor.",
        "A final method with an empty body.",
        "A final class with no methods."
      ],
      "A final instance field that is NOT initialized at declaration and must be assigned in every constructor.",
      "A blank final is a final field that intentionally has no initializer at the point of declaration. The compiler enforces that every constructor assigns it exactly once, ensuring it is always initialized before use while still allowing different instances to have different immutable values."
    ),
    mcq(
      "oop-final-q2",
      "Why is the `String` class declared as `final` in Java?",
      [
        "To make String methods run faster by avoiding virtual dispatch.",
        "Because final classes use less memory than non-final classes.",
        "To prevent subclasses from overriding behavior and breaking the immutability and security guarantees that Java relies on.",
        "Because Java does not allow any class that implements Serializable to be subclassed."
      ],
      "To prevent subclasses from overriding behavior and breaking the immutability and security guarantees that Java relies on.",
      "String immutability is a fundamental guarantee in Java — used in class loading, HashMap keys, security checks, and string pool interning. If String were not final, a malicious subclass could override methods like `equals()` or `hashCode()`, breaking the security model."
    ),
    coding(
      "oop-final-c1",
      "Create an `ImmutableDate` class (marked `final`) with `final` fields: `day` (int), `month` (int), `year` (int). Validate in the constructor that day is 1–31, month 1–12, and year > 0. Add a method `addDays(int days)` that returns a NEW `ImmutableDate` (simple version: just add days to the day field without month rollover). Override `toString()` to return `YYYY-MM-DD`. Demonstrate that the original date is unchanged after calling `addDays`.",
`public final class ImmutableDate {
    // TODO: final fields day, month, year

    // TODO: constructor with validation

    // TODO: addDays(int days) — returns NEW ImmutableDate

    // TODO: toString() returning YYYY-MM-DD

    public static void main(String[] args) {
        // TODO: show original is unchanged after addDays
    }
}`,
`public final class ImmutableDate {
    private final int day;
    private final int month;
    private final int year;

    public ImmutableDate(int year, int month, int day) {
        if (year <= 0)           throw new IllegalArgumentException("Year must be positive");
        if (month < 1 || month > 12) throw new IllegalArgumentException("Month must be 1-12");
        if (day < 1 || day > 31) throw new IllegalArgumentException("Day must be 1-31");
        this.year  = year;
        this.month = month;
        this.day   = day;
    }

    // Returns a NEW ImmutableDate — this object is unchanged
    public ImmutableDate addDays(int days) {
        return new ImmutableDate(year, month, day + days); // simplified — no month rollover
    }

    public int getDay()   { return day; }
    public int getMonth() { return month; }
    public int getYear()  { return year; }

    @Override
    public String toString() {
        return String.format("%04d-%02d-%02d", year, month, day);
    }

    public static void main(String[] args) {
        ImmutableDate original = new ImmutableDate(2026, 5, 10);
        ImmutableDate later    = original.addDays(7);

        System.out.println("Original: " + original); // 2026-05-10 — unchanged
        System.out.println("After +7: " + later);    // 2026-05-17
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 6. Encapsulation
// ─────────────────────────────────────────────
const TOPIC_OOP_ENCAPSULATION = {
  id: "oop-encapsulation",
  title: "Encapsulation",
  courseId: "java-core",
  section: "oop-concepts",
  prev: "oop-final",
  next: "oop-inheritance",

  introduction:
    "Encapsulation is the OOP principle of bundling data (fields) and the methods that operate on that data into a single unit (a class), while restricting direct external access to the internal state. " +
    "In Java, this is achieved by declaring fields `private` and exposing them through `public` getter and setter methods where appropriate. " +
    "Setters can enforce validation rules — for example, preventing a negative age or an invalid email — so the object is always in a valid state. " +
    "The ultimate form of encapsulation is the immutable class: all fields are `private final`, the class is `final`, there are no setters, and defensive copies are returned for mutable fields.",

  realWorldAnalogy: {
    title: "ATM Machine",
    body:
      "An ATM machine encapsulates the complex banking logic inside a secure cabinet. " +
      "You interact with it only through a defined interface: insert card, enter PIN, select withdrawal amount. " +
      "You cannot directly reach into the machine and take cash or modify the balance counter — the internal mechanics are hidden. " +
      "The ATM's validation (check PIN, check balance) ensures that only valid operations succeed, protecting the bank's data. " +
      "This is exactly encapsulation: hidden internal state, controlled public interface, and built-in validation."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Private Fields and Public Getters/Setters",
      explanation:
        "Declare all instance fields `private` to prevent external code from reading or writing them directly. " +
        "Provide `public` getter methods (`getXxx()`) for fields that should be readable, and `public` setter methods (`setXxx(value)`) for fields that should be writable. " +
        "This gives you a single controlled entry point where you can add validation, logging, or computed transformations.",
      code:
`public class Employee {
    private String name;
    private double salary;
    private String email;

    public Employee(String name, double salary, String email) {
        setName(name);
        setSalary(salary);
        setEmail(email);
    }

    public String getName() { return name; }

    public void setName(String name) {
        if (name == null || name.trim().isEmpty())
            throw new IllegalArgumentException("Name cannot be blank");
        this.name = name.trim();
    }

    public double getSalary() { return salary; }

    public void setSalary(double salary) {
        if (salary < 0)
            throw new IllegalArgumentException("Salary cannot be negative");
        this.salary = salary;
    }

    public String getEmail() { return email; }

    public void setEmail(String email) {
        if (email == null || !email.contains("@"))
            throw new IllegalArgumentException("Invalid email: " + email);
        this.email = email;
    }
}`
    },
    {
      step: 2,
      title: "Read-Only Fields — Getter Without Setter",
      explanation:
        "If a field should be set once at construction time and never changed, provide only a getter. " +
        "External code can read the value but cannot modify it. " +
        "Combine with `final` if the field must absolutely never change after construction (blank final pattern).",
      code:
`public class ImmutableId {
    private final long id;
    private static long nextId = 1;

    public ImmutableId() {
        this.id = nextId++;   // assigned once; no setter provided
    }

    public long getId() { return id; }  // read-only — no setId()

    // id = 99;  // External code cannot do this — 'id' is private
}`
    },
    {
      step: 3,
      title: "Immutable Class Pattern",
      explanation:
        "An immutable class guarantees that its state never changes after construction. " +
        "Rules: (1) declare the class `final`, (2) all fields `private final`, (3) no setter methods, (4) constructor initializes all fields, (5) if any field is a mutable object (like a List), store a defensive copy in the constructor and return a defensive copy from the getter.",
      code:
`import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public final class ImmutableEmployee {
    private final String name;
    private final double salary;
    private final List<String> skills;   // mutable type — needs defensive copy

    public ImmutableEmployee(String name, double salary, List<String> skills) {
        this.name   = name;
        this.salary = salary;
        // Defensive copy: caller's list changes don't affect our internal list
        this.skills = Collections.unmodifiableList(new ArrayList<>(skills));
    }

    public String       getName()   { return name; }
    public double       getSalary() { return salary; }
    public List<String> getSkills() { return skills; }  // unmodifiable — safe to return

    // "Wither" method — returns a NEW object with modified salary
    public ImmutableEmployee withSalary(double newSalary) {
        return new ImmutableEmployee(this.name, newSalary, this.skills);
    }

    @Override
    public String toString() {
        return "ImmutableEmployee{name='" + name + "', salary=" + salary + ", skills=" + skills + "}";
    }
}`
    },
    {
      step: 4,
      title: "Benefits of Encapsulation in Practice",
      explanation:
        "Encapsulation provides: (1) data hiding — internal representation can change without breaking callers, (2) invariant enforcement — the object is always in a valid state, (3) controlled mutability — you decide what can change and when, and (4) thread safety improvements — immutable objects need no synchronization.",
      code:
`// Before encapsulation (BAD) — anyone can corrupt state
class BadAccount {
    public double balance;  // anyone can set balance = -999999
}

// After encapsulation (GOOD) — invariants are enforced
class GoodAccount {
    private double balance;

    public GoodAccount(double initial) {
        if (initial < 0) throw new IllegalArgumentException();
        this.balance = initial;
    }

    public void deposit(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("Deposit must be positive");
        balance += amount;
    }

    public void withdraw(double amount) {
        if (amount <= 0 || amount > balance)
            throw new IllegalArgumentException("Invalid withdrawal");
        balance -= amount;
    }

    public double getBalance() { return balance; }  // read-only — no setBalance
}`
    }
  ],

  keyTakeaways: [
    "Declare fields `private` and access them through public getter/setter methods to control how state is read and modified.",
    "Setters are the perfect place to validate data — the object can reject invalid state at the earliest possible point.",
    "Read-only fields have a getter but no setter; combine with `final` for the strongest immutability guarantee.",
    "An immutable class: `final` class, all `private final` fields, no setters, defensive copies for mutable fields.",
    "Encapsulation decouples implementation from interface — you can refactor internal representation without changing the public API.",
    "Immutable objects are inherently thread-safe: since state never changes, no synchronization is needed."
  ],

  practiceQuestions: [
    mcq(
      "oop-enc-q1",
      "Why should mutable object fields in an immutable class be stored as defensive copies?",
      [
        "Because final fields cannot hold object references.",
        "To prevent the caller from modifying the internal list/array through the reference they passed to the constructor.",
        "Because Java garbage-collects shared references faster.",
        "Because defensive copies are required by the Java Language Specification for final fields."
      ],
      "To prevent the caller from modifying the internal list/array through the reference they passed to the constructor.",
      "If you store the caller's reference directly, the caller still holds that reference and can mutate the collection, breaking immutability. A defensive copy creates a new independent copy that only the immutable object controls."
    ),
    mcq(
      "oop-enc-q2",
      "Which of the following best describes the key benefit of encapsulation over direct field access?",
      [
        "Encapsulation makes programs run faster by reducing memory allocation.",
        "Encapsulation allows multiple inheritance of state.",
        "Encapsulation lets you enforce invariants — ensuring the object is always in a valid state.",
        "Encapsulation is required by the JVM for all non-primitive types."
      ],
      "Encapsulation lets you enforce invariants — ensuring the object is always in a valid state.",
      "With public fields, any code can set `balance = -1000000` without any check. With encapsulation, the setter or constructor validates the value and rejects illegal state, ensuring invariants (like 'balance >= 0') always hold."
    ),
    coding(
      "oop-enc-c1",
      "Create an immutable `Temperature` class (mark it `final`). It stores a temperature in Celsius as a `private final double`. The constructor should reject values below -273.15 (absolute zero). Provide only a `getCelsius()` getter. Add converter methods `toFahrenheit()` and `toKelvin()` that each return a `double`. Add a factory method `fromFahrenheit(double f)` that creates a Temperature from a Fahrenheit value. Override `toString()` to show the temperature in Celsius to 2 decimal places.",
`public final class Temperature {
    // TODO: private final double celsius

    // TODO: constructor with validation (>= -273.15)

    // TODO: getCelsius()

    // TODO: toFahrenheit()  — formula: C * 9/5 + 32

    // TODO: toKelvin()      — formula: C + 273.15

    // TODO: static fromFahrenheit(double f)  — formula: (F - 32) * 5/9

    // TODO: toString()

    public static void main(String[] args) {
        // TODO: demonstrate Temperature creation and conversions
    }
}`,
`public final class Temperature {
    private final double celsius;

    public Temperature(double celsius) {
        if (celsius < -273.15)
            throw new IllegalArgumentException("Temperature below absolute zero: " + celsius);
        this.celsius = celsius;
    }

    public double getCelsius()     { return celsius; }
    public double toFahrenheit()   { return celsius * 9.0 / 5.0 + 32.0; }
    public double toKelvin()       { return celsius + 273.15; }

    public static Temperature fromFahrenheit(double fahrenheit) {
        return new Temperature((fahrenheit - 32.0) * 5.0 / 9.0);
    }

    @Override
    public String toString() {
        return String.format("%.2f°C", celsius);
    }

    public static void main(String[] args) {
        Temperature boiling = new Temperature(100.0);
        System.out.println(boiling);                        // 100.00°C
        System.out.printf("Fahrenheit: %.2f%n", boiling.toFahrenheit()); // 212.00
        System.out.printf("Kelvin:     %.2f%n", boiling.toKelvin());     // 373.15

        Temperature bodyTemp = Temperature.fromFahrenheit(98.6);
        System.out.println("Body temp: " + bodyTemp);      // 37.00°C

        try {
            new Temperature(-300.0);  // below absolute zero
        } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 7. Inheritance
// ─────────────────────────────────────────────
const TOPIC_OOP_INHERITANCE = {
  id: "oop-inheritance",
  title: "Inheritance",
  courseId: "java-core",
  section: "oop-concepts",
  prev: "oop-encapsulation",
  next: "oop-polymorphism",

  introduction:
    "Inheritance allows a class (subclass/child) to acquire the properties and behaviors of another class (superclass/parent) using the `extends` keyword, modeling an IS-A relationship. " +
    "A subclass inherits all non-private members — fields and methods — but does NOT inherit constructors; it must define its own and may call a parent constructor via `super()`. " +
    "Method overriding lets a subclass provide its own implementation of an inherited method, annotated with `@Override` for compile-time safety. " +
    "All Java classes implicitly extend `java.lang.Object`, the root of the entire class hierarchy, which provides `equals()`, `hashCode()`, `toString()`, and several other methods.",

  realWorldAnalogy: {
    title: "Vehicle Taxonomy",
    body:
      "Consider the vehicle hierarchy: a Vehicle has a general concept of engine and wheels. " +
      "A Car IS-A Vehicle — it inherits the vehicle's general properties but adds specific car features like doors and a trunk. " +
      "An ElectricCar IS-A Car — it inherits everything from Car AND Vehicle, but overrides the 'refuel' behavior to 'recharge' instead. " +
      "You don't have to describe a wheel again in ElectricCar — it flows down from Vehicle. " +
      "This inheritance chain prevents duplication and allows you to treat all vehicles uniformly when you only care about vehicle-level features."
  },

  conceptSteps: [
    {
      step: 1,
      title: "extends Keyword — IS-A Relationship",
      explanation:
        "Use `extends` to declare a subclass. The subclass inherits all public and protected members. Private members exist in the subclass's inherited state but are not directly accessible. " +
        "The IS-A test: 'A Car IS-A Vehicle' — this should be true for `extends` to make sense. If you'd say 'A Car HAS-A Engine,' use composition instead.",
      code:
`public class Vehicle {
    protected String brand;
    protected int year;
    protected int speed;

    public Vehicle(String brand, int year) {
        this.brand = brand;
        this.year  = year;
        this.speed = 0;
    }

    public void accelerate(int amount) { speed += amount; }
    public void brake(int amount)      { speed = Math.max(0, speed - amount); }
    public int  getSpeed()             { return speed; }

    @Override
    public String toString() {
        return brand + " (" + year + ") at " + speed + " km/h";
    }
}

// Car IS-A Vehicle
public class Car extends Vehicle {
    private int doors;

    public Car(String brand, int year, int doors) {
        super(brand, year);    // MUST call parent constructor
        this.doors = doors;
    }

    public int getDoors() { return doors; }
}`
    },
    {
      step: 2,
      title: "Method Overriding Rules",
      explanation:
        "To override a method: (1) same name and parameter list, (2) return type must be the same or a covariant subtype, (3) access modifier must be the same or broader (e.g., protected can become public, but not private), (4) cannot throw broader checked exceptions. " +
        "Use `@Override` to ask the compiler to verify you are actually overriding and not accidentally creating a new method.",
      code:
`public class ElectricCar extends Car {
    private int batteryLevel;  // percentage 0-100

    public ElectricCar(String brand, int year, int batteryLevel) {
        super(brand, year, 4);  // all electric cars default to 4 doors
        this.batteryLevel = batteryLevel;
    }

    // Override — electric cars can only go as fast as battery allows
    @Override
    public void accelerate(int amount) {
        if (batteryLevel < 10) {
            System.out.println("Low battery! Cannot accelerate.");
            return;
        }
        super.accelerate(amount);      // call parent implementation
        batteryLevel -= 2;             // acceleration drains battery
    }

    @Override
    public String toString() {
        return super.toString() + " [Battery: " + batteryLevel + "%]";
    }
}`
    },
    {
      step: 3,
      title: "Multilevel Inheritance Chain",
      explanation:
        "Java supports multilevel inheritance — A extends B, B extends C — but does NOT support multiple class inheritance (a class cannot `extends` two classes). " +
        "Each level adds or overrides behavior. `super.method()` calls the immediate parent's version. " +
        "The complete chain for ElectricCar is: ElectricCar → Car → Vehicle → Object.",
      code:
`// Three-level chain demonstration
Vehicle v  = new Vehicle("Generic", 2020);
Car     c  = new Car("Toyota", 2022, 4);
ElectricCar e = new ElectricCar("Tesla", 2024, 80);

System.out.println(v);   // Generic (2020) at 0 km/h
System.out.println(c);   // Toyota (2022) at 0 km/h
System.out.println(e);   // Tesla (2024) at 0 km/h [Battery: 80%]

e.accelerate(60);
System.out.println(e);   // Tesla (2024) at 60 km/h [Battery: 78%]

// instanceof checks the full chain
System.out.println(e instanceof ElectricCar); // true
System.out.println(e instanceof Car);         // true
System.out.println(e instanceof Vehicle);     // true
System.out.println(e instanceof Object);      // true`
    },
    {
      step: 4,
      title: "Object Class — Root of All Java Classes",
      explanation:
        "Every Java class implicitly extends `java.lang.Object` if no explicit parent is declared. " +
        "Object provides key methods: `equals()`, `hashCode()`, `toString()`, `getClass()`, `clone()`, `finalize()`, `wait()`, `notify()`, `notifyAll()`. " +
        "Overriding `toString()` is considered a best practice for all domain classes as it makes debugging and logging far easier.",
      code:
`public class Product {
    private String name;
    private double price;

    public Product(String name, double price) {
        this.name  = name;
        this.price = price;
    }

    // Object.toString() returns something like 'Product@3e25a5'
    // Override to return meaningful info:
    @Override
    public String toString() {
        return "Product{name='" + name + "', price=" + price + "}";
    }

    // getClass() comes from Object — no override needed
    public static void main(String[] args) {
        Product p = new Product("Keyboard", 79.99);
        System.out.println(p);            // Product{name='Keyboard', price=79.99}
        System.out.println(p.getClass()); // class Product
    }
}`
    }
  ],

  keyTakeaways: [
    "Use `extends` for IS-A relationships; for HAS-A relationships use composition (an instance field) instead.",
    "Subclasses inherit public and protected members but NOT constructors; always call `super(args)` explicitly or Java inserts `super()` implicitly.",
    "@Override annotation is a compile-time safety net — use it always when overriding to catch signature mismatches.",
    "Method overriding requires: same name + parameters, same or covariant return type, same or broader access modifier.",
    "Java supports multilevel but NOT multiple class inheritance — a class can extend only one class.",
    "All Java classes implicitly extend `Object`; override `toString()`, `equals()`, and `hashCode()` as appropriate."
  ],

  practiceQuestions: [
    mcq(
      "oop-inh-q1",
      "Which of the following is CORRECT about method overriding in Java?",
      [
        "The overriding method can have a more restrictive access modifier (e.g., public → private).",
        "The overriding method must have the exact same return type — covariant return types are not allowed.",
        "The overriding method must have the same name and parameter list, and the return type must be the same or a covariant subtype.",
        "You can override private methods of a superclass in a subclass."
      ],
      "The overriding method must have the same name and parameter list, and the return type must be the same or a covariant subtype.",
      "Covariant return types (since Java 5) allow an overriding method to return a subtype of the parent's return type. Access can be widened (protected → public) but not narrowed. Private methods are not visible to subclasses and therefore cannot be overridden — only hidden."
    ),
    mcq(
      "oop-inh-q2",
      "What does the `super` keyword do in a constructor?",
      [
        "Creates a new instance of the superclass.",
        "Calls the superclass constructor to initialize the inherited fields.",
        "Returns a reference to the superclass object in memory.",
        "Casts the current object to the superclass type."
      ],
      "Calls the superclass constructor to initialize the inherited fields.",
      "`super(args)` in a constructor delegates initialization up the class hierarchy to the matching parent constructor. It does not create a new object — the single object being constructed gains its inherited state through this call."
    ),
    coding(
      "oop-inh-c1",
      "Create a three-level inheritance chain: `Animal` (base) → `Dog` (extends Animal) → `GuideDog` (extends Dog). Animal has a `name` field, `eat()` method, and abstract-free `makeSound()` returning 'Some sound'. Dog overrides `makeSound()` to return 'Woof!' and adds a `fetch()` method. GuideDog overrides `makeSound()` to return 'Gentle woof.' and adds a `guide()` method. In `main`, create a GuideDog and demonstrate that all three levels of methods are accessible.",
`public class Animal {
    protected String name;

    public Animal(String name) { this.name = name; }

    public void eat() { System.out.println(name + " is eating."); }

    public String makeSound() { return "Some sound"; }

    @Override
    public String toString() { return getClass().getSimpleName() + "[" + name + "]"; }
}

class Dog extends Animal {
    // TODO: constructor calling super
    // TODO: override makeSound() => "Woof!"
    // TODO: fetch() method
}

class GuideDog extends Dog {
    private String owner;
    // TODO: constructor
    // TODO: override makeSound() => "Gentle woof."
    // TODO: guide() method
}

class InheritanceDemo {
    public static void main(String[] args) {
        // TODO: create GuideDog, call eat(), fetch(), guide(), makeSound()
    }
}`,
`public class Animal {
    protected String name;

    public Animal(String name) { this.name = name; }

    public void eat() { System.out.println(name + " is eating."); }

    public String makeSound() { return "Some sound"; }

    @Override
    public String toString() { return getClass().getSimpleName() + "[" + name + "]"; }
}

class Dog extends Animal {
    public Dog(String name) { super(name); }

    @Override
    public String makeSound() { return "Woof!"; }

    public void fetch() { System.out.println(name + " fetches the ball!"); }
}

class GuideDog extends Dog {
    private String owner;

    public GuideDog(String name, String owner) {
        super(name);
        this.owner = owner;
    }

    @Override
    public String makeSound() { return "Gentle woof."; }

    public void guide() {
        System.out.println(name + " guides " + owner + " safely across the street.");
    }
}

class InheritanceDemo {
    public static void main(String[] args) {
        GuideDog g = new GuideDog("Buddy", "Alice");

        g.eat();                          // from Animal: Buddy is eating.
        g.fetch();                        // from Dog:    Buddy fetches the ball!
        g.guide();                        // from GuideDog
        System.out.println(g.makeSound()); // GuideDog override: Gentle woof.
        System.out.println(g);            // GuideDog[Buddy]

        System.out.println(g instanceof Animal);   // true
        System.out.println(g instanceof Dog);      // true
        System.out.println(g instanceof GuideDog); // true
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 8. Polymorphism
// ─────────────────────────────────────────────
const TOPIC_OOP_POLYMORPHISM = {
  id: "oop-polymorphism",
  title: "Polymorphism",
  courseId: "java-core",
  section: "oop-concepts",
  prev: "oop-inheritance",
  next: "oop-abstraction",

  introduction:
    "Polymorphism — 'many forms' — lets a single interface represent different underlying types. " +
    "Compile-time polymorphism (method overloading) is resolved by the compiler based on argument types; runtime polymorphism (method overriding + upcasting) is resolved at execution time by the JVM through the virtual method table (vtable). " +
    "The real power of runtime polymorphism is that you can write code against a supertype reference (e.g., `Shape s`) and the correct subclass method is invoked automatically, making code extensible without modification. " +
    "The `instanceof` operator allows safe type checking before a downcast when you need subclass-specific behavior.",

  realWorldAnalogy: {
    title: "Remote Control for Multiple Devices",
    body:
      "Imagine a universal remote control with a single 'power' button. " +
      "When you point it at a TV and press power, it turns the TV on; point at a fan and press power — the fan starts; point at a stereo — the stereo powers up. " +
      "The remote (caller) issues the same 'power' command (method call) regardless of the device type (object type). " +
      "Each device (subclass) has its own implementation of what 'power' means. " +
      "This is runtime polymorphism: the same method call on a supertype reference produces different behavior based on the actual object it points to."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Compile-Time Polymorphism — Method Overloading",
      explanation:
        "Method overloading is having multiple methods with the same name but different parameter lists in the same class. " +
        "The compiler selects the correct overload at compile time based on the number and types of arguments — this is called 'early binding' or 'static dispatch'. " +
        "Overloading improves API usability: `print(int)`, `print(String)`, `print(double)` are all intuitive variants of the same conceptual operation.",
      code:
`public class Printer {
    // Three overloaded print methods — resolved at compile time
    public void print(int value) {
        System.out.println("Integer: " + value);
    }

    public void print(String value) {
        System.out.println("String: " + value);
    }

    public void print(double value) {
        System.out.println("Double: " + value);
    }

    public void print(String label, int value) {
        System.out.println(label + ": " + value);
    }
}

Printer p = new Printer();
p.print(42);              // compiler selects print(int)
p.print("Hello");         // compiler selects print(String)
p.print(3.14);            // compiler selects print(double)
p.print("Score", 100);    // compiler selects print(String, int)`
    },
    {
      step: 2,
      title: "Runtime Polymorphism — Upcasting and Dynamic Dispatch",
      explanation:
        "Runtime polymorphism requires: (1) inheritance (IS-A), (2) method overriding, and (3) a supertype reference holding a subtype object (upcasting). " +
        "When you call `shape.draw()` on a `Shape` reference that actually points to a `Circle`, the JVM looks up the vtable of the actual object (`Circle`) and calls `Circle.draw()` — this is 'late binding' or 'dynamic dispatch'. " +
        "This happens transparently; the caller does not need to know the concrete type.",
      code:
`public abstract class Shape {
    public abstract void draw();
    public String describe() { return "I am a " + getClass().getSimpleName(); }
}

public class Circle extends Shape {
    private double radius;
    public Circle(double r) { this.radius = r; }

    @Override
    public void draw() { System.out.println("Drawing circle with radius " + radius); }
}

public class Rectangle extends Shape {
    private double w, h;
    public Rectangle(double w, double h) { this.w = w; this.h = h; }

    @Override
    public void draw() { System.out.println("Drawing rectangle " + w + "x" + h); }
}

// Upcasting — Shape reference holding subtype objects
Shape[] shapes = {
    new Circle(5.0),           // Shape ref → Circle object
    new Rectangle(4.0, 6.0),   // Shape ref → Rectangle object
    new Circle(3.0)
};

for (Shape s : shapes) {
    s.draw();   // dynamic dispatch — JVM calls the actual subclass method
    System.out.println(s.describe());
}`
    },
    {
      step: 3,
      title: "Heterogeneous Collections",
      explanation:
        "One of the most practical benefits of runtime polymorphism is storing different subtype objects in a single collection typed to the supertype. " +
        "You can iterate the collection and call methods on each element without knowing or caring about the specific type at coding time. " +
        "New subtypes can be added later without changing any of the iteration or processing code — this is the Open/Closed Principle.",
      code:
`import java.util.ArrayList;
import java.util.List;

List<Shape> canvas = new ArrayList<>();
canvas.add(new Circle(5.0));
canvas.add(new Rectangle(4.0, 6.0));
canvas.add(new Circle(2.0));

// Single loop handles all shape types — extensible without changes
double totalArea = 0;
for (Shape s : canvas) {
    s.draw();
}
System.out.println("Canvas has " + canvas.size() + " shapes.");`
    },
    {
      step: 4,
      title: "instanceof and Downcasting",
      explanation:
        "Upcasting (subtype → supertype reference) is always safe and implicit. " +
        "Downcasting (supertype reference → subtype) is explicit and potentially unsafe — always check with `instanceof` first to avoid `ClassCastException`. " +
        "Java 16+ introduced pattern matching for `instanceof`: `if (s instanceof Circle c)` combines the check and cast into one step.",
      code:
`for (Shape s : canvas) {
    s.draw();  // polymorphic — works for all shapes

    // instanceof check before downcast
    if (s instanceof Circle) {
        Circle c = (Circle) s;        // safe downcast
        System.out.println("  Radius: " + c.getRadius());
    } else if (s instanceof Rectangle) {
        Rectangle r = (Rectangle) s;
        System.out.println("  Area: " + r.getWidth() * r.getHeight());
    }

    // Java 16+ pattern matching — more concise
    if (s instanceof Circle c2) {
        System.out.println("  Pattern match — radius: " + c2.getRadius());
    }
}`
    }
  ],

  keyTakeaways: [
    "Compile-time polymorphism (overloading): same method name, different parameters, resolved by the compiler.",
    "Runtime polymorphism (overriding + upcasting): the correct subclass method is chosen at runtime via dynamic dispatch.",
    "Upcasting is always safe; downcasting requires an `instanceof` check to avoid `ClassCastException`.",
    "Heterogeneous collections (e.g., `List<Shape>`) leverage polymorphism to process mixed types uniformly.",
    "Dynamic dispatch uses the vtable — the JVM follows the reference to the actual object and calls its class's method.",
    "Java 16+ pattern matching for `instanceof` (`if (s instanceof Circle c)`) combines check and cast, eliminating boilerplate."
  ],

  practiceQuestions: [
    mcq(
      "oop-poly-q1",
      "Which type of polymorphism is resolved at RUNTIME, not at compile time?",
      [
        "Method overloading",
        "Constructor overloading",
        "Method overriding combined with upcasting",
        "Static method dispatch"
      ],
      "Method overriding combined with upcasting",
      "Method overloading and constructor overloading are resolved at compile time by matching argument types — this is static dispatch. Method overriding with upcasting is resolved at runtime: the JVM inspects the actual object type and calls the appropriate overridden method via the vtable — this is dynamic dispatch."
    ),
    mcq(
      "oop-poly-q2",
      "What exception is thrown if you downcast an object to an incompatible type without checking instanceof first?",
      ["NullPointerException", "IllegalArgumentException", "ClassCastException", "UnsupportedOperationException"],
      "ClassCastException",
      "`ClassCastException` is thrown at runtime when you attempt to cast an object to a type it is not actually an instance of. Always use `instanceof` (or pattern matching in Java 16+) before performing a downcast to guard against this."
    ),
    coding(
      "oop-poly-c1",
      "Create a polymorphic payment system. Define a base class `Payment` with an abstract method `processPayment(double amount)` and a concrete method `getType()` returning the class name. Create three subclasses: `CreditCardPayment` (prints 'Charging credit card: $X'), `CashPayment` (prints 'Accepting cash: $X'), `CryptoPayment` (prints 'Processing crypto: $X'). In `main`, create a `List<Payment>` with all three types and process each with a single loop. Also show downcasting with instanceof.",
`import java.util.List;
import java.util.ArrayList;

abstract class Payment {
    // TODO: abstract processPayment(double amount)
    // TODO: getType() — returns class simple name
}

class CreditCardPayment extends Payment {
    // TODO: processPayment
}

class CashPayment extends Payment {
    // TODO: processPayment
}

class CryptoPayment extends Payment {
    private String walletAddress;
    public CryptoPayment(String walletAddress) { this.walletAddress = walletAddress; }
    // TODO: processPayment (mention wallet address)
}

public class PaymentDemo {
    public static void main(String[] args) {
        // TODO: List<Payment>, process each, show instanceof downcast
    }
}`,
`import java.util.List;
import java.util.ArrayList;

abstract class Payment {
    public abstract void processPayment(double amount);

    public String getType() { return getClass().getSimpleName(); }
}

class CreditCardPayment extends Payment {
    @Override
    public void processPayment(double amount) {
        System.out.printf("Charging credit card: $%.2f%n", amount);
    }
}

class CashPayment extends Payment {
    @Override
    public void processPayment(double amount) {
        System.out.printf("Accepting cash: $%.2f%n", amount);
    }
}

class CryptoPayment extends Payment {
    private String walletAddress;

    public CryptoPayment(String walletAddress) {
        this.walletAddress = walletAddress;
    }

    @Override
    public void processPayment(double amount) {
        System.out.printf("Processing crypto: $%.2f to wallet %s%n", amount, walletAddress);
    }

    public String getWalletAddress() { return walletAddress; }
}

public class PaymentDemo {
    public static void main(String[] args) {
        List<Payment> payments = new ArrayList<>();
        payments.add(new CreditCardPayment());
        payments.add(new CashPayment());
        payments.add(new CryptoPayment("0xABC123DEF456"));

        // Polymorphic processing — one loop handles all types
        for (Payment p : payments) {
            System.out.print("[" + p.getType() + "] ");
            p.processPayment(150.00);
        }

        System.out.println();

        // Downcast with instanceof for type-specific behavior
        for (Payment p : payments) {
            if (p instanceof CryptoPayment) {
                CryptoPayment cp = (CryptoPayment) p;
                System.out.println("Crypto wallet: " + cp.getWalletAddress());
            }
        }
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 9. Abstraction
// ─────────────────────────────────────────────
const TOPIC_OOP_ABSTRACTION = {
  id: "oop-abstraction",
  title: "Abstraction",
  courseId: "java-core",
  section: "oop-concepts",
  prev: "oop-polymorphism",
  next: "oop-interfaces",

  introduction:
    "Abstraction is the OOP principle of exposing only what is essential and hiding the implementation details, reducing complexity from the caller's perspective. " +
    "In Java, abstraction is achieved through abstract classes (partial abstraction) and interfaces (full abstraction, covered in the next topic). " +
    "An abstract class can have concrete methods (shared implementation), instance fields (shared state), and abstract methods (a contract that subclasses must fulfill). " +
    "The Template Method design pattern — a classic use of abstract classes — defines the skeleton of an algorithm in a concrete method, deferring specific steps to abstract methods implemented by subclasses.",

  realWorldAnalogy: {
    title: "Restaurant Menu vs. Kitchen",
    body:
      "When you order from a restaurant menu, you select 'Pasta Carbonara' and the kitchen prepares it. " +
      "You see only the abstraction — the menu item name and ingredients — not the implementation details of how the pasta is cooked. " +
      "The kitchen (concrete subclass) knows HOW to make it; you (the caller) only need to know WHAT to order. " +
      "An abstract class is like a recipe template: it specifies the steps ('boil pasta', 'prepare sauce', 'plate and serve') at a high level, and each chef (concrete subclass) provides their specific sauce recipe, while the sequence of steps (template method) stays the same."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Abstract Class — Partial Abstraction",
      explanation:
        "Declare a class `abstract` to prevent direct instantiation. An abstract class can have: (1) abstract methods (no body — subclasses must implement them), (2) concrete methods (with implementation — shared by all subclasses), and (3) instance fields and constructors. " +
        "A subclass that does not implement all abstract methods must itself be declared abstract.",
      code:
`public abstract class Animal {
    protected String name;  // shared state

    public Animal(String name) {  // abstract classes CAN have constructors
        this.name = name;
    }

    // Abstract method — no body; subclasses MUST implement
    public abstract String makeSound();

    // Concrete method — shared implementation
    public void breathe() {
        System.out.println(name + " breathes in and out.");
    }

    public String getName() { return name; }
}

// Must implement makeSound() or be abstract itself
public class Dog extends Animal {
    public Dog(String name) { super(name); }

    @Override
    public String makeSound() { return "Woof!"; }
}

// Animal a = new Animal("X"); // COMPILE ERROR — cannot instantiate abstract class
Animal dog = new Dog("Rex"); // OK — concrete subclass`
    },
    {
      step: 2,
      title: "Why Abstract Classes Over Interfaces for Shared State",
      explanation:
        "Abstract classes are preferred over interfaces when you need: (1) shared instance fields (interfaces cannot have instance fields), (2) constructors that initialize inherited state, (3) concrete methods that share meaningful implementation across all subclasses. " +
        "The choice is: use an abstract class when subtypes share STATE and behavior; use an interface when you only need a behavioral CONTRACT (covered in the next topic).",
      code:
`// Abstract class — has state and partial implementation
public abstract class Shape {
    protected String color;     // shared field — interfaces cannot have this
    protected boolean filled;

    public Shape(String color, boolean filled) {
        this.color  = color;
        this.filled = filled;
    }

    public abstract double area();           // subclass must implement
    public abstract double perimeter();      // subclass must implement

    // Concrete method — same for all shapes
    public void describe() {
        System.out.printf("%s %s %s: area=%.2f, perimeter=%.2f%n",
            filled ? "Filled" : "Outlined", color,
            getClass().getSimpleName(), area(), perimeter());
    }
}`
    },
    {
      step: 3,
      title: "Template Method Design Pattern",
      explanation:
        "The Template Method pattern defines the SKELETON of an algorithm in a final concrete method in the abstract class, calling abstract 'hook' methods that subclasses override to provide specific behavior. " +
        "The overall sequence is fixed (by the `final` template method); only the steps vary. " +
        "This is the exact scenario where abstract classes shine: they enforce a consistent process while delegating the variable parts to subclasses.",
      code:
`public abstract class AbstractReport {
    // Template method — fixed algorithm skeleton, marked final
    public final void generateReport() {
        fetchData();            // step 1 — abstract, subclass provides
        processData();          // step 2 — abstract, subclass provides
        formatOutput();         // step 3 — abstract, subclass provides
        saveReport();           // step 4 — concrete, shared implementation
    }

    protected abstract void fetchData();
    protected abstract void processData();
    protected abstract void formatOutput();

    // Shared concrete step
    protected void saveReport() {
        System.out.println("Saving report to disk...");
    }
}

public class CSVReport extends AbstractReport {
    @Override
    protected void fetchData()    { System.out.println("Fetching data from database..."); }
    @Override
    protected void processData()  { System.out.println("Aggregating rows..."); }
    @Override
    protected void formatOutput() { System.out.println("Writing CSV with commas..."); }
}

public class PDFReport extends AbstractReport {
    @Override
    protected void fetchData()    { System.out.println("Fetching data from API..."); }
    @Override
    protected void processData()  { System.out.println("Sorting and grouping data..."); }
    @Override
    protected void formatOutput() { System.out.println("Rendering PDF layout and fonts..."); }
}`
    },
    {
      step: 4,
      title: "Concrete Subclass Implementations",
      explanation:
        "Each concrete subclass provides its own implementations of the abstract methods while inheriting the concrete methods. " +
        "The caller only needs to know the abstract type — the specific implementation is hidden. " +
        "This is abstraction in action: the caller calls `generateReport()` without knowing whether the output is CSV, PDF, or HTML.",
      code:
`// Caller works with the abstract type — completely decoupled from concrete types
AbstractReport[] reports = {
    new CSVReport(),
    new PDFReport()
};

for (AbstractReport report : reports) {
    System.out.println("--- Generating " + report.getClass().getSimpleName() + " ---");
    report.generateReport();   // same call, different behavior
    System.out.println();
}
// Output:
// --- Generating CSVReport ---
// Fetching data from database...
// Aggregating rows...
// Writing CSV with commas...
// Saving report to disk...
//
// --- Generating PDFReport ---
// Fetching data from API...
// Sorting and grouping data...
// Rendering PDF layout and fonts...
// Saving report to disk...`
    }
  ],

  keyTakeaways: [
    "Abstract classes cannot be instantiated directly; their purpose is to be extended and to define a partial implementation.",
    "Abstract methods have no body — subclasses must override them (unless the subclass is also abstract).",
    "Unlike interfaces, abstract classes can have instance fields, constructors, and concrete methods, enabling shared state and behavior.",
    "Choose abstract class (shared state + behavior) vs. interface (pure contract) based on whether subtypes need common fields and initialization.",
    "The Template Method pattern uses a `final` method in the abstract class to fix the algorithm's skeleton while delegating variable steps to abstract hook methods.",
    "Declare the template method `final` to prevent subclasses from altering the overall algorithm sequence."
  ],

  practiceQuestions: [
    mcq(
      "oop-abs-q1",
      "Which of the following CANNOT be in a Java abstract class?",
      [
        "Instance fields",
        "Constructors",
        "Concrete (non-abstract) methods",
        "Direct instantiation via new AbstractClass()"
      ],
      "Direct instantiation via new AbstractClass()",
      "Abstract classes can have instance fields, constructors, and concrete methods — these are what distinguish them from interfaces. The one thing an abstract class cannot do is be instantiated directly with `new`. You must create an instance of a concrete subclass."
    ),
    mcq(
      "oop-abs-q2",
      "In the Template Method pattern, why is the template method typically declared `final`?",
      [
        "To prevent it from being called by external code.",
        "To make it run faster by avoiding virtual dispatch.",
        "To prevent subclasses from altering the fixed algorithm skeleton.",
        "Because abstract methods cannot be overridden."
      ],
      "To prevent subclasses from altering the fixed algorithm skeleton.",
      "The whole point of the Template Method pattern is that the abstract class controls the overall algorithm sequence. Marking the template method `final` ensures subclasses can customize the individual steps (via abstract methods) but cannot rearrange or replace the algorithm structure itself."
    ),
    coding(
      "oop-abs-c1",
      "Implement a Template Method pattern for a data export pipeline. Create an abstract class `DataExporter` with a final template method `export()` that calls: (1) `connect()`, (2) `readData()`, (3) `transform()`, (4) `writeOutput()`, (5) `disconnect()`. Provide a concrete `disconnect()` method in the abstract class (prints 'Connection closed.'). Create two subclasses: `JsonExporter` and `XmlExporter`, each implementing the abstract steps. Demonstrate polymorphic export in `main`.",
`public abstract class DataExporter {
    // TODO: final export() — template method calling all 5 steps

    // TODO: abstract connect()
    // TODO: abstract readData()
    // TODO: abstract transform()
    // TODO: abstract writeOutput()

    // TODO: concrete disconnect()
}

class JsonExporter extends DataExporter {
    // TODO: implement all abstract methods for JSON export
}

class XmlExporter extends DataExporter {
    // TODO: implement all abstract methods for XML export
}

public class ExportDemo {
    public static void main(String[] args) {
        // TODO: run both exporters polymorphically
    }
}`,
`public abstract class DataExporter {
    // Template method — sealed algorithm skeleton
    public final void export() {
        connect();
        readData();
        transform();
        writeOutput();
        disconnect();
    }

    protected abstract void connect();
    protected abstract void readData();
    protected abstract void transform();
    protected abstract void writeOutput();

    // Concrete shared step
    protected void disconnect() {
        System.out.println("Connection closed.");
    }
}

class JsonExporter extends DataExporter {
    @Override
    protected void connect()     { System.out.println("[JSON] Connecting to REST API..."); }
    @Override
    protected void readData()    { System.out.println("[JSON] Reading JSON response..."); }
    @Override
    protected void transform()   { System.out.println("[JSON] Flattening nested objects..."); }
    @Override
    protected void writeOutput() { System.out.println("[JSON] Writing output.json file..."); }
}

class XmlExporter extends DataExporter {
    @Override
    protected void connect()     { System.out.println("[XML] Connecting to SOAP service..."); }
    @Override
    protected void readData()    { System.out.println("[XML] Parsing XML envelope..."); }
    @Override
    protected void transform()   { System.out.println("[XML] Applying XSLT transformation..."); }
    @Override
    protected void writeOutput() { System.out.println("[XML] Writing output.xml file..."); }
}

public class ExportDemo {
    public static void main(String[] args) {
        DataExporter[] exporters = { new JsonExporter(), new XmlExporter() };

        for (DataExporter exporter : exporters) {
            System.out.println("=== " + exporter.getClass().getSimpleName() + " ===");
            exporter.export();
            System.out.println();
        }
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 10. Interfaces
// ─────────────────────────────────────────────
const TOPIC_OOP_INTERFACES = {
  id: "oop-interfaces",
  title: "Interfaces",
  courseId: "java-core",
  section: "oop-concepts",
  prev: "oop-abstraction",
  next: "method-declaration",

  introduction:
    "An interface in Java is a pure contract — it declares WHAT a class can do without dictating HOW. " +
    "Before Java 8, interfaces could only contain abstract method signatures and constants; since Java 8, `default` methods (with implementations) and `static` methods are allowed, and Java 9 added `private` methods for internal code reuse within the interface. " +
    "A class can implement multiple interfaces (solving the multiple-inheritance-of-type problem), and this is the primary mechanism Java uses for defining capabilities orthogonally to the class hierarchy. " +
    "Functional interfaces (one abstract method, tagged `@FunctionalInterface`) are the foundation for lambda expressions introduced in Java 8.",

  realWorldAnalogy: {
    title: "Electrical Outlets and Plugs",
    body:
      "An electrical outlet defines a CONTRACT: it provides a standard socket shape and voltage. Any device that conforms to the plug standard (implements the interface) can plug in and use electricity — it doesn't matter whether it's a phone charger, a lamp, or a drill. " +
      "The outlet doesn't care about the device's internal workings — it only cares that the plug fits the contract. " +
      "A device can have multiple plugs (implement multiple interfaces): a travel adapter might work with both US and EU sockets. " +
      "This is exactly how Java interfaces work: a class agrees to fulfill a contract (interface) and can fulfill multiple contracts simultaneously."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Interface Basics — Contract Declaration",
      explanation:
        "An interface is declared with `interface` keyword. All methods are implicitly `public abstract` (pre-Java 8). All fields are implicitly `public static final` constants. " +
        "A class implements an interface with `implements` and must provide implementations for all abstract methods, otherwise the class must be declared abstract. " +
        "An interface type can be used as a reference type (upcasting), enabling polymorphism.",
      code:
`public interface Drawable {
    // Implicitly public static final
    int DEFAULT_COLOR = 0xFFFFFF;

    // Implicitly public abstract
    void draw();
    double area();
}

public interface Resizable {
    void resize(double factor);
    double getSize();
}

// Class implements both interfaces
public class Circle implements Drawable, Resizable {
    private double radius;
    private int color;

    public Circle(double radius) {
        this.radius = radius;
        this.color  = DEFAULT_COLOR;  // from Drawable
    }

    @Override public void draw()   { System.out.println("Drawing circle r=" + radius); }
    @Override public double area() { return Math.PI * radius * radius; }
    @Override public void resize(double factor) { radius *= factor; }
    @Override public double getSize()           { return radius; }
}`
    },
    {
      step: 2,
      title: "default and static Methods (Java 8)",
      explanation:
        "`default` methods provide a concrete implementation inside an interface, allowing new methods to be added to an interface without breaking all existing implementing classes (a critical feature for evolving APIs). " +
        "`static` interface methods belong to the interface itself (called as `InterfaceName.method()`) and are typically factory or utility methods. " +
        "If a class implements two interfaces with the same default method, the class must override the method to resolve the conflict.",
      code:
`public interface Flyable {
    // Abstract method — implementors must provide
    void fly();

    // Default method — provides a base implementation
    default String getAltitude() {
        return "Unknown altitude";
    }

    // Default method — shared utility
    default void land() {
        System.out.println(getClass().getSimpleName() + " is landing...");
    }

    // Static method — factory/utility on the interface itself
    static Flyable createGlider() {
        return () -> System.out.println("Glider glides silently.");  // lambda!
    }
}

public interface Swimmable {
    void swim();

    default String getDepth() {
        return "Shallow";
    }
}`
    },
    {
      step: 3,
      title: "Multiple Interface Implementation and private Methods (Java 9)",
      explanation:
        "A class can implement any number of interfaces, acquiring all their abstract contracts and default method implementations. " +
        "When two interfaces provide default methods with the same signature, the implementing class MUST override to resolve the ambiguity. " +
        "Java 9 added `private` methods in interfaces to factor out shared helper code used by multiple default methods within the same interface, without exposing that helper to implementing classes.",
      code:
`public interface Flyable {
    void fly();
    default void describeAbility() { describe("flight"); }   // calls private helper
    private void describe(String ability) {                   // Java 9 private method
        System.out.println(getClass().getSimpleName() + " has " + ability + " ability.");
    }
}

public interface Swimmable {
    void swim();
    default void describeAbility() { System.out.println("Swimming ability."); }
}

// Duck implements both — must resolve conflicting default describeAbility()
public class Duck implements Flyable, Swimmable {
    @Override
    public void fly()  { System.out.println("Duck flaps wings and flies."); }

    @Override
    public void swim() { System.out.println("Duck paddles on water."); }

    // MUST override to resolve conflict between Flyable and Swimmable defaults
    @Override
    public void describeAbility() {
        Flyable.super.describeAbility();   // explicitly choose Flyable's default
        Swimmable.super.describeAbility(); // and also call Swimmable's default
    }
}`
    },
    {
      step: 4,
      title: "Functional Interfaces and Lambdas",
      explanation:
        "A functional interface has exactly ONE abstract method (SAM — Single Abstract Method). The `@FunctionalInterface` annotation asks the compiler to verify this. " +
        "Functional interfaces are the target type for lambda expressions. The built-in `java.util.function` package provides: `Predicate<T>`, `Function<T,R>`, `Consumer<T>`, `Supplier<T>`, and more. " +
        "`Comparator<T>` is a famous functional interface with one abstract method `compare(T o1, T o2)` — it can be replaced by a lambda anywhere a comparator is needed.",
      code:
`import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.function.Predicate;

@FunctionalInterface
interface StringTransformer {
    String transform(String input);  // single abstract method
    // Two abstract methods would break @FunctionalInterface — compile error
}

public class FunctionalDemo {
    public static void main(String[] args) {
        // Lambda implements StringTransformer
        StringTransformer upper = s -> s.toUpperCase();
        StringTransformer shout = s -> s.toUpperCase() + "!!!";

        System.out.println(upper.transform("hello")); // HELLO
        System.out.println(shout.transform("hello")); // HELLO!!!

        // Comparator is a built-in functional interface
        List<String> names = Arrays.asList("Charlie", "Alice", "Bob");
        names.sort((a, b) -> a.compareTo(b));        // lambda replaces Comparator impl
        System.out.println(names);                    // [Alice, Bob, Charlie]

        // Predicate — built-in functional interface
        Predicate<String> longerThanFour = s -> s.length() > 4;
        System.out.println(longerThanFour.test("Hi"));       // false
        System.out.println(longerThanFour.test("Hello"));    // true
    }
}`
    },
    {
      step: 5,
      title: "Interface vs. Abstract Class — Decision Table",
      explanation:
        "The key decision rule: use an INTERFACE when you only need a behavioral contract that multiple unrelated classes can fulfill (e.g., `Comparable`, `Runnable`, `Serializable`). " +
        "Use an ABSTRACT CLASS when related classes share state (fields), constructors, or concrete implementation. " +
        "Since Java 8's default methods, the line has blurred — but interfaces still cannot have instance fields or constructors.",
      code:
`// USE INTERFACE when:
// - Unrelated classes (Dog, File, String) need to share a behavior type
// - Multiple 'can-do' capabilities (Flyable AND Swimmable)
// - You want to define a functional interface for lambdas
interface Serializable { void serialize(); }  // implemented by many unrelated classes

// USE ABSTRACT CLASS when:
// - Related classes share instance state
// - You need constructor logic to initialize shared fields
// - Template Method pattern (shared algorithm skeleton)
abstract class Vehicle {
    protected int speed;             // shared state — interfaces cannot have this
    public abstract void move();     // subclass-specific behavior
    public void stop() { speed = 0; } // shared concrete behavior
}

// DECISION TABLE SUMMARY:
// Feature                    Interface   Abstract Class
// ─────────────────────────────────────────────────────
// Instance fields            NO          YES
// Constructors               NO          YES
// Multiple inheritance       YES         NO (single extends)
// Abstract methods           YES         YES
// Concrete methods           default(8+) YES
// Static methods             YES (8+)    YES
// Private methods            YES (9+)    YES
// Used with lambda           YES (SAM)   NO`
    }
  ],

  keyTakeaways: [
    "Interfaces define behavioral contracts; `implements` allows a class to fulfill multiple contracts simultaneously.",
    "Java 8 added `default` methods (concrete implementations) and `static` methods to interfaces, enabling API evolution without breaking existing code.",
    "Java 9 added `private` interface methods for internal code reuse within the interface, not exposed to implementors.",
    "If a class implements two interfaces with conflicting default method signatures, it MUST override the method and may explicitly choose with `InterfaceName.super.method()`.",
    "A functional interface has exactly ONE abstract method; annotate with `@FunctionalInterface` and use as the target type for lambda expressions.",
    "Rule of thumb: use interface for unrelated-type contracts and multiple capabilities; use abstract class when related classes share state and a common initialization path."
  ],

  practiceQuestions: [
    mcq(
      "oop-iface-q1",
      "A class implements two interfaces, both of which declare a `default void show()` method. What must the class do?",
      [
        "Nothing — Java automatically picks the first interface's default.",
        "The class must override `show()` to resolve the ambiguity; it may delegate to either or both using `InterfaceName.super.show()`.",
        "The class gets a compile error and cannot implement both interfaces.",
        "The class must mark itself as `abstract` to defer the conflict."
      ],
      "The class must override `show()` to resolve the ambiguity; it may delegate to either or both using `InterfaceName.super.show()`.",
      "When two interfaces provide default implementations for the same method signature, the implementing class must override the method. Inside the override, it can explicitly call either interface's default using `InterfaceA.super.show()` or `InterfaceB.super.show()`, or provide an entirely new implementation."
    ),
    mcq(
      "oop-iface-q2",
      "What is a Functional Interface in Java?",
      [
        "An interface that extends java.util.function.Function.",
        "Any interface annotated with @FunctionalInterface regardless of method count.",
        "An interface with exactly one abstract method, which can be used as a lambda target.",
        "An interface that contains only static and default methods."
      ],
      "An interface with exactly one abstract method, which can be used as a lambda target.",
      "A functional interface (SAM — Single Abstract Method) has exactly one abstract method. The `@FunctionalInterface` annotation is optional but recommended — it makes the compiler enforce the SAM rule. Any lambda expression can be assigned to a compatible functional interface type."
    ),
    coding(
      "oop-iface-c1",
      "Create two interfaces: `Flyable` (with `fly()` and a default method `altitude()` returning 'High altitude') and `Swimmable` (with `swim()` and a default method `altitude()` returning 'Sea level'). Create a `Duck` class implementing both, resolving the default method conflict by calling both. Create a `FlyingFish` class implementing both where `altitude()` returns 'Low altitude'. Use a `@FunctionalInterface` `SoundMaker` with a `makeSound()` method, and create a lambda for a duck sound. Demonstrate everything in `main`.",
`interface Flyable {
    void fly();
    default String altitude() { return "High altitude"; }
}

interface Swimmable {
    void swim();
    default String altitude() { return "Sea level"; }
}

@FunctionalInterface
interface SoundMaker {
    // TODO: single abstract method makeSound()
}

class Duck implements Flyable, Swimmable {
    // TODO: fly(), swim(), resolve altitude() conflict
}

class FlyingFish implements Flyable, Swimmable {
    // TODO: fly(), swim(), override altitude() => "Low altitude"
}

public class InterfaceDemo {
    public static void main(String[] args) {
        // TODO: demonstrate Duck, FlyingFish, and SoundMaker lambda
    }
}`,
`interface Flyable {
    void fly();
    default String altitude() { return "High altitude"; }
}

interface Swimmable {
    void swim();
    default String altitude() { return "Sea level"; }
}

@FunctionalInterface
interface SoundMaker {
    String makeSound();
}

class Duck implements Flyable, Swimmable {
    @Override
    public void fly()  { System.out.println("Duck flaps wings."); }

    @Override
    public void swim() { System.out.println("Duck paddles."); }

    // Conflict: both Flyable and Swimmable define altitude()
    @Override
    public String altitude() {
        return Flyable.super.altitude() + " and " + Swimmable.super.altitude();
    }
}

class FlyingFish implements Flyable, Swimmable {
    @Override
    public void fly()  { System.out.println("FlyingFish glides above water."); }

    @Override
    public void swim() { System.out.println("FlyingFish darts through water."); }

    @Override
    public String altitude() { return "Low altitude"; }
}

public class InterfaceDemo {
    public static void main(String[] args) {
        Duck duck = new Duck();
        duck.fly();
        duck.swim();
        System.out.println("Duck altitude: " + duck.altitude());

        FlyingFish fish = new FlyingFish();
        fish.fly();
        fish.swim();
        System.out.println("FlyingFish altitude: " + fish.altitude());

        // Functional interface — lambda expression
        SoundMaker duckSound = () -> "Quack quack!";
        SoundMaker fishSound = () -> "Blub blub!";

        System.out.println("Duck says: "  + duckSound.makeSound());
        System.out.println("Fish says: "  + fishSound.makeSound());

        // Polymorphic collections
        Flyable[] flyers = { duck, fish };
        for (Flyable f : flyers) {
            f.fly();
        }
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────
export const CORE_JAVA_PART1 = {
  "java-core::oop-concepts::oop-classes-objects":  TOPIC_OOP_CLASSES_OBJECTS,
  "java-core::oop-concepts::oop-constructors":     TOPIC_OOP_CONSTRUCTORS,
  "java-core::oop-concepts::oop-this":             TOPIC_OOP_THIS,
  "java-core::oop-concepts::oop-static":           TOPIC_OOP_STATIC,
  "java-core::oop-concepts::oop-final":            TOPIC_OOP_FINAL,
  "java-core::oop-concepts::oop-encapsulation":    TOPIC_OOP_ENCAPSULATION,
  "java-core::oop-concepts::oop-inheritance":      TOPIC_OOP_INHERITANCE,
  "java-core::oop-concepts::oop-polymorphism":     TOPIC_OOP_POLYMORPHISM,
  "java-core::oop-concepts::oop-abstraction":      TOPIC_OOP_ABSTRACTION,
  "java-core::oop-concepts::oop-interfaces":       TOPIC_OOP_INTERFACES,
};
