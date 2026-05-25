/* ── Core Concepts + DSA + Spring Boot + SQL topics ── */
const mcq = (id, question, options, answer, explanation) => ({ type:"mcq", id, question, options, answer, explanation });
const coding = (id, question, starterCode, sampleSolution) => ({ type:"coding", id, question, starterCode, sampleSolution });

export const TOPIC_OOP = {
  id: "oop", title: "OOP Principles", courseId: "java-basic", section: "core",
  prev: "jvm", next: "classes",
  introduction: `Object-Oriented Programming (OOP) organizes code around objects — instances of classes that combine data and behavior. Java is fundamentally object-oriented. OOP has four pillars: Encapsulation, Inheritance, Polymorphism, and Abstraction.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Car",
    body: `Encapsulation  → Engine hidden under hood. You press accelerator (method) without knowing fuel injection internals.\nInheritance    → A Tesla IS-A Car. Inherits wheels/engine, adds electric motor/autopilot.\nPolymorphism   → Car.start() turns key; Tesla.start() presses brake; Motorcycle.start() kickstarts.\nAbstraction    → You drive using steering + pedals — no need to understand combustion cycles.`,
  },
  conceptSteps: [
    { step:1, title:"Encapsulation",
      explanation:`Bundle data + methods together. Use private fields + public getters/setters to protect data from invalid states.`,
      code:`public class BankAccount {
    private String owner;
    private double balance;

    public BankAccount(String owner, double initialBalance) {
        this.owner = owner; this.balance = initialBalance;
    }

    public double getBalance() { return balance; }

    public void deposit(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("Amount must be positive");
        balance += amount;
        System.out.printf("Deposited %.2f. Balance: %.2f%n", amount, balance);
    }

    public void withdraw(double amount) {
        if (amount > balance) throw new IllegalStateException("Insufficient funds!");
        balance -= amount;
        System.out.printf("Withdrew %.2f. Balance: %.2f%n", amount, balance);
    }
}

BankAccount acc = new BankAccount("Alice", 1000.0);
acc.deposit(500.0);   // Deposited 500.00. Balance: 1500.00
acc.withdraw(200.0);  // Withdrew 200.00. Balance: 1300.00
// acc.balance = -999; // COMPILE ERROR — private!` },
    { step:2, title:"Inheritance",
      explanation:`A child class acquires all properties and methods of a parent class using 'extends'. Promotes code reuse and IS-A relationships.`,
      code:`class Animal {
    String name; int age;
    Animal(String name, int age) { this.name=name; this.age=age; }
    void eat()   { System.out.println(name + " is eating"); }
    void sleep() { System.out.println(name + " is sleeping"); }
}

class Dog extends Animal {
    String breed;
    Dog(String name, int age, String breed) { super(name, age); this.breed=breed; }
    void bark() { System.out.println(name + " says: Woof!"); }
    @Override
    void eat() { System.out.println(name + " eats dog food enthusiastically"); }
}

Dog d = new Dog("Rex", 3, "Labrador");
d.eat();    // Rex eats dog food enthusiastically (overridden)
d.sleep();  // Rex is sleeping (inherited)
d.bark();   // Rex says: Woof! (own method)` },
    { step:3, title:"Polymorphism & Abstraction",
      explanation:`Polymorphism: same method, different behavior per type.\nAbstraction: hide complexity, expose only what's necessary via abstract classes/interfaces.`,
      code:`abstract class Shape {
    String color;
    Shape(String c) { color=c; }
    abstract double area();
    abstract double perimeter();
    void describe() {
        System.out.printf("%s %s: area=%.2f%n", color, getClass().getSimpleName(), area());
    }
}

class Circle extends Shape {
    double radius;
    Circle(String c, double r) { super(c); radius=r; }
    @Override double area()      { return Math.PI * radius * radius; }
    @Override double perimeter() { return 2 * Math.PI * radius; }
}

class Rectangle extends Shape {
    double w, h;
    Rectangle(String c, double w, double h) { super(c); this.w=w; this.h=h; }
    @Override double area()      { return w * h; }
    @Override double perimeter() { return 2*(w+h); }
}

Shape[] shapes = { new Circle("Red",5), new Rectangle("Blue",4,6) };
for (Shape s : shapes) s.describe();
// Red Circle:     area=78.54
// Blue Rectangle: area=24.00` },
  ],
  keyTakeaways:[
    "Encapsulation: private fields + public getters/setters protect data integrity",
    "Inheritance: 'extends' for IS-A relationships — avoid deep chains (>3 levels)",
    "Polymorphism: override methods in subclasses for type-specific behavior",
    "Abstraction: abstract classes/interfaces define contracts hiding implementation",
    "'super' keyword calls parent class constructor or overridden method",
  ],
  practiceQuestions:[
    mcq("oop-q1","Which OOP concept hides internal implementation details?",["Inheritance","Polymorphism","Encapsulation","Abstraction"],3,"Abstraction hides complexity and exposes only necessary interfaces."),
    mcq("oop-q2","What keyword is used to inherit from a class in Java?",["implements","extends","inherits","super"],1,"'extends' creates an inheritance relationship: class Dog extends Animal"),
    mcq("oop-q3","What is the purpose of the 'super' keyword?",["Create new object","Call parent constructor or method","Define abstract method","Override a method"],1,"super() calls parent constructor; super.method() calls overridden parent method."),
    coding("oop-c1","Create a Vehicle base class and Car subclass with a describe() method.",
      `class Vehicle { /* speed, fuel */ }\nclass Car extends Vehicle { /* numDoors */ }\npublic class Test { public static void main(String[] a) { new Car(120,"Petrol",4).describe(); }}`,
      `class Vehicle {\n    double speed; String fuel;\n    Vehicle(double s,String f){speed=s;fuel=f;}\n    void describe(){System.out.printf("Speed:%.0f Fuel:%s%n",speed,fuel);}\n}\nclass Car extends Vehicle {\n    int doors;\n    Car(double s,String f,int d){super(s,f);doors=d;}\n    @Override void describe(){super.describe();System.out.println("Doors:"+doors);}\n}\npublic class Test{\n    public static void main(String[] a){new Car(120,"Petrol",4).describe();}\n}`),
  ],
};

