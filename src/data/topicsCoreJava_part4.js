// topicsCoreJava_part4.js — Core Java: Collections + Generics
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─── TOPIC: List Interface ───────────────────────────────────────────────────
const TOPIC_COLL_LIST = {
  id: "coll-list",
  title: "List Interface",
  courseId: "java-core",
  section: "collections",
  prev: "wrapper-methods",
  next: "coll-arraylist",
  introduction: "The List interface extends Collection and represents an ordered sequence of elements. Unlike a plain Set, a List allows duplicates and provides positional (index-based) access. It is the most commonly used collection type in Java.",
  realWorldAnalogy: {
    title: "A Numbered Playlist",
    body: "A music playlist is a perfect List: songs appear in the order you added them, you can have the same song twice, and you can jump straight to track 5 without listening to tracks 1–4 first."
  },
  conceptSteps: [
    {
      step: 1,
      title: "List Contract: Ordered, Duplicates, Index-Based",
      explanation: "Every List guarantees insertion order, permits duplicate elements, and exposes get(index), set(index, e), add(index, e), and remove(index) on top of the basic Collection methods.",
      code: `List<String> names = new ArrayList<>();
names.add("Alice");
names.add("Bob");
names.add("Alice");          // duplicate allowed
System.out.println(names.get(1)); // "Bob" — index-based access
System.out.println(names.size()); // 3`
    },
    {
      step: 2,
      title: "List vs Collection",
      explanation: "Collection is the root interface; List adds ordered positioning. A Set also extends Collection but forbids duplicates and has no index access. Use List when order matters or duplicates must be stored.",
      code: `// Collection only knows about size, add, remove, contains, iterator
Collection<Integer> col = new ArrayList<>();

// List adds index-based operations
List<Integer> list = new ArrayList<>();
list.add(0, 99);   // insert at index 0
list.set(0, 100);  // replace at index 0
int x = list.get(0); // random access`
    },
    {
      step: 3,
      title: "Common Implementations Comparison",
      explanation: "ArrayList: O(1) random access, O(n) insert/delete in middle. LinkedList: O(1) insert/delete at ends, O(n) random access. Vector: like ArrayList but synchronized (legacy). Choose ArrayList for most cases.",
      code: `// ArrayList — best for read-heavy workloads
List<String> arrayList = new ArrayList<>();

// LinkedList — best for frequent insertions at ends
List<String> linkedList = new LinkedList<>();

// Vector — thread-safe but slower (legacy)
List<String> vector = new Vector<>();`
    },
    {
      step: 4,
      title: "Immutable Lists: List.of() and List.copyOf()",
      explanation: "Java 9 introduced List.of() for concise immutable lists. List.copyOf() (Java 10) makes an immutable copy of an existing collection. Both throw UnsupportedOperationException on mutation and reject null elements.",
      code: `// Java 9+ immutable list
List<String> immutable = List.of("a", "b", "c");
// immutable.add("d"); // UnsupportedOperationException

// Java 10+ copy
List<String> mutable = new ArrayList<>(List.of("x", "y"));
mutable.add("z");
List<String> snap = List.copyOf(mutable); // immutable snapshot`
    }
  ],
  keyTakeaways: [
    "List preserves insertion order and allows duplicate elements.",
    "Index-based methods (get, set, add, remove by index) distinguish List from Collection.",
    "ArrayList is the default choice; LinkedList excels at end-insertion workloads.",
    "List.of() (Java 9) and List.copyOf() (Java 10) create compact immutable lists."
  ],
  practiceQuestions: [
    mcq("coll-list-q1",
      "Which method is available on List but NOT on Collection?",
      ["add(E e)", "size()", "get(int index)", "iterator()"],
      2,
      "get(int index) provides positional access, which is unique to the List interface."),
    mcq("coll-list-q2",
      "What happens when you call List.of(\"a\", null)?",
      ["Returns a list with one element", "Compiles fine and stores null", "Throws NullPointerException at runtime", "Throws UnsupportedOperationException"],
      2,
      "List.of() does not permit null elements and throws NullPointerException if a null is passed."),
    coding("coll-list-c1",
      "Write a method that takes a List<Integer> and returns a new immutable list containing only the even numbers, preserving order.",
      `import java.util.*;
public class ListFilter {
    public static List<Integer> evens(List<Integer> nums) {
        // TODO
    }
}`,
      `import java.util.*;
import java.util.stream.*;
public class ListFilter {
    public static List<Integer> evens(List<Integer> nums) {
        List<Integer> result = new ArrayList<>();
        for (int n : nums) {
            if (n % 2 == 0) result.add(n);
        }
        return List.copyOf(result);
    }
}`)
  ]
};

// ─── TOPIC: ArrayList ────────────────────────────────────────────────────────
const TOPIC_COLL_ARRAYLIST = {
  id: "coll-arraylist",
  title: "ArrayList",
  courseId: "java-core",
  section: "collections",
  prev: "coll-list",
  next: "coll-linkedlist",
  introduction: "ArrayList is Java's go-to resizable array. It starts with a default capacity of 10 and grows by 50% whenever it runs out of room. It provides O(1) random access and amortized O(1) appends, making it the right choice for most list workloads.",
  realWorldAnalogy: {
    title: "An Expandable Accordion Folder",
    body: "An accordion folder starts with 10 pockets. When all pockets are full you buy a bigger one and move everything across—expensive once, but everyday access is instant because every pocket is numbered."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Resizable Array Internals",
      explanation: "Internally ArrayList holds an Object[] array. Default initial capacity is 10. When size reaches capacity, a new array of capacity * 1.5 is allocated and elements are copied. Use ensureCapacity() to pre-allocate when the target size is known, and trimToSize() to release unused memory.",
      code: `ArrayList<Integer> list = new ArrayList<>();      // capacity 10
ArrayList<Integer> list2 = new ArrayList<>(100);   // pre-allocate 100

list2.ensureCapacity(500); // grow to at least 500 without repeated copies
list2.trimToSize();        // shrink internal array to current size`
    },
    {
      step: 2,
      title: "Core Operations",
      explanation: "add(e) appends in O(1) amortised. add(i,e) and remove(i) shift elements — O(n). get/set are O(1). contains and indexOf are O(n) linear scans. sort() delegates to Arrays.sort (TimSort).",
      code: `List<String> list = new ArrayList<>(List.of("A","B","C"));
list.add("D");           // [A, B, C, D]
list.add(1, "X");        // [A, X, B, C, D]
list.remove(0);          // [X, B, C, D]
list.set(0, "Z");        // [Z, B, C, D]
System.out.println(list.contains("C")); // true
list.sort(null);         // natural order: [B, C, D, Z]
List<String> sub = list.subList(0, 2);  // [B, C] — backed view`
    },
    {
      step: 3,
      title: "Iterating an ArrayList",
      explanation: "Enhanced for-each is the cleanest option. Iterator.remove() is the only safe way to remove during iteration without ConcurrentModificationException. removeIf() (Java 8) is a concise alternative.",
      code: `List<Integer> nums = new ArrayList<>(List.of(1,2,3,4,5));

// Enhanced for — read only
for (int n : nums) System.out.print(n + " ");

// Iterator remove — safe mutation
Iterator<Integer> it = nums.iterator();
while (it.hasNext()) {
    if (it.next() % 2 == 0) it.remove();
}
System.out.println(nums); // [1, 3, 5]

// removeIf — lambda style (Java 8+)
nums.removeIf(n -> n > 3); // [1, 3]`
    },
    {
      step: 4,
      title: "Thread Safety",
      explanation: "ArrayList is not thread-safe. For concurrent access either wrap with Collections.synchronizedList() (coarse lock) or use CopyOnWriteArrayList (write-on-copy — ideal for read-heavy scenarios).",
      code: `// Coarse-grained synchronization
List<String> synced = Collections.synchronizedList(new ArrayList<>());

// Fine-grained: snapshot on every write — good for frequent reads
import java.util.concurrent.CopyOnWriteArrayList;
List<String> cowList = new CopyOnWriteArrayList<>();
cowList.add("safe");
// iterators on CopyOnWriteArrayList never throw ConcurrentModificationException`
    }
  ],
  keyTakeaways: [
    "ArrayList starts at capacity 10 and grows by 50% on overflow.",
    "Random access (get/set) is O(1); mid-list insert/delete is O(n).",
    "Use Iterator.remove() or removeIf() to delete elements during traversal.",
    "For thread safety use Collections.synchronizedList() or CopyOnWriteArrayList."
  ],
  practiceQuestions: [
    mcq("coll-arraylist-q1",
      "What is the default initial capacity of an ArrayList?",
      ["5", "8", "10", "16"],
      2,
      "ArrayList's default initial capacity is 10, defined as DEFAULT_CAPACITY in the JDK source."),
    mcq("coll-arraylist-q2",
      "Which operation has O(n) time complexity on ArrayList?",
      ["get(int index)", "add(E e) at the end", "add(int index, E e) in the middle", "size()"],
      2,
      "Inserting in the middle requires shifting all subsequent elements, making it O(n)."),
    coding("coll-arraylist-c1",
      "Given an ArrayList<String>, remove all strings shorter than 3 characters without using removeIf.",
      `import java.util.*;
public class ListClean {
    public static void removeShort(ArrayList<String> list) {
        // TODO — no removeIf allowed
    }
}`,
      `import java.util.*;
public class ListClean {
    public static void removeShort(ArrayList<String> list) {
        Iterator<String> it = list.iterator();
        while (it.hasNext()) {
            if (it.next().length() < 3) it.remove();
        }
    }
}`)
  ]
};

// ─── TOPIC: LinkedList ───────────────────────────────────────────────────────
const TOPIC_COLL_LINKEDLIST = {
  id: "coll-linkedlist",
  title: "LinkedList",
  courseId: "java-core",
  section: "collections",
  prev: "coll-arraylist",
  next: "coll-vector-stack",
  introduction: "LinkedList is a doubly-linked list that implements both List and Deque. Each node stores a reference to its previous and next neighbour. This makes insertions and deletions at known positions O(1), at the cost of O(n) random access.",
  realWorldAnalogy: {
    title: "A Train with Detachable Carriages",
    body: "Each carriage knows only its neighbours. Adding or removing a carriage in the middle requires reconnecting just two links — trivial. But finding carriage number 47 means walking from the engine one by one."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Doubly-Linked List Structure",
      explanation: "Every element is wrapped in a Node with item, next, and prev pointers. LinkedList maintains head and tail references. Adding to either end is O(1); searching by index requires traversal from the nearest end.",
      code: `LinkedList<String> ll = new LinkedList<>();
ll.add("B");
ll.addFirst("A");   // O(1) — update head
ll.addLast("C");    // O(1) — update tail
System.out.println(ll); // [A, B, C]
System.out.println(ll.get(1)); // "B" — O(n) traversal`
    },
    {
      step: 2,
      title: "Deque Operations",
      explanation: "Because LinkedList implements Deque it exposes a rich set of end-operations: addFirst/addLast, removeFirst/removeLast, peekFirst/peekLast. These are all O(1) and make LinkedList usable as both a stack and a queue.",
      code: `LinkedList<Integer> deque = new LinkedList<>();
deque.offerFirst(1);  // [1]
deque.offerLast(2);   // [1, 2]
deque.offerFirst(0);  // [0, 1, 2]

System.out.println(deque.peekFirst());  // 0 — no removal
System.out.println(deque.pollFirst());  // 0 — removes head
System.out.println(deque.peekLast());   // 2`
    },
    {
      step: 3,
      title: "LinkedList vs ArrayList: When to Use Each",
      explanation: "Use ArrayList for random access-heavy code (get/set). Use LinkedList when you frequently insert/delete at the front or back. For everything else ArrayList wins because of better cache locality.",
      code: `// ArrayList: O(1) get, O(n) insert at front
List<Integer> al = new ArrayList<>();
al.add(0, 99); // shifts all elements — slow for large lists

// LinkedList: O(1) insert at front, O(n) get
LinkedList<Integer> ll = new LinkedList<>();
ll.addFirst(99); // just updates head pointer — fast

// Prefer ArrayDeque over LinkedList for pure stack/queue needs
// (no per-node overhead)`
    }
  ],
  keyTakeaways: [
    "LinkedList is a doubly-linked list implementing both List and Deque.",
    "Insertions/deletions at either end are O(1); random access is O(n).",
    "Use ArrayList for most List needs; LinkedList shines only at end-heavy insert/delete.",
    "For stack or queue use consider ArrayDeque — lighter than LinkedList."
  ],
  practiceQuestions: [
    mcq("coll-linkedlist-q1",
      "What is the time complexity of get(int index) on a LinkedList?",
      ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      2,
      "LinkedList must traverse from the nearest end to reach the index, giving O(n)."),
    mcq("coll-linkedlist-q2",
      "Which interface does LinkedList implement in addition to List?",
      ["Queue only", "Deque", "Set", "SortedList"],
      1,
      "LinkedList implements java.util.Deque, giving it addFirst/addLast and all double-ended queue methods."),
    coding("coll-linkedlist-c1",
      "Implement a stack (push, pop, peek) using a LinkedList without using Stack class.",
      `import java.util.*;
public class MyStack<T> {
    // TODO: use LinkedList internally
    public void push(T item) {}
    public T pop() {}
    public T peek() {}
}`,
      `import java.util.*;
public class MyStack<T> {
    private final LinkedList<T> list = new LinkedList<>();
    public void push(T item) { list.addFirst(item); }
    public T pop()  { return list.removeFirst(); }
    public T peek() { return list.peekFirst(); }
}`)
  ]
};

