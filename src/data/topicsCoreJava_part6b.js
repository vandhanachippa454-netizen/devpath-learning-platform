// topicsCoreJava_part6b.js — Core Java: Memory, Important Classes, Interview Topics
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─── 1. HEAP AND STACK MEMORY ───────────────────────────────────────────────
const TOPIC_HEAP_STACK = {
  id: "heap-stack",
  title: "Heap and Stack Memory",
  courseId: "java-core",
  section: "memory",
  prev: "jdbc-resultset",
  next: "garbage-collection",
  introduction: "Java manages memory in two primary regions: the Stack (fast, thread-local, LIFO) and the Heap (shared, dynamic, garbage-collected). Understanding both is critical for writing performant code and diagnosing memory errors like StackOverflowError and OutOfMemoryError.",
  realWorldAnalogy: {
    title: "Restaurant Kitchen",
    body: "The Stack is the chef's counter — fast, temporary, only holds what is needed right now for the current task. The Heap is the walk-in fridge — large, shared by the whole kitchen, holds everything that needs to persist across multiple tasks."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Stack vs Heap Basics",
      explanation: "Each thread gets its own Stack. The stack stores method frames, local primitive variables, and object references (not the objects themselves). It operates LIFO — when a method returns its frame is popped. Overflow causes StackOverflowError (e.g., infinite recursion). The Heap is shared across all threads. All objects and arrays live on the heap. When it fills up, OutOfMemoryError is thrown.",
      code: `public class MemoryDemo {
    // 'count' is a primitive — lives on the stack frame of whichever method calls this
    static int factorial(int count) {
        if (count <= 1) return 1;
        return count * factorial(count - 1); // each call adds a new stack frame
    }

    public static void main(String[] args) {
        // 'obj' reference lives on stack; the StringBuilder object lives on heap
        StringBuilder obj = new StringBuilder("hello");

        // This will cause StackOverflowError (too many frames):
        // factorial(100_000);
    }
}`
    },
    {
      step: 2,
      title: "Memory Areas: Generations and Flags",
      explanation: "The Heap is divided into Young Generation (Eden + Survivor S0/S1) where new objects are born, and Old Generation (Tenured) where long-lived objects are promoted. Metaspace (Java 8+, replaces PermGen) stores class metadata and is off-heap. Key JVM flags: -Xms (initial heap), -Xmx (max heap), -Xss (stack size per thread), -XX:MetaspaceSize.",
      code: `// JVM startup flags example (run from command line):
// java -Xms256m -Xmx1g -Xss512k -XX:MetaspaceSize=128m MyApp

// Programmatically check heap:
public class HeapInfo {
    public static void main(String[] args) {
        Runtime rt = Runtime.getRuntime();
        long maxMB  = rt.maxMemory()   / (1024 * 1024);
        long totMB  = rt.totalMemory() / (1024 * 1024);
        long freeMB = rt.freeMemory()  / (1024 * 1024);
        System.out.printf("Max: %dMB | Total: %dMB | Free: %dMB%n",
                          maxMB, totMB, freeMB);
        // Young Gen lives inside the total heap; Metaspace is separate (off-heap)
    }
}`
    },
    {
      step: 3,
      title: "String Pool, Wrapper Objects, and Escape Analysis",
      explanation: "String literals go into the String Pool (heap, intern cache) — the same literal is reused. new String() always creates a new heap object. Primitive int lives on the stack; its wrapper Integer lives on the heap. Escape analysis is a JIT optimisation: if an object is provably thread-local and short-lived, the JIT may allocate it on the stack instead, reducing GC pressure.",
      code: `public class MemoryAnalysis {
    public static void main(String[] args) {
        // String pool — same literal reuses one heap object
        String a = "hello";
        String b = "hello";
        System.out.println(a == b);          // true  — same pool entry

        // new String() always allocates a fresh heap object
        String c = new String("hello");
        System.out.println(a == c);          // false — different heap reference
        System.out.println(a.equals(c));     // true  — same content

        // Primitives on stack; wrappers on heap
        int  primitive = 42;                 // stack
        Integer wrapper = Integer.valueOf(42); // heap (or cache for -128..127)

        // intern() adds to / retrieves from the pool
        String d = c.intern();
        System.out.println(a == d);          // true  — now same pool entry
    }
}`
    }
  ],
  keyTakeaways: [
    "Stack is per-thread and holds method frames + local primitives/references; Heap is shared and holds all objects.",
    "StackOverflowError = too many stack frames; OutOfMemoryError = heap or Metaspace exhausted.",
    "Young Gen (Eden+Survivors) → Old Gen pipeline drives GC; Metaspace holds class metadata.",
    "String literals share pool entries; new String() bypasses the pool.",
    "Escape analysis lets the JIT allocate short-lived objects on the stack to avoid GC."
  ],
  practiceQuestions: [
    mcq(
      "heap-stack-mcq1",
      "Where does a local int variable declared inside a method live?",
      ["On the heap", "In the Metaspace", "On the thread's stack", "In the string pool"],
      "On the thread's stack",
      "Local primitive variables are stored in the current method's stack frame, which is popped when the method returns."
    ),
    mcq(
      "heap-stack-mcq2",
      "Which JVM flag sets the maximum heap size?",
      ["-Xss", "-Xms", "-Xmx", "-XX:MetaspaceSize"],
      "-Xmx",
      "-Xmx specifies the maximum heap size. -Xms is the initial heap size, -Xss is the per-thread stack size, and -XX:MetaspaceSize sets the initial Metaspace size."
    ),
    coding(
      "heap-stack-coding1",
      "Write a method `memorySnapshot()` that prints the JVM's max memory, total allocated memory, and currently free memory in MB using the Runtime class.",
      `public class MemorySnapshot {
    public static void memorySnapshot() {
        // TODO: use Runtime.getRuntime() to print max, total, and free memory in MB
    }

    public static void main(String[] args) {
        memorySnapshot();
    }
}`,
      `public class MemorySnapshot {
    public static void memorySnapshot() {
        Runtime rt = Runtime.getRuntime();
        long mb = 1024L * 1024;
        System.out.printf("Max Memory   : %d MB%n", rt.maxMemory()   / mb);
        System.out.printf("Total Memory : %d MB%n", rt.totalMemory() / mb);
        System.out.printf("Free Memory  : %d MB%n", rt.freeMemory()  / mb);
    }

    public static void main(String[] args) {
        memorySnapshot();
    }
}`
    )
  ]
};

// ─── 2. GARBAGE COLLECTION ──────────────────────────────────────────────────
const TOPIC_GARBAGE_COLLECTION = {
  id: "garbage-collection",
  title: "Garbage Collection",
  courseId: "java-core",
  section: "memory",
  prev: "heap-stack",
  next: "finalize-method",
  introduction: "Java's Garbage Collector automatically reclaims heap memory occupied by objects that are no longer reachable, freeing developers from manual memory management. Understanding GC roots, reference types, and collector algorithms helps you tune applications for throughput or low latency.",
  realWorldAnalogy: {
    title: "City Waste Management",
    body: "GC trucks (collectors) drive through the city (heap) on a schedule. They only pick up items (objects) that nobody owns anymore (unreachable). Items with weak ties to the community are collected sooner; items with strong ties (strong references) stay until they are truly abandoned."
  },
  conceptSteps: [
    {
      step: 1,
      title: "GC Roots, Mark, Sweep, and Compaction",
      explanation: "GC starts from GC roots — things always considered live: local variables on any thread's stack, static fields, active JNI references. The mark phase traverses the object graph from roots and marks every reachable object. The sweep phase reclaims memory from unmarked (unreachable) objects. Compaction moves surviving objects together to eliminate fragmentation.",
      code: `public class GCRootsDemo {
    // Static field — a GC root; this object is always reachable
    static Object staticRef = new Object();

    public static void main(String[] args) {
        Object local = new Object();  // local var on stack — GC root while in scope

        local = null;  // object previously pointed to is now unreachable → eligible for GC

        // Suggest GC (JVM may or may not comply immediately)
        System.gc();

        // staticRef object remains alive — reachable via static field (GC root)
        System.out.println("Static ref still alive: " + staticRef);
    }
}`
    },
    {
      step: 2,
      title: "Reference Types: Strong, Soft, Weak, Phantom",
      explanation: "Java provides four reference strengths. Strong (default assignment) — object never collected while reference exists. Soft (SoftReference) — collected only when JVM is about to throw OOM; good for caches. Weak (WeakReference) — collected on next GC cycle; used in WeakHashMap for canonical maps. Phantom (PhantomReference) — enqueued after finalization, before memory reclaim; used for cleanup actions.",
      code: `import java.lang.ref.*;

public class ReferenceTypesDemo {
    public static void main(String[] args) throws InterruptedException {
        // Strong reference — not collected while 'strong' variable exists
        Object strong = new Object();

        // Soft reference — survives GC unless JVM needs the memory
        SoftReference<byte[]> soft = new SoftReference<>(new byte[1024]);

        // Weak reference — collected on next minor GC
        WeakReference<Object> weak = new WeakReference<>(new Object());

        System.gc();
        Thread.sleep(100);
        System.out.println("Weak ref after GC: " + weak.get()); // likely null

        // WeakHashMap: entries auto-removed when key is GC'd
        java.util.WeakHashMap<Object, String> cache = new java.util.WeakHashMap<>();
        Object key = new Object();
        cache.put(key, "value");
        key = null;
        System.gc();
        Thread.sleep(100);
        System.out.println("Cache size after GC: " + cache.size()); // likely 0
    }
}`
    },
    {
      step: 3,
      title: "GC Algorithms: Serial, Parallel, G1, ZGC",
      explanation: "Serial GC — single-threaded, stop-the-world; for small apps. Parallel/Throughput GC — multi-threaded mark+sweep; maximises throughput. G1 GC (default from Java 9) — divides heap into equal-sized regions, mixed collections, predictable pause targets via -XX:MaxGCPauseMillis. ZGC and Shenandoah — concurrent collectors with sub-millisecond pauses, suitable for large heaps.",
      code: `// Select GC algorithm via JVM flags:
// Serial:           -XX:+UseSerialGC
// Parallel:         -XX:+UseParallelGC
// G1 (default ≥9):  -XX:+UseG1GC   -XX:MaxGCPauseMillis=200
// ZGC:              -XX:+UseZGC
// Shenandoah:       -XX:+UseShenandoahGC

// Enable GC logging for analysis:
// -Xlog:gc*:file=gc.log:time,uptime:filecount=5,filesize=20m

public class GCAlgoDemo {
    public static void main(String[] args) {
        // Allocate short-lived objects to trigger Young GC (minor GC)
        for (int i = 0; i < 1_000_000; i++) {
            String s = "temp-" + i; // most die in Eden — cheap to collect with G1
        }
        // Long-lived object — will eventually be promoted to Old Gen
        byte[] longLived = new byte[10 * 1024 * 1024]; // 10 MB
        System.out.println("Done — check gc.log for GC events");
    }
}`
    }
  ],
  keyTakeaways: [
    "GC roots (stack locals, static fields, JNI) anchor the reachability graph; unreachable objects are collected.",
    "Strong > Soft > Weak > Phantom in collection eagerness; choose by caching/cleanup needs.",
    "WeakHashMap automatically removes entries when keys are GC'd — ideal for metadata caches.",
    "G1 GC is the default since Java 9; tune with -XX:MaxGCPauseMillis for latency-sensitive apps.",
    "ZGC/Shenandoah offer sub-millisecond pauses for large-heap applications."
  ],
  practiceQuestions: [
    mcq(
      "gc-mcq1",
      "Which reference type is collected only when the JVM is about to throw OutOfMemoryError?",
      ["WeakReference", "PhantomReference", "SoftReference", "StrongReference"],
      "SoftReference",
      "SoftReference objects are kept as long as there is enough memory. The JVM clears them before throwing OOM, making them ideal for memory-sensitive caches."
    ),
    mcq(
      "gc-mcq2",
      "Which GC algorithm is the default in Java 9 and later?",
      ["Serial GC", "Parallel GC", "G1 GC", "ZGC"],
      "G1 GC",
      "G1 (Garbage-First) became the default GC in Java 9. It uses a region-based heap and targets predictable pause times."
    ),
    coding(
      "gc-coding1",
      "Demonstrate weak references: create a `WeakReference<String>`, null the original string, call `System.gc()`, and print whether the weak reference is still available.",
      `import java.lang.ref.WeakReference;

public class WeakRefDemo {
    public static void main(String[] args) throws InterruptedException {
        // TODO: create a String, wrap it in WeakReference, null the original,
        //       call System.gc(), sleep briefly, then print weak.get()
    }
}`,
      `import java.lang.ref.WeakReference;

public class WeakRefDemo {
    public static void main(String[] args) throws InterruptedException {
        String str = new String("I am weakly held"); // new String avoids pool
        WeakReference<String> weak = new WeakReference<>(str);

        System.out.println("Before null: " + weak.get());

        str = null;          // remove strong reference
        System.gc();         // suggest GC
        Thread.sleep(200);   // give GC time to run

        System.out.println("After GC: " + weak.get()); // likely null
    }
}`
    )
  ]
};

