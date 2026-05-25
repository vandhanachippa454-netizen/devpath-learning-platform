// topicsCoreJava_part5.js — Core Java: Multithreading, File Handling, I/O Streams, Inner Classes
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─── 1. Thread Class ───────────────────────────────────────────────────────────
const TOPIC_THREAD_CLASS = {
  id: "thread-class",
  title: "Thread Class",
  courseId: "java-core",
  section: "multithreading",
  prev: "gen-type-safety",
  next: "runnable-interface",
  introduction: "Java's built-in Thread class lets you create and manage concurrent execution units. By extending Thread and overriding run(), you define work that executes independently. Understanding Thread's lifecycle methods — start(), sleep(), join(), and priority — is the foundation of all Java concurrency.",
  realWorldAnalogy: {
    title: "Kitchen Staff",
    body: "A restaurant kitchen has a head chef (main thread) and sous chefs (worker threads). Each sous chef independently prepares their dish (run()), but the head chef calls 'start cooking!' (start()) to kick them off — yelling the recipe instructions directly (calling run() yourself) would just read the recipe aloud without actually cooking anything."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Extending Thread and Calling start()",
      explanation: "Subclass Thread, override run() with your task logic, then call start() — never run() directly. start() creates a new OS thread and eventually calls run() on it. Calling run() directly just executes on the current thread with no concurrency.",
      code: `class CounterThread extends Thread {
    private String name;
    CounterThread(String name) { this.name = name; }

    @Override
    public void run() {
        for (int i = 1; i <= 3; i++) {
            System.out.println(name + " → " + i
                + "  [thread: " + Thread.currentThread().getName() + "]");
            try { Thread.sleep(500); } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
    }
}

public class ThreadDemo {
    public static void main(String[] args) throws InterruptedException {
        CounterThread t1 = new CounterThread("Alpha");
        CounterThread t2 = new CounterThread("Beta");

        t1.setName("Thread-Alpha");
        t1.setPriority(Thread.MAX_PRIORITY); // 10
        t2.setName("Thread-Beta");

        t1.start();   // correct — new thread
        t2.start();   // correct — new thread
        // t1.run(); // WRONG — runs on main thread, no concurrency

        t1.join();    // main waits for t1 to finish
        t2.join();    // main waits for t2 to finish
        System.out.println("All done on: " + Thread.currentThread().getName());
    }
}`
    },
    {
      step: 2,
      title: "Daemon Threads and Thread State",
      explanation: "Daemon threads (setDaemon(true)) are background service threads — JVM exits when only daemon threads remain. Must be set before start(). Thread.State enum tracks the lifecycle: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.",
      code: `class DaemonDemo {
    public static void main(String[] args) throws InterruptedException {
        Thread daemon = new Thread(() -> {
            while (true) {
                System.out.println("Daemon heartbeat...");
                try { Thread.sleep(200); } catch (InterruptedException e) { break; }
            }
        });
        daemon.setDaemon(true);   // must call BEFORE start()
        daemon.start();

        System.out.println("State after start: " + daemon.getState()); // TIMED_WAITING or RUNNABLE

        Thread.sleep(600);   // main sleeps, daemon prints a few times
        // When main exits, JVM terminates daemon automatically
        System.out.println("Main exiting — daemon will be killed");
    }
}`
    },
    {
      step: 3,
      title: "Thread Priority and currentThread()",
      explanation: "Thread priorities (1–10, default 5) hint to the OS scheduler but are NOT guaranteed. Thread.currentThread() returns the executing thread reference — useful inside static contexts or Runnable implementations that don't have a direct Thread reference.",
      code: `public class PriorityDemo {
    public static void main(String[] args) {
        Runnable task = () -> {
            Thread t = Thread.currentThread();
            System.out.printf("%-15s priority=%-3d daemon=%b%n",
                t.getName(), t.getPriority(), t.isDaemon());
        };

        Thread low  = new Thread(task, "Low-Worker");
        Thread high = new Thread(task, "High-Worker");

        low.setPriority(Thread.MIN_PRIORITY);   // 1
        high.setPriority(Thread.MAX_PRIORITY);  // 10

        low.start();
        high.start();

        // Thread groups
        System.out.println("Main group: " + Thread.currentThread().getThreadGroup().getName());
    }
}`
    }
  ],
  keyTakeaways: [
    "Always call start(), never run() — calling run() directly skips thread creation.",
    "join() makes the calling thread wait until the target thread finishes.",
    "setDaemon(true) must be called before start(); daemon threads die when non-daemons finish.",
    "Thread priorities are hints, not guarantees — behaviour is OS-dependent.",
    "Thread.currentThread() returns the thread currently executing the code."
  ],
  practiceQuestions: [
    mcq("tc-1", "What happens if you call run() instead of start() on a Thread?",
      ["A new thread is created and run() executes on it","run() executes on the current thread — no new thread is created","A RuntimeException is thrown","The thread is added to a thread pool"],
      1, "Calling run() is just a regular method call — it executes on the calling thread. start() is what creates a new OS thread."),
    mcq("tc-2", "Which Thread state means the thread is waiting with a timeout (e.g., inside Thread.sleep())?",
      ["WAITING","BLOCKED","TIMED_WAITING","SLEEPING"],
      2, "TIMED_WAITING is the state for sleep(), wait(timeout), and join(timeout). Plain WAITING has no timeout."),
    coding("tc-3", "Create two threads named 'Even' and 'Odd' that print even and odd numbers from 1–10 respectively, then wait for both to finish before printing 'Done'.",
      `public class EvenOdd {
    public static void main(String[] args) throws InterruptedException {
        // Create Even thread: prints 2,4,6,8,10
        // Create Odd thread: prints 1,3,5,7,9
        // Start both, join both, then print "Done"
    }
}`,
      `public class EvenOdd {
    public static void main(String[] args) throws InterruptedException {
        Thread even = new Thread(() -> {
            for (int i = 2; i <= 10; i += 2) System.out.println("Even: " + i);
        }, "Even");
        Thread odd = new Thread(() -> {
            for (int i = 1; i <= 10; i += 2) System.out.println("Odd: " + i);
        }, "Odd");
        even.start(); odd.start();
        even.join();  odd.join();
        System.out.println("Done");
    }
}`)
  ]
};

// ─── 2. Runnable Interface ─────────────────────────────────────────────────────
const TOPIC_RUNNABLE_INTERFACE = {
  id: "runnable-interface",
  title: "Runnable Interface",
  courseId: "java-core",
  section: "multithreading",
  prev: "thread-class",
  next: "thread-lifecycle",
  introduction: "Implementing Runnable separates the task from the thread mechanism, allowing your class to extend other classes. Combined with ExecutorService and thread pools, Runnable (and its result-returning cousin Callable) form the backbone of modern Java concurrency — replacing raw Thread management with managed, reusable thread pools.",
  realWorldAnalogy: {
    title: "Task Queue at a Call Centre",
    body: "Extending Thread is like hiring a dedicated employee for one job. Implementing Runnable is like writing a task card that any available agent (thread) can pick up. The ExecutorService is the call-centre manager who maintains a pool of agents and assigns task cards to whoever is free — far more efficient than hiring a new employee per call."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Runnable vs Lambda Runnable",
      explanation: "Runnable is a @FunctionalInterface with a single void run() method, so Java 8+ lambdas replace anonymous classes entirely. Pass the Runnable to a Thread constructor or an ExecutorService.",
      code: `// Classic anonymous class
Runnable classic = new Runnable() {
    @Override public void run() {
        System.out.println("Classic: " + Thread.currentThread().getName());
    }
};

// Lambda (preferred)
Runnable lambda = () -> System.out.println("Lambda: " + Thread.currentThread().getName());

Thread t1 = new Thread(classic, "Classic-Thread");
Thread t2 = new Thread(lambda,  "Lambda-Thread");
t1.start();
t2.start();`
    },
    {
      step: 2,
      title: "Callable and Future",
      explanation: "Runnable can't return a value or throw checked exceptions. Callable<V> fixes both. Submit it to an ExecutorService; you get back a Future<V> — a handle to retrieve the result when the computation finishes.",
      code: `import java.util.concurrent.*;

public class CallableDemo {
    public static void main(String[] args) throws Exception {
        ExecutorService executor = Executors.newFixedThreadPool(2);

        Callable<Integer> sumTask = () -> {
            int sum = 0;
            for (int i = 1; i <= 100; i++) sum += i;
            Thread.sleep(200); // simulate work
            return sum;
        };

        Future<Integer> future = executor.submit(sumTask);

        System.out.println("Task submitted, doing other work...");
        int result = future.get(); // blocks until result ready
        System.out.println("Sum 1-100 = " + result); // 5050

        executor.shutdown();
    }
}`
    },
    {
      step: 3,
      title: "ExecutorService and Thread Pools",
      explanation: "Creating threads is expensive. Thread pools reuse a fixed set of threads across many tasks. Executors factory methods cover common pool shapes. Always shutdown() the pool when done, or use try-with-resources (Java 19+).",
      code: `import java.util.concurrent.*;
import java.util.*;

public class ThreadPoolDemo {
    public static void main(String[] args) throws Exception {
        // Fixed pool — reuses exactly 3 threads for all tasks
        ExecutorService pool = Executors.newFixedThreadPool(3);

        List<Future<String>> futures = new ArrayList<>();
        for (int i = 1; i <= 6; i++) {
            final int taskId = i;
            futures.add(pool.submit(() -> {
                Thread.sleep(300);
                return "Task-" + taskId + " done by " + Thread.currentThread().getName();
            }));
        }

        for (Future<String> f : futures) System.out.println(f.get());

        pool.shutdown();                          // stop accepting new tasks
        pool.awaitTermination(5, TimeUnit.SECONDS); // wait for running tasks

        // Other factory options:
        // Executors.newCachedThreadPool()    — grows/shrinks dynamically
        // Executors.newSingleThreadExecutor() — serialises all tasks
        // Executors.newScheduledThreadPool(n) — delayed/periodic tasks
    }
}`
    }
  ],
  keyTakeaways: [
    "Prefer Runnable/Callable over extending Thread — it keeps tasks decoupled from threading mechanics.",
    "Callable<V> returns a value and can throw checked exceptions; Runnable does neither.",
    "Future.get() blocks the caller until the result is ready; use isDone() to check without blocking.",
    "Thread pools (ExecutorService) reuse threads — far cheaper than new Thread() per task.",
    "Always call shutdown() on an ExecutorService to avoid resource leaks."
  ],
  practiceQuestions: [
    mcq("ri-1", "Which interface should you use when a task needs to return a result and may throw a checked exception?",
      ["Runnable","Thread","Callable","Future"],
      2, "Callable<V> has call() which returns V and declares throws Exception. Runnable.run() is void and declares no checked exceptions."),
    mcq("ri-2", "What does Future.get() do if the computation hasn't finished yet?",
      ["Returns null","Throws IllegalStateException","Blocks the calling thread until the result is available","Cancels the task"],
      2, "Future.get() is a blocking call — the calling thread waits until the Callable finishes and the result is ready."),
    coding("ri-3", "Use a fixed thread pool of 2 to compute squares of numbers 1-5 using Callable, collect all Future results, and print them.",
      `import java.util.concurrent.*;
import java.util.*;
public class Squares {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(2);
        // Submit 5 Callable tasks that return i*i for i=1..5
        // Collect futures, print each result
        pool.shutdown();
    }
}`,
      `import java.util.concurrent.*;
import java.util.*;
public class Squares {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(2);
        List<Future<Integer>> futures = new ArrayList<>();
        for (int i = 1; i <= 5; i++) {
            final int n = i;
            futures.add(pool.submit(() -> n * n));
        }
        for (Future<Integer> f : futures) System.out.println(f.get());
        pool.shutdown();
    }
}`)
  ]
};