// ─── TOPIC: Vector and Stack ─────────────────────────────────────────────────
const TOPIC_COLL_VECTOR_STACK = {
  id: "coll-vector-stack",
  title: "Vector and Stack",
  courseId: "java-core",
  section: "collections",
  prev: "coll-linkedlist",
  next: "coll-set",
  introduction: "Vector is a synchronized, resizable array that predates ArrayList (Java 1.0). Stack extends Vector and adds classic LIFO operations. Both are considered legacy; modern code should prefer ArrayList with explicit synchronization or ArrayDeque instead of Stack.",
  realWorldAnalogy: {
    title: "A Coin Dispenser",
    body: "A coin dispenser is a perfect Stack: you add coins on top (push) and take from the top (pop). The lock on the dispenser (Vector's synchronization) means only one hand can reach in at a time — safe but slow in a busy cafeteria."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Vector — Synchronized ArrayList",
      explanation: "Vector is functionally identical to ArrayList but every method is synchronized, making it thread-safe at the cost of performance. It doubles its capacity (not 1.5x like ArrayList) when full. Its API predates the Collections Framework and mixes legacy names (elementAt, addElement) with modern ones.",
      code: `Vector<String> v = new Vector<>();   // capacity 10, doubles on grow
Vector<String> v2 = new Vector<>(20, 5); // initial 20, increment 5
v.addElement("A"); // legacy add
v.add("B");        // modern add
System.out.println(v.elementAt(0)); // legacy get
System.out.println(v.get(1));       // modern get`
    },
    {
      step: 2,
      title: "Stack — LIFO on top of Vector",
      explanation: "Stack adds five methods to Vector: push(e), pop(), peek(), empty(), and search(o). search() returns 1-based distance from the top. EmptyStackException is thrown when popping or peeking an empty stack.",
      code: `Stack<Integer> stack = new Stack<>();
stack.push(10);
stack.push(20);
stack.push(30);

System.out.println(stack.peek());    // 30 — no removal
System.out.println(stack.pop());     // 30 — removed
System.out.println(stack.search(10)); // 2 — two positions from top
System.out.println(stack.empty());   // false`
    },
    {
      step: 3,
      title: "Modern Alternatives",
      explanation: "ArrayDeque is the recommended replacement for Stack and Vector in single-threaded code. For concurrent access use CopyOnWriteArrayList (read-heavy) or a synchronized wrapper. Deque's push/pop semantics match Stack exactly.",
      code: `// Prefer ArrayDeque over Stack
Deque<Integer> stack = new ArrayDeque<>();
stack.push(10);
stack.push(20);
System.out.println(stack.pop());   // 20

// Thread-safe list — prefer over Vector
List<String> safe = Collections.synchronizedList(new ArrayList<>());

// Or ConcurrentHashMap / CopyOnWriteArrayList for concurrent scenarios`
    }
  ],
  keyTakeaways: [
    "Vector is a synchronized resizable array — functionally like ArrayList but slower.",
    "Stack extends Vector with push/pop/peek/empty/search (LIFO).",
    "EmptyStackException is thrown when popping or peeking an empty Stack.",
    "Prefer ArrayDeque over Stack and ArrayList (with explicit sync) over Vector in modern code."
  ],
  practiceQuestions: [
    mcq("coll-vector-stack-q1",
      "What does Stack.search(obj) return when obj is at the top of the stack?",
      ["0", "1", "-1", "The index from the bottom"],
      1,
      "Stack.search() returns a 1-based position from the top. The top element returns 1."),
    mcq("coll-vector-stack-q2",
      "By how much does Vector grow its internal array when full?",
      ["50% (1.5×)", "100% (2×)", "25%", "Fixed 10 elements"],
      1,
      "Vector doubles its capacity by default (incrementCapacity = 0 means 2×), unlike ArrayList which grows by 50%."),
    coding("coll-vector-stack-c1",
      "Use a Stack to check if a string of brackets is balanced: '(', ')', '{', '}', '[', ']'.",
      `import java.util.*;
public class Balanced {
    public static boolean isBalanced(String s) {
        // TODO
        return false;
    }
}`,
      `import java.util.*;
public class Balanced {
    public static boolean isBalanced(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c=='(' || c=='{' || c=='[') { stack.push(c); }
            else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if (c==')' && top!='(') return false;
                if (c=='}' && top!='{') return false;
                if (c==']' && top!='[') return false;
            }
        }
        return stack.isEmpty();
    }
}`)
  ]
};

// ─── TOPIC: Set Interface ────────────────────────────────────────────────────
const TOPIC_COLL_SET = {
  id: "coll-set",
  title: "Set Interface",
  courseId: "java-core",
  section: "collections",
  prev: "coll-vector-stack",
  next: "coll-hashset",
  introduction: "Set extends Collection and enforces a no-duplicates contract. It models the mathematical concept of a set, supporting union, intersection, and difference operations out of the box. The three main implementations — HashSet, LinkedHashSet, and TreeSet — trade off ordering and performance.",
  realWorldAnalogy: {
    title: "A Guest List with Unique Names",
    body: "A party guest list where every name must be unique is a Set. Trying to add 'Alice' twice just fails silently — the list stays the same. You can merge two guest lists (union) or find who is on both lists (intersection) with simple operations."
  },
  conceptSteps: [
    {
      step: 1,
      title: "No-Duplicates Contract",
      explanation: "add(e) returns false and leaves the set unchanged when the element is already present. Equality is determined by equals() and hashCode() (for HashSet) or compareTo() (for TreeSet).",
      code: `Set<String> set = new HashSet<>();
System.out.println(set.add("Alice")); // true
System.out.println(set.add("Bob"));   // true
System.out.println(set.add("Alice")); // false — already present
System.out.println(set.size());       // 2`
    },
    {
      step: 2,
      title: "Set Math: Union, Intersection, Difference",
      explanation: "addAll() computes union. retainAll() computes intersection (keeps only common elements). removeAll() computes difference (removes elements in the other set). These mutate the receiver; work on copies to preserve originals.",
      code: `Set<Integer> a = new HashSet<>(Set.of(1,2,3,4));
Set<Integer> b = new HashSet<>(Set.of(3,4,5,6));

Set<Integer> union = new HashSet<>(a); union.addAll(b);       // {1,2,3,4,5,6}
Set<Integer> inter = new HashSet<>(a); inter.retainAll(b);    // {3,4}
Set<Integer> diff  = new HashSet<>(a); diff.removeAll(b);     // {1,2}`
    },
    {
      step: 3,
      title: "Implementations Comparison",
      explanation: "HashSet: O(1) ops, no order. LinkedHashSet: O(1) ops, insertion order. TreeSet: O(log n) ops, sorted order. Set.of() creates an immutable, unordered set (Java 9).",
      code: `Set<String> hash   = new HashSet<>();         // fastest, no order
Set<String> linked = new LinkedHashSet<>();   // insertion order
Set<String> tree   = new TreeSet<>();         // alphabetical order

Set<String> immut  = Set.of("x","y","z");     // Java 9, immutable
// immut.add("w"); // UnsupportedOperationException`
    }
  ],
  keyTakeaways: [
    "Set never contains duplicate elements; add() returns false for duplicates.",
    "addAll/retainAll/removeAll implement union, intersection, and difference.",
    "HashSet is fastest; LinkedHashSet preserves insertion order; TreeSet sorts elements.",
    "Set.of() (Java 9) provides a concise immutable set."
  ],
  practiceQuestions: [
    mcq("coll-set-q1",
      "What does Set.add(e) return when the element is already in the set?",
      ["true", "false", "throws DuplicateException", "null"],
      1,
      "add() returns false when the element is already present, leaving the set unchanged."),
    mcq("coll-set-q2",
      "Which Set operation is implemented by retainAll()?",
      ["Union", "Difference", "Intersection", "Complement"],
      2,
      "retainAll() keeps only the elements that are also in the specified collection — the set intersection."),
    coding("coll-set-c1",
      "Given two arrays of integers, return an array of their common elements (no duplicates) using Sets.",
      `import java.util.*;
public class CommonElements {
    public static int[] common(int[] a, int[] b) {
        // TODO
        return new int[0];
    }
}`,
      `import java.util.*;
public class CommonElements {
    public static int[] common(int[] a, int[] b) {
        Set<Integer> setA = new HashSet<>();
        for (int x : a) setA.add(x);
        Set<Integer> inter = new HashSet<>();
        for (int x : b) if (setA.contains(x)) inter.add(x);
        return inter.stream().mapToInt(Integer::intValue).toArray();
    }
}`)
  ]
};

// ─── TOPIC: HashSet ──────────────────────────────────────────────────────────
const TOPIC_COLL_HASHSET = {
  id: "coll-hashset",
  title: "HashSet",
  courseId: "java-core",
  section: "collections",
  prev: "coll-set",
  next: "coll-linkedhashset",
  introduction: "HashSet is the most common Set implementation. It is backed by a HashMap and provides O(1) average-case add, remove, and contains. It allows one null, makes no ordering guarantees, and relies on well-implemented equals() and hashCode() for correctness.",
  realWorldAnalogy: {
    title: "A Coat-Check System",
    body: "When you check your coat, the attendant uses your ticket number (hash code) to find the right rack instantly. If two guests get the same ticket number (collision) the attendant checks names (equals). As long as ticket numbers are spread out the lookup is instant regardless of how many coats are stored."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Backed by HashMap",
      explanation: "Every element in a HashSet is stored as a key in an internal HashMap (with a dummy value PRESENT). This means HashSet inherits HashMap's bucket-and-chain collision resolution and its default initial capacity of 16 with a load factor of 0.75.",
      code: `HashSet<String> set = new HashSet<>();       // capacity 16, LF 0.75
HashSet<String> set2 = new HashSet<>(32);    // custom initial capacity
HashSet<String> set3 = new HashSet<>(32, 0.5f); // capacity + load factor

// Internal storage — conceptually:
// HashMap<String, Object> map where value = new Object()`
    },
    {
      step: 2,
      title: "Operations and Null Handling",
      explanation: "add, remove, and contains are O(1) average. Exactly one null element is permitted. Iteration order is unpredictable and can change after a resize.",
      code: `HashSet<String> set = new HashSet<>();
set.add(null);        // allowed — one null
set.add("hello");
set.add("world");
set.add("hello");     // duplicate — ignored, returns false

System.out.println(set.contains(null));  // true
System.out.println(set.contains("hi"));  // false
set.remove(null);
System.out.println(set.size());          // 2`
    },
    {
      step: 3,
      title: "Requires Correct equals() and hashCode()",
      explanation: "Two objects that are equals() must return the same hashCode(). Without this contract, HashSet will store 'duplicates' in different buckets. Always override both methods together in custom classes.",
      code: `class Point {
    int x, y;
    Point(int x, int y) { this.x=x; this.y=y; }

    @Override public boolean equals(Object o) {
        if (!(o instanceof Point)) return false;
        Point p = (Point) o;
        return x == p.x && y == p.y;
    }
    @Override public int hashCode() {
        return 31 * x + y; // consistent with equals
    }
}

Set<Point> set = new HashSet<>();
set.add(new Point(1,2));
set.add(new Point(1,2)); // duplicate — correctly rejected
System.out.println(set.size()); // 1`
    }
  ],
  keyTakeaways: [
    "HashSet is backed by a HashMap; default capacity 16, load factor 0.75.",
    "add/remove/contains are O(1) average; no ordering guaranteed.",
    "One null element is allowed.",
    "Custom classes stored in HashSet must override both equals() and hashCode()."
  ],
  practiceQuestions: [
    mcq("coll-hashset-q1",
      "How many null elements can a HashSet hold?",
      ["Zero", "One", "Unlimited", "Depends on Java version"],
      1,
      "HashSet allows exactly one null element because it maps to a single bucket."),
    mcq("coll-hashset-q2",
      "A class overrides equals() but not hashCode(). Two equal objects are added to a HashSet. What happens?",
      ["Only one is stored", "Both are stored (duplicates)", "A NullPointerException is thrown", "A compile error"],
      1,
      "Without matching hashCode(), equal objects land in different buckets and the set treats them as distinct, storing both."),
    coding("coll-hashset-c1",
      "Find the first duplicate in an int array using HashSet. Return -1 if none.",
      `import java.util.*;
public class FirstDup {
    public static int firstDuplicate(int[] arr) {
        // TODO
        return -1;
    }
}`,
      `import java.util.*;
public class FirstDup {
    public static int firstDuplicate(int[] arr) {
        Set<Integer> seen = new HashSet<>();
        for (int n : arr) {
            if (!seen.add(n)) return n;
        }
        return -1;
    }
}`)
  ]
};