// ─── 3. FINALIZE METHOD ─────────────────────────────────────────────────────
const TOPIC_FINALIZE_METHOD = {
  id: "finalize-method",
  title: "finalize Method",
  courseId: "java-core",
  section: "memory",
  prev: "garbage-collection",
  next: "object-class",
  introduction: "Object.finalize() was Java's original hook for cleanup before garbage collection. Due to severe reliability and performance problems it was deprecated in Java 9 and removed in Java 18. Modern Java uses try-with-resources, the Cleaner API, and shutdown hooks instead.",
  realWorldAnalogy: {
    title: "Last Will",
    body: "finalize() is like a last will — it may eventually be executed, but you cannot count on when or even whether it will run. For anything important (closing a bank account, releasing a file lock) you need a guaranteed, timely process, not a will that might sit in probate for years."
  },
  conceptSteps: [
    {
      step: 1,
      title: "What finalize() Does and Why It Is Unreliable",
      explanation: "The GC calls finalize() on an object before reclaiming its memory — but only if a finalizer is registered, and with no guarantee about timing. The method may never run if the JVM exits first, or may run long after the object became unreachable. It was deprecated in Java 9 (with a warning) and fully removed in Java 18.",
      code: `// Pre-Java-9 pattern — DO NOT use in new code
public class OldResource {
    private boolean closed = false;

    public void close() {
        closed = true;
        System.out.println("Resource closed properly");
    }

    @Override
    @Deprecated // deprecated since Java 9
    protected void finalize() throws Throwable {
        try {
            if (!closed) {
                System.out.println("finalize() closing leaked resource — unreliable!");
                close();
            }
        } finally {
            super.finalize();
        }
    }
    // Problems:
    // 1. Timing: may run seconds or never after object becomes unreachable
    // 2. Performance: objects with finalizers need two GC cycles to collect
    // 3. Resurrection: finalize() can make object reachable again (one time)
}`
    },
    {
      step: 2,
      title: "Problems and the AutoCloseable Replacement",
      explanation: "Three main problems with finalize(): (1) Object resurrection — finalize() can store 'this' in a static field, making the object reachable again; the JVM only calls finalize() once per object. (2) GC pause — finalizable objects require an extra GC cycle, increasing pause times. (3) Non-deterministic order — you cannot rely on finalizers running in any specific order. The correct replacement is implementing AutoCloseable and using try-with-resources.",
      code: `// CORRECT modern pattern — implement AutoCloseable
public class ModernResource implements AutoCloseable {
    private final String name;
    private boolean closed = false;

    public ModernResource(String name) {
        this.name = name;
        System.out.println(name + " opened");
    }

    public void doWork() {
        if (closed) throw new IllegalStateException("Resource already closed");
        System.out.println(name + " doing work");
    }

    @Override
    public void close() {
        if (!closed) {
            closed = true;
            System.out.println(name + " closed");
        }
    }
}

class Demo {
    public static void main(String[] args) {
        // try-with-resources guarantees close() is called — even on exception
        try (ModernResource r = new ModernResource("DB Connection")) {
            r.doWork();
        } // r.close() called here automatically
        // Multiple resources: closed in reverse order of declaration
    }
}`
    },
    {
      step: 3,
      title: "Modern Alternatives: Cleaner, PhantomReference, Shutdown Hooks",
      explanation: "Java 9 introduced java.lang.ref.Cleaner as a safe replacement for finalizers — it runs cleanup actions in a dedicated daemon thread without risking resurrection. PhantomReference + ReferenceQueue provides the lowest-level post-finalization hook. Shutdown hooks (Runtime.addShutdownHook) handle JVM-level cleanup on normal exit.",
      code: `import java.lang.ref.Cleaner;

public class CleanerDemo implements AutoCloseable {
    private static final Cleaner CLEANER = Cleaner.create();

    // State must be a separate object (cannot hold ref to outer class)
    private static class CleanAction implements Runnable {
        private final String resourceName;
        CleanAction(String name) { this.resourceName = name; }

        @Override
        public void run() {
            // Called by Cleaner thread when outer object is GC-eligible
            System.out.println("Cleaner: releasing " + resourceName);
        }
    }

    private final Cleaner.Cleanable cleanable;

    public CleanerDemo(String name) {
        // Register cleanup action — does NOT prevent GC (no strong ref back)
        this.cleanable = CLEANER.register(this, new CleanAction(name));
    }

    @Override
    public void close() {
        cleanable.clean(); // deterministic cleanup via explicit close()
    }

    // Shutdown hook example — runs on System.exit() or Ctrl+C (not kill -9)
    static {
        Runtime.getRuntime().addShutdownHook(new Thread(() ->
            System.out.println("JVM shutting down — flush logs, close pools")));
    }
}`
    }
  ],
  keyTakeaways: [
    "finalize() is deprecated (Java 9) and removed (Java 18) — never use it in new code.",
    "Objects with finalizers take two GC cycles to collect, hurting throughput.",
    "Object resurrection (storing 'this' in finalize()) is a dangerous anti-pattern.",
    "Implement AutoCloseable + try-with-resources for deterministic resource cleanup.",
    "Use java.lang.ref.Cleaner (Java 9+) as a safe safety-net when AutoCloseable is impractical."
  ],
  practiceQuestions: [
    mcq(
      "finalize-mcq1",
      "When was Object.finalize() fully removed from Java?",
      ["Java 9", "Java 11", "Java 17", "Java 18"],
      "Java 18",
      "finalize() was deprecated in Java 9 and removed (throws UnsupportedOperationException) in Java 18 (JEP 421)."
    ),
    mcq(
      "finalize-mcq2",
      "Which modern Java feature guarantees a resource's close() method is called even if an exception is thrown?",
      ["finalize()", "Cleaner API", "try-with-resources", "shutdown hook"],
      "try-with-resources",
      "try-with-resources (introduced in Java 7) calls close() on AutoCloseable resources in reverse declaration order, even when exceptions occur."
    ),
    coding(
      "finalize-coding1",
      "Implement a `DatabaseConnection` class that implements `AutoCloseable`. The constructor should print 'Connection opened', `query()` should print 'Executing query', and `close()` should print 'Connection closed'. Demonstrate using it in a try-with-resources block.",
      `public class DatabaseConnection implements AutoCloseable {
    // TODO: implement constructor, query(), and close()

    public static void main(String[] args) {
        // TODO: use try-with-resources to open, query, and auto-close
    }
}`,
      `public class DatabaseConnection implements AutoCloseable {
    private final String url;
    private boolean closed = false;

    public DatabaseConnection(String url) {
        this.url = url;
        System.out.println("Connection opened: " + url);
    }

    public void query(String sql) {
        if (closed) throw new IllegalStateException("Connection is closed");
        System.out.println("Executing query: " + sql);
    }

    @Override
    public void close() {
        if (!closed) {
            closed = true;
            System.out.println("Connection closed: " + url);
        }
    }

    public static void main(String[] args) {
        try (DatabaseConnection conn = new DatabaseConnection("jdbc:h2:mem:test")) {
            conn.query("SELECT * FROM users");
            conn.query("SELECT count(*) FROM orders");
        } // close() called automatically here
        System.out.println("After try block — connection is closed");
    }
}`
    )
  ]
};

// ─── 4. OBJECT CLASS ────────────────────────────────────────────────────────
const TOPIC_OBJECT_CLASS = {
  id: "object-class",
  title: "Object Class",
  courseId: "java-core",
  section: "important-classes",
  prev: "finalize-method",
  next: "math-class",
  introduction: "java.lang.Object is the root of the Java class hierarchy — every class implicitly extends it. Its methods (equals, hashCode, toString, clone, getClass, wait/notify) underpin Java's collection framework, threading model, and object identity system. Correctly overriding equals and hashCode is one of the most common sources of bugs.",
  realWorldAnalogy: {
    title: "ID Card",
    body: "Every Java object has an ID card. The card shows identity (== compares whether two variables point to the same card), a description (toString — the text on the card), and a classification (getClass — the type of card). equals() compares the content of the card, not whether they are literally the same physical card."
  },
  conceptSteps: [
    {
      step: 1,
      title: "equals() Contract and Overriding",
      explanation: "The default equals() uses == (reference equality). Override it to compare logical content. The contract: reflexive (a.equals(a) is true), symmetric (a.equals(b) iff b.equals(a)), transitive, consistent across calls, and a.equals(null) must return false. Always override hashCode whenever you override equals.",
      code: `import java.util.Objects;

public class Point {
    private final int x;
    private final int y;

    public Point(int x, int y) { this.x = x; this.y = y; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;           // reflexive + fast path
        if (!(o instanceof Point)) return false; // null-safe type check
        Point other = (Point) o;
        return this.x == other.x && this.y == other.y;
    }

    @Override
    public int hashCode() {
        return Objects.hash(x, y); // must be consistent with equals
    }

    @Override
    public String toString() {
        return "Point(" + x + ", " + y + ")";
    }
}

class Test {
    public static void main(String[] args) {
        Point p1 = new Point(1, 2);
        Point p2 = new Point(1, 2);
        System.out.println(p1 == p2);       // false — different references
        System.out.println(p1.equals(p2));  // true  — same content
        System.out.println(p1.hashCode() == p2.hashCode()); // true — contract
    }
}`
    },
    {
      step: 2,
      title: "hashCode() Contract and Best Practices",
      explanation: "The hashCode contract: (1) equal objects MUST return equal hash codes; (2) unequal objects SHOULD return different hash codes (not required, but collisions hurt HashMap performance). The classic recipe uses a prime multiplier: result = 31 * result + field.hashCode(). Objects.hash() is a convenient one-liner. The default toString() returns ClassName@hexHashCode — always override for meaningful logging.",
      code: `import java.util.Objects;

public class Employee {
    private String id;
    private String name;
    private int department;

    public Employee(String id, String name, int department) {
        this.id = id; this.name = name; this.department = department;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Employee)) return false;
        Employee e = (Employee) o;
        return department == e.department
            && Objects.equals(id, e.id)
            && Objects.equals(name, e.name);
    }

    // Classic 31* recipe (what Objects.hash() does internally):
    @Override
    public int hashCode() {
        int result = 17;                            // non-zero start
        result = 31 * result + Objects.hashCode(id);
        result = 31 * result + Objects.hashCode(name);
        result = 31 * result + department;
        return result;
        // Shorthand: return Objects.hash(id, name, department);
    }

    @Override
    public String toString() {
        return "Employee{id='" + id + "', name='" + name
             + "', dept=" + department + "}";
    }
}`
    },
    {
      step: 3,
      title: "clone(), getClass(), and wait/notify",
      explanation: "clone() performs a shallow copy; override with Cloneable to expose it publicly. For deep copy, use copy constructors or serialisation instead. getClass() returns the runtime Class object — used for reflection. wait(), notify(), notifyAll() are low-level thread coordination methods that MUST be called inside a synchronized block on the same object used as the monitor.",
      code: `public class ShallowDeepClone implements Cloneable {
    int value;
    int[] data; // mutable field — shallow copy shares the array

    public ShallowDeepClone(int value, int[] data) {
        this.value = value;
        this.data = data;
    }

    // Shallow clone — data array is shared with original
    @Override
    public ShallowDeepClone clone() throws CloneNotSupportedException {
        return (ShallowDeepClone) super.clone();
    }

    // Deep copy via copy constructor (preferred over clone)
    public ShallowDeepClone deepCopy() {
        return new ShallowDeepClone(value, data.clone()); // array.clone() is safe
    }
}

class WaitNotifyDemo {
    private static final Object LOCK = new Object();
    private static boolean ready = false;

    public static void main(String[] args) throws InterruptedException {
        Thread consumer = new Thread(() -> {
            synchronized (LOCK) {
                while (!ready) {
                    try { LOCK.wait(); } catch (InterruptedException e) { return; }
                }
                System.out.println("Consumer: data is ready, class=" + LOCK.getClass().getSimpleName());
            }
        });
        consumer.start();
        Thread.sleep(100);
        synchronized (LOCK) { ready = true; LOCK.notify(); }
        consumer.join();
    }
}`
    }
  ],
  keyTakeaways: [
    "Override equals() with all five contract properties; always override hashCode() alongside it.",
    "Objects.hash() is a convenient, null-safe way to implement hashCode().",
    "Equal objects must have equal hash codes — violating this breaks HashMap and HashSet.",
    "Prefer copy constructors over clone() for deep copies.",
    "wait()/notify()/notifyAll() must be called inside a synchronized block on the monitor object."
  ],
  practiceQuestions: [
    mcq(
      "object-class-mcq1",
      "What happens if you override equals() but not hashCode() in a class used as a HashMap key?",
      [
        "Compilation error",
        "equals() is ignored by HashMap",
        "Two equal objects may land in different buckets, breaking HashMap lookup",
        "HashMap automatically generates hashCode"
      ],
      "Two equal objects may land in different buckets, breaking HashMap lookup",
      "HashMap first uses hashCode() to find the bucket, then equals() to find the key. If equal objects have different hash codes they go to different buckets, so the key is never found."
    ),
    mcq(
      "object-class-mcq2",
      "Which statement about Object.clone() is correct?",
      [
        "It always performs a deep copy of all fields",
        "It can be called on any object without implementing any interface",
        "It performs a shallow copy; mutable reference fields are shared with the original",
        "It calls the constructor of the object being cloned"
      ],
      "It performs a shallow copy; mutable reference fields are shared with the original",
      "super.clone() copies primitive values and reference addresses. Mutable objects pointed to by those references are NOT duplicated, so original and clone share them."
    ),
    coding(
      "object-class-coding1",
      "Create a `Book` class with fields `isbn` (String) and `title` (String). Override `equals()` (based on isbn only), `hashCode()` (based on isbn only), and `toString()`. Demonstrate that two Book objects with the same isbn are considered equal and produce the same hash code.",
      `import java.util.Objects;

public class Book {
    private String isbn;
    private String title;

    // TODO: constructor, equals (isbn only), hashCode (isbn only), toString

    public static void main(String[] args) {
        // TODO: demonstrate equals and hashCode contract
    }
}`,
      `import java.util.Objects;

public class Book {
    private String isbn;
    private String title;

    public Book(String isbn, String title) {
        this.isbn  = isbn;
        this.title = title;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Book)) return false;
        return Objects.equals(isbn, ((Book) o).isbn);
    }

    @Override
    public int hashCode() {
        return Objects.hash(isbn);
    }

    @Override
    public String toString() {
        return "Book{isbn='" + isbn + "', title='" + title + "'}";
    }

    public static void main(String[] args) {
        Book b1 = new Book("978-0-13-468599-1", "Effective Java");
        Book b2 = new Book("978-0-13-468599-1", "Effective Java (3rd Ed)");
        System.out.println(b1.equals(b2));             // true  — same isbn
        System.out.println(b1.hashCode() == b2.hashCode()); // true
        System.out.println(b1);                        // Book{isbn='978-0-13-468599-1', title='Effective Java'}
    }
}`
    )
  ]
};