export const TOPIC_CLASSES = {
  id:"classes", title:"Classes & Objects", courseId:"java-basic", section:"core",
  prev:"oop", next:"inheritance",
  introduction:`A class is a blueprint for creating objects. An object is a real-world entity — an instance of a class with its own state (field values) and behavior (methods). Think of a class as an architectural blueprint: you can build many houses (objects) from the same blueprint.`,
  realWorldAnalogy:{ title:"Real-World Analogy: Cookie Cutter and Cookies",
    body:`Class  = Cookie cutter (template)\nObject = Each individual cookie (instance)\nAll cookies share the same shape (class structure)\nBut each cookie can have different toppings (different field values)\nnew keyword = pressing cutter into dough = creating an instance` },
  conceptSteps:[
    { step:1, title:"Defining a Class with Fields, Constructor, Methods",
      explanation:`A class contains: fields (data), constructors (initialization), and methods (behavior). Access modifiers (public/private) control visibility.`,
      code:`public class Student {
    private String name;
    private int    age;
    private double gpa;
    private static int totalStudents = 0;

    public Student(String name, int age, double gpa) {
        this.name = name; this.age = age; this.gpa = gpa;
        totalStudents++;
    }

    public Student() { this("Unknown", 0, 0.0); }

    public String getName()  { return name; }
    public int    getAge()   { return age; }
    public double getGpa()   { return gpa; }

    public void setGpa(double gpa) {
        if (gpa < 0 || gpa > 4.0) throw new IllegalArgumentException("GPA must be 0-4.0");
        this.gpa = gpa;
    }

    public boolean isHonorRoll() { return gpa >= 3.5; }
    public static int getTotalStudents() { return totalStudents; }

    @Override
    public String toString() {
        return String.format("Student{name='%s', age=%d, gpa=%.2f}", name, age, gpa);
    }
}` },
    { step:2, title:"Creating & Using Objects",
      explanation:`Objects created with 'new'. Each has its own instance variable copy. Static members are shared — accessed via class name.`,
      code:`public class Main {
    public static void main(String[] args) {
        Student s1 = new Student("Alice", 20, 3.8);
        Student s2 = new Student("Bob",   22, 3.2);

        System.out.println(s1);              // Student{name='Alice', age=20, gpa=3.80}
        System.out.println(s1.isHonorRoll()); // true
        System.out.println(s2.isHonorRoll()); // false

        s2.setGpa(3.7);
        System.out.println(s2.isHonorRoll()); // true now!

        System.out.println(Student.getTotalStudents()); // 2

        // Multiple references to same object
        Student ref = s1;
        ref.setGpa(2.0);
        System.out.println(s1.getGpa()); // 2.0 — same object was changed!
    }
}` },
  ],
  keyTakeaways:[
    "Class = blueprint; Object = instance created with 'new'",
    "Constructors initialize objects — same name as class, no return type",
    "Use 'this' to distinguish instance variables from constructor parameters",
    "Static members belong to class; instance members belong to each object",
    "Multiple references can point to the same object",
  ],
  practiceQuestions:[
    mcq("cls-q1","What is the difference between a class and an object?",["Same thing","Class is blueprint; object is an instance","Object is blueprint; class is instance","Class holds data; object holds methods"],1,"Class is the definition/template stored in source. Object is the actual instance allocated in memory at runtime."),
    mcq("cls-q2","What does 'this' keyword refer to?",["Parent class","Static variable","Current object instance","A constructor"],2,"'this' refers to the current object — used to disambiguate between instance variables and parameters with same names."),
    mcq("cls-q3","What keyword means a method returns nothing?",["null","empty","void","none"],2,"void means the method returns no value. All methods must declare return type or void."),
    coding("cls-c1","Create a Rectangle class with area() and perimeter() methods.",
      `public class Rectangle {\n    // fields, constructor, area(), perimeter()\n    public static void main(String[] args) {\n        Rectangle r = new Rectangle(5, 3);\n        System.out.println(r.area());\n    }\n}`,
      `public class Rectangle {\n    private double l, w;\n    public Rectangle(double l, double w){this.l=l;this.w=w;}\n    public double area()      {return l*w;}\n    public double perimeter() {return 2*(l+w);}\n    @Override public String toString(){return String.format("%.0fx%.0f area=%.0f",l,w,area());}\n    public static void main(String[] a){\n        System.out.println(new Rectangle(5,3));\n        System.out.println(new Rectangle(10,4));\n    }\n}`),
  ],
};

export const TOPIC_INHERITANCE = {
  id:"inheritance", title:"Inheritance", courseId:"java-basic", section:"core",
  prev:"classes", next:"polymorphism",
  introduction:`Inheritance is the mechanism by which one class acquires all properties and behaviors of a parent class. It establishes IS-A relationships and promotes code reuse. Java uses the 'extends' keyword.`,
  realWorldAnalogy:{ title:"Real-World Analogy: Family Tree",
    body:`Parent class = Grandparents (common traits: surname, eye color, language)\nChild class  = Parents (inherit grandparent traits, add own: career, hobbies)\nGrandchild   = You (inherit from both levels + your own unique traits)\n\nInheritance forms the same hierarchical tree in code.\nIS-A test: "A Dog IS-A Animal" ✓  → valid inheritance\n           "A Car IS-A Engine" ✗  → use composition instead` },
  conceptSteps:[
    { step:1, title:"Single & Multilevel Inheritance",
      explanation:`Single: one parent → one child\nMultilevel: A → B → C (each inherits from previous)\nHierarchical: one parent → multiple children`,
      code:`// Single Inheritance
class Vehicle {
    int speed;
    String fuel;
    Vehicle(int s, String f) { speed=s; fuel=f; }
    void start() { System.out.println("Vehicle starting..."); }
}

class Car extends Vehicle {
    int doors;
    Car(int s, String f, int d) { super(s,f); doors=d; }
    @Override void start() { System.out.println("Car engine roars! 🚗"); }
}

// Multilevel
class ElectricCar extends Car {
    int batteryKwh;
    ElectricCar(int s, int d, int kwh) { super(s,"Electric",d); batteryKwh=kwh; }
    @Override void start() { System.out.println("Silent electric start ⚡"); }
    void charge() { System.out.println("Charging " + batteryKwh + " kWh battery..."); }
}

ElectricCar tesla = new ElectricCar(250, 4, 100);
tesla.start();   // Silent electric start ⚡
tesla.charge();  // Charging 100 kWh battery...
// tesla IS-A Car IS-A Vehicle — has ALL their methods` },
    { step:2, title:"Why No Multiple Class Inheritance (Diamond Problem)",
      explanation:`Java doesn't allow 'class C extends A, B' because of the Diamond Problem — ambiguity when A and B both define the same method. Java solves this by allowing multiple INTERFACE inheritance instead.`,
      code:`// The Diamond Problem (NOT allowed in Java)
class A { void hello() { System.out.println("Hello from A"); } }
class B { void hello() { System.out.println("Hello from B"); } }
// class C extends A, B { } // COMPILE ERROR — which hello() should C use?

// SOLUTION: Use Interfaces for multiple inheritance
interface Flyable { default void fly() { System.out.println("Flying!"); } }
interface Swimmable { default void swim() { System.out.println("Swimming!"); } }

class Duck extends Animal implements Flyable, Swimmable {
    Duck(String name) { super(name, 2); }
    @Override void eat() { System.out.println(name + " eats bread"); }
    // Gets fly() and swim() from interfaces
}

Duck d = new Duck("Donald");
d.eat();   // Donald eats bread
d.fly();   // Flying!
d.swim();  // Swimming!` },
  ],
  keyTakeaways:[
    "Java supports single, multilevel, and hierarchical inheritance via 'extends'",
    "Multiple class inheritance is NOT supported — use interfaces instead",
    "The Diamond Problem: ambiguity when two parents have same method — Java avoids this with interfaces",
    "super() must be first statement in child constructor to call parent constructor",
    "@Override annotation is optional but strongly recommended — catches mistakes at compile time",
  ],
  practiceQuestions:[
    mcq("inh-q1","How many classes can a Java class directly extend?",["Unlimited","Two","One","Zero"],2,"Java only supports single class inheritance — a class can extend exactly one class. Multiple inheritance is achieved through interfaces."),
    mcq("inh-q2","What problem does Java avoid by not supporting multiple class inheritance?",["Memory overflow","Diamond Problem","Circular dependency","Stack overflow"],1,"The Diamond Problem: when two parent classes have the same method, it's ambiguous which version the child should inherit."),
    mcq("inh-q3","Which keyword calls the parent class constructor?",["this()","parent()","base()","super()"],3,"super() calls the parent class constructor. It must be the first statement in the child constructor."),
    coding("inh-c1","Create an Animal→Dog→GuideDog inheritance chain. Each adds one unique method.",
      `class Animal { /* name, eat() */ }\nclass Dog extends Animal { /* breed, bark() */ }\nclass GuideDog extends Dog { /* owner, guide() */ }`,
      `class Animal {\n    String name;\n    Animal(String n){name=n;}\n    void eat(){System.out.println(name+" eating");}\n}\nclass Dog extends Animal {\n    String breed;\n    Dog(String n,String b){super(n);breed=b;}\n    void bark(){System.out.println(name+" barks!");}\n}\nclass GuideDog extends Dog {\n    String owner;\n    GuideDog(String n,String b,String o){super(n,b);owner=o;}\n    void guide(){System.out.println(name+" guiding "+owner);}\n    public static void main(String[] a){\n        GuideDog g=new GuideDog("Buddy","Lab","Alice");\n        g.eat(); g.bark(); g.guide();\n    }\n}`),
  ],
};