// ─── TOPIC: LinkedHashSet ────────────────────────────────────────────────────
const TOPIC_COLL_LINKEDHASHSET = {
  id: "coll-linkedhashset",
  title: "LinkedHashSet",
  courseId: "java-core",
  section: "collections",
  prev: "coll-hashset",
  next: "coll-treeset",
  introduction: "LinkedHashSet extends HashSet and maintains a doubly-linked list running through all entries to preserve insertion order. It gives you unique elements with predictable iteration order, at a slight memory and time cost over plain HashSet.",
  realWorldAnalogy: {
    title: "A Numbered Queue of Unique Tickets",
    body: "Imagine a concert queue where no two people hold the same ticket number, but everyone remembers the order they arrived. LinkedHashSet is that queue — uniqueness guaranteed, and when you walk the line you always meet people in the order they joined."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Insertion Order Preserved",
      explanation: "Elements iterate in the order they were first inserted. Re-adding an existing element does not change its position. This is the key difference from HashSet (unpredictable) and TreeSet (sorted).",
      code: `Set<String> lhs = new LinkedHashSet<>();
lhs.add("banana");
lhs.add("apple");
lhs.add("cherry");
lhs.add("apple");     // duplicate — ignored

System.out.println(lhs); // [banana, apple, cherry] — insertion order`
    },
    {
      step: 2,
      title: "Performance Trade-offs",
      explanation: "LinkedHashSet operations are O(1) like HashSet, but the extra linked-list maintenance makes them slightly slower and requires more memory per entry. Use it when you need both uniqueness and deterministic iteration order.",
      code: `// Use LinkedHashSet to deduplicate while preserving order
List<String> raw = List.of("c","a","b","a","c","d");
Set<String> unique = new LinkedHashSet<>(raw);
System.out.println(unique); // [c, a, b, d]

// Convert back to List if needed
List<String> deduped = new ArrayList<>(unique);`
    },
    {
      step: 3,
      title: "When to Choose LinkedHashSet",
      explanation: "LinkedHashSet is the right tool when you need a Set but callers depend on stable iteration order (e.g., building a UI list, deterministic output in tests, or deduplication while preserving sequence). If order doesn't matter, use HashSet; if sorted order is needed, use TreeSet.",
      code: `// Choosing the right Set
Set<String> noOrder  = new HashSet<>();        // fastest, order unpredictable
Set<String> inOrder  = new LinkedHashSet<>();  // insertion order, slight overhead
Set<String> sorted   = new TreeSet<>();        // always sorted, O(log n)

// Practical: remove duplicates from user input, keep first occurrence order
String[] input = {"foo","bar","foo","baz","bar"};
Set<String> result = new LinkedHashSet<>(Arrays.asList(input));
// result: [foo, bar, baz]`
    }
  ],
  keyTakeaways: [
    "LinkedHashSet preserves insertion order via an internal doubly-linked list.",
    "Operations are O(1) — same as HashSet but with slightly more overhead.",
    "Re-inserting a duplicate does not move it in the iteration order.",
    "Best used when you need unique elements with predictable iteration order."
  ],
  practiceQuestions: [
    mcq("coll-linkedhashset-q1",
      "What iteration order does LinkedHashSet guarantee?",
      ["Sorted natural order", "Reverse insertion order", "Insertion order", "No guaranteed order"],
      2,
      "LinkedHashSet iterates elements in the order they were first inserted."),
    mcq("coll-linkedhashset-q2",
      "If you add an element that already exists to a LinkedHashSet, what happens to its position?",
      ["It moves to the end", "It moves to the front", "Its position stays the same", "A DuplicateException is thrown"],
      2,
      "The element is not re-inserted, so its original position in the iteration order is unchanged."),
    coding("coll-linkedhashset-c1",
      "Remove duplicates from a String array and return a List preserving first-occurrence order.",
      `import java.util.*;
public class Dedupe {
    public static List<String> dedupe(String[] arr) {
        // TODO
        return null;
    }
}`,
      `import java.util.*;
public class Dedupe {
    public static List<String> dedupe(String[] arr) {
        return new ArrayList<>(new LinkedHashSet<>(Arrays.asList(arr)));
    }
}`)
  ]
};

// ─── TOPIC: TreeSet ──────────────────────────────────────────────────────────
const TOPIC_COLL_TREESET = {
  id: "coll-treeset",
  title: "TreeSet",
  courseId: "java-core",
  section: "collections",
  prev: "coll-linkedhashset",
  next: "coll-queue",
  introduction: "TreeSet is a NavigableSet backed by a Red-Black tree. Elements are always stored in sorted order — either natural (Comparable) or defined by a Comparator. All basic operations cost O(log n), and it provides powerful range-view methods.",
  realWorldAnalogy: {
    title: "A Sorted Filing Cabinet",
    body: "A filing cabinet where every folder is always kept in alphabetical order. Adding, removing, or finding a folder takes a few steps of binary search rather than a linear scan, and you can instantly ask for 'all folders between M and R' or 'the folder just before Q'."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Sorted Natural Order and Custom Comparator",
      explanation: "By default TreeSet sorts using Comparable.compareTo(). Pass a Comparator to the constructor to use a custom order. Elements must be mutually comparable — mixing incompatible types throws ClassCastException.",
      code: `TreeSet<Integer> natural = new TreeSet<>();
natural.add(5); natural.add(1); natural.add(3);
System.out.println(natural); // [1, 3, 5]

TreeSet<String> byLength = new TreeSet<>(Comparator.comparingInt(String::length));
byLength.add("banana"); byLength.add("fig"); byLength.add("apple");
System.out.println(byLength); // [fig, apple, banana] (length 3,5,6)`
    },
    {
      step: 2,
      title: "O(log n) Operations and Null Restriction",
      explanation: "add, remove, and contains are all O(log n) because they traverse a balanced binary search tree. Null is not permitted — inserting null throws NullPointerException because null cannot be compared.",
      code: `TreeSet<Integer> ts = new TreeSet<>(Set.of(10, 20, 30, 40, 50));
System.out.println(ts.first());  // 10
System.out.println(ts.last());   // 50
System.out.println(ts.floor(25));   // 20 — largest ≤ 25
System.out.println(ts.ceiling(25)); // 30 — smallest ≥ 25
// ts.add(null); // NullPointerException`
    },
    {
      step: 3,
      title: "Range-View Methods",
      explanation: "headSet(e) returns a view of elements strictly less than e. tailSet(e) returns elements ≥ e. subSet(from, to) returns elements in [from, to). These are live views backed by the original set.",
      code: `TreeSet<Integer> ts = new TreeSet<>(Set.of(1,3,5,7,9,11));

System.out.println(ts.headSet(7));        // [1, 3, 5]
System.out.println(ts.tailSet(7));        // [7, 9, 11]
System.out.println(ts.subSet(3, 9));      // [3, 5, 7]

// Inclusive bounds variant
System.out.println(ts.subSet(3, true, 9, true)); // [3, 5, 7, 9]`
    }
  ],
  keyTakeaways: [
    "TreeSet stores elements in sorted order using a Red-Black tree.",
    "All operations are O(log n); null elements are not allowed.",
    "floor/ceiling/first/last give nearest-element navigation.",
    "headSet/tailSet/subSet return live sorted views of a range."
  ],
  practiceQuestions: [
    mcq("coll-treeset-q1",
      "What exception does TreeSet throw when you try to add null?",
      ["IllegalArgumentException", "UnsupportedOperationException", "NullPointerException", "ClassCastException"],
      2,
      "TreeSet calls compareTo() on elements; comparing null causes NullPointerException."),
    mcq("coll-treeset-q2",
      "What does TreeSet.floor(x) return?",
      ["The greatest element strictly less than x", "The least element strictly greater than x", "The greatest element less than or equal to x", "The least element greater than or equal to x"],
      2,
      "floor(x) returns the greatest element ≤ x, or null if no such element exists."),
    coding("coll-treeset-c1",
      "Given an unsorted int array with duplicates, return a sorted array with duplicates removed using TreeSet.",
      `import java.util.*;
public class SortedUnique {
    public static int[] sortedUnique(int[] arr) {
        // TODO
        return new int[0];
    }
}`,
      `import java.util.*;
public class SortedUnique {
    public static int[] sortedUnique(int[] arr) {
        TreeSet<Integer> ts = new TreeSet<>();
        for (int x : arr) ts.add(x);
        return ts.stream().mapToInt(Integer::intValue).toArray();
    }
}`)
  ]
};

// ─── TOPIC: Queue Interface ──────────────────────────────────────────────────
const TOPIC_COLL_QUEUE = {
  id: "coll-queue",
  title: "Queue Interface",
  courseId: "java-core",
  section: "collections",
  prev: "coll-treeset",
  next: "coll-priorityqueue",
  introduction: "Queue is a Collection for holding elements prior to processing in FIFO (first-in, first-out) order. It defines two sets of methods: ones that throw exceptions on failure and ones that return null/false, letting callers choose the error-handling style.",
  realWorldAnalogy: {
    title: "A Bank Teller Queue",
    body: "Customers join the back of the queue (enqueue) and are served from the front (dequeue). The first person to arrive is the first to be helped. You can peek at who is next without disturbing the line."
  },
  conceptSteps: [
    {
      step: 1,
      title: "FIFO Contract",
      explanation: "Elements are inserted at the tail and removed from the head. Most Queue implementations obey strict FIFO; PriorityQueue is the notable exception (priority-based ordering).",
      code: `Queue<String> queue = new LinkedList<>();
queue.add("first");
queue.add("second");
queue.add("third");

while (!queue.isEmpty()) {
    System.out.println(queue.poll()); // first, second, third
}`
    },
    {
      step: 2,
      title: "Two Method Pairs: Throwing vs Safe",
      explanation: "Each operation has two forms. The 'throwing' form raises an exception on failure; the 'safe' form returns null or false. Prefer the safe form (offer/poll/peek) in production code.",
      code: `Queue<Integer> q = new LinkedList<>();

// Throwing variants (NoSuchElementException / IllegalStateException)
q.add(1);        // enqueue — throws IllegalStateException if capacity limited
q.element();     // peek head — throws NoSuchElementException if empty
q.remove();      // dequeue — throws NoSuchElementException if empty

// Safe variants (return null / false)
q.offer(2);      // enqueue — returns false if capacity exceeded
q.peek();        // peek head — returns null if empty
q.poll();        // dequeue — returns null if empty`
    },
    {
      step: 3,
      title: "BFS Use Case",
      explanation: "Breadth-First Search (BFS) on a graph or tree naturally uses a Queue: visit a node, enqueue its unvisited neighbours, then poll the next node. This processes nodes level by level.",
      code: `// BFS on a simple adjacency list graph
Map<Integer,List<Integer>> graph = Map.of(
    1, List.of(2,3),
    2, List.of(4),
    3, List.of(4),
    4, List.of()
);
Queue<Integer> bfsQueue = new LinkedList<>();
Set<Integer> visited = new HashSet<>();
bfsQueue.offer(1);
visited.add(1);
while (!bfsQueue.isEmpty()) {
    int node = bfsQueue.poll();
    System.out.print(node + " "); // 1 2 3 4
    for (int nb : graph.get(node))
        if (visited.add(nb)) bfsQueue.offer(nb);
}`
    }
  ],
  keyTakeaways: [
    "Queue is FIFO — first added is first removed.",
    "offer/poll/peek are the safe variants; add/remove/element throw exceptions.",
    "LinkedList is the most common Queue implementation; ArrayDeque is faster.",
    "BFS on graphs/trees is the canonical Queue use case."
  ],
  practiceQuestions: [
    mcq("coll-queue-q1",
      "What does Queue.poll() return when the queue is empty?",
      ["Throws NoSuchElementException", "Throws EmptyQueueException", "Returns null", "Returns -1"],
      2,
      "poll() is the safe dequeue method and returns null when the queue is empty."),
    mcq("coll-queue-q2",
      "Which Queue method throws an exception if the queue is empty?",
      ["poll()", "peek()", "offer()", "element()"],
      3,
      "element() is the throwing peek method — it throws NoSuchElementException if empty."),
    coding("coll-queue-c1",
      "Print the level-order traversal of a binary tree using a Queue. Each level on a new line.",
      `import java.util.*;
public class BFSTree {
    static class Node { int val; Node left, right; Node(int v){val=v;} }
    public static void levelOrder(Node root) {
        // TODO
    }
}`,
      `import java.util.*;
public class BFSTree {
    static class Node { int val; Node left, right; Node(int v){val=v;} }
    public static void levelOrder(Node root) {
        if (root == null) return;
        Queue<Node> q = new LinkedList<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int size = q.size();
            StringBuilder sb = new StringBuilder();
            for (int i=0;i<size;i++) {
                Node n = q.poll();
                sb.append(n.val).append(" ");
                if (n.left  != null) q.offer(n.left);
                if (n.right != null) q.offer(n.right);
            }
            System.out.println(sb.toString().trim());
        }
    }
}`)
  ]
};