// ─── 5. MATH CLASS ──────────────────────────────────────────────────────────
const TOPIC_MATH_CLASS = {
  id: "math-class",
  title: "Math Class",
  courseId: "java-core",
  section: "important-classes",
  prev: "object-class",
  next: "system-class",
  introduction: "java.lang.Math is a final utility class with static methods covering trigonometry, rounding, exponentiation, logarithms, and more, plus the constants Math.PI and Math.E. For exact decimal arithmetic (finance) use BigDecimal; for arbitrary-precision integers use BigInteger.",
  realWorldAnalogy: {
    title: "Scientific Calculator",
    body: "Math class is the scientific calculator built into every Java program. You never need to create one — just press the button (call the static method) and get your result instantly."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Core Math Methods and Constants",
      explanation: "All Math methods are static. Commonly used: abs, min, max, pow, sqrt, cbrt, floor, ceil, round, log (natural), log10, exp. Math.PI and Math.E are double constants. Math.floor rounds toward negative infinity; Math.ceil toward positive infinity; Math.round is floor(x + 0.5).",
      code: `public class MathMethodsDemo {
    public static void main(String[] args) {
        System.out.println(Math.abs(-42));         // 42
        System.out.println(Math.min(10, 20));      // 10
        System.out.println(Math.max(10, 20));      // 20
        System.out.println(Math.pow(2, 10));       // 1024.0
        System.out.println(Math.sqrt(144));        // 12.0
        System.out.println(Math.cbrt(27));         // 3.0
        System.out.println(Math.floor(3.7));       // 3.0
        System.out.println(Math.ceil(3.2));        // 4.0
        System.out.println(Math.round(3.5));       // 4
        System.out.println(Math.log(Math.E));      // 1.0
        System.out.println(Math.log10(1000));      // 3.0
        System.out.println(Math.PI);               // 3.141592653589793
        System.out.println(Math.hypot(3, 4));      // 5.0
    }
}`
    },
    {
      step: 2,
      title: "Random Number Generation",
      explanation: "Math.random() returns a double in [0.0, 1.0). To get an integer in [min, max]: min + (int)(Math.random() * (max - min + 1)). java.util.Random is more flexible. java.security.SecureRandom uses a cryptographically strong algorithm — required for passwords, tokens, and security keys.",
      code: `import java.util.Random;
import java.security.SecureRandom;

public class RandomDemo {
    public static void main(String[] args) {
        // Math.random()
        double d = Math.random();                 // [0.0, 1.0)
        int roll = 1 + (int)(Math.random() * 6); // dice [1,6]

        // java.util.Random — seedable for reproducible tests
        Random rng = new Random(42);
        System.out.println(rng.nextInt(100));     // [0, 99]

        // ThreadLocalRandom — faster in multithreaded context
        int val = java.util.concurrent.ThreadLocalRandom.current().nextInt(1, 101);

        // SecureRandom — cryptographically random, use for tokens/passwords
        SecureRandom secure = new SecureRandom();
        byte[] token = new byte[32];
        secure.nextBytes(token);
        System.out.println("Token length: " + token.length);
    }
}`
    },
    {
      step: 3,
      title: "BigDecimal and BigInteger for Exact Arithmetic",
      explanation: "Floating-point types cannot represent 0.1 exactly — never use them for money. BigDecimal provides exact decimal arithmetic. Always construct from String. Use setScale and RoundingMode for rounding. BigInteger handles integers larger than Long.MAX_VALUE.",
      code: `import java.math.*;

public class PrecisionDemo {
    public static void main(String[] args) {
        // Floating-point trap
        System.out.println(0.1 + 0.2);                     // 0.30000000000000004

        // BigDecimal — String constructor for exactness
        BigDecimal price  = new BigDecimal("19.99");
        BigDecimal tax    = new BigDecimal("0.08");
        BigDecimal taxAmt = price.multiply(tax).setScale(2, RoundingMode.HALF_UP);
        System.out.println("Tax: "   + taxAmt);            // 1.60
        System.out.println("Total: " + price.add(taxAmt)); // 21.59

        // compareTo vs equals (scale matters)
        BigDecimal a = new BigDecimal("1.0");
        BigDecimal b = new BigDecimal("1.00");
        System.out.println(a.equals(b));          // false — different scale
        System.out.println(a.compareTo(b) == 0);  // true  — same value

        // BigInteger — arbitrary precision
        BigInteger fact = BigInteger.ONE;
        for (int i = 2; i <= 20; i++)
            fact = fact.multiply(BigInteger.valueOf(i));
        System.out.println("20! = " + fact);
    }
}`
    }
  ],
  keyTakeaways: [
    "All Math methods are static — no instantiation needed.",
    "Math.floor rounds toward negative infinity; Math.ceil toward positive infinity.",
    "Use SecureRandom for cryptographic purposes; ThreadLocalRandom for high-throughput multithreaded code.",
    "Never use double/float for monetary calculations — use BigDecimal with String constructor.",
    "Use BigDecimal.compareTo() instead of equals() when scale may differ."
  ],
  practiceQuestions: [
    mcq(
      "math-class-mcq1",
      "What is the result of Math.floor(-2.3)?",
      ["-2.0", "-3.0", "-2.3", "2.0"],
      "-3.0",
      "Math.floor() returns the largest double <= the argument. For -2.3 that is -3.0 (rounds toward negative infinity)."
    ),
    mcq(
      "math-class-mcq2",
      "Which is the correct way to create a BigDecimal representing 0.1 exactly?",
      ["new BigDecimal(0.1)", "new BigDecimal(\"0.1\")", "BigDecimal.valueOf(0.1d)", "Math.toBigDecimal(0.1)"],
      "new BigDecimal(\"0.1\")",
      "new BigDecimal(0.1) converts the imprecise double 0.1. new BigDecimal(\"0.1\") parses the string exactly."
    ),
    coding(
      "math-class-coding1",
      "Write a method `circleStats(double radius)` that prints the area and circumference of a circle rounded to 2 decimal places using Math.PI and BigDecimal.",
      `import java.math.*;
public class CircleStats {
    public static void circleStats(double radius) {
        // TODO: compute area = PI*r^2 and circumference = 2*PI*r, round to 2dp
    }
    public static void main(String[] args) { circleStats(5.0); }
}`,
      `import java.math.*;
public class CircleStats {
    public static void circleStats(double radius) {
        BigDecimal area = new BigDecimal(Math.PI * Math.pow(radius, 2))
                              .setScale(2, RoundingMode.HALF_UP);
        BigDecimal circ = new BigDecimal(2 * Math.PI * radius)
                              .setScale(2, RoundingMode.HALF_UP);
        System.out.println("Area: " + area);          // 78.54
        System.out.println("Circumference: " + circ); // 31.42
    }
    public static void main(String[] args) { circleStats(5.0); }
}`
    )
  ]
};

// ─── 6. SYSTEM CLASS ────────────────────────────────────────────────────────
const TOPIC_SYSTEM_CLASS = {
  id: "system-class",
  title: "System Class",
  courseId: "java-core",
  section: "important-classes",
  prev: "math-class",
  next: "runtime-class",
  introduction: "java.lang.System is a final utility class providing access to standard I/O streams, precise timing, fast array copying, environment variables, system properties, and JVM control. All members are static.",
  realWorldAnalogy: {
    title: "Control Panel of the JVM",
    body: "System is the main control panel: switches for I/O (in/out/err), a clock for timing, a conveyor belt for fast copying (arraycopy), notice boards for environment variables and properties, and an emergency stop button (exit)."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Standard Streams and Timing",
      explanation: "System.out, System.in, System.err are the standard streams. setOut/setIn/setErr redirect them at runtime (useful for testing). System.currentTimeMillis() returns wall-clock epoch millis. System.nanoTime() is a high-resolution monotonic counter — use it for benchmarking elapsed time, never for absolute timestamps.",
      code: `import java.io.*;
public class SystemStreamsDemo {
    public static void main(String[] args) throws Exception {
        long start   = System.nanoTime();
        long sum = 0;
        for (int i = 0; i < 1_000_000; i++) sum += i;
        long elapsed = System.nanoTime() - start;
        System.out.printf("Sum=%d in %,d ns (%.3f ms)%n", sum, elapsed, elapsed/1_000_000.0);

        System.out.println("Epoch ms: " + System.currentTimeMillis());

        // Redirect System.out for testing
        PrintStream original = System.out;
        try (PrintStream file = new PrintStream("output.txt")) {
            System.setOut(file);
            System.out.println("Goes to file");
        }
        System.setOut(original);
        System.out.println("Back to console");
    }
}`
    },
    {
      step: 2,
      title: "arraycopy, Environment Variables, System Properties",
      explanation: "System.arraycopy is the fastest array copy — native implementation. Signature: arraycopy(src, srcPos, dest, destPos, length). System.getenv(name) reads OS environment variables. System.getProperty(key) reads JVM properties set via -D flags or built-ins (java.version, os.name, user.dir).",
      code: `public class SystemUtilsDemo {
    public static void main(String[] args) {
        // arraycopy — fastest array copy
        int[] src  = {1, 2, 3, 4, 5};
        int[] dest = new int[5];
        System.arraycopy(src, 1, dest, 0, 3);  // src[1..3] -> dest[0..2]
        // dest = [2, 3, 4, 0, 0]

        // Environment variables
        System.out.println("JAVA_HOME: " + System.getenv("JAVA_HOME"));

        // System properties
        System.out.println("Java: "    + System.getProperty("java.version"));
        System.out.println("OS: "      + System.getProperty("os.name"));
        System.out.println("User dir: " + System.getProperty("user.dir"));
        System.out.println("Line sep length: " + System.lineSeparator().length());
    }
}`
    },
    {
      step: 3,
      title: "System.exit, gc, and identityHashCode",
      explanation: "System.exit(status) terminates the JVM — 0 = normal, non-zero = error — and triggers all registered shutdown hooks. System.gc() and System.runFinalization() are hints the JVM may ignore. System.identityHashCode(obj) returns the original Object hashCode even if the class overrides hashCode().",
      code: `public class SystemControlDemo {
    public static void main(String[] args) {
        // identityHashCode — always the original Object identity hash
        String s1 = new String("hello");
        String s2 = new String("hello");
        System.out.println(s1.hashCode() == s2.hashCode());          // true (content)
        System.out.println(System.identityHashCode(s1) ==
                           System.identityHashCode(s2));              // false (identity)

        // Register shutdown hook then exit
        Runtime.getRuntime().addShutdownHook(
            new Thread(() -> System.out.println("Shutdown hook ran")));
        System.exit(0);
    }
}`
    }
  ],
  keyTakeaways: [
    "Use System.nanoTime() for benchmarking; System.currentTimeMillis() for timestamps.",
    "System.arraycopy() is the fastest array copy — prefer it over loops.",
    "getenv() reads OS environment; getProperty() reads JVM -D properties.",
    "System.exit(0) triggers shutdown hooks then terminates; non-zero signals error.",
    "System.identityHashCode() always returns the original Object identity hash."
  ],
  practiceQuestions: [
    mcq(
      "system-class-mcq1",
      "Which method should you use to accurately measure elapsed time of a code block?",
      ["System.currentTimeMillis()", "System.nanoTime()", "new Date().getTime()", "System.getProperty(\"time\")"],
      "System.nanoTime()",
      "System.nanoTime() is monotonic and high-resolution, unaffected by system clock changes. currentTimeMillis() can jump if the system clock is adjusted."
    ),
    mcq(
      "system-class-mcq2",
      "What does System.arraycopy(src, 2, dest, 0, 3) do?",
      [
        "Copies dest[0..2] to src[2..4]",
        "Copies src[0..2] to dest[2..4]",
        "Copies src[2..4] to dest[0..2]",
        "Copies the entire src array starting at index 2"
      ],
      "Copies src[2..4] to dest[0..2]",
      "Signature is arraycopy(src, srcPos, dest, destPos, length). Copies 3 elements starting at src[2] into dest starting at dest[0]."
    ),
    coding(
      "system-class-coding1",
      "Write a `benchmark(Runnable task, String label)` method that measures and prints how long (in ms) the task takes using System.nanoTime().",
      `public class Benchmark {
    public static void benchmark(Runnable task, String label) {
        // TODO: time the task using nanoTime and print elapsed ms
    }
    public static void main(String[] args) {
        benchmark(() -> { long s=0; for(int i=0;i<1_000_000;i++) s+=i; }, "Sum 1M");
    }
}`,
      `public class Benchmark {
    public static void benchmark(Runnable task, String label) {
        long start = System.nanoTime();
        task.run();
        long elapsed = System.nanoTime() - start;
        System.out.printf("[%s] took %.3f ms%n", label, elapsed / 1_000_000.0);
    }
    public static void main(String[] args) {
        benchmark(() -> { long s=0; for(int i=0;i<1_000_000;i++) s+=i; }, "Sum 1M");
    }
}`
    )
  ]
};

