// topicsCoreJava_part3.js — Core Java: Arrays, Exceptions, Packages, Wrapper Classes
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─── ARRAYS ──────────────────────────────────────────────────────────────────

export const TOPIC_ARR_1D = {
  id:"arr-1d", title:"1D Arrays", courseId:"java-core", section:"arrays",
  prev:"str-comparison", next:"arr-2d",
  introduction:`An array is a fixed-size, ordered collection of elements of the same type stored in contiguous memory. Java arrays are objects — they have a length property, are zero-indexed, and support rich iteration. Once created, the size cannot change, but java.util.Arrays provides powerful utility methods for sorting, searching, and copying.`,
  realWorldAnalogy:{
    title:"Real-World Analogy: A Numbered Parking Lot",
    body:`Imagine a parking lot with numbered spaces 0, 1, 2, …, N-1.\n- Declaration = reserving a section of the lot on a map\n- new int[10]  = physically painting 10 spaces\n- arr[3]       = driving to space #3\n- arr.length   = the total number of painted spaces\n- You cannot add a new space without rebuilding the lot (fixed size)`
  },
  conceptSteps:[
    { step:1, title:"Declaration and Initialization",
      explanation:`Arrays can be declared and populated in several equivalent styles. The JVM zero-initializes numeric arrays and null-initializes reference arrays.`,
      code:`// Style 1: declare then allocate
int[] scores;
scores = new int[5];          // [0, 0, 0, 0, 0]

// Style 2: declare + allocate together
double[] prices = new double[3];  // [0.0, 0.0, 0.0]

// Style 3: array literal (size inferred)
String[] days = {"Mon","Tue","Wed","Thu","Fri"};

// Style 4: explicit new with literals
int[] primes = new int[]{2, 3, 5, 7, 11};

// C-style declaration (works but avoid)
int marks[];                  // same as int[] marks

System.out.println(days.length);   // 5
System.out.println(days[0]);       // Mon
System.out.println(days[4]);       // Fri
// days[5] → ArrayIndexOutOfBoundsException`
    },
    { step:2, title:"Traversal: for-loop and for-each",
      explanation:`Use the classic for-loop when you need the index (modification, position-aware logic). Use the enhanced for-each loop when you only need values — it is cleaner and avoids off-by-one bugs.`,
      code:`int[] nums = {10, 30, 20, 50, 40};

// Classic for — index available
System.out.print("Indexed: ");
for (int i = 0; i < nums.length; i++) {
    System.out.print(nums[i] + " ");
}
// Indexed: 10 30 20 50 40

// Enhanced for-each — cleaner read
System.out.print("\nFor-each: ");
for (int n : nums) {
    System.out.print(n + " ");
}
// For-each: 10 30 20 50 40

// Modification requires index-based loop
for (int i = 0; i < nums.length; i++) {
    nums[i] *= 2;  // double every element
}
// nums = [20, 60, 40, 100, 80]`
    },
    { step:3, title:"Common Operations: Search, Max/Min, Reverse",
      explanation:`These fundamental algorithms build intuition for working with arrays before moving on to library methods.`,
      code:`int[] arr = {64, 25, 12, 22, 11};

// Linear search
int target = 22;
int foundAt = -1;
for (int i = 0; i < arr.length; i++) {
    if (arr[i] == target) { foundAt = i; break; }
}
System.out.println("Found 22 at index: " + foundAt); // 3

// Find max and min in one pass
int max = arr[0], min = arr[0];
for (int i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
    if (arr[i] < min) min = arr[i];
}
System.out.println("Max=" + max + " Min=" + min); // Max=64 Min=11

// Reverse in-place
int left = 0, right = arr.length - 1;
while (left < right) {
    int tmp = arr[left];
    arr[left++] = arr[right];
    arr[right--] = tmp;
}
// arr = [11, 22, 12, 25, 64]`
    },
    { step:4, title:"Arrays.sort, Arrays.binarySearch, Array as Parameter/Return",
      explanation:`java.util.Arrays.sort uses dual-pivot quicksort for primitives (O(n log n)). binarySearch requires a sorted array. Arrays passed to methods are passed by reference — the method sees the same array object.`,
      code:`import java.util.Arrays;

int[] data = {5, 2, 8, 1, 9, 3};

Arrays.sort(data);                       // [1, 2, 3, 5, 8, 9]
System.out.println(Arrays.toString(data));

int idx = Arrays.binarySearch(data, 8);  // returns 4
System.out.println("8 found at: " + idx);

// Array as parameter — modifications visible to caller
static void doubleAll(int[] a) {
    for (int i = 0; i < a.length; i++) a[i] *= 2;
}

// Array as return value
static int[] range(int from, int to) {
    int[] r = new int[to - from];
    for (int i = 0; i < r.length; i++) r[i] = from + i;
    return r;
}

int[] r = range(1, 6);
System.out.println(Arrays.toString(r)); // [1, 2, 3, 4, 5]`
    },
  ],
  keyTakeaways:[
    "Arrays are zero-indexed; valid indices are 0 to length-1",
    "Array size is fixed at creation — use ArrayList for dynamic sizing",
    "Numeric arrays default to 0, boolean to false, reference types to null",
    "Use enhanced for-each for reads; classic for-loop when the index matters",
    "Arrays.sort() works in-place; binarySearch requires a pre-sorted array",
    "Arrays passed to methods are references — changes inside the method affect the original",
  ],
  practiceQuestions:[
    mcq("arr1d-q1","What is the default value of an int[] element in Java?",["null","undefined","0","1"],2,"Java zero-initializes numeric arrays when allocated with new int[n]."),
    mcq("arr1d-q2","Which loop style is preferred when you need the index?",["for-each","Iterator","Classic for-loop","while loop only"],2,"The classic for-loop gives direct access to the index variable i."),
    mcq("arr1d-q3","What does Arrays.binarySearch return when the key is not found?",["null","-1","A negative insertion point","Throws exception"],2,"It returns -(insertion point) - 1, a negative number indicating where the key would be inserted."),
    coding("arr1d-c1","Write a method that returns the second-largest element in an int array.",
      `import java.util.Arrays;\npublic class SecondLargest {\n    static int secondLargest(int[] arr) {\n        // your code\n    }\n    public static void main(String[] a) {\n        System.out.println(secondLargest(new int[]{3,1,4,1,5,9,2,6})); // 6\n    }\n}`,
      `import java.util.Arrays;\npublic class SecondLargest {\n    static int secondLargest(int[] arr) {\n        int[] sorted = Arrays.copyOf(arr, arr.length);\n        Arrays.sort(sorted);\n        int max = sorted[sorted.length-1];\n        for (int i = sorted.length-2; i >= 0; i--) {\n            if (sorted[i] < max) return sorted[i];\n        }\n        return max;\n    }\n    public static void main(String[] a) {\n        System.out.println(secondLargest(new int[]{3,1,4,1,5,9,2,6})); // 6\n    }\n}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

export const TOPIC_ARR_2D = {
  id:"arr-2d", title:"2D Arrays", courseId:"java-core", section:"arrays",
  prev:"arr-1d", next:"arr-utility",
  introduction:`A 2D array in Java is an array of arrays. Each element of the outer array is itself an int[] (or any type array). This allows both rectangular grids (all rows same length) and jagged arrays (rows of different lengths). Common uses: matrices, game boards, spreadsheet data, adjacency matrices for graphs.`,
  realWorldAnalogy:{
    title:"Real-World Analogy: A Spreadsheet",
    body:`A 2D array is like a spreadsheet:\n- The outer array = rows\n- Each inner array = cells in that row\n- grid[2][3] = row 2, column 3 — like cell C3\n- A jagged array = rows that have different numbers of columns,\n  like a staircase diagram or Pascal's triangle`
  },
  conceptSteps:[
    { step:1, title:"Declaration and Initialization",
      explanation:`new int[rows][cols] creates a rectangular grid. You can also provide a literal with nested braces. Jagged arrays omit the column dimension and allocate rows individually.`,
      code:`// Rectangular — 3 rows × 4 cols, all zeros
int[][] grid = new int[3][4];

// Literal initialization
int[][] matrix = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};
System.out.println(matrix[1][2]);   // 6  (row 1, col 2)
System.out.println(matrix.length);  // 3  (number of rows)
System.out.println(matrix[0].length); // 3 (cols in row 0)

// Jagged array — triangle shape
int[][] jagged = new int[3][];
jagged[0] = new int[]{1};
jagged[1] = new int[]{1, 2};
jagged[2] = new int[]{1, 2, 3};
// jagged[1][1] = 2`
    },
    { step:2, title:"Row-Column Traversal",
      explanation:`Nested for-loops iterate rows then columns. The outer loop runs matrix.length times; the inner loop runs matrix[i].length times — which handles jagged arrays correctly.`,
      code:`int[][] m = {{1,2,3},{4,5,6},{7,8,9}};

// Nested for-loop traversal
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[i].length; j++) {
        System.out.printf("%3d", m[i][j]);
    }
    System.out.println();
}
//   1  2  3
//   4  5  6
//   7  8  9

// Enhanced for-each (when index not needed)
for (int[] row : m) {
    for (int val : row) {
        System.out.print(val + " ");
    }
    System.out.println();
}`
    },
    { step:3, title:"Matrix Addition and Transpose",
      explanation:`Matrix addition adds corresponding elements (must be same size). Transpose swaps rows and columns: result[j][i] = original[i][j].`,
      code:`static int[][] add(int[][] a, int[][] b) {
    int rows = a.length, cols = a[0].length;
    int[][] result = new int[rows][cols];
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            result[i][j] = a[i][j] + b[i][j];
    return result;
}

static int[][] transpose(int[][] m) {
    int rows = m.length, cols = m[0].length;
    int[][] t = new int[cols][rows];
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            t[j][i] = m[i][j];
    return t;
}

int[][] A = {{1,2},{3,4},{5,6}};  // 3×2
int[][] T = transpose(A);         // 2×3
// T = {{1,3,5},{2,4,6}}

import java.util.Arrays;
System.out.println(Arrays.deepToString(T));
// [[1, 3, 5], [2, 4, 6]]`
    },
  ],
  keyTakeaways:[
    "2D arrays are arrays of arrays — each row is an independent int[] object",
    "Access element with arr[row][col]; row count = arr.length, col count = arr[i].length",
    "Jagged arrays allow rows of different lengths — allocate each row separately",
    "Arrays.deepToString prints nested arrays in a readable [[1,2],[3,4]] format",
    "Nested for-loops are the standard traversal pattern; inner limit uses arr[i].length for correctness",
  ],
  practiceQuestions:[
    mcq("arr2d-q1","How do you get the number of columns in row i of a 2D array arr?",["arr.length","arr[i].length","arr.cols","arr[0].size()"],1,"Each row is its own array; arr[i].length gives the length of that specific row."),
    mcq("arr2d-q2","Which method prints a 2D array in readable form?",["Arrays.toString","Arrays.deepToString","System.out.println","Arrays.print"],1,"Arrays.deepToString handles nested arrays and prints them as [[1,2],[3,4]]."),
    coding("arr2d-c1","Write a method that multiplies all elements of a 2D array by a scalar.",
      `public class ScaleMatrix {\n    static int[][] scale(int[][] m, int factor) {\n        // your code\n    }\n    public static void main(String[] a) {\n        int[][] r = scale(new int[][]{{1,2},{3,4}}, 3);\n        System.out.println(java.util.Arrays.deepToString(r)); // [[3,6],[9,12]]\n    }\n}`,
      `public class ScaleMatrix {\n    static int[][] scale(int[][] m, int factor) {\n        int[][] result = new int[m.length][];\n        for (int i = 0; i < m.length; i++) {\n            result[i] = new int[m[i].length];\n            for (int j = 0; j < m[i].length; j++)\n                result[i][j] = m[i][j] * factor;\n        }\n        return result;\n    }\n    public static void main(String[] a) {\n        int[][] r = scale(new int[][]{{1,2},{3,4}}, 3);\n        System.out.println(java.util.Arrays.deepToString(r));\n    }\n}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

export const TOPIC_ARR_UTILITY = {
  id:"arr-utility", title:"Arrays Utility Class", courseId:"java-core", section:"arrays",
  prev:"arr-2d", next:"exc-hierarchy",
  introduction:`java.util.Arrays is a utility class of static methods for common array operations. It dramatically reduces boilerplate: instead of writing manual copy loops or comparison loops, you call Arrays.copyOf, Arrays.equals, etc. Java 8+ added Arrays.parallelSort for large arrays, and Arrays.stream to bridge arrays with the Stream API.`,
  realWorldAnalogy:{
    title:"Real-World Analogy: A Swiss Army Knife",
    body:`Arrays is the Swiss Army knife for arrays. Rather than carrying separate tools (scissors, screwdriver, can-opener), you reach into one utility object. sort(), fill(), copyOf(), equals() — each tool is perfectly shaped for its job and tested by thousands of Java developers.`
  },
  conceptSteps:[
    { step:1, title:"sort, fill, equals, deepEquals",
      explanation:`sort modifies in-place. fill overwrites every element with a constant. equals compares element-by-element (for 1D). deepEquals handles nested arrays.`,
      code:`import java.util.Arrays;

int[] a = {5, 3, 8, 1};
Arrays.sort(a);                           // [1, 3, 5, 8]
System.out.println(Arrays.toString(a));

int[] b = new int[5];
Arrays.fill(b, 7);                        // [7, 7, 7, 7, 7]
System.out.println(Arrays.toString(b));

int[] x = {1, 2, 3}, y = {1, 2, 3};
System.out.println(Arrays.equals(x, y)); // true  (same elements)
System.out.println(x == y);              // false (different objects)

int[][] m1 = {{1,2},{3,4}};
int[][] m2 = {{1,2},{3,4}};
System.out.println(Arrays.deepEquals(m1, m2)); // true`
    },
    { step:2, title:"copyOf, copyOfRange, and System.arraycopy",
      explanation:`copyOf creates a new array, truncating or zero-padding as needed. copyOfRange copies a sub-range [from, to). System.arraycopy is the fastest low-level copy, useful when performance is critical.`,
      code:`import java.util.Arrays;

int[] orig = {10, 20, 30, 40, 50};

// copyOf — truncate or extend
int[] shorter = Arrays.copyOf(orig, 3);       // [10, 20, 30]
int[] longer  = Arrays.copyOf(orig, 7);       // [10,20,30,40,50,0,0]

// copyOfRange [fromIndex, toIndex)
int[] slice = Arrays.copyOfRange(orig, 1, 4); // [20, 30, 40]

System.out.println(Arrays.toString(shorter));
System.out.println(Arrays.toString(slice));

// System.arraycopy(src, srcPos, dest, destPos, length)
int[] dest = new int[5];
System.arraycopy(orig, 1, dest, 0, 3); // copies 20,30,40 starting at dest[0]
System.out.println(Arrays.toString(dest)); // [20, 30, 40, 0, 0]

// copyOf  → new array, safe for independent use
// arraycopy → no allocation, fastest for large bulk copies`
    },
    { step:3, title:"asList, parallelSort, and binarySearch",
      explanation:`Arrays.asList wraps an array as a fixed-size List (no add/remove, but set is allowed). parallelSort uses fork/join for large arrays — beneficial above ~10k elements. binarySearch requires a sorted array.`,
      code:`import java.util.Arrays;
import java.util.List;

String[] colors = {"red","green","blue"};
List<String> list = Arrays.asList(colors);
System.out.println(list.get(1));   // green
list.set(0, "yellow");             // OK — modifies underlying array
// list.add("pink");               // UnsupportedOperationException!

// parallelSort — uses multiple CPU cores
int[] big = new int[1_000_000];
Arrays.fill(big, 5);               // fill with 5s
Arrays.parallelSort(big);          // sorted (already sorted here, just demo)

// binarySearch on sorted array
int[] sorted = {2, 5, 8, 12, 16, 23};
System.out.println(Arrays.binarySearch(sorted, 12)); // 3
System.out.println(Arrays.binarySearch(sorted, 7));  // negative (not found)`
    },
  ],
  keyTakeaways:[
    "Always import java.util.Arrays — it is not auto-imported",
    "Arrays.equals for 1D, Arrays.deepEquals for multi-dimensional",
    "Arrays.copyOf returns a new independent array; changes don't affect the original",
    "System.arraycopy is faster than copyOf when no new array allocation is needed",
    "Arrays.asList returns a fixed-size list — add/remove throw UnsupportedOperationException",
    "Use Arrays.parallelSort for arrays larger than ~10,000 elements for speed",
  ],
  practiceQuestions:[
    mcq("arru-q1","What does Arrays.asList return when you try to add an element?",["Returns false","Grows the list","Throws UnsupportedOperationException","Creates a new list"],2,"Arrays.asList returns a fixed-size List backed by the array; structural modifications are not allowed."),
    mcq("arru-q2","Which copy method is fastest for bulk copying without creating a new array?",["Arrays.copyOf","Arrays.copyOfRange","System.arraycopy","Arrays.clone"],2,"System.arraycopy is a native JVM operation — no new array allocation overhead."),
    coding("arru-c1","Use Arrays methods to: sort a copy of an array, then find an element using binarySearch.",
      `import java.util.Arrays;\npublic class ArraysDemo {\n    public static void main(String[] args) {\n        int[] data = {9, 3, 7, 1, 5};\n        // 1. Create sorted copy\n        // 2. Search for 7 in sorted copy\n        // 3. Print index\n    }\n}`,
      `import java.util.Arrays;\npublic class ArraysDemo {\n    public static void main(String[] args) {\n        int[] data = {9, 3, 7, 1, 5};\n        int[] sorted = Arrays.copyOf(data, data.length);\n        Arrays.sort(sorted);\n        int idx = Arrays.binarySearch(sorted, 7);\n        System.out.println("Sorted: " + Arrays.toString(sorted));\n        System.out.println("7 found at index: " + idx); // 2\n    }\n}`),
  ],
};

// ─── EXCEPTIONS ──────────────────────────────────────────────────────────────

export const TOPIC_EXC_HIERARCHY = {
  id:"exc-hierarchy", title:"Exception Hierarchy", courseId:"java-core", section:"exceptions",
  prev:"arr-utility", next:"try-catch-finally",
  introduction:`Every error signal in Java is an object. The class hierarchy rooted at java.lang.Throwable determines whether something must be declared, can be caught, or indicates a fatal JVM condition. Understanding the tree — Throwable → Error / Exception → RuntimeException — determines how you write robust code.`,
  realWorldAnalogy:{
    title:"Real-World Analogy: Hospital Triage",
    body:`Throwable = any medical event\nError = catastrophic trauma (ICU) — beyond normal treatment; you don't try to self-treat\nException = an illness you can treat:\n  Checked   → doctor schedules tests in advance (must be declared/handled)\n  Unchecked → you tripped on a rock (programming mistake, avoid via defensive coding)`
  },
  conceptSteps:[
    { step:1, title:"The Throwable Tree",
      explanation:`Throwable has two direct children: Error (JVM-level, unrecoverable) and Exception (application-level, can be caught). Exception branches into checked exceptions and RuntimeException (unchecked).`,
      code:`/*
 * Throwable
 * ├── Error                         (do NOT catch)
 * │   ├── OutOfMemoryError
 * │   ├── StackOverflowError
 * │   └── VirtualMachineError
 * └── Exception                     (catch these)
 *     ├── IOException               (checked)
 *     ├── SQLException              (checked)
 *     ├── ClassNotFoundException    (checked)
 *     └── RuntimeException          (unchecked)
 *         ├── NullPointerException
 *         ├── ArrayIndexOutOfBoundsException
 *         ├── ClassCastException
 *         ├── NumberFormatException
 *         ├── IllegalArgumentException
 *         ├── IllegalStateException
 *         └── UnsupportedOperationException
 */

// Checking the hierarchy at runtime
Object obj = "hello";
try {
    Integer num = (Integer) obj;       // ClassCastException
} catch (ClassCastException e) {
    System.out.println(e.getClass().getSuperclass()); // RuntimeException
}`
    },
    { step:2, title:"Common Exceptions and Their Triggers",
      explanation:`Knowing what triggers each exception helps you write defensive code and understand stack traces instantly.`,
      code:`// NullPointerException
String s = null;
// s.length();  → NPE

// ArrayIndexOutOfBoundsException
int[] arr = new int[3];
// arr[5] = 1; → AIOOBE

// ClassCastException
Object o = Integer.valueOf(42);
// String str = (String) o; → CCE

// NumberFormatException
// int n = Integer.parseInt("abc"); → NFE

// StackOverflowError
static void infinite() { infinite(); }
// infinite(); → SOE (not catchable in practice)

// IllegalArgumentException — document + throw yourself
static void setAge(int age) {
    if (age < 0 || age > 150)
        throw new IllegalArgumentException("Age out of range: " + age);
}

// UnsupportedOperationException
java.util.List<String> fixed = java.util.List.of("a","b");
// fixed.add("c"); → UOE`
    },
    { step:3, title:"When to Catch vs Let Propagate",
      explanation:`Not every exception should be caught at every layer. Catch close to the problem when you can recover; let checked exceptions propagate when the caller has more context; never swallow silently.`,
      code:`// GOOD: catch and recover
try {
    int result = Integer.parseInt(userInput);
    process(result);
} catch (NumberFormatException e) {
    System.out.println("Invalid number, defaulting to 0");
    process(0);
}

// BAD: swallowing silently — hides bugs
try {
    riskyOp();
} catch (Exception e) { }  // ← NEVER do this

// GOOD: let checked exceptions propagate with throws
void loadConfig(String path) throws IOException {
    // caller handles IOException — they know how to report it
    Files.readAllLines(Path.of(path));
}

// GOOD: convert to runtime when context is lost
void init() {
    try { loadConfig("app.cfg"); }
    catch (IOException e) {
        throw new IllegalStateException("Cannot start without config", e);
    }
}`
    },
  ],
  keyTakeaways:[
    "Throwable → Error (don't catch) and Exception (do catch)",
    "RuntimeException and its subclasses are unchecked — compiler does not force handling",
    "Checked exceptions (IOException, SQLException) must be declared with throws or caught",
    "NullPointerException, ArrayIndexOutOfBoundsException, ClassCastException are the most common runtime exceptions",
    "Never silently swallow exceptions — at minimum log them",
    "Catch the most specific exception first, not the broad Exception",
  ],
  practiceQuestions:[
    mcq("exch-q1","Which class is the root of all exception and error types in Java?",["Exception","Error","RuntimeException","Throwable"],3,"java.lang.Throwable is the superclass of both Error and Exception."),
    mcq("exch-q2","Which exception is thrown when you parse a non-numeric string with Integer.parseInt?",["IllegalArgumentException","NumberFormatException","ClassCastException","ParseException"],1,"Integer.parseInt(\"abc\") throws java.lang.NumberFormatException."),
    mcq("exch-q3","Which statement about unchecked exceptions is correct?",["They must be declared with throws","They extend Exception directly","They are subclasses of RuntimeException","They cannot be caught"],2,"Unchecked exceptions extend RuntimeException; the compiler does not require handling them."),
    coding("exch-c1","Write a method that safely divides two integers, catching ArithmeticException and returning 0 on division by zero.",
      `public class SafeDivide {\n    static int safeDivide(int a, int b) {\n        // your code\n    }\n    public static void main(String[] args) {\n        System.out.println(safeDivide(10, 2));  // 5\n        System.out.println(safeDivide(10, 0));  // 0\n    }\n}`,
      `public class SafeDivide {\n    static int safeDivide(int a, int b) {\n        try {\n            return a / b;\n        } catch (ArithmeticException e) {\n            System.out.println("Division by zero caught: " + e.getMessage());\n            return 0;\n        }\n    }\n    public static void main(String[] args) {\n        System.out.println(safeDivide(10, 2));  // 5\n        System.out.println(safeDivide(10, 0));  // 0\n    }\n}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

export const TOPIC_TRY_CATCH_FINALLY = {
  id:"try-catch-finally", title:"try-catch-finally", courseId:"java-core", section:"exceptions",
  prev:"exc-hierarchy", next:"throw-throws",
  introduction:`try-catch-finally is Java's primary exception handling mechanism. The try block wraps risky code; catch blocks handle specific exception types; finally always executes regardless of success or failure. Java 7 introduced multi-catch and try-with-resources, which automatically closes resources and is now the preferred pattern for any AutoCloseable.`,
  realWorldAnalogy:{
    title:"Real-World Analogy: Cooking with a Safety Net",
    body:`try     = follow the recipe (may go wrong)\ncatch   = if the soufflé falls, order pizza instead (handle the problem)\nfinally = clean up the kitchen no matter what happened\ntry-with-resources = kitchen has an auto-closing oven — you never forget to turn it off`
  },
  conceptSteps:[
    { step:1, title:"Basic try-catch and catch Ordering",
      explanation:`Put more specific exceptions before more general ones. Catching Exception before NullPointerException is a compile error — the specific branch is unreachable.`,
      code:`int[] arr = {1, 2, 3};

try {
    int x = arr[10];           // ArrayIndexOutOfBoundsException
    int y = 10 / 0;            // this line never reached
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Bad index: " + e.getMessage());
} catch (ArithmeticException e) {
    System.out.println("Math error: " + e.getMessage());
} catch (Exception e) {
    // Catches anything else — most general last
    System.out.println("Unexpected: " + e.getMessage());
}
// Output: Bad index: Index 10 out of bounds for length 3`
    },
    { step:2, title:"finally and multi-catch (Java 7)",
      explanation:`finally runs after try+catch, even if a return or throw occurs inside try. It is used for cleanup. Multi-catch (E1|E2) avoids duplicated handler code when two exceptions share the same handling logic.`,
      code:`// finally for guaranteed cleanup
static String readConfig(String path) {
    FileReader fr = null;
    try {
        fr = new FileReader(path);
        // read data...
        return "OK";
    } catch (FileNotFoundException e) {
        return "NOT_FOUND";
    } finally {
        if (fr != null) {
            try { fr.close(); } catch (IOException ignore) {}
        }
        System.out.println("finally: cleanup done"); // ALWAYS runs
    }
}

// Multi-catch — Java 7+
try {
    process(input);
} catch (NumberFormatException | IllegalArgumentException e) {
    // e is effectively final here
    System.out.println("Input error: " + e.getMessage());
}`
    },
    { step:3, title:"try-with-resources and Suppressed Exceptions",
      explanation:`Any class implementing AutoCloseable can be used in a try-with-resources statement. The resource is closed automatically in reverse order of declaration. If both the body and close() throw, the close() exception is suppressed and attached to the primary exception.`,
      code:`import java.io.*;
import java.nio.file.*;

// Single resource — automatically closed
try (BufferedReader br = new BufferedReader(new FileReader("data.txt"))) {
    String line;
    while ((line = br.readLine()) != null) {
        System.out.println(line);
    }
} catch (IOException e) {
    System.err.println("Read failed: " + e.getMessage());
}
// br.close() called automatically — no finally needed

// Multiple resources — closed in REVERSE order (writer first, then reader)
try (InputStream  in  = new FileInputStream("input.txt");
     OutputStream out = new FileOutputStream("output.txt")) {
    in.transferTo(out);
} catch (IOException e) {
    e.printStackTrace();
}

// Suppressed exceptions
Throwable[] suppressed = e.getSuppressed(); // access suppressed close() exceptions`
    },
  ],
  keyTakeaways:[
    "Catch blocks are evaluated top-to-bottom — put specific exceptions before general ones",
    "finally always executes, even when try or catch contains a return statement",
    "Multi-catch (E1|E2 e) avoids code duplication when two exceptions share the same handler",
    "try-with-resources is the modern, preferred way to handle any AutoCloseable resource",
    "Resources in try-with-resources are closed in reverse declaration order",
    "Suppressed exceptions are attached to the primary exception and accessible via getSuppressed()",
  ],
  practiceQuestions:[
    mcq("tcf-q1","When does the finally block NOT execute?",["When an exception is thrown","When try completes normally","When System.exit() is called","When catch re-throws"],2,"System.exit() terminates the JVM immediately, so finally does not run."),
    mcq("tcf-q2","What is the advantage of try-with-resources over try-finally for closing resources?",["It is faster","It guarantees close() is called and handles suppressed exceptions","It avoids catch blocks","It works only with files"],1,"try-with-resources guarantees close() is called and properly records suppressed exceptions from close() calls."),
    coding("tcf-c1","Write try-with-resources code that reads the first line of a file, returning empty string if file not found.",
      `import java.io.*;\npublic class FirstLine {\n    static String readFirstLine(String path) {\n        // use try-with-resources\n    }\n    public static void main(String[] args) {\n        System.out.println(readFirstLine("test.txt"));\n    }\n}`,
      `import java.io.*;\npublic class FirstLine {\n    static String readFirstLine(String path) {\n        try (BufferedReader br = new BufferedReader(new FileReader(path))) {\n            String line = br.readLine();\n            return line != null ? line : "";\n        } catch (FileNotFoundException e) {\n            return "";\n        } catch (IOException e) {\n            throw new RuntimeException("Read error", e);\n        }\n    }\n    public static void main(String[] args) {\n        System.out.println(readFirstLine("test.txt"));\n    }\n}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

export const TOPIC_THROW_THROWS = {
  id:"throw-throws", title:"throw and throws", courseId:"java-core", section:"exceptions",
  prev:"try-catch-finally", next:"custom-exceptions",
  introduction:`throw and throws are two distinct keywords often confused. throw (no 's') is an executable statement that creates and fires an exception instance. throws (with 's') is a method signature declaration that announces a method may propagate a checked exception to the caller. Together they form Java's contract for exceptional behavior.`,
  realWorldAnalogy:{
    title:"Real-World Analogy: Alarm System",
    body:`throws = the sign on the door: "WARNING: Alarm may trigger" (declaration)\nthrow  = actually pressing the panic button (action)\nException chaining = one alarm triggers another — the root cause travels with the chain`
  },
  conceptSteps:[
    { step:1, title:"throw — creating and firing an exception",
      explanation:`throw takes an instance of Throwable. It immediately stops execution of the current method and unwinds the call stack until a matching catch is found. Always include a descriptive message.`,
      code:`static double divide(double a, double b) {
    if (b == 0) {
        throw new ArithmeticException("Divisor cannot be zero");
    }
    return a / b;
}

static void setAge(int age) {
    if (age < 0)
        throw new IllegalArgumentException("Age cannot be negative: " + age);
    if (age > 150)
        throw new IllegalArgumentException("Age unrealistically large: " + age);
    System.out.println("Age set to " + age);
}

// After throw, remaining code in the method is unreachable
static void check(String s) {
    if (s == null) throw new NullPointerException("s must not be null");
    // Java 7+ Objects.requireNonNull(s, "s must not be null") does same thing
    System.out.println(s.length()); // only reached if s != null
}`
    },
    { step:2, title:"throws — declaring checked exceptions",
      explanation:`A method that calls checked-exception-throwing code must either handle it (try-catch) or declare it with throws. throws shifts responsibility to the caller. A method can declare multiple exceptions.`,
      code:`import java.io.*;
import java.sql.*;

// Must declare IOException because Files.readAllLines throws it
static String readFile(String path) throws IOException {
    return new String(Files.readAllBytes(Path.of(path)));
}

// Declaring multiple exceptions
static void connectAndRead(String url, String file)
        throws IOException, SQLException {
    Connection conn = DriverManager.getConnection(url);
    String content  = readFile(file);
    // use conn + content
}

// Caller must handle or re-declare
public static void main(String[] args) {
    try {
        String data = readFile("config.txt");
        System.out.println(data);
    } catch (IOException e) {
        System.err.println("File error: " + e.getMessage());
    }
}`
    },
    { step:3, title:"Re-throwing and Exception Chaining",
      explanation:`Re-throwing preserves the original exception or wraps it in a higher-level one. Exception chaining (passing cause to constructor or initCause) preserves the root cause in stack traces — critical for debugging.`,
      code:`// Re-throw same exception (adds current frame to stack trace)
static void process(String path) throws IOException {
    try {
        readFile(path);
    } catch (IOException e) {
        System.err.println("process() failed, rethrowing");
        throw e;  // re-throw unchanged
    }
}

// Exception chaining — wrap in higher-level exception
static void loadConfig(String path) {
    try {
        readFile(path);
    } catch (IOException e) {
        // Preserve root cause as the 'cause'
        throw new IllegalStateException("Cannot load config: " + path, e);
    }
}

// Accessing the cause chain
try {
    loadConfig("missing.cfg");
} catch (IllegalStateException e) {
    System.out.println("High-level: " + e.getMessage());
    System.out.println("Root cause: " + e.getCause().getMessage());
    // getCause() returns the original IOException
}

// initCause alternative (for exceptions without cause constructor)
RuntimeException rte = new RuntimeException("wrapper");
rte.initCause(new IOException("root cause"));
throw rte;`
    },
  ],
  keyTakeaways:[
    "throw creates and fires an exception; throws declares that a method may propagate a checked exception",
    "After a throw statement, the remaining code in the method is unreachable",
    "Use throws for checked exceptions to push handling responsibility to the caller",
    "Exception chaining (new Exception(msg, cause)) preserves the root cause through wrapping",
    "Re-throw the same exception when you want to add a log entry without changing behavior",
    "Objects.requireNonNull(x, \"msg\") is cleaner than manual null-check + throw NPE",
  ],
  practiceQuestions:[
    mcq("tt-q1","What is the difference between throw and throws?",
      ["They are identical","throw fires an exception; throws declares checked exceptions in signature","throws fires; throw declares","throw is for unchecked; throws for checked only"],
      1,"throw is an executable statement; throws is a method declaration keyword."),
    mcq("tt-q2","What does exception chaining preserve?",["The exception type","The line number only","The root cause through wrapping layers","The stack size"],2,"Exception chaining passes the original cause to the new exception, accessible via getCause()."),
    coding("tt-c1","Write a method parsePositive(String s) that throws IllegalArgumentException for non-positive numbers and wraps NumberFormatException in it.",
      `public class ParsePositive {\n    static int parsePositive(String s) {\n        // wrap NFE in IAE; throw IAE if number <= 0\n    }\n    public static void main(String[] args) {\n        System.out.println(parsePositive("5"));   // 5\n        System.out.println(parsePositive("-3"));  // IAE\n        System.out.println(parsePositive("abc")); // IAE wrapping NFE\n    }\n}`,
      `public class ParsePositive {\n    static int parsePositive(String s) {\n        int n;\n        try {\n            n = Integer.parseInt(s);\n        } catch (NumberFormatException e) {\n            throw new IllegalArgumentException("Not a valid integer: " + s, e);\n        }\n        if (n <= 0) throw new IllegalArgumentException("Must be positive, got: " + n);\n        return n;\n    }\n    public static void main(String[] args) {\n        try { System.out.println(parsePositive("5")); } catch (Exception e) { System.out.println(e.getMessage()); }\n        try { System.out.println(parsePositive("-3")); } catch (Exception e) { System.out.println(e.getMessage()); }\n        try { System.out.println(parsePositive("abc")); } catch (Exception e) { System.out.println(e.getMessage()); }\n    }\n}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

export const TOPIC_CUSTOM_EXCEPTIONS = {
  id:"custom-exceptions", title:"Custom Exceptions", courseId:"java-core", section:"exceptions",
  prev:"throw-throws", next:"checked-unchecked",
  introduction:`Java's built-in exceptions cover generic failure modes. Custom exceptions let you model domain-specific failures with meaningful names, additional fields (like error codes or context), and self-documenting signatures. A well-designed exception hierarchy makes code easier to read, debug, and test.`,
  realWorldAnalogy:{
    title:"Real-World Analogy: Custom Error Codes",
    body:`A bank doesn't say "something went wrong" — it says "ERROR_INSUFFICIENT_FUNDS (code 1001)". Custom exceptions are your application's official error vocabulary. When InsufficientFundsException is thrown, every developer immediately understands the problem, the context, and the recovery path.`
  },
  conceptSteps:[
    { step:1, title:"Creating a Checked Custom Exception",
      explanation:`Extend Exception for checked exceptions. Provide at least two constructors: one taking a message, one taking a message and a cause. Add domain-specific fields for richer diagnostics.`,
      code:`// Checked exception — callers must handle or declare
public class InsufficientFundsException extends Exception {

    private final double amount;
    private final double balance;

    public InsufficientFundsException(double amount, double balance) {
        super(String.format(
            "Cannot withdraw %.2f; available balance: %.2f", amount, balance));
        this.amount  = amount;
        this.balance = balance;
    }

    // Constructor with cause — for exception chaining
    public InsufficientFundsException(double amount, double balance, Throwable cause) {
        super(String.format(
            "Cannot withdraw %.2f; available balance: %.2f", amount, balance), cause);
        this.amount  = amount;
        this.balance = balance;
    }

    public double getAmount()  { return amount; }
    public double getBalance() { return balance; }
}`
    },
    { step:2, title:"Creating an Unchecked Custom Exception",
      explanation:`Extend RuntimeException for programmer errors or validation failures that should not clutter method signatures. Add an errorCode field for integration with error-handling frameworks.`,
      code:`// Unchecked exception — no throws declaration required
public class ValidationException extends RuntimeException {

    private final String field;
    private final int    errorCode;

    public ValidationException(String field, String message, int errorCode) {
        super(message);
        this.field     = field;
        this.errorCode = errorCode;
    }

    public ValidationException(String field, String message, int errorCode, Throwable cause) {
        super(message, cause);
        this.field     = field;
        this.errorCode = errorCode;
    }

    public String getField()     { return field; }
    public int    getErrorCode() { return errorCode; }

    @Override
    public String toString() {
        return String.format("[%d] %s: %s", errorCode, field, getMessage());
    }
}`
    },
    { step:3, title:"Using Custom Exceptions in Practice",
      explanation:`Custom exceptions integrate naturally with try-catch. Callers can catch the specific type to access extra fields, or catch the parent Exception as a fallback.`,
      code:`public class BankAccount {
    private double balance;
    public BankAccount(double initial) { this.balance = initial; }

    public void withdraw(double amount) throws InsufficientFundsException {
        if (amount <= 0)
            throw new ValidationException("amount", "Must be positive", 1001);
        if (amount > balance)
            throw new InsufficientFundsException(amount, balance);
        balance -= amount;
    }
}

// Caller
BankAccount acc = new BankAccount(100.0);
try {
    acc.withdraw(150.0);
} catch (InsufficientFundsException e) {
    System.out.println(e.getMessage());
    System.out.printf("Short by %.2f%n", e.getAmount() - e.getBalance());
} catch (ValidationException e) {
    System.out.printf("Validation [%d] on field '%s': %s%n",
        e.getErrorCode(), e.getField(), e.getMessage());
}`
    },
  ],
  keyTakeaways:[
    "Extend Exception for checked custom exceptions; extend RuntimeException for unchecked ones",
    "Always provide at least a (String message) and a (String message, Throwable cause) constructor",
    "Add domain-specific fields (errorCode, field name, context) for richer diagnostics",
    "Name exceptions after the business event, not the mechanism: InsufficientFundsException not BalanceCheckException",
    "Override toString() to include extra fields in logs automatically",
    "Custom exception hierarchies (e.g., AppException → ServiceException) enable layered catching",
  ],
  practiceQuestions:[
    mcq("ce-q1","Which class should a custom exception extend to be checked?",["RuntimeException","Throwable","Exception","Error"],2,"Extending Exception (not RuntimeException) makes the compiler enforce try-catch or throws."),
    mcq("ce-q2","What constructor should every well-designed custom exception provide?",["Default no-arg only","Message-only and message+cause","Static factory method only","Only the cause constructor"],1,"Providing both (String message) and (String message, Throwable cause) supports exception chaining."),
    coding("ce-c1","Create an AgeValidationException (unchecked) with an 'age' field, and use it in a setAge method.",
      `public class AgeValidationException extends RuntimeException {\n    // add age field and constructor\n}\npublic class Person {\n    private int age;\n    public void setAge(int age) {\n        // throw AgeValidationException if age < 0 or age > 150\n    }\n}`,
      `public class AgeValidationException extends RuntimeException {\n    private final int age;\n    public AgeValidationException(int age) {\n        super("Invalid age: " + age + ". Must be between 0 and 150.");\n        this.age = age;\n    }\n    public int getAge() { return age; }\n}\npublic class Person {\n    private int age;\n    public void setAge(int age) {\n        if (age < 0 || age > 150) throw new AgeValidationException(age);\n        this.age = age;\n    }\n    public int getAge() { return age; }\n}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

export const TOPIC_CHECKED_UNCHECKED = {
  id:"checked-unchecked", title:"Checked vs Unchecked Exceptions", courseId:"java-core", section:"exceptions",
  prev:"custom-exceptions", next:"pkg-creating",
  introduction:`Java divides exceptions into three categories by their relationship to the compiler: checked exceptions that force compile-time handling, unchecked (runtime) exceptions that don't, and Errors that represent JVM-level catastrophes. Choosing the right category for your own exceptions is a deliberate design decision with implications for API usability and code correctness.`,
  realWorldAnalogy:{
    title:"Real-World Analogy: Compulsory vs Optional Insurance",
    body:`Checked   = car insurance: the law forces you to have it before driving (compiler forces you to handle it)\nUnchecked = home contents insurance: optional, but you bear the risk if you skip it\nError     = meteor strike: no insurance policy covers it; you can't plan for it`
  },
  conceptSteps:[
    { step:1, title:"Checked Exceptions — Handle or Declare",
      explanation:`Checked exceptions represent recoverable conditions the caller should anticipate. The compiler verifies at compile time that every checked exception is either caught or declared with throws.`,
      code:`import java.io.*;
import java.sql.*;

// IOException is checked — must handle or declare
static String readFile(String path) throws IOException {
    return Files.readString(Path.of(path));
}

// SQLException is checked
static void queryDB(String sql) throws SQLException {
    Connection c = DriverManager.getConnection("jdbc:h2:mem:test");
    c.createStatement().execute(sql);
}

// If you don't handle or declare, this is a COMPILE ERROR:
// static void bad() {
//     Files.readString(Path.of("x"));  // error: unhandled IOException
// }

// Handling it
static void loadData() {
    try {
        String content = readFile("data.json");
        System.out.println(content);
    } catch (IOException e) {
        System.err.println("File missing: " + e.getMessage());
    }
}`
    },
    { step:2, title:"Unchecked Exceptions — Programmer's Responsibility",
      explanation:`RuntimeException and its subclasses are unchecked. They signal programming mistakes: null dereferences, bad casts, array overruns. The compiler does not force handling — you prevent them with defensive coding.`,
      code:`// These compile fine — no catch or throws required
// But they blow up at runtime if triggered

// NullPointerException — prevent with null checks
String s = getUserInput();
if (s != null && !s.isEmpty()) {
    System.out.println(s.toUpperCase());
}
// Java 14+ helpful NPE message: "Cannot invoke String.toUpperCase() because s is null"

// ClassCastException — prevent with instanceof
Object obj = getSomething();
if (obj instanceof String str) {         // pattern matching (Java 16+)
    System.out.println(str.length());
}

// ArrayIndexOutOfBoundsException — always check bounds
int[] arr = new int[5];
int idx = getIndex();
if (idx >= 0 && idx < arr.length) {
    System.out.println(arr[idx]);
}

// NumberFormatException — validate before parsing
String input = "42abc";
try {
    int n = Integer.parseInt(input);
} catch (NumberFormatException e) {
    System.out.println("Not a number: " + input);
}`
    },
    { step:3, title:"Errors and the Decision Guide",
      explanation:`Errors represent abnormal JVM conditions — do not catch them in business logic. The checked vs unchecked decision for your custom exceptions: use checked for recoverable conditions with meaningful caller action; use unchecked for programming errors or when every caller would just rethrow.`,
      code:`/*
 * CATEGORY SUMMARY
 * ─────────────────────────────────────────────────────────────
 * Checked    extends Exception (not RuntimeException)
 *            Compiler enforces: catch or throws
 *            Use for: IO, DB, network — caller can recover
 *            Examples: IOException, SQLException, ParseException
 *
 * Unchecked  extends RuntimeException
 *            No compile enforcement
 *            Use for: programming bugs, invalid arguments
 *            Examples: NPE, AIOOBE, ClassCastException, IAE
 *
 * Error      extends Error
 *            JVM-level catastrophe — do NOT catch
 *            Examples: OutOfMemoryError, StackOverflowError
 * ─────────────────────────────────────────────────────────────
 *
 * DECISION GUIDE for custom exceptions:
 *   Is the caller expected to handle it meaningfully?
 *     YES → Checked (e.g., InsufficientFundsException)
 *     NO  → Unchecked (e.g., ValidationException for internal logic)
 *
 *   Is it a programming mistake?
 *     YES → Unchecked (IllegalArgumentException, IllegalStateException)
 */

// DON'T catch Error
// try { ... } catch (OutOfMemoryError e) { }  // pointless and dangerous

// Checked exception usage
void transfer(Account from, Account to, double amount)
        throws InsufficientFundsException {  // caller must handle
    from.debit(amount);
    to.credit(amount);
}`
    },
  ],
  keyTakeaways:[
    "Checked exceptions extend Exception (not RuntimeException) and require compile-time handling",
    "Unchecked exceptions extend RuntimeException — prevent them through defensive coding",
    "Errors extend Error — never catch them in application code",
    "Use checked for recoverable, external conditions; unchecked for internal programming errors",
    "Over-using checked exceptions bloats method signatures; over-using unchecked hides errors",
    "The throws clause is documentation as well as a compile-time contract",
  ],
  practiceQuestions:[
    mcq("cu-q1","Which of these is a checked exception?",["NullPointerException","ArrayIndexOutOfBoundsException","IOException","IllegalArgumentException"],2,"IOException (java.io) extends Exception directly and is checked."),
    mcq("cu-q2","What happens if a checked exception is not caught or declared?",["Runtime error","Warning only","Compile error","It is silently ignored"],2,"The Java compiler rejects code that doesn't handle or declare checked exceptions."),
    mcq("cu-q3","Which is the best scenario for a CHECKED custom exception?",["Null pointer in internal logic","Missing config file that the caller can provide an alternative for","Array out of bounds","Integer overflow"],1,"A missing config file is a recoverable external condition — the caller can prompt the user or use a default."),
    coding("cu-c1","Write a method that reads an integer from a String, using checked exception handling for IO and unchecked for validation.",
      `import java.io.*;\npublic class InputReader {\n    // readInt(BufferedReader) throws IOException for IO issues\n    // throws NumberFormatException (unchecked) for bad format\n    static int readInt(BufferedReader br) throws IOException {\n        // your code\n    }\n}`,
      `import java.io.*;\npublic class InputReader {\n    static int readInt(BufferedReader br) throws IOException {\n        String line = br.readLine();  // IOException is checked\n        if (line == null) throw new IllegalStateException("Stream ended unexpectedly");\n        return Integer.parseInt(line.trim()); // NumberFormatException (unchecked) propagates\n    }\n    public static void main(String[] args) throws IOException {\n        try (BufferedReader br = new BufferedReader(new StringReader("42"))) {\n            System.out.println(readInt(br)); // 42\n        }\n    }\n}`),
  ],
};

// ─── PACKAGES ────────────────────────────────────────────────────────────────

export const TOPIC_PKG_CREATING = {
  id:"pkg-creating", title:"Creating Packages", courseId:"java-core", section:"packages",
  prev:"checked-unchecked", next:"pkg-import",
  introduction:`A package is a namespace that groups related classes and interfaces, preventing name conflicts and providing access control. The package statement must be the very first non-comment line in a Java source file. Package names follow reverse-domain convention (com.company.project) and the directory structure must mirror the package hierarchy exactly.`,
  realWorldAnalogy:{
    title:"Real-World Analogy: Library Dewey Decimal System",
    body:`Packages are like library sections: 500s = Science, 520s = Astronomy, 523 = Specific celestial bodies.\nWithout sections, all 10,000 books pile on one table.\nWith packages, com.bank.accounts and com.bank.loans stay separate,\nand two different companies can both have a class named Account without conflict.`
  },
  conceptSteps:[
    { step:1, title:"Package Declaration and Naming Convention",
      explanation:`The package statement is first in the file. Naming uses lowercase reverse domain to guarantee global uniqueness. The default package (no statement) is fine for small experiments but should not be used in production code.`,
      code:`// File: src/com/company/banking/Account.java

package com.company.banking;   // ← MUST be the very first line

public class Account {
    private String id;
    private double balance;

    public Account(String id, double balance) {
        this.id = id;
        this.balance = balance;
    }

    public String getId()      { return id; }
    public double getBalance() { return balance; }

    @Override
    public String toString() {
        return String.format("Account[%s, %.2f]", id, balance);
    }
}

/*
 * Package naming conventions:
 *   com.company.module.submodule   — commercial
 *   org.nonprofit.project          — non-profit / open source
 *   edu.university.department      — academic
 *   All lowercase — no underscores, no hyphens
 */`
    },
    { step:2, title:"Directory Structure Mirrors Package",
      explanation:`The javac compiler and JVM require that the directory structure exactly matches the package hierarchy. Use javac -d to specify the output directory, which creates the package folders automatically.`,
      code:`/*
 * Source tree:
 *   src/
 *   └── com/
 *       └── company/
 *           └── banking/
 *               ├── Account.java
 *               ├── SavingsAccount.java
 *               └── utils/
 *                   └── InterestCalculator.java
 *
 * Compiling from project root:
 *   javac -d out src/com/company/banking/Account.java
 *   javac -d out src/com/company/banking/utils/InterestCalculator.java
 *
 * Running:
 *   java -cp out com.company.banking.Main
 *
 * The -d flag creates:
 *   out/
 *   └── com/
 *       └── company/
 *           └── banking/
 *               ├── Account.class
 *               └── utils/
 *                   └── InterestCalculator.class
 */`
    },
    { step:3, title:"Default Package and Sub-packages",
      explanation:`Classes with no package statement belong to the default (unnamed) package. Sub-packages are independent namespaces — com.bank is not a parent of com.bank.accounts in any language sense; it is purely a naming hierarchy.`,
      code:`// Default package — fine for single-file demos, avoid in projects
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello from default package");
    }
}

// Sub-packages are independent — no automatic relationship
// com.company.banking does NOT have access to
// package-private members of com.company

// Fully Qualified Name (FQN) — use when no import
com.company.banking.Account acc =
    new com.company.banking.Account("A001", 500.0);

// Same class name in two packages — resolve with FQN
java.util.Date utilDate = new java.util.Date();
java.sql.Date  sqlDate  = new java.sql.Date(System.currentTimeMillis());`
    },
  ],
  keyTakeaways:[
    "package statement must be the first non-comment line in a source file",
    "Package names are all-lowercase; use reverse domain (com.company.module)",
    "Directory structure must exactly mirror the package hierarchy",
    "Use javac -d <outdir> to auto-create the package directories during compilation",
    "Sub-packages (com.bank.accounts) are independent of their parent (com.bank) — no implicit visibility",
    "Default package is fine for demos but prohibited in libraries and production code",
  ],
  practiceQuestions:[
    mcq("pkgc-q1","Where must the package statement appear in a Java source file?",["After imports","After class declaration","As the first non-comment line","Anywhere before the class body"],2,"The package statement must be the very first non-comment, non-blank line."),
    mcq("pkgc-q2","What flag does javac use to place .class files into a package directory tree?",["--output","-classpath","-d","-src"],2,"javac -d <directory> instructs the compiler to create the package directory hierarchy under the given directory."),
    coding("pkgc-c1","Show the correct package declaration and directory path for a class 'OrderService' in package 'com.shop.service'.",
      `// Write the package declaration for OrderService\n// and show the expected file path relative to the source root\npublic class OrderService {\n    public void placeOrder(String item) {\n        System.out.println("Order placed: " + item);\n    }\n}`,
      `// File path: src/com/shop/service/OrderService.java\npackage com.shop.service;\n\npublic class OrderService {\n    public void placeOrder(String item) {\n        System.out.println("Order placed: " + item);\n    }\n}\n// Compile: javac -d out src/com/shop/service/OrderService.java\n// Run:     java -cp out com.shop.service.OrderService`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

export const TOPIC_PKG_IMPORT = {
  id:"pkg-import", title:"import and static import", courseId:"java-core", section:"packages",
  prev:"pkg-creating", next:"pkg-user-defined",
  introduction:`The import statement lets you use short class names instead of fully qualified names. Java automatically imports java.lang.*. Wildcard import (*) imports all top-level classes in a package but not sub-packages. Static import lets you use static members (methods, constants) without the class prefix — great for Math constants and test assertions.`,
  realWorldAnalogy:{
    title:"Real-World Analogy: Speed Dial",
    body:`A fully qualified name is like dialing the full international number: +1-415-555-0123.\nimport is adding it to your contacts as 'Alice'.\nWildcard import is saving every number from San Francisco into your phone.\nStatic import is assigning PI to the #1 speed-dial key — but overuse makes the code confusing.`
  },
  conceptSteps:[
    { step:1, title:"Single-class and Wildcard Import",
      explanation:`Single-class imports are explicit and preferred by style guides. Wildcard imports are lazy but do not slow compilation meaningfully — they don't import sub-packages, which surprises beginners.`,
      code:`// Single class import — explicit, preferred
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

// Wildcard import — imports ALL top-level classes in java.util
// Does NOT import java.util.concurrent.* or java.util.stream.*
import java.util.*;

public class ImportDemo {
    public static void main(String[] args) {
        List<String> list = new ArrayList<>();
        list.add("alpha");
        list.add("beta");

        HashMap<String, Integer> map = new HashMap<>();
        map.put("a", 1);

        System.out.println(list);
        System.out.println(map);
    }
}`
    },
    { step:2, title:"Import Collision Resolution with FQN",
      explanation:`When two packages contain a class with the same name (java.util.Date and java.sql.Date), import one and use the FQN for the other. The FQN always works — import is just a shortcut.`,
      code:`import java.util.Date;        // import one

public class DateConflict {
    public static void main(String[] args) {
        // Use short name for the imported one
        Date utilDate = new Date();
        System.out.println("Util: " + utilDate);

        // Use FQN for the other
        java.sql.Date sqlDate = new java.sql.Date(System.currentTimeMillis());
        System.out.println("SQL: " + sqlDate);

        // Another common collision: java.awt.List vs java.util.List
        // java.util.List is almost always the intended one
        java.util.List<String> names = new java.util.ArrayList<>();
    }
}`
    },
    { step:3, title:"Static Import",
      explanation:`Static import lets you use class static members without the class prefix. Use sparingly: great for Math constants, JUnit assertions, and DSL-style APIs. Overuse makes it unclear where a method/constant came from.`,
      code:`import static java.lang.Math.PI;
import static java.lang.Math.sqrt;
import static java.lang.Math.pow;

// JUnit 5 static imports (common in tests)
// import static org.junit.jupiter.api.Assertions.*;

public class StaticImportDemo {
    static double circleArea(double r) {
        return PI * r * r;         // instead of Math.PI
    }

    static double hypotenuse(double a, double b) {
        return sqrt(pow(a,2) + pow(b,2)); // instead of Math.sqrt(Math.pow...)
    }

    public static void main(String[] args) {
        System.out.printf("Area of r=5: %.4f%n", circleArea(5));
        System.out.printf("Hypotenuse(3,4): %.1f%n", hypotenuse(3, 4));
        // Area of r=5: 78.5398
        // Hypotenuse(3,4): 5.0
    }
}`
    },
  ],
  keyTakeaways:[
    "java.lang is automatically imported — no import needed for String, System, Math, etc.",
    "Wildcard import (*) does NOT import sub-packages — import java.util.* does not import java.util.stream.*",
    "Single-class imports are preferred over wildcard imports for clarity",
    "Name collision: import one class and use the FQN for the other",
    "Static import reduces verbosity for Math, assertions, and enum constants — but use judiciously",
    "Import statements have zero runtime cost — they are purely a compile-time shortcut",
  ],
  practiceQuestions:[
    mcq("pkgi-q1","Which package is automatically imported in every Java file?",["java.util","java.io","java.lang","java.net"],2,"java.lang contains String, System, Math, Object, etc. and is always auto-imported."),
    mcq("pkgi-q2","What does 'import java.util.*' include?",["All classes in java.util and its sub-packages","Only java.util.ArrayList","All classes in java.util only, not sub-packages","All java packages"],2,"Wildcard import covers only the named package's direct classes, not any sub-packages."),
    coding("pkgi-c1","Write code that uses static import for Collections.sort and Collections.unmodifiableList.",
      `// Use static import to call sort and unmodifiableList without 'Collections.' prefix\nimport java.util.*;\npublic class StaticDemo {\n    public static void main(String[] args) {\n        List<String> names = new ArrayList<>(Arrays.asList("Charlie","Alice","Bob"));\n        // sort and print, then make unmodifiable\n    }\n}`,
      `import java.util.*;\nimport static java.util.Collections.sort;\nimport static java.util.Collections.unmodifiableList;\npublic class StaticDemo {\n    public static void main(String[] args) {\n        List<String> names = new ArrayList<>(Arrays.asList("Charlie","Alice","Bob"));\n        sort(names);\n        System.out.println(names); // [Alice, Bob, Charlie]\n        List<String> locked = unmodifiableList(names);\n        System.out.println(locked);\n        // locked.add("Dave"); // throws UnsupportedOperationException\n    }\n}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

export const TOPIC_PKG_USER_DEFINED = {
  id:"pkg-user-defined", title:"User-Defined Packages & JAR Basics", courseId:"java-core", section:"packages",
  prev:"pkg-import", next:"access-modifiers",
  introduction:`Building real applications means organizing code into multi-level packages, compiling with classpath awareness, and distributing as JAR files. Java 9's module system (module-info.java) adds explicit dependency and encapsulation declarations on top of the classic package model. Understanding compile → package → distribute is the foundation of every Java project build tool (Maven, Gradle).`,
  realWorldAnalogy:{
    title:"Real-World Analogy: Building a Product for Shipping",
    body:`Packages   = factory departments (assembly, QA, shipping)\nCompiling  = manufacturing the components\nClasspath  = the factory's list of supplier warehouses it can draw from\nJAR        = the sealed shipping box that goes to the customer\nmodule-info = a customs declaration listing what's inside and what you need`
  },
  conceptSteps:[
    { step:1, title:"Multi-Level Package Structure",
      explanation:`Real projects group classes by layer (model, service, repository, util). The package statement in each file must exactly match its location in the directory tree.`,
      code:`/*
 * Project layout:
 *   src/
 *   ├── com/shop/model/Product.java       package com.shop.model;
 *   ├── com/shop/service/OrderService.java package com.shop.service;
 *   ├── com/shop/repository/OrderRepo.java package com.shop.repository;
 *   └── com/shop/util/PriceFormatter.java  package com.shop.util;
 */

// com/shop/model/Product.java
package com.shop.model;
public class Product {
    private String name;
    private double price;
    public Product(String name, double price) { this.name=name; this.price=price; }
    public String getName()  { return name; }
    public double getPrice() { return price; }
}

// com/shop/service/OrderService.java
package com.shop.service;

import com.shop.model.Product;       // cross-package import
import com.shop.util.PriceFormatter;

public class OrderService {
    public void checkout(Product p) {
        System.out.println("Ordering: " + p.getName() +
            " at " + PriceFormatter.format(p.getPrice()));
    }
}`
    },
    { step:2, title:"Compiling with -d and -cp",
      explanation:`-d sets the output directory (javac creates package folders). -cp (classpath) tells the compiler where to find compiled dependencies. For running: java -cp out com.shop.Main.`,
      code:`/*
 * Compile all sources — Windows (use ; for classpath separator)
 *   javac -d out src\\com\\shop\\model\\Product.java ^
 *               src\\com\\shop\\util\\PriceFormatter.java ^
 *               src\\com\\shop\\service\\OrderService.java ^
 *               src\\com\\shop\\Main.java
 *
 * Or compile all at once (src tree):
 *   javac -d out -sourcepath src src\\com\\shop\\Main.java
 *
 * Run:
 *   java -cp out com.shop.Main
 *
 * If you have external JARs (e.g., lib/gson.jar):
 *   javac -d out -cp lib/gson.jar src\\com\\shop\\Main.java
 *   java  -cp "out;lib/gson.jar" com.shop.Main
 */`
    },
    { step:3, title:"JAR Files and module-info.java (Java 9+)",
      explanation:`A JAR bundles all .class files into a single archive. The manifest specifies the entry point. module-info.java (Java 9+) declares what the module requires and what it exports — enabling the module system to enforce encapsulation at JVM level.`,
      code:`/*
 * Create a JAR:
 *   jar --create --file shop.jar --main-class com.shop.Main -C out .
 *
 * Run the JAR:
 *   java -jar shop.jar
 *
 * Inspect JAR contents:
 *   jar --list --file shop.jar
 */

// module-info.java — place in src/ root (Java 9+)
module com.shop {
    requires java.sql;             // depends on java.sql module
    exports com.shop.model;        // makes com.shop.model accessible to other modules
    exports com.shop.service;
    // com.shop.repository is NOT exported — internal implementation
}

/*
 * Benefits of modules:
 *   - Explicit dependencies (no classpath hell)
 *   - Strong encapsulation (unexported packages truly hidden)
 *   - Faster startup (JVM loads only needed modules)
 *   - jlink creates a minimal JRE with only required modules
 */`
    },
  ],
  keyTakeaways:[
    "Multi-level packages mirror real project layers: model, service, repository, util",
    "javac -d <outdir> creates the package directory structure automatically",
    "Use -cp (classpath) to point to compiled classes and external JARs",
    "jar --create --main-class bundles your application into a runnable JAR",
    "module-info.java (Java 9+) declares explicit requires and exports for strong encapsulation",
    "On Windows, classpath separator is semicolon (;); on Unix, colon (:)",
  ],
  practiceQuestions:[
    mcq("pkgu-q1","What does the jar command flag --main-class specify?",["The main source file","The fully qualified class containing main() as the entry point","The JAR output path","The classpath"],1,"--main-class sets the Main-Class attribute in the JAR manifest, making it runnable with java -jar."),
    mcq("pkgu-q2","In module-info.java, what does 'exports com.shop.model' mean?",["Copies classes to another directory","Makes com.shop.model classes accessible to other modules","Makes all packages public","Exports to a JAR"],1,"exports declares which packages other modules can access from this module."),
    coding("pkgu-c1","Show the minimal module-info.java for a module 'com.bank' that requires java.sql and exports com.bank.model and com.bank.service.",
      `// Write module-info.java for com.bank module`,
      `module com.bank {\n    requires java.sql;\n    exports com.bank.model;\n    exports com.bank.service;\n    // Internal packages like com.bank.repository are NOT exported\n}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

export const TOPIC_ACCESS_MODIFIERS = {
  id:"access-modifiers", title:"Access Modifiers", courseId:"java-core", section:"packages",
  prev:"pkg-user-defined", next:"autoboxing",
  introduction:`Access modifiers control which code can see and use a class, field, method, or constructor. Java has four levels: private, package-private (no keyword), protected, and public. They are the enforcement mechanism for encapsulation — ensuring that internal implementation details stay internal while the public API remains stable.`,
  realWorldAnalogy:{
    title:"Real-World Analogy: Building Access Levels",
    body:`private        = your desk drawer — only you can open it\npackage-private = the same office floor — anyone on your floor can access\nprotected      = the same company + branch offices (subclasses in other packages)\npublic         = a public lobby — anyone who walks in`
  },
  conceptSteps:[
    { step:1, title:"The Four Access Levels",
      explanation:`Each modifier expands the circle of accessibility. Prefer the narrowest level that satisfies your design — start with private and widen only as needed.`,
      code:`package com.example;

public class AccessDemo {

    private   int privateField   = 1;  // only this class
    int       packageField       = 2;  // this package
    protected int protectedField = 3;  // this package + subclasses anywhere
    public    int publicField    = 4;  // everywhere

    private void privateMethod()    { System.out.println("private");    }
    void        packageMethod()     { System.out.println("package");    }
    protected void protectedMethod(){ System.out.println("protected");  }
    public void publicMethod()      { System.out.println("public");     }
}

/*
 * ─────────────────────────────────────────────────────────────────────
 * Location              private  package  protected  public
 * ─────────────────────────────────────────────────────────────────────
 * Same class              yes      yes       yes       yes
 * Same package (other)    no       yes       yes       yes
 * Subclass (other pkg)    no       no        yes       yes
 * Unrelated class         no       no        no        yes
 * ─────────────────────────────────────────────────────────────────────
 */`
    },
    { step:2, title:"Practical Encapsulation Patterns",
      explanation:`Always make fields private. Expose them via public getters/setters (only when needed). Use protected for template-method hooks in inheritance hierarchies.`,
      code:`public class Employee {
    private String name;       // private — always
    private double salary;     // private — always
    private String department; // private — always

    public Employee(String name, double salary, String dept) {
        this.name   = validateName(name);
        this.salary = validateSalary(salary);
        this.department = dept;
    }

    // Getter — public read access
    public String getName()      { return name; }
    public double getSalary()    { return salary; }
    public String getDepartment(){ return department; }

    // Setter with validation — public write access with guard
    public void setSalary(double salary) {
        this.salary = validateSalary(salary);
    }

    // Private helper — implementation detail
    private double validateSalary(double s) {
        if (s < 0) throw new IllegalArgumentException("Salary cannot be negative");
        return s;
    }

    private String validateName(String n) {
        if (n == null || n.isBlank()) throw new IllegalArgumentException("Name required");
        return n.trim();
    }

    // Protected hook — subclasses can customise bonus calculation
    protected double calculateBonus() { return salary * 0.10; }
}`
    },
    { step:3, title:"Common Mistakes and Class-Level Access",
      explanation:`Top-level classes can only be public or package-private (no keyword). Inner classes can use all four modifiers. Misusing protected — making everything protected 'just in case' — breaks encapsulation without benefit.`,
      code:`// Top-level class: public or no modifier only
public class PublicClass  { }   // visible everywhere
class PackageClass        { }   // visible in package only
// private class X { }         // COMPILE ERROR for top-level

// Inner class can use all four
public class Outer {
    private class Inner  { }    // only Outer can create Inner
    protected class Hook { }    // Outer + subclasses of Outer
    public class API     { }    // anyone with access to Outer
}

// MISTAKE: protected field accessed incorrectly
package com.other;
import com.example.AccessDemo;

class NotASubclass {
    void test() {
        AccessDemo ad = new AccessDemo();
        // ad.protectedField = 10; // COMPILE ERROR — not a subclass!
    }
}

class IsASubclass extends AccessDemo {
    void test() {
        protectedField = 10;      // OK — subclass access
        // packageField  = 20;    // COMPILE ERROR — different package
    }
}`
    },
  ],
  keyTakeaways:[
    "Four levels: private < package-private < protected < public",
    "Default (no keyword) = package-private: accessible to all classes in the same package",
    "protected = package-private + accessible to subclasses in any package (via inheritance)",
    "Always make fields private; expose via getters/setters with validation when needed",
    "Top-level classes can only be public or package-private",
    "Start with private and widen only when a design requirement demands it",
  ],
  practiceQuestions:[
    mcq("am-q1","What is the access level when no modifier keyword is specified?",["private","protected","public","package-private"],3,"No keyword means package-private: accessible to all classes in the same package."),
    mcq("am-q2","A protected member in package A is accessed from a class in package B. When is this allowed?",["Always","Only when imported","Only when the class in B is a subclass of the class in A","Never"],2,"protected allows access from subclasses in any package, but not from unrelated classes in other packages."),
    mcq("am-q3","Which is the most restrictive access modifier?",["protected","public","private","package-private"],2,"private restricts access to the declaring class only."),
    coding("am-c1","Create a Circle class with a private radius, a public getter, and a protected area() method.",
      `public class Circle {\n    // private radius field\n    // constructor\n    // public getRadius()\n    // protected area()\n}\npublic class Test {\n    public static void main(String[] args) {\n        Circle c = new Circle(5);\n        System.out.println(c.getRadius()); // 5\n    }\n}`,
      `public class Circle {\n    private double radius;\n    public Circle(double radius) {\n        if (radius <= 0) throw new IllegalArgumentException("Radius must be positive");\n        this.radius = radius;\n    }\n    public double getRadius() { return radius; }\n    protected double area()   { return Math.PI * radius * radius; }\n}\npublic class Test {\n    public static void main(String[] args) {\n        Circle c = new Circle(5);\n        System.out.println(c.getRadius()); // 5.0\n    }\n}`),
  ],
};

// ─── WRAPPER CLASSES ─────────────────────────────────────────────────────────

export const TOPIC_AUTOBOXING = {
  id:"autoboxing", title:"Autoboxing & Unboxing", courseId:"java-core", section:"wrapper-classes",
  prev:"access-modifiers", next:"wrapper-methods",
  introduction:`Java's eight primitive types (int, long, double, boolean, etc.) each have a corresponding wrapper class in java.lang (Integer, Long, Double, Boolean, etc.). Autoboxing is the automatic compiler-driven conversion from primitive to wrapper. Unboxing is the reverse. This lets primitives work in collections, generics, and null-aware contexts — but it carries performance and NullPointerException traps.`,
  realWorldAnalogy:{
    title:"Real-World Analogy: Gift Wrapping",
    body:`Autoboxing  = automatically wrapping a raw gift (int) in a gift box (Integer) before sending\nUnboxing    = tearing off the wrapping to use the raw item\nInteger cache = a warehouse of pre-wrapped boxes -128 to 127 — the warehouse hands you the same box every time, so == comparisons work for small numbers but NOT for large ones (you get a new box)`
  },
  conceptSteps:[
    { step:1, title:"Autoboxing and Unboxing in Action",
      explanation:`The compiler silently inserts Integer.valueOf() calls (autoboxing) and intValue() calls (unboxing). This happens with assignments, method calls, and collection operations.`,
      code:`import java.util.ArrayList;
import java.util.List;

// Autoboxing — int → Integer (compiler inserts Integer.valueOf(42))
Integer boxed = 42;
int primitive = 100;
List<Integer> list = new ArrayList<>();
list.add(primitive);   // autoboxed: list.add(Integer.valueOf(100))

// Unboxing — Integer → int (compiler inserts boxed.intValue())
int sum = 0;
for (Integer val : list) {
    sum += val;           // unboxed: sum += val.intValue()
}
System.out.println("Sum: " + sum);  // 100

// Mixed arithmetic triggers unboxing
Integer a = 10, b = 20;
int result = a + b;       // both unboxed, then added
System.out.println(result); // 30`
    },
    { step:2, title:"Integer Cache and the == Trap",
      explanation:`Integer.valueOf() caches instances for values -128 to 127. Two Integer references to cached values share the same object, so == returns true. For values outside this range, new objects are created, and == returns false. Always use .equals() to compare wrapper values.`,
      code:`// Integer cache range: -128 to 127
Integer x = 127;
Integer y = 127;
System.out.println(x == y);      // true  — same cached object
System.out.println(x.equals(y)); // true

Integer p = 128;
Integer q = 128;
System.out.println(p == q);      // false — different objects!
System.out.println(p.equals(q)); // true  — always use equals()

// Why? Integer.valueOf source (simplified):
// if (value >= -128 && value <= 127) return cache[value + 128];
// return new Integer(value);

// Golden rule: NEVER use == to compare wrapper objects
// Always use .equals() or compareTo()`
    },
    { step:3, title:"NullPointerException on Unboxing and Performance",
      explanation:`Unboxing a null wrapper throws NullPointerException — a subtle bug when wrappers come from collections or nullable fields. Repeated autoboxing in tight loops creates many short-lived objects; use primitives inside loops.`,
      code:`// NPE on null unboxing
Integer nullInt = null;
// int n = nullInt;  // NullPointerException: unboxing null!

// Safe pattern: null check before unboxing
static int safeUnbox(Integer val) {
    return val != null ? val : 0;
}

// Performance: avoid autoboxing in tight loops
// BAD — creates 1,000,000 Integer objects
Long sumBad = 0L;
for (long i = 0; i < 1_000_000; i++) {
    sumBad += i;   // sumBad unboxed, added, re-boxed every iteration
}

// GOOD — use primitive
long sumGood = 0L;
for (long i = 0; i < 1_000_000; i++) {
    sumGood += i;  // no boxing
}

// Collections require wrappers — no choice
List<Integer> nums = new ArrayList<>();
nums.add(1);  // autoboxed
nums.add(2);
int total = nums.stream().mapToInt(Integer::intValue).sum(); // unbox in stream`
    },
  ],
  keyTakeaways:[
    "Autoboxing: int → Integer (compiler inserts Integer.valueOf())",
    "Unboxing: Integer → int (compiler inserts intValue())",
    "Integer caches values -128 to 127 — == works in that range, not outside it",
    "Always use .equals() (never ==) to compare wrapper object values",
    "Unboxing null throws NullPointerException — always null-check before unboxing",
    "Avoid autoboxing in performance-critical loops; prefer primitives where possible",
  ],
  practiceQuestions:[
    mcq("ab-q1","What happens when you unbox a null Integer?",["Returns 0","Returns Integer.MIN_VALUE","Throws NullPointerException","Throws ClassCastException"],2,"Unboxing null (null.intValue()) throws NullPointerException."),
    mcq("ab-q2","Which range of Integer values are guaranteed to return the same cached object?",["-256 to 255","-128 to 127","0 to 127","All int values"],1,"The JVM specification mandates caching Integer values from -128 to 127."),
    mcq("ab-q3","Integer a=200; Integer b=200; System.out.println(a==b) prints?",["true","false","Compile error","NullPointerException"],1,"200 is outside the cache range, so a and b are different objects; == compares references."),
    coding("ab-c1","Write a method that sums a List<Integer>, safely handling null elements in the list.",
      `import java.util.List;\npublic class NullSafeSum {\n    static int sum(List<Integer> list) {\n        // handle null elements\n    }\n    public static void main(String[] args) {\n        System.out.println(sum(List.of(1,2,3)));  // 6\n    }\n}`,
      `import java.util.*;\npublic class NullSafeSum {\n    static int sum(List<Integer> list) {\n        int total = 0;\n        for (Integer val : list) {\n            if (val != null) total += val;  // safe unboxing\n        }\n        return total;\n    }\n    public static void main(String[] args) {\n        List<Integer> withNulls = new ArrayList<>(Arrays.asList(1, null, 3, null, 5));\n        System.out.println(sum(withNulls)); // 9\n        System.out.println(sum(List.of(1,2,3))); // 6\n    }\n}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

export const TOPIC_WRAPPER_METHODS = {
  id:"wrapper-methods", title:"Wrapper Class Methods", courseId:"java-core", section:"wrapper-classes",
  prev:"autoboxing", next:"coll-list",
  introduction:`Wrapper classes are more than boxes for primitives — they come with a rich set of static and instance methods for parsing, converting, comparing, and inspecting values. Integer, Double, Character, and Boolean each provide utility methods that you use constantly: parseInt, valueOf, compareTo, toBinaryString, isDigit, isNaN, and many more.`,
  realWorldAnalogy:{
    title:"Real-World Analogy: Currency Notes with Built-in Converters",
    body:`A plain int is like an unmarked coin — just a value.\nInteger is like a banknote with built-in tools: it can tell you its denomination (MAX_VALUE), convert itself to another currency (toBinaryString), compare itself to another note (compareTo), and validate itself (isNaN for Double).`
  },
  conceptSteps:[
    { step:1, title:"Integer Methods: Parsing, Converting, Comparing",
      explanation:`parseInt parses a String to primitive int. valueOf returns a cached Integer. toString converts back. compareTo provides natural ordering. The radix variants (toBinaryString, toHexString, toOctalString) are commonly used in interview questions and bit manipulation tasks.`,
      code:`// Parsing
int a = Integer.parseInt("42");          // 42
int b = Integer.parseInt("1101", 2);     // 13 — binary to int
int c = Integer.parseInt("FF", 16);      // 255 — hex to int

// valueOf — returns cached Integer
Integer x = Integer.valueOf(42);         // may return cached object
Integer y = Integer.valueOf("100");      // parses and boxes

// Conversion to other bases
System.out.println(Integer.toBinaryString(26)); // "11010"
System.out.println(Integer.toHexString(255));   // "ff"
System.out.println(Integer.toOctalString(8));   // "10"

// Constants
System.out.println(Integer.MAX_VALUE);  // 2147483647
System.out.println(Integer.MIN_VALUE);  // -2147483648
System.out.println(Integer.SIZE);       // 32  (bits)
System.out.println(Integer.BYTES);      // 4   (bytes)

// Comparison and arithmetic utilities
System.out.println(Integer.compare(5, 10));    // negative (5 < 10)
System.out.println(Integer.max(5, 10));        // 10
System.out.println(Integer.min(5, 10));        // 5
System.out.println(Integer.sum(5, 10));        // 15
System.out.println(Integer.bitCount(7));       // 3 (bits set in 0111)`
    },
    { step:2, title:"Double and Boolean Methods",
      explanation:`Double adds isNaN and isInfinite guards — critical before any division-derived value is used. Boolean.parseBoolean is case-insensitive and returns false for anything other than "true".`,
      code:`// Double parsing and constants
double d = Double.parseDouble("3.14");
System.out.println(d);                          // 3.14

System.out.println(Double.MAX_VALUE);           // 1.7976931348623157E308
System.out.println(Double.MIN_VALUE);           // 4.9E-324 (smallest positive)
System.out.println(Double.POSITIVE_INFINITY);   // Infinity
System.out.println(Double.NaN);                 // NaN

// NaN and Infinity guards
double result = 0.0 / 0.0;
System.out.println(Double.isNaN(result));       // true
System.out.println(result == result);           // false! (NaN != NaN)

double inf = 1.0 / 0.0;
System.out.println(Double.isInfinite(inf));     // true

// Safe computation
static double safeSqrt(double v) {
    if (v < 0) return Double.NaN;
    double result = Math.sqrt(v);
    return Double.isNaN(result) ? 0.0 : result;
}

// Boolean
boolean t = Boolean.parseBoolean("true");   // true
boolean f = Boolean.parseBoolean("FALSE");  // false (case-insensitive)
boolean x = Boolean.parseBoolean("yes");    // false (only "true" maps to true)`
    },
    { step:3, title:"Character Methods",
      explanation:`Character is a utility class for working with individual chars. isLetter, isDigit, isWhitespace, toUpperCase, toLowerCase are the workhorses for input validation and text processing without regex.`,
      code:`char ch;

// Classification methods
ch = 'A';
System.out.println(Character.isLetter(ch));      // true
System.out.println(Character.isDigit(ch));       // false
System.out.println(Character.isUpperCase(ch));   // true
System.out.println(Character.isLowerCase(ch));   // false
System.out.println(Character.isAlphabetic(ch));  // true

ch = '7';
System.out.println(Character.isDigit(ch));       // true
System.out.println(Character.getNumericValue(ch)); // 7

ch = ' ';
System.out.println(Character.isWhitespace(ch));  // true
System.out.println(Character.isSpaceChar(ch));   // true

// Conversion
System.out.println(Character.toUpperCase('a'));  // A
System.out.println(Character.toLowerCase('Z'));  // z
System.out.println(Character.toString('x'));     // "x"

// Practical: count vowels in a string
static int countVowels(String s) {
    int count = 0;
    for (char c : s.toCharArray()) {
        char lower = Character.toLowerCase(c);
        if ("aeiou".indexOf(lower) >= 0) count++;
    }
    return count;
}
System.out.println(countVowels("Hello World")); // 3`
    },
  ],
  keyTakeaways:[
    "Integer.parseInt(String) → primitive int; Integer.valueOf(String) → Integer object",
    "Use Integer.MAX_VALUE / MIN_VALUE for boundary checks and initialization (e.g., max-finding algorithms)",
    "toBinaryString / toHexString / toOctalString convert int to string in any base",
    "Always guard Double results with Double.isNaN() and Double.isInfinite() before use",
    "NaN != NaN in Java — the only value not equal to itself; always use Double.isNaN()",
    "Character utility methods (isLetter, isDigit, toUpperCase) avoid regex for simple char validation",
  ],
  practiceQuestions:[
    mcq("wm-q1","What does Integer.parseInt(\"1010\", 2) return?",["1010","10","8","2"],1,"Parses '1010' as binary: 1*8 + 0*4 + 1*2 + 0*1 = 10."),
    mcq("wm-q2","Which method correctly checks if a double is NaN?",["value == Double.NaN","value != value","Double.isNaN(value)","Both B and C"],3,"NaN != NaN by IEEE spec; Double.isNaN() is the clean API, but value != value also works."),
    mcq("wm-q3","Boolean.parseBoolean(\"YES\") returns?",["true","false","throws exception","null"],1,"Only the string \"true\" (case-insensitive) returns true; anything else returns false."),
    coding("wm-c1","Write a method that takes a String and returns a stats map: digit count, letter count, and whitespace count using Character methods.",
      `import java.util.Map;\npublic class CharStats {\n    static Map<String,Integer> stats(String s) {\n        // use Character.isDigit, isLetter, isWhitespace\n    }\n    public static void main(String[] args) {\n        System.out.println(stats("Hello World 123!"));\n        // {digits=3, letters=10, whitespace=2}\n    }\n}`,
      `import java.util.*;\npublic class CharStats {\n    static Map<String,Integer> stats(String s) {\n        int digits = 0, letters = 0, whitespace = 0;\n        for (char c : s.toCharArray()) {\n            if      (Character.isDigit(c))      digits++;\n            else if (Character.isLetter(c))     letters++;\n            else if (Character.isWhitespace(c)) whitespace++;\n        }\n        Map<String,Integer> map = new LinkedHashMap<>();\n        map.put("digits",     digits);\n        map.put("letters",    letters);\n        map.put("whitespace", whitespace);\n        return map;\n    }\n    public static void main(String[] args) {\n        System.out.println(stats("Hello World 123!"));\n        // {digits=3, letters=10, whitespace=2}\n    }\n}`),
  ],
};

// ─── EXPORT ──────────────────────────────────────────────────────────────────

export const CORE_JAVA_PART3 = {
  "java-core::arrays::arr-1d":                    TOPIC_ARR_1D,
  "java-core::arrays::arr-2d":                    TOPIC_ARR_2D,
  "java-core::arrays::arr-utility":               TOPIC_ARR_UTILITY,
  "java-core::exceptions::exc-hierarchy":          TOPIC_EXC_HIERARCHY,
  "java-core::exceptions::try-catch-finally":      TOPIC_TRY_CATCH_FINALLY,
  "java-core::exceptions::throw-throws":           TOPIC_THROW_THROWS,
  "java-core::exceptions::custom-exceptions":      TOPIC_CUSTOM_EXCEPTIONS,
  "java-core::exceptions::checked-unchecked":      TOPIC_CHECKED_UNCHECKED,
  "java-core::packages::pkg-creating":             TOPIC_PKG_CREATING,
  "java-core::packages::pkg-import":               TOPIC_PKG_IMPORT,
  "java-core::packages::pkg-user-defined":         TOPIC_PKG_USER_DEFINED,
  "java-core::packages::access-modifiers":         TOPIC_ACCESS_MODIFIERS,
  "java-core::wrapper-classes::autoboxing":        TOPIC_AUTOBOXING,
  "java-core::wrapper-classes::wrapper-methods":   TOPIC_WRAPPER_METHODS,
};