// ─── 3. Thread Lifecycle ───────────────────────────────────────────────────────
const TOPIC_THREAD_LIFECYCLE = {
  id: "thread-lifecycle",
  title: "Thread Lifecycle",
  courseId: "java-core",
  section: "multithreading",
  prev: "runnable-interface",
  next: "synchronization",
  introduction: "A Java thread moves through six well-defined states from creation to death. Knowing these states and the transitions between them helps you understand why threads appear to 'pause', diagnose deadlocks and starvation, and write correct wait/notify code. The Thread.State enum makes it easy to inspect a thread's current state programmatically.",
  realWorldAnalogy: {
    title: "Airline Passenger Journey",
    body: "NEW = ticket purchased but not checked in. RUNNABLE = at the gate, ready to board (may or may not be actively boarding). BLOCKED = waiting for a locked lavatory. WAITING = waiting indefinitely for a travelling companion to arrive. TIMED_WAITING = waiting at baggage claim for up to 30 minutes. TERMINATED = left the airport."
  },
  conceptSteps: [
    {
      step: 1,
      title: "The Six Thread States",
      explanation: "Thread.State has six values. NEW: thread object created, start() not called. RUNNABLE: start() called; eligible for CPU — may be running or queued. BLOCKED: waiting to acquire a monitor lock held by another thread. WAITING: waiting indefinitely (wait(), join() with no timeout). TIMED_WAITING: waiting with a timeout (sleep(n), wait(n), join(n)). TERMINATED: run() returned or threw an exception.",
      code: `public class LifecycleDemo {
    public static void main(String[] args) throws InterruptedException {
        Object lock = new Object();

        Thread t = new Thread(() -> {
            synchronized (lock) {
                try {
                    lock.wait(2000); // → TIMED_WAITING
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            }
        });

        System.out.println("After new:   " + t.getState());   // NEW
        t.start();
        Thread.sleep(100); // give t time to enter wait
        System.out.println("In wait:     " + t.getState());   // TIMED_WAITING
        t.join();
        System.out.println("After join:  " + t.getState());   // TERMINATED
    }
}`
    },
    {
      step: 2,
      title: "BLOCKED vs WAITING",
      explanation: "BLOCKED and WAITING both mean 'not running', but for different reasons. BLOCKED = thread wants a synchronized lock that another thread holds. WAITING = thread voluntarily gave up CPU and waits to be explicitly notified (or for join to complete).",
      code: `public class BlockedVsWaiting {
    static final Object LOCK = new Object();

    public static void main(String[] args) throws InterruptedException {
        // T1 holds the lock for 1 second
        Thread t1 = new Thread(() -> {
            synchronized (LOCK) {
                try { Thread.sleep(1000); } catch (InterruptedException e) {}
            }
        }, "T1-holder");

        // T2 tries to acquire the same lock → BLOCKED
        Thread t2 = new Thread(() -> {
            synchronized (LOCK) { /* just needs the lock */ }
        }, "T2-blocked");

        // T3 calls wait() → WAITING
        Thread t3 = new Thread(() -> {
            synchronized (LOCK) {
                try { LOCK.wait(); } catch (InterruptedException e) {}
            }
        }, "T3-waiting");

        t1.start();
        Thread.sleep(100);
        t2.start();
        // T3 can't start while T1 holds lock, so demonstrate separately
        System.out.println("T1: " + t1.getState()); // TIMED_WAITING (in sleep)
        System.out.println("T2: " + t2.getState()); // BLOCKED
        t1.join(); t2.join();
    }
}`
    },
    {
      step: 3,
      title: "State Transitions Summary",
      explanation: "Key transitions to memorise: start() → RUNNABLE; acquiring CPU → RUNNING (sub-state of RUNNABLE in JVM model); sleep()/wait(n)/join(n) → TIMED_WAITING; wait()/join() → WAITING; trying locked monitor → BLOCKED; notify()/notifyAll() → BLOCKED (then RUNNABLE once lock acquired); run() returns → TERMINATED.",
      code: `// Concise state-transition cheat-sheet in code comments
public class TransitionSummary {
    /*
      NEW ──── start() ────────────────────► RUNNABLE
                                                │
                        ┌───────────────────────┤
                        │                       │
                 sleep(n)/wait(n)          wait()/join()
                        │                       │
                        ▼                       ▼
                 TIMED_WAITING             WAITING
                        │                       │
               timeout/interrupt        notify/interrupt
                        │                       │
                        └──────────► BLOCKED ◄──┘
                                        │
                                   lock acquired
                                        │
                                        ▼
                                    RUNNABLE
                                        │
                                    run() ends
                                        │
                                        ▼
                                   TERMINATED
    */
    public static void main(String[] args) throws Exception {
        Thread t = new Thread(() -> {});
        System.out.println(t.getState()); // NEW
        t.start();
        t.join();
        System.out.println(t.getState()); // TERMINATED
        // Cannot restart a terminated thread — throws IllegalThreadStateException
    }
}`
    }
  ],
  keyTakeaways: [
    "There are exactly 6 Thread states: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.",
    "BLOCKED = waiting for a monitor lock; WAITING = waiting for notify/join with no timeout.",
    "sleep() → TIMED_WAITING; wait() → WAITING; trying to enter synchronized → BLOCKED.",
    "A terminated thread cannot be restarted — calling start() again throws IllegalThreadStateException.",
    "Use thread.getState() to inspect state; useful in debugging and monitoring tools."
  ],
  practiceQuestions: [
    mcq("tl-1", "A thread calls Thread.sleep(1000). What state is it in during that time?",
      ["WAITING","BLOCKED","TIMED_WAITING","SLEEPING"],
      2, "sleep(millis) puts the thread in TIMED_WAITING. WAITING is for indefinite waits like Object.wait() with no timeout."),
    mcq("tl-2", "Thread A holds a synchronized lock. Thread B tries to enter the same synchronized block. What state is Thread B in?",
      ["WAITING","TIMED_WAITING","BLOCKED","RUNNABLE"],
      2, "Competing for a monitor lock puts the thread in BLOCKED state, not WAITING."),
    coding("tl-3", "Write code that starts a thread, makes it sleep for 500ms, and prints its state while it is sleeping and after it finishes.",
      `public class StateCheck {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            try { Thread.sleep(500); } catch (InterruptedException e) {}
        });
        // print state before start, during sleep, after join
    }
}`,
      `public class StateCheck {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            try { Thread.sleep(500); } catch (InterruptedException e) {}
        });
        System.out.println("Before start: " + t.getState()); // NEW
        t.start();
        Thread.sleep(100);
        System.out.println("During sleep: " + t.getState()); // TIMED_WAITING
        t.join();
        System.out.println("After finish: " + t.getState()); // TERMINATED
    }
}`)
  ]
};

// ─── 4. Synchronization ───────────────────────────────────────────────────────
const TOPIC_SYNCHRONIZATION = {
  id: "synchronization",
  title: "Synchronization",
  courseId: "java-core",
  section: "multithreading",
  prev: "thread-lifecycle",
  next: "inter-thread",
  introduction: "When multiple threads access shared mutable data without coordination, race conditions produce wrong results — even for something as simple as incrementing a counter. Java's synchronized keyword and the volatile modifier are the fundamental tools for ensuring thread safety: synchronized guarantees mutual exclusion AND visibility; volatile guarantees visibility only.",
  realWorldAnalogy: {
    title: "Single ATM Machine",
    body: "Without synchronization, two people simultaneously withdrawing from the same account is like two clerks both reading a balance of $100, both approving $80 withdrawals, and both writing $20 back — the bank loses $60. A synchronized block is the lock on the ATM door: only one person can operate it at a time, so each transaction sees the correct, up-to-date balance."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Race Condition and synchronized Method",
      explanation: "A race condition occurs when the result depends on the interleaving of thread operations. The classic example: two threads both read a counter, both increment, both write back — one increment is lost. Marking the method synchronized puts a lock on 'this' for instance methods, preventing concurrent entry.",
      code: `public class Counter {
    private int count = 0;

    // WITHOUT synchronized — race condition!
    public void incrementUnsafe() { count++; } // read-modify-write: NOT atomic

    // WITH synchronized — thread-safe
    public synchronized void increment() { count++; }

    public synchronized int getCount() { return count; }
}

// Demo: 2 threads each increment 10,000 times
public class RaceConditionDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter c = new Counter();
        Runnable task = () -> { for (int i = 0; i < 10_000; i++) c.increment(); };

        Thread t1 = new Thread(task);
        Thread t2 = new Thread(task);
        t1.start(); t2.start();
        t1.join();  t2.join();

        System.out.println("Expected: 20000, Got: " + c.getCount()); // always 20000
    }
}`
    },
    {
      step: 2,
      title: "Synchronized Block and Static Synchronized",
      explanation: "A synchronized block locks a specific object, giving finer-grained control than locking 'this'. Static synchronized methods lock the Class object — shared across all instances. Use a dedicated private lock object (the 'lock idiom') to prevent external code from interfering with your lock.",
      code: `public class BankAccount {
    private double balance;
    private final Object lock = new Object(); // dedicated lock object

    public void deposit(double amount) {
        synchronized (lock) {          // only locks this account's lock
            balance += amount;
        }
    }

    public boolean withdraw(double amount) {
        synchronized (lock) {
            if (balance >= amount) { balance -= amount; return true; }
            return false;
        }
    }

    // Static synchronized — locks BankAccount.class
    private static int instanceCount = 0;
    public static synchronized void registerAccount() { instanceCount++; }
    public static synchronized int getCount() { return instanceCount; }
}`
    },
    {
      step: 3,
      title: "volatile and AtomicInteger",
      explanation: "volatile ensures a variable's value is always read from main memory (not a thread-local CPU cache), providing visibility without mutual exclusion. It does NOT make compound operations (like ++) atomic. For atomic operations use java.util.concurrent.atomic.AtomicInteger.",
      code: `import java.util.concurrent.atomic.AtomicInteger;

public class VisibilityDemo {
    // volatile: all threads see the latest value; safe for flags
    private static volatile boolean running = true;

    // AtomicInteger: lock-free atomic increment/decrement
    private static AtomicInteger atomicCount = new AtomicInteger(0);

    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            while (running) {               // always reads fresh value due to volatile
                atomicCount.incrementAndGet(); // atomic — no synchronized needed
            }
        });
        worker.start();
        Thread.sleep(10);
        running = false;  // visible to worker immediately due to volatile
        worker.join();
        System.out.println("Count: " + atomicCount.get());

        // Other useful AtomicInteger methods:
        atomicCount.compareAndSet(atomicCount.get(), 0); // CAS operation
        atomicCount.getAndAdd(5);
    }
}`
    }
  ],
  keyTakeaways: [
    "Race conditions occur when multiple threads perform non-atomic read-modify-write operations on shared data.",
    "synchronized on an instance method locks 'this'; on a static method locks the Class object.",
    "Use a private final Object lock field for more flexible, encapsulated locking.",
    "volatile guarantees visibility (no stale cache reads) but NOT atomicity — ++ is still a race condition.",
    "AtomicInteger/AtomicLong provide lock-free thread-safe arithmetic using CPU-level CAS instructions."
  ],
  practiceQuestions: [
    mcq("sy-1", "Two threads each call count++ on a shared int 1000 times. What is the likely final value?",
      ["Exactly 2000","Between 1000 and 2000 (unpredictable)","Always 1000","Compilation error"],
      1, "count++ is not atomic (it's read-modify-write). Without synchronization, increments can be lost, giving a result less than 2000."),
    mcq("sy-2", "What does the volatile keyword guarantee?",
      ["Atomicity of compound operations","Mutual exclusion between threads","Visibility — reads always see the latest write from any thread","Both atomicity and visibility"],
      2, "volatile only guarantees visibility (no CPU-cache staleness). It does NOT make compound operations like ++ atomic."),
    coding("sy-3", "Write a thread-safe Stack with synchronized push(int) and pop() methods that can be safely used from multiple threads.",
      `import java.util.*;
public class SafeStack {
    private final Deque<Integer> stack = new ArrayDeque<>();
    public void push(int val) { /* TODO: synchronize */ }
    public int pop() { /* TODO: synchronize, throw if empty */ }
    public int size() { return stack.size(); }
}`,
      `import java.util.*;
public class SafeStack {
    private final Deque<Integer> stack = new ArrayDeque<>();
    public synchronized void push(int val) { stack.push(val); }
    public synchronized int pop() {
        if (stack.isEmpty()) throw new NoSuchElementException("Stack is empty");
        return stack.pop();
    }
    public synchronized int size() { return stack.size(); }
}`)
  ]
};

// ─── 5. Inter-Thread Communication ────────────────────────────────────────────
const TOPIC_INTER_THREAD = {
  id: "inter-thread",
  title: "Inter-Thread Communication",
  courseId: "java-core",
  section: "multithreading",
  prev: "synchronization",
  next: "deadlock",
  introduction: "Synchronization prevents concurrent access, but sometimes threads need to coordinate — one thread produces data and another consumes it. Java's wait/notify/notifyAll mechanism, defined on Object, allows threads to efficiently hand off work without busy-waiting. Understanding this pattern is essential for producer-consumer problems and any workflow where threads depend on each other's progress.",
  realWorldAnalogy: {
    title: "Restaurant Kitchen Order System",
    body: "The waiter (producer) places order tickets on a rail (shared buffer). The chef (consumer) picks them up. If the rail is empty, the chef sits and waits (wait()) instead of constantly checking. When the waiter adds a new ticket, they ring a bell (notify()) to wake the chef. The rail itself is the synchronized object — only one person touches it at a time."
  },
  conceptSteps: [
    {
      step: 1,
      title: "wait() and notify() Basics",
      explanation: "wait() and notify() must always be called inside a synchronized block on the same object. wait() releases the lock and suspends the thread. notify() wakes one waiting thread (it must re-acquire the lock before continuing). notifyAll() wakes all waiting threads. Use a while loop (not if) to re-check the condition after waking — guarding against spurious wakeups.",
      code: `public class SharedBuffer {
    private int data;
    private boolean hasData = false;

    // Producer calls this
    public synchronized void produce(int value) throws InterruptedException {
        while (hasData) wait();      // wait if buffer is full (while, not if!)
        data = value;
        hasData = true;
        System.out.println("Produced: " + value);
        notify();                   // wake the waiting consumer
    }

    // Consumer calls this
    public synchronized int consume() throws InterruptedException {
        while (!hasData) wait();     // wait if buffer is empty
        hasData = false;
        System.out.println("Consumed: " + data);
        notify();                   // wake the waiting producer
        return data;
    }
}`
    },
    {
      step: 2,
      title: "Producer-Consumer Pattern",
      explanation: "The classic inter-thread pattern: one or more producers fill a shared buffer; one or more consumers drain it. wait/notify keeps both sides efficient — no busy-waiting. The condition variable (hasData) is always checked in a while loop to handle spurious wakeups.",
      code: `public class ProducerConsumerDemo {
    public static void main(String[] args) {
        SharedBuffer buffer = new SharedBuffer();

        Thread producer = new Thread(() -> {
            for (int i = 1; i <= 5; i++) {
                try { buffer.produce(i); Thread.sleep(100); }
                catch (InterruptedException e) { Thread.currentThread().interrupt(); }
            }
        }, "Producer");

        Thread consumer = new Thread(() -> {
            for (int i = 1; i <= 5; i++) {
                try { buffer.consume(); Thread.sleep(150); }
                catch (InterruptedException e) { Thread.currentThread().interrupt(); }
            }
        }, "Consumer");

        producer.start();
        consumer.start();
    }
}`
    },
    {
      step: 3,
      title: "BlockingQueue — Modern Alternative",
      explanation: "java.util.concurrent.BlockingQueue handles the wait/notify plumbing for you. put() blocks if the queue is full; take() blocks if it's empty. LinkedBlockingQueue and ArrayBlockingQueue are the common implementations. Prefer this over manual wait/notify for production code.",
      code: `import java.util.concurrent.*;

public class BlockingQueueDemo {
    public static void main(String[] args) {
        // Capacity-bound queue — put() blocks when full
        BlockingQueue<Integer> queue = new ArrayBlockingQueue<>(3);

        Thread producer = new Thread(() -> {
            try {
                for (int i = 1; i <= 6; i++) {
                    queue.put(i);           // blocks if queue full
                    System.out.println("Put: " + i + " | size=" + queue.size());
                }
            } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        });

        Thread consumer = new Thread(() -> {
            try {
                for (int i = 1; i <= 6; i++) {
                    Thread.sleep(200);
                    int val = queue.take();  // blocks if queue empty
                    System.out.println("Took: " + val);
                }
            } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        });

        producer.start();
        consumer.start();
    }
}`
    }
  ],
  keyTakeaways: [
    "wait(), notify(), and notifyAll() must be called inside a synchronized block on the lock object.",
    "wait() releases the lock — unlike sleep(), which holds the lock while sleeping.",
    "Always use a while loop (not if) around wait() to guard against spurious wakeups.",
    "notifyAll() is safer than notify() when multiple threads may be waiting on the same condition.",
    "BlockingQueue is the modern, preferred alternative to manual wait/notify for producer-consumer."
  ],
  practiceQuestions: [
    mcq("it-1", "What happens when a thread calls wait() inside a synchronized block?",
      ["It holds the lock and sleeps","It releases the lock and suspends, waiting to be notified","It throws IllegalMonitorStateException","It calls notify() on the same object"],
      1, "wait() releases the monitor lock and suspends the thread. This is key — it allows other threads to enter the synchronized block and call notify()."),
    mcq("it-2", "Why should you always use a while loop (not if) around wait()?",
      ["while loops are faster","To handle spurious wakeups — the thread may wake without being notified","notify() can be called multiple times","wait() may throw an exception on the first call"],
      1, "Spurious wakeups can occur — a thread wakes without an explicit notify(). The while loop re-checks the condition and calls wait() again if it's still not met."),
    coding("it-3", "Implement a simple thread-safe MessageBox where a sender thread puts a message and a receiver thread waits for and retrieves it using wait/notify.",
      `public class MessageBox {
    private String message;
    private boolean hasMessage = false;
    public synchronized void send(String msg) throws InterruptedException { /* TODO */ }
    public synchronized String receive() throws InterruptedException { /* TODO */ }
}`,
      `public class MessageBox {
    private String message;
    private boolean hasMessage = false;
    public synchronized void send(String msg) throws InterruptedException {
        while (hasMessage) wait();
        message = msg;
        hasMessage = true;
        notify();
    }
    public synchronized String receive() throws InterruptedException {
        while (!hasMessage) wait();
        hasMessage = false;
        notify();
        return message;
    }
}`)
  ]
};