// ─── 7. RUNTIME CLASS ───────────────────────────────────────────────────────
const TOPIC_RUNTIME_CLASS = {
  id: "runtime-class",
  title: "Runtime Class",
  courseId: "java-core",
  section: "important-classes",
  prev: "system-class",
  next: "date-time-api",
  introduction: "java.lang.Runtime provides a singleton interface to the JVM runtime environment: CPU core count, memory statistics, OS process execution, and shutdown hooks. Java 9 added Runtime.version() for version introspection.",
  realWorldAnalogy: {
    title: "Building Superintendent",
    body: "Runtime is the building superintendent — knows how many rooms (processors) the building has, total floor space (maxMemory), how much is occupied (usedMemory), can send workers outside (exec), and knows what to do when closing up for the night (shutdown hooks)."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Singleton Access and Memory Monitoring",
      explanation: "Runtime follows the Singleton pattern — Runtime.getRuntime() returns the one JVM instance. availableProcessors() returns logical CPU count. totalMemory() is currently allocated heap; freeMemory() is free within that allocation; maxMemory() is the -Xmx ceiling. Used memory = totalMemory() - freeMemory().",
      code: `public class RuntimeMonitor {
    public static void main(String[] args) {
        Runtime rt = Runtime.getRuntime();
        System.out.println("CPUs: " + rt.availableProcessors());

        long mb = 1024L * 1024;
        System.out.printf("Max:   %4d MB%n", rt.maxMemory()   / mb);
        System.out.printf("Total: %4d MB%n", rt.totalMemory() / mb);
        System.out.printf("Free:  %4d MB%n", rt.freeMemory()  / mb);
        System.out.printf("Used:  %4d MB%n", (rt.totalMemory() - rt.freeMemory()) / mb);
    }
}`
    },
    {
      step: 2,
      title: "Executing OS Commands — exec() and ProcessBuilder",
      explanation: "Runtime.exec(command) launches an OS process returning a Process. You must read stdout/stderr or the process may deadlock on a full pipe buffer. ProcessBuilder (Java 5+) is the modern alternative — supports working directory, environment, and stream redirection more cleanly.",
      code: `import java.io.*;
public class ProcessDemo {
    public static void main(String[] args) throws Exception {
        // Modern ProcessBuilder (preferred)
        ProcessBuilder pb = new ProcessBuilder("java", "-version");
        pb.redirectErrorStream(true);  // merge stderr into stdout
        Process p = pb.start();
        try (BufferedReader r = new BufferedReader(
                new InputStreamReader(p.getInputStream()))) {
            r.lines().forEach(System.out::println);
        }
        System.out.println("Exit: " + p.waitFor());

        // Legacy Runtime.exec() — must consume streams to avoid deadlock
        Process p2 = Runtime.getRuntime().exec("java -version");
        new BufferedReader(new InputStreamReader(p2.getErrorStream()))
            .lines().forEach(System.out::println);
        p2.waitFor();
    }
}`
    },
    {
      step: 3,
      title: "Shutdown Hooks and Runtime Version",
      explanation: "addShutdownHook(Thread) registers a thread run when JVM exits normally (System.exit, last non-daemon thread, SIGTERM/Ctrl+C). Does NOT run on SIGKILL or power failure. Multiple hooks run concurrently in undefined order. Runtime.version() (Java 9+) gives a structured version object.",
      code: `public class ShutdownHookDemo {
    public static void main(String[] args) {
        Runtime rt = Runtime.getRuntime();

        rt.addShutdownHook(new Thread(
            () -> System.out.println("[Hook 1] Flushing logs..."), "log-flusher"));
        rt.addShutdownHook(new Thread(
            () -> System.out.println("[Hook 2] Closing DB pool..."), "db-closer"));

        // Java 9+ version info
        Runtime.Version v = Runtime.version();
        System.out.println("Java version: " + v);
        System.out.println("Major feature: " + v.feature()); // e.g. 17

        System.out.println("Exiting...");
        // Both hooks run before JVM terminates
    }
}`
    }
  ],
  keyTakeaways: [
    "Runtime is a singleton — access via Runtime.getRuntime().",
    "availableProcessors() is the right way to size thread pools to the machine.",
    "Always consume process stdout/stderr to avoid deadlock with exec().",
    "ProcessBuilder is preferred over Runtime.exec() for new code.",
    "Shutdown hooks run on normal JVM exit but NOT on kill -9 or power loss."
  ],
  practiceQuestions: [
    mcq(
      "runtime-class-mcq1",
      "What does Runtime.getRuntime().availableProcessors() return?",
      [
        "The number of physical CPU cores",
        "The number of logical processors available to the JVM",
        "The number of threads currently running",
        "The JVM's thread pool size"
      ],
      "The number of logical processors available to the JVM",
      "availableProcessors() returns logical processors (including hyper-threads) visible to the JVM. It is commonly used to size thread pools."
    ),
    mcq(
      "runtime-class-mcq2",
      "When does a JVM shutdown hook NOT run?",
      [
        "When System.exit(0) is called",
        "When the last non-daemon thread finishes",
        "When the process is killed with SIGKILL (kill -9)",
        "When Ctrl+C is pressed"
      ],
      "When the process is killed with SIGKILL (kill -9)",
      "SIGKILL forcefully kills the process at OS level, bypassing all JVM hooks. Normal termination (exit(), end of main, SIGTERM, Ctrl+C) triggers hooks."
    ),
    coding(
      "runtime-class-coding1",
      "Register a shutdown hook that prints 'Cleanup complete' and the current thread name, then call System.exit(0) to trigger it.",
      `public class ShutdownHookExample {
    public static void main(String[] args) {
        // TODO: register hook, then System.exit(0)
    }
}`,
      `public class ShutdownHookExample {
    public static void main(String[] args) {
        Runtime.getRuntime().addShutdownHook(new Thread(() ->
            System.out.println("Cleanup complete on: "
                + Thread.currentThread().getName()), "my-hook"));
        System.out.println("Exiting...");
        System.exit(0);
    }
}`
    )
  ]
};

// ─── 8. DATE AND TIME API ───────────────────────────────────────────────────
const TOPIC_DATE_TIME_API = {
  id: "date-time-api",
  title: "Date and Time API",
  courseId: "java-core",
  section: "important-classes",
  prev: "runtime-class",
  next: "iv-str-vs-builder",
  introduction: "The legacy java.util.Date and Calendar API is mutable, not thread-safe, and confusing (months 0-indexed, years offset by 1900). Java 8 introduced java.time — an immutable, fluent, comprehensive date/time library inspired by Joda-Time.",
  realWorldAnalogy: {
    title: "New Passport System",
    body: "The old system (java.util.Date) issued passports with ambiguous fields and no clear timezone. The new system (java.time) issues clear, standardised, tamper-proof documents: LocalDate for domestic use (no timezone), ZonedDateTime for international travel, and Instant for the exact moment stamped on a server."
  },
  conceptSteps: [
    {
      step: 1,
      title: "LocalDate, LocalTime, LocalDateTime",
      explanation: "These three immutable classes cover date-only, time-only, and combined date+time without timezone information. All manipulation methods return new instances. Use them for business dates, store hours, and local calendars where timezone is irrelevant.",
      code: `import java.time.*;
public class LocalDateTimeDemo {
    public static void main(String[] args) {
        LocalDate today    = LocalDate.now();
        LocalDate birthday = LocalDate.of(1990, Month.JUNE, 15);
        LocalDate nextWeek = today.plusDays(7);     // immutable — returns new instance

        LocalTime alarm = LocalTime.of(7, 30);
        System.out.println("Alarm: " + alarm);
        System.out.println("Is alarm past? " + alarm.isBefore(LocalTime.now()));

        LocalDateTime meeting = LocalDateTime.of(today, LocalTime.of(14, 0));
        System.out.println("Meeting: " + meeting); // e.g. 2025-05-18T14:00
        System.out.println("Day: " + today.getDayOfWeek()); // MONDAY etc.
    }
}`
    },
    {
      step: 2,
      title: "ZonedDateTime, Instant, Period, and Duration",
      explanation: "ZonedDateTime attaches a ZoneId to a datetime — essential for global apps. Instant is epoch seconds (machine timestamp). Period measures calendar gaps (years/months/days). Duration measures time gaps (hours/minutes/seconds/nanos).",
      code: `import java.time.*;
public class ZonedInstantDemo {
    public static void main(String[] args) {
        ZonedDateTime ny    = ZonedDateTime.now(ZoneId.of("America/New_York"));
        ZonedDateTime tokyo = ny.withZoneSameInstant(ZoneId.of("Asia/Tokyo"));
        System.out.println("NY: " + ny);
        System.out.println("Tokyo: " + tokyo);

        Instant now = Instant.now();
        System.out.println("Epoch sec: " + now.getEpochSecond());

        Period p = Period.between(LocalDate.of(2020,1,1), LocalDate.of(2025,5,18));
        System.out.printf("%dy %dm %dd%n", p.getYears(), p.getMonths(), p.getDays());

        Duration dur = Duration.between(LocalTime.of(9,0), LocalTime.of(17,30));
        System.out.println(dur.toHours() + "h " + dur.toMinutesPart() + "m");
    }
}`
    },
    {
      step: 3,
      title: "DateTimeFormatter and Legacy Migration",
      explanation: "DateTimeFormatter formats and parses dates. It is immutable and thread-safe — declare as a static constant. Use predefined formatters (ISO_LOCAL_DATE) or custom patterns. To migrate: Date.toInstant().atZone(ZoneId.systemDefault()).toLocalDate().",
      code: `import java.time.*;
import java.time.format.*;
import java.util.Date;
public class FormatterMigrationDemo {
    private static final DateTimeFormatter FMT =
        DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm");

    public static void main(String[] args) {
        LocalDateTime now = LocalDateTime.now();
        System.out.println(now.format(FMT));  // 18-05-2025 14:30

        LocalDateTime parsed = LocalDateTime.parse("25-12-2025 10:00", FMT);
        System.out.println("Parsed: " + parsed);

        // Legacy Date -> LocalDate migration
        LocalDate local = new Date().toInstant()
            .atZone(ZoneId.systemDefault()).toLocalDate();
        System.out.println("Migrated: " + local);
    }
}`
    }
  ],
  keyTakeaways: [
    "java.time classes are immutable and thread-safe — safe to share and cache.",
    "LocalDate/LocalTime/LocalDateTime have no timezone; use ZonedDateTime for global apps.",
    "Instant is the machine timestamp; ZonedDateTime is the human-readable form.",
    "Period = calendar gap; Duration = clock gap.",
    "DateTimeFormatter is thread-safe — declare as static final."
  ],
  practiceQuestions: [
    mcq(
      "date-time-mcq1",
      "Which class represents a meeting at '2025-12-25 10:00' in the 'Europe/London' timezone?",
      ["LocalDateTime", "LocalDate", "ZonedDateTime", "Instant"],
      "ZonedDateTime",
      "ZonedDateTime combines date, time, and ZoneId. LocalDateTime has no timezone; Instant is a machine timestamp."
    ),
    mcq(
      "date-time-mcq2",
      "What is the difference between Period and Duration?",
      [
        "Period is nanosecond precision; Duration is milliseconds",
        "Period uses calendar units (years/months/days); Duration uses time units (seconds/nanos)",
        "They are identical",
        "Period is mutable; Duration is immutable"
      ],
      "Period uses calendar units (years/months/days); Duration uses time units (seconds/nanos)",
      "Period.between(date1, date2) gives years, months, days. Duration.between(time1, time2) gives seconds and nanoseconds."
    ),
    coding(
      "date-time-coding1",
      "Write a method `daysUntilNewYear()` that returns the number of days from today to January 1 of the next year using java.time.",
      `import java.time.*;
import java.time.temporal.ChronoUnit;
public class NewYearCountdown {
    public static long daysUntilNewYear() {
        // TODO
        return 0;
    }
    public static void main(String[] args) {
        System.out.println("Days until New Year: " + daysUntilNewYear());
    }
}`,
      `import java.time.*;
import java.time.temporal.ChronoUnit;
public class NewYearCountdown {
    public static long daysUntilNewYear() {
        LocalDate today = LocalDate.now();
        LocalDate newYear = LocalDate.of(today.getYear() + 1, 1, 1);
        return ChronoUnit.DAYS.between(today, newYear);
    }
    public static void main(String[] args) {
        System.out.println("Days until New Year: " + daysUntilNewYear());
    }
}`
    )
  ]
};