export const TOPIC_POLYMORPHISM = {
  id:"polymorphism", title:"Polymorphism", courseId:"java-basic", section:"core",
  prev:"inheritance", next:"abstraction",
  introduction:`Polymorphism means "many forms" — the same method name behaves differently depending on the object type. It's the feature that makes code flexible and extensible: write code that works for a whole class hierarchy without knowing specific types.`,
  realWorldAnalogy:{ title:"Real-World Analogy: The 'pay()' Method",
    body:`A payment terminal calls pay() regardless of payment type:\n  CreditCard.pay()  → charges the card network\n  DebitCard.pay()   → deducts from bank account\n  Bitcoin.pay()     → broadcasts blockchain transaction\n  ApplePay.pay()    → uses NFC touch authentication\n\nThe terminal doesn't care which type — it calls pay() polymorphically.\nThis is runtime polymorphism: the correct method is chosen at runtime.` },
  conceptSteps:[
    { step:1, title:"Compile-Time Polymorphism (Method Overloading)",
      explanation:`Same method name, different parameter lists. The compiler picks the right version based on argument types at compile time.`,
      code:`public class Calculator {
    // Overloaded add() — same name, different signatures
    int    add(int a, int b)               { return a + b; }
    double add(double a, double b)         { return a + b; }
    int    add(int a, int b, int c)        { return a + b + c; }
    String add(String a, String b)         { return a + b; }

    public static void main(String[] args) {
        Calculator calc = new Calculator();
        System.out.println(calc.add(5, 3));           // 8     (int version)
        System.out.println(calc.add(5.5, 3.3));       // 8.8   (double version)
        System.out.println(calc.add(1, 2, 3));        // 6     (3-arg version)
        System.out.println(calc.add("Hello", "Java")); // HelloJava (String version)
    }
}` },
    { step:2, title:"Runtime Polymorphism (Method Overriding)",
      explanation:`Child class provides a different implementation of a parent method. The JVM decides which version to call at runtime based on the ACTUAL object type (not the reference type).`,
      code:`class Bank {
    // Base implementation
    double getInterestRate() { return 0.0; }
    void display() {
        System.out.printf("%s Bank — Interest Rate: %.1f%%%n",
            getClass().getSimpleName(), getInterestRate());
    }
}

class SBI     extends Bank { @Override double getInterestRate() { return 8.4; } }
class HDFC    extends Bank { @Override double getInterestRate() { return 8.0; } }
class ICICI   extends Bank { @Override double getInterestRate() { return 7.5; } }

// Runtime polymorphism — same code, different behavior
Bank[] banks = { new SBI(), new HDFC(), new ICICI() };
for (Bank b : banks) {
    b.display();  // JVM calls the correct overridden method at RUNTIME
}
// SBI   Bank — Interest Rate: 8.4%
// HDFC  Bank — Interest Rate: 8.0%
// ICICI Bank — Interest Rate: 7.5%

// Upcasting
Bank b = new SBI();   // Bank reference → SBI object
b.display();          // calls SBI's version! (runtime polymorphism)` },
  ],
  keyTakeaways:[
    "Overloading = compile-time polymorphism: same name, different parameters",
    "Overriding = runtime polymorphism: child redefines parent method",
    "Method dispatch: JVM calls the overridden version based on ACTUAL object type",
    "Upcasting: Bank b = new SBI(); — polymorphic reference",
    "Data members don't exhibit runtime polymorphism — only methods do",
  ],
  practiceQuestions:[
    mcq("poly-q1","Which type of polymorphism is method overloading?",["Runtime","Compile-time","Static and Compile-time","Dynamic"],2,"Method overloading is resolved at compile time — the compiler picks the correct overloaded method based on argument types."),
    mcq("poly-q2","What is upcasting?",["Cast child to parent reference","Cast parent to child reference","Cast int to double","Cast String to int"],0,"Upcasting: Animal a = new Dog(); — storing a child object in a parent type reference. Used for polymorphism."),
    mcq("poly-q3","Can you override a static method in Java?",["Yes, always","No, static methods cannot be overridden (method hiding instead)","Only if final","Only in abstract classes"],1,"Static methods belong to the class, not instances. You can 'hide' a static method in a subclass, but it's not true overriding — runtime polymorphism doesn't apply."),
    coding("poly-c1","Create a Shape hierarchy with Circle, Rectangle, Triangle each overriding area(). Use a loop to print all areas.",
      `abstract class Shape { abstract double area(); }\nclass Circle extends Shape { double r; Circle(double r){this.r=r;} }\nclass Rectangle extends Shape { double w,h; Rectangle(double w,double h){this.w=w;this.h=h;} }\n// TODO: add Triangle and print all areas`,
      `abstract class Shape { abstract double area(); }\nclass Circle    extends Shape { double r;   Circle(double r){this.r=r;} @Override double area(){return Math.PI*r*r;} }\nclass Rectangle extends Shape { double w,h; Rectangle(double w,double h){this.w=w;this.h=h;} @Override double area(){return w*h;} }\nclass Triangle  extends Shape { double b,ht;Triangle(double b,double h){this.b=b;ht=h;} @Override double area(){return 0.5*b*ht;} }\npublic class ShapeTest {\n    public static void main(String[] a){\n        Shape[] shapes={new Circle(5),new Rectangle(4,6),new Triangle(3,8)};\n        for(Shape s:shapes) System.out.printf("%s area=%.2f%n",s.getClass().getSimpleName(),s.area());\n    }\n}`),
  ],
};

export const TOPIC_EXCEPTIONS = {
  id:"exceptions", title:"Exception Handling", courseId:"java-basic", section:"core",
  prev:"collections", next:"io",
  introduction:`An exception disrupts the normal flow of program execution. Java's exception handling lets programs recover gracefully from errors — like a bad file path, network failure, or invalid user input — instead of crashing abruptly.`,
  realWorldAnalogy:{ title:"Real-World Analogy: Airplane Emergency Procedures",
    body:`Normal flight  = normal program execution\nException      = engine failure\n\ntry    = normal flight operations\ncatch  = emergency procedure (deploy oxygen masks, emergency landing)\nfinally = always happens (landing gear deploys regardless)\nthrow  = pilot declares "EMERGENCY!"\nthrows = flight plan warns "this route has turbulence risk"` },
  conceptSteps:[
    { step:1, title:"Exception Hierarchy & Common Types",
      explanation:`Throwable\n├── Error (don't catch: OutOfMemoryError, StackOverflowError)\n└── Exception\n    ├── Checked — compiler forces you to handle (IOException, SQLException)\n    └── RuntimeException — unchecked (NullPointerException, ArrayIndexOutOfBoundsException)`,
      code:`public class CommonExceptions {
    public static void main(String[] args) {
        // ArithmeticException
        try { int r = 10/0; }
        catch (ArithmeticException e) { System.out.println("Divide by zero: "+e.getMessage()); }

        // NullPointerException
        try { String s=null; s.length(); }
        catch (NullPointerException e) { System.out.println("Null reference!"); }

        // ArrayIndexOutOfBoundsException
        try { int[] a={1,2,3}; System.out.println(a[5]); }
        catch (ArrayIndexOutOfBoundsException e) { System.out.println("Bad index: "+e.getMessage()); }

        // NumberFormatException
        try { int n=Integer.parseInt("abc"); }
        catch (NumberFormatException e) { System.out.println("Can't parse: "+e.getMessage()); }

        System.out.println("Program continues after handling all exceptions!");
    }
}` },
    { step:2, title:"try-catch-finally & Custom Exceptions",
      explanation:`finally always runs — perfect for resource cleanup.\nCreate custom exceptions by extending Exception for domain-specific errors.`,
      code:`class InsufficientFundsException extends Exception {
    private double shortfall;
    InsufficientFundsException(double s) { super("Short by: "+s); shortfall=s; }
    double getShortfall() { return shortfall; }
}

class Account {
    private double balance;
    Account(double b){balance=b;}
    void withdraw(double amt) throws InsufficientFundsException {
        if(amt>balance) throw new InsufficientFundsException(amt-balance);
        balance-=amt;
        System.out.printf("Withdrew %.2f. Balance: %.2f%n",amt,balance);
    }
}

public class ExceptionDemo {
    public static void main(String[] args) {
        Account acc=new Account(1000);
        try {
            acc.withdraw(600);  // OK
            acc.withdraw(600);  // throws!
        } catch(InsufficientFundsException e) {
            System.out.println("Error: "+e.getMessage());
            System.out.printf("Need %.2f more%n", e.getShortfall());
        } finally {
            System.out.println("Transaction complete (finally block)");
        }
    }
}` },
  ],
  keyTakeaways:[
    "Checked exceptions must be handled (try-catch) or declared (throws)",
    "Unchecked (RuntimeException) don't require explicit handling",
    "Put most specific catch blocks first, most general (Exception) last",
    "finally always runs — use for resource cleanup (files, DB connections)",
    "Custom exceptions: extend Exception for checked, RuntimeException for unchecked",
  ],
  practiceQuestions:[
    mcq("exc-q1","Difference between 'throw' and 'throws'?",["No difference","'throw' explicitly throws; 'throws' declares in method signature","'throws' throws; 'throw' declares","'throw' for checked; 'throws' for unchecked"],1,"throw is an action inside method body. throws is a declaration in method signature."),
    mcq("exc-q2","Does finally run if exception is NOT caught?",["No","Yes — always","Only with return","Only checked exceptions"],1,"finally ALWAYS executes regardless — whether exception occurs, is caught, or not caught. Only System.exit() can bypass it."),
    mcq("exc-q3","Which exception is thrown when dividing by zero?",["MathException","DivisionError","ArithmeticException","RuntimeError"],2,"Java throws ArithmeticException with message '/ by zero' for integer division by zero."),
    coding("exc-c1","Write a safe parseInt method that returns -1 for invalid strings.",
      `public class Safe { public static int parseInt(String s) { /* TODO */ } }`,
      `public class Safe {\n    public static int parseInt(String s) {\n        try { return Integer.parseInt(s); }\n        catch(NumberFormatException e){ return -1; }\n    }\n    public static void main(String[] a){\n        System.out.println(parseInt("42"));  // 42\n        System.out.println(parseInt("abc")); // -1\n    }\n}`),
  ],
};