// ─── 6. Deadlock ──────────────────────────────────────────────────────────────
const TOPIC_DEADLOCK = {
  id: "deadlock",
  title: "Deadlock",
  courseId: "java-core",
  section: "multithreading",
  prev: "inter-thread",
  next: "file-class",
  introduction: "A deadlock is a situation where two or more threads are permanently blocked, each waiting for a lock held by another. Deadlocks are notoriously hard to reproduce and debug because they depend on exact thread scheduling. Learning the four necessary conditions and prevention strategies — especially consistent lock ordering — is critical for writing robust concurrent code.",
  realWorldAnalogy: {
    title: "Two Drivers on a Narrow Bridge",
    body: "Thread A (car heading north) holds Lock 1 (the southern half of the bridge) and needs Lock 2 (the northern half). Thread B (car heading south) holds Lock 2 and needs Lock 1. Neither will back up (no preemption). Both are stuck forever — classic circular wait deadlock."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Four Conditions and Deadlock Demo",
      explanation: "All four conditions must hold simultaneously for deadlock: (1) Mutual exclusion — resources can't be shared. (2) Hold and wait — holding one lock while waiting for another. (3) No preemption — locks aren't forcibly taken away. (4) Circular wait — thread A waits for B's lock; B waits for A's lock.",
      code: `public class DeadlockDemo {
    static final Object LOCK_A = new Object();
    static final Object LOCK_B = new Object();

    public static void main(String[] args) {
        Thread t1 = new Thread(() -> {
            synchronized (LOCK_A) {              // acquires A
                System.out.println("T1 holds A, waiting for B...");
                try { Thread.sleep(100); } catch (InterruptedException e) {}
                synchronized (LOCK_B) {          // waits for B — DEADLOCK
                    System.out.println("T1 got both locks");
                }
            }
        }, "T1");

        Thread t2 = new Thread(() -> {
            synchronized (LOCK_B) {              // acquires B
                System.out.println("T2 holds B, waiting for A...");
                try { Thread.sleep(100); } catch (InterruptedException e) {}
                synchronized (LOCK_A) {          // waits for A — DEADLOCK
                    System.out.println("T2 got both locks");
                }
            }
        }, "T2");

        t1.start(); t2.start();
        // Program hangs — both threads wait forever
    }
}`
    },
    {
      step: 2,
      title: "Prevention: Lock Ordering",
      explanation: "The simplest deadlock prevention: always acquire locks in the same global order. If both threads always lock A before B, the second thread will block on A (not hold B and wait for A), breaking the circular wait.",
      code: `public class DeadlockFixed {
    static final Object LOCK_A = new Object();
    static final Object LOCK_B = new Object();

    static void safeOperation(String name) {
        // Both threads acquire in the SAME order: A then B
        synchronized (LOCK_A) {
            System.out.println(name + " acquired A");
            try { Thread.sleep(50); } catch (InterruptedException e) {}
            synchronized (LOCK_B) {
                System.out.println(name + " acquired B — doing work");
            }
        }
    }

    public static void main(String[] args) {
        new Thread(() -> safeOperation("T1")).start();
        new Thread(() -> safeOperation("T2")).start();
        // No deadlock: T2 blocks on A until T1 releases both locks
    }
}`
    },
    {
      step: 3,
      title: "tryLock with Timeout and jstack Detection",
      explanation: "ReentrantLock.tryLock(timeout) attempts to acquire a lock but gives up after a timeout, breaking the hold-and-wait condition. Use jstack <pid> in a terminal to capture a thread dump — the JVM prints 'Found one Java-level deadlock' with the exact threads and locks involved.",
      code: `import java.util.concurrent.locks.*;
import java.util.concurrent.TimeUnit;

public class TryLockDemo {
    static final ReentrantLock LOCK_A = new ReentrantLock();
    static final ReentrantLock LOCK_B = new ReentrantLock();

    static void tryAcquireBoth(String name) throws InterruptedException {
        while (true) {
            boolean gotA = LOCK_A.tryLock(50, TimeUnit.MILLISECONDS);
            boolean gotB = false;
            try {
                if (gotA) {
                    gotB = LOCK_B.tryLock(50, TimeUnit.MILLISECONDS);
                    if (gotB) {
                        try {
                            System.out.println(name + " — got both locks, working...");
                            return;
                        } finally { LOCK_B.unlock(); }
                    }
                }
            } finally {
                if (gotA) LOCK_A.unlock(); // release A if we couldn't get B
            }
            Thread.sleep(10); // back off before retry
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Thread t1 = new Thread(() -> { try { tryAcquireBoth("T1"); } catch (InterruptedException e) {} });
        Thread t2 = new Thread(() -> { try { tryAcquireBoth("T2"); } catch (InterruptedException e) {} });
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println("Both completed without deadlock");
    }
}`
    }
  ],
  keyTakeaways: [
    "Deadlock requires all four conditions: mutual exclusion, hold-and-wait, no preemption, circular wait.",
    "The simplest prevention: always acquire multiple locks in the same global order.",
    "ReentrantLock.tryLock(timeout) breaks hold-and-wait by giving up if the lock isn't available.",
    "Use jstack <pid> to get a thread dump; the JVM identifies deadlocked threads automatically.",
    "Minimise lock scope and avoid holding a lock while calling unknown external code."
  ],
  practiceQuestions: [
    mcq("dl-1", "Which of the four deadlock conditions does 'always acquire locks in the same order' break?",
      ["Mutual exclusion","Hold and wait","No preemption","Circular wait"],
      3, "Consistent lock ordering breaks the circular wait condition — if all threads acquire locks in the same order, no cycle of dependencies can form."),
    mcq("dl-2", "What does ReentrantLock.tryLock(100, TimeUnit.MILLISECONDS) do if the lock is unavailable?",
      ["Throws DeadlockException","Waits indefinitely","Returns false after 100ms without acquiring the lock","Interrupts the lock holder"],
      2, "tryLock with a timeout returns false (not throws) if the lock cannot be acquired within the given time, allowing the caller to back off."),
    coding("dl-3", "Fix the deadlock in this code by applying consistent lock ordering.",
      `public class BrokenTransfer {
    static final Object ACC_1 = new Object();
    static final Object ACC_2 = new Object();
    static void transferAtoB() {
        synchronized (ACC_1) { synchronized (ACC_2) { System.out.println("A→B"); } }
    }
    static void transferBtoA() {
        synchronized (ACC_2) { synchronized (ACC_1) { System.out.println("B→A"); } }
    }
}`,
      `public class FixedTransfer {
    static final Object ACC_1 = new Object();
    static final Object ACC_2 = new Object();
    // Both methods acquire in the same order: ACC_1 then ACC_2
    static void transferAtoB() {
        synchronized (ACC_1) { synchronized (ACC_2) { System.out.println("A→B"); } }
    }
    static void transferBtoA() {
        synchronized (ACC_1) { synchronized (ACC_2) { System.out.println("B→A"); } }
    }
}`)
  ]
};

// ─── 7. File Class ────────────────────────────────────────────────────────────
const TOPIC_FILE_CLASS = {
  id: "file-class",
  title: "File Class",
  courseId: "java-core",
  section: "file-handling",
  prev: "deadlock",
  next: "filereader-writer",
  introduction: "java.io.File is Java's representation of a file or directory path — it doesn't hold file contents, just the path and metadata. It provides methods to create, delete, rename, list directory contents, and query attributes. Java 7's NIO Files utility class offers a more modern, exception-friendly API for the same operations.",
  realWorldAnalogy: {
    title: "Filing Cabinet Index Card",
    body: "A File object is like an index card in a filing cabinet — it tells you where a document lives (path), whether it exists, how big it is, and when it was last modified. It doesn't contain the document itself. To actually read or write the document, you open a drawer (FileReader/FileWriter) using that index card's address."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating and Querying Files",
      explanation: "File's constructor takes a path string. createNewFile() creates the file if it doesn't exist (returns false if it does). exists(), isFile(), isDirectory(), length(), getName(), getAbsolutePath() are the core query methods.",
      code: `import java.io.*;

public class FileBasics {
    public static void main(String[] args) throws IOException {
        File file = new File("notes.txt");

        boolean created = file.createNewFile(); // creates only if absent
        System.out.println("Created: " + created);
        System.out.println("Exists:  " + file.exists());
        System.out.println("Is file: " + file.isFile());
        System.out.println("Size:    " + file.length() + " bytes");
        System.out.println("Name:    " + file.getName());
        System.out.println("Path:    " + file.getAbsolutePath());

        // Rename (also works for moving within same filesystem)
        File renamed = new File("notes_backup.txt");
        file.renameTo(renamed);

        // Delete
        renamed.delete();
        System.out.println("After delete, exists: " + renamed.exists());
    }
}`
    },
    {
      step: 2,
      title: "Directory Operations and listFiles()",
      explanation: "mkdir() creates a single directory; mkdirs() creates the full path including any missing parents. listFiles() returns an array of File objects for all entries in a directory (null if the File is not a directory).",
      code: `import java.io.*;

public class DirectoryOps {
    public static void main(String[] args) {
        // Create nested directories
        File dir = new File("output/reports/2024");
        boolean created = dir.mkdirs();  // creates all three levels
        System.out.println("Dirs created: " + created);

        // List directory contents
        File parent = new File("output");
        File[] entries = parent.listFiles();
        if (entries != null) {
            for (File entry : entries) {
                System.out.printf("%-20s %s  %d bytes%n",
                    entry.getName(),
                    entry.isDirectory() ? "[DIR]" : "[FILE]",
                    entry.length());
            }
        }

        // Filter: only .txt files
        File[] txtFiles = parent.listFiles((dir2, name) -> name.endsWith(".txt"));
        System.out.println("Text files: " + (txtFiles != null ? txtFiles.length : 0));
    }
}`
    },
    {
      step: 3,
      title: "Java NIO Files Utility",
      explanation: "java.nio.file.Files (Java 7+) provides static utility methods that are more expressive and throw proper IOException. Path (from Paths.get() or Path.of()) replaces File in modern code. Key methods: exists, createFile, createDirectories, delete, copy, move, readAllBytes, write.",
      code: `import java.nio.file.*;
import java.io.IOException;

public class NIOFilesDemo {
    public static void main(String[] args) throws IOException {
        Path path = Path.of("demo.txt");           // Java 11+

        // Create
        if (!Files.exists(path)) Files.createFile(path);

        // Write bytes / string
        Files.writeString(path, "Hello NIO!");    // Java 11+

        // Read back
        String content = Files.readString(path);  // Java 11+
        System.out.println(content);

        // Query
        System.out.println("Size: " + Files.size(path) + " bytes");
        System.out.println("Hidden: " + Files.isHidden(path));

        // Copy and move
        Path copy = Path.of("demo_copy.txt");
        Files.copy(path, copy, StandardCopyOption.REPLACE_EXISTING);
        Files.move(copy, Path.of("demo_moved.txt"), StandardCopyOption.REPLACE_EXISTING);

        // Delete
        Files.deleteIfExists(path);
        Files.deleteIfExists(Path.of("demo_moved.txt"));
    }
}`
    }
  ],
  keyTakeaways: [
    "java.io.File represents a path — not file contents. Use readers/writers to read or write data.",
    "createNewFile() is atomic and returns false (not an exception) if the file already exists.",
    "mkdirs() creates the full directory hierarchy; mkdir() only creates one level.",
    "listFiles() returns null for non-directories and for I/O errors — always null-check the result.",
    "Prefer java.nio.file.Files and Path (Java 7+) for modern code — cleaner API with better error handling."
  ],
  practiceQuestions: [
    mcq("fc-1", "What does File.mkdirs() do that File.mkdir() does not?",
      ["It creates the file instead of a directory","It creates all missing parent directories in the path","It sets directory permissions","It returns a Path object"],
      1, "mkdirs() creates the full path including any non-existent parent directories. mkdir() fails if the parent doesn't exist."),
    mcq("fc-2", "What does File.listFiles() return if called on a File that is not a directory?",
      ["An empty array","null","Throws IOException","A single-element array with the file itself"],
      1, "listFiles() returns null when called on a non-directory or when an I/O error occurs. Always null-check the result."),
    coding("fc-3", "Write a method that takes a directory path and returns the count of .java files directly inside it (non-recursive).",
      `import java.io.*;
public class JavaFileCounter {
    public static int countJavaFiles(String dirPath) {
        // Return count of .java files in the given directory
        return 0;
    }
}`,
      `import java.io.*;
public class JavaFileCounter {
    public static int countJavaFiles(String dirPath) {
        File dir = new File(dirPath);
        File[] javaFiles = dir.listFiles((d, name) -> name.endsWith(".java"));
        return javaFiles == null ? 0 : javaFiles.length;
    }
}`)
  ]
};