// ─── TOPIC: PriorityQueue ────────────────────────────────────────────────────
const TOPIC_COLL_PRIORITYQUEUE = {
  id: "coll-priorityqueue",
  title: "PriorityQueue",
  courseId: "java-core",
  section: "collections",
  prev: "coll-queue",
  next: "coll-deque",
  introduction: "PriorityQueue is a Queue implementation backed by a binary min-heap. The head is always the least element (natural order) or the least according to a Comparator. offer/add is O(log n), poll is O(log n), and peek is O(1).",
  realWorldAnalogy: {
    title: "A Hospital Emergency Room Triage",
    body: "Patients do not wait in arrival order — the most critical case is always seen first. Adding a new critical patient re-sorts the queue automatically. That is a min-heap: the 'smallest' (most urgent) value is always at the front."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Min-Heap by Default",
      explanation: "PriorityQueue uses natural ordering (Comparable) which produces a min-heap. poll() always removes and returns the minimum element. The internal array is a heap, not a sorted array — iterating does not yield sorted order.",
      code: `PriorityQueue<Integer> minHeap = new PriorityQueue<>();
minHeap.offer(30);
minHeap.offer(10);
minHeap.offer(20);

System.out.println(minHeap.peek());  // 10 — minimum
System.out.println(minHeap.poll());  // 10 — removed
System.out.println(minHeap.poll());  // 20
System.out.println(minHeap.poll());  // 30`
    },
    {
      step: 2,
      title: "Max-Heap with Comparator",
      explanation: "Pass Comparator.reverseOrder() (or Collections.reverseOrder()) to get a max-heap where poll() removes the maximum element.",
      code: `PriorityQueue<Integer> maxHeap =
    new PriorityQueue<>(Comparator.reverseOrder());

maxHeap.offer(30);
maxHeap.offer(10);
maxHeap.offer(20);

System.out.println(maxHeap.poll()); // 30 — maximum
System.out.println(maxHeap.poll()); // 20
System.out.println(maxHeap.poll()); // 10`
    },
    {
      step: 3,
      title: "Custom Objects and Heap Sort Demo",
      explanation: "Use a Comparator lambda for custom objects. Heap sort: add all elements to a min-heap and poll them out — they emerge in sorted order, O(n log n).",
      code: `// Custom object priority
record Task(String name, int priority) {}
PriorityQueue<Task> tasks = new PriorityQueue<>(
    Comparator.comparingInt(Task::priority));
tasks.offer(new Task("low",  3));
tasks.offer(new Task("high", 1));
tasks.offer(new Task("med",  2));
while (!tasks.isEmpty())
    System.out.println(tasks.poll().name()); // high, med, low

// Heap sort
int[] arr = {5,1,4,2,3};
PriorityQueue<Integer> pq = new PriorityQueue<>();
for (int x : arr) pq.offer(x);
for (int i=0; i<arr.length; i++) arr[i] = pq.poll();
System.out.println(Arrays.toString(arr)); // [1, 2, 3, 4, 5]`
    }
  ],
  keyTakeaways: [
    "PriorityQueue is a min-heap by default; poll() always returns the smallest element.",
    "Use Comparator.reverseOrder() for a max-heap.",
    "offer/poll are O(log n); peek is O(1).",
    "Null elements and thread-safety are not supported; use PriorityBlockingQueue for concurrency."
  ],
  practiceQuestions: [
    mcq("coll-priorityqueue-q1",
      "What is the time complexity of PriorityQueue.poll()?",
      ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      1,
      "poll() removes the head and then sifts down to restore the heap property, costing O(log n)."),
    mcq("coll-priorityqueue-q2",
      "Does iterating a PriorityQueue produce elements in sorted order?",
      ["Yes, always", "No, only poll() gives sorted order", "Yes, if you use a Comparator", "Only for Integer types"],
      1,
      "The internal array is a heap structure, not a sorted array. Only successive poll() calls yield sorted order."),
    coding("coll-priorityqueue-c1",
      "Find the k largest elements in an int array using a PriorityQueue.",
      `import java.util.*;
public class KLargest {
    public static int[] kLargest(int[] arr, int k) {
        // TODO
        return new int[0];
    }
}`,
      `import java.util.*;
public class KLargest {
    public static int[] kLargest(int[] arr, int k) {
        // min-heap of size k
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int x : arr) {
            pq.offer(x);
            if (pq.size() > k) pq.poll(); // remove smallest
        }
        int[] result = new int[k];
        for (int i=k-1; i>=0; i--) result[i] = pq.poll();
        return result;
    }
}`)
  ]
};

// ─── TOPIC: Deque ────────────────────────────────────────────────────────────
const TOPIC_COLL_DEQUE = {
  id: "coll-deque",
  title: "Deque",
  courseId: "java-core",
  section: "collections",
  prev: "coll-priorityqueue",
  next: "coll-map",
  introduction: "Deque (double-ended queue) extends Queue and allows efficient insertion and removal at both ends. ArrayDeque is the preferred implementation — it is faster than Stack for LIFO use and faster than LinkedList for FIFO use, with no capacity restrictions and O(1) amortized operations at both ends.",
  realWorldAnalogy: {
    title: "A Double-Sided Ticket Booth",
    body: "Imagine a booth where customers can join or leave from either end of the line. VIPs join from the front, regular customers join from the back, and service can happen at both ends simultaneously."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Deque as a Double-Ended Queue",
      explanation: "offerFirst/pollFirst operate on the head; offerLast/pollLast on the tail. The safe methods (offer/poll/peek) return null on failure; the throwing methods (add/remove/get) raise exceptions.",
      code: `Deque<String> deque = new ArrayDeque<>();
deque.offerFirst("B");
deque.offerFirst("A");   // [A, B]
deque.offerLast("C");    // [A, B, C]

System.out.println(deque.peekFirst()); // A
System.out.println(deque.peekLast());  // C
System.out.println(deque.pollFirst()); // A → [B, C]
System.out.println(deque.pollLast());  // C → [B]`
    },
    {
      step: 2,
      title: "ArrayDeque as a Stack Replacement",
      explanation: "Deque.push() maps to addFirst() and pop() maps to removeFirst(), giving LIFO semantics identical to Stack but without synchronization overhead. ArrayDeque is the recommended stack in modern Java.",
      code: `Deque<Integer> stack = new ArrayDeque<>();
stack.push(10);   // addFirst
stack.push(20);
stack.push(30);

System.out.println(stack.peek()); // 30
System.out.println(stack.pop());  // 30 — removeFirst
System.out.println(stack.pop());  // 20
// No EmptyStackException — use isEmpty() check`
    },
    {
      step: 3,
      title: "ArrayDeque as a Queue Replacement",
      explanation: "offer() (alias offerLast()) enqueues at the tail; poll() (alias pollFirst()) dequeues from the head. ArrayDeque is faster than LinkedList for queue use because it avoids per-node allocation.",
      code: `Deque<String> queue = new ArrayDeque<>();
queue.offer("first");
queue.offer("second");
queue.offer("third");

while (!queue.isEmpty()) {
    System.out.println(queue.poll()); // first, second, third
}

// Summary of preferred usage:
// Stack → ArrayDeque with push/pop
// Queue → ArrayDeque with offer/poll
// Both ends → ArrayDeque with offerFirst/offerLast/pollFirst/pollLast`
    }
  ],
  keyTakeaways: [
    "Deque supports efficient insert/remove at both ends.",
    "ArrayDeque is the preferred implementation — no null elements, resizable, fast.",
    "Use ArrayDeque.push()/pop() as a Stack replacement (no synchronization overhead).",
    "Use ArrayDeque.offer()/poll() as a Queue replacement (faster than LinkedList)."
  ],
  practiceQuestions: [
    mcq("coll-deque-q1",
      "Which method on Deque is equivalent to Stack.push()?",
      ["offerLast()", "addFirst()", "offerFirst()", "Both addFirst() and push()"],
      3,
      "Deque.push() is defined as addFirst(), so both are equivalent for stack use."),
    mcq("coll-deque-q2",
      "Why is ArrayDeque preferred over LinkedList for queue operations?",
      ["ArrayDeque allows nulls", "ArrayDeque uses less memory per element (no node objects)", "ArrayDeque is thread-safe", "ArrayDeque supports sorted order"],
      1,
      "ArrayDeque stores elements in a resizable array with no per-element node objects, giving better cache performance and lower memory overhead."),
    coding("coll-deque-c1",
      "Use an ArrayDeque to reverse a string.",
      `import java.util.*;
public class ReverseString {
    public static String reverse(String s) {
        // TODO: use ArrayDeque as a stack
        return "";
    }
}`,
      `import java.util.*;
public class ReverseString {
    public static String reverse(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) stack.push(c);
        StringBuilder sb = new StringBuilder();
        while (!stack.isEmpty()) sb.append(stack.pop());
        return sb.toString();
    }
}`)
  ]
};

// ─── TOPIC: Map Interface ────────────────────────────────────────────────────
const TOPIC_COLL_MAP = {
  id: "coll-map",
  title: "Map Interface",
  courseId: "java-core",
  section: "collections",
  prev: "coll-deque",
  next: "coll-hashmap",
  introduction: "Map is not a subtype of Collection — it is a separate hierarchy. A Map stores key-value pairs with unique keys. It is the most widely used data structure for lookups, caches, frequency counts, and configuration tables.",
  realWorldAnalogy: {
    title: "A Dictionary",
    body: "A dictionary maps each word (key) to its definition (value). No word appears twice; every word has exactly one definition. You look up words directly by name, not by page number."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Core Map Operations",
      explanation: "put(k,v) adds or replaces; get(k) returns the value or null; remove(k) deletes; containsKey/containsValue check membership. putIfAbsent, getOrDefault, and replace are convenience methods added in Java 8.",
      code: `Map<String,Integer> map = new HashMap<>();
map.put("Alice", 90);
map.put("Bob",   85);
map.put("Alice", 95); // replaces — no duplicate keys

System.out.println(map.get("Alice"));           // 95
System.out.println(map.getOrDefault("Carol",0));// 0
map.putIfAbsent("Bob", 100);                    // no change
System.out.println(map.containsKey("Bob"));     // true`
    },
    {
      step: 2,
      title: "Iterating: keySet, values, entrySet",
      explanation: "keySet() returns the Set of keys; values() returns a Collection of values; entrySet() returns Set<Map.Entry<K,V>> with both key and value. Iterating entrySet is most efficient because it avoids redundant get() calls.",
      code: `Map<String,Integer> scores = Map.of("Alice",90,"Bob",85,"Carol",78);

// Keys only
for (String name : scores.keySet()) System.out.println(name);

// Values only
for (int score : scores.values()) System.out.println(score);

// Both — most efficient
for (Map.Entry<String,Integer> e : scores.entrySet())
    System.out.println(e.getKey() + " → " + e.getValue());`
    },
    {
      step: 3,
      title: "Immutable Maps: Map.of() and Map.copyOf()",
      explanation: "Map.of(k1,v1,k2,v2,...) supports up to 10 entries (Java 9). Map.ofEntries() handles more. Map.copyOf() makes an immutable snapshot. All reject null keys and values.",
      code: `// Up to 10 pairs
Map<String,Integer> m = Map.of("a",1, "b",2, "c",3);

// More than 10 pairs
Map<String,Integer> big = Map.ofEntries(
    Map.entry("x",10),
    Map.entry("y",20)
    // ... up to any number
);

// Immutable copy of a mutable map
Map<String,Integer> mutable = new HashMap<>(m);
mutable.put("d", 4);
Map<String,Integer> snap = Map.copyOf(mutable); // immutable`
    }
  ],
  keyTakeaways: [
    "Map stores unique key → value pairs; keys are unique, values can repeat.",
    "entrySet() iteration is most efficient when you need both key and value.",
    "getOrDefault, putIfAbsent, and compute are Java 8+ convenience methods.",
    "Map.of() (Java 9) creates compact immutable maps up to 10 entries."
  ],
  practiceQuestions: [
    mcq("coll-map-q1",
      "What does Map.put(key, value) return?",
      ["null always", "The new value", "The previous value associated with the key, or null", "true if inserted"],
      2,
      "put() returns the previous value mapped to the key, or null if there was no previous mapping."),
    mcq("coll-map-q2",
      "Why is iterating entrySet() preferred over iterating keySet() when you need both key and value?",
      ["entrySet is always sorted", "entrySet avoids a get() call per key", "entrySet returns List, not Set", "No difference"],
      1,
      "Iterating keySet() and calling get() for each key does two lookups per entry. entrySet() gives you both in one pass."),
    coding("coll-map-c1",
      "Count the frequency of each character in a string using a Map.",
      `import java.util.*;
public class CharFreq {
    public static Map<Character,Integer> frequency(String s) {
        // TODO
        return null;
    }
}`,
      `import java.util.*;
public class CharFreq {
    public static Map<Character,Integer> frequency(String s) {
        Map<Character,Integer> freq = new LinkedHashMap<>();
        for (char c : s.toCharArray())
            freq.merge(c, 1, Integer::sum);
        return freq;
    }
}`)
  ]
};