export const TOPIC_COLLECTIONS = {
  id:"collections", title:"Collections Framework", courseId:"java-basic", section:"core",
  prev:"generics", next:"exceptions",
  introduction:`The Collections Framework provides standardized data structures (ArrayList, HashMap, HashSet…) and algorithms so you don't build them from scratch. It's part of java.util and is used in virtually every real-world Java application.`,
  realWorldAnalogy:{ title:"Real-World Analogy: Different Types of Storage",
    body:`ArrayList  → Numbered shopping list (ordered, indexed, allows duplicates)\nLinkedList → Train of connected cars (efficient insert/remove at any point)\nHashSet    → Bag of unique stickers (no duplicates, unordered)\nTreeSet    → Sorted stamp collection (always alphabetical/sorted)\nHashMap    → Dictionary (word=key, definition=value, instant lookup)\nQueue      → Checkout line (first in, first out — FIFO)` },
  conceptSteps:[
    { step:1, title:"List — ArrayList & LinkedList",
      explanation:`ArrayList: O(1) random access, backed by array. Use for frequent reads.\nLinkedList: O(1) insert/remove at head/tail, O(n) random access. Use for frequent modifications.`,
      code:`import java.util.*;
public class ListDemo {
    public static void main(String[] args) {
        List<String> fruits = new ArrayList<>();
        fruits.add("Apple"); fruits.add("Banana"); fruits.add("Cherry");
        fruits.add("Banana"); // duplicates allowed
        fruits.add(1,"Mango"); // insert at index 1

        System.out.println(fruits);           // [Apple, Mango, Banana, Cherry, Banana]
        System.out.println(fruits.get(0));    // Apple
        System.out.println(fruits.contains("Cherry")); // true

        fruits.remove("Banana");              // removes first occurrence
        Collections.sort(fruits);
        System.out.println(fruits);           // [Apple, Cherry, Mango]

        // for-each iteration
        for (String f : fruits) System.out.print(f + " ");
    }
}` },
    { step:2, title:"Map (HashMap) & Set (HashSet)",
      explanation:`HashMap: O(1) key-value lookups. Most used Map. Unordered.\nHashSet: unique elements only. O(1) add/contains. Unordered.`,
      code:`import java.util.*;
public class MapSetDemo {
    public static void main(String[] args) {
        // HashMap — word frequency counter
        String text = "java is great and java is fun and java rocks";
        Map<String,Integer> freq = new HashMap<>();
        for(String w : text.split(" "))
            freq.put(w, freq.getOrDefault(w,0)+1);
        System.out.println(freq); // {java=3, is=2, great=1, ...}

        // Iterate entries
        for(Map.Entry<String,Integer> e : freq.entrySet())
            if(e.getValue()>1) System.out.println(e.getKey()+" appears "+e.getValue()+"x");

        // HashSet — remove duplicates
        List<Integer> nums = Arrays.asList(3,1,4,1,5,9,2,6,5,3);
        Set<Integer> unique = new LinkedHashSet<>(nums); // preserves order
        System.out.println(unique); // [3,1,4,5,9,2,6]

        // TreeSet — sorted unique
        Set<Integer> sorted = new TreeSet<>(nums);
        System.out.println(sorted); // [1,2,3,4,5,6,9]
    }
}` },
  ],
  keyTakeaways:[
    "ArrayList: random access O(1); LinkedList: insert/remove O(1) at ends",
    "HashMap: O(1) key lookup; TreeMap: sorted by key O(log n)",
    "HashSet: unique+unordered; TreeSet: unique+sorted; LinkedHashSet: unique+insertion-order",
    "Use getOrDefault(key,0) to safely handle missing Map keys",
    "Collections.sort() sorts List; use TreeSet/TreeMap for sorted unique data",
  ],
  practiceQuestions:[
    mcq("col-q1","Best collection to count word frequency?",["ArrayList","HashSet","HashMap","TreeSet"],2,"HashMap<String,Integer>: word=key, count=value. O(1) lookup and update."),
    mcq("col-q2","What happens adding a duplicate to HashSet?",["Exception","Both stored","First replaced","Silently ignored"],3,"HashSet.add() returns false and ignores the duplicate silently."),
    mcq("col-q3","Time complexity of HashMap.get()?",["O(n)","O(log n)","O(1) average","O(n²)"],2,"HashMap uses hashing for O(1) average get/put operations."),
    coding("col-c1","Given a list with duplicates, remove duplicates, sort, and count frequency of each.",
      `import java.util.*;\npublic class CollPractice {\n    public static void main(String[] a) {\n        List<String> names=Arrays.asList("Alice","Bob","Alice","Charlie","Bob","Alice");\n        // 1. unique  2. sorted  3. frequency\n    }\n}`,
      `import java.util.*;\npublic class CollPractice {\n    public static void main(String[] a) {\n        List<String> names=Arrays.asList("Alice","Bob","Alice","Charlie","Bob","Alice");\n        System.out.println("Unique: "+new LinkedHashSet<>(names));\n        List<String> s=new ArrayList<>(new TreeSet<>(names));\n        System.out.println("Sorted: "+s);\n        Map<String,Integer> f=new HashMap<>();\n        names.forEach(n->f.put(n,f.getOrDefault(n,0)+1));\n        System.out.println("Freq: "+f);\n    }\n}`),
  ],
};