// ─── 8. FileReader and FileWriter ─────────────────────────────────────────────
const TOPIC_FILEREADER_WRITER = {
  id: "filereader-writer",
  title: "FileReader and FileWriter",
  courseId: "java-core",
  section: "file-handling",
  prev: "file-class",
  next: "buffered-io",
  introduction: "FileReader and FileWriter are character-based streams for reading and writing text files. While they work, reading a file character-by-character is slow — they are almost always wrapped in BufferedReader/BufferedWriter for performance. Understanding try-with-resources for automatic closing and the append mode flag are key practical details.",
  realWorldAnalogy: {
    title: "Reading a Book Letter by Letter",
    body: "FileReader reading character-by-character is like reading a book one letter at a time, making a library trip for each letter. Wrapping it in a BufferedReader is like borrowing a whole page at once — you still read letter-by-letter conceptually, but the physical fetching is batched. FileWriter is the same in reverse for writing."
  },
  conceptSteps: [
    {
      step: 1,
      title: "FileWriter — Writing Text Files",
      explanation: "FileWriter writes characters to a file. The second constructor argument (true) enables append mode — otherwise the file is overwritten. Always close the writer; use try-with-resources to guarantee closure even if an exception occurs.",
      code: `import java.io.*;

public class FileWriterDemo {
    public static void main(String[] args) {
        // Overwrite mode (default)
        try (FileWriter fw = new FileWriter("log.txt")) {
            fw.write("Line 1\n");
            fw.write("Line 2\n");
            fw.write(65);           // writes character 'A' (Unicode 65)
        } catch (IOException e) {
            System.err.println("Write failed: " + e.getMessage());
        }

        // Append mode — adds to existing content
        try (FileWriter fw = new FileWriter("log.txt", true)) {
            fw.write("Line 3 (appended)\n");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}`
    },
    {
      step: 2,
      title: "FileReader — Reading Text Files",
      explanation: "FileReader.read() returns an int: the next character's Unicode value, or -1 at end-of-file. Reading char-by-char in a loop is the basic pattern; in practice always wrap with BufferedReader for efficiency and line-at-a-time reading.",
      code: `import java.io.*;

public class FileReaderDemo {
    public static void main(String[] args) {
        // Character-by-character read
        try (FileReader fr = new FileReader("log.txt")) {
            int ch;
            StringBuilder sb = new StringBuilder();
            while ((ch = fr.read()) != -1) {  // -1 = EOF
                sb.append((char) ch);
            }
            System.out.println(sb);
        } catch (FileNotFoundException e) {
            System.err.println("File not found: " + e.getMessage());
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}`
    },
    {
      step: 3,
      title: "Charset Awareness",
      explanation: "FileReader/FileWriter use the platform's default charset (often UTF-8 on modern systems, but historically not on Windows). For portable code, always specify the charset explicitly using the overloaded constructors available since Java 11, or use OutputStreamWriter/InputStreamReader with an explicit Charset.",
      code: `import java.io.*;
import java.nio.charset.StandardCharsets;

public class CharsetDemo {
    public static void main(String[] args) throws IOException {
        // Java 11+: explicit charset in constructor
        try (FileWriter fw = new FileWriter("utf8file.txt", StandardCharsets.UTF_8)) {
            fw.write("Héllo Wörld — works correctly with UTF-8");
        }

        try (FileReader fr = new FileReader("utf8file.txt", StandardCharsets.UTF_8)) {
            int ch;
            while ((ch = fr.read()) != -1) System.out.print((char) ch);
        }
        System.out.println();

        // Pre-Java 11 equivalent (always worked):
        try (Writer w = new OutputStreamWriter(
                new FileOutputStream("utf8file2.txt"), StandardCharsets.UTF_8)) {
            w.write("Same result, more verbose");
        }
    }
}`
    }
  ],
  keyTakeaways: [
    "FileReader/FileWriter are character streams; FileInputStream/FileOutputStream are byte streams.",
    "new FileWriter(file, true) opens in append mode; the default overwrites the file.",
    "read() returns int -1 at EOF — cast to char only after checking for -1.",
    "Always use try-with-resources to guarantee the stream is closed, even on exception.",
    "Specify charset explicitly (Java 11+) for portable code; relying on default charset is fragile."
  ],
  practiceQuestions: [
    mcq("frw-1", "What does FileReader.read() return when it reaches the end of the file?",
      ["0","'\\0' (null char)","throws EOFException","-1 as int"],
      3, "read() returns -1 (as int) at EOF. This is why the return type is int, not char — char cannot represent -1."),
    mcq("frw-2", "How do you open a FileWriter to add content to an existing file without erasing it?",
      ["new FileWriter(file, false)","new FileWriter(file, true)","new FileWriter(file, StandardOpenOption.APPEND)","FileWriter cannot append"],
      1, "The boolean second argument is the append flag. true = append mode; false (or omitted) = overwrite mode."),
    coding("frw-3", "Write a method that appends a log entry (with a newline) to a file named 'app.log', creating it if it doesn't exist.",
      `import java.io.*;
public class Logger {
    public static void log(String message) {
        // Append message + newline to app.log
    }
}`,
      `import java.io.*;
public class Logger {
    public static void log(String message) {
        try (FileWriter fw = new FileWriter("app.log", true)) {
            fw.write(message + System.lineSeparator());
        } catch (IOException e) {
            System.err.println("Logging failed: " + e.getMessage());
        }
    }
}`)
  ]
};

// ─── 9. Buffered I/O ──────────────────────────────────────────────────────────
const TOPIC_BUFFERED_IO = {
  id: "buffered-io",
  title: "Buffered I/O",
  courseId: "java-core",
  section: "file-handling",
  prev: "filereader-writer",
  next: "serialization",
  introduction: "BufferedReader and BufferedWriter wrap character streams with an in-memory buffer, dramatically reducing the number of system calls. BufferedReader adds the crucial readLine() method that returns whole lines of text. Combined with try-with-resources, they form the standard pattern for reading and writing text files in Java.",
  realWorldAnalogy: {
    title: "Grocery Shopping with a Trolley",
    body: "FileReader going to the OS for every character is like making a separate supermarket trip for each item. BufferedReader is like taking a shopping trolley (the buffer) — you still fetch the same items, but you batch them into one trip per aisle. The OS call happens once per buffer-fill (typically 8KB), not once per character."
  },
  conceptSteps: [
    {
      step: 1,
      title: "BufferedReader and readLine()",
      explanation: "Wrap a FileReader in BufferedReader to get buffered reads and the readLine() convenience method. readLine() returns null (not an empty string) when EOF is reached — always check for null in the while condition.",
      code: `import java.io.*;

public class BufferedReadDemo {
    public static void main(String[] args) throws IOException {
        // Write test file first
        try (BufferedWriter bw = new BufferedWriter(new FileWriter("poem.txt"))) {
            bw.write("Roses are red"); bw.newLine();
            bw.write("Violets are blue"); bw.newLine();
            bw.write("Java is verbose"); bw.newLine();
            bw.write("But gets things done too"); bw.newLine();
        }

        // Read line by line — readLine() returns null at EOF
        try (BufferedReader br = new BufferedReader(new FileReader("poem.txt"))) {
            String line;
            int lineNum = 1;
            while ((line = br.readLine()) != null) {
                System.out.println(lineNum++ + ": " + line);
            }
        }
    }
}`
    },
    {
      step: 2,
      title: "BufferedWriter and Performance",
      explanation: "BufferedWriter accumulates writes in an internal buffer and flushes to disk in larger chunks. newLine() writes the platform-appropriate line separator. The performance difference versus unbuffered FileWriter is dramatic for many small writes.",
      code: `import java.io.*;

public class PerformanceDemo {
    static void writeUnbuffered(int lines) throws IOException {
        long start = System.currentTimeMillis();
        try (FileWriter fw = new FileWriter("unbuffered.txt")) {
            for (int i = 0; i < lines; i++) fw.write("Line " + i + "\n");
        }
        System.out.println("Unbuffered: " + (System.currentTimeMillis() - start) + "ms");
    }

    static void writeBuffered(int lines) throws IOException {
        long start = System.currentTimeMillis();
        try (BufferedWriter bw = new BufferedWriter(new FileWriter("buffered.txt"))) {
            for (int i = 0; i < lines; i++) { bw.write("Line " + i); bw.newLine(); }
        }
        System.out.println("Buffered:   " + (System.currentTimeMillis() - start) + "ms");
    }

    public static void main(String[] args) throws IOException {
        writeUnbuffered(50_000);  // noticeably slower
        writeBuffered(50_000);    // much faster
    }
}`
    },
    {
      step: 3,
      title: "Modern NIO Alternative: Files.readAllLines / Files.write",
      explanation: "Java NIO's Files class offers one-line alternatives for small files. Files.readAllLines() returns a List<String>; Files.write() accepts an Iterable<String>. For large files, the line-by-line BufferedReader pattern is still preferred to avoid loading everything into memory.",
      code: `import java.nio.file.*;
import java.util.*;
import java.io.IOException;

public class NIOTextDemo {
    public static void main(String[] args) throws IOException {
        Path path = Path.of("data.txt");

        // Write list of lines
        List<String> linesToWrite = List.of("Alpha", "Beta", "Gamma", "Delta");
        Files.write(path, linesToWrite);   // overwrites by default

        // Append lines
        Files.write(path, List.of("Epsilon"), StandardOpenOption.APPEND);

        // Read all lines into List<String> (fine for small files)
        List<String> lines = Files.readAllLines(path);
        lines.forEach(System.out::println);

        // For large files — use a Stream<String> (lazy, line-by-line)
        try (var stream = Files.lines(path)) {
            stream.filter(l -> l.startsWith("A"))
                  .forEach(System.out::println);
        }
    }
}`
    }
  ],
  keyTakeaways: [
    "BufferedReader/BufferedWriter add an 8KB in-memory buffer — dramatically fewer OS calls.",
    "readLine() returns null at EOF — use while((line = br.readLine()) != null) pattern.",
    "bw.newLine() writes the platform line separator (\\r\\n on Windows, \\n on Unix).",
    "Files.readAllLines() is concise for small files; BufferedReader is better for large files.",
    "Always wrap in try-with-resources — the outermost stream's close() propagates to wrapped streams."
  ],
  practiceQuestions: [
    mcq("bio-1", "What does BufferedReader.readLine() return when there are no more lines?",
      ["An empty string \"\"","\\n","null","Throws IOException"],
      2, "readLine() returns null at end-of-stream, not an empty string. An empty string means a blank line was actually in the file."),
    mcq("bio-2", "Why is BufferedWriter faster than FileWriter for many small writes?",
      ["It compresses the data","It writes to a memory buffer and flushes to disk in larger chunks, reducing OS calls","It uses a separate thread","It skips the filesystem cache"],
      1, "Each OS write call has overhead. BufferedWriter batches data in an 8KB buffer and makes far fewer, larger OS calls."),
    coding("bio-3", "Write a method that reads a text file and returns the number of non-empty lines.",
      `import java.io.*;
public class LineCounter {
    public static int countNonEmptyLines(String filePath) throws IOException {
        // Use BufferedReader to count lines that are not blank
        return 0;
    }
}`,
      `import java.io.*;
public class LineCounter {
    public static int countNonEmptyLines(String filePath) throws IOException {
        int count = 0;
        try (BufferedReader br = new BufferedReader(new FileReader(filePath))) {
            String line;
            while ((line = br.readLine()) != null) {
                if (!line.trim().isEmpty()) count++;
            }
        }
        return count;
    }
}`)
  ]
};

// ─── 10. Serialization ────────────────────────────────────────────────────────
const TOPIC_SERIALIZATION = {
  id: "serialization",
  title: "Serialization",
  courseId: "java-core",
  section: "file-handling",
  prev: "buffered-io",
  next: "deserialization",
  introduction: "Serialization converts a Java object's state into a byte stream so it can be saved to a file, sent over a network, or stored in a database. Implementing the Serializable marker interface is all it takes to opt in. Key concerns: serialVersionUID for version control, transient for excluding sensitive fields, and the requirement that all referenced objects also be Serializable.",
  realWorldAnalogy: {
    title: "Packing a Suitcase for Shipping",
    body: "Serialization is packing an entire room (object graph) into a suitcase (byte stream) to ship somewhere. Each item in the room must itself be packable (Serializable). Items marked 'fragile / do not ship' (transient) are left behind. The suitcase label (serialVersionUID) lets the receiver verify they have the right version of the packing instructions."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Implementing Serializable and Writing Objects",
      explanation: "Add implements Serializable to your class. Declare a static final long serialVersionUID to control version compatibility. Use ObjectOutputStream wrapped around a FileOutputStream to write objects to a file.",
      code: `import java.io.*;

public class Employee implements Serializable {
    private static final long serialVersionUID = 1L; // version stamp

    private String name;
    private int    age;
    private transient String password; // NOT serialized

    public Employee(String name, int age, String password) {
        this.name = name; this.age = age; this.password = password;
    }
    @Override public String toString() {
        return "Employee{name=" + name + ", age=" + age + ", password=" + password + "}";
    }
}

public class SerializeDemo {
    public static void main(String[] args) throws IOException {
        Employee emp = new Employee("Alice", 30, "secret123");
        System.out.println("Before: " + emp);

        try (ObjectOutputStream oos = new ObjectOutputStream(
                new FileOutputStream("employee.ser"))) {
            oos.writeObject(emp);
            System.out.println("Serialized to employee.ser");
        }
    }
}`
    },
    {
      step: 2,
      title: "transient and Object Graph",
      explanation: "Fields marked transient are skipped during serialization and restored to their default value (null, 0, false) on deserialization. If an Employee references an Address object, Address must also implement Serializable — the entire reachable object graph is serialized.",
      code: `import java.io.*;

public class Address implements Serializable {
    private static final long serialVersionUID = 1L;
    String city;
    Address(String city) { this.city = city; }
}

public class EmployeeWithAddress implements Serializable {
    private static final long serialVersionUID = 1L;
    String name;
    transient String password;  // skipped
    Address address;            // must also be Serializable

    EmployeeWithAddress(String name, String pwd, Address addr) {
        this.name = name; this.password = pwd; this.address = addr;
    }
    @Override public String toString() {
        return name + " in " + (address != null ? address.city : "?")
             + " pwd=" + password;  // password will be null after deserialization
    }
}`
    },
    {
      step: 3,
      title: "serialVersionUID — Why It Matters",
      explanation: "If you add/remove fields from a Serializable class and don't declare serialVersionUID, Java auto-generates one based on class structure. Deserializing an old file with a new class version throws InvalidClassException. Declaring a fixed serialVersionUID gives you control over compatibility.",
      code: `// Version 1 — saved to disk
class Config implements Serializable {
    private static final long serialVersionUID = 1L;
    String host = "localhost";
    int port = 8080;
    // Serialized bytes on disk include serialVersionUID = 1L
}

// Version 2 — adding a field
class Config implements Serializable {
    private static final long serialVersionUID = 1L; // SAME UID → compatible
    String host = "localhost";
    int port = 8080;
    String protocol = "https"; // new field — gets default "null" when reading old data

    // If we changed to serialVersionUID = 2L, reading old files would throw:
    // java.io.InvalidClassException: local class incompatible:
    // stream classdesc serialVersionUID = 1, local class serialVersionUID = 2
}`
    }
  ],
  keyTakeaways: [
    "Serializable is a marker interface (no methods) — implementing it opts the class into serialization.",
    "Always declare serialVersionUID explicitly to control version compatibility.",
    "transient fields are skipped during serialization and default-initialized on deserialization.",
    "All objects in the serialized graph must also be Serializable, or NotSerializableException is thrown.",
    "ObjectOutputStream wraps any OutputStream — typically FileOutputStream for file persistence."
  ],
  practiceQuestions: [
    mcq("ser-1", "What is the purpose of the transient keyword in serialization?",
      ["It speeds up serialization","It marks a field to be excluded from serialization","It makes a field final","It indicates a field should be serialized first"],
      1, "transient tells ObjectOutputStream to skip that field. On deserialization, the field gets its default value (null for objects, 0 for primitives)."),
    mcq("ser-2", "What exception is thrown when you try to serialize an object whose class does not implement Serializable?",
      ["SerializationException","ClassCastException","NotSerializableException","IOException"],
      2, "java.io.NotSerializableException is thrown at runtime when ObjectOutputStream encounters an object (or referenced object) that doesn't implement Serializable."),
    coding("ser-3", "Create a serializable Product class with id (int) and name (String), then write a method that saves a Product to a file.",
      `import java.io.*;
public class Product /* TODO: make serializable */ {
    int id; String name;
    Product(int id, String name) { this.id = id; this.name = name; }
}
public class ProductStore {
    public static void save(Product p, String filename) throws IOException {
        // Serialize p to filename
    }
}`,
      `import java.io.*;
public class Product implements Serializable {
    private static final long serialVersionUID = 1L;
    int id; String name;
    Product(int id, String name) { this.id = id; this.name = name; }
}
public class ProductStore {
    public static void save(Product p, String filename) throws IOException {
        try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream(filename))) {
            oos.writeObject(p);
        }
    }
}`)
  ]
};

