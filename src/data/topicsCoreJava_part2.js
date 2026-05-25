// topicsCoreJava_part2.js — Core Java: Methods + Strings
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// 1. TOPIC_METHOD_DECLARATION
// ─────────────────────────────────────────────
const TOPIC_METHOD_DECLARATION = {
  id: "method-declaration",
  title: "Method Declaration",
  courseId: "java-core",
  section: "methods",
  prev: "oop-interfaces",
  next: "method-overloading",
  introduction:
    "A method is a named block of code that performs a specific task and can be invoked multiple times. Every Java method has a declaration that specifies its visibility, modifiers, return type, name, parameters, and optionally a throws clause. Understanding method anatomy is essential for writing well-structured, reusable code. Java passes primitive values by value and object references by value — a subtle but important distinction that trips up many developers.",
  realWorldAnalogy: {
    title: "A Restaurant Kitchen Station",
    body: "A kitchen station (method) has a clearly posted specification: who is allowed to use it (access modifier), whether it is shared equipment or personal (static/instance), what it produces (return type), its station name (method name), and what ingredients it needs (parameters). The call stack is like the order tickets stacked up — each ticket (stack frame) holds the ingredients and the station it came from, and when the station finishes, the ticket is removed.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Method Syntax and Anatomy",
      explanation:
        "A Java method declaration has the form: [accessModifier] [nonAccessModifiers] returnType methodName([params]) [throws ExceptionList] { body }. Access modifiers are public, protected, package-private (default), and private. Non-access modifiers relevant to methods are static (belongs to class, not instance), final (cannot be overridden), abstract (no body, subclass must implement), and synchronized (one thread at a time).",
      code: `// Full anatomy of a method declaration
public class MethodAnatomy {

    // access: public | non-access: static | return: int | name: add | params: two ints
    public static int add(int a, int b) {
        return a + b;
    }

    // access: protected | non-access: final | return: String | throws checked exception
    protected final String readFile(String path) throws java.io.IOException {
        return new String(java.nio.file.Files.readAllBytes(java.nio.file.Paths.get(path)));
    }

    // access: private | non-access: none | return: void | no params
    private void logInternal() {
        System.out.println("internal log");
    }

    // abstract method — no body; class must also be abstract
    // public abstract void draw();

    // synchronized — only one thread executes at a time
    public synchronized void increment() {
        count++;
    }
    private int count = 0;
}`,
    },
    {
      step: 2,
      title: "Call Stack and Stack Frames",
      explanation:
        "Every time a method is called, the JVM pushes a new stack frame onto the call stack. The frame holds the method's local variables, parameters, and the return address. When the method returns, its frame is popped. The call stack has a finite size — deep or infinite recursion causes a StackOverflowError. Understanding the stack helps with debugging (stack traces) and understanding variable scope.",
      code: `public class CallStack {
    public static void main(String[] args) {
        System.out.println("main starts");
        first();
        System.out.println("main ends");
    }
    // Stack at deepest point (bottom → top):
    // | third  | ← current frame
    // | second |
    // | first  |
    // | main   |
    static void first()  { System.out.println("first");  second(); }
    static void second() { System.out.println("second"); third();  }
    static void third()  { System.out.println("third");            }
}
// Output: main starts → first → second → third → main ends`,
    },
    {
      step: 3,
      title: "Pass-by-Value for Primitives vs Objects",
      explanation:
        "Java is always pass-by-value. For primitives, a copy of the value is passed — the original variable is never affected. For objects, a copy of the reference (memory address) is passed. The method can use that reference to mutate the object's fields, but reassigning the parameter variable does not affect the caller's reference.",
      code: `public class PassByValue {

    // Primitive: original unchanged
    static void tryDoubleInt(int x) {
        x = x * 2;          // only the local copy changes
    }

    // Object: field mutation IS visible to caller
    static void growArray(int[] arr) {
        arr[0] = 999;        // mutates the object the reference points to
    }

    // Reassigning reference: caller unaffected
    static void reassign(int[] arr) {
        arr = new int[]{1, 2, 3};  // local copy of reference now points elsewhere
    }

    public static void main(String[] args) {
        int n = 10;
        tryDoubleInt(n);
        System.out.println(n);          // 10 — unchanged

        int[] nums = {5, 6, 7};
        growArray(nums);
        System.out.println(nums[0]);    // 999 — field mutated via shared reference

        reassign(nums);
        System.out.println(nums[0]);    // 999 — reassignment inside method had no effect
    }
}`,
    },
    {
      step: 4,
      title: "Return Types: void, Primitives, Objects, Arrays",
      explanation:
        "A method's return type declares what it hands back to the caller. void means nothing is returned. Primitive types (int, double, boolean, etc.) return a copy of the value. Object return types return a reference. Array return types return a reference to the array. A return statement is required for all non-void methods; void methods may use bare return; to exit early.",
      code: `public class ReturnTypes {

    static void printGreeting(String name) {
        if (name == null) return;           // early exit from void
        System.out.println("Hello " + name);
    }

    static int square(int n) { return n * n; }

    static String repeat(String s, int times) {
        return s.repeat(times);             // returns object reference
    }

    static int[] range(int start, int end) {
        int[] arr = new int[end - start];
        for (int i = 0; i < arr.length; i++) arr[i] = start + i;
        return arr;                         // returns array reference
    }

    public static void main(String[] args) {
        printGreeting("Alice");             // Hello Alice
        System.out.println(square(7));      // 49
        System.out.println(repeat("ab", 3));// ababab
        int[] r = range(1, 5);
        System.out.println(java.util.Arrays.toString(r)); // [1, 2, 3, 4]
    }
}`,
    },
  ],
  keyTakeaways: [
    "Method declaration order: access modifier → non-access modifiers → return type → name → parameters → throws.",
    "static methods belong to the class; instance methods belong to objects and can access this.",
    "Each method call creates a stack frame; StackOverflowError occurs when the stack is exhausted.",
    "Java is always pass-by-value: primitives pass a copy; objects pass a copy of the reference.",
    "Mutating an object's fields inside a method IS visible to the caller; reassigning the reference parameter is NOT.",
  ],
  practiceQuestions: [
    mcq(
      "method-decl-mcq-1",
      "What happens to the original int variable when it is passed to a method that doubles it?",
      ["It is doubled in place", "It remains unchanged", "It becomes null", "A compile error occurs"],
      "It remains unchanged",
      "Java passes primitives by value — a copy is sent to the method. The original variable in the caller is never touched."
    ),
    mcq(
      "method-decl-mcq-2",
      "Which modifier prevents a method from being overridden in a subclass?",
      ["static", "private", "final", "abstract"],
      "final",
      "final methods cannot be overridden. private methods are not visible to subclasses (also effectively non-overridable), but final is the explicit contract. abstract is the opposite — it demands overriding."
    ),
    mcq(
      "method-decl-mcq-3",
      "A method modifies arr[0] = 999 inside it, where arr is an int[] parameter. What does the caller see?",
      ["arr[0] is still the original value", "arr[0] is 999", "arr becomes null", "A new array is created"],
      "arr[0] is 999",
      "The method receives a copy of the reference pointing to the same array object. Mutating the array through that reference affects the shared object, so the caller sees the change."
    ),
    coding(
      "method-decl-coding-1",
      "Write a static method `swap(int[] arr, int i, int j)` that swaps two elements in the array. Demonstrate that the swap is visible in the caller.",
      `public class SwapDemo {
    static void swap(int[] arr, int i, int j) {
        // TODO: swap arr[i] and arr[j]
    }
    public static void main(String[] args) {
        int[] data = {10, 20, 30, 40};
        swap(data, 0, 3);
        System.out.println(java.util.Arrays.toString(data)); // [40, 20, 30, 10]
    }
}`,
      `public class SwapDemo {
    static void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
    public static void main(String[] args) {
        int[] data = {10, 20, 30, 40};
        swap(data, 0, 3);
        System.out.println(java.util.Arrays.toString(data)); // [40, 20, 30, 10]
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 2. TOPIC_METHOD_OVERLOADING
// ─────────────────────────────────────────────
const TOPIC_METHOD_OVERLOADING = {
  id: "method-overloading",
  title: "Method Overloading",
  courseId: "java-core",
  section: "methods",
  prev: "method-declaration",
  next: "method-overriding",
  introduction:
    "Method overloading allows multiple methods in the same class to share a name, as long as their parameter lists differ. The compiler resolves which version to call at compile time (static dispatch), making overloading a form of compile-time polymorphism. Overloading improves API ergonomics — callers can use one intuitive name for conceptually identical operations on different data types.",
  realWorldAnalogy: {
    title: "A Universal Remote Control",
    body: "A universal remote has one POWER button (method name). What it does depends on which device you point it at and which mode you are in (the parameter type and count). The remote itself decides at manufacture time (compile time) which circuit to activate based on the configuration — you do not need a different remote for each device.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Same Name, Different Signature",
      explanation:
        "Two methods are considered overloads of each other when they have the same name but differ in the number, type, or order of their parameters. The return type alone cannot differentiate overloads — the compiler cannot determine which overload to use from context when only the return type differs.",
      code: `public class OverloadBasics {

    // Overloaded by parameter type
    static void print(int n)    { System.out.println("int: " + n); }
    static void print(String s) { System.out.println("String: " + s); }
    static void print(double d) { System.out.println("double: " + d); }

    // Overloaded by parameter count
    static int add(int a, int b)          { return a + b; }
    static int add(int a, int b, int c)   { return a + b + c; }

    // Overloaded by parameter order
    static void mix(int n, String s) { System.out.println(n + " " + s); }
    static void mix(String s, int n) { System.out.println(s + " " + n); }

    // ILLEGAL — return type alone cannot differentiate
    // static int  getValue() { return 1; }
    // static long getValue() { return 1L; }  // compile error

    public static void main(String[] args) {
        print(42);          // int: 42
        print("hello");     // String: hello
        print(3.14);        // double: 3.14
        System.out.println(add(1, 2, 3)); // 6
    }
}`,
    },
    {
      step: 2,
      title: "Compile-Time Resolution",
      explanation:
        "The compiler picks the best-matching overload based on the declared types of the arguments — not the runtime types. This is called static dispatch or early binding. The resolution happens once at compile time; there is no runtime overhead for overload selection.",
      code: `public class StaticDispatch {
    static void show(Object o)  { System.out.println("Object: "  + o); }
    static void show(String s)  { System.out.println("String: "  + s); }
    static void show(Number n)  { System.out.println("Number: "  + n); }

    public static void main(String[] args) {
        String  s = "hi";
        Object  o = "hi";   // declared type is Object

        show(s);    // String: hi   — declared type String matches show(String)
        show(o);    // Object: hi   — declared type Object, NOT show(String)!

        // The runtime value is the same "hi" String, but overload resolution
        // uses the COMPILE-TIME declared type, not the runtime type.
    }
}`,
    },
    {
      step: 3,
      title: "Widening in Overloading",
      explanation:
        "When no exact-type overload exists, the compiler widens the argument to the next compatible type. The widening order for numeric types is: byte → short → int → long → float → double. Widening is preferred over autoboxing, which is preferred over varargs.",
      code: `public class WideningOverload {
    static void process(long n)   { System.out.println("long: " + n); }
    static void process(double d) { System.out.println("double: " + d); }

    public static void main(String[] args) {
        int x = 5;
        process(x);     // long: 5  — int widens to long first (long before double)

        float f = 1.5f;
        process(f);     // double: 1.5 — float widens to double
    }
}

// Priority ladder for overload resolution:
// 1. Exact match
// 2. Widening (byte→short→int→long→float→double; subtype→supertype)
// 3. Autoboxing / unboxing  (int → Integer)
// 4. Varargs  (int... )`,
    },
    {
      step: 4,
      title: "Autoboxing and Varargs Priority",
      explanation:
        "Autoboxing (int ↔ Integer) and varargs (int...) are considered only after widening fails. This means an int argument will prefer widening to long over boxing to Integer. Varargs are always the last resort. Mixing autoboxing and widening in one step is NOT allowed.",
      code: `public class AutoboxVarargs {

    static void test(Integer i) { System.out.println("Integer (boxed)"); }
    static void test(long l)    { System.out.println("long (widened)"); }
    static void test(int... v)  { System.out.println("varargs"); }

    public static void main(String[] args) {
        test(5);        // long (widened) — widening beats autoboxing beats varargs
    }
}

// Varargs as last resort:
public class VarargsLast {
    static void go(int a, int b)   { System.out.println("two ints"); }
    static void go(int... nums)    { System.out.println("varargs"); }

    public static void main(String[] args) {
        go(1, 2);   // two ints — exact match wins over varargs
        go(1, 2, 3); // varargs — no exact 3-arg overload
    }
}`,
    },
  ],
  keyTakeaways: [
    "Overloading = same method name, different parameter list (type, count, or order) in the same class.",
    "Return type alone cannot differentiate overloads — the compiler needs parameter differences.",
    "Overload resolution is compile-time (static dispatch); it uses the declared type, not the runtime type.",
    "Priority: exact match > widening > autoboxing/unboxing > varargs.",
    "Overloading is compile-time polymorphism; overriding is runtime polymorphism.",
  ],
  practiceQuestions: [
    mcq(
      "overload-mcq-1",
      "Which of these is NOT a valid way to overload a method?",
      ["Different number of parameters", "Different parameter types", "Different return type only", "Different parameter order"],
      "Different return type only",
      "The compiler cannot distinguish overloads by return type alone because the caller does not always supply a context. Parameter differences (type, count, order) are the only valid differentiators."
    ),
    mcq(
      "overload-mcq-2",
      "Given show(long) and show(Integer), which is called for show(5) where 5 is an int literal?",
      ["show(Integer)", "show(long)", "Compile error", "Depends on JVM"],
      "show(long)",
      "Widening (int → long) takes priority over autoboxing (int → Integer). The compiler picks show(long)."
    ),
    mcq(
      "overload-mcq-3",
      "Overloading is resolved at:",
      ["Runtime by the JVM", "Compile time by the compiler", "Class-loading time", "Link time"],
      "Compile time by the compiler",
      "Overloading is static dispatch — the compiler embeds the exact method signature in the bytecode at compile time. No runtime lookup is needed."
    ),
    coding(
      "overload-coding-1",
      "Create an overloaded method `describe` that accepts: (1) an int, (2) a String, (3) a double, (4) an int array. Each should print a type-specific message.",
      `public class DescribeDemo {
    static void describe(int n)    { /* TODO */ }
    static void describe(String s) { /* TODO */ }
    static void describe(double d) { /* TODO */ }
    static void describe(int[] arr){ /* TODO */ }

    public static void main(String[] args) {
        describe(10);
        describe("hello");
        describe(3.14);
        describe(new int[]{1, 2, 3});
    }
}`,
      `public class DescribeDemo {
    static void describe(int n)    { System.out.println("int: " + n); }
    static void describe(String s) { System.out.println("String: " + s); }
    static void describe(double d) { System.out.println("double: " + d); }
    static void describe(int[] arr){ System.out.println("int[]: " + java.util.Arrays.toString(arr)); }

    public static void main(String[] args) {
        describe(10);
        describe("hello");
        describe(3.14);
        describe(new int[]{1, 2, 3});
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 3. TOPIC_METHOD_OVERRIDING
// ─────────────────────────────────────────────
const TOPIC_METHOD_OVERRIDING = {
  id: "method-overriding",
  title: "Method Overriding",
  courseId: "java-core",
  section: "methods",
  prev: "method-overloading",
  next: "varargs",
  introduction:
    "Method overriding lets a subclass provide its own implementation of a method defined in its superclass. The overriding method must have the same name and parameter list. Overriding is the mechanism behind runtime polymorphism (dynamic dispatch) — the JVM decides at runtime which version to call based on the actual object type. It is the foundation of OOP design patterns like Template Method and Strategy.",
  realWorldAnalogy: {
    title: "Company Policy Override",
    body: "A company (superclass) has a standard reimbursement policy. A regional office (subclass) overrides that policy with a local version. When an employee in that region submits an expense, the regional policy applies — not the company default. Head office employees still follow the original. The HR system (JVM) routes the claim to the right policy at runtime based on which office the employee belongs to.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "@Override and the Rules",
      explanation:
        "To override a method: use the same name, same parameter types, and the same or a covariant return type. The access modifier must be the same or more permissive (not more restrictive). Checked exceptions in the throws clause must be the same or a subset. The @Override annotation is not required but is strongly recommended — the compiler will catch mistakes like mismatched signatures.",
      code: `class Animal {
    public String sound() { return "..."; }
    protected void breathe() throws Exception { System.out.println("breathe"); }
}

class Dog extends Animal {
    @Override
    public String sound() { return "Woof"; }  // same signature, same access

    @Override
    public void breathe() {
        // OK: access widened (protected→public), throws narrowed (Exception→none)
        System.out.println("pant");
    }
}

class Cat extends Animal {
    @Override
    public String sound() { return "Meow"; }
}`,
    },
    {
      step: 2,
      title: "Dynamic Dispatch at Runtime",
      explanation:
        "When you call a method via a superclass reference, the JVM looks at the actual runtime type of the object (not the reference type) to decide which overriding version to execute. This is called dynamic dispatch or late binding. It is what makes polymorphism useful.",
      code: `public class DynamicDispatch {
    public static void main(String[] args) {
        Animal a1 = new Dog();
        Animal a2 = new Cat();
        Animal a3 = new Animal();

        // Reference type is Animal, but runtime type determines the call
        System.out.println(a1.sound()); // Woof  — Dog's version
        System.out.println(a2.sound()); // Meow  — Cat's version
        System.out.println(a3.sound()); // ...   — Animal's version

        // Polymorphic processing
        Animal[] zoo = { new Dog(), new Cat(), new Dog() };
        for (Animal a : zoo) {
            System.out.println(a.sound()); // dispatched at runtime
        }
    }
}`,
    },
    {
      step: 3,
      title: "Cannot Override: static, final, private",
      explanation:
        "Static methods cannot be overridden — they can be hidden (same signature in subclass creates a new static method, resolved by reference type, not runtime type). Final methods are locked against overriding by design. Private methods are invisible to subclasses — a subclass can define a method with the same name but it is a brand-new method, not an override.",
      code: `class Parent {
    public static void staticMethod() { System.out.println("Parent static"); }
    public final void finalMethod()   { System.out.println("Parent final"); }
    private void privateMethod()      { System.out.println("Parent private"); }
}

class Child extends Parent {
    // This HIDES Parent.staticMethod — not overriding!
    public static void staticMethod() { System.out.println("Child static"); }

    // COMPILE ERROR: cannot override final method
    // public void finalMethod() { }

    // This is a NEW method, not an override
    private void privateMethod() { System.out.println("Child private"); }
}

class Demo {
    public static void main(String[] args) {
        Parent p = new Child();
        p.staticMethod();   // Parent static — resolved by reference type (hiding)
        Child c = new Child();
        c.staticMethod();   // Child static  — resolved by declared type
    }
}`,
    },
    {
      step: 4,
      title: "Covariant Return Type",
      explanation:
        "Since Java 5, an overriding method may return a subtype of the parent method's return type. This is called a covariant return type. It allows factory-style methods to return more specific types without casting, improving type safety and API clarity.",
      code: `class Shape {
    public Shape create() { return new Shape(); }
    public String name()  { return "Shape"; }
}

class Circle extends Shape {
    @Override
    public Circle create() { return new Circle(); }  // covariant: Circle is-a Shape

    @Override
    public String name()   { return "Circle"; }
}

class Square extends Shape {
    @Override
    public Square create() { return new Square(); }  // covariant return

    @Override
    public String name()   { return "Square"; }
}

public class CovariantDemo {
    public static void main(String[] args) {
        Shape s = new Circle();
        Shape created = s.create();         // runtime: Circle.create()
        System.out.println(created.name()); // Circle

        // If reference type is Circle, no cast needed:
        Circle c = new Circle();
        Circle c2 = c.create();             // no cast required
    }
}`,
    },
  ],
  keyTakeaways: [
    "Overriding requires the same method name, same parameter list, and covariant or same return type.",
    "Access must be the same or more permissive; checked exceptions must be the same or fewer.",
    "Dynamic dispatch (runtime polymorphism) decides which override to call based on the actual object type.",
    "static methods are hidden, not overridden; final and private methods cannot be overridden.",
    "@Override annotation is best practice — the compiler catches signature mismatches.",
  ],
  practiceQuestions: [
    mcq(
      "override-mcq-1",
      "Which of these statements about method overriding is FALSE?",
      [
        "The overriding method can widen the access modifier",
        "The overriding method can have a covariant return type",
        "Static methods can be overridden",
        "@Override causes a compile error if the signature does not match a parent method",
      ],
      "Static methods can be overridden",
      "Static methods are hidden, not overridden. Dynamic dispatch does not apply to static methods — resolution uses the reference type, not the runtime type."
    ),
    mcq(
      "override-mcq-2",
      "Animal a = new Dog(); a.sound(); — which sound() is called?",
      ["Animal.sound()", "Dog.sound()", "Compile error", "Depends on JVM version"],
      "Dog.sound()",
      "Dynamic dispatch uses the runtime type of the object, which is Dog. Even though the reference is Animal, the JVM calls Dog.sound()."
    ),
    mcq(
      "override-mcq-3",
      "A parent method returns Number. The overriding method in the subclass may return:",
      ["Object", "Number or any subtype of Number", "Only exactly Number", "String"],
      "Number or any subtype of Number",
      "Covariant return types allow the overriding method to return the same type or any subtype. Returning a supertype (Object) or an unrelated type (String) is not allowed."
    ),
    coding(
      "override-coding-1",
      "Create Vehicle (superclass) with fuelType() returning 'Petrol'. Create ElectricCar and Bicycle subclasses that override fuelType(). Demonstrate polymorphic dispatch with a Vehicle array.",
      `class Vehicle {
    public String fuelType() { return "Petrol"; }
}
class ElectricCar extends Vehicle { /* TODO */ }
class Bicycle extends Vehicle    { /* TODO */ }

public class VehicleDemo {
    public static void main(String[] args) {
        Vehicle[] fleet = { new Vehicle(), new ElectricCar(), new Bicycle() };
        for (Vehicle v : fleet) {
            System.out.println(v.fuelType());
        }
    }
}`,
      `class Vehicle {
    public String fuelType() { return "Petrol"; }
}
class ElectricCar extends Vehicle {
    @Override public String fuelType() { return "Electric"; }
}
class Bicycle extends Vehicle {
    @Override public String fuelType() { return "Human-powered"; }
}
public class VehicleDemo {
    public static void main(String[] args) {
        Vehicle[] fleet = { new Vehicle(), new ElectricCar(), new Bicycle() };
        for (Vehicle v : fleet) {
            System.out.println(v.fuelType());
        }
        // Petrol
        // Electric
        // Human-powered
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 4. TOPIC_VARARGS
// ─────────────────────────────────────────────
const TOPIC_VARARGS = {
  id: "varargs",
  title: "Variable Arguments (Varargs)",
  courseId: "java-core",
  section: "methods",
  prev: "method-overriding",
  next: "recursion",
  introduction:
    "Varargs (variable-length arguments) allow a method to accept zero or more arguments of a specified type without the caller needing to construct an array manually. Introduced in Java 5, varargs are syntactic sugar — the compiler packages the arguments into an array automatically. They are used extensively in utility APIs like String.format, System.out.printf, and List.of.",
  realWorldAnalogy: {
    title: "An Expandable Suitcase",
    body: "When you pack for a trip you can throw in one shirt, three shirts, or no shirts — the suitcase (varargs parameter) accommodates any count. You do not need a different suitcase for each number of shirts. Once you zip it up, everything inside is treated as a collection, just as varargs are treated as an array inside the method.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Varargs Syntax and Rules",
      explanation:
        "Declare varargs with type... name. Inside the method the parameter behaves exactly like an array. Two hard rules: the varargs parameter must be the last parameter, and there can be only one varargs parameter per method.",
      code: `public class VarargsSyntax {

    // Basic varargs — accepts 0 or more ints
    static int sum(int... nums) {
        int total = 0;
        for (int n : nums) total += n;   // treat as array
        return total;
    }

    // Mixed: fixed param before varargs
    static void log(String level, String... messages) {
        for (String msg : messages) {
            System.out.println("[" + level + "] " + msg);
        }
    }

    // ILLEGAL — varargs must be last
    // static void bad(int... nums, String s) { }

    // ILLEGAL — only one varargs
    // static void bad2(int... a, String... b) { }

    public static void main(String[] args) {
        System.out.println(sum());          // 0   — zero args OK
        System.out.println(sum(1, 2, 3));   // 6
        System.out.println(sum(10, 20));    // 30

        log("INFO", "Server started", "Listening on port 8080");
        log("WARN");                        // zero messages — fine
    }
}`,
    },
    {
      step: 2,
      title: "Passing Array vs Individual Args",
      explanation:
        "A varargs parameter accepts either individual comma-separated values or an existing array directly. When you pass an array, the compiler does not wrap it in another array — the array IS the varargs parameter. This makes varargs backward-compatible with array-based APIs.",
      code: `public class VarargsArrayPass {
    static double average(double... vals) {
        if (vals.length == 0) return 0;
        double sum = 0;
        for (double v : vals) sum += v;
        return sum / vals.length;
    }

    public static void main(String[] args) {
        // Individual args — compiler packs into array
        System.out.println(average(1.0, 2.0, 3.0));   // 2.0

        // Pass existing array directly — NO double-wrapping
        double[] scores = {85.0, 90.0, 78.0};
        System.out.println(average(scores));            // 84.333...

        // Internally, varargs is an array:
        System.out.println(average() );                 // 0.0
    }
}`,
    },
    {
      step: 3,
      title: "Overloading with Varargs",
      explanation:
        "When both a fixed-parameter overload and a varargs overload could match, the fixed-parameter overload wins. Varargs are always the last resort in overload resolution. This prevents ambiguity in common cases.",
      code: `public class VarargsOverload {
    static void show(int a, int b) {
        System.out.println("fixed two-arg: " + a + ", " + b);
    }
    static void show(int... nums) {
        System.out.println("varargs, count=" + nums.length);
    }

    public static void main(String[] args) {
        show(1, 2);        // fixed two-arg: 1, 2  — exact match wins
        show(1, 2, 3);     // varargs, count=3
        show(1);           // varargs, count=1
        show();            // varargs, count=0

        // Ambiguous case — do NOT write this:
        // show(new int[]{1,2}); — maps to varargs
    }
}`,
    },
    {
      step: 4,
      title: "Practical Varargs: sum and printf-style logger",
      explanation:
        "Real-world varargs usage includes math utilities, logging, and string formatting. The Object... pattern (as used by String.format and printf) accepts any mix of types.",
      code: `public class PracticalVarargs {

    // sum — already shown; here as recap
    static int sum(int... nums) {
        int total = 0;
        for (int n : nums) total += n;
        return total;
    }

    // printf-style: fixed format string + variable typed args
    static void logf(String template, Object... args) {
        System.out.printf("[LOG] " + template + "%n", args);
    }

    // Concatenate arbitrary number of strings with a separator
    static String join(String sep, String... parts) {
        return String.join(sep, parts);
    }

    public static void main(String[] args) {
        System.out.println(sum(1, 2, 3, 4, 5));       // 15

        logf("User %s logged in at %d", "Alice", 9);  // [LOG] User Alice logged in at 9
        logf("Pi is approximately %.4f", Math.PI);    // [LOG] Pi is approximately 3.1416

        System.out.println(join(", ", "red", "green", "blue")); // red, green, blue
        System.out.println(join("-"));                          // (empty string)
    }
}`,
    },
  ],
  keyTakeaways: [
    "Varargs syntax: type... name — must be the last parameter; only one varargs per method.",
    "Inside the method, the varargs parameter is an array (check .length, iterate with for-each).",
    "Callers can pass individual values or an existing array; zero arguments are also valid.",
    "Fixed-parameter overloads take priority over varargs in overload resolution.",
    "Object... enables printf-style methods that accept any number and type of arguments.",
  ],
  practiceQuestions: [
    mcq(
      "varargs-mcq-1",
      "Which declaration is valid?",
      [
        "void m(int... a, String... b)",
        "void m(String s, int... nums)",
        "void m(int... nums, String s)",
        "void m(int... a, int b)",
      ],
      "void m(String s, int... nums)",
      "Varargs must be the last parameter and there can be only one. 'void m(String s, int... nums)' satisfies both rules."
    ),
    mcq(
      "varargs-mcq-2",
      "Inside a varargs method sum(int... nums), nums is:",
      ["An ArrayList<Integer>", "An int array", "An Integer array", "A List<Integer>"],
      "An int array",
      "Varargs are compiled to a plain array. int... nums becomes int[] nums inside the method body."
    ),
    mcq(
      "varargs-mcq-3",
      "Both show(int, int) and show(int...) exist. Calling show(3, 4) invokes:",
      ["show(int...)", "show(int, int)", "Ambiguity error", "Random choice"],
      "show(int, int)",
      "Exact/fixed-parameter matches take priority over varargs in overload resolution."
    ),
    coding(
      "varargs-coding-1",
      "Write a varargs method `max(int first, int... rest)` that returns the maximum of all supplied integers. The first fixed parameter ensures at least one value is provided.",
      `public class MaxVarargs {
    static int max(int first, int... rest) {
        // TODO
        return 0;
    }
    public static void main(String[] args) {
        System.out.println(max(5));               // 5
        System.out.println(max(3, 1, 4, 1, 5, 9)); // 9
        System.out.println(max(7, 2));             // 7
    }
}`,
      `public class MaxVarargs {
    static int max(int first, int... rest) {
        int m = first;
        for (int n : rest) if (n > m) m = n;
        return m;
    }
    public static void main(String[] args) {
        System.out.println(max(5));               // 5
        System.out.println(max(3, 1, 4, 1, 5, 9)); // 9
        System.out.println(max(7, 2));             // 7
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 5. TOPIC_RECURSION
// ─────────────────────────────────────────────
const TOPIC_RECURSION = {
  id: "recursion",
  title: "Recursion",
  courseId: "java-core",
  section: "methods",
  prev: "varargs",
  next: "str-class",
  introduction:
    "Recursion is a technique where a method calls itself to solve a smaller version of the same problem. Every recursive solution needs a base case (stopping condition) and a recursive case (the self-referential step). Recursion maps naturally onto problems that have self-similar structure: tree traversal, divide-and-conquer algorithms, mathematical sequences, and filesystem scanning. The JVM stack limits recursion depth, so deeply recursive problems often benefit from iterative equivalents.",
  realWorldAnalogy: {
    title: "Russian Nesting Dolls",
    body: "A Matryoshka doll contains a smaller version of itself, which contains an even smaller version, and so on until you reach the smallest doll that contains nothing (base case). Opening each doll is the recursive step; the smallest doll that cannot be opened is the base case. When you have opened them all, you assemble them back (return values back up the call stack).",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Base Case + Recursive Case",
      explanation:
        "Every recursive method must have at least one base case that returns without calling itself, and at least one recursive case that calls itself with a problem that is provably smaller. Without a base case, or with one that is never reached, the recursion is infinite and will throw StackOverflowError.",
      code: `public class FactorialRecursion {

    // Recursive factorial
    static long factorial(int n) {
        // Base case: factorial of 0 or 1 is 1
        if (n <= 1) return 1;
        // Recursive case: n! = n * (n-1)!
        return n * factorial(n - 1);
    }

    // Iterative equivalent — no stack risk
    static long factorialIter(int n) {
        long result = 1;
        for (int i = 2; i <= n; i++) result *= i;
        return result;
    }

    public static void main(String[] args) {
        System.out.println(factorial(5));     // 120
        System.out.println(factorialIter(5)); // 120
        System.out.println(factorial(0));     // 1
    }
}`,
    },
    {
      step: 2,
      title: "Fibonacci and Call Tree",
      explanation:
        "Fibonacci is the classic example that shows both the elegance and the danger of naive recursion. fib(n) = fib(n-1) + fib(n-2), base cases fib(0)=0 and fib(1)=1. The naive recursive version has exponential time complexity O(2^n) because it recomputes the same values. Memoization or an iterative approach reduces this to O(n).",
      code: `public class Fibonacci {

    // Naive recursive — O(2^n) time
    static long fib(int n) {
        if (n <= 0) return 0;
        if (n == 1) return 1;
        return fib(n - 1) + fib(n - 2);
    }

    // Memoized recursive — O(n) time
    static long[] memo = new long[100];
    static long fibMemo(int n) {
        if (n <= 0) return 0;
        if (n == 1) return 1;
        if (memo[n] != 0) return memo[n];
        memo[n] = fibMemo(n - 1) + fibMemo(n - 2);
        return memo[n];
    }

    // Iterative — O(n) time, O(1) space
    static long fibIter(int n) {
        if (n <= 0) return 0;
        long a = 0, b = 1;
        for (int i = 2; i <= n; i++) {
            long c = a + b; a = b; b = c;
        }
        return b;
    }

    public static void main(String[] args) {
        System.out.println(fib(10));      // 55
        System.out.println(fibMemo(40));  // 102334155 (fast)
        System.out.println(fibIter(50));  // 12586269025
    }
}`,
    },
    {
      step: 3,
      title: "Direct vs Indirect Recursion",
      explanation:
        "Direct recursion: method A calls itself. Indirect recursion: method A calls method B, which calls method A (or any chain that eventually loops back). Indirect recursion is less common but valid; it is used in mutually recursive parsers and state machines.",
      code: `public class IndirectRecursion {

    // isEven and isOdd call each other — indirect recursion
    static boolean isEven(int n) {
        if (n == 0) return true;
        return isOdd(n - 1);
    }

    static boolean isOdd(int n) {
        if (n == 0) return false;
        return isEven(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(isEven(4)); // true
        System.out.println(isOdd(7));  // true
        System.out.println(isEven(9)); // false
    }
}`,
    },
    {
      step: 4,
      title: "Practical Recursion: printDirectory",
      explanation:
        "Recursive directory traversal is a real-world use case where recursion is the natural fit. Each subdirectory is a smaller version of the same problem. The base case is a file (no children). This pattern powers tools like grep, du, and IDE file explorers.",
      code: `import java.io.File;

public class PrintDirectory {

    static void printDir(File dir, String indent) {
        System.out.println(indent + dir.getName() + "/");
        File[] contents = dir.listFiles();
        if (contents == null) return;          // base case: empty or unreadable dir
        for (File f : contents) {
            if (f.isDirectory()) {
                printDir(f, indent + "  ");    // recursive case: go deeper
            } else {
                System.out.println(indent + "  " + f.getName());  // base case: file
            }
        }
    }

    public static void main(String[] args) {
        // Simulate with a real path:
        // printDir(new File("/home/user/project"), "");
        // Conceptual output:
        // project/
        //   src/
        //     Main.java
        //     Utils.java
        //   README.md
        System.out.println("Directory traversal example (supply a real path to run)");
    }
}`,
    },
  ],
  keyTakeaways: [
    "Every recursive method needs a base case (stops recursion) and a recursive case (reduces the problem).",
    "The call stack grows with each recursive call; deep recursion risks StackOverflowError.",
    "Naive Fibonacci is O(2^n); memoization or iteration brings it to O(n).",
    "Tail recursion is when the recursive call is the last action; the JVM does NOT optimize it, unlike some other languages.",
    "Recursion is natural for tree/graph traversal, divide-and-conquer, and self-similar structures.",
  ],
  practiceQuestions: [
    mcq(
      "recursion-mcq-1",
      "What causes a StackOverflowError in recursion?",
      [
        "The base case runs too many times",
        "There is no base case or the base case is never reached",
        "The return type is void",
        "The method is static",
      ],
      "There is no base case or the base case is never reached",
      "Without a reachable base case, the recursion never terminates. Each call pushes a new frame onto the stack until it overflows."
    ),
    mcq(
      "recursion-mcq-2",
      "What is the time complexity of naive recursive Fibonacci?",
      ["O(n)", "O(n log n)", "O(2^n)", "O(n^2)"],
      "O(2^n)",
      "Each call to fib(n) spawns two more calls, creating an exponential call tree with many redundant recalculations."
    ),
    mcq(
      "recursion-mcq-3",
      "Which statement about tail recursion in Java is TRUE?",
      [
        "The JVM automatically converts tail recursion to a loop",
        "Tail recursion is not valid Java syntax",
        "The JVM does NOT optimize tail recursion — it still uses the stack",
        "Tail recursion requires the synchronized keyword",
      ],
      "The JVM does NOT optimize tail recursion — it still uses the stack",
      "Unlike Scala, Haskell, or C with certain compilers, the standard JVM does not perform tail-call optimization. Each tail-recursive call still pushes a new stack frame."
    ),
    coding(
      "recursion-coding-1",
      "Write a recursive method `power(int base, int exp)` that computes base^exp. Handle exp=0 as the base case (any number to the power 0 is 1).",
      `public class PowerRecursion {
    static long power(int base, int exp) {
        // TODO
        return 0;
    }
    public static void main(String[] args) {
        System.out.println(power(2, 10)); // 1024
        System.out.println(power(3, 0));  // 1
        System.out.println(power(5, 3));  // 125
    }
}`,
      `public class PowerRecursion {
    static long power(int base, int exp) {
        if (exp == 0) return 1;                    // base case
        return base * power(base, exp - 1);        // recursive case
    }
    public static void main(String[] args) {
        System.out.println(power(2, 10)); // 1024
        System.out.println(power(3, 0));  // 1
        System.out.println(power(5, 3));  // 125
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 6. TOPIC_STR_CLASS
// ─────────────────────────────────────────────
const TOPIC_STR_CLASS = {
  id: "str-class",
  title: "String Class",
  courseId: "java-core",
  section: "strings",
  prev: "recursion",
  next: "str-immutability",
  introduction:
    "String is one of Java's most fundamental classes. Unlike primitives, String is an object — but it is so common that the language provides special syntax for it. Java maintains a string pool (part of the heap) to intern string literals, saving memory when the same value appears repeatedly. Understanding the difference between string literals and String objects created with new, as well as how == versus .equals() behaves, prevents some of the most common Java bugs.",
  realWorldAnalogy: {
    title: "A Library's Shared Reference Books",
    body: "A library has one copy of each reference book (string pool). When two people want the same encyclopaedia, the library hands them a card pointing to the same shelf copy — it does not print two copies. If you request a custom private copy (new String(...)), the library makes you a personal duplicate even though the content is identical to the shelf copy. When you compare cards (==) you are checking if they point to the same shelf position, not whether the content is the same; to compare content you read both books (.equals()).",
  },
  conceptSteps: [
    {
      step: 1,
      title: "String Literal vs new String()",
      explanation:
        "A string literal like \"hello\" is automatically placed in the string pool. If the same literal appears again, the same pool entry is reused. Using new String(\"hello\") always creates a new object on the heap, even if an identical string is already in the pool. This wastes memory and breaks == comparisons.",
      code: `public class StringPool {
    public static void main(String[] args) {
        String a = "hello";          // goes to pool
        String b = "hello";          // reuses pool entry — SAME object
        String c = new String("hello"); // NEW heap object — different reference

        System.out.println(a == b);      // true  — same pool reference
        System.out.println(a == c);      // false — different object
        System.out.println(a.equals(c)); // true  — same content

        // Pool is in the heap (since Java 7); not in PermGen
    }
}`,
    },
    {
      step: 2,
      title: "== vs .equals() for Strings",
      explanation:
        "== compares references (memory addresses). .equals() compares the character content. For strings, always use .equals() (or .equalsIgnoreCase()) for value comparison. == will appear to work for literals because of pooling, but it silently fails the moment a string comes from user input, file reading, or new String().",
      code: `public class StringEquality {
    public static void main(String[] args) {
        String s1 = "Java";
        String s2 = "Java";
        String s3 = new String("Java");
        String s4 = s3.intern();        // pulls s3's content back to pool

        // Reference checks
        System.out.println(s1 == s2);   // true  — both from pool
        System.out.println(s1 == s3);   // false — s3 is off-pool heap object
        System.out.println(s1 == s4);   // true  — intern() returns pool reference

        // Content checks — always correct
        System.out.println(s1.equals(s3));             // true
        System.out.println("JAVA".equalsIgnoreCase(s1)); // true

        // Null-safe idiom: put the known string first
        String input = null;
        System.out.println("Java".equals(input)); // false — no NullPointerException
        // System.out.println(input.equals("Java")); // NullPointerException!
    }
}`,
    },
    {
      step: 3,
      title: "String Interning with intern()",
      explanation:
        "Calling intern() on a String returns the pool reference for that string's content. If the content is already in the pool, the existing reference is returned; otherwise the string is added to the pool and that reference is returned. Interning is rarely needed in modern code but is useful for memory optimization with large numbers of duplicate strings.",
      code: `public class Interning {
    public static void main(String[] args) {
        String a = new String("intern-me");   // heap object, NOT in pool
        String b = new String("intern-me");   // another heap object

        System.out.println(a == b);           // false — different heap objects

        String ai = a.intern();               // now points to pool entry
        String bi = b.intern();               // same pool entry

        System.out.println(ai == bi);         // true — same pool reference

        // Literal automatically interned:
        String literal = "intern-me";
        System.out.println(ai == literal);    // true
    }
}`,
    },
    {
      step: 4,
      title: "String as a char Array; charAt and length",
      explanation:
        "Internally, a String is backed by a char[] (or byte[] in Java 9+ compact strings). You can walk a string character by character using charAt(index) and length(). index is 0-based; valid indices are 0 to length()-1. Going out of bounds throws StringIndexOutOfBoundsException.",
      code: `public class StringCharArray {
    public static void main(String[] args) {
        String s = "Hello";

        // Iterate via charAt
        for (int i = 0; i < s.length(); i++) {
            System.out.print(s.charAt(i) + " "); // H e l l o
        }
        System.out.println();

        // Convert to char array
        char[] chars = s.toCharArray();
        chars[0] = 'J';              // modifying the COPY — s is unchanged
        System.out.println(s);       // Hello (still)
        System.out.println(new String(chars)); // Jello

        // isEmpty and isBlank (Java 11)
        System.out.println("".isEmpty());        // true
        System.out.println("   ".isEmpty());     // false — has space chars
        System.out.println("   ".isBlank());     // true  — only whitespace
    }
}`,
    },
  ],
  keyTakeaways: [
    "String literals are stored in the string pool; new String() creates a separate heap object.",
    "Always use .equals() (or .equalsIgnoreCase()) to compare string content — never ==.",
    "intern() returns the pool reference for a string's content; useful for memory optimization.",
    "String is backed by a char[] internally; charAt(i) is O(1), length() is O(1).",
    "isBlank() (Java 11) returns true for empty strings and strings with only whitespace; isEmpty() only checks length == 0.",
  ],
  practiceQuestions: [
    mcq(
      "str-class-mcq-1",
      "String a = \"hi\"; String b = new String(\"hi\"); System.out.println(a == b); prints:",
      ["true", "false", "Compile error", "NullPointerException"],
      "false",
      "a is a pool reference; b is a separate heap object created with new. == compares references, so it returns false even though the content is identical."
    ),
    mcq(
      "str-class-mcq-2",
      "Which method returns the pool reference for a heap String's content?",
      ["toString()", "intern()", "valueOf()", "charAt(0)"],
      "intern()",
      "intern() looks up the string pool for a matching value and returns that canonical reference, adding it to the pool if not already present."
    ),
    mcq(
      "str-class-mcq-3",
      "What does \"   \".isBlank() return?",
      ["true", "false", "Compile error — isBlank() does not exist", "0"],
      "true",
      "isBlank() (added in Java 11) returns true if the string is empty or contains only whitespace characters. isEmpty() would return false here because the length is 3."
    ),
    coding(
      "str-class-coding-1",
      "Write a method `countVowels(String s)` that counts the number of vowels (a, e, i, o, u, case-insensitive) in a string using charAt and a loop.",
      `public class CountVowels {
    static int countVowels(String s) {
        // TODO
        return 0;
    }
    public static void main(String[] args) {
        System.out.println(countVowels("Hello World")); // 3
        System.out.println(countVowels("Java"));        // 2
        System.out.println(countVowels("rhythm"));      // 0
    }
}`,
      `public class CountVowels {
    static int countVowels(String s) {
        int count = 0;
        String lower = s.toLowerCase();
        for (int i = 0; i < lower.length(); i++) {
            char c = lower.charAt(i);
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') count++;
        }
        return count;
    }
    public static void main(String[] args) {
        System.out.println(countVowels("Hello World")); // 3
        System.out.println(countVowels("Java"));        // 2
        System.out.println(countVowels("rhythm"));      // 0
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 7. TOPIC_STR_IMMUTABILITY
// ─────────────────────────────────────────────
const TOPIC_STR_IMMUTABILITY = {
  id: "str-immutability",
  title: "Immutable Strings",
  courseId: "java-core",
  section: "strings",
  prev: "str-class",
  next: "str-methods",
  introduction:
    "String is immutable in Java — once created, its character content can never change. Every String method that appears to modify the string (toUpperCase, replace, concat, +) actually returns a brand-new String object; the original is untouched. Immutability is a deliberate design decision that makes strings safe to use as HashMap keys, share across threads without synchronisation, and cache in the string pool.",
  realWorldAnalogy: {
    title: "A Printed Certificate",
    body: "Once a certificate is printed and stamped (String created), you cannot erase or overwrite its text. If you want a certificate with a corrected name, you must print a new one. The original certificate sits unchanged in the filing cabinet. Handling multiple copies of the same certificate to different desks (sharing string references across threads) is safe because no one can alter the printed text.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "What Immutable Means in Practice",
      explanation:
        "When you write str = str.toUpperCase(), you are not changing str's characters. You are creating a new String with uppercase characters and making the variable str point to that new object. The old String object still exists in memory (until garbage collected). The variable is mutable (you can reassign it); the String object itself is not.",
      code: `public class ImmutableDemo {
    public static void main(String[] args) {
        String original = "hello";
        String upper    = original.toUpperCase(); // new object

        System.out.println(original); // hello  — unchanged
        System.out.println(upper);    // HELLO  — new object

        // Reassigning the variable does NOT change the object
        String s = "apple";
        s = s.replace("apple", "orange"); // s now points to a new object
        // the "apple" String object still exists (until GC)
        System.out.println(s);            // orange
    }
}`,
    },
    {
      step: 2,
      title: "Why Immutable: Security, Thread-Safety, Hash Caching",
      explanation:
        "Security: passwords and file paths passed to APIs should not be alterable by other code that holds a reference. Thread-safety: multiple threads can read the same String concurrently without locking. Hash caching: String caches its hashCode() after first computation; if content could change, cached hashes would become stale, breaking HashMap/HashSet behaviour.",
      code: `// Security example
public class SecurityDemo {
    static void connect(String host) {
        // If String were mutable, caller could change host
        // while we're in the middle of connecting — vulnerability!
        System.out.println("Connecting to: " + host);
    }

    public static void main(String[] args) {
        String host = "db.internal";
        connect(host);
        // host cannot be mutated by connect() — safe
    }
}

// Hash caching
public class HashCacheDemo {
    public static void main(String[] args) {
        String key = "username";
        int h1 = key.hashCode(); // computed and cached
        int h2 = key.hashCode(); // returned from cache — no recomputation
        System.out.println(h1 == h2); // true, and fast
    }
}`,
    },
    {
      step: 3,
      title: "The += Problem in Loops",
      explanation:
        "String concatenation with + or += inside a loop creates a new String object on every iteration. For n iterations this creates O(n) objects and copies O(n^2) characters total — a quadratic performance problem. The solution is StringBuilder (covered in a later topic).",
      code: `public class ConcatLoop {
    public static void main(String[] args) {
        // BAD: creates n new String objects
        String result = "";
        for (int i = 0; i < 10; i++) {
            result += i;   // new String each time: "0", "01", "012", ...
        }
        System.out.println(result); // 0123456789

        // GOOD: StringBuilder avoids intermediate objects
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 10; i++) {
            sb.append(i);  // mutates the buffer in-place
        }
        System.out.println(sb.toString()); // 0123456789

        // Note: Java compiler DOES optimize single-line + into StringBuilder
        // but it cannot optimize + inside a loop
        String name = "Java" + " " + "is" + " " + "cool"; // compiler optimizes this
    }
}`,
    },
    {
      step: 4,
      title: "String.concat vs + vs StringBuilder",
      explanation:
        "The + operator compiles to StringBuilder.append() calls for a single expression, but not inside a loop. String.concat() creates one new String and is slightly more efficient than + for exactly two operands. For building strings incrementally, StringBuilder is always the right tool.",
      code: `public class ConcatComparison {
    public static void main(String[] args) {
        String a = "Hello";
        String b = " World";

        // All three produce the same result for simple cases:
        String r1 = a + b;                // compiled to StringBuilder internally
        String r2 = a.concat(b);          // creates exactly one new String
        StringBuilder sb = new StringBuilder(a);
        sb.append(b);
        String r3 = sb.toString();

        System.out.println(r1.equals(r2) && r2.equals(r3)); // true

        // concat() throws NullPointerException if argument is null
        // + handles null by converting it to the string "null"
        String n = null;
        System.out.println("value: " + n);     // value: null
        // System.out.println("value: ".concat(n)); // NullPointerException
    }
}`,
    },
  ],
  keyTakeaways: [
    "String objects are immutable — their content can never change after creation.",
    "String methods return new String objects; the original is always unchanged.",
    "Immutability enables thread-safety, string pooling, and hash code caching.",
    "Repeated += in a loop creates O(n) objects and O(n^2) character copies — use StringBuilder.",
    "The compiler optimises + for single expressions but NOT for loop-based concatenation.",
  ],
  practiceQuestions: [
    mcq(
      "str-immut-mcq-1",
      "String s = \"hello\"; s.toUpperCase(); System.out.println(s); prints:",
      ["HELLO", "hello", "Compile error", "null"],
      "hello",
      "toUpperCase() returns a new String; s still points to the original \"hello\". You must write s = s.toUpperCase() to capture the result."
    ),
    mcq(
      "str-immut-mcq-2",
      "Why is String immutability important for HashMap keys?",
      [
        "Immutable strings are faster to create",
        "The hashCode cannot change after insertion, so the key always maps to the correct bucket",
        "Only immutable objects can be stored in HashMap",
        "HashMap requires all keys to implement Cloneable",
      ],
      "The hashCode cannot change after insertion, so the key always maps to the correct bucket",
      "If you mutate a HashMap key's content, its hashCode changes and the entry can never be found again. String immutability guarantees the hash remains stable."
    ),
    mcq(
      "str-immut-mcq-3",
      "Concatenating with += inside a loop of n iterations has approximately what time complexity?",
      ["O(n)", "O(n log n)", "O(n^2)", "O(1)"],
      "O(n^2)",
      "Each += copies all existing characters into a new String. On iteration k you copy k characters, so total work is 0+1+2+...+(n-1) = O(n^2)."
    ),
    coding(
      "str-immut-coding-1",
      "Rewrite the following slow concatenation using StringBuilder:\n`String result = \"\"; for (int i = 1; i <= 1000; i++) result += i + \",\";`",
      `public class FastConcat {
    public static void main(String[] args) {
        // TODO: rewrite using StringBuilder
        String result = "";
        for (int i = 1; i <= 1000; i++) {
            result += i + ",";
        }
        System.out.println(result.substring(0, 20) + "...");
    }
}`,
      `public class FastConcat {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 1000; i++) {
            sb.append(i).append(",");
        }
        String result = sb.toString();
        System.out.println(result.substring(0, 20) + "...");
        // 1,2,3,4,5,6,7,8,...
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 8. TOPIC_STR_METHODS
// ─────────────────────────────────────────────
const TOPIC_STR_METHODS = {
  id: "str-methods",
  title: "String Methods",
  courseId: "java-core",
  section: "strings",
  prev: "str-immutability",
  next: "stringbuffer",
  introduction:
    "The String class ships with a rich set of methods for searching, extracting, transforming, comparing, and splitting text. Mastering these methods eliminates the need for manual character-by-character loops in most everyday programming tasks. Java 11 added strip(), stripLeading(), stripTrailing(), and isBlank() which handle Unicode whitespace properly — preferred over the older trim().",
  realWorldAnalogy: {
    title: "A Swiss Army Knife for Text",
    body: "A Swiss Army knife has one handle (the String object) with many tools folded inside: a blade for cutting (substring), a ruler for measuring (length, indexOf), a file for cleaning edges (trim/strip), a magnifying glass for searching (contains, matches), and a stamp for replacing marks (replace, replaceAll). You pick the right tool for the job without building a custom instrument each time.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Searching and Extracting",
      explanation:
        "indexOf returns the first occurrence of a char or substring (-1 if not found). lastIndexOf searches from the right. substring(start) or substring(start, end) extracts a portion (end is exclusive). charAt(i) returns the character at position i. contains, startsWith, endsWith return booleans.",
      code: `public class SearchExtract {
    public static void main(String[] args) {
        String s = "Hello, World! Hello, Java!";

        System.out.println(s.indexOf("Hello"));       // 0  — first occurrence
        System.out.println(s.lastIndexOf("Hello"));   // 14 — last occurrence
        System.out.println(s.indexOf("Hello", 5));    // 14 — search from index 5
        System.out.println(s.indexOf("xyz"));         // -1 — not found

        System.out.println(s.substring(7));           // World! Hello, Java!
        System.out.println(s.substring(7, 12));       // World

        System.out.println(s.contains("Java"));       // true
        System.out.println(s.startsWith("Hello"));    // true
        System.out.println(s.endsWith("!"));          // true
        System.out.println(s.charAt(7));              // W
    }
}`,
    },
    {
      step: 2,
      title: "Replacing and Transforming",
      explanation:
        "replace(char, char) and replace(CharSequence, CharSequence) do literal replacement. replaceAll(regex, replacement) uses regex and replaces all matches. replaceFirst(regex, replacement) replaces only the first match. toLowerCase and toUpperCase apply locale-aware case conversion. trim() removes ASCII whitespace (\\t, \\n, \\r, space) from both ends; strip() (Java 11) handles all Unicode whitespace.",
      code: `public class ReplaceTransform {
    public static void main(String[] args) {
        String s = "  Hello, World!  ";

        // Case
        System.out.println(s.toUpperCase()); //   HELLO, WORLD!
        System.out.println(s.toLowerCase()); //   hello, world!

        // Whitespace trimming
        System.out.println(s.trim());         // "Hello, World!"  (ASCII ws only)
        System.out.println(s.strip());        // "Hello, World!"  (Unicode ws)
        System.out.println(s.stripLeading()); // "Hello, World!  "
        System.out.println(s.stripTrailing());// "  Hello, World!"

        // Replacement
        String data = "2024-01-15";
        System.out.println(data.replace('-', '/'));           // 2024/01/15
        System.out.println(data.replace("2024", "2025"));    // 2025-01-15
        System.out.println("aabbcc".replaceAll("[ac]", "X")); // XXbbXX
        System.out.println("dog cat dog".replaceFirst("dog", "fish")); // fish cat dog
    }
}`,
    },
    {
      step: 3,
      title: "Splitting, Joining, and Converting",
      explanation:
        "split(regex) splits a string into an array. String.join(delimiter, parts) joins strings. String.valueOf(x) converts primitives and objects to strings. toCharArray() converts the string to a char[]. compareTo does lexicographic ordering; compareToIgnoreCase ignores case.",
      code: `public class SplitJoinConvert {
    public static void main(String[] args) {
        // split — limit parameter caps the number of parts
        String csv = "Alice,Bob,,Charlie";
        String[] parts = csv.split(",");
        System.out.println(parts.length);            // 4 (empty string for middle gap)
        System.out.println(java.util.Arrays.toString(parts)); // [Alice, Bob, , Charlie]

        // split with limit
        String[] first2 = csv.split(",", 2);
        System.out.println(java.util.Arrays.toString(first2)); // [Alice, Bob,,Charlie]

        // join
        System.out.println(String.join(" | ", "a", "b", "c")); // a | b | c
        java.util.List<String> list = java.util.List.of("x", "y", "z");
        System.out.println(String.join("-", list));             // x-y-z

        // valueOf
        System.out.println(String.valueOf(42));      // "42"
        System.out.println(String.valueOf(3.14));    // "3.14"
        System.out.println(String.valueOf(true));    // "true"

        // compareTo
        System.out.println("apple".compareTo("banana")); // negative (a < b)
        System.out.println("apple".compareToIgnoreCase("APPLE")); // 0
    }
}`,
    },
    {
      step: 4,
      title: "Regex with matches and Email Validation",
      explanation:
        "matches(regex) returns true if the entire string matches the regular expression. Unlike contains or replaceAll, it must match the full string. It is commonly used for input validation. replaceAll and split also accept regex patterns.",
      code: `public class RegexMethods {
    public static void main(String[] args) {
        // matches() checks the WHOLE string
        System.out.println("12345".matches("\\d+"));     // true
        System.out.println("123a5".matches("\\d+"));     // false
        System.out.println("Hello".matches("[A-Z][a-z]+")); // true

        // Basic email validation
        String emailPattern = "^[\\w.+\\-]+@[\\w\\-]+\\.[a-zA-Z]{2,}$";
        System.out.println("alice@example.com".matches(emailPattern)); // true
        System.out.println("not-an-email".matches(emailPattern));       // false
        System.out.println("user@domain.co.uk".matches(emailPattern));  // true

        // Practical: strip all non-digits
        String phone = "(555) 123-4567";
        String digits = phone.replaceAll("[^\\d]", "");
        System.out.println(digits); // 5551234567

        // Split on any whitespace
        String sentence = "one   two\tthree\nfour";
        System.out.println(java.util.Arrays.toString(sentence.split("\\s+"))); // [one, two, three, four]
    }
}`,
    },
  ],
  keyTakeaways: [
    "indexOf / lastIndexOf return -1 when not found; substring end index is exclusive.",
    "replaceAll and split use Java regex; replace uses literal character/sequence matching.",
    "strip() (Java 11) handles Unicode whitespace correctly; prefer it over trim().",
    "matches() must match the ENTIRE string; wrap patterns with .* to do partial matching.",
    "String.join() is the idiomatic way to concatenate a collection of strings with a delimiter.",
  ],
  practiceQuestions: [
    mcq(
      "str-methods-mcq-1",
      "What does \"hello\".indexOf(\"xyz\") return?",
      ["0", "-1", "null", "throws exception"],
      "-1",
      "indexOf returns -1 when the search string is not found. It never throws an exception for a valid (non-null) argument."
    ),
    mcq(
      "str-methods-mcq-2",
      "What is the difference between trim() and strip() (Java 11)?",
      [
        "strip() removes only leading whitespace",
        "trim() handles Unicode whitespace; strip() handles only ASCII",
        "strip() handles Unicode whitespace; trim() handles only ASCII whitespace",
        "They are identical",
      ],
      "strip() handles Unicode whitespace; trim() handles only ASCII whitespace",
      "trim() only removes characters with code point <= 32 (ASCII). strip() uses Character.isWhitespace() which covers all Unicode whitespace, making it the preferred modern choice."
    ),
    mcq(
      "str-methods-mcq-3",
      "\"cat,dog,,bird\".split(\",\").length is:",
      ["3", "4", "2", "Depends on JVM"],
      "4",
      "split(\",\") produces [\"cat\", \"dog\", \"\", \"bird\"] — the empty string between the two commas is included. Trailing empty strings are dropped by default, but this empty string is not trailing."
    ),
    coding(
      "str-methods-coding-1",
      "Write a method `isPalindrome(String s)` that returns true if s reads the same forwards and backwards, ignoring case and non-letter characters (e.g. 'A man a plan a canal Panama' → true).",
      `public class Palindrome {
    static boolean isPalindrome(String s) {
        // TODO: strip non-letters, lowercase, check
        return false;
    }
    public static void main(String[] args) {
        System.out.println(isPalindrome("racecar"));                    // true
        System.out.println(isPalindrome("A man a plan a canal Panama")); // true
        System.out.println(isPalindrome("hello"));                      // false
    }
}`,
      `public class Palindrome {
    static boolean isPalindrome(String s) {
        String clean = s.replaceAll("[^a-zA-Z]", "").toLowerCase();
        String rev   = new StringBuilder(clean).reverse().toString();
        return clean.equals(rev);
    }
    public static void main(String[] args) {
        System.out.println(isPalindrome("racecar"));                     // true
        System.out.println(isPalindrome("A man a plan a canal Panama")); // true
        System.out.println(isPalindrome("hello"));                       // false
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 9. TOPIC_STRINGBUFFER
// ─────────────────────────────────────────────
const TOPIC_STRINGBUFFER = {
  id: "stringbuffer",
  title: "StringBuffer",
  courseId: "java-core",
  section: "strings",
  prev: "str-methods",
  next: "stringbuilder",
  introduction:
    "StringBuffer is a mutable, thread-safe sequence of characters. Unlike String, modifying a StringBuffer does not create a new object — changes are made in-place in its internal char[] buffer, which grows automatically when needed. Every StringBuffer method is synchronized, making it safe for concurrent access. Use StringBuffer when multiple threads share a mutable string; in single-threaded code, prefer the faster StringBuilder.",
  realWorldAnalogy: {
    title: "A Shared Whiteboard with a Lock",
    body: "A conference-room whiteboard (StringBuffer) can be written on, erased, and rearranged. The lock on the door (synchronized) ensures only one person writes at a time, preventing garbled text. The whiteboard itself is the same physical object whether it has one word or a hundred — you do not need a new whiteboard each time you add content. The capacity is how much space the board has; the length is how much is currently written.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating a StringBuffer and Core Methods",
      explanation:
        "Construct a StringBuffer with new StringBuffer() (default capacity 16), new StringBuffer(int capacity), or new StringBuffer(String s). Core mutation methods: append() adds to the end, insert(offset, data) inserts at a position, delete(start, end) removes a range, deleteCharAt(index) removes one character, replace(start, end, str) replaces a range, reverse() reverses in-place. All return the same StringBuffer, enabling method chaining.",
      code: `public class StringBufferBasics {
    public static void main(String[] args) {
        StringBuffer sb = new StringBuffer("Hello");

        sb.append(", World");          // Hello, World
        sb.append('!');                // Hello, World!
        System.out.println(sb);

        sb.insert(7, "Beautiful ");    // Hello, Beautiful World!
        System.out.println(sb);

        sb.delete(7, 17);              // Hello, World!   (removes "Beautiful ")
        System.out.println(sb);

        sb.replace(7, 12, "Java");     // Hello, Java!
        System.out.println(sb);

        sb.deleteCharAt(sb.length() - 1); // Hello, Java  (removes '!')
        System.out.println(sb);

        sb.reverse();                  // avaJ ,olleH
        System.out.println(sb);

        // Convert back to String
        String result = sb.toString();
        System.out.println(result);
    }
}`,
    },
    {
      step: 2,
      title: "capacity() vs length()",
      explanation:
        "length() is the number of characters currently stored. capacity() is the total allocated buffer size. When appending causes length to exceed capacity, StringBuffer doubles its capacity (newCapacity = oldCapacity * 2 + 2). You can manually call ensureCapacity(n) to pre-allocate space and avoid repeated reallocations.",
      code: `public class CapacityVsLength {
    public static void main(String[] args) {
        StringBuffer sb = new StringBuffer();    // default capacity 16
        System.out.println("length:   " + sb.length());    // 0
        System.out.println("capacity: " + sb.capacity());  // 16

        sb.append("Hello");
        System.out.println("length:   " + sb.length());    // 5
        System.out.println("capacity: " + sb.capacity());  // 16 (still fits)

        // Trigger growth
        sb.append("1234567890123456"); // total length 21 > 16
        System.out.println("length:   " + sb.length());    // 21
        System.out.println("capacity: " + sb.capacity());  // 34 (16*2+2)

        // Pre-allocate to avoid reallocations
        StringBuffer big = new StringBuffer(1024);
        System.out.println("capacity: " + big.capacity()); // 1024
    }
}`,
    },
    {
      step: 3,
      title: "Thread Safety with synchronized",
      explanation:
        "Every StringBuffer mutation method is synchronized on the instance. Only one thread can execute an append, insert, delete, etc. at a time. This prevents data corruption when two threads append to the same buffer simultaneously. The tradeoff is performance overhead from acquiring the monitor lock on every call.",
      code: `public class ThreadSafeStringBuffer {
    public static void main(String[] args) throws InterruptedException {
        StringBuffer sb = new StringBuffer();

        Runnable task = () -> {
            for (int i = 0; i < 500; i++) {
                sb.append("x");   // synchronized — safe from two threads
            }
        };

        Thread t1 = new Thread(task);
        Thread t2 = new Thread(task);
        t1.start();
        t2.start();
        t1.join();
        t2.join();

        // With StringBuffer: always 1000
        // With StringBuilder (unsynchronized): may be < 1000 due to race condition
        System.out.println("Length: " + sb.length()); // 1000
    }
}`,
    },
    {
      step: 4,
      title: "Building HTML with StringBuffer",
      explanation:
        "A classic practical use case: building a structured string (HTML, SQL, JSON) in a loop. The method chaining syntax (each method returns this) keeps the code concise.",
      code: `public class HtmlBuilder {
    static String buildList(String[] items) {
        StringBuffer sb = new StringBuffer();
        sb.append("<ul>\\n");
        for (String item : items) {
            sb.append("  <li>")
              .append(item)       // chaining — each method returns sb
              .append("</li>\\n");
        }
        sb.append("</ul>");
        return sb.toString();
    }

    public static void main(String[] args) {
        String[] fruits = {"Apple", "Banana", "Cherry"};
        System.out.println(buildList(fruits));
        // <ul>
        //   <li>Apple</li>
        //   <li>Banana</li>
        //   <li>Cherry</li>
        // </ul>
    }
}`,
    },
  ],
  keyTakeaways: [
    "StringBuffer is mutable and thread-safe (all methods are synchronized).",
    "append, insert, delete, replace, reverse modify in-place and return the same StringBuffer.",
    "length() is characters stored; capacity() is total buffer size — grows automatically.",
    "Use StringBuffer in multi-threaded code; use StringBuilder (faster) in single-threaded code.",
    "Method chaining is idiomatic: sb.append(\"a\").append(\"b\").append(\"c\").",
  ],
  practiceQuestions: [
    mcq(
      "stringbuffer-mcq-1",
      "What is the default initial capacity of new StringBuffer()?",
      ["0", "8", "16", "32"],
      "16",
      "The no-arg constructor creates a StringBuffer with an internal buffer of 16 characters. It grows automatically when this capacity is exceeded."
    ),
    mcq(
      "stringbuffer-mcq-2",
      "Why is StringBuffer slower than StringBuilder in single-threaded code?",
      [
        "StringBuffer uses more memory",
        "StringBuffer methods are synchronized, incurring monitor lock overhead",
        "StringBuffer cannot use method chaining",
        "StringBuffer copies the buffer on every operation",
      ],
      "StringBuffer methods are synchronized, incurring monitor lock overhead",
      "Acquiring and releasing a monitor lock on every method call adds overhead. In single-threaded code this cost is wasted because no thread contention exists."
    ),
    mcq(
      "stringbuffer-mcq-3",
      "StringBuffer sb = new StringBuffer(\"Hello\"); sb.reverse(); sb.toString() returns:",
      ["Hello", "olleH", "HELLO", "null"],
      "olleH",
      "reverse() reverses the character sequence in-place. \"Hello\" reversed is \"olleH\"."
    ),
    coding(
      "stringbuffer-coding-1",
      "Use StringBuffer to write a method `repeatStr(String s, int n, String sep)` that returns s repeated n times, separated by sep. Example: repeatStr(\"ha\", 3, \"-\") → \"ha-ha-ha\".",
      `public class RepeatStr {
    static String repeatStr(String s, int n, String sep) {
        // TODO using StringBuffer
        return "";
    }
    public static void main(String[] args) {
        System.out.println(repeatStr("ha", 3, "-"));   // ha-ha-ha
        System.out.println(repeatStr("ab", 4, ", ")); // ab, ab, ab, ab
        System.out.println(repeatStr("x", 1, "."));   // x
    }
}`,
      `public class RepeatStr {
    static String repeatStr(String s, int n, String sep) {
        if (n <= 0) return "";
        StringBuffer sb = new StringBuffer();
        for (int i = 0; i < n; i++) {
            sb.append(s);
            if (i < n - 1) sb.append(sep);
        }
        return sb.toString();
    }
    public static void main(String[] args) {
        System.out.println(repeatStr("ha", 3, "-"));   // ha-ha-ha
        System.out.println(repeatStr("ab", 4, ", ")); // ab, ab, ab, ab
        System.out.println(repeatStr("x", 1, "."));   // x
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 10. TOPIC_STRINGBUILDER
// ─────────────────────────────────────────────
const TOPIC_STRINGBUILDER = {
  id: "stringbuilder",
  title: "StringBuilder",
  courseId: "java-core",
  section: "strings",
  prev: "stringbuffer",
  next: "str-comparison",
  introduction:
    "StringBuilder is a mutable sequence of characters with the same API as StringBuffer, but without synchronization. It is the preferred choice for single-threaded string building because it avoids the lock overhead of StringBuffer. The Java compiler itself rewrites String + expressions (outside loops) into StringBuilder internally. Mastering StringBuilder is essential for writing efficient Java code — replacing += in loops is one of the most impactful micro-optimizations in the language.",
  realWorldAnalogy: {
    title: "A Personal Notepad",
    body: "StringBuilder is your personal notepad. You write, cross out, insert notes, and rearrange content as you draft. No one else touches it (single-threaded), so you do not need to lock the room before picking up the pen. The result is much faster than photocopying the entire document every time you add a sentence (immutable String +=). When you are done, you hand over the final clean copy (toString()).",
  },
  conceptSteps: [
    {
      step: 1,
      title: "StringBuilder API",
      explanation:
        "StringBuilder has the same methods as StringBuffer: append, insert, delete, deleteCharAt, replace, reverse, indexOf, lastIndexOf, charAt, setCharAt, length, capacity, toString. All mutating methods return this for method chaining. The key difference from StringBuffer: none of these methods are synchronized.",
      code: `public class StringBuilderAPI {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();

        sb.append("Hello")         // Hello
          .append(", ")            // Hello,
          .append("World")         // Hello, World
          .append("!");            // Hello, World!

        System.out.println(sb);    // Hello, World!

        sb.insert(7, "Beautiful ");// Hello, Beautiful World!
        System.out.println(sb);

        sb.delete(7, 17);          // Hello, World!
        System.out.println(sb);

        sb.reverse();              // !dlroW ,olleH
        System.out.println(sb);

        sb.reverse();              // Hello, World!  (reverse again to restore)

        // indexOf and setCharAt
        int idx = sb.indexOf("World");
        sb.setCharAt(idx, 'w');    // Hello, world!
        System.out.println(sb);

        System.out.println(sb.length());  // 13
    }
}`,
    },
    {
      step: 2,
      title: "Performance: String += vs StringBuilder",
      explanation:
        "String += inside a loop is O(n^2) because each iteration copies all previous characters into a new object. StringBuilder.append is amortised O(1) per call (occasional capacity doubling is O(n) amortised), making a loop of n appends O(n) total. For large n the difference is dramatic.",
      code: `public class PerformanceDemo {
    public static void main(String[] args) {
        int n = 50_000;

        // Slow: O(n^2) character copies
        long t1 = System.currentTimeMillis();
        String s = "";
        for (int i = 0; i < n; i++) s += "x";
        long t2 = System.currentTimeMillis();
        System.out.println("String +=    : " + (t2 - t1) + " ms, length=" + s.length());

        // Fast: O(n) amortised
        long t3 = System.currentTimeMillis();
        StringBuilder sb = new StringBuilder(n); // pre-size avoids reallocations
        for (int i = 0; i < n; i++) sb.append("x");
        long t4 = System.currentTimeMillis();
        System.out.println("StringBuilder: " + (t4 - t3) + " ms, length=" + sb.length());

        // Typical output (n=50000):
        // String +=    : ~800 ms
        // StringBuilder:   ~2 ms
    }
}`,
    },
    {
      step: 3,
      title: "Method Chaining Pattern",
      explanation:
        "Because every mutating method returns this (the same StringBuilder), you can chain calls in one expression. This is the fluent builder pattern. It is more readable and avoids holding a temporary reference.",
      code: `public class MethodChaining {
    public static void main(String[] args) {
        // Chained build — each method returns the same StringBuilder
        String json = new StringBuilder()
            .append("{")
            .append("\\\"name\\\":\\\"Alice\\\",")
            .append("\\\"age\\\":30,")
            .append("\\\"active\\\":true")
            .append("}")
            .toString();

        System.out.println(json);
        // {"name":"Alice","age":30,"active":true}

        // Reverse a word
        String rev = new StringBuilder("palindrome").reverse().toString();
        System.out.println(rev); // emordnilap
    }
}`,
    },
    {
      step: 4,
      title: "Compiler Optimization: + vs StringBuilder",
      explanation:
        "The Java compiler converts string concatenation with + in a single expression into a StringBuilder sequence. However, it cannot collapse multiple + operations across loop iterations into one StringBuilder. Understanding this distinction explains why += in a loop is still O(n^2) even though + looks innocent.",
      code: `// What you write:
String name = "Alice";
int age = 30;
String msg = "Name: " + name + ", Age: " + age;

// What the compiler generates (roughly):
String msg2 = new StringBuilder()
    .append("Name: ")
    .append(name)
    .append(", Age: ")
    .append(age)
    .toString();

// BUT inside a loop the compiler creates a NEW StringBuilder each iteration:
String result = "";
for (int i = 0; i < n; i++) {
    // Compiler generates: result = new StringBuilder(result).append(i).toString();
    // A new StringBuilder AND a new String per iteration — still O(n^2)!
    result += i;
}

// Correct approach — ONE StringBuilder for the whole loop:
StringBuilder sb = new StringBuilder();
for (int i = 0; i < n; i++) {
    sb.append(i);   // same object, no intermediate Strings
}
String finalResult = sb.toString();`,
    },
  ],
  keyTakeaways: [
    "StringBuilder is StringBuffer without synchronization — use it in single-threaded code.",
    "append, insert, delete, reverse, replace all return this, enabling method chaining.",
    "String += in a loop is O(n^2); StringBuilder.append in a loop is O(n) amortised.",
    "The compiler optimises single-expression + into StringBuilder, but NOT loop-based +=.",
    "Pre-size with new StringBuilder(estimatedCapacity) to avoid buffer reallocations.",
  ],
  practiceQuestions: [
    mcq(
      "stringbuilder-mcq-1",
      "What is the main difference between StringBuilder and StringBuffer?",
      [
        "StringBuilder is immutable; StringBuffer is mutable",
        "StringBuilder is not thread-safe; StringBuffer is thread-safe",
        "StringBuilder cannot be converted to String",
        "StringBuffer is faster in single-threaded code",
      ],
      "StringBuilder is not thread-safe; StringBuffer is thread-safe",
      "Both are mutable. StringBuffer synchronizes every method; StringBuilder does not. This makes StringBuilder faster but unsafe for concurrent access."
    ),
    mcq(
      "stringbuilder-mcq-2",
      "new StringBuilder(\"hello\").reverse().toString() returns:",
      ["hello", "olleH", "HELLO", "null"],
      "olleH",
      "reverse() reverses the character sequence in-place and returns the same StringBuilder. toString() then produces the string representation."
    ),
    mcq(
      "stringbuilder-mcq-3",
      "Why does the compiler's optimization of + not help when concatenating inside a loop?",
      [
        "The compiler does not optimize + at all",
        "A new StringBuilder is created each iteration, so intermediate Strings still accumulate",
        "Loops disable StringBuilder optimization",
        "Only StringBuffer is used inside loops",
      ],
      "A new StringBuilder is created each iteration, so intermediate Strings still accumulate",
      "The compiler wraps each iteration's + in its own new StringBuilder(...).append(...).toString() — one new StringBuilder and one new String per iteration, which is still O(n^2). Hoisting a single StringBuilder outside the loop is the correct fix."
    ),
    coding(
      "stringbuilder-coding-1",
      "Use StringBuilder to write a method `reverseWords(String sentence)` that reverses the order of words in a sentence. Example: 'Hello World Java' → 'Java World Hello'.",
      `public class ReverseWords {
    static String reverseWords(String sentence) {
        // TODO using StringBuilder
        return "";
    }
    public static void main(String[] args) {
        System.out.println(reverseWords("Hello World Java")); // Java World Hello
        System.out.println(reverseWords("one"));              // one
        System.out.println(reverseWords("a b c d"));          // d c b a
    }
}`,
      `public class ReverseWords {
    static String reverseWords(String sentence) {
        String[] words = sentence.split("\\\\s+");
        StringBuilder sb = new StringBuilder();
        for (int i = words.length - 1; i >= 0; i--) {
            sb.append(words[i]);
            if (i > 0) sb.append(" ");
        }
        return sb.toString();
    }
    public static void main(String[] args) {
        System.out.println(reverseWords("Hello World Java")); // Java World Hello
        System.out.println(reverseWords("one"));              // one
        System.out.println(reverseWords("a b c d"));          // d c b a
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 11. TOPIC_STR_COMPARISON
// ─────────────────────────────────────────────
const TOPIC_STR_COMPARISON = {
  id: "str-comparison",
  title: "String vs StringBuffer vs StringBuilder",
  courseId: "java-core",
  section: "strings",
  prev: "stringbuilder",
  next: "regex-basics",
  introduction:
    "String, StringBuffer, and StringBuilder are the three pillars of text handling in Java. Choosing the right one depends on three axes: mutability (can the content change?), thread safety (is it accessed by multiple threads?), and performance (how many modifications will be made?). Getting this choice wrong either wastes memory (immutable String in a tight loop) or introduces race conditions (StringBuilder across threads).",
  realWorldAnalogy: {
    title: "Three Types of Notepads",
    body: "String is a laminated card — once printed, permanent, safe to hand to anyone, great for reading. StringBuffer is a shared office whiteboard with a key — anyone can write on it but must unlock the room first, which takes time. StringBuilder is a personal scratch pad — fast to write on, but only one person should use it at a time or the notes get scrambled.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Comparison Table",
      explanation:
        "A side-by-side comparison of the three classes across all critical dimensions.",
      code: `/*
 ┌─────────────────┬────────────┬───────────────┬──────────────────────────────┐
 │ Feature         │ String     │ StringBuffer  │ StringBuilder                │
 ├─────────────────┼────────────┼───────────────┼──────────────────────────────┤
 │ Mutability      │ Immutable  │ Mutable       │ Mutable                      │
 │ Thread-safe     │ Yes*       │ Yes           │ No                           │
 │ Synchronization │ N/A        │ Yes (all methods)│ No                        │
 │ Performance     │ Slowest    │ Slower        │ Fastest                      │
 │                 │ for concat │ (lock overhead│ (no locking)                 │
 │ Storage         │ String pool│ Heap          │ Heap                         │
 │                 │ + Heap     │               │                              │
 │ Since           │ Java 1.0   │ Java 1.0      │ Java 1.5                     │
 │ Use case        │ Fixed text,│ Multi-thread  │ Single-thread                │
 │                 │ keys, const│ string build  │ string build                 │
 └─────────────────┴────────────┴───────────────┴──────────────────────────────┘
 * String is thread-safe because it is immutable — no synchronization needed.
*/`,
    },
    {
      step: 2,
      title: "Performance Benchmark: Loop Concatenation",
      explanation:
        "The performance gap becomes significant when building strings iteratively. String += is O(n^2). StringBuffer and StringBuilder are both O(n) amortised. StringBuilder is faster than StringBuffer for single-threaded use because it skips monitor acquisition.",
      code: `public class StringBenchmark {
    static final int N = 100_000;

    public static void main(String[] args) {

        // 1. String += — O(n^2)
        long t1 = System.nanoTime();
        String s = "";
        for (int i = 0; i < N; i++) s += "a";
        long d1 = System.nanoTime() - t1;

        // 2. StringBuffer — O(n) but synchronized
        long t2 = System.nanoTime();
        StringBuffer sf = new StringBuffer(N);
        for (int i = 0; i < N; i++) sf.append("a");
        String r2 = sf.toString();
        long d2 = System.nanoTime() - t2;

        // 3. StringBuilder — O(n), no locking
        long t3 = System.nanoTime();
        StringBuilder sb = new StringBuilder(N);
        for (int i = 0; i < N; i++) sb.append("a");
        String r3 = sb.toString();
        long d3 = System.nanoTime() - t3;

        System.out.printf("String +=     : %,d ms%n", d1 / 1_000_000);
        System.out.printf("StringBuffer  : %,d ms%n", d2 / 1_000_000);
        System.out.printf("StringBuilder : %,d ms%n", d3 / 1_000_000);
        // Typical (N=100k):
        // String +=     : ~3000 ms
        // StringBuffer  :    ~5 ms
        // StringBuilder :    ~2 ms
    }
}`,
    },
    {
      step: 3,
      title: "When to Choose Each",
      explanation:
        "Use String for constant text, map keys, method parameters, configuration values — anything read-only. Use StringBuilder when building a string in a single-threaded context: query builders, report generators, parsers, CSV writers. Use StringBuffer only when a mutable string is genuinely shared across threads — which is rare; most concurrent code uses other synchronization mechanisms.",
      code: `public class WhenToChoose {

    // Use String: method parameters, keys, constants
    static String greet(String name) {
        return "Hello, " + name + "!"; // compiler turns this into StringBuilder
    }

    // Use StringBuilder: building output in a loop
    static String buildCsv(String[][] rows) {
        StringBuilder sb = new StringBuilder();
        for (String[] row : rows) {
            sb.append(String.join(",", row)).append("\\n");
        }
        return sb.toString();
    }

    // Use StringBuffer: genuinely shared mutable log buffer (rare)
    private static final StringBuffer sharedLog = new StringBuffer();
    static void threadSafeLog(String msg) {
        sharedLog.append(msg).append("\\n"); // synchronized — safe from any thread
    }

    public static void main(String[] args) {
        System.out.println(greet("Alice"));

        String[][] data = {{"a","b","c"},{"1","2","3"}};
        System.out.println(buildCsv(data));

        threadSafeLog("Server started");
        threadSafeLog("Request received");
        System.out.println(sharedLog);
    }
}`,
    },
    {
      step: 4,
      title: "Side-by-Side Code Comparison",
      explanation:
        "The same task — building a comma-separated list — written three ways to highlight the differences.",
      code: `import java.util.List;

public class SideBySide {

    static List<String> items = List.of("apple", "banana", "cherry", "date");

    // String approach — new object on each iteration
    static String withString() {
        String result = "";
        for (String item : items) {
            if (!result.isEmpty()) result += ", ";
            result += item;
        }
        return result;
    }

    // StringBuffer approach — thread-safe, slightly slower
    static String withStringBuffer() {
        StringBuffer sb = new StringBuffer();
        for (String item : items) {
            if (sb.length() > 0) sb.append(", ");
            sb.append(item);
        }
        return sb.toString();
    }

    // StringBuilder approach — fastest, single-threaded
    static String withStringBuilder() {
        StringBuilder sb = new StringBuilder();
        for (String item : items) {
            if (sb.length() > 0) sb.append(", ");
            sb.append(item);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(withString());        // apple, banana, cherry, date
        System.out.println(withStringBuffer());  // apple, banana, cherry, date
        System.out.println(withStringBuilder()); // apple, banana, cherry, date
        // Same output; radically different performance at scale
        // Idiomatic Java would use: String.join(", ", items)
    }
}`,
    },
  ],
  keyTakeaways: [
    "String is immutable, thread-safe by design, and stored in the pool — best for fixed text.",
    "StringBuffer is mutable and synchronized — best for multi-threaded string construction.",
    "StringBuilder is mutable and unsynchronized — best for single-threaded string construction.",
    "For loop-based building: StringBuilder >> StringBuffer >> String (O(n) vs O(n^2)).",
    "When no mutation is needed, prefer String; when mutation in a single thread, prefer StringBuilder.",
  ],
  practiceQuestions: [
    mcq(
      "str-cmp-mcq-1",
      "Which class should you use to build a large string inside a single-threaded loop?",
      ["String", "StringBuffer", "StringBuilder", "CharSequence"],
      "StringBuilder",
      "StringBuilder is mutable, not synchronized (faster than StringBuffer), and is the recommended choice for single-threaded string building."
    ),
    mcq(
      "str-cmp-mcq-2",
      "Why is String considered thread-safe?",
      [
        "Its methods are synchronized",
        "It uses a ReentrantLock internally",
        "It is immutable — its content cannot change, so no race condition is possible",
        "It is stored in the string pool",
      ],
      "It is immutable — its content cannot change, so no race condition is possible",
      "Immutability is the strongest form of thread safety. If an object's state can never change, concurrent reads are always safe with no synchronization needed."
    ),
    mcq(
      "str-cmp-mcq-3",
      "StringBuffer was introduced in which Java version?",
      ["Java 1.0", "Java 1.5", "Java 1.4", "Java 8"],
      "Java 1.0",
      "StringBuffer has existed since the first version of Java. StringBuilder was added later in Java 1.5 as a faster, non-synchronized alternative."
    ),
    coding(
      "str-cmp-coding-1",
      "Write a method `buildTable(String[] headers, String[][] rows)` that uses StringBuilder to produce a simple text table. Each row separated by newlines, cells separated by ' | '.",
      `public class TextTable {
    static String buildTable(String[] headers, String[][] rows) {
        // TODO using StringBuilder
        return "";
    }
    public static void main(String[] args) {
        String[] h = {"Name", "Age", "City"};
        String[][] r = {{"Alice","30","NYC"},{"Bob","25","LA"}};
        System.out.println(buildTable(h, r));
    }
}`,
      `public class TextTable {
    static String buildTable(String[] headers, String[][] rows) {
        StringBuilder sb = new StringBuilder();
        sb.append(String.join(" | ", headers)).append("\\n");
        sb.append("-".repeat(40)).append("\\n");
        for (String[] row : rows) {
            sb.append(String.join(" | ", row)).append("\\n");
        }
        return sb.toString();
    }
    public static void main(String[] args) {
        String[] h = {"Name", "Age", "City"};
        String[][] r = {{"Alice","30","NYC"},{"Bob","25","LA"}};
        System.out.println(buildTable(h, r));
        // Name | Age | City
        // ----------------------------------------
        // Alice | 30 | NYC
        // Bob | 25 | LA
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 12. TOPIC_REGEX_BASICS
// ─────────────────────────────────────────────
const TOPIC_REGEX_BASICS = {
  id: "regex-basics",
  title: "Regular Expressions",
  courseId: "java-core",
  section: "strings",
  prev: "str-comparison",
  next: "arr-1d",
  introduction:
    "Regular expressions (regex) are patterns used to match, search, and manipulate text. Java provides the `java.util.regex` package with two key classes: `Pattern` (a compiled representation of a regex) and `Matcher` (an engine that performs match operations on input using a Pattern). Regex is essential for input validation, parsing log files, extracting data from strings, and replacing text in complex ways that simple String methods cannot handle.",
  realWorldAnalogy: {
    title: "A Stamp Checker at a Post Office",
    body: "Imagine a postal worker who checks whether addresses match a format: 'must start with a number, followed by a street name, end with a PIN code'. The worker doesn't care about the specific address — only whether it fits the pattern. That's exactly what regex does: define a pattern once (Pattern.compile), then test as many strings as you want (Matcher.matches/find).",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Pattern and Matcher — The Core API",
      explanation:
        "Pattern.compile() creates a reusable compiled pattern. Matcher.matches() checks if the entire string fits; find() searches for any occurrence anywhere in the string; group() retrieves what was matched.",
      code:
`import java.util.regex.*;

public class RegexBasics {
    public static void main(String[] args) {

        // 1. matches() — whole string must match
        System.out.println("12345".matches("\\\\d+"));      // true
        System.out.println("abc12".matches("\\\\d+"));      // false

        // 2. Pattern + Matcher — reusable and powerful
        Pattern emailPattern = Pattern.compile(
            "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\\\.[A-Za-z]{2,}$"
        );
        Matcher m = emailPattern.matcher("user@example.com");
        System.out.println(m.matches());    // true

        // 3. find() — locate pattern anywhere in the string
        Pattern p = Pattern.compile("\\\\d{3}-\\\\d{4}");  // phone segment
        Matcher finder = p.matcher("Call 123-4567 or 987-6543");
        while (finder.find()) {
            System.out.println("Found: " + finder.group());
        }
        // Found: 123-4567
        // Found: 987-6543
    }
}`,
    },
    {
      step: 2,
      title: "Common Regex Syntax",
      explanation:
        "Java regex follows standard syntax. The most-used tokens are: \\d (digit), \\w (word char), \\s (whitespace), . (any char), ^ (start), $ (end), * (0+), + (1+), ? (0 or 1), {n,m} (range), [] (character class), () (group), | (or).",
      code:
`// ── Character classes ──────────────────────────────
// \\d  = [0-9]           \\D = not digit
// \\w  = [a-zA-Z0-9_]   \\W = not word char
// \\s  = whitespace      \\S = not whitespace
// .   = any char except newline

// ── Quantifiers ─────────────────────────────────────
// *   = 0 or more      +  = 1 or more    ?  = 0 or 1
// {3} = exactly 3     {2,5} = 2 to 5    {3,} = 3+

// ── Groups and alternation ──────────────────────────
// (abc)   capturing group
// (?:abc) non-capturing group
// a|b     match 'a' or 'b'
// [aeiou] any vowel    [^aeiou] any non-vowel

// ── Practical examples ──────────────────────────────
String zipCode    = "\\\\d{5}(-\\\\d{4})?";   // 12345 or 12345-6789
String ipAddress  = "((\\\\d{1,3})\\\\.){3}\\\\d{1,3}";
String date       = "\\\\d{4}-\\\\d{2}-\\\\d{2}";   // yyyy-MM-dd

System.out.println("12345".matches(zipCode));       // true
System.out.println("12345-6789".matches(zipCode));  // true
System.out.println("2024-01-15".matches(date));     // true`,
    },
    {
      step: 3,
      title: "Replacing and Splitting with Regex",
      explanation:
        "String provides replaceAll() and split() that accept regex patterns. Matcher.replaceAll() and replaceFirst() work similarly. Use these to sanitise input, normalise whitespace, or tokenise text.",
      code:
`public class RegexOperations {
    public static void main(String[] args) {

        // replaceAll — remove all non-digits from phone
        String phone = "(+91) 98765-43210";
        String digits = phone.replaceAll("[^\\\\d]", "");
        System.out.println(digits);          // 919876543210

        // replaceAll with back-reference (\$1 refers to group 1)
        String camel = "helloWorld";
        String snake = camel.replaceAll("([A-Z])", "_\$1").toLowerCase();
        System.out.println(snake);           // hello_world

        // split with regex
        String csv = "one,  two ,three,,four";
        String[] parts = csv.split(",\\\\s*");
        for (String p : parts) System.out.println("[" + p.trim() + "]");
        // [one] [two] [three] [] [four]

        // Capturing groups — extract year, month, day
        Pattern dateP = Pattern.compile("(\\\\d{4})-(\\\\d{2})-(\\\\d{2})");
        Matcher dm = dateP.matcher("Order date: 2024-03-15");
        if (dm.find()) {
            System.out.println("Year="  + dm.group(1));  // 2024
            System.out.println("Month=" + dm.group(2));  // 03
            System.out.println("Day="   + dm.group(3));  // 15
        }
    }
}`,
    },
  ],
  keyTakeaways: [
    "Pattern.compile() compiles the regex once; reuse the Pattern object for performance",
    "matches() requires the entire string to match; find() searches for any occurrence",
    "group() returns the full match; group(n) returns the nth capturing group",
    "In Java strings, each regex backslash needs double-escaping: \\\\d means regex \\d",
    "replaceAll() and split() on String accept regex patterns directly",
    "Use non-capturing groups (?:...) when you don't need to extract the group value",
  ],
  practiceQuestions: [
    mcq(
      "regex-mcq-1",
      "Which method checks if the ENTIRE string matches a pattern?",
      ["find()", "matches()", "search()", "test()"],
      1,
      "matches() requires the full string to fit the pattern. find() only looks for a substring match anywhere in the input."
    ),
    mcq(
      "regex-mcq-2",
      "What does the regex \\\\d{3}-\\\\d{3}-\\\\d{4} match?",
      ["Any string with digits", "A US phone format like 123-456-7890", "Exactly 10 digits", "Three groups of digits separated by dashes of any length"],
      1,
      "\\\\d{3}-\\\\d{3}-\\\\d{4} matches exactly 3 digits, a dash, 3 digits, a dash, and 4 digits — the standard US phone format."
    ),
    mcq(
      "regex-mcq-3",
      "How do you write the regex for 'one or more digits' in a Java string literal?",
      ["\"\\d+\"", "\"\\\\d+\"", "\"[0-9]\"", "\"/d+/\""],
      1,
      "In a Java String literal, each backslash must be doubled: \\\\d represents the regex \\d (digit). So \\\\d+ means 'one or more digits'."
    ),
    mcq(
      "regex-mcq-4",
      "Which String method uses regex to split text into an array?",
      ["split()", "substring()", "tokenize()", "divide()"],
      0,
      "String.split(regex) splits the string around matches of the given regular expression and returns a String array."
    ),
  ],
};

// ─────────────────────────────────────────────
// EXPORT
// ─────────────────────────────────────────────
export const CORE_JAVA_PART2 = {
  "java-core::methods::method-declaration":  TOPIC_METHOD_DECLARATION,
  "java-core::methods::method-overloading":  TOPIC_METHOD_OVERLOADING,
  "java-core::methods::method-overriding":   TOPIC_METHOD_OVERRIDING,
  "java-core::methods::varargs":             TOPIC_VARARGS,
  "java-core::methods::recursion":           TOPIC_RECURSION,
  "java-core::strings::str-class":           TOPIC_STR_CLASS,
  "java-core::strings::str-immutability":    TOPIC_STR_IMMUTABILITY,
  "java-core::strings::str-methods":         TOPIC_STR_METHODS,
  "java-core::strings::stringbuffer":        TOPIC_STRINGBUFFER,
  "java-core::strings::stringbuilder":       TOPIC_STRINGBUILDER,
  "java-core::strings::str-comparison":      TOPIC_STR_COMPARISON,
};