export const TOPIC_THREADS = {
  id:"threads", title:"Multithreading", courseId:"java-basic", section:"advanced",
  prev:null, next:"streams",
  introduction:`Multithreading lets a program execute multiple tasks simultaneously. A thread is a lightweight unit of execution. Java has built-in multithreading support — essential for web servers, UI apps, and any performance-critical software.`,
  realWorldAnalogy:{ title:"Real-World Analogy: Restaurant Kitchen",
    body:`Single-threaded = one cook: order→chop→boil→cook→plate→serve (one customer at a time)\nMulti-threaded  = team of cooks working in parallel:\n  Thread 1 (Chef)       → orchestrates\n  Thread 2 (Prep cook)  → chops vegetables\n  Thread 3 (Grill cook) → grills protein\n  Thread 4 (Server)     → takes next order\nAll on shared kitchen (memory) — synchronization needed to avoid chaos!` },
  conceptSteps:[
    { step:1, title:"Creating Threads — Three Ways",
      explanation:`1. Extend Thread (simple, but limits class hierarchy)\n2. Implement Runnable (preferred — class can still extend another)\n3. Lambda (Java 8+ — most concise)`,
      code:`// Method 1: Extend Thread
class CountThread extends Thread {
    String name; int n;
    CountThread(String n, int c){name=n; this.n=c;}
    @Override public void run() {
        for(int i=1;i<=n;i++) System.out.println("["+name+"] "+i);
    }
}

// Method 2: Implement Runnable (preferred)
class PrintTask implements Runnable {
    String msg; PrintTask(String m){msg=m;}
    @Override public void run(){System.out.println("Task: "+msg);}
}

public class ThreadDemo {
    public static void main(String[] args) throws InterruptedException {
        new CountThread("A",3).start(); // Method 1
        new Thread(new PrintTask("Hello")).start(); // Method 2
        new Thread(()->{ // Method 3: Lambda
            for(int i=1;i<=3;i++) System.out.println("Lambda: "+i);
        }).start();

        Thread t = new Thread(()->System.out.println("Last thread"));
        t.start();
        t.join(); // wait for t to finish
        System.out.println("All done!");
    }
}` },
    { step:2, title:"Synchronization — Preventing Race Conditions",
      explanation:`Race condition: multiple threads read+write shared data simultaneously → corrupt state.\nSolution: 'synchronized' keyword ensures only ONE thread executes the block at a time.`,
      code:`class Counter {
    private int count = 0;
    public synchronized void increment() { count++; }
    public synchronized int getCount()   { return count; }
}

public class SyncDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        Thread[] threads = new Thread[10];
        for(int i=0;i<10;i++){
            threads[i]=new Thread(()->{ for(int j=0;j<1000;j++) counter.increment(); });
            threads[i].start();
        }
        for(Thread t:threads) t.join();
        System.out.println("Count: "+counter.getCount());
        // With synchronized: always 10000
        // Without: random broken number
    }
}` },
  ],
  keyTakeaways:[
    "Implement Runnable or use lambda — preferred over extending Thread",
    "Call start() not run() — start() creates new thread; run() runs on current thread",
    "'synchronized' prevents race conditions on shared mutable data",
    "join() makes current thread wait for another thread to finish",
    "Thread.sleep(ms) throws InterruptedException — always handle it",
  ],
  practiceQuestions:[
    mcq("thr-q1","What is a race condition?",["Thread running too fast","Threads in a contest","Unpredictable behavior from unsynchronized shared data access","A deadlock"],2,"Race condition: multiple threads concurrently read/write shared data without sync → unpredictable/corrupted results."),
    mcq("thr-q2","What happens calling run() instead of start()?",["New thread created","Run() on new thread","Run() on CURRENT thread — no new thread","Exception thrown"],2,"run() is just a method call on current thread. start() is what actually spawns a new thread."),
    mcq("thr-q3","Which keyword ensures only one thread executes a method at a time?",["volatile","static","synchronized","atomic"],2,"'synchronized' creates a monitor lock — only one thread enters at a time, preventing race conditions."),
    coding("thr-c1","Create two threads: one prints evens 2-10, another prints odds 1-9, concurrently.",
      `public class EvenOdd {\n    public static void main(String[] a) {\n        // Thread 1: evens 2-10\n        // Thread 2: odds 1-9\n    }\n}`,
      `public class EvenOdd {\n    public static void main(String[] a) {\n        new Thread(()->{ for(int i=2;i<=10;i+=2){System.out.println("Even:"+i); try{Thread.sleep(50);}catch(Exception e){}} }).start();\n        new Thread(()->{ for(int i=1;i<=9; i+=2){System.out.println("Odd:"+i);  try{Thread.sleep(50);}catch(Exception e){}} }).start();\n    }\n}`),
  ],
};

export const TOPIC_STREAMS = {
  id:"streams", title:"Java 8 Streams & Lambdas", courseId:"java-basic", section:"advanced",
  prev:"threads", next:"functional",
  introduction:`Java 8 introduced Streams and Lambdas — the biggest evolution since generics. Streams let you process collections declaratively. Instead of writing HOW to iterate, you describe WHAT to do. Lambdas are anonymous functions that make code shorter and more readable.`,
  realWorldAnalogy:{ title:"Real-World Analogy: Factory Conveyor Belt",
    body:`Stream = conveyor belt:\n  Source      = raw materials (your collection)\n  filter()    = quality inspector (removes bad items)\n  map()       = transformer (converts item to new form)\n  sorted()    = sorting machine\n  collect()   = packing station (terminal operation)\n\nThe belt only runs when you attach the packing station — that's LAZY evaluation!\nWithout a terminal operation, no intermediate operation executes.` },
  conceptSteps:[
    { step:1, title:"Lambda Expressions",
      explanation:`Lambda: (params) -> expression\nReplaces verbose anonymous classes when implementing functional interfaces (one abstract method).`,
      code:`import java.util.*;
public class LambdaDemo {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("Charlie","Alice","Bob","Dave");

        // BEFORE lambdas
        names.sort(new Comparator<String>() {
            @Override public int compare(String a, String b) { return a.compareTo(b); }
        });

        // WITH lambda — much cleaner
        names.sort((a,b) -> a.compareTo(b));
        // Even cleaner — method reference:
        names.sort(String::compareTo);
        System.out.println(names); // [Alice, Bob, Charlie, Dave]

        // Lambda with thread
        new Thread(()->System.out.println("Lambda thread!")).start();

        // Custom functional interface
        @FunctionalInterface interface MathOp { double calc(double a, double b); }
        MathOp add = (a,b) -> a+b;
        MathOp mul = (a,b) -> a*b;
        System.out.println(add.calc(5,3)); // 8.0
        System.out.println(mul.calc(5,3)); // 15.0
    }
}` },
    { step:2, title:"Stream Pipeline — filter, map, reduce, collect",
      explanation:`Intermediate (lazy): filter, map, sorted, distinct, limit, skip\nTerminal (triggers execution): collect, forEach, count, reduce, findFirst`,
      code:`import java.util.*; import java.util.stream.*;
public class StreamDemo {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(5,2,8,1,9,3,7,4,6,10);

        // filter + sorted + collect
        List<Integer> evensSorted = numbers.stream()
            .filter(n -> n%2==0)    // [2,8,4,6,10]
            .sorted()               // [2,4,6,8,10]
            .collect(Collectors.toList());
        System.out.println(evensSorted); // [2, 4, 6, 8, 10]

        // map — transform
        List<String> words = List.of("hello","java","streams");
        List<String> upper = words.stream()
            .map(String::toUpperCase)
            .collect(Collectors.toList());
        System.out.println(upper); // [HELLO, JAVA, STREAMS]

        // reduce — single value
        int sum = numbers.stream().reduce(0, Integer::sum);
        System.out.println("Sum: "+sum); // 55

        // count, max
        long count = numbers.stream().filter(n->n>5).count();
        System.out.println("Count>5: "+count); // 5
        numbers.stream().max(Integer::compareTo)
            .ifPresent(m->System.out.println("Max: "+m)); // Max: 10

        // Object stream
        record Person(String name, int age){}
        List<Person> people=List.of(
            new Person("Alice",30),new Person("Bob",25),new Person("Charlie",35));
        List<String> over25 = people.stream()
            .filter(p->p.age()>25)
            .sorted(Comparator.comparing(Person::name))
            .map(Person::name)
            .collect(Collectors.toList());
        System.out.println(over25); // [Alice, Charlie]
    }
}` },
  ],
  keyTakeaways:[
    "Lambdas: (params) -> body — implements functional interfaces concisely",
    "Streams are lazy — no work done until a terminal operation is called",
    "filter() selects elements; map() transforms each element",
    "collect(Collectors.toList()) gathers stream results into a List",
    "Method references (ClassName::method) make lambdas even more concise",
  ],
  practiceQuestions:[
    mcq("str2-q1","What is a functional interface?",["Interface with no methods","Interface with exactly one abstract method","Interface with only static methods","Interface extending Runnable"],1,"Functional interface: exactly one abstract method. Implementable via lambda."),
    mcq("str2-q2","When do stream intermediate operations execute?",["When defined","Immediately","Only when terminal operation is called","When stream is created"],2,"Streams are lazy — intermediate ops build a pipeline but only execute when a terminal op (collect, forEach, count…) is called."),
    mcq("str2-q3","Which reduces stream to single value?",["filter()","map()","sorted()","reduce()"],3,"reduce() combines all elements using an accumulator into a single result value."),
    coding("str2-c1","Using streams: filter integers > 10, square each, sum all. Input: [3,15,8,20,5,12]",
      `import java.util.*; import java.util.stream.*;\npublic class SP {\n    public static void main(String[] a){\n        List<Integer> n=Arrays.asList(3,15,8,20,5,12);\n        // filter>10, square, sum\n    }\n}`,
      `import java.util.*; import java.util.stream.*;\npublic class SP {\n    public static void main(String[] a){\n        int r=Arrays.asList(3,15,8,20,5,12).stream()\n            .filter(n->n>10).map(n->n*n).reduce(0,Integer::sum);\n        System.out.println(r); // 769\n    }\n}`),
  ],
};