// ─── 9. STRING VS STRINGBUFFER VS STRINGBUILDER ─────────────────────────────
const TOPIC_IV_STR_VS_BUILDER = {
  id: "iv-str-vs-builder",
  title: "String vs StringBuffer vs StringBuilder",
  courseId: "java-core",
  section: "interview-topics",
  prev: "date-time-api",
  next: "iv-list-vs-linked",
  introduction: "One of the most common Java interview topics. String is immutable; StringBuffer and StringBuilder are mutable. Knowing when to use each — and why String immutability is a design choice, not a limitation — demonstrates deep Java understanding.",
  realWorldAnalogy: {
    title: "Writing on Paper vs Whiteboard",
    body: "String is writing on paper — once written you cannot erase; you must use a new sheet for changes. StringBuffer and StringBuilder are whiteboards — you can erase and rewrite freely. A synchronized whiteboard (StringBuffer) is for shared conference rooms; an unsynchronised one (StringBuilder) is for your personal desk."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Q: Why is String Immutable?",
      explanation: "String immutability provides: (1) Security — class names, DB URLs, passwords passed as Strings cannot be altered mid-flight. (2) Thread safety — immutable objects need no synchronization. (3) hashCode caching — String caches its hash so HashMap lookups are fast. (4) String pool sharing — multiple references can safely share one object. The original String is never changed by any operation.",
      code: `public class StringImmutableDemo {
    public static void main(String[] args) {
        String s = "hello";
        String t = s.toUpperCase();   // returns a NEW String; 's' unchanged
        System.out.println(s);        // hello  — original unmodified
        System.out.println(t);        // HELLO

        // String pool: same literal reuses one object
        String a = "java";
        String b = "java";
        System.out.println(a == b);   // true — same pool entry

        // Security: passing s to a method cannot alter the caller's variable
        changeAttempt(s);
        System.out.println(s);        // still "hello"
    }

    static void changeAttempt(String str) {
        str = str + " world"; // only changes local variable, not caller's reference
    }
}`
    },
    {
      step: 2,
      title: "Q: StringBuffer vs StringBuilder?",
      explanation: "Both are mutable character sequences. StringBuffer is synchronized — all methods are thread-safe but carry locking overhead. StringBuilder is not synchronized — faster for single-threaded use. The Java compiler automatically replaces String concatenation in loops with StringBuilder (since Java 9 with String concatenation intrinsics). For explicit loop building, use StringBuilder explicitly.",
      code: `public class MutableStringDemo {
    public static void main(String[] args) {
        // StringBuilder — single-threaded (preferred)
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 5; i++) {
            sb.append("item").append(i);
            if (i < 4) sb.append(",");
        }
        System.out.println(sb);            // item0,item1,item2,item3,item4

        sb.insert(0, "[").append("]");     // insert and append
        sb.reverse();                       // in-place reverse
        System.out.println(sb.length());   // length

        // StringBuffer — thread-safe (use only if shared across threads)
        StringBuffer tsb = new StringBuffer();
        tsb.append("thread").append("-safe");
        System.out.println(tsb);           // thread-safe

        // Benchmark: String += 10,000 times is O(n^2); StringBuilder is O(n)
        long t1 = System.nanoTime();
        String str = "";
        for (int i = 0; i < 10_000; i++) str += i;
        System.out.println("String+= ms: " + (System.nanoTime()-t1)/1_000_000);

        long t2 = System.nanoTime();
        StringBuilder sbx = new StringBuilder();
        for (int i = 0; i < 10_000; i++) sbx.append(i);
        System.out.println("StringBuilder ms: " + (System.nanoTime()-t2)/1_000_000);
    }
}`
    },
    {
      step: 3,
      title: "Q: When Do You Use Each?",
      explanation: "Decision tree: Is the value constant or shared as a key/password? → String. Is it built in a single thread? → StringBuilder. Is it built by multiple threads? → StringBuffer. Real-world example: building a CSV row from columns.",
      code: `public class WhenToUseDemo {
    // String — immutable key, safe to share, pool-able
    static final String APP_NAME = "DevPath";

    // StringBuilder — build CSV in single thread (most common)
    static String buildCsvRow(String[] cols) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < cols.length; i++) {
            sb.append(cols[i]);
            if (i < cols.length - 1) sb.append(',');
        }
        return sb.toString();
    }

    // StringBuffer — shared buffer accumulated by multiple threads
    static StringBuffer sharedLog = new StringBuffer();

    public static void main(String[] args) throws InterruptedException {
        String[] row = {"Alice", "30", "Engineering"};
        System.out.println(buildCsvRow(row));  // Alice,30,Engineering

        // Multi-thread safe appending
        Thread t1 = new Thread(() -> sharedLog.append("[T1-start]"));
        Thread t2 = new Thread(() -> sharedLog.append("[T2-start]"));
        t1.start(); t2.start(); t1.join(); t2.join();
        System.out.println(sharedLog); // both entries present, order varies
    }
}`
    }
  ],
  keyTakeaways: [
    "String immutability provides security, thread-safety, hash caching, and pool sharing.",
    "String concatenation in loops creates O(n^2) intermediate objects — use StringBuilder.",
    "StringBuffer is thread-safe (synchronized); StringBuilder is not — use StringBuilder by default.",
    "The Java compiler uses StringBuilder internally for simple + concatenation.",
    "Decision: String for constants/keys, StringBuilder for single-thread building, StringBuffer for multi-thread."
  ],
  practiceQuestions: [
    mcq(
      "iv-str-vs-builder-mcq1",
      "Which class should you use to build a large String efficiently in a single-threaded method?",
      ["String with +=", "StringBuffer", "StringBuilder", "StringJoiner only"],
      "StringBuilder",
      "StringBuilder is unsynchronized and fastest for single-threaded string building. String += creates a new object each iteration (O(n^2) total). StringBuffer adds unnecessary locking overhead."
    ),
    mcq(
      "iv-str-vs-builder-mcq2",
      "Why does String cache its hashCode?",
      [
        "To save memory in the string pool",
        "So HashMap/HashSet lookups on String keys avoid recomputing the hash each time",
        "To make equals() faster",
        "Because String implements Comparable"
      ],
      "So HashMap/HashSet lookups on String keys avoid recomputing the hash each time",
      "String computes hashCode on first call and caches it in a private field. Subsequent calls return the cached value, making String an efficient HashMap key."
    ),
    coding(
      "iv-str-vs-builder-coding1",
      "Write a method `joinWords(String[] words, String delimiter)` that joins an array of words with the given delimiter using StringBuilder (not String.join).",
      `public class WordJoiner {
    public static String joinWords(String[] words, String delimiter) {
        // TODO: use StringBuilder to join words with delimiter
        return "";
    }
    public static void main(String[] args) {
        System.out.println(joinWords(new String[]{"Java","is","fast"}, "-"));
    }
}`,
      `public class WordJoiner {
    public static String joinWords(String[] words, String delimiter) {
        if (words == null || words.length == 0) return "";
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < words.length; i++) {
            sb.append(words[i]);
            if (i < words.length - 1) sb.append(delimiter);
        }
        return sb.toString();
    }
    public static void main(String[] args) {
        System.out.println(joinWords(new String[]{"Java","is","fast"}, "-")); // Java-is-fast
    }
}`
    )
  ]
};

// ─── 10. ARRAYLIST VS LINKEDLIST ────────────────────────────────────────────
const TOPIC_IV_LIST_VS_LINKED = {
  id: "iv-list-vs-linked",
  title: "ArrayList vs LinkedList",
  courseId: "java-core",
  section: "interview-topics",
  prev: "iv-str-vs-builder",
  next: "iv-hashmap-internal",
  introduction: "ArrayList and LinkedList both implement List but have dramatically different internal structures and performance characteristics. Understanding the trade-offs is a staple of Java collections interviews.",
  realWorldAnalogy: {
    title: "Notebook vs Chain of Sticky Notes",
    body: "ArrayList is a notebook — pages are numbered, you jump to any page in one step (O(1) access), but inserting a page in the middle means shifting everything after it. LinkedList is a chain of sticky notes — each note has an arrow to the next; you can insert or remove a note anywhere by just re-linking arrows, but to find note #100 you must follow all 99 arrows first."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Internal Structure and Random Access",
      explanation: "ArrayList uses an Object[] array internally, doubling capacity when full. get(index) is O(1) — direct array index. LinkedList uses doubly-linked nodes, each holding data + prev pointer + next pointer. get(index) is O(n) — must traverse from head or tail. For read-heavy workloads ArrayList wins decisively.",
      code: `import java.util.*;
public class ListStructureDemo {
    public static void main(String[] args) {
        List<Integer> al = new ArrayList<>();
        List<Integer> ll = new LinkedList<>();
        for (int i = 0; i < 100_000; i++) { al.add(i); ll.add(i); }

        // O(1) vs O(n) random access
        long t1 = System.nanoTime();
        int v1 = al.get(99_999);   // O(1) direct array index
        System.out.println("ArrayList get: " + (System.nanoTime()-t1) + "ns, val=" + v1);

        long t2 = System.nanoTime();
        int v2 = ll.get(99_999);   // O(n) — traverses from head or tail
        System.out.println("LinkedList get: " + (System.nanoTime()-t2) + "ns, val=" + v2);
        // ArrayList is dramatically faster for random access
    }
}`
    },
    {
      step: 2,
      title: "Insert and Delete at Middle vs Ends",
      explanation: "ArrayList insert/delete at middle: O(n) to shift elements. LinkedList insert/delete at middle: O(n) to find + O(1) to re-link — same asymptotic but different constant factor. Insert/delete at ends: LinkedList O(1) for both head and tail (via first/last pointers); ArrayList O(1) amortized at tail (may resize), O(n) at head.",
      code: `import java.util.*;
public class ListInsertDeleteDemo {
    public static void main(String[] args) {
        List<Integer> al = new ArrayList<>(Arrays.asList(1,2,3,4,5));
        List<Integer> ll = new LinkedList<>(Arrays.asList(1,2,3,4,5));

        // Insert at middle — both O(n) overall, but different operations
        al.add(2, 99);    // shifts elements [3,4,5] right by one — array copy
        ll.add(2, 99);    // traverse to node 2, re-link — no array shift

        // Insert/remove at head — LinkedList wins
        ((LinkedList<Integer>) ll).addFirst(0);   // O(1)
        al.add(0, 0);                              // O(n) — shifts everything

        // Insert at tail — ArrayList amortized O(1), LinkedList O(1)
        al.add(100);
        ((LinkedList<Integer>) ll).addLast(100);

        System.out.println("ArrayList: " + al);
        System.out.println("LinkedList: " + ll);
    }
}`
    },
    {
      step: 3,
      title: "Memory Usage and When to Choose Each",
      explanation: "LinkedList uses more memory: each node has 2 reference fields (prev, next) plus the data reference. For Integer elements: ~48 bytes per node vs ~4-8 bytes in ArrayList. Rule of thumb: use ArrayList for almost everything (CPU cache-friendly, less overhead). Use LinkedList as a Deque (queue/stack via addFirst/pollFirst) when you need O(1) head/tail operations.",
      code: `import java.util.*;
public class ListChoiceDemo {
    public static void main(String[] args) {
        // RARE good use of LinkedList — as a Deque for head/tail O(1) ops
        Deque<String> queue = new LinkedList<>();
        queue.addLast("task1");   // enqueue O(1)
        queue.addLast("task2");
        queue.addLast("task3");
        System.out.println(queue.pollFirst()); // dequeue O(1) → task1

        // Use ArrayDeque instead — even better (no null-allowing overhead)
        Deque<String> better = new ArrayDeque<>();
        better.offerLast("task1");
        better.offerLast("task2");
        System.out.println(better.pollFirst()); // task1

        // ArrayList — most list use cases
        List<String> names = new ArrayList<>();
        names.add("Alice"); names.add("Bob"); names.add("Charlie");
        System.out.println(names.get(1));   // Bob — O(1)
        names.sort(Comparator.naturalOrder());
        System.out.println(names);          // [Alice, Bob, Charlie]
    }
}`
    }
  ],
  keyTakeaways: [
    "ArrayList: O(1) random access, O(n) insert/delete at middle, backed by array.",
    "LinkedList: O(n) random access, O(1) insert/delete at head/tail, doubly-linked nodes.",
    "LinkedList uses ~6x more memory per element than ArrayList due to node overhead.",
    "Prefer ArrayList for general use — better cache locality and lower overhead.",
    "Use ArrayDeque (not LinkedList) when you need an efficient double-ended queue."
  ],
  practiceQuestions: [
    mcq(
      "iv-list-vs-linked-mcq1",
      "What is the time complexity of get(index) for LinkedList?",
      ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      "O(n)",
      "LinkedList must traverse from the head (or tail) to the requested index, making get(index) O(n). ArrayList uses direct array indexing, giving O(1)."
    ),
    mcq(
      "iv-list-vs-linked-mcq2",
      "Which is generally preferred for use as a double-ended queue?",
      ["LinkedList", "ArrayList", "ArrayDeque", "PriorityQueue"],
      "ArrayDeque",
      "ArrayDeque is backed by a resizable array and is faster than LinkedList for queue operations because it avoids node allocation overhead and has better CPU cache locality."
    ),
    coding(
      "iv-list-vs-linked-coding1",
      "Implement a simple task queue using LinkedList as a Deque: enqueue three tasks, then dequeue and print them in FIFO order.",
      `import java.util.*;
public class TaskQueue {
    public static void main(String[] args) {
        // TODO: use LinkedList as Deque, enqueue task1/task2/task3, dequeue all in FIFO order
    }
}`,
      `import java.util.*;
public class TaskQueue {
    public static void main(String[] args) {
        Deque<String> queue = new LinkedList<>();
        queue.addLast("task1");
        queue.addLast("task2");
        queue.addLast("task3");
        while (!queue.isEmpty()) {
            System.out.println("Processing: " + queue.pollFirst());
        }
        // Output: task1, task2, task3 (FIFO)
    }
}`
    )
  ]
};