// ─── 11. Deserialization ──────────────────────────────────────────────────────
const TOPIC_DESERIALIZATION = {
  id: "deserialization",
  title: "Deserialization",
  courseId: "java-core",
  section: "file-handling",
  prev: "serialization",
  next: "byte-streams",
  introduction: "Deserialization reconstructs a Java object from a byte stream using ObjectInputStream. The process bypasses constructors — fields are restored directly from the stream. This makes deserialization fast but also a potential security risk: never deserialize data from untrusted sources without validation, as crafted byte streams can exploit gadget chains to execute arbitrary code.",
  realWorldAnalogy: {
    title: "Unpacking a Shipped Suitcase",
    body: "Deserialization is unpacking the suitcase that was packed during serialization. The room (object) is reassembled from the packed items. Items left out (transient) reappear with their defaults. If the packing instructions (class definition) have changed incompatibly since packing (serialVersionUID mismatch), you can't unpack — the labels don't match."
  },
  conceptSteps: [
    {
      step: 1,
      title: "ObjectInputStream and readObject()",
      explanation: "ObjectInputStream wraps an InputStream (typically FileInputStream). readObject() returns Object — you must cast to the expected type. It can throw ClassNotFoundException if the class isn't on the classpath, and InvalidClassException if serialVersionUID doesn't match.",
      code: `import java.io.*;

public class DeserializeDemo {
    public static void main(String[] args) {
        // Assumes employee.ser was created by SerializeDemo
        try (ObjectInputStream ois = new ObjectInputStream(
                new FileInputStream("employee.ser"))) {

            Employee emp = (Employee) ois.readObject(); // cast required
            System.out.println("Deserialized: " + emp);
            // Note: transient 'password' field will be null

        } catch (FileNotFoundException e) {
            System.err.println("File not found — run serialization first");
        } catch (ClassNotFoundException e) {
            System.err.println("Class not found on classpath: " + e.getMessage());
        } catch (InvalidClassException e) {
            System.err.println("serialVersionUID mismatch: " + e.getMessage());
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}`
    },
    {
      step: 2,
      title: "Custom readObject() Method",
      explanation: "Define a private readObject(ObjectInputStream) method in your class to customise deserialization — validate fields, decrypt data, or initialise transient fields. The JVM calls this instead of the default mechanism when present.",
      code: `import java.io.*;

public class SecureEmployee implements Serializable {
    private static final long serialVersionUID = 1L;
    private String name;
    private int age;
    private transient String sessionToken; // not persisted, generated on load

    public SecureEmployee(String name, int age) {
        this.name = name; this.age = age;
    }

    // Called by JVM during deserialization (must be private)
    private void readObject(ObjectInputStream ois)
            throws IOException, ClassNotFoundException {
        ois.defaultReadObject();         // restore normal fields
        if (age < 0 || age > 150) {
            throw new InvalidObjectException("Invalid age: " + age);
        }
        // Re-initialize transient fields
        sessionToken = "TOKEN-" + System.currentTimeMillis();
        System.out.println("Custom readObject called, token: " + sessionToken);
    }
}`
    },
    {
      step: 3,
      title: "Security Warning and Alternatives",
      explanation: "Deserializing untrusted data is one of the most dangerous operations in Java (OWASP Top 10). Attackers craft byte streams that exploit classes already on the classpath ('gadget chains') to run arbitrary code. Prefer JSON/XML with validation (Jackson, Gson) for data exchange. If you must use Java serialization, use ObjectInputFilter (Java 9+) to whitelist allowed classes.",
      code: `import java.io.*;

public class SafeDeserialize {
    public static Object safeRead(byte[] data, Class<?> expectedType) throws Exception {
        try (ObjectInputStream ois = new ObjectInputStream(
                new ByteArrayInputStream(data))) {

            // Java 9+: whitelist only expected class
            ois.setObjectInputFilter(info -> {
                if (info.serialClass() == null) return ObjectInputFilter.Status.UNDECIDED;
                return info.serialClass() == expectedType
                    ? ObjectInputFilter.Status.ALLOWED
                    : ObjectInputFilter.Status.REJECTED;
            });

            return ois.readObject();
        }
    }

    // Preferred alternative: use JSON
    // ObjectMapper mapper = new ObjectMapper(); // Jackson
    // Employee emp = mapper.readValue(json, Employee.class);
    // - No class-loading gadget chains
    // - Human-readable
    // - Works across languages
}`
    }
  ],
  keyTakeaways: [
    "readObject() returns Object — always cast and handle ClassNotFoundException.",
    "InvalidClassException is thrown when the serialVersionUID in the stream doesn't match the class.",
    "Deserialization bypasses constructors — fields are set directly from the byte stream.",
    "Define private readObject(ObjectInputStream) to validate or reinitialise fields after deserialization.",
    "Never deserialize untrusted data — use ObjectInputFilter or switch to JSON/XML for external data."
  ],
  practiceQuestions: [
    mcq("ds-1", "What exception is thrown when deserializing a file and the serialVersionUID in the file doesn't match the class?",
      ["ClassNotFoundException","ClassCastException","InvalidClassException","SerialVersionMismatchException"],
      2, "InvalidClassException is a subclass of ObjectStreamException thrown when the stream's serialVersionUID doesn't match the local class definition."),
    mcq("ds-2", "What is a key security risk of deserializing untrusted data?",
      ["It may cause OutOfMemoryError","Attackers can craft byte streams that use existing classes to execute arbitrary code","It always throws an exception","It only reads primitive types"],
      1, "Java deserialization gadget chain attacks use classes already on the classpath to chain method calls into arbitrary code execution — a critical vulnerability (CVE-level exploits exist for many libraries)."),
    coding("ds-3", "Write a method that deserializes a Product object from a file, returning null if any exception occurs.",
      `import java.io.*;
public class ProductLoader {
    public static Product load(String filename) {
        // Return deserialized Product or null on any error
        return null;
    }
}`,
      `import java.io.*;
public class ProductLoader {
    public static Product load(String filename) {
        try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream(filename))) {
            return (Product) ois.readObject();
        } catch (Exception e) {
            System.err.println("Load failed: " + e.getMessage());
            return null;
        }
    }
}`)
  ]
};

// ─── 12. Byte Streams ─────────────────────────────────────────────────────────
const TOPIC_BYTE_STREAMS = {
  id: "byte-streams",
  title: "Byte Streams",
  courseId: "java-core",
  section: "io-streams",
  prev: "deserialization",
  next: "char-streams",
  introduction: "Byte streams (InputStream/OutputStream and their subclasses) are the lowest-level I/O abstraction in Java — they transfer raw bytes with no character encoding. FileInputStream/FileOutputStream handle files, DataInputStream/DataOutputStream handle primitive types, and ByteArrayInputStream/OutputStream work entirely in memory. All other I/O builds on top of these.",
  realWorldAnalogy: {
    title: "Water Pipe vs Language Translator",
    body: "Byte streams are like water pipes — they move raw bytes (water molecules) with no interpretation. Character streams are like a translator standing at the pipe end, converting byte patterns into readable characters. Images, audio, and binary files need byte streams directly; text files benefit from the translation layer."
  },
  conceptSteps: [
    {
      step: 1,
      title: "FileInputStream and FileOutputStream",
      explanation: "FileInputStream reads raw bytes; read() returns int 0-255 or -1 at EOF. FileOutputStream writes bytes. For efficiency, always read/write byte arrays (buffers) rather than single bytes. The try-with-resources block closes both streams even on exception.",
      code: `import java.io.*;

public class ByteFileCopy {
    public static void main(String[] args) throws IOException {
        // Binary-safe file copy
        try (FileInputStream fis  = new FileInputStream("source.jpg");
             FileOutputStream fos = new FileOutputStream("dest.jpg")) {

            byte[] buffer = new byte[8192]; // 8 KB buffer
            int bytesRead;
            while ((bytesRead = fis.read(buffer)) != -1) {
                fos.write(buffer, 0, bytesRead); // write only bytes actually read
            }
            System.out.println("Copy complete. Available: " + fis.available());
        }

        // Single-byte read (slow — avoid for large files)
        try (FileInputStream fis = new FileInputStream("small.bin")) {
            int b;
            while ((b = fis.read()) != -1) {
                System.out.printf("%02X ", b); // print as hex
            }
        }
    }
}`
    },
    {
      step: 2,
      title: "DataInputStream and DataOutputStream",
      explanation: "DataInputStream/DataOutputStream let you read and write Java primitive types (int, double, boolean, etc.) in a platform-independent binary format. Data written by DataOutputStream can be read back exactly by DataInputStream using matching methods.",
      code: `import java.io.*;

public class DataStreamDemo {
    public static void main(String[] args) throws IOException {
        // Write primitives to file
        try (DataOutputStream dos = new DataOutputStream(
                new FileOutputStream("data.bin"))) {
            dos.writeInt(42);
            dos.writeDouble(3.14159);
            dos.writeBoolean(true);
            dos.writeUTF("Hello");  // writes length-prefixed modified UTF-8
            System.out.println("Written. Total bytes: " + dos.size());
        }

        // Read back in the same order
        try (DataInputStream dis = new DataInputStream(
                new FileInputStream("data.bin"))) {
            System.out.println(dis.readInt());     // 42
            System.out.println(dis.readDouble());  // 3.14159
            System.out.println(dis.readBoolean()); // true
            System.out.println(dis.readUTF());     // Hello
        }
    }
}`
    },
    {
      step: 3,
      title: "ByteArrayInputStream and OutputStream",
      explanation: "ByteArrayInputStream reads from a byte array in memory (no file needed). ByteArrayOutputStream accumulates bytes in memory and can convert to byte[] via toByteArray(). Both are useful for testing, in-memory transformations, and protocol handling.",
      code: `import java.io.*;

public class ByteArrayStreamDemo {
    public static void main(String[] args) throws IOException {
        // ByteArrayOutputStream: accumulate bytes in memory
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        try (DataOutputStream dos = new DataOutputStream(baos)) {
            dos.writeInt(100);
            dos.writeUTF("test");
        }
        byte[] bytes = baos.toByteArray();
        System.out.println("Captured " + bytes.length + " bytes");

        // ByteArrayInputStream: read from that byte array
        try (DataInputStream dis = new DataInputStream(
                new ByteArrayInputStream(bytes))) {
            System.out.println(dis.readInt());  // 100
            System.out.println(dis.readUTF());  // test
        }

        // Useful in unit tests — no actual file needed
        // Also used for network protocol parsing
    }
}`
    }
  ],
  keyTakeaways: [
    "Byte streams transfer raw bytes — no encoding/decoding; use them for binary data (images, audio, .class files).",
    "read() returns int 0-255 per byte, or -1 at EOF; read(byte[]) returns count of bytes read or -1.",
    "Always pass a buffer (byte[8192]) to read/write in chunks — single-byte I/O is orders of magnitude slower.",
    "DataInputStream/DataOutputStream add typed read/write methods for Java primitives.",
    "ByteArrayInputStream/OutputStream work entirely in memory — useful for testing and transformations."
  ],
  practiceQuestions: [
    mcq("bs-1", "Why does FileInputStream.read() return int instead of byte?",
      ["int is faster","byte is unsigned in Java","To represent the EOF value -1, which doesn't fit in a byte","To support 32-bit reads"],
      2, "byte in Java is signed (-128 to 127). -1 as a byte is ambiguous (0xFF is a valid byte value). Returning int allows -1 to unambiguously signal EOF."),
    mcq("bs-2", "What class lets you write and read Java primitive types (int, double, etc.) to/from a binary stream?",
      ["ObjectOutputStream","PrintStream","DataOutputStream/DataInputStream","BufferedOutputStream"],
      2, "DataOutputStream/DataInputStream provide writeInt/readInt, writeDouble/readDouble, etc. — typed binary I/O for primitives."),
    coding("bs-3", "Write a method that reads all bytes from a FileInputStream and returns them as a byte[].",
      `import java.io.*;
public class ByteReader {
    public static byte[] readAllBytes(String path) throws IOException {
        // Read entire file into byte array
        return null;
    }
}`,
      `import java.io.*;
public class ByteReader {
    public static byte[] readAllBytes(String path) throws IOException {
        // Java 9+: Files.readAllBytes or InputStream.readAllBytes()
        try (FileInputStream fis = new FileInputStream(path)) {
            return fis.readAllBytes(); // Java 9+
        }
        // Pre-Java 9 manual approach:
        // ByteArrayOutputStream buffer = new ByteArrayOutputStream();
        // byte[] chunk = new byte[8192]; int n;
        // while ((n = fis.read(chunk)) != -1) buffer.write(chunk, 0, n);
        // return buffer.toByteArray();
    }
}`)
  ]
};