// ─── TOPIC: HashMap ──────────────────────────────────────────────────────────
const TOPIC_COLL_HASHMAP = {
  id: "coll-hashmap",
  title: "HashMap",
  courseId: "java-core",
  section: "collections",
  prev: "coll-map",
  next: "coll-linkedhashmap",
  introduction: "HashMap is the most commonly used Map implementation. It uses a hash table for O(1) average-case get and put. One null key is allowed. Iteration order is not guaranteed. Since Java 8, heavily-colliding buckets convert from linked lists to balanced trees for worst-case O(log n).",
  realWorldAnalogy: {
    title: "A Library with Shelf Numbers",
    body: "A library assigns each book a shelf number derived from its title (hash). Finding any book is instant — go straight to the shelf. When two books share a shelf (collision), a small list is scanned. Java 8 converts that list to a tree when it grows large enough."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Hash Table Internals",
      explanation: "Default capacity is 16 buckets. Default load factor is 0.75 — when 75% of buckets are occupied, the table doubles in size and rehashes. In Java 8+, a bucket converts from a linked list to a Red-Black tree when it holds ≥ 8 entries.",
      code: `HashMap<String,Integer> map = new HashMap<>();          // 16 buckets, LF 0.75
HashMap<String,Integer> map2 = new HashMap<>(32);       // custom capacity
HashMap<String,Integer> map3 = new HashMap<>(32, 0.5f); // capacity + LF

// Pre-size when approximate count is known
int expectedSize = 1000;
HashMap<String,Integer> map4 =
    new HashMap<>((int)(expectedSize / 0.75) + 1);`
    },
    {
      step: 2,
      title: "Java 8 Compute Methods",
      explanation: "compute, computeIfAbsent, computeIfPresent, merge, and getOrDefault simplify patterns like frequency counting and group-by that previously required boilerplate.",
      code: `Map<String,Integer> freq = new HashMap<>();
String[] words = {"apple","banana","apple","cherry","banana","apple"};
for (String w : words)
    freq.merge(w, 1, Integer::sum); // elegant frequency count

System.out.println(freq); // {apple=3, banana=2, cherry=1}

// computeIfAbsent — lazy initialise
Map<String,List<String>> groups = new HashMap<>();
groups.computeIfAbsent("vowels", k -> new ArrayList<>()).add("a");
groups.computeIfAbsent("vowels", k -> new ArrayList<>()).add("e");`
    },
    {
      step: 3,
      title: "Thread Safety",
      explanation: "HashMap is not thread-safe. Use ConcurrentHashMap for concurrent access (lock-striped, much faster than synchronized wrappers). Collections.synchronizedMap() is a coarse-grained alternative.",
      code: `// Not safe for concurrent use:
Map<String,Integer> unsafe = new HashMap<>();

// Coarse lock — simple but low concurrency
Map<String,Integer> synced =
    Collections.synchronizedMap(new HashMap<>());

// Preferred for concurrent use — lock striping
import java.util.concurrent.ConcurrentHashMap;
Map<String,Integer> concurrent = new ConcurrentHashMap<>();
concurrent.put("key", 1);
concurrent.computeIfAbsent("list", k -> 0);`
    }
  ],
  keyTakeaways: [
    "Default capacity 16, load factor 0.75; resizes (doubles) when threshold exceeded.",
    "Java 8+: buckets with ≥ 8 entries convert to Red-Black trees for O(log n) worst-case.",
    "One null key allowed; iteration order is not guaranteed.",
    "Use ConcurrentHashMap for thread-safe access; avoid synchronized HashMap."
  ],
  practiceQuestions: [
    mcq("coll-hashmap-q1",
      "What is HashMap's default load factor?",
      ["0.5", "0.75", "1.0", "0.6"],
      1,
      "The default load factor is 0.75, balancing memory usage and lookup performance."),
    mcq("coll-hashmap-q2",
      "In Java 8+, what happens to a HashMap bucket when it holds 8 or more entries?",
      ["The map resizes immediately", "The bucket converts to a Red-Black tree", "The extra entries are dropped", "A ConcurrentModificationException is thrown"],
      1,
      "Java 8 introduced treeification: buckets with ≥ 8 nodes convert to balanced BSTs for O(log n) worst-case."),
    coding("coll-hashmap-c1",
      "Group a list of strings by their first character using computeIfAbsent.",
      `import java.util.*;
public class GroupBy {
    public static Map<Character,List<String>> groupByFirst(List<String> words) {
        // TODO
        return null;
    }
}`,
      `import java.util.*;
public class GroupBy {
    public static Map<Character,List<String>> groupByFirst(List<String> words) {
        Map<Character,List<String>> map = new LinkedHashMap<>();
        for (String w : words)
            map.computeIfAbsent(w.charAt(0), k -> new ArrayList<>()).add(w);
        return map;
    }
}`)
  ]
};

// ─── TOPIC: LinkedHashMap ────────────────────────────────────────────────────
const TOPIC_COLL_LINKEDHASHMAP = {
  id: "coll-linkedhashmap",
  title: "LinkedHashMap",
  courseId: "java-core",
  section: "collections",
  prev: "coll-hashmap",
  next: "coll-treemap",
  introduction: "LinkedHashMap extends HashMap and maintains a doubly-linked list of entries to preserve either insertion order (default) or access order. Access-order mode combined with removeEldestEntry() makes it trivial to build an LRU cache.",
  realWorldAnalogy: {
    title: "A Notebook with Numbered Pages",
    body: "Every entry you write gets a page number in the order you wrote it. When you look up an entry you find it instantly via the index (hash), but if you read through the notebook from front to back the entries appear in the order you first wrote them."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Insertion-Order Mode (Default)",
      explanation: "By default, iteration reflects the order keys were first inserted. Re-inserting a key does not move it. This makes LinkedHashMap useful for predictable output and deduplication tasks.",
      code: `Map<String,Integer> lhm = new LinkedHashMap<>();
lhm.put("banana", 2);
lhm.put("apple",  1);
lhm.put("cherry", 3);
lhm.put("banana", 99); // updates value, does NOT move key

System.out.println(lhm.keySet()); // [banana, apple, cherry]`
    },
    {
      step: 2,
      title: "Access-Order Mode",
      explanation: "Pass true as the third constructor argument to switch to access-order. Every get() or put() moves the accessed entry to the tail. The head is then the least-recently-used entry.",
      code: `// accessOrder = true
Map<String,Integer> lru = new LinkedHashMap<>(16, 0.75f, true);
lru.put("a", 1);
lru.put("b", 2);
lru.put("c", 3);
lru.get("a"); // access "a" — moves to tail

System.out.println(lru.keySet()); // [b, c, a]  (a most recently used)`
    },
    {
      step: 3,
      title: "LRU Cache via removeEldestEntry",
      explanation: "Override removeEldestEntry(eldest) to return true when size exceeds capacity. The eldest (least-recently-used) entry is automatically removed, creating a bounded LRU cache.",
      code: `int CAPACITY = 3;
Map<Integer,String> cache = new LinkedHashMap<>(CAPACITY, 0.75f, true) {
    @Override
    protected boolean removeEldestEntry(Map.Entry<Integer,String> eldest) {
        return size() > CAPACITY;
    }
};

cache.put(1,"one"); cache.put(2,"two"); cache.put(3,"three");
cache.get(1);        // access 1 — now MRU
cache.put(4,"four"); // evicts 2 (LRU)

System.out.println(cache.keySet()); // [3, 1, 4]`
    }
  ],
  keyTakeaways: [
    "LinkedHashMap preserves insertion order by default; access-order on request.",
    "Access-order mode moves each accessed entry to the tail (most-recently-used).",
    "Override removeEldestEntry() to create a fixed-size LRU cache in a few lines.",
    "Performance is O(1) like HashMap but with slightly higher memory overhead."
  ],
  practiceQuestions: [
    mcq("coll-linkedhashmap-q1",
      "What constructor argument enables access-order mode in LinkedHashMap?",
      ["A true flag in LinkedHashMap(capacity, loadFactor, accessOrder)", "Calling setAccessOrder(true)", "Using LinkedHashMap.accessOrder()", "It is always in access-order mode"],
      0,
      "new LinkedHashMap<>(capacity, loadFactor, true) enables access-order mode."),
    mcq("coll-linkedhashmap-q2",
      "In a LinkedHashMap LRU cache, which entry does removeEldestEntry receive?",
      ["The most recently inserted", "The most recently accessed", "The least recently used (head of the list)", "The largest key"],
      2,
      "removeEldestEntry receives the head entry, which is the least-recently-used in access-order mode."),
    coding("coll-linkedhashmap-c1",
      "Implement a simple LRU cache with get and put operations for a given capacity.",
      `import java.util.*;
public class LRUCache {
    private final int cap;
    // TODO: use LinkedHashMap
    public LRUCache(int capacity) { this.cap = capacity; }
    public int get(int key) { return -1; }
    public void put(int key, int value) {}
}`,
      `import java.util.*;
public class LRUCache {
    private final Map<Integer,Integer> map;
    public LRUCache(int capacity) {
        map = new LinkedHashMap<>(capacity, 0.75f, true) {
            protected boolean removeEldestEntry(Map.Entry<Integer,Integer> e) {
                return size() > capacity;
            }
        };
    }
    public int get(int key) { return map.getOrDefault(key, -1); }
    public void put(int key, int value) { map.put(key, value); }
}`)
  ]
};