// ─── 11. HASHMAP INTERNAL WORKING ───────────────────────────────────────────
const TOPIC_IV_HASHMAP_INTERNAL = {
  id: "iv-hashmap-internal",
  title: "HashMap Internal Working",
  courseId: "java-core",
  section: "interview-topics",
  prev: "iv-list-vs-linked",
  next: "iv-exceptions",
  introduction: "HashMap internals are among the most-asked Java interview questions. Understanding bucket arrays, hash collision handling, treeification (Java 8), and rehashing demonstrates senior-level collections knowledge.",
  realWorldAnalogy: {
    title: "Library Filing System",
    body: "HashMap is a library with numbered shelves (buckets). Each book (entry) is assigned a shelf number from its ISBN (hash). If two books land on the same shelf (collision), they form a stack (linked list) — or if the shelf gets too crowded, the library reorganizes it into a sorted tree for faster lookup."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Bucket Array, Hash Function, and Index Calculation",
      explanation: "HashMap internally maintains a Node<K,V>[] table (array of buckets), default size 16. When you put(key, value): hash = key.hashCode() spread with a bit-mixing function; index = hash & (capacity-1) (fast modulo for power-of-2 sizes). Each bucket holds a linked list of entries that hash to the same index.",
      code: `// Simplified internal structure illustration
import java.util.*;
public class HashMapInternals {
    public static void main(String[] args) {
        // HashMap<K,V> internally: Node<K,V>[] table = new Node[16];
        // Node fields: int hash; K key; V value; Node<K,V> next;

        HashMap<String, Integer> map = new HashMap<>();
        map.put("apple",  1);   // hash("apple")  & 15  -> bucket index
        map.put("banana", 2);   // hash("banana") & 15  -> bucket index
        map.put("cherry", 3);

        // When two keys hash to same bucket — collision handled as linked list
        // (Java 7 and early Java 8)
        System.out.println(map.get("banana")); // 2

        // Index calculation (conceptual):
        // int h = key.hashCode();
        // h = h ^ (h >>> 16);   // spread high bits to low (hash mixing)
        // int index = h & (table.length - 1); // fast modulo, works for power-of-2

        // Print all entries
        map.forEach((k,v) -> System.out.println(k + " -> " + v));
    }
}`
    },
    {
      step: 2,
      title: "Collision Handling: Linked List → Red-Black Tree (Java 8)",
      explanation: "Java 7: collisions form a simple linked list per bucket — worst case O(n) for get/put. Java 8 improvement: when a bucket's linked list reaches 8 entries AND total map size >= 64, the list is treeified into a Red-Black tree — reducing worst case to O(log n). When the tree shrinks to 6 entries, it is converted back to a linked list.",
      code: `import java.util.*;
public class CollisionDemo {
    // Adversarial keys: all hash to the same bucket
    // (contrived; in practice rare with good hashCode)
    static class BadHash {
        final int id;
        BadHash(int id) { this.id = id; }

        @Override public int hashCode() { return 1; } // always same bucket!

        @Override public boolean equals(Object o) {
            return o instanceof BadHash && ((BadHash)o).id == id;
        }
    }

    public static void main(String[] args) {
        HashMap<BadHash, String> map = new HashMap<>();
        // Add 9 entries to same bucket — triggers treeify in Java 8
        for (int i = 0; i < 9; i++) map.put(new BadHash(i), "val" + i);

        // Java 8: bucket 1 is now a Red-Black Tree — lookup is O(log 9) not O(9)
        System.out.println("Size: " + map.size());

        // Real-world: good hashCode distributes evenly — O(1) average
        HashMap<String, Integer> good = new HashMap<>();
        good.put("a", 1); good.put("b", 2);
        System.out.println(good.get("a")); // O(1) average
    }
}`
    },
    {
      step: 3,
      title: "Rehashing, LoadFactor, and HashMap vs ConcurrentHashMap",
      explanation: "Rehashing triggers when size > capacity * loadFactor (default 0.75 * 16 = 12 entries). New capacity = 2x old. loadFactor 0.75 balances time (fewer collisions at lower load) vs space (less wasted capacity). HashMap allows one null key (stored at index 0) and null values. ConcurrentHashMap does not allow null keys or values and uses segment/bucket-level locking (Java 8: CAS + synchronized per bucket).",
      code: `import java.util.*;
import java.util.concurrent.*;
public class RehashingDemo {
    public static void main(String[] args) {
        // HashMap: initial capacity 16, load factor 0.75 -> rehash at entry 13
        HashMap<Integer, String> map = new HashMap<>(16, 0.75f);
        for (int i = 0; i < 20; i++) map.put(i, "v" + i);
        // Rehashing happened at entry 13: capacity doubled to 32
        System.out.println("Size: " + map.size()); // 20

        // null key — stored at bucket 0
        map.put(null, "null-value");
        System.out.println(map.get(null)); // null-value

        // ConcurrentHashMap — thread-safe, no null keys/values
        ConcurrentHashMap<String, Integer> chm = new ConcurrentHashMap<>();
        chm.put("a", 1);
        // chm.put(null, 2); // NullPointerException!
        chm.putIfAbsent("a", 99);         // atomic check-then-put
        System.out.println(chm.get("a")); // 1 — not overwritten

        // Pre-sizing to avoid rehashing (know expected size)
        int expected = 1000;
        HashMap<String, String> preSized = new HashMap<>((int)(expected / 0.75) + 1);
    }
}`
    }
  ],
  keyTakeaways: [
    "HashMap uses array of buckets; index = hash(key) & (capacity-1).",
    "Java 8: buckets treeify to Red-Black tree when size >= 8 (reducing O(n) to O(log n)).",
    "Rehashing triggers at size > capacity * loadFactor (default 12 for initial capacity 16).",
    "HashMap allows one null key; ConcurrentHashMap does not allow null keys or values.",
    "Pre-size HashMap when expected entry count is known to avoid rehashing overhead."
  ],
  practiceQuestions: [
    mcq(
      "iv-hashmap-internal-mcq1",
      "At what bucket size does Java 8 HashMap convert a linked list bucket to a Red-Black tree?",
      ["4", "6", "8", "16"],
      "8",
      "Java 8 treeifies a bucket when it reaches 8 entries AND the overall map size is at least 64. This reduces worst-case bucket lookup from O(n) to O(log n)."
    ),
    mcq(
      "iv-hashmap-internal-mcq2",
      "What triggers rehashing in a HashMap with default settings?",
      [
        "When any bucket has more than 2 entries",
        "When map size exceeds capacity * loadFactor (12 for default 16-bucket map)",
        "When a null key is added",
        "After every 16 put() calls regardless of size"
      ],
      "When map size exceeds capacity * loadFactor (12 for default 16-bucket map)",
      "Default capacity is 16, default load factor is 0.75, so rehashing triggers when size exceeds 12. The capacity doubles to 32 and all entries are redistributed."
    ),
    coding(
      "iv-hashmap-internal-coding1",
      "Write a method `wordFrequency(String sentence)` that returns a Map<String, Integer> counting how many times each word appears in the sentence.",
      `import java.util.*;
public class WordFrequency {
    public static Map<String, Integer> wordFrequency(String sentence) {
        // TODO: split by spaces and count each word
        return null;
    }
    public static void main(String[] args) {
        System.out.println(wordFrequency("the cat sat on the mat the cat"));
    }
}`,
      `import java.util.*;
public class WordFrequency {
    public static Map<String, Integer> wordFrequency(String sentence) {
        Map<String, Integer> freq = new HashMap<>();
        for (String word : sentence.split("\\s+")) {
            freq.merge(word, 1, Integer::sum);
        }
        return freq;
    }
    public static void main(String[] args) {
        System.out.println(wordFrequency("the cat sat on the mat the cat"));
        // {the=3, cat=2, sat=1, on=1, mat=1}
    }
}`
    )
  ]
};

// ─── 12. EXCEPTION HANDLING CONCEPTS ────────────────────────────────────────
const TOPIC_IV_EXCEPTIONS = {
  id: "iv-exceptions",
  title: "Exception Handling Concepts",
  courseId: "java-core",
  section: "interview-topics",
  prev: "iv-hashmap-internal",
  next: "iv-thread-runnable",
  introduction: "Exception handling interviews test whether you understand the full hierarchy, compiler rules, runtime behaviour, and design principles — not just try/catch syntax.",
  realWorldAnalogy: {
    title: "Error Reporting System",
    body: "Checked exceptions are like required incident reports — the system forces you to file them. Unchecked exceptions are like programming mistakes that should not happen in a correct system. Errors are like building structural failures — report them to management but you probably cannot fix them."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Checked vs Unchecked vs Error",
      explanation: "Checked exceptions (subclasses of Exception but not RuntimeException) — the compiler forces you to either catch or declare them with throws. Examples: IOException, SQLException, ClassNotFoundException. Unchecked exceptions (subclasses of RuntimeException) — not enforced by the compiler; represent programming errors. Examples: NullPointerException, ArrayIndexOutOfBoundsException, ClassCastException. Errors (subclasses of Error) — JVM-level problems; generally do not catch. Examples: OutOfMemoryError, StackOverflowError.",
      code: `import java.io.*;
public class ExceptionHierarchyDemo {
    // Checked: compiler requires you handle or declare
    static void readFile(String path) throws IOException {
        try (BufferedReader br = new BufferedReader(new FileReader(path))) {
            System.out.println(br.readLine());
        }
        // IOException is checked — must be caught or declared
    }

    // Unchecked: no compiler enforcement
    static int divide(int a, int b) {
        return a / b; // throws ArithmeticException (unchecked) if b==0
    }

    public static void main(String[] args) {
        // Catching checked exception
        try {
            readFile("data.txt");
        } catch (IOException e) {
            System.out.println("IO error: " + e.getMessage());
        }

        // Catching unchecked (optional but sometimes needed)
        try {
            divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Division error: " + e.getMessage());
        }

        // Error — generally don't catch OOM
        // Throwable hierarchy: Throwable -> Error | Exception -> RuntimeException
    }
}`
    },
    {
      step: 2,
      title: "finally vs return, try-with-resources, and Suppressed Exceptions",
      explanation: "finally always runs after try/catch — even if try has a return statement. Exception: System.exit() or JVM crash. If both try and finally have return statements, finally's return wins and the try's return (or exception) is silently discarded. try-with-resources (AutoCloseable) closes resources in reverse declaration order; exceptions thrown in close() are suppressed (accessible via getSuppressed()).",
      code: `public class FinallyDemo {
    static int trickyReturn() {
        try {
            return 1;           // prepared to return 1
        } finally {
            return 2;           // overrides try's return — returns 2!
        }
    }

    static void suppressedExample() throws Exception {
        try (AutoCloseable r1 = () -> { throw new Exception("close-r1"); };
             AutoCloseable r2 = () -> { throw new Exception("close-r2"); }) {
            throw new Exception("body");
        } catch (Exception e) {
            System.out.println("Primary: " + e.getMessage()); // body
            for (Throwable s : e.getSuppressed())
                System.out.println("Suppressed: " + s.getMessage()); // close-r2, close-r1
        }
    }

    public static void main(String[] args) throws Exception {
        System.out.println(trickyReturn());  // 2 — finally wins
        suppressedExample();
    }
}`
    },
    {
      step: 3,
      title: "Custom Exceptions and Exception Chaining",
      explanation: "Create custom exceptions when callers need to differentiate domain-specific errors. Checked custom exception: extend Exception (forces handling). Unchecked: extend RuntimeException (use for programmer errors or when callers cannot recover). Exception chaining preserves the root cause with new RuntimeException('context', originalCause) — always chain when re-throwing.",
      code: `// Checked custom exception — caller must handle
class InsufficientFundsException extends Exception {
    private final double amount;
    InsufficientFundsException(double amount) {
        super("Insufficient funds: need " + amount + " more");
        this.amount = amount;
    }
    double getAmount() { return amount; }
}

// Unchecked custom exception — for programming/data errors
class InvalidAccountException extends RuntimeException {
    InvalidAccountException(String accountId) {
        super("Account not found: " + accountId);
    }
}

class BankService {
    void withdraw(String id, double amount) throws InsufficientFundsException {
        if (id == null || id.isEmpty()) throw new InvalidAccountException(id); // unchecked
        if (amount > 1000) throw new InsufficientFundsException(amount - 1000);
    }

    void processPayment(String id, double amount) {
        try {
            withdraw(id, amount);
        } catch (InsufficientFundsException e) {
            // Exception chaining — preserve root cause
            throw new RuntimeException("Payment processing failed for " + id, e);
        }
    }
}

class ExceptionChainingDemo {
    public static void main(String[] args) {
        try {
            new BankService().processPayment("ACC001", 2000);
        } catch (RuntimeException e) {
            System.out.println(e.getMessage());
            System.out.println("Caused by: " + e.getCause().getMessage());
        }
    }
}`
    }
  ],
  keyTakeaways: [
    "Checked exceptions must be caught or declared; unchecked (RuntimeException) need not be.",
    "Errors (OOM, SOE) are JVM problems — do not catch them in normal code.",
    "finally always runs; if both try and finally return, finally's return wins.",
    "try-with-resources closes AutoCloseable resources in reverse order and supports suppressed exceptions.",
    "Always chain exceptions when re-throwing: new RuntimeException('context', cause)."
  ],
  practiceQuestions: [
    mcq(
      "iv-exceptions-mcq1",
      "What is the return value of the following method?\n`int f() { try { return 1; } finally { return 2; } }`",
      ["1", "2", "Compilation error", "throws RuntimeException"],
      "2",
      "finally always runs, and if finally has a return statement it overrides the try block's return. The method returns 2."
    ),
    mcq(
      "iv-exceptions-mcq2",
      "Which is a checked exception?",
      ["NullPointerException", "ArrayIndexOutOfBoundsException", "IOException", "ClassCastException"],
      "IOException",
      "IOException extends Exception (not RuntimeException), so it is a checked exception. NullPointerException, ArrayIndexOutOfBoundsException, and ClassCastException all extend RuntimeException (unchecked)."
    ),
    coding(
      "iv-exceptions-coding1",
      "Create a checked exception `AgeValidationException` and a method `validateAge(int age)` that throws it if age < 0 or age > 150. In main, call it with -1 and handle the exception.",
      `public class AgeValidator {
    // TODO: define AgeValidationException (checked)
    // TODO: define validateAge(int age) throws AgeValidationException
    public static void main(String[] args) {
        // TODO: call validateAge(-1) and catch the exception
    }
}`,
      `class AgeValidationException extends Exception {
    AgeValidationException(String msg) { super(msg); }
}

public class AgeValidator {
    static void validateAge(int age) throws AgeValidationException {
        if (age < 0 || age > 150)
            throw new AgeValidationException("Invalid age: " + age + ". Must be 0-150.");
    }

    public static void main(String[] args) {
        try {
            validateAge(-1);
        } catch (AgeValidationException e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}`
    )
  ]
};