// ── DSA ──────────────────────────────────────────────────────
export const TOPIC_LINKED_LIST = {
  id:"linked-list", title:"Linked Lists", courseId:"dsa", section:"basics",
  prev:"arrays", next:"stacks",
  introduction:`A linked list is a linear data structure where elements (nodes) are connected via pointers, stored in random memory locations. Unlike arrays, linked lists are dynamic — no pre-allocated memory needed.`,
  realWorldAnalogy:{ title:"Real-World Analogy: Train Cars",
    body:`Node      = one train car (holds data + coupler to next car)\nHead      = engine (start of list)\nTraversal = walk car-by-car from engine to find car 10\nInsertion = unhook two cars, insert new car between them (no rearranging!)\nDeletion  = connect car N-1's coupler directly to car N+1\n\nArrays = airplane seats (numbered, instant access, fixed count)\nLinked Lists = train cars (flexible, efficient insert/delete, sequential access)` },
  conceptSteps:[
    { step:1, title:"Singly Linked List — Node, Insert, Delete, Traverse",
      explanation:`Node = data + next pointer.\nHead points to first node. Last node's next = null.\nAll operations start from head (no random access).`,
      code:`public class SLL {
    static class Node { int data; Node next; Node(int d){data=d;} }
    Node head;

    void insertFront(int d) { Node n=new Node(d); n.next=head; head=n; }

    void insertEnd(int d) {
        Node n=new Node(d);
        if(head==null){head=n;return;}
        Node c=head; while(c.next!=null) c=c.next;
        c.next=n;
    }

    void delete(int d) {
        if(head==null) return;
        if(head.data==d){head=head.next;return;}
        Node c=head;
        while(c.next!=null && c.next.data!=d) c=c.next;
        if(c.next!=null) c.next=c.next.next;
    }

    void print() {
        Node c=head;
        while(c!=null){System.out.print(c.data+" → ");c=c.next;}
        System.out.println("null");
    }

    public static void main(String[] a) {
        SLL list=new SLL();
        list.insertEnd(10); list.insertEnd(20); list.insertEnd(30);
        list.insertFront(5);
        list.print();    // 5 → 10 → 20 → 30 → null
        list.delete(20);
        list.print();    // 5 → 10 → 30 → null
    }
}` },
    { step:2, title:"Complexity Comparison — Array vs Linked List",
      explanation:`Choose based on your dominant operation:\n• Frequent random access → Array\n• Frequent insert/delete at head → Linked List`,
      code:`/*  Performance Comparison
    ┌─────────────────────┬─────────────┬──────────────────┐
    │ Operation           │   Array     │   Linked List    │
    ├─────────────────────┼─────────────┼──────────────────┤
    │ Access by index     │   O(1) ✓    │   O(n) ✗         │
    │ Search              │   O(n)      │   O(n)           │
    │ Insert at head      │   O(n) ✗    │   O(1) ✓         │
    │ Insert at tail      │   O(1)*     │   O(n) / O(1)†   │
    │ Insert in middle    │   O(n) ✗    │   O(n) + O(1)†   │
    │ Delete from head    │   O(n) ✗    │   O(1) ✓         │
    │ Memory              │ Contiguous  │ Non-contiguous   │
    └─────────────────────┴─────────────┴──────────────────┘
    * amortized for ArrayList  † with direct node reference

    Java's LinkedList: doubly-linked (has prev + next pointers)
    Use it when: queue/deque operations dominate
    Use ArrayList when: random access dominates
*/` },
  ],
  keyTakeaways:[
    "Nodes are scattered in memory, connected via pointers — not contiguous",
    "Insert/delete at head is O(1); at tail/middle requires O(n) traversal",
    "Random access is O(n) — must traverse from head",
    "Doubly linked list supports backward traversal with prev pointers",
    "Java's java.util.LinkedList is doubly-linked — use for frequent insert/remove",
  ],
  practiceQuestions:[
    mcq("ll-q1","Time complexity of inserting at head of a linked list?",["O(n)","O(log n)","O(1)","O(n²)"],2,"Insert at head: new node, set next=head, update head. Constant time — no traversal."),
    mcq("ll-q2","Main advantage of linked list over array?",["Faster random access","Less memory","Dynamic size and efficient insert/delete","Better cache performance"],2,"Dynamic size + efficient insert/delete without shifting elements — unlike fixed-size arrays."),
    mcq("ll-q3","How do you identify the last node?",["node.data==0","node.next==null","node.prev==null","node==head"],1,"Last node's next is null — the end sentinel."),
    coding("ll-c1","Reverse a singly linked list in-place. Input: 1→2→3→4→5. Output: 5→4→3→2→1",
      `static Node reverse(Node head){ /* TODO */ }`,
      `static Node reverse(Node head){\n    Node prev=null,cur=head,next;\n    while(cur!=null){\n        next=cur.next; cur.next=prev; prev=cur; cur=next;\n    }\n    return prev;\n}`),
  ],
};