// ─── 13. Char Streams ─────────────────────────────────────────────────────────
const TOPIC_CHAR_STREAMS = {
  id: "char-streams",
  title: "Char Streams",
  courseId: "java-core",
  section: "io-streams",
  prev: "byte-streams",
  next: "inputstream-outputstream",
  introduction: "Character streams (Reader/Writer hierarchy) handle text by converting between characters and bytes using a character encoding. They sit above byte streams in the I/O hierarchy. InputStreamReader bridges the two worlds — it wraps any byte InputStream and decodes bytes into chars using a specified charset. This is the correct way to read text from any byte stream (including network sockets and HTTP responses).",
  realWorldAnalogy: {
    title: "Language Interpreter",
    body: "Byte streams are a foreign language text (raw bytes). Character streams are the interpreter who translates it into your language (Unicode chars). InputStreamReader is the translator who reads the foreign text (bytes) and produces the translation (chars). Without specifying which language encoding to use, the translation may be garbled."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Reader and Writer Hierarchy",
      explanation: "Reader is the abstract base for all character input; Writer for all character output. Key concrete classes: FileReader/FileWriter (file-based), StringReader/StringWriter (in-memory), InputStreamReader/OutputStreamWriter (byte-to-char bridge), PrintWriter (convenience println/format methods).",
      code: `import java.io.*;

public class CharHierarchyDemo {
    public static void main(String[] args) throws IOException {
        // StringWriter: capture output to a String (useful in tests)
        StringWriter sw = new StringWriter();
        sw.write("Hello ");
        sw.write("World");
        sw.append('!');
        String result = sw.toString();
        System.out.println("StringWriter: " + result); // Hello World!

        // StringReader: read from a String as if it were a stream
        try (StringReader sr = new StringReader("ABC")) {
            int ch;
            while ((ch = sr.read()) != -1) {
                System.out.print((char) ch + " "); // A B C
            }
        }
    }
}`
    },
    {
      step: 2,
      title: "InputStreamReader — The Bridge Class",
      explanation: "InputStreamReader wraps a byte InputStream and decodes bytes into chars using a specified charset. This is the correct approach when you have a byte stream but need to read text — specifying the charset explicitly avoids platform-dependent encoding bugs.",
      code: `import java.io.*;
import java.nio.charset.StandardCharsets;

public class BridgeDemo {
    public static void main(String[] args) throws IOException {
        // Read System.in (a byte stream) as UTF-8 text
        // (simulated with ByteArrayInputStream here for testability)
        String input = "Héllo Wörld\n";
        byte[] bytes = input.getBytes(StandardCharsets.UTF_8);

        try (BufferedReader br = new BufferedReader(
                new InputStreamReader(
                    new ByteArrayInputStream(bytes),
                    StandardCharsets.UTF_8))) {          // explicit charset!
            System.out.println(br.readLine()); // Héllo Wörld
        }

        // Reading a file with explicit encoding (preferred over FileReader)
        try (BufferedReader br2 = new BufferedReader(
                new InputStreamReader(
                    new FileInputStream("utf8.txt"),
                    StandardCharsets.UTF_8))) {
            br2.lines().forEach(System.out::println);
        } catch (FileNotFoundException e) { /* file not present in demo */ }
    }
}`
    },
    {
      step: 3,
      title: "PrintWriter — Convenient Text Output",
      explanation: "PrintWriter wraps any Writer (or OutputStream) and adds print/println/printf/format methods. The auto-flush constructor flushes after every println. It never throws IOException from its print methods — check checkError() to detect errors.",
      code: `import java.io.*;

public class PrintWriterDemo {
    public static void main(String[] args) throws IOException {
        // Write to file with PrintWriter
        try (PrintWriter pw = new PrintWriter(new FileWriter("report.txt"))) {
            pw.println("=== Sales Report ===");
            pw.printf("%-15s %8.2f%n", "Widgets", 1234.56);
            pw.printf("%-15s %8.2f%n", "Gadgets",  789.01);
            pw.println("---");
            pw.printf("%-15s %8.2f%n", "Total", 1234.56 + 789.01);
        }

        // PrintWriter to System.out (already a PrintStream, similar API)
        PrintWriter console = new PrintWriter(System.out, true); // auto-flush
        console.println("Console output via PrintWriter");
        console.printf("Pi = %.5f%n", Math.PI);
    }
}`
    }
  ],
  keyTakeaways: [
    "Reader/Writer handle chars; InputStream/OutputStream handle bytes — don't mix them without a bridge.",
    "InputStreamReader is the bridge: wraps a byte stream and decodes to chars using a charset.",
    "Always specify charset explicitly in InputStreamReader — relying on platform default is fragile.",
    "StringReader/StringWriter are in-memory char streams — useful for testing and string processing.",
    "PrintWriter.print/println never throw IOException; use checkError() to detect write failures."
  ],
  practiceQuestions: [
    mcq("cs-1", "Which class bridges a byte InputStream to a character Reader?",
      ["FileReader","BufferedReader","InputStreamReader","CharsetDecoder"],
      2, "InputStreamReader wraps any InputStream and decodes bytes to chars using a specified charset — it is the standard byte-to-char bridge."),
    mcq("cs-2", "What does StringWriter.toString() return?",
      ["A File path","The contents written to the StringWriter as a String","A byte array","The class name"],
      1, "StringWriter accumulates all written characters in a StringBuffer internally; toString() returns the complete accumulated string."),
    coding("cs-3", "Write a method that reads a UTF-8 encoded text file using InputStreamReader (not FileReader) and returns its full content as a String.",
      `import java.io.*;
import java.nio.charset.StandardCharsets;
public class Utf8Reader {
    public static String readUtf8(String path) throws IOException {
        // Use InputStreamReader with UTF-8 charset
        return null;
    }
}`,
      `import java.io.*;
import java.nio.charset.StandardCharsets;
public class Utf8Reader {
    public static String readUtf8(String path) throws IOException {
        StringBuilder sb = new StringBuilder();
        try (BufferedReader br = new BufferedReader(
                new InputStreamReader(new FileInputStream(path), StandardCharsets.UTF_8))) {
            String line;
            while ((line = br.readLine()) != null) {
                sb.append(line).append(System.lineSeparator());
            }
        }
        return sb.toString();
    }
}`)
  ]
};

// ─── 14. InputStream and OutputStream ────────────────────────────────────────
const TOPIC_IS_OS = {
  id: "inputstream-outputstream",
  title: "InputStream and OutputStream",
  courseId: "java-core",
  section: "io-streams",
  prev: "char-streams",
  next: "reader-writer",
  introduction: "InputStream and OutputStream are the abstract roots of the entire byte-stream hierarchy. Understanding their core contract — read/write methods, available(), skip(), mark/reset — and the decorator (wrapper) pattern that chains stream classes together is fundamental to understanding all of Java I/O.",
  realWorldAnalogy: {
    title: "Water Treatment Pipeline",
    body: "A raw InputStream is a pipe from a water source. Wrapping it with BufferedInputStream adds a holding tank (buffer). Wrapping that with DataInputStream adds measurement gauges (typed reads). Wrapping with GZIPInputStream adds a decompressor. Each wrapper adds capability without changing the pipe's interface — that's the decorator pattern."
  },
  conceptSteps: [
    {
      step: 1,
      title: "InputStream Core API",
      explanation: "InputStream's abstract method is read() → int (0-255 or -1). Key concrete methods: read(byte[], offset, len) for buffered reads, skip(n) to advance without reading, available() to estimate readable bytes without blocking, and close() for resource release.",
      code: `import java.io.*;

public class InputStreamAPI {
    public static void main(String[] args) throws IOException {
        byte[] data = {72, 101, 108, 108, 111}; // "Hello" in ASCII
        try (InputStream is = new ByteArrayInputStream(data)) {

            System.out.println("available: " + is.available()); // 5

            // Skip 2 bytes
            is.skip(2);  // skips 'H','e'

            // Read remaining into buffer
            byte[] buf = new byte[10];
            int n = is.read(buf, 0, buf.length);  // returns 3
            System.out.println("Read " + n + " bytes: " + new String(buf, 0, n)); // llo

            // Mark/reset (if supported)
            InputStream markable = new BufferedInputStream(
                new ByteArrayInputStream(data));
            markable.mark(10);    // mark current position, readlimit=10
            markable.read();      // read 'H'
            markable.reset();     // back to mark
            System.out.println("After reset: " + (char) markable.read()); // H again
        }
    }
}`
    },
    {
      step: 2,
      title: "OutputStream Core API",
      explanation: "OutputStream's abstract method is write(int b) — only the low 8 bits are written. write(byte[]) and write(byte[], offset, len) are more efficient overloads. flush() pushes any buffered bytes downstream; close() flushes then releases resources.",
      code: `import java.io.*;

public class OutputStreamAPI {
    public static void main(String[] args) throws IOException {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();

        // write(int) — low 8 bits only
        baos.write(65);         // 'A'
        baos.write(300);        // 300 & 0xFF = 44 = ','

        // write(byte[])
        baos.write("Hello".getBytes());

        // write(byte[], offset, length)
        byte[] src = "World!".getBytes();
        baos.write(src, 0, 5); // "World" (skip '!')

        baos.flush(); // no-op for ByteArrayOutputStream, but good habit
        System.out.println(baos); // A,HelloWorld
        System.out.println("Bytes: " + baos.size());
    }
}`
    },
    {
      step: 3,
      title: "Decorator (Wrapper) Pattern",
      explanation: "Java I/O uses the decorator pattern — each class wraps another InputStream/OutputStream, adding functionality while preserving the same interface. This lets you compose capabilities: File → Buffered → Gzip → DataInputStream. The innermost stream is the data source; each wrapper adds a layer.",
      code: `import java.io.*;
import java.util.zip.*;

public class DecoratorChain {
    public static void main(String[] args) throws IOException {
        // Write: File → Buffered → GZip compressed
        try (OutputStream fos = new FileOutputStream("data.gz");
             OutputStream bos = new BufferedOutputStream(fos);  // buffer layer
             GZIPOutputStream gos = new GZIPOutputStream(bos);  // compress layer
             DataOutputStream dos = new DataOutputStream(gos)) {// type layer
            dos.writeInt(42);
            dos.writeUTF("Compressed data");
        }

        // Read: same chain in reverse
        try (InputStream fis = new FileInputStream("data.gz");
             InputStream bis = new BufferedInputStream(fis);
             GZIPInputStream gis = new GZIPInputStream(bis);
             DataInputStream dis = new DataInputStream(gis)) {
            System.out.println(dis.readInt());  // 42
            System.out.println(dis.readUTF());  // Compressed data
        }
        new File("data.gz").delete();
    }
}`
    }
  ],
  keyTakeaways: [
    "InputStream.read() returns int 0-255 (one byte) or -1 (EOF) — always check for -1 before casting.",
    "OutputStream.write(int) writes only the low 8 bits of the argument.",
    "flush() sends buffered bytes to the underlying stream; close() calls flush() then releases resources.",
    "Java I/O uses the decorator pattern — wrap streams to layer capabilities without changing the interface.",
    "mark/reset are optional: call markSupported() before using them; BufferedInputStream supports them."
  ],
  practiceQuestions: [
    mcq("io-1", "What does OutputStream.write(300) actually write to the stream?",
      ["The number 300 in two bytes","Throws IllegalArgumentException","The byte 44 (300 & 0xFF)","Nothing — 300 > 255 is silently ignored"],
      2, "write(int) only uses the lowest 8 bits: 300 in binary is 100101100, low 8 bits = 00101100 = 44 (the ',' character)."),
    mcq("io-2", "Which InputStream method lets you return to a previously marked position in the stream?",
      ["rewind()","seek()","reset()","revert()"],
      2, "reset() returns to the position marked by the last mark() call. Always call markSupported() first — not all streams support it."),
    coding("io-3", "Write a method that copies an InputStream to an OutputStream using a buffer, returning total bytes copied.",
      `import java.io.*;
public class StreamCopier {
    public static long copy(InputStream in, OutputStream out) throws IOException {
        // Use 8KB buffer, return total bytes copied
        return 0;
    }
}`,
      `import java.io.*;
public class StreamCopier {
    public static long copy(InputStream in, OutputStream out) throws IOException {
        byte[] buf = new byte[8192];
        long total = 0;
        int n;
        while ((n = in.read(buf)) != -1) {
            out.write(buf, 0, n);
            total += n;
        }
        return total;
    }
}`)
  ]
};