// ─── 13. THREAD VS RUNNABLE ─────────────────────────────────────────────────
const TOPIC_IV_THREAD_RUNNABLE = {
  id: "iv-thread-runnable",
  title: "Thread vs Runnable",
  courseId: "java-core",
  section: "interview-topics",
  prev: "iv-exceptions",
  next: "iv-equals",
  introduction: "Thread/Runnable/Callable design and the Java Memory Model (JMM) are central concurrency interview topics. They test whether you understand task vs worker separation, thread communication, and memory visibility.",
  realWorldAnalogy: {
    title: "Chef vs Recipe",
    body: "Runnable/Callable is the recipe (the task). Thread is the chef (the worker who executes the task). You should separate the recipe from who cooks it — the same recipe can be handed to many chefs (threads), and an executor service can manage the chefs so you only focus on the recipes."
  },
  conceptSteps: [
    {
      step: 1,
      title: "extend Thread vs implement Runnable",
      explanation: "Prefer Runnable: Java has single inheritance — extending Thread prevents extending any other class. Runnable separates the task from the execution mechanism. A Runnable can be submitted to an ExecutorService, a Thread pool, or a ForkJoinPool — extending Thread ties you to one execution model.",
      code: `import java.util.concurrent.*;
public class ThreadVsRunnableDemo {
    // BAD: extending Thread blocks inheritance of anything else
    static class WorkerThread extends Thread {
        @Override public void run() { System.out.println("Thread subclass: " + getName()); }
    }

    // GOOD: implement Runnable — task is separate from worker
    static class WorkerTask implements Runnable {
        private final String name;
        WorkerTask(String name) { this.name = name; }
        @Override public void run() { System.out.println("Runnable: " + name); }
    }

    public static void main(String[] args) throws Exception {
        new WorkerThread().start();

        // Same Runnable submitted in 3 different ways
        WorkerTask task = new WorkerTask("R1");
        new Thread(task).start();                        // raw thread
        new Thread(task, "named-thread").start();         // named thread

        ExecutorService pool = Executors.newFixedThreadPool(2);
        pool.submit(new WorkerTask("R2"));               // thread pool
        pool.submit(new WorkerTask("R3"));
        pool.shutdown();
        pool.awaitTermination(5, TimeUnit.SECONDS);
    }
}`
    },
    {
      step: 2,
      title: "Callable vs Runnable, volatile vs synchronized",
      explanation: "Callable<V> returns a result and can throw checked exceptions; submit() returns Future<V>. Runnable returns nothing (void) and cannot throw checked exceptions. volatile ensures visibility — changes to a volatile field are immediately visible to all threads, but it does NOT guarantee atomicity (e.g., volatile int++ is not atomic). synchronized provides mutual exclusion AND visibility.",
      code: `import java.util.concurrent.*;
public class CallableVolatileDemo {
    // Callable returns a value
    static class SumTask implements Callable<Long> {
        private final int n;
        SumTask(int n) { this.n = n; }
        @Override public Long call() {
            long sum = 0;
            for (int i = 1; i <= n; i++) sum += i;
            return sum;
        }
    }

    // volatile: visibility guarantee, not atomicity
    volatile static boolean stopFlag = false;  // one thread writes, another reads

    // synchronized: mutual exclusion + visibility
    private static int counter = 0;
    synchronized static void increment() { counter++; } // atomic read-modify-write

    public static void main(String[] args) throws Exception {
        ExecutorService exec = Executors.newFixedThreadPool(2);
        Future<Long> future = exec.submit(new SumTask(1_000_000));
        System.out.println("Sum: " + future.get()); // blocks until done

        // volatile stop flag pattern
        Thread worker = new Thread(() -> {
            while (!stopFlag) { /* work */ }
            System.out.println("Worker stopped");
        });
        worker.start();
        Thread.sleep(100);
        stopFlag = true;  // visible to worker thread due to volatile
        worker.join();
        exec.shutdown();
    }
}`
    },
    {
      step: 3,
      title: "Happens-Before, sleep() vs wait(), Stopping a Thread",
      explanation: "JMM happens-before: a write in one thread is guaranteed visible to a subsequent read in another thread if there is a happens-before relationship (volatile write → volatile read, unlock → lock, thread.start(), thread.join()). Thread.sleep(ms) holds all locks and just pauses the thread. wait() releases the lock on the monitor object and pauses until notify(). To stop a thread: use interrupt() — check isInterrupted() in the thread body.",
      code: `public class JmmThreadStopDemo {
    // Happens-before via volatile
    volatile static int data = 0;
    volatile static boolean ready = false;

    public static void main(String[] args) throws InterruptedException {
        Thread writer = new Thread(() -> {
            data  = 42;    // write data BEFORE setting ready
            ready = true;  // volatile write — happens-before the volatile read
        });

        Thread reader = new Thread(() -> {
            while (!ready) {} // spin — volatile read
            System.out.println(data); // guaranteed to see 42 (happens-before)
        });

        reader.start(); writer.start();
        reader.join(); writer.join();

        // sleep vs wait
        // sleep: holds locks, just pauses execution
        // wait: must be in synchronized block; RELEASES lock, pauses until notify()

        // Correct thread stopping via interrupt()
        Thread task = new Thread(() -> {
            while (!Thread.currentThread().isInterrupted()) {
                System.out.println("Working...");
                try { Thread.sleep(100); }
                catch (InterruptedException e) {
                    Thread.currentThread().interrupt(); // restore interrupt flag
                    break;
                }
            }
            System.out.println("Thread stopped gracefully");
        });
        task.start();
        Thread.sleep(350);
        task.interrupt(); // signal the thread to stop
        task.join();
    }
}`
    }
  ],
  keyTakeaways: [
    "Prefer Runnable over extending Thread — separates task from execution, allows ExecutorService use.",
    "Callable<V> returns a result and can throw checked exceptions; Runnable cannot.",
    "volatile ensures visibility across threads but does NOT ensure atomicity.",
    "synchronized ensures both mutual exclusion and memory visibility.",
    "Stop threads via interrupt() + isInterrupted() check — never use Thread.stop()."
  ],
  practiceQuestions: [
    mcq(
      "iv-thread-runnable-mcq1",
      "Why is implementing Runnable preferred over extending Thread?",
      [
        "Runnable has better performance than Thread",
        "Java allows multiple Runnable implementations per class",
        "Extending Thread prevents the class from extending any other class; Runnable allows extending another class",
        "Thread.start() cannot be called on a Runnable"
      ],
      "Extending Thread prevents the class from extending any other class; Runnable allows extending another class",
      "Java has single inheritance. If you extend Thread, you cannot extend any other class. Implementing Runnable leaves the inheritance hierarchy open and also separates the task from the execution mechanism."
    ),
    mcq(
      "iv-thread-runnable-mcq2",
      "What is the key difference between volatile and synchronized?",
      [
        "volatile is faster but provides no memory guarantee; synchronized provides mutual exclusion only",
        "volatile ensures visibility of a single variable; synchronized ensures mutual exclusion AND visibility for a block of code",
        "They are interchangeable for all purposes",
        "volatile can only be used on static fields"
      ],
      "volatile ensures visibility of a single variable; synchronized ensures mutual exclusion AND visibility for a block of code",
      "volatile makes a single field's writes immediately visible to all threads but does not prevent interleaved access. synchronized locks a monitor, preventing concurrent access to a code block and providing the same visibility guarantees."
    ),
    coding(
      "iv-thread-runnable-coding1",
      "Create a Callable<Integer> that computes the sum of integers from 1 to n, submit it to an ExecutorService, and print the result using Future.get().",
      `import java.util.concurrent.*;
public class CallableDemo {
    public static void main(String[] args) throws Exception {
        int n = 100;
        // TODO: create Callable<Integer> that sums 1..n
        // TODO: submit to single-thread executor, get result, print it
    }
}`,
      `import java.util.concurrent.*;
public class CallableDemo {
    public static void main(String[] args) throws Exception {
        int n = 100;
        Callable<Integer> sumTask = () -> {
            int sum = 0;
            for (int i = 1; i <= n; i++) sum += i;
            return sum;
        };
        ExecutorService exec = Executors.newSingleThreadExecutor();
        Future<Integer> future = exec.submit(sumTask);
        System.out.println("Sum 1.." + n + " = " + future.get()); // 5050
        exec.shutdown();
    }
}`
    )
  ]
};