// ─── TOPIC: TreeMap ──────────────────────────────────────────────────────────
const TOPIC_COLL_TREEMAP = {
  id: "coll-treemap",
  title: "TreeMap",
  courseId: "java-core",
  section: "collections",
  prev: "coll-linkedhashmap",
  next: "coll-hashtable",
  introduction: "TreeMap is a NavigableMap backed by a Red-Black tree. Keys are always stored in sorted order. All operations are O(log n). It provides powerful range, floor, ceiling, and view methods, making it ideal for interval and range queries.",
  realWorldAnalogy: {
    title: "A Sorted Phone Directory",
    body: "A phone directory sorted alphabetically by surname lets you jump directly to any range of names, find the entry just before or after a name, and extract a sub-directory from 'A' to 'M' instantly."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Sorted Keys and Custom Comparator",
      explanation: "By default keys are sorted by their natural order (Comparable). Pass a Comparator to the constructor for a custom order. Null keys are not allowed; null values are permitted.",
      code: `TreeMap<String,Integer> tm = new TreeMap<>(); // natural (alphabetical)
tm.put("banana", 2);
tm.put("apple",  1);
tm.put("cherry", 3);
System.out.println(tm.keySet()); // [apple, banana, cherry]

// Reverse alphabetical
TreeMap<String,Integer> rev =
    new TreeMap<>(Comparator.reverseOrder());
rev.putAll(tm);
System.out.println(rev.keySet()); // [cherry, banana, apple]`
    },
    {
      step: 2,
      title: "Navigation Methods",
      explanation: "firstKey/lastKey return the extreme keys. floorKey/ceilingKey find the nearest key. lowerKey/higherKey find strict neighbours. All return null if no such key exists.",
      code: `TreeMap<Integer,String> tm = new TreeMap<>();
for (int k : new int[]{10,20,30,40,50}) tm.put(k,"v"+k);

System.out.println(tm.firstKey());     // 10
System.out.println(tm.lastKey());      // 50
System.out.println(tm.floorKey(25));   // 20 — greatest ≤ 25
System.out.println(tm.ceilingKey(25)); // 30 — least ≥ 25
System.out.println(tm.lowerKey(30));   // 20 — strictly < 30
System.out.println(tm.higherKey(30));  // 40 — strictly > 30`
    },
    {
      step: 3,
      title: "Range-View Methods",
      explanation: "headMap(key) returns a live view of entries with keys < key. tailMap(key) returns entries with keys >= key. subMap(from, to) returns [from, to). Overloaded variants accept inclusive/exclusive flags.",
      code: `TreeMap<Integer,String> tm = new TreeMap<>(
    Map.of(1,"a",2,"b",3,"c",4,"d",5,"e"));

System.out.println(tm.headMap(3));           // {1=a, 2=b}
System.out.println(tm.tailMap(3));           // {3=c, 4=d, 5=e}
System.out.println(tm.subMap(2,4));          // {2=b, 3=c}
System.out.println(tm.subMap(2,true,4,true));// {2=b, 3=c, 4=d}`
    }
  ],
  keyTakeaways: [
    "TreeMap stores keys in sorted order using a Red-Black tree — all ops O(log n).",
    "Null keys throw NullPointerException; null values are allowed.",
    "floor/ceiling/lower/higher give O(log n) nearest-key navigation.",
    "headMap/tailMap/subMap return live sorted views of key ranges."
  ],
  practiceQuestions: [
    mcq("coll-treemap-q1",
      "What is the time complexity of TreeMap.get(key)?",
      ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      1,
      "TreeMap uses a Red-Black tree; every operation traverses O(log n) nodes."),
    mcq("coll-treemap-q2",
      "What does TreeMap.headMap(key) return?",
      ["A view of entries with keys <= key", "A view of entries with keys < key", "A view of entries with keys >= key", "The entry with the smallest key"],
      1,
      "headMap(key) returns a view of all mappings whose keys are strictly less than the given key."),
    coding("coll-treemap-c1",
      "Given a TreeMap of student scores, print all students with scores between 70 and 90 inclusive.",
      `import java.util.*;
public class ScoreRange {
    public static void printRange(TreeMap<String,Integer> scores) {
        // TODO: use subMap or equivalent
    }
}`,
      `import java.util.*;
public class ScoreRange {
    public static void printRange(TreeMap<String,Integer> scores) {
        // subMap on values isn't directly available — use entrySet filter
        scores.entrySet().stream()
            .filter(e -> e.getValue() >= 70 && e.getValue() <= 90)
            .forEach(e -> System.out.println(e.getKey() + ": " + e.getValue()));
    }
}`)
  ]
};

// ─── TOPIC: Hashtable ────────────────────────────────────────────────────────
const TOPIC_COLL_HASHTABLE = {
  id: "coll-hashtable",
  title: "Hashtable",
  courseId: "java-core",
  section: "collections",
  prev: "coll-treemap",
  next: "coll-iterator",
  introduction: "Hashtable is a legacy synchronized hash map from Java 1.0. Every method is synchronized on the object, making it thread-safe but slow. Modern code should use HashMap for single-threaded use and ConcurrentHashMap for concurrent use. Hashtable is kept for backward compatibility.",
  realWorldAnalogy: {
    title: "A Single-Cashier Store",
    body: "A store with one cashier who locks the entire shop for every transaction is safe but creates a bottleneck. ConcurrentHashMap is like a store with multiple cashiers serving different aisles simultaneously."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Hashtable Characteristics",
      explanation: "Hashtable does not allow null keys or null values — both throw NullPointerException. Initial capacity is 11; growth factor is 2n+1. It implements Map and Dictionary (legacy abstract class).",
      code: `Hashtable<String,Integer> ht = new Hashtable<>();
ht.put("Alice", 90);
ht.put("Bob", 85);
// ht.put(null, 1);   // NullPointerException
// ht.put("key", null); // NullPointerException

System.out.println(ht.get("Alice")); // 90
System.out.println(ht.containsKey("Bob")); // true`
    },
    {
      step: 2,
      title: "Hashtable vs HashMap Comparison",
      explanation: "The key differences: Hashtable is synchronized (thread-safe, slow); HashMap is not synchronized (not thread-safe, fast). Hashtable rejects null keys/values; HashMap allows one null key and multiple null values. Hashtable is legacy; HashMap is modern.",
      code: `// Feature comparison:
// ┌──────────────────┬───────────┬────────────────────┐
// │ Feature          │ Hashtable │ HashMap            │
// ├──────────────────┼───────────┼────────────────────┤
// │ Thread-safe      │ Yes       │ No                 │
// │ Null key         │ No        │ Yes (one)          │
// │ Null values      │ No        │ Yes (multiple)     │
// │ Performance      │ Slower    │ Faster             │
// │ Iteration order  │ None      │ None               │
// │ Introduced       │ Java 1.0  │ Java 1.2           │
// └──────────────────┴───────────┴────────────────────┘`
    },
    {
      step: 3,
      title: "Modern Replacement: ConcurrentHashMap",
      explanation: "ConcurrentHashMap (Java 5+) uses lock striping (divides the table into segments) for much higher concurrency than Hashtable's single object lock. It also supports atomic operations like putIfAbsent, compute, and merge.",
      code: `import java.util.concurrent.ConcurrentHashMap;

// Modern thread-safe map
ConcurrentHashMap<String,Integer> map = new ConcurrentHashMap<>();
map.put("Alice", 90);
map.putIfAbsent("Bob", 85);         // atomic
map.computeIfPresent("Alice", (k,v) -> v + 5); // atomic update
System.out.println(map.get("Alice")); // 95`
    }
  ],
  keyTakeaways: [
    "Hashtable is synchronized but slow — every method locks the entire table.",
    "Neither null keys nor null values are allowed in Hashtable.",
    "Prefer HashMap for single-threaded code and ConcurrentHashMap for concurrent code.",
    "Hashtable survives only for legacy compatibility — avoid it in new code."
  ],
  practiceQuestions: [
    mcq("coll-hashtable-q1",
      "What happens when you call Hashtable.put(null, \"value\")?",
      ["Stores null key", "Ignores the call silently", "Returns false", "Throws NullPointerException"],
      3,
      "Hashtable does not permit null keys or values and throws NullPointerException."),
    mcq("coll-hashtable-q2",
      "Which class should replace Hashtable in concurrent code?",
      ["Collections.synchronizedMap(HashMap)", "ConcurrentHashMap", "TreeMap", "LinkedHashMap"],
      1,
      "ConcurrentHashMap offers far better concurrency through lock striping and atomic operations."),
    coding("coll-hashtable-c1",
      "Demonstrate why ConcurrentHashMap is better than Hashtable by showing an atomic putIfAbsent operation.",
      `import java.util.*;
import java.util.concurrent.*;
public class SafeMap {
    public static void demo() {
        // TODO: use ConcurrentHashMap to safely add a default value only if absent
    }
}`,
      `import java.util.*;
import java.util.concurrent.*;
public class SafeMap {
    public static void demo() {
        ConcurrentHashMap<String,Integer> map = new ConcurrentHashMap<>();
        map.put("score", 10);

        // Atomic — no race condition possible
        map.putIfAbsent("score", 99); // ignored — already present
        map.putIfAbsent("bonus", 5);  // inserted

        System.out.println(map.get("score")); // 10
        System.out.println(map.get("bonus")); // 5
    }
}`)
  ]
};

// ─── TOPIC: Iterator ─────────────────────────────────────────────────────────
const TOPIC_COLL_ITERATOR = {
  id: "coll-iterator",
  title: "Iterator",
  courseId: "java-core",
  section: "collections",
  prev: "coll-hashtable",
  next: "coll-listiterator",
  introduction: "Iterator is a design pattern and Java interface that provides a standard way to traverse any collection without exposing its internal structure. It is the engine behind the enhanced for-each loop. Only Iterator.remove() can safely delete elements during traversal.",
  realWorldAnalogy: {
    title: "A Tour Guide Through a Museum",
    body: "The tour guide (iterator) knows how to move from one exhibit to the next and whether any more exhibits remain. You as the visitor don't need to know how the museum is laid out — you just ask the guide 'next?' and 'any more?'."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Iterator Interface",
      explanation: "java.util.Iterator<E> has three methods: hasNext() tests for more elements, next() advances and returns the current element, and remove() deletes the last element returned by next(). Calling next() without hasNext() throws NoSuchElementException.",
      code: `List<String> list = new ArrayList<>(List.of("A","B","C"));
Iterator<String> it = list.iterator();
while (it.hasNext()) {
    String s = it.next();
    System.out.print(s + " "); // A B C
}`
    },
    {
      step: 2,
      title: "Fail-Fast and ConcurrentModificationException",
      explanation: "Most Java iterators are fail-fast: they track a modCount. If the collection is structurally modified (add/remove) outside the iterator after creation, the iterator throws ConcurrentModificationException on the next call. Only iterator.remove() is safe.",
      code: `List<Integer> nums = new ArrayList<>(List.of(1,2,3,4,5));
Iterator<Integer> it = nums.iterator();
while (it.hasNext()) {
    int n = it.next();
    if (n % 2 == 0) it.remove(); // SAFE — iterator's own remove
}
System.out.println(nums); // [1, 3, 5]

// WRONG — causes ConcurrentModificationException:
// for (int n : nums) if (n % 2 == 0) nums.remove(Integer.valueOf(n));`
    },
    {
      step: 3,
      title: "Iterable and Enhanced For-Each",
      explanation: "Any class implementing Iterable<T> (which returns an Iterator<T>) can be used in a for-each loop. Java compiles the enhanced for-each into an Iterator pattern automatically. Collections, arrays, and custom classes with iterator() qualify.",
      code: `// Enhanced for-each compiles to:
List<String> list = List.of("x","y","z");
for (String s : list) System.out.println(s);
// is equivalent to:
Iterator<String> it = list.iterator();
while (it.hasNext()) {
    String s = it.next();
    System.out.println(s);
}

// Custom Iterable
class Range implements Iterable<Integer> {
    private final int start, end;
    Range(int s, int e) { start=s; end=e; }
    public Iterator<Integer> iterator() {
        return new Iterator<>() {
            int cur = start;
            public boolean hasNext() { return cur < end; }
            public Integer next() { return cur++; }
        };
    }
}`
    }
  ],
  keyTakeaways: [
    "Iterator provides hasNext(), next(), and remove() for safe sequential traversal.",
    "iterator.remove() is the only safe way to delete elements during iteration.",
    "Fail-fast iterators throw ConcurrentModificationException on external structural changes.",
    "Enhanced for-each is syntactic sugar over Iterator — any Iterable class supports it."
  ],
  practiceQuestions: [
    mcq("coll-iterator-q1",
      "What exception is thrown when you modify a collection directly while iterating with a for-each loop?",
      ["IllegalStateException", "NoSuchElementException", "ConcurrentModificationException", "UnsupportedOperationException"],
      2,
      "Fail-fast iterators detect structural modification via modCount and throw ConcurrentModificationException."),
    mcq("coll-iterator-q2",
      "What is the correct way to remove elements from a List during iteration?",
      ["list.remove() inside for-each", "iterator.remove() after iterator.next()", "Collect indices and remove after the loop only", "Only B and C are correct"],
      3,
      "iterator.remove() is always safe. Collecting and removing after the loop is also correct. Direct removal inside for-each is not safe."),
    coding("coll-iterator-c1",
      "Use an Iterator to remove all strings that start with a vowel from a List<String>.",
      `import java.util.*;
public class VowelRemover {
    public static void removeVowelStarts(List<String> words) {
        // TODO
    }
}`,
      `import java.util.*;
public class VowelRemover {
    private static final Set<Character> VOWELS =
        Set.of('a','e','i','o','u','A','E','I','O','U');
    public static void removeVowelStarts(List<String> words) {
        Iterator<String> it = words.iterator();
        while (it.hasNext())
            if (!words.isEmpty() && VOWELS.contains(it.next().charAt(0)))
                it.remove();
    }
}`)
  ]
};