export const TOPIC_SORTING = {
  id:"sorting", title:"Sorting Algorithms", courseId:"dsa", section:"algorithms",
  prev:"searching", next:"dp",
  introduction:`Sorting arranges elements in order. Choosing the right algorithm depends on: data size, whether data is nearly sorted, memory constraints, and stability requirements. Understanding sorting teaches the fundamental time/space trade-offs of algorithm design.`,
  realWorldAnalogy:{ title:"Real-World Analogy: Organizing a Bookshelf",
    body:`Bubble Sort   → Scan pairs, swap if wrong. Repeat passes. Bubbles float to top.\nSelection Sort → Find smallest, move to front. Find next smallest. Repeat.\nInsertion Sort → Pick each book, insert in correct position among sorted ones (like sorting cards).\nMerge Sort     → Split shelf in half, sort each half separately, merge back.\nQuick Sort     → Pick pivot book, smaller books left, larger right. Recurse.` },
  conceptSteps:[
    { step:1, title:"O(n²) Sorts — Bubble, Insertion",
      explanation:`Simple but slow for large data. Best for tiny datasets or nearly-sorted input.\nBubble Sort: adjacent swaps. Insertion Sort: best O(n) when nearly sorted.`,
      code:`public class SimpleSorts {
    static void bubble(int[] a) {
        int n=a.length;
        for(int i=0;i<n-1;i++){
            boolean swapped=false;
            for(int j=0;j<n-i-1;j++)
                if(a[j]>a[j+1]){int t=a[j];a[j]=a[j+1];a[j+1]=t;swapped=true;}
            if(!swapped) break; // optimisation
        }
    }

    static void insertion(int[] a) {
        for(int i=1;i<a.length;i++){
            int key=a[i],j=i-1;
            while(j>=0 && a[j]>key){a[j+1]=a[j];j--;}
            a[j+1]=key;
        }
    }

    public static void main(String[] a) {
        int[] x={64,34,25,12,22,11,90};
        bubble(x);
        System.out.println(java.util.Arrays.toString(x)); // [11,12,22,25,34,64,90]

        int[] y={5,2,4,6,1,3};
        insertion(y);
        System.out.println(java.util.Arrays.toString(y)); // [1,2,3,4,5,6]
    }
}` },
    { step:2, title:"O(n log n) Sorts — Merge Sort & Quick Sort",
      explanation:`Industry standard for large datasets.\nMerge Sort: always O(n log n), stable, needs O(n) extra space.\nQuick Sort: O(n log n) average, in-place, not stable, fastest in practice.`,
      code:`public class FastSorts {
    // Merge Sort — always O(n log n), stable
    static void mergeSort(int[] a, int l, int r) {
        if(l<r){
            int m=(l+r)/2;
            mergeSort(a,l,m); mergeSort(a,m+1,r);
            merge(a,l,m,r);
        }
    }
    static void merge(int[] a, int l, int m, int r) {
        int[] L=java.util.Arrays.copyOfRange(a,l,m+1);
        int[] R=java.util.Arrays.copyOfRange(a,m+1,r+1);
        int i=0,j=0,k=l;
        while(i<L.length&&j<R.length) a[k++]=(L[i]<=R[j])?L[i++]:R[j++];
        while(i<L.length) a[k++]=L[i++];
        while(j<R.length) a[k++]=R[j++];
    }

    // Quick Sort — O(n log n) avg, in-place
    static void quickSort(int[] a, int lo, int hi) {
        if(lo<hi){ int p=partition(a,lo,hi); quickSort(a,lo,p-1); quickSort(a,p+1,hi); }
    }
    static int partition(int[] a, int lo, int hi) {
        int pivot=a[hi],i=lo-1;
        for(int j=lo;j<hi;j++) if(a[j]<pivot){int t=a[++i];a[i]=a[j];a[j]=t;}
        int t=a[i+1];a[i+1]=a[hi];a[hi]=t;
        return i+1;
    }

    public static void main(String[] a){
        int[] x={38,27,43,3,9,82,10};
        mergeSort(x,0,x.length-1);
        System.out.println(java.util.Arrays.toString(x)); // [3,9,10,27,38,43,82]
    }
}` },
  ],
  keyTakeaways:[
    "Bubble/Selection/Insertion: O(n²) — only for small datasets (<1000)",
    "Merge Sort: O(n log n) always, stable — great when stability required",
    "Quick Sort: O(n log n) avg, in-place — fastest in practice for most cases",
    "Java Arrays.sort() uses TimSort (hybrid merge+insertion) for objects",
    "Stability = equal elements maintain original relative order",
  ],
  practiceQuestions:[
    mcq("sort-q1","Best sort for nearly-sorted data?",["Quick Sort","Merge Sort","Insertion Sort","Bubble Sort"],2,"Insertion Sort has O(n) best case for nearly-sorted input — barely needs to shift elements."),
    mcq("sort-q2","Worst-case time complexity of Merge Sort?",["O(n²)","O(n log n)","O(n)","O(log n)"],1,"Merge Sort always O(n log n) — always divides in half and merges, no worst-case degradation."),
    mcq("sort-q3","Which algorithm is NOT stable?",["Bubble","Insertion","Merge","Quick Sort"],3,"Quick Sort is NOT stable — partitioning can change relative order of equal elements."),
    coding("sort-c1","Sort {5,1,8,3,9,2} in descending order using bubble sort.",
      `public class DescSort {\n    public static void main(String[] a){\n        int[] arr={5,1,8,3,9,2};\n        // bubble sort descending\n    }\n}`,
      `public class DescSort {\n    public static void main(String[] a){\n        int[] arr={5,1,8,3,9,2};\n        for(int i=0;i<arr.length-1;i++)\n            for(int j=0;j<arr.length-i-1;j++)\n                if(arr[j]<arr[j+1]){int t=arr[j];arr[j]=arr[j+1];arr[j+1]=t;}\n        System.out.println(java.util.Arrays.toString(arr)); // [9,8,5,3,2,1]\n    }\n}`),
  ],
};

// ── Spring Boot ───────────────────────────────────────────────
export const TOPIC_SPRING_INTRO = {
  id:"intro", title:"Spring Boot Introduction", courseId:"spring-boot", section:"basics",
  prev:null, next:"auto-config",
  introduction:`Spring Boot is an opinionated extension of Spring Framework that makes production-ready application development fast and simple. It eliminates boilerplate XML configuration — you go from zero to a running REST API in minutes. Released in 2014, it's now the dominant Java backend framework.`,
  realWorldAnalogy:{ title:"Real-World Analogy: IKEA vs Custom Furniture",
    body:`Traditional Spring = Building from raw wood (maximum control, days of work, expert needed)\nSpring Boot       = IKEA flat-pack furniture (pre-decided smart defaults, clear instructions, quick assembly)\n\nSpring Boot doesn't replace Spring — it sits on top with smart defaults.\nYou focus on business logic, not infrastructure boilerplate.` },
  conceptSteps:[
    { step:1, title:"Minimal Spring Boot App — Hello World",
      explanation:`One annotation (@SpringBootApplication) enables auto-configuration, component scanning, and configuration.\nEmbedded Tomcat starts automatically on port 8080.`,
      code:`package com.devpath.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication  // @Configuration + @EnableAutoConfiguration + @ComponentScan
@RestController
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
        // Starts embedded Tomcat on port 8080!
    }

    @GetMapping("/hello")
    public String hello() { return "Hello from Spring Boot!"; }

    @GetMapping("/hello/{name}")
    public String helloName(@PathVariable String name) { return "Hello, "+name+"!"; }
}
// Run: mvn spring-boot:run
// Test: http://localhost:8080/hello/Alice` },
    { step:2, title:"Layered Architecture — Controller→Service→Repository",
      explanation:`Controller: handles HTTP, maps URLs\nService: business logic, validation\nRepository: data access (Spring Data JPA generates queries automatically)\nEntity: maps to database table`,
      code:`// Entity
@Entity @Table(name="students")
public class Student {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String email;
    private double gpa;
    // getters/setters
}

// Repository — Spring Data JPA auto-generates SQL!
public interface StudentRepository extends JpaRepository<Student,Long> {
    List<Student> findByGpaGreaterThan(double gpa);
    Optional<Student> findByEmail(String email);
}

// Service
@Service
public class StudentService {
    @Autowired private StudentRepository repo;
    public List<Student> getAll()            { return repo.findAll(); }
    public Student save(Student s)           { return repo.save(s); }
    public List<Student> getHonorRoll()      { return repo.findByGpaGreaterThan(3.5); }
}

// Controller
@RestController @RequestMapping("/api/students")
public class StudentController {
    @Autowired private StudentService svc;
    @GetMapping              public List<Student> getAll()                    { return svc.getAll(); }
    @PostMapping             public Student create(@RequestBody Student s)    { return svc.save(s); }
    @GetMapping("/honor-roll") public List<Student> honorRoll()               { return svc.getHonorRoll(); }
}` },
    { step:3, title:"application.properties Configuration",
      explanation:`Configure database, server port, logging, and more — without touching Java code.`,
      code:`# application.properties
server.port=8080
spring.application.name=student-api

# PostgreSQL
spring.datasource.url=jdbc:postgresql://localhost:5432/studentdb
spring.datasource.username=postgres
spring.datasource.password=secret
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# Actuator (production monitoring)
management.endpoints.web.exposure.include=health,metrics,info

# Logging
logging.level.com.devpath=DEBUG` },
  ],
  keyTakeaways:[
    "@SpringBootApplication = @Configuration + @EnableAutoConfiguration + @ComponentScan",
    "Auto-configuration detects classpath and configures beans automatically",
    "Embedded Tomcat: app is a self-contained JAR (java -jar app.jar)",
    "Follow Controller→Service→Repository for clean, testable architecture",
    "Spring Data JPA: just define interface methods — queries generated automatically",
  ],
  practiceQuestions:[
    mcq("sb-q1","What does @SpringBootApplication do?",["Only enables MVC","Combines @Configuration+@EnableAutoConfiguration+@ComponentScan","Only configures database","Starts embedded server"],1,"Meta-annotation combining 3 annotations: @Configuration (beans), @EnableAutoConfiguration (auto-config), @ComponentScan (scanning)."),
    mcq("sb-q2","Which layer handles HTTP requests?",["Repository","Service","Controller","Entity"],2,"@RestController maps HTTP requests to methods and returns responses."),
    mcq("sb-q3","Default Spring Boot port?",["80","8000","8080","3000"],2,"Embedded Tomcat starts on 8080. Change with server.port=9090 in application.properties."),
    coding("sb-c1","Create a REST controller with GET /api/greet and GET /api/greet/{name}",
      `@RestController @RequestMapping("/api")\npublic class GreetController {\n    // TODO\n}`,
      `@RestController @RequestMapping("/api")\npublic class GreetController {\n    @GetMapping("/greet")\n    public String greet(){ return "Hello!"; }\n\n    @GetMapping("/greet/{name}")\n    public String greetName(@PathVariable String name){ return "Hello, "+name+"!"; }\n}`),
  ],
};