// ─── 15. Reader and Writer ────────────────────────────────────────────────────
const TOPIC_READER_WRITER = {
  id: "reader-writer",
  title: "Reader and Writer",
  courseId: "java-core",
  section: "io-streams",
  prev: "inputstream-outputstream",
  next: "member-inner",
  introduction: "Reader and Writer mirror InputStream/OutputStream but operate on Unicode characters (char/char[]) rather than bytes. They share the same decorator pattern and API shape. PipedReader/PipedWriter enable direct thread-to-thread character communication without a file, and CharArrayReader/Writer provide in-memory character buffers analogous to ByteArrayInputStream/OutputStream.",
  realWorldAnalogy: {
    title: "Telephone vs Telegram",
    body: "InputStream/OutputStream is a telegram wire — raw signals (bytes). Reader/Writer is a telephone call — you speak and hear words (characters) directly. PipedReader/PipedWriter is two people connected by a tin-can telephone — one thread writes, the other reads, with no external storage."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Reader and Writer Core API",
      explanation: "Reader.read() returns int 0-65535 (Unicode code unit) or -1 at EOF. Writer.write(char[]) and write(String) are the efficient bulk methods. Writer.append(CharSequence) returns the Writer itself enabling method chaining.",
      code: `import java.io.*;

public class ReaderWriterAPI {
    public static void main(String[] args) throws IOException {
        // CharArrayWriter: in-memory Writer (like ByteArrayOutputStream)
        CharArrayWriter caw = new CharArrayWriter();
        caw.write("Hello, ");
        caw.write(new char[]{'W','o','r','l','d'});
        caw.append('!');
        char[] chars = caw.toCharArray();
        System.out.println(new String(chars)); // Hello, World!

        // CharArrayReader: read back from char array
        try (CharArrayReader car = new CharArrayReader(chars)) {
            int ch;
            while ((ch = car.read()) != -1) {
                System.out.print((char) ch);
            }
        }
        System.out.println();

        // Writer chaining with append() (returns Writer)
        StringWriter sw = new StringWriter();
        sw.append("Java ").append("I/O ").append("Rocks");
        System.out.println(sw); // Java I/O Rocks
    }
}`
    },
    {
      step: 2,
      title: "PipedReader and PipedWriter",
      explanation: "PipedWriter/PipedReader create a connected pair: one thread writes to PipedWriter, another reads from PipedReader. They act as a character-based in-memory pipe between threads. Always use in different threads — using both in the same thread will deadlock when the buffer fills.",
      code: `import java.io.*;

public class PipedDemo {
    public static void main(String[] args) throws Exception {
        PipedWriter pw = new PipedWriter();
        PipedReader pr = new PipedReader(pw); // connected pair

        Thread writer = new Thread(() -> {
            try (PrintWriter out = new PrintWriter(pw)) {
                for (int i = 1; i <= 3; i++) {
                    out.println("Message " + i);
                    Thread.sleep(100);
                }
            } catch (Exception e) { Thread.currentThread().interrupt(); }
        });

        Thread reader = new Thread(() -> {
            try (BufferedReader in = new BufferedReader(pr)) {
                String line;
                while ((line = in.readLine()) != null) {
                    System.out.println("Received: " + line);
                }
            } catch (IOException e) { e.printStackTrace(); }
        });

        writer.start();
        reader.start();
        writer.join();
        reader.join();
    }
}`
    },
    {
      step: 3,
      title: "OutputStreamWriter — Char to Byte Bridge",
      explanation: "OutputStreamWriter is the output-side bridge: it wraps an OutputStream and encodes chars to bytes using a specified charset. It's the counterpart of InputStreamReader. Together they allow full control over encoding at every I/O point.",
      code: `import java.io.*;
import java.nio.charset.StandardCharsets;

public class OutputBridgeDemo {
    public static void main(String[] args) throws IOException {
        // Write chars to file with explicit UTF-8 encoding
        try (Writer writer = new BufferedWriter(
                new OutputStreamWriter(
                    new FileOutputStream("output.txt"),
                    StandardCharsets.UTF_8))) {
            writer.write("Héllo Wörld — accented chars encoded correctly");
            writer.write(System.lineSeparator());
            writer.write("日本語テスト"); // Japanese characters
        }

        // Verify by reading back
        try (Reader reader = new BufferedReader(
                new InputStreamReader(
                    new FileInputStream("output.txt"),
                    StandardCharsets.UTF_8))) {
            char[] buf = new char[100];
            int n = reader.read(buf);
            System.out.println(new String(buf, 0, n));
        }
        new File("output.txt").delete();
    }
}`
    }
  ],
  keyTakeaways: [
    "Reader.read() returns int 0-65535 (Unicode) or -1 at EOF; cast to char only after the -1 check.",
    "CharArrayReader/Writer are in-memory character streams — analogous to ByteArrayInputStream/OutputStream.",
    "PipedReader/PipedWriter connect two threads directly; never use both ends in the same thread.",
    "OutputStreamWriter bridges char → byte; InputStreamReader bridges byte → char; always specify charset.",
    "Writer.append(CharSequence) returns the Writer — useful for method chaining in output construction."
  ],
  practiceQuestions: [
    mcq("rw-1", "What is the character-stream equivalent of ByteArrayOutputStream?",
      ["StringBuffer","CharArrayWriter","StringWriter","PrintWriter"],
      1, "CharArrayWriter accumulates chars in an internal char[] buffer and can produce a char[] or String, mirroring ByteArrayOutputStream for characters."),
    mcq("rw-2", "Why should PipedReader and PipedWriter never be used in the same thread?",
      ["They are not thread-safe","The pipe buffer is too small for same-thread use","The writing thread will deadlock waiting for the buffer to drain, which only the reading thread (same thread, blocked) can do","They require two JVMs"],
      2, "If one thread does all the writing first (filling the pipe buffer), it blocks waiting for the reader to consume data — but the reader is the same thread, which is already blocked. Deadlock."),
    coding("rw-3", "Use StringWriter and PrintWriter to build a formatted HTML snippet and return it as a String.",
      `import java.io.*;
public class HtmlBuilder {
    public static String buildTable(String[] items) {
        // Produce: <table><tr><td>item</td></tr>...</table>
        return null;
    }
}`,
      `import java.io.*;
public class HtmlBuilder {
    public static String buildTable(String[] items) {
        StringWriter sw = new StringWriter();
        PrintWriter pw = new PrintWriter(sw);
        pw.println("<table>");
        for (String item : items) pw.printf("  <tr><td>%s</td></tr>%n", item);
        pw.println("</table>");
        return sw.toString();
    }
}`)
  ]
};

// ─── 16. Member Inner Class ───────────────────────────────────────────────────
const TOPIC_MEMBER_INNER = {
  id: "member-inner",
  title: "Member Inner Class",
  courseId: "java-core",
  section: "inner-classes",
  prev: "reader-writer",
  next: "static-nested",
  introduction: "A member inner class is a non-static class defined directly inside another class. It has a special relationship with its enclosing instance — it can access all of the outer class's members, even private ones. This tight coupling makes inner classes ideal for implementations that are intrinsically linked to the outer class's state, like the classic Iterator pattern.",
  realWorldAnalogy: {
    title: "Car and its Engine",
    body: "An inner class is like a car's engine — it exists inside the car and has direct access to the car's fuel tank (private fields), dashboard (private methods), and state. You can't have an engine without a car (no outer instance). A separate Engine class would need a reference passed to it; the inner class gets access automatically."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Declaring and Instantiating Member Inner Classes",
      explanation: "A member inner class is declared inside the outer class body, at the same level as fields and methods (but not static). To create an inner class instance from outside the outer class, you need an outer class instance: outer.new Inner(). Inside the outer class, just use new Inner().",
      code: `public class Outer {
    private int outerValue = 10;
    private String secret = "outer-secret";

    // Member inner class — has implicit reference to Outer.this
    class Inner {
        private int innerValue = 20;

        void display() {
            // Can access outer's private members directly
            System.out.println("outer = " + outerValue);  // 10
            System.out.println("secret = " + secret);      // outer-secret
            System.out.println("inner = " + innerValue);   // 20
            System.out.println("Outer.this = " + Outer.this); // explicit outer ref
        }
    }

    void createInner() {
        Inner inner = new Inner(); // from inside outer — no outer.new needed
        inner.display();
    }
}

class Main {
    public static void main(String[] args) {
        Outer outer = new Outer();
        Outer.Inner inner = outer.new Inner(); // from outside — needs outer instance
        inner.display();
    }
}`
    },
    {
      step: 2,
      title: "Classic Use Case: Iterator Implementation",
      explanation: "The Iterator pattern is the textbook use case for member inner classes. The iterator needs direct access to the collection's private data (array, index, size). As an inner class it gets that access automatically, without any getter methods.",
      code: `import java.util.Iterator;

public class NumberList implements Iterable<Integer> {
    private int[] data;
    private int size;

    public NumberList(int... values) {
        data = values; size = values.length;
    }

    @Override
    public Iterator<Integer> iterator() {
        return new NumberIterator(); // create inner class instance
    }

    // Inner class: accesses data and size directly
    private class NumberIterator implements Iterator<Integer> {
        private int index = 0;

        @Override public boolean hasNext() { return index < size; }
        @Override public Integer next()    { return data[index++]; }
    }
}

class Demo {
    public static void main(String[] args) {
        NumberList list = new NumberList(10, 20, 30, 40);
        for (int n : list) System.out.println(n); // uses inner iterator
    }
}`
    },
    {
      step: 3,
      title: "Restrictions and Memory Considerations",
      explanation: "Member inner classes cannot have static members (except compile-time constants). Each inner instance holds an implicit reference to its outer instance — this can cause memory leaks if the inner object outlives the outer (e.g., storing an inner class instance in a long-lived collection). Use static nested class when the outer reference is not needed.",
      code: `public class MemoryNote {
    private int value;

    class Inner {
        // static int count = 0;  // COMPILE ERROR — no static members
        static final int CONST = 42; // OK — compile-time constant

        // Implicit field: Outer MemoryNote.this
        // This means an Inner instance keeps MemoryNote alive in memory
        // even if no other reference to MemoryNote exists.

        int doubled() { return value * 2; } // accesses outer field
    }

    // If Inner is stored in a cache/map and Outer is "done",
    // the Outer instance cannot be garbage collected — memory leak!
    // Solution: use static nested class + pass value as constructor param.
    static class SafeInner {
        private final int value;
        SafeInner(int v) { this.value = v; }
        int doubled() { return value * 2; }
    }
}`
    }
  ],
  keyTakeaways: [
    "Member inner classes have an implicit reference to the enclosing instance (Outer.this).",
    "Access outer private members directly — no getters needed.",
    "From outside: create with outerInstance.new Inner(); from inside: just new Inner().",
    "Inner classes cannot have static members (except compile-time constants).",
    "Implicit outer reference can prevent garbage collection — prefer static nested when outer access isn't needed."
  ],
  practiceQuestions: [
    mcq("mi-1", "From outside the outer class, how do you create an instance of a member inner class?",
      ["new Outer.Inner()","new Inner() after importing","outerInstance.new Inner()","Outer.Inner.newInstance()"],
      2, "You need an outer instance to create a member inner class: Outer o = new Outer(); Outer.Inner i = o.new Inner();"),
    mcq("mi-2", "Why can't member inner classes have static fields?",
      ["Static fields require an outer class reference","Each inner instance is tied to an outer instance, so static would be ambiguous — which outer instance owns the static?","Java syntax limitation with no semantic reason","They can — this is a trick question"],
      1, "Static members belong to the class, not an instance. A member inner class is always associated with an outer instance, making class-level static members semantically inconsistent."),
    coding("mi-3", "Create a Stack class with a member inner class ReverseIterator that iterates from top to bottom.",
      `import java.util.*;
public class Stack {
    private final List<Integer> items = new ArrayList<>();
    public void push(int v) { items.add(v); }
    // Define ReverseIterator inner class here
    public /* ? */ reverseIterator() { return null; }
}`,
      `import java.util.*;
public class Stack {
    private final List<Integer> items = new ArrayList<>();
    public void push(int v) { items.add(v); }
    class ReverseIterator implements Iterator<Integer> {
        int idx = items.size() - 1;
        public boolean hasNext() { return idx >= 0; }
        public Integer next() { return items.get(idx--); }
    }
    public ReverseIterator reverseIterator() { return new ReverseIterator(); }
}`)
  ]
};

// ─── 17. Static Nested Class ──────────────────────────────────────────────────
const TOPIC_STATIC_NESTED = {
  id: "static-nested",
  title: "Static Nested Class",
  courseId: "java-core",
  section: "inner-classes",
  prev: "member-inner",
  next: "anonymous-inner",
  introduction: "A static nested class is declared with the static modifier inside an outer class. Unlike a member inner class, it has no implicit reference to an outer instance — it behaves like a top-level class that is scoped inside another class for organisational purposes. Classic use cases: builder pattern and Map.Entry.",
  realWorldAnalogy: {
    title: "Department within a Company",
    body: "A static nested class is like a self-contained department (e.g., Legal) inside a company. The department name says where it belongs (Company.Legal), but Legal staff don't need a reference to 'the company' to do their work. Compare with a member inner class (e.g., a personal assistant) who always needs to reference their specific boss (outer instance)."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Declaring and Using Static Nested Classes",
      explanation: "Add static to the nested class declaration. No outer instance is needed to create it. It can only access static members of the outer class directly (not instance members). Create with: new Outer.Nested() from outside, or new Nested() from inside.",
      code: `public class Outer {
    private static int staticField = 100;
    private int instanceField = 200; // NOT directly accessible from Nested

    static class Nested {
        void display() {
            System.out.println("Static field: " + staticField); // OK
            // System.out.println(instanceField); // COMPILE ERROR
        }

        static void staticMethod() {
            System.out.println("Static nested static method");
        }
    }
}

class Main {
    public static void main(String[] args) {
        // No outer instance needed
        Outer.Nested nested = new Outer.Nested();
        nested.display();
        Outer.Nested.staticMethod();
    }
}`
    },
    {
      step: 2,
      title: "Builder Pattern with Static Nested Class",
      explanation: "The Builder pattern is the canonical use case for static nested classes. The Builder is logically associated with the class it builds (Person.Builder) but doesn't need a Person instance to construct itself. Making it static prevents the unnecessary outer reference.",
      code: `public class Person {
    private final String firstName;
    private final String lastName;
    private final int age;
    private final String email;

    private Person(Builder b) {
        this.firstName = b.firstName; this.lastName = b.lastName;
        this.age = b.age; this.email = b.email;
    }

    @Override public String toString() {
        return firstName + " " + lastName + ", age=" + age + ", email=" + email;
    }

    public static class Builder {       // static nested — no Person instance needed
        private String firstName, lastName, email;
        private int age;

        public Builder firstName(String v) { firstName = v; return this; }
        public Builder lastName(String v)  { lastName  = v; return this; }
        public Builder age(int v)          { age       = v; return this; }
        public Builder email(String v)     { email     = v; return this; }
        public Person build()              { return new Person(this); }
    }
}

// Usage
Person p = new Person.Builder()
    .firstName("Alice").lastName("Smith").age(30).email("alice@example.com")
    .build();
System.out.println(p);`
    },
    {
      step: 3,
      title: "Map.Entry — Standard Library Example",
      explanation: "java.util.Map.Entry<K,V> is Java's most famous static nested class. It represents a key-value pair inside a Map, scoped under Map for clarity. It's static because a Map.Entry doesn't need a reference to the Map that contains it.",
      code: `import java.util.*;

public class MapEntryDemo {
    public static void main(String[] args) {
        Map<String, Integer> scores = new HashMap<>();
        scores.put("Alice", 95);
        scores.put("Bob",   82);
        scores.put("Carol", 91);

        // Map.Entry is a static nested interface of Map
        for (Map.Entry<String, Integer> entry : scores.entrySet()) {
            System.out.printf("%-10s → %d%n", entry.getKey(), entry.getValue());
        }

        // Find max entry using Map.Entry
        Map.Entry<String, Integer> top = Collections.max(
            scores.entrySet(),
            Map.Entry.comparingByValue()
        );
        System.out.println("Top scorer: " + top.getKey() + " with " + top.getValue());
    }
}`
    }
  ],
  keyTakeaways: [
    "Static nested classes require no outer instance — create with new Outer.Nested().",
    "Can only access static members of the outer class; no implicit Outer.this reference.",
    "Use static nested (not member inner) when the nested class doesn't need outer instance state.",
    "Builder pattern and Map.Entry are the two most common real-world uses.",
    "Static nested classes can have their own static members — unlike member inner classes."
  ],
  practiceQuestions: [
    mcq("sn-1", "How do you instantiate a static nested class Nested inside Outer from outside?",
      ["new Outer().new Nested()","new Outer.Nested()","Outer.Nested.getInstance()","new Nested() after import"],
      1, "Static nested classes don't need an outer instance: new Outer.Nested(). Member inner classes need outer.new Inner()."),
    mcq("sn-2", "Which members of the outer class can a static nested class access directly?",
      ["All members including private instance fields","Only public members","Only static members (of any access level)","No members — it's completely independent"],
      2, "A static nested class can access the outer class's static members (including private static). It cannot access instance members without an explicit outer instance reference."),
    coding("sn-3", "Create a House class with a static nested Builder that sets rooms (int) and address (String), building a House.",
      `public class House {
    private final int rooms;
    private final String address;
    private House(Builder b) { rooms = b.rooms; address = b.address; }
    @Override public String toString() { return rooms + "-room house at " + address; }
    public static class Builder {
        // TODO: add fields, setters returning Builder, and build()
    }
}`,
      `public class House {
    private final int rooms;
    private final String address;
    private House(Builder b) { rooms = b.rooms; address = b.address; }
    @Override public String toString() { return rooms + "-room house at " + address; }
    public static class Builder {
        private int rooms; private String address;
        public Builder rooms(int r) { rooms = r; return this; }
        public Builder address(String a) { address = a; return this; }
        public House build() { return new House(this); }
    }
}`)
  ]
};