// ─── TOPIC: ListIterator ─────────────────────────────────────────────────────
const TOPIC_COLL_LISTITERATOR = {
  id: "coll-listiterator",
  title: "ListIterator",
  courseId: "java-core",
  section: "collections",
  prev: "coll-iterator",
  next: "comparable-comparator",
  introduction: "ListIterator extends Iterator and is specific to List. It adds backward traversal (hasPrevious/previous), the ability to add or set elements during iteration, and index queries (nextIndex/previousIndex). It is the only way to traverse a List in both directions.",
  realWorldAnalogy: {
    title: "A Two-Way Escalator",
    body: "A normal iterator is a one-way escalator — you can only go forward. ListIterator is a two-way escalator with a stop button: you can go up, come back down, and even swap out the step you're standing on."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Bidirectional Traversal",
      explanation: "In addition to hasNext/next, ListIterator provides hasPrevious() and previous() to move backward. Start at the end (listIterator(list.size())) to iterate in reverse.",
      code: `List<String> list = new ArrayList<>(List.of("A","B","C","D"));

// Reverse traversal
ListIterator<String> it = list.listIterator(list.size());
while (it.hasPrevious()) {
    System.out.print(it.previous() + " "); // D C B A
}`
    },
    {
      step: 2,
      title: "add() and set() During Iteration",
      explanation: "set(e) replaces the last element returned by next() or previous(). add(e) inserts an element before the implicit cursor (after the last next(), or before the last previous()). Unlike raw Iterator, these mutations don't cause ConcurrentModificationException.",
      code: `List<String> list = new ArrayList<>(List.of("a","b","c"));
ListIterator<String> it = list.listIterator();
while (it.hasNext()) {
    String s = it.next();
    it.set(s.toUpperCase()); // replace in place
}
System.out.println(list); // [A, B, C]

// add() — insert at cursor
ListIterator<Integer> it2 = new ArrayList<>(List.of(1,3,5))
    .listIterator();
// inserts 2 between 1 and 3:
it2.next(); it2.add(2);`
    },
    {
      step: 3,
      title: "Index Methods",
      explanation: "nextIndex() returns the index of the element that would be returned by next(). previousIndex() returns the index that would be returned by previous(). At the start of a list nextIndex() is 0; at the end previousIndex() is list.size()-1.",
      code: `List<String> list = List.of("X","Y","Z");
ListIterator<String> it = list.listIterator();
System.out.println(it.nextIndex());     // 0
it.next();
System.out.println(it.nextIndex());     // 1
System.out.println(it.previousIndex()); // 0
it.next(); it.next();
System.out.println(it.nextIndex());     // 3 (past end)
System.out.println(it.previousIndex()); // 2`
    }
  ],
  keyTakeaways: [
    "ListIterator is only available on List; Iterator works on any Collection.",
    "hasPrevious()/previous() enable reverse traversal.",
    "set() replaces the last returned element; add() inserts at the cursor.",
    "nextIndex()/previousIndex() report the cursor position."
  ],
  practiceQuestions: [
    mcq("coll-listiterator-q1",
      "Which interface does ListIterator extend?",
      ["Iterable", "Collection", "Iterator", "List"],
      2,
      "ListIterator extends Iterator, inheriting hasNext(), next(), and remove(), and adding bidirectional and mutation methods."),
    mcq("coll-listiterator-q2",
      "Can you use ListIterator on a HashSet?",
      ["Yes, all collections support it", "No, ListIterator is only available on List", "Yes, but only for forward traversal", "Only if the set is sorted"],
      1,
      "ListIterator is returned by List.listIterator(). Sets do not have this method."),
    coding("coll-listiterator-c1",
      "Use a ListIterator to reverse a List<Integer> in place (without using Collections.reverse).",
      `import java.util.*;
public class InPlaceReverse {
    public static void reverse(List<Integer> list) {
        // TODO: use ListIterator
    }
}`,
      `import java.util.*;
public class InPlaceReverse {
    public static void reverse(List<Integer> list) {
        int left = 0, right = list.size() - 1;
        while (left < right) {
            // swap via ListIterator
            ListIterator<Integer> li = list.listIterator(left);
            ListIterator<Integer> ri = list.listIterator(right);
            int lv = li.next();
            int rv = ri.next();
            li.set(rv);
            ri.set(lv);
            left++; right--;
        }
    }
}`)
  ]
};

// ─── TOPIC: Comparable and Comparator ───────────────────────────────────────
const TOPIC_COMPARABLE_COMPARATOR = {
  id: "comparable-comparator",
  title: "Comparable and Comparator",
  courseId: "java-core",
  section: "collections",
  prev: "coll-listiterator",
  next: "gen-classes",
  introduction: "Comparable defines a class's natural ordering by implementing compareTo() inside the class. Comparator is an external strategy object (or lambda) for alternative orderings. Java's sort APIs (Collections.sort, List.sort, Arrays.sort, TreeSet/TreeMap) accept both.",
  realWorldAnalogy: {
    title: "Self-Sorting vs. Custom Sorter",
    body: "Comparable is like a person who knows their own rank (height, age). Comparator is like a judge at a competition who can rank contestants by any rule — weight, speed, or style — without the contestants changing themselves."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Comparable — Natural Order Inside the Class",
      explanation: "Implement java.lang.Comparable<T> and override compareTo(T o). Return negative if this < o, zero if equal, positive if this > o. Used automatically by TreeSet, TreeMap, and sort methods that don't take a Comparator.",
      code: `class Student implements Comparable<Student> {
    String name;
    int age;
    Student(String n, int a) { name=n; age=a; }

    @Override
    public int compareTo(Student other) {
        return Integer.compare(this.age, other.age); // natural order by age
    }
    @Override public String toString() { return name+"("+age+")"; }
}

List<Student> students = new ArrayList<>(List.of(
    new Student("Carol",22), new Student("Alice",20), new Student("Bob",21)));
Collections.sort(students);
System.out.println(students); // [Alice(20), Bob(21), Carol(22)]`
    },
    {
      step: 2,
      title: "Comparator — External Strategy",
      explanation: "java.util.Comparator<T> defines a compare(T o1, T o2) method. It can be passed to sort methods without modifying the class. Lambda expressions make Comparators concise. Comparator.comparing() creates a Comparator from a key extractor.",
      code: `// Anonymous class (old style)
Comparator<Student> byName =
    (s1, s2) -> s1.name.compareTo(s2.name);

// Comparator.comparing (modern, readable)
Comparator<Student> byAge  = Comparator.comparingInt(s -> s.age);
Comparator<Student> byName2 = Comparator.comparing(s -> s.name);

students.sort(byName2);
System.out.println(students); // [Alice, Bob, Carol]`
    },
    {
      step: 3,
      title: "Chaining with thenComparing",
      explanation: "thenComparing() adds a secondary sort key. This elegantly handles multi-level sort without nested if-else. The chain is evaluated left-to-right: if the primary key is equal, the secondary is used.",
      code: `record Person(String lastName, String firstName, int age) {}

List<Person> people = List.of(
    new Person("Smith","Alice",30),
    new Person("Smith","Bob",  25),
    new Person("Jones","Carol",35));

Comparator<Person> comp = Comparator
    .comparing(Person::lastName)
    .thenComparing(Person::firstName)
    .thenComparingInt(Person::age);

List<Person> sorted = new ArrayList<>(people);
sorted.sort(comp);
sorted.forEach(System.out::println);
// Jones/Carol/35, Smith/Alice/30, Smith/Bob/25`
    }
  ],
  keyTakeaways: [
    "Comparable.compareTo() defines the natural order inside the class itself.",
    "Comparator is external — one class can have many comparators via lambdas.",
    "Comparator.comparing().thenComparing() chains multi-level sort criteria cleanly.",
    "TreeSet/TreeMap use Comparable by default; pass a Comparator to override."
  ],
  practiceQuestions: [
    mcq("coll-comp-q1",
      "What should compareTo() return when 'this' is less than the argument?",
      ["A positive integer", "Zero", "A negative integer", "null"],
      2,
      "compareTo() returns negative when this < other, zero when equal, positive when this > other."),
    mcq("coll-comp-q2",
      "Which interface is used to define multiple sort orders for the same class externally?",
      ["Comparable", "Sortable", "Comparator", "Ordered"],
      2,
      "Comparator is an external strategy; you can define as many as you want without changing the class."),
    coding("coll-comp-c1",
      "Sort a list of Employee objects first by department (ascending), then by salary (descending) using Comparator chains.",
      `import java.util.*;
public class EmpSort {
    record Employee(String dept, int salary, String name) {}
    public static List<Employee> sort(List<Employee> emps) {
        // TODO
        return null;
    }
}`,
      `import java.util.*;
public class EmpSort {
    record Employee(String dept, int salary, String name) {}
    public static List<Employee> sort(List<Employee> emps) {
        return emps.stream()
            .sorted(Comparator.comparing(Employee::dept)
                .thenComparing(Comparator.comparingInt(Employee::salary).reversed()))
            .collect(java.util.stream.Collectors.toList());
    }
}`)
  ]
};

// ─── TOPIC: Generic Classes ──────────────────────────────────────────────────
const TOPIC_GEN_CLASSES = {
  id: "gen-classes",
  title: "Generic Classes",
  courseId: "java-core",
  section: "generics",
  prev: "comparable-comparator",
  next: "gen-methods",
  introduction: "Generics allow classes, interfaces, and methods to operate on type parameters rather than specific types. They eliminate unsafe casts, move type errors from runtime to compile time, and enable reusable type-safe containers. The type parameter exists only at compile time — it is erased at runtime (type erasure).",
  realWorldAnalogy: {
    title: "A Typed Storage Box",
    body: "A generic Box<T> is like a labelled storage box. You declare 'this is a box of apples' (Box<Apple>). The compiler then prevents you from accidentally putting an orange in it. At runtime the box is just a box — the label is compile-time only."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Single Type Parameter: Box<T>",
      explanation: "Declare a type parameter in angle brackets after the class name. T is a placeholder replaced by the actual type at the call site. The class body uses T as a real type for fields, method parameters, and return types.",
      code: `public class Box<T> {
    private T value;
    public Box(T value) { this.value = value; }
    public T get() { return value; }
    public void set(T value) { this.value = value; }
    @Override public String toString() { return "Box[" + value + "]"; }
}

Box<Integer> intBox = new Box<>(42);
Box<String>  strBox = new Box<>("hello");
System.out.println(intBox.get() + 1); // 43 — no cast needed
// intBox = strBox; // compile error — type safety`
    },
    {
      step: 2,
      title: "Multiple Type Parameters: Pair<K,V>",
      explanation: "A class can declare multiple type parameters. By convention K and V are used for key-value pairs, E for elements, N for numbers, and T/U/S for general types.",
      code: `public class Pair<K, V> {
    private final K key;
    private final V value;
    public Pair(K key, V value) { this.key=key; this.value=value; }
    public K getKey()   { return key; }
    public V getValue() { return value; }
    @Override public String toString() { return "(" + key + ", " + value + ")"; }
}

Pair<String,Integer> p = new Pair<>("age", 30);
System.out.println(p.getKey());   // age
System.out.println(p.getValue()); // 30`
    },
    {
      step: 3,
      title: "Type Erasure and Raw Types",
      explanation: "At compile time generics are type-checked and then erased — Box<Integer> becomes Box at the bytecode level. Raw types (Box without <>) bypass generics, causing unchecked cast warnings and possible ClassCastExceptions at runtime. Always use parameterized types.",
      code: `// Raw type — avoid in new code
Box rawBox = new Box("raw");     // unchecked warning
Object val = rawBox.get();       // need cast
Integer n = (Integer) rawBox.get(); // ClassCastException at runtime!

// Parameterized — safe
Box<String> typedBox = new Box<>("typed");
String s = typedBox.get();       // no cast needed, type-safe

// Generic interface
interface Printable<T> {
    void print(T item);
}
class StringPrinter implements Printable<String> {
    public void print(String item) { System.out.println(item); }
}`
    }
  ],
  keyTakeaways: [
    "Generic classes use <T> (or <K,V> etc.) to parameterise the type at compile time.",
    "Type safety is enforced at compile time; casts are unnecessary.",
    "Type erasure means no generic type info exists at runtime.",
    "Avoid raw types — they defeat the purpose of generics and cause runtime errors."
  ],
  practiceQuestions: [
    mcq("gen-classes-q1",
      "What is type erasure in Java generics?",
      ["Generic type parameters are stored in the class file", "Generic type information is removed at compile time and replaced with Object (or bounds)", "Generics are only available at runtime", "Type parameters are erased only for raw types"],
      1,
      "Java implements generics via erasure: type parameters are removed by the compiler and replaced with Object or the bound type, so no generic info exists in bytecode."),
    mcq("gen-classes-q2",
      "What warning does the compiler produce when you use a raw type?",
      ["Deprecated warning", "Unchecked or unsafe operations warning", "Null pointer warning", "No warning is produced"],
      1,
      "Using a raw type triggers an 'unchecked or unsafe operations' warning because the compiler cannot guarantee type safety."),
    coding("gen-classes-c1",
      "Create a generic Stack<T> class with push, pop, peek, and isEmpty operations.",
      `import java.util.*;
public class Stack<T> {
    // TODO
    public void push(T item) {}
    public T pop() { return null; }
    public T peek() { return null; }
    public boolean isEmpty() { return true; }
}`,
      `import java.util.*;
public class Stack<T> {
    private final List<T> items = new ArrayList<>();
    public void push(T item) { items.add(item); }
    public T pop() {
        if (isEmpty()) throw new EmptyStackException();
        return items.remove(items.size()-1);
    }
    public T peek() {
        if (isEmpty()) throw new EmptyStackException();
        return items.get(items.size()-1);
    }
    public boolean isEmpty() { return items.isEmpty(); }
}`)
  ]
};