// ── SQL ───────────────────────────────────────────────────────
export const TOPIC_SQL_INTRO = {
  id:"intro-sql", title:"SQL Introduction", courseId:"sql", section:"basics",
  prev:null, next:"ddl",
  introduction:`SQL (Structured Query Language) is the standard language for managing relational databases. Used by MySQL, PostgreSQL, Oracle, and SQL Server — mastering SQL is one of the most universally valuable developer skills.`,
  realWorldAnalogy:{ title:"Real-World Analogy: Excel on Steroids",
    body:`Database = Excel workbook\nTable    = one spreadsheet (e.g. "Employees")\nRow      = one record (one employee)\nColumn   = one field (name, salary, dept)\nPrimary Key = unique ID column (employee number)\nForeign Key = linking two sheets (dept_id in Employees links to Departments)\n\nSQL lets you:\n  SELECT → read (like advanced VLOOKUP)\n  INSERT → add rows\n  UPDATE → change rows\n  DELETE → remove rows\n  JOIN   → combine multiple sheets` },
  conceptSteps:[
    { step:1, title:"SELECT — Querying Data",
      explanation:`SELECT is the most-used SQL command. Key clauses: WHERE (filter), ORDER BY (sort), LIMIT, DISTINCT.`,
      code:`-- Basic SELECT
SELECT * FROM employees;                    -- all rows
SELECT name, salary FROM employees;         -- specific columns
SELECT DISTINCT department FROM employees;  -- unique values

-- WHERE — filter
SELECT name, salary FROM employees WHERE salary > 50000;
SELECT name FROM employees WHERE dept='Engineering' AND salary > 60000;

-- ORDER BY + LIMIT — top 5 highest paid
SELECT name, salary FROM employees
ORDER BY salary DESC LIMIT 5;

-- LIKE — pattern matching
SELECT name FROM employees WHERE name LIKE 'A%';    -- starts with A
SELECT name FROM employees WHERE email LIKE '%@gmail.com';

-- BETWEEN — range
SELECT name, salary FROM employees WHERE salary BETWEEN 50000 AND 80000;` },
    { step:2, title:"JOINs — Combining Tables",
      explanation:`INNER JOIN: only matching rows in both tables.\nLEFT JOIN: ALL rows from left + matching from right (NULL where no match).`,
      code:`-- INNER JOIN — only employees with valid department
SELECT e.name, d.name AS dept, e.salary
FROM employees e
INNER JOIN departments d ON e.dept_id = d.id
ORDER BY e.salary DESC;

-- LEFT JOIN — all employees, even without department
SELECT e.name, d.name AS dept
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.id;

-- Multiple JOINs
SELECT e.name, d.name AS dept, m.name AS manager
FROM employees e
JOIN departments d ON e.dept_id = d.id
LEFT JOIN employees m ON d.manager_id = m.id
WHERE e.salary > 70000
ORDER BY d.name, e.salary DESC;` },
    { step:3, title:"GROUP BY & Aggregate Functions",
      explanation:`Aggregates: COUNT, SUM, AVG, MAX, MIN.\nGROUP BY: aggregate per group.\nHAVING: filter groups (after GROUP BY).`,
      code:`-- Aggregate functions
SELECT COUNT(*), SUM(salary), AVG(salary), MAX(salary), MIN(salary)
FROM employees;

-- GROUP BY — stats per department
SELECT dept_id, COUNT(*) AS headcount, ROUND(AVG(salary),0) AS avg_sal
FROM employees
GROUP BY dept_id
ORDER BY avg_sal DESC;

-- HAVING — only departments with avg > 65k AND 3+ employees
SELECT d.name, COUNT(e.id) AS cnt, ROUND(AVG(e.salary),0) AS avg_sal
FROM employees e JOIN departments d ON e.dept_id=d.id
GROUP BY d.name
HAVING COUNT(e.id)>=3 AND AVG(e.salary)>65000
ORDER BY avg_sal DESC;` },
  ],
  keyTakeaways:[
    "SELECT, FROM, WHERE, ORDER BY, LIMIT are the query building blocks",
    "INNER JOIN: only matching rows; LEFT JOIN: all left + NULLs where no match",
    "WHERE filters rows BEFORE grouping; HAVING filters groups AFTER GROUP BY",
    "GROUP BY + aggregate functions (COUNT/SUM/AVG/MAX/MIN) for analytics",
    "Always alias columns (AS) and tables (e, d) for readable multi-table queries",
  ],
  practiceQuestions:[
    mcq("sql-q1","Difference between WHERE and HAVING?",["No difference","WHERE filters rows before aggregation; HAVING filters groups after GROUP BY","HAVING is faster","WHERE works with JOINs; HAVING doesn't"],1,"WHERE filters individual rows. HAVING filters groups created by GROUP BY."),
    mcq("sql-q2","Which JOIN returns ALL rows from left table even without match?",["INNER JOIN","RIGHT JOIN","LEFT JOIN","CROSS JOIN"],2,"LEFT JOIN returns all left table rows. Non-matching right columns appear as NULL."),
    mcq("sql-q3","What does SELECT DISTINCT do?",["Select specific columns","Remove duplicate rows from results","Sort results","Filter NULLs"],1,"DISTINCT eliminates duplicate rows, returning only unique value combinations."),
    coding("sql-c1","Find top 3 departments by average salary with department name.",
      `-- Tables: employees(id,name,dept_id,salary), departments(id,name)`,
      `SELECT d.name, ROUND(AVG(e.salary),2) AS avg_salary\nFROM employees e JOIN departments d ON e.dept_id=d.id\nGROUP BY d.name\nORDER BY avg_salary DESC\nLIMIT 3;`),
  ],
};

// ── REGISTRY ─────────────────────────────────────────────────
export const TOPIC_REGISTRY = {
  "java-basic::core::oop":            TOPIC_OOP,
  "java-basic::core::classes":        TOPIC_CLASSES,
  "java-basic::core::inheritance":    TOPIC_INHERITANCE,
  "java-basic::core::polymorphism":   TOPIC_POLYMORPHISM,
  "java-basic::core::collections":    TOPIC_COLLECTIONS,
  "java-basic::core::exceptions":     TOPIC_EXCEPTIONS,
  "java-basic::advanced::threads":    TOPIC_THREADS,
  "java-basic::advanced::streams":    TOPIC_STREAMS,
  "dsa::basics::linked-list":         TOPIC_LINKED_LIST,
  "dsa::algorithms::sorting":         TOPIC_SORTING,
  "spring-boot::basics::intro":       TOPIC_SPRING_INTRO,
  "sql::basics::intro-sql":           TOPIC_SQL_INTRO,
};

export function getTopicContent(courseId, sectionId, topicId) {
  return TOPIC_REGISTRY[`${courseId}::${sectionId}::${topicId}`] || null;
}