// ─── 18. Anonymous Inner Class ────────────────────────────────────────────────
const TOPIC_ANONYMOUS_INNER = {
  id: "anonymous-inner",
  title: "Anonymous Inner Class",
  courseId: "java-core",
  section: "inner-classes",
  prev: "static-nested",
  next: "local-inner",
  introduction: "An anonymous inner class has no name — it's declared and instantiated in a single expression, either extending a class or implementing an interface (but not both). Before Java 8 lambdas, anonymous inner classes were the standard way to implement event listeners and callbacks. Understanding them remains important because they can capture state, implement multiple methods, and extend abstract classes — things lambdas can't do.",
  realWorldAnalogy: {
    title: "One-Time Freelancer",
    body: "A named class is a full-time employee you hire, train, and file paperwork for. An anonymous inner class is a one-time freelancer — you describe exactly what you need them to do right now, they do it, and there's no formal record. Lambda expressions are an even faster version: a quick verbal instruction with no paperwork at all."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Syntax and Implementing an Interface",
      explanation: "Declare and instantiate in one expression using new InterfaceName() { ... } or new ClassName() { ... }. The class body follows immediately in braces. It can implement exactly one interface or extend exactly one class.",
      code: `// Pre-Java 8 style — still valid and sometimes necessary
Runnable r = new Runnable() {
    @Override
    public void run() {
        System.out.println("Anonymous Runnable on: " + Thread.currentThread().getName());
    }
};
new Thread(r).start();

// Implementing Comparator to sort by string length
import java.util.*;
List<String> words = new ArrayList<>(Arrays.asList("banana","apple","cherry","date"));
Collections.sort(words, new Comparator<String>() {
    @Override
    public int compare(String a, String b) {
        return Integer.compare(a.length(), b.length());
    }
});
System.out.println(words); // [date, apple, banana, cherry]`
    },
    {
      step: 2,
      title: "Accessing Outer Scope and Capturing Variables",
      explanation: "Anonymous inner classes can access the enclosing class's members and local variables, but local variables must be effectively final (not reassigned after their first assignment). They can also add extra methods and state beyond the interface contract.",
      code: `public class ButtonDemo {
    private String buttonLabel = "Submit"; // outer field — accessible

    interface ClickHandler { void onClick(); }

    ClickHandler makeHandler(String prefix) {  // 'prefix' must be effectively final
        // prefix = prefix + "!"; // would make it NOT effectively final — compile error

        return new ClickHandler() {
            private int clickCount = 0;  // extra state beyond interface

            @Override
            public void onClick() {
                clickCount++;
                // captures both outer field and local variable
                System.out.println(prefix + " clicked '" + buttonLabel
                                   + "' (count=" + clickCount + ")");
            }

            // Extra method — only callable via cast or if handler declares it
            public void reset() { clickCount = 0; }
        };
    }

    public static void main(String[] args) {
        ButtonDemo demo = new ButtonDemo();
        ClickHandler h = demo.makeHandler("User");
        h.onClick(); h.onClick(); // User clicked 'Submit' (count=1/2)
    }
}`
    },
    {
      step: 3,
      title: "Anonymous Class vs Lambda",
      explanation: "For single-abstract-method (SAM/functional) interfaces, lambdas are cleaner and preferred. Use anonymous inner classes when: (a) implementing a non-functional interface (multiple abstract methods), (b) extending an abstract class, (c) you need to maintain state (fields), or (d) you need to override multiple methods.",
      code: `// Lambda (preferred for SAM interfaces)
Runnable lambda = () -> System.out.println("Lambda — concise");

// Anonymous class needed when:
// 1. Abstract class (not interface)
abstract class Greeter {
    abstract void greet(String name);
    void announce() { System.out.println("Greeting incoming..."); }
}
Greeter g = new Greeter() {
    @Override
    public void greet(String name) {
        announce(); // can call concrete methods from parent
        System.out.println("Hello, " + name);
    }
};
g.greet("World");

// 2. Non-functional interface — lambda can't do this
interface MultiMethod {
    void first();
    void second();
}
MultiMethod mm = new MultiMethod() {
    public void first()  { System.out.println("First"); }
    public void second() { System.out.println("Second"); }
};
mm.first(); mm.second();`
    }
  ],
  keyTakeaways: [
    "Anonymous inner classes have no name — declared and instantiated in one expression.",
    "Can extend a class OR implement one interface, but not both simultaneously.",
    "Local variables accessed from an anonymous class must be effectively final.",
    "Prefer lambdas for functional interfaces; use anonymous classes for multi-method interfaces and abstract classes.",
    "Anonymous inner classes can have fields and extra methods beyond the interface contract."
  ],
  practiceQuestions: [
    mcq("ai-1", "When must you use an anonymous inner class instead of a lambda?",
      ["When the interface has exactly one abstract method","When you need to implement an interface with multiple abstract methods","When the code is inside a static method","When you need to catch checked exceptions"],
      1, "Lambdas only work for functional interfaces (exactly one abstract method). To implement a multi-abstract-method interface or extend an abstract class, you need an anonymous inner class."),
    mcq("ai-2", "What constraint applies to local variables captured by an anonymous inner class?",
      ["They must be declared static","They must be public","They must be effectively final (not reassigned after initial assignment)","They must be primitive types"],
      2, "Captured local variables must be effectively final — the compiler enforces this because the anonymous class instance may outlive the method call, and Java doesn't support mutable closures."),
    coding("ai-3", "Create an anonymous inner class implementing Comparator<Integer> that sorts in descending order, and use it to sort a list.",
      `import java.util.*;
public class DescSort {
    public static void main(String[] args) {
        List<Integer> nums = new ArrayList<>(Arrays.asList(3,1,4,1,5,9,2,6));
        // Sort descending using anonymous Comparator
        System.out.println(nums);
    }
}`,
      `import java.util.*;
public class DescSort {
    public static void main(String[] args) {
        List<Integer> nums = new ArrayList<>(Arrays.asList(3,1,4,1,5,9,2,6));
        Collections.sort(nums, new Comparator<Integer>() {
            @Override public int compare(Integer a, Integer b) {
                return Integer.compare(b, a); // reversed
            }
        });
        System.out.println(nums); // [9, 6, 5, 4, 3, 2, 1, 1]
    }
}`)
  ]
};

// ─── 19. Local Inner Class ────────────────────────────────────────────────────
const TOPIC_LOCAL_INNER = {
  id: "local-inner",
  title: "Local Inner Class",
  courseId: "java-core",
  section: "inner-classes",
  prev: "anonymous-inner",
  next: "enum-basics",
  introduction: "A local inner class is defined inside a method body. It is only visible within that method — not even to other methods of the same class. It can access the enclosing class's members and the method's effectively-final local variables. Local inner classes are rarely used in modern Java (anonymous classes and lambdas cover most use cases), but they appear on exams and in legacy code.",
  realWorldAnalogy: {
    title: "Temporary Workspace Inside a Meeting Room",
    body: "A local inner class is like a whiteboard session tool created for one specific meeting (method). It exists only for the duration of that meeting and has access to everything in the room (local variables, outer class state). Once the meeting ends (method returns), the tool is gone — no one outside can reference it."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Declaring a Local Inner Class",
      explanation: "Define the class inside a method using a normal class declaration (no access modifier allowed). Instantiate it within the same method. The class has access to the enclosing class's members and the method's effectively-final local variables.",
      code: `public class OuterClass {
    private String outerField = "outer-data";

    public void process(String input) {
        // 'input' is effectively final — not reassigned
        final int multiplier = 3; // explicitly final (or just don't reassign)

        // Local inner class — only visible inside process()
        class Processor {
            String transform(String s) {
                // accesses outer field and method parameters/locals
                return outerField + ": " + s.repeat(multiplier);
            }
            void display() {
                System.out.println(transform(input));
            }
        }

        Processor p = new Processor(); // instantiate within the method
        p.display();

        // Processor proc2 = new Processor(); // also valid — still in scope
    }

    public static void main(String[] args) {
        new OuterClass().process("Java");
        // 'Processor' is not accessible here
    }
}`
    },
    {
      step: 2,
      title: "Local Inner Class Implementing an Interface",
      explanation: "Like anonymous classes, local inner classes can implement interfaces or extend classes. The advantage over anonymous classes: you can create multiple instances and call the named type's methods, and the class body can have multiple methods.",
      code: `public class ValidatorFactory {
    public static Runnable createValidator(String ruleName, int[] data) {
        // Local inner class implementing Runnable
        class DataValidator implements Runnable {
            private int violations = 0;

            @Override
            public void run() {
                for (int value : data) {          // captures data (effectively final)
                    if (value < 0) violations++;
                }
                System.out.printf("[%s] violations=%d (checked %d items)%n",
                    ruleName, violations, data.length);  // captures ruleName
            }

            // Extra method — accessible because we know the type is DataValidator
            public int getViolations() { return violations; }
        }

        DataValidator v = new DataValidator();
        return v;  // returned as Runnable — extra method hidden from caller
    }

    public static void main(String[] args) throws Exception {
        Runnable r = createValidator("NonNegative", new int[]{1, -2, 3, -4, 5});
        r.run(); // [NonNegative] violations=2 (checked 5 items)
    }
}`
    },
    {
      step: 3,
      title: "Local Inner vs Anonymous vs Lambda",
      explanation: "Use a local inner class when you need a named type with multiple methods or multiple instances within one method. Use an anonymous class for single-use, unnamed implementations. Use a lambda for functional interfaces. In practice, local inner classes are the least common of the four.",
      code: `import java.util.function.*;

public class ComparisonDemo {
    public void demonstrate(int threshold) {
        // Lambda — simplest for SAM interface
        Predicate<Integer> lambdaPred = n -> n > threshold;

        // Anonymous class — when you need state or a non-functional interface
        Predicate<Integer> anonPred = new Predicate<Integer>() {
            private int checkCount = 0;
            @Override public boolean test(Integer n) {
                checkCount++;
                return n > threshold;
            }
        };

        // Local inner class — when you need a named type within this method
        class RangePredicate implements Predicate<Integer> {
            final int lo, hi;
            RangePredicate(int lo, int hi) { this.lo = lo; this.hi = hi; }
            @Override public boolean test(Integer n) { return n >= lo && n <= hi; }
        }
        Predicate<Integer> range1 = new RangePredicate(1, 10);
        Predicate<Integer> range2 = new RangePredicate(5, 15); // reuse the class!

        System.out.println(lambdaPred.test(5));  // threshold=3 → true
        System.out.println(range1.test(7));      // true
        System.out.println(range2.test(12));     // true
    }
}`
    }
  ],
  keyTakeaways: [
    "Local inner classes are defined inside a method and are only visible within that method.",
    "No access modifier (public/private/protected) is allowed on a local inner class declaration.",
    "Can access enclosing class members and the method's effectively-final local variables.",
    "Advantage over anonymous class: named type, multiple methods, multiple instantiations.",
    "Rarely used in modern Java — lambdas and anonymous classes cover almost all use cases."
  ],
  practiceQuestions: [
    mcq("li-1", "What access modifiers are allowed on a local inner class declaration?",
      ["public or private","protected or package-private","Any of the four access modifiers","None — access modifiers are not allowed"],
      3, "Local inner classes cannot have access modifiers because they are scoped to the method and not accessible outside it — there is nothing to control access for."),
    mcq("li-2", "Which of the following can a local inner class access?",
      ["Only the method's local variables","Only the outer class's static fields","The outer class's members AND the method's effectively-final local variables","Only public members of the outer class"],
      2, "Local inner classes have access to: (1) all outer class members (including private), and (2) local variables that are effectively final (not reassigned after initial value)."),
    coding("li-3", "Write a method formatAll(String[] items, String prefix) that defines a local inner class Formatter with a format(String) method, then uses it to print each item prefixed.",
      `public class Printer {
    public void formatAll(String[] items, String prefix) {
        // Define local inner class Formatter with format(String) method
        // Use it to print prefix + " > " + item for each item
    }
}`,
      `public class Printer {
    public void formatAll(String[] items, String prefix) {
        class Formatter {
            String format(String item) {
                return prefix + " > " + item;
            }
        }
        Formatter f = new Formatter();
        for (String item : items) System.out.println(f.format(item));
    }
    public static void main(String[] args) {
        new Printer().formatAll(new String[]{"Alpha","Beta","Gamma"}, "[INFO]");
    }
}`)
  ]
};

// ─── Export ───────────────────────────────────────────────────────────────────
export const CORE_JAVA_PART5 = {
  "java-core::multithreading::thread-class":              TOPIC_THREAD_CLASS,
  "java-core::multithreading::runnable-interface":        TOPIC_RUNNABLE_INTERFACE,
  "java-core::multithreading::thread-lifecycle":          TOPIC_THREAD_LIFECYCLE,
  "java-core::multithreading::synchronization":           TOPIC_SYNCHRONIZATION,
  "java-core::multithreading::inter-thread":              TOPIC_INTER_THREAD,
  "java-core::multithreading::deadlock":                  TOPIC_DEADLOCK,
  "java-core::file-handling::file-class":                 TOPIC_FILE_CLASS,
  "java-core::file-handling::filereader-writer":          TOPIC_FILEREADER_WRITER,
  "java-core::file-handling::buffered-io":                TOPIC_BUFFERED_IO,
  "java-core::file-handling::serialization":              TOPIC_SERIALIZATION,
  "java-core::file-handling::deserialization":            TOPIC_DESERIALIZATION,
  "java-core::io-streams::byte-streams":                  TOPIC_BYTE_STREAMS,
  "java-core::io-streams::char-streams":                  TOPIC_CHAR_STREAMS,
  "java-core::io-streams::inputstream-outputstream":      TOPIC_IS_OS,
  "java-core::io-streams::reader-writer":                 TOPIC_READER_WRITER,
  "java-core::inner-classes::member-inner":               TOPIC_MEMBER_INNER,
  "java-core::inner-classes::static-nested":              TOPIC_STATIC_NESTED,
  "java-core::inner-classes::anonymous-inner":            TOPIC_ANONYMOUS_INNER,
  "java-core::inner-classes::local-inner":                TOPIC_LOCAL_INNER,
};