// ─── 14. == VS EQUALS() ─────────────────────────────────────────────────────
const TOPIC_IV_EQUALS = {
  id: "iv-equals",
  title: "== vs equals()",
  courseId: "java-core",
  section: "interview-topics",
  prev: "iv-thread-runnable",
  next: "iv-final-finally",
  introduction: "The == vs equals() confusion is one of the most common Java bugs and interview questions. It is compounded by String pool behaviour and Integer caching that make == work sometimes — dangerously tricking beginners.",
  realWorldAnalogy: {
    title: "Name Tag vs Fingerprint",
    body: "== checks whether two variables have the same name tag (reference — they point to the exact same object in memory). equals() checks whether two objects have the same fingerprint (logical content). Two people can have identical fingerprints-on-file with different name tags."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Reference Equality vs Content Equality",
      explanation: "For primitives, == compares values directly. For objects, == compares references (memory addresses). equals() compares logical content IF the class overrides it (String, Integer, etc. do). The String pool trap: string literals share pool objects, so == accidentally works for literals but fails for new String().",
      code: `public class EqualsVsDoubleEquals {
    public static void main(String[] args) {
        // Primitives — == compares values
        int a = 5, b = 5;
        System.out.println(a == b);                   // true

        // Object references — == compares addresses
        String s1 = "hello";    // from string pool
        String s2 = "hello";    // same pool entry — SAME reference
        String s3 = new String("hello"); // new heap object — DIFFERENT reference

        System.out.println(s1 == s2);             // true  — same pool object (TRAP!)
        System.out.println(s1 == s3);             // false — different heap objects
        System.out.println(s1.equals(s3));        // true  — same content

        // Safe pattern: always use equals() for String comparison
        String input = new String("yes");
        if ("yes".equals(input)) {                // null-safe: literal.equals(var)
            System.out.println("User said yes");
        }
    }
}`
    },
    {
      step: 2,
      title: "equals() Contract and hashCode Connection",
      explanation: "The equals() contract (from Object.equals javadoc): reflexive (a.equals(a)), symmetric (a.equals(b) ↔ b.equals(a)), transitive, consistent across calls, null-safe (a.equals(null) is false). Breaking the contract breaks HashMap and HashSet because they use hashCode first then equals to locate entries.",
      code: `import java.util.*;
public class EqualsContractDemo {
    static class BadEquals {
        int x;
        BadEquals(int x) { this.x = x; }

        @Override
        public boolean equals(Object o) {
            // VIOLATES SYMMETRY: a.equals(b) != b.equals(a) depending on type
            if (o instanceof Integer) return this.x == (Integer)o;
            return false;
        }
        // hashCode NOT overridden — breaks HashMap contract
    }

    static class CorrectEquals {
        int x;
        CorrectEquals(int x) { this.x = x; }

        @Override
        public boolean equals(Object o) {
            if (this == o) return true;
            if (!(o instanceof CorrectEquals)) return false;
            return this.x == ((CorrectEquals)o).x;
        }

        @Override
        public int hashCode() { return Integer.hashCode(x); }
    }

    public static void main(String[] args) {
        CorrectEquals c1 = new CorrectEquals(42);
        CorrectEquals c2 = new CorrectEquals(42);
        Set<CorrectEquals> set = new HashSet<>();
        set.add(c1);
        System.out.println(set.contains(c2)); // true — contract satisfied
    }
}`
    },
    {
      step: 3,
      title: "Integer Cache Trap and Wrapper Comparison",
      explanation: "Integer.valueOf(n) caches instances for -128 to 127 (JLS-mandated). Autoboxed Integer values in this range share the same cached object, so == returns true. Outside that range, new heap objects are created, and == returns false. This is the classic interview trap. Always use .equals() for wrapper type comparisons.",
      code: `public class IntegerCacheTrap {
    public static void main(String[] args) {
        // Within cache range (-128 to 127)
        Integer a = 127;
        Integer b = 127;
        System.out.println(a == b);         // true  — same cached instance
        System.out.println(a.equals(b));    // true

        // Outside cache range
        Integer c = 128;
        Integer d = 128;
        System.out.println(c == d);         // FALSE — different heap objects
        System.out.println(c.equals(d));    // true  — correct way

        // Edge: exactly at boundary
        Integer e = -128;
        Integer f = -128;
        System.out.println(e == f);         // true  — cached

        Integer g = -129;
        Integer h = -129;
        System.out.println(g == h);         // false — not cached

        // Rule: ALWAYS use .equals() for wrapper comparisons
        // Integer, Long, Short, Byte, Character all have similar caches
        Long x = 100L, y = 100L;
        System.out.println(x == y);         // true (Long cache -128 to 127)
        Long p = 200L, q = 200L;
        System.out.println(p == q);         // false
        System.out.println(p.equals(q));    // true
    }
}`
    }
  ],
  keyTakeaways: [
    "== compares references for objects (memory addresses); equals() compares logical content.",
    "String literals share pool entries — == works accidentally; new String() bypasses the pool.",
    "Always use equals() (or Objects.equals() for null safety) to compare String and wrapper objects.",
    "Integer cache covers -128 to 127 — == works in this range but fails outside it.",
    "Overriding equals() without hashCode() breaks HashMap/HashSet."
  ],
  practiceQuestions: [
    mcq(
      "iv-equals-mcq1",
      "What does `Integer a = 200; Integer b = 200; System.out.println(a == b);` print?",
      ["true", "false", "Compilation error", "NullPointerException"],
      "false",
      "200 is outside the Integer cache range (-128 to 127). Each autoboxing creates a new heap object, so == compares two different references and returns false."
    ),
    mcq(
      "iv-equals-mcq2",
      "Which statement about String pool is correct?",
      [
        "new String(\"hi\") always returns the pool entry",
        "String literals are stored in the pool; new String() creates a new heap object",
        "intern() is deprecated and should not be used",
        "The String pool is stored in the stack"
      ],
      "String literals are stored in the pool; new String() creates a new heap object",
      "String literals (\"hello\") go into the String pool. new String(\"hello\") always allocates a new heap object. intern() adds a string to the pool and returns the pool reference."
    ),
    coding(
      "iv-equals-coding1",
      "Demonstrate the Integer cache trap: show that == returns true for Integer values 127 but false for 128. Then use equals() to show both return true.",
      `public class IntegerCacheDemo {
    public static void main(String[] args) {
        // TODO: demonstrate == behavior for 127 vs 128
        // TODO: show equals() is always reliable
    }
}`,
      `public class IntegerCacheDemo {
    public static void main(String[] args) {
        Integer a = 127, b = 127;
        System.out.println("127 == 127 : " + (a == b));         // true (cached)
        System.out.println("127 equals : " + a.equals(b));      // true

        Integer c = 128, d = 128;
        System.out.println("128 == 128 : " + (c == d));         // false (not cached)
        System.out.println("128 equals : " + c.equals(d));      // true

        // Lesson: never use == for Integer comparison; always use equals()
    }
}`
    )
  ]
};

// ─── 15. FINAL, FINALLY, FINALIZE ───────────────────────────────────────────
const TOPIC_IV_FINAL_FINALLY = {
  id: "iv-final-finally",
  title: "final, finally, finalize",
  courseId: "java-core",
  section: "interview-topics",
  prev: "iv-equals",
  next: null,
  introduction: "Three similar-sounding Java keywords/method with completely different purposes. Interviewers use this topic to quickly assess breadth of Java knowledge. Knowing the nuances (blank finals, effectively final, when finally does NOT run) separates strong candidates.",
  realWorldAnalogy: {
    title: "Three Homonyms",
    body: "final is a permanent marker — once you write with it, no one can erase it. finally is the cleanup crew — they always come in after the event, no matter what happened during it. finalize is a farewell note left by an object — it might be delivered someday, but you should not count on when."
  },
  conceptSteps: [
    {
      step: 1,
      title: "final Variable, Method, and Class",
      explanation: "final variable: must be initialised exactly once — at declaration, in a constructor (blank final), or in a static initialiser (static final). Cannot be reassigned after initialisation. final method: cannot be overridden by subclasses — used in the Template Method pattern to protect the algorithm skeleton. final class: cannot be subclassed — String, Integer, Math are all final for security and immutability.",
      code: `public class FinalDemo {
    // final field — must be set in constructor
    private final String name;

    // static final constant — set in static block or inline
    static final int MAX_SIZE;
    static { MAX_SIZE = 100; }

    public FinalDemo(String name) {
        this.name = name;      // blank final set in constructor
        // name = "other";     // COMPILE ERROR — already assigned
    }

    // final method — subclasses cannot override this
    public final String getName() { return name; }

    // final class — nothing can extend this
    static final class Constant {
        static final double PI = 3.14159;
    }

    public static void main(String[] args) {
        final int x = 10;
        // x = 20;  // COMPILE ERROR

        // Final reference — reference cannot change, but object content can
        final StringBuilder sb = new StringBuilder("hello");
        sb.append(" world");  // OK — modifying content, not reassigning sb
        // sb = new StringBuilder(); // COMPILE ERROR
    }
}`
    },
    {
      step: 2,
      title: "finally Block Behaviour",
      explanation: "finally always runs after try/catch — including when there is a return in the try block. If finally also has a return, it overrides the try's return and suppresses any pending exception. finally does NOT run if: System.exit() is called, the JVM crashes, there is an infinite loop in the catch block, or the OS kills the process (kill -9).",
      code: `public class FinallyBehaviourDemo {
    // Tricky: what does this return?
    static String test1() {
        try {
            return "try";
        } finally {
            return "finally"; // overrides try's return — returns "finally"
        }
    }

    // Tricky: exception suppressed by finally's return
    static String test2() {
        try {
            throw new RuntimeException("from try");
        } finally {
            return "finally suppresses exception!"; // exception is lost
        }
    }

    // When finally does NOT run
    static void test3() {
        try {
            System.out.println("before exit");
            System.exit(0);  // JVM exits — finally NEVER runs
        } finally {
            System.out.println("NEVER PRINTED");
        }
    }

    public static void main(String[] args) {
        System.out.println(test1());  // finally
        System.out.println(test2());  // finally suppresses exception!
        // test3() would exit the JVM
    }
}`
    },
    {
      step: 3,
      title: "finalize() Deprecation and Effectively Final",
      explanation: "finalize(): called by GC before collection — unreliable timing, deprecated Java 9, removed Java 18. Never rely on it. Effectively final (Java 8+): a variable used inside a lambda or anonymous class does not need the final keyword if it is never reassigned after initialisation. The compiler treats it as effectively final.",
      code: `import java.util.*;
import java.util.stream.*;
public class EffectivelyFinalDemo {
    public static void main(String[] args) {
        // Effectively final — no 'final' keyword needed if never reassigned
        int multiplier = 3;     // effectively final
        List<Integer> nums = Arrays.asList(1, 2, 3, 4, 5);
        List<Integer> result = nums.stream()
            .map(n -> n * multiplier)  // OK — multiplier is effectively final
            .collect(Collectors.toList());
        System.out.println(result);    // [3, 6, 9, 12, 15]

        // This would NOT compile:
        // int counter = 0;
        // nums.forEach(n -> counter++); // ERROR: counter is not effectively final

        // finalize() — deprecated, avoid
        // Object.finalize() unreliable: may never run, may run late
        // Use AutoCloseable + try-with-resources or java.lang.ref.Cleaner instead

        // Summary table
        System.out.println("final variable: cannot reassign");
        System.out.println("final method:   cannot override");
        System.out.println("final class:    cannot subclass");
        System.out.println("finally block:  always runs after try/catch");
        System.out.println("finalize():     deprecated — do not use");
    }
}`
    }
  ],
  keyTakeaways: [
    "final variable = cannot reassign after initialisation; final method = cannot override; final class = cannot subclass.",
    "Blank final fields must be set in every constructor path.",
    "finally always runs — except on System.exit(), JVM crash, or OS kill.",
    "If finally has a return, it overrides try's return and suppresses pending exceptions.",
    "finalize() is deprecated (Java 9) and removed (Java 18) — use AutoCloseable instead.",
    "Effectively final (Java 8): variable used in lambda need not have explicit final keyword if never reassigned."
  ],
  practiceQuestions: [
    mcq(
      "iv-final-finally-mcq1",
      "Which scenario prevents the finally block from executing?",
      [
        "A return statement in the try block",
        "An exception thrown in the catch block",
        "Calling System.exit(0) inside the try block",
        "A NullPointerException in the try block"
      ],
      "Calling System.exit(0) inside the try block",
      "System.exit() triggers JVM shutdown immediately (after shutdown hooks), so the finally block never runs. A return or exception in try does NOT prevent finally from executing."
    ),
    mcq(
      "iv-final-finally-mcq2",
      "What does 'effectively final' mean in Java 8?",
      [
        "A variable declared with the final keyword",
        "A variable that is assigned exactly once and never reassigned, so the compiler treats it as final for lambda/anonymous class use",
        "A final method in an abstract class",
        "A static final constant"
      ],
      "A variable that is assigned exactly once and never reassigned, so the compiler treats it as final for lambda/anonymous class use",
      "Java 8 relaxed the rule that variables used in lambdas must be explicitly final. If the variable is never reassigned after initialisation, it is 'effectively final' and can be used in a lambda without the final keyword."
    ),
    coding(
      "iv-final-finally-coding1",
      "Demonstrate the three meanings: (1) a final int that cannot be reassigned, (2) a final method that cannot be overridden, (3) a finally block that runs even when the try block returns early.",
      `public class FinalFinallyDemo {
    // TODO: declare a final int field
    // TODO: define a final method
    // TODO: show finally runs on early return
    public static void main(String[] args) {
        // TODO
    }
}`,
      `public class FinalFinallyDemo {
    final int MAX = 100;  // (1) final variable

    final String describe() {  // (2) final method — subclasses cannot override
        return "MAX=" + MAX;
    }

    static String earlyReturn() {  // (3) finally runs despite early return
        try {
            return "from try";
        } finally {
            System.out.println("finally always runs");
        }
    }

    public static void main(String[] args) {
        FinalFinallyDemo d = new FinalFinallyDemo();
        // d.MAX = 200;  // COMPILE ERROR — cannot reassign final
        System.out.println(d.describe());   // MAX=100

        String result = earlyReturn();
        // Output: "finally always runs" (before the return)
        System.out.println("Returned: " + result); // from try
    }
}`
    )
  ]
};

// ─── EXPORT ─────────────────────────────────────────────────────────────────
export const CORE_JAVA_PART6B = {
  "java-core::memory::heap-stack":                     TOPIC_HEAP_STACK,
  "java-core::memory::garbage-collection":             TOPIC_GARBAGE_COLLECTION,
  "java-core::memory::finalize-method":                TOPIC_FINALIZE_METHOD,
  "java-core::important-classes::object-class":        TOPIC_OBJECT_CLASS,
  "java-core::important-classes::math-class":          TOPIC_MATH_CLASS,
  "java-core::important-classes::system-class":        TOPIC_SYSTEM_CLASS,
  "java-core::important-classes::runtime-class":       TOPIC_RUNTIME_CLASS,
  "java-core::important-classes::date-time-api":       TOPIC_DATE_TIME_API,
  "java-core::interview-topics::iv-str-vs-builder":    TOPIC_IV_STR_VS_BUILDER,
  "java-core::interview-topics::iv-list-vs-linked":    TOPIC_IV_LIST_VS_LINKED,
  "java-core::interview-topics::iv-hashmap-internal":  TOPIC_IV_HASHMAP_INTERNAL,
  "java-core::interview-topics::iv-exceptions":        TOPIC_IV_EXCEPTIONS,
  "java-core::interview-topics::iv-thread-runnable":   TOPIC_IV_THREAD_RUNNABLE,
  "java-core::interview-topics::iv-equals":            TOPIC_IV_EQUALS,
  "java-core::interview-topics::iv-final-finally":     TOPIC_IV_FINAL_FINALLY,
};