// ─── TOPIC: Generic Methods ──────────────────────────────────────────────────
const TOPIC_GEN_METHODS = {
  id: "gen-methods",
  title: "Generic Methods",
  courseId: "java-core",
  section: "generics",
  prev: "gen-classes",
  next: "gen-type-safety",
  introduction: "A generic method declares its own type parameter(s) independent of the enclosing class. The type parameter appears before the return type. The compiler infers the type argument from the actual arguments, so callers rarely need to specify it explicitly.",
  realWorldAnalogy: {
    title: "A Versatile Toolbox Function",
    body: "A generic method is like a utility knife with a label slot. You tell it what it is operating on (by the type of object you hand it) and it configures itself accordingly — no need for a separate knife for every material."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Declaring a Generic Method",
      explanation: "Place the type parameter list (<T>) before the return type. The method can be static or instance. Type inference lets callers omit the explicit type argument in most cases.",
      code: `public class Utils {
    // Generic static method
    public static <T> void printArray(T[] array) {
        for (T item : array) System.out.print(item + " ");
        System.out.println();
    }

    // Generic method that returns T
    public static <T> T firstElement(List<T> list) {
        if (list.isEmpty()) throw new NoSuchElementException();
        return list.get(0);
    }
}

Utils.printArray(new Integer[]{1,2,3});  // 1 2 3
Utils.printArray(new String[]{"a","b"}); // a b
String s = Utils.firstElement(List.of("x","y")); // x`
    },
    {
      step: 2,
      title: "Bounded Type Parameters",
      explanation: "Use `<T extends SomeClass>` to restrict T to a subtype. This allows the method body to call methods declared on the bound. Multiple bounds use &: `<T extends Comparable<T> & Serializable>`.",
      code: `// T must implement Comparable<T>
public static <T extends Comparable<T>> T max(T a, T b) {
    return a.compareTo(b) >= 0 ? a : b;
}

System.out.println(max(10, 20));         // 20
System.out.println(max("apple","mango")); // mango

// Multiple bounds
public static <T extends Comparable<T> & java.io.Serializable>
    T clamp(T val, T lo, T hi) {
    if (val.compareTo(lo) < 0) return lo;
    if (val.compareTo(hi) > 0) return hi;
    return val;
}`
    },
    {
      step: 3,
      title: "Generic Utility Methods: Swap and Frequency",
      explanation: "Generic methods shine for utility operations that are identical regardless of element type. swap() exchanges two positions in any List; frequency() counts occurrences of a target in any Collection.",
      code: `// Generic swap
public static <T> void swap(List<T> list, int i, int j) {
    T temp = list.get(i);
    list.set(i, list.get(j));
    list.set(j, temp);
}

// Generic frequency count
public static <T> int frequency(Collection<T> col, T target) {
    int count = 0;
    for (T item : col) if (item.equals(target)) count++;
    return count;
}

List<Integer> nums = new ArrayList<>(List.of(1,2,3,4));
swap(nums, 0, 3);
System.out.println(nums);  // [4, 2, 3, 1]

System.out.println(frequency(List.of(1,2,2,3,2), 2)); // 3`
    }
  ],
  keyTakeaways: [
    "Generic methods declare <T> before the return type and can be static or instance.",
    "The compiler infers type arguments from the actual method arguments.",
    "Bounded type parameters (<T extends X>) restrict T and expose X's methods.",
    "Generic utility methods (swap, find, filter) work on any type without duplication."
  ],
  practiceQuestions: [
    mcq("gen-methods-q1",
      "Where does the type parameter declaration go in a generic method?",
      ["After the method name", "After the return type", "Before the return type", "After the parameter list"],
      2,
      "The type parameter list appears before the return type: public static <T> T method(...)."),
    mcq("gen-methods-q2",
      "What does <T extends Comparable<T>> mean?",
      ["T must extend a class called Comparable", "T must implement the Comparable<T> interface", "T can be any type and will be compared with Object", "T must be a primitive type"],
      1,
      "<T extends X> means T must be X or a subtype/implementor of X. Comparable is an interface, so this means T must implement it."),
    coding("gen-methods-c1",
      "Write a generic method that returns the minimum element in a List<T> where T implements Comparable<T>.",
      `import java.util.*;
public class MinFinder {
    public static <T extends Comparable<T>> T findMin(List<T> list) {
        // TODO
        return null;
    }
}`,
      `import java.util.*;
public class MinFinder {
    public static <T extends Comparable<T>> T findMin(List<T> list) {
        if (list.isEmpty()) throw new NoSuchElementException("Empty list");
        T min = list.get(0);
        for (T item : list)
            if (item.compareTo(min) < 0) min = item;
        return min;
    }
}`)
  ]
};

// ─── TOPIC: Type Safety and Wildcards ───────────────────────────────────────
const TOPIC_GEN_TYPE_SAFETY = {
  id: "gen-type-safety",
  title: "Type Safety and Wildcards",
  courseId: "java-core",
  section: "generics",
  prev: "gen-methods",
  next: "thread-class",
  introduction: "Wildcards (?) represent unknown types in generic code. Upper-bounded wildcards (? extends T) allow reading from a producer; lower-bounded wildcards (? super T) allow writing to a consumer. The PECS principle — Producer Extends, Consumer Super — determines which to use.",
  realWorldAnalogy: {
    title: "One-Way Pipes",
    body: "An upper-bounded wildcard is a read-only pipe: you can pull liquid (data) out of it but can't push anything in because you don't know exactly what the pipe carries. A lower-bounded wildcard is a write-only funnel: you can pour liquid in but can't safely pull any specific type out."
  },
  conceptSteps: [
    {
      step: 1,
      title: "The Problem: Generic Invariance",
      explanation: "List<Dog> is NOT a subtype of List<Animal> even if Dog extends Animal. This invariance prevents heap pollution. The wildcard ? relaxes this restriction safely.",
      code: `// Compile error — List<Dog> is not a List<Animal>
// void printAll(List<Animal> list) { ... }
// printAll(new ArrayList<Dog>()); // ERROR

// Fix with wildcard — accepts any List<? extends Animal>
void printAll(List<? extends Animal> list) {
    for (Animal a : list) System.out.println(a);
}

List<Dog> dogs = List.of(new Dog("Rex"), new Dog("Buddy"));
printAll(dogs);  // compiles and runs correctly`
    },
    {
      step: 2,
      title: "Upper Bounded (? extends T) — Producer",
      explanation: "Use ? extends T when you only read from the collection. You can call methods of T on elements, but you cannot add elements (except null) because the exact subtype is unknown.",
      code: `// Sum numbers from any List<? extends Number>
static double sum(List<? extends Number> list) {
    double total = 0;
    for (Number n : list) total += n.doubleValue(); // reading — OK
    return total;
}

System.out.println(sum(List.of(1,2,3)));         // 6.0 (Integer)
System.out.println(sum(List.of(1.5, 2.5)));      // 4.0 (Double)

// list.add(1.0); // compile error — can't add to ? extends Number`
    },
    {
      step: 3,
      title: "Lower Bounded (? super T) — Consumer, and PECS",
      explanation: "Use ? super T when you write to the collection. You can add T or subtypes of T because the list is guaranteed to hold at least T. Reading gives Object. PECS: Producer Extends, Consumer Super — Collections.copy(dest, src) is the canonical example.",
      code: `// Add numbers to any List<? super Integer>
static void addNumbers(List<? super Integer> list, int count) {
    for (int i=1; i<=count; i++) list.add(i); // writing Integer — OK
}

List<Number> numbers = new ArrayList<>();
List<Object> objects = new ArrayList<>();
addNumbers(numbers, 3); // Number super Integer — OK
addNumbers(objects, 3); // Object super Integer — OK

// PECS in Collections.copy(dest, src):
// dest = List<? super T>  — consumer (we write T into dest)
// src  = List<? extends T> — producer (we read T from src)
List<Integer> src  = List.of(1,2,3);
List<Number>  dest = new ArrayList<>(List.of(0,0,0));
Collections.copy(dest, src); // copies src into dest`
    }
  ],
  keyTakeaways: [
    "List<Dog> is NOT assignable to List<Animal> — generics are invariant.",
    "? extends T: upper-bounded, safe for reading (producer); cannot add.",
    "? super T: lower-bounded, safe for writing (consumer); reads give Object.",
    "PECS — Producer Extends, Consumer Super — tells you which wildcard to use."
  ],
  practiceQuestions: [
    mcq("gen-type-safety-q1",
      "Which wildcard should you use for a method that only reads elements from a List?",
      ["List<? super T>", "List<T>", "List<? extends T>", "List<?>"],
      2,
      "? extends T (upper bounded) is for producers — you read elements as T but cannot add."),
    mcq("gen-type-safety-q2",
      "What does PECS stand for?",
      ["Parameterized Extends, Cast Super", "Producer Extends, Consumer Super", "Public Erasure Compile Safety", "Partial Erasure, Cast Strategy"],
      1,
      "PECS: Producer Extends (use ? extends T to read), Consumer Super (use ? super T to write)."),
    coding("gen-type-safety-c1",
      "Write a generic method copyToList that copies all elements from a List<? extends T> source into a List<? super T> destination.",
      `import java.util.*;
public class WildcardCopy {
    public static <T> void copyToList(List<? extends T> src, List<? super T> dest) {
        // TODO
    }
}`,
      `import java.util.*;
public class WildcardCopy {
    public static <T> void copyToList(List<? extends T> src, List<? super T> dest) {
        for (T item : src) dest.add(item);
    }

    public static void main(String[] args) {
        List<Integer> ints = List.of(1,2,3);
        List<Number>  nums = new ArrayList<>();
        copyToList(ints, nums);
        System.out.println(nums); // [1, 2, 3]
    }
}`)
  ]
};

// ─── EXPORT ──────────────────────────────────────────────────────────────────
export const CORE_JAVA_PART4 = {
  "java-core::collections::coll-list":             TOPIC_COLL_LIST,
  "java-core::collections::coll-arraylist":        TOPIC_COLL_ARRAYLIST,
  "java-core::collections::coll-linkedlist":       TOPIC_COLL_LINKEDLIST,
  "java-core::collections::coll-vector-stack":     TOPIC_COLL_VECTOR_STACK,
  "java-core::collections::coll-set":              TOPIC_COLL_SET,
  "java-core::collections::coll-hashset":          TOPIC_COLL_HASHSET,
  "java-core::collections::coll-linkedhashset":    TOPIC_COLL_LINKEDHASHSET,
  "java-core::collections::coll-treeset":          TOPIC_COLL_TREESET,
  "java-core::collections::coll-queue":            TOPIC_COLL_QUEUE,
  "java-core::collections::coll-priorityqueue":    TOPIC_COLL_PRIORITYQUEUE,
  "java-core::collections::coll-deque":            TOPIC_COLL_DEQUE,
  "java-core::collections::coll-map":              TOPIC_COLL_MAP,
  "java-core::collections::coll-hashmap":          TOPIC_COLL_HASHMAP,
  "java-core::collections::coll-linkedhashmap":    TOPIC_COLL_LINKEDHASHMAP,
  "java-core::collections::coll-treemap":          TOPIC_COLL_TREEMAP,
  "java-core::collections::coll-hashtable":        TOPIC_COLL_HASHTABLE,
  "java-core::collections::coll-iterator":         TOPIC_COLL_ITERATOR,
  "java-core::collections::coll-listiterator":     TOPIC_COLL_LISTITERATOR,
  "java-core::collections::comparable-comparator": TOPIC_COMPARABLE_COMPARATOR,
  "java-core::generics::gen-classes":              TOPIC_GEN_CLASSES,
  "java-core::generics::gen-methods":              TOPIC_GEN_METHODS,
  "java-core::generics::gen-type-safety":          TOPIC_GEN_TYPE_SAFETY,
};
