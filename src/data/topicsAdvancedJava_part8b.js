// topicsAdvancedJava_part8b.js — Advanced Java: Advanced Features
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─── 1. Reflection API ───────────────────────────────────────────────────────
const TOPIC_REFLECTION = {
  id: "reflection",
  title: "Reflection API",
  courseId: "java-advanced",
  section: "adv-features",
  prev: "json-processing",
  next: "annotations-adv",
  introduction:
    "Java Reflection lets you inspect and manipulate classes, methods, and fields at runtime—without knowing them at compile time. Frameworks like Spring and Hibernate rely heavily on Reflection for dependency injection and ORM mapping. It is powerful but carries a performance cost compared to direct method calls.",
  realWorldAnalogy: {
    title: "X-Ray Machine",
    body:
      "Reflection is like an X-ray machine for your code. Just as an X-ray reveals internal bone structure without surgery, Reflection lets you look inside a class—reading its fields, methods, and constructors—without having access to the source code at compile time.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Loading a Class at Runtime",
      explanation:
        "Class.forName(\"fully.qualified.ClassName\") loads a class dynamically and returns its Class object. You can then call getMethods(), getDeclaredFields(), and similar introspection methods on it. This is the entry point for almost all Reflection-based code.",
      code: `Class<?> clazz = Class.forName("java.util.ArrayList");
System.out.println(clazz.getName());       // java.util.ArrayList
System.out.println(clazz.getSuperclass()); // class java.util.AbstractList

// List all declared methods
for (var m : clazz.getDeclaredMethods()) {
    System.out.println(m.getName());
}`,
    },
    {
      step: 2,
      title: "Accessing Fields and Invoking Methods",
      explanation:
        "getDeclaredField() retrieves a private field; calling setAccessible(true) bypasses the access check. Method.invoke(instance, args) calls a method dynamically, which is how frameworks inject dependencies or call lifecycle callbacks.",
      code: `import java.lang.reflect.*;

class Person { private String name = "Alice"; }

Person p = new Person();
Field f = Person.class.getDeclaredField("name");
f.setAccessible(true);
System.out.println(f.get(p)); // Alice

Method m = String.class.getMethod("toUpperCase");
String result = (String) m.invoke("hello"); // HELLO`,
    },
    {
      step: 3,
      title: "Use Cases and Performance Cost",
      explanation:
        "Reflection powers serialization libraries, dependency injection containers, and test frameworks. However, it bypasses JIT optimizations and incurs overhead from security checks. Prefer caching Method/Field objects and avoid Reflection in tight loops.",
      code: `// Cache reflected method to reduce repeated lookup cost
import java.lang.reflect.Method;

class ReflectionCache {
    private static final Method TO_UPPER;
    static {
        try {
            TO_UPPER = String.class.getMethod("toUpperCase");
        } catch (NoSuchMethodException e) {
            throw new ExceptionInInitializerError(e);
        }
    }

    static String upper(String s) throws Exception {
        return (String) TO_UPPER.invoke(s);
    }
}`,
    },
  ],
  keyTakeaways: [
    "Class.forName() dynamically loads a class at runtime.",
    "getDeclaredMethods() and getDeclaredFields() expose all members, including private ones.",
    "setAccessible(true) bypasses Java access control for fields and methods.",
    "Method.invoke() calls a method dynamically on any object instance.",
    "Frameworks like Spring and Hibernate are built on Reflection for IoC and ORM.",
    "Cache reflected Method/Field objects to reduce runtime overhead.",
  ],
  practiceQuestions: [
    mcq(
      "refl-mcq-1",
      "Which method makes a private field accessible via Reflection?",
      ["field.setPublic(true)", "field.setAccessible(true)", "field.open()", "field.override(true)"],
      1,
      "setAccessible(true) on a Field, Method, or Constructor suppresses Java access checks."
    ),
    mcq(
      "refl-mcq-2",
      "What is the primary performance concern with Reflection?",
      [
        "It increases compile time",
        "It prevents garbage collection",
        "It bypasses JIT optimizations and has overhead from access checks",
        "It locks threads during introspection",
      ],
      2,
      "Reflection bypasses JIT inline optimizations and performs additional security checks, making it slower than direct calls."
    ),
    coding(
      "refl-coding-1",
      "Use Reflection to print all declared method names of the String class.",
      `import java.lang.reflect.*;

public class ReflectDemo {
    public static void main(String[] args) throws Exception {
        // TODO: load String.class and print each declared method name
    }
}`,
      `import java.lang.reflect.*;

public class ReflectDemo {
    public static void main(String[] args) throws Exception {
        Class<?> clazz = String.class;
        for (Method m : clazz.getDeclaredMethods()) {
            System.out.println(m.getName());
        }
    }
}`
    ),
  ],
};

// ─── 2. Annotations (Advanced) ───────────────────────────────────────────────
const TOPIC_ANNOTATIONS_ADV = {
  id: "annotations-adv",
  title: "Annotations (Advanced)",
  courseId: "java-advanced",
  section: "adv-features",
  prev: "reflection",
  next: "serialization-adv",
  introduction:
    "Annotations are metadata markers attached to code elements. Beyond built-in annotations like @Override, Java lets you define custom annotations, control their retention and target, and read them at runtime via Reflection. Annotation processors can also generate code at compile time, as seen in libraries like Lombok and MapStruct.",
  realWorldAnalogy: {
    title: "Sticky Labels on File Folders",
    body:
      "A custom annotation is like a sticky label you design yourself—say, a red 'URGENT' label. You decide what shape and color (retention/target), then stick it on any folder (class/method). Anyone reading the folder later can spot the label and act accordingly, just as runtime code reads annotations via Reflection.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating a Custom Annotation",
      explanation:
        "@interface declares a custom annotation. @Retention controls whether the annotation is available at runtime (RUNTIME), compile time only (SOURCE), or in bytecode (CLASS). @Target restricts which code elements the annotation can be placed on.",
      code: `import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface Timed {
    String value() default "ms"; // optional element with default
}

class Service {
    @Timed("ns")
    public void process() { /* ... */ }
}`,
    },
    {
      step: 2,
      title: "Reading Annotations via Reflection",
      explanation:
        "At runtime, isAnnotationPresent() checks whether an annotation exists, and getAnnotation() retrieves it with its element values. This is how frameworks detect @Transactional, @Autowired, or custom annotations and respond appropriately.",
      code: `import java.lang.reflect.*;

for (Method m : Service.class.getDeclaredMethods()) {
    if (m.isAnnotationPresent(Timed.class)) {
        Timed t = m.getAnnotation(Timed.class);
        System.out.println(m.getName() + " timed in " + t.value());
        // process() timed in ns
    }
}`,
    },
    {
      step: 3,
      title: "Annotation Processors",
      explanation:
        "Annotation processors run during javac compilation. They implement javax.annotation.processing.Processor and can read SOURCE-retained annotations to generate new source files or validate code. Lombok uses this to generate getters, setters, and constructors.",
      code: `// Compile-time annotation (SOURCE retention)
@Retention(RetentionPolicy.SOURCE)
@Target(ElementType.TYPE)
public @interface GenerateBuilder { }

// Processor (sketch — full impl requires AbstractProcessor boilerplate)
// @SupportedAnnotationTypes("com.example.GenerateBuilder")
// public class BuilderProcessor extends AbstractProcessor {
//     @Override
//     public boolean process(Set<? extends TypeElement> annotations,
//                            RoundEnvironment roundEnv) {
//         // generate Builder class source file
//         return true;
//     }
// }`,
    },
  ],
  keyTakeaways: [
    "@interface keyword defines a custom annotation type.",
    "@Retention(RUNTIME) is required for annotations readable via Reflection.",
    "@Target limits which element types (METHOD, FIELD, TYPE, etc.) may be annotated.",
    "Annotation elements can have default values declared with default.",
    "isAnnotationPresent() and getAnnotation() read annotations at runtime.",
    "Annotation processors run at compile time and can generate or validate source code.",
  ],
  practiceQuestions: [
    mcq(
      "ann-mcq-1",
      "Which @Retention policy is needed to read an annotation at runtime?",
      ["RetentionPolicy.SOURCE", "RetentionPolicy.CLASS", "RetentionPolicy.RUNTIME", "RetentionPolicy.COMPILE"],
      2,
      "Only RetentionPolicy.RUNTIME keeps the annotation available in the JVM for Reflection-based reading."
    ),
    mcq(
      "ann-mcq-2",
      "What does @Target(ElementType.FIELD) restrict?",
      [
        "The annotation can only appear on static fields",
        "The annotation can only be applied to class fields",
        "The annotation is only processed at field access time",
        "The annotation applies to both fields and parameters",
      ],
      1,
      "@Target(ElementType.FIELD) means the annotation can only be placed on instance or static field declarations."
    ),
    coding(
      "ann-coding-1",
      "Define a @NonEmpty annotation (RUNTIME, target FIELD) and write code that reads it from a class field using Reflection.",
      `import java.lang.annotation.*;
import java.lang.reflect.*;

// TODO: declare @NonEmpty annotation

class FormData {
    // @NonEmpty
    String username = "";
}

public class AnnotationDemo {
    public static void main(String[] args) throws Exception {
        // TODO: check if username field has @NonEmpty
    }
}`,
      `import java.lang.annotation.*;
import java.lang.reflect.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.FIELD)
@interface NonEmpty {}

class FormData {
    @NonEmpty
    String username = "";
}

public class AnnotationDemo {
    public static void main(String[] args) throws Exception {
        for (Field f : FormData.class.getDeclaredFields()) {
            if (f.isAnnotationPresent(NonEmpty.class)) {
                System.out.println(f.getName() + " must not be empty");
            }
        }
    }
}`
    ),
  ],
};

// ─── 3. Serialization ────────────────────────────────────────────────────────
const TOPIC_SERIALIZATION_ADV = {
  id: "serialization-adv",
  title: "Serialization",
  courseId: "java-advanced",
  section: "adv-features",
  prev: "annotations-adv",
  next: "deserialization-adv",
  introduction:
    "Java Serialization converts an object graph into a byte stream so it can be persisted to disk or sent over a network. A class opts in by implementing java.io.Serializable. The ObjectOutputStream handles writing, while serialVersionUID ensures version compatibility across deserializations.",
  realWorldAnalogy: {
    title: "Freeze-Drying Food",
    body:
      "Serialization is like freeze-drying a meal: you take a fully prepared dish (object), remove the water (live references), and compress it into a lightweight packet (byte stream) that can be stored or shipped anywhere. Later, adding water (deserializing) restores the original meal.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Implementing Serializable",
      explanation:
        "Implementing java.io.Serializable is a marker interface—no methods required. Java then knows to include the class in the serialization mechanism. All non-transient, non-static fields are written to the stream automatically.",
      code: `import java.io.Serializable;

public class User implements Serializable {
    private static final long serialVersionUID = 1L;
    private String name;
    private int age;
    private transient String sessionToken; // NOT serialized

    public User(String name, int age, String token) {
        this.name = name;
        this.age = age;
        this.sessionToken = token;
    }
}`,
    },
    {
      step: 2,
      title: "Writing with ObjectOutputStream",
      explanation:
        "Wrap a FileOutputStream in an ObjectOutputStream, then call writeObject(). The stream records the class descriptor and all serializable fields. Close the stream to flush buffered data to the file.",
      code: `import java.io.*;

User u = new User("Alice", 30, "tok-abc");

try (ObjectOutputStream oos =
        new ObjectOutputStream(new FileOutputStream("user.ser"))) {
    oos.writeObject(u);
    System.out.println("Serialized successfully");
}`,
    },
    {
      step: 3,
      title: "serialVersionUID and transient",
      explanation:
        "serialVersionUID is a version stamp embedded in the stream. If the class changes without updating this UID, deserialization throws InvalidClassException. Mark sensitive or non-serializable fields transient to exclude them from the stream.",
      code: `// Good practice: always declare serialVersionUID explicitly
public class Config implements Serializable {
    private static final long serialVersionUID = 42L;

    private String host;
    private int port;
    private transient char[] password; // excluded from stream

    // If you add a new field later, increment serialVersionUID
    // private String region; // new field in v2
}`,
    },
  ],
  keyTakeaways: [
    "Implement java.io.Serializable to enable object serialization.",
    "ObjectOutputStream.writeObject() converts an object to a byte stream.",
    "Declare serialVersionUID explicitly to control version compatibility.",
    "transient fields are excluded from the serialized byte stream.",
    "static fields are not serialized—they belong to the class, not the instance.",
    "All objects in the object graph must also be Serializable or transient.",
  ],
  practiceQuestions: [
    mcq(
      "ser-mcq-1",
      "What happens if serialVersionUID in the class does not match the one in the byte stream during deserialization?",
      [
        "The field is silently ignored",
        "A NullPointerException is thrown",
        "An InvalidClassException is thrown",
        "The JVM updates the UID automatically",
      ],
      2,
      "Mismatched serialVersionUID causes java.io.InvalidClassException during deserialization."
    ),
    mcq(
      "ser-mcq-2",
      "Which keyword excludes a field from Java serialization?",
      ["volatile", "transient", "static", "final"],
      1,
      "The transient keyword tells ObjectOutputStream to skip that field when writing the object."
    ),
    coding(
      "ser-coding-1",
      "Serialize a simple Product(name, price) object to a file called product.ser.",
      `import java.io.*;

class Product implements Serializable {
    // TODO: add serialVersionUID, name (String), price (double)
}

public class SerializeDemo {
    public static void main(String[] args) throws Exception {
        // TODO: create Product and serialize to product.ser
    }
}`,
      `import java.io.*;

class Product implements Serializable {
    private static final long serialVersionUID = 1L;
    String name;
    double price;
    Product(String name, double price) {
        this.name = name;
        this.price = price;
    }
}

public class SerializeDemo {
    public static void main(String[] args) throws Exception {
        Product p = new Product("Widget", 9.99);
        try (ObjectOutputStream oos =
                new ObjectOutputStream(new FileOutputStream("product.ser"))) {
            oos.writeObject(p);
            System.out.println("Serialized: " + p.name);
        }
    }
}`
    ),
  ],
};

// ─── 4. Deserialization ──────────────────────────────────────────────────────
const TOPIC_DESERIALIZATION_ADV = {
  id: "deserialization-adv",
  title: "Deserialization",
  courseId: "java-advanced",
  section: "adv-features",
  prev: "serialization-adv",
  next: "networking",
  introduction:
    "Deserialization reconstructs a Java object from a byte stream previously created by serialization. While convenient, it is one of Java's most dangerous features: untrusted byte streams can trigger arbitrary code execution. Understanding class evolution and defensive readObject() overrides is essential for safe usage.",
  realWorldAnalogy: {
    title: "Rehydrating Freeze-Dried Food",
    body:
      "Deserialization is like rehydrating freeze-dried food: you add water back to the packet and expect the original meal. But if the packet came from an untrusted source or its contents were tampered with, you might end up with something harmful. Always verify the source before consuming.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Reading with ObjectInputStream",
      explanation:
        "Wrap a FileInputStream in an ObjectInputStream and call readObject(). Cast the result to the expected class. The JVM verifies the serialVersionUID matches before reconstructing the object.",
      code: `import java.io.*;

try (ObjectInputStream ois =
        new ObjectInputStream(new FileInputStream("product.ser"))) {
    Product p = (Product) ois.readObject();
    System.out.println(p.name + " $" + p.price);
}`,
    },
    {
      step: 2,
      title: "Class Evolution and Adding Fields",
      explanation:
        "If you keep the same serialVersionUID, new fields added to a class default to null/0 when reading older streams—Java tolerates added fields gracefully. Removing or renaming fields that exist in stored streams will cause InvalidClassException unless the UID is unchanged and you accept null for missing data.",
      code: `// v1: serialVersionUID = 1L, fields: name, price
// v2: same UID, added field: category (String)
class Product implements Serializable {
    private static final long serialVersionUID = 1L;
    String name;
    double price;
    String category = "General"; // new — will be "General" after reading old stream
}
// Reading a v1 stream with v2 class:
// category will be null (then you can apply the default in readObject)`,
    },
    {
      step: 3,
      title: "Deserialization Vulnerabilities and readObject Override",
      explanation:
        "Deserializing untrusted data can execute gadget chains and achieve remote code execution. Override readObject() to validate invariants after the stream is read. Better yet, avoid Java serialization for untrusted input; prefer JSON/protobuf with explicit parsing.",
      code: `import java.io.*;

class SafeProduct implements Serializable {
    private static final long serialVersionUID = 1L;
    private String name;
    private double price;

    private void readObject(ObjectInputStream ois)
            throws IOException, ClassNotFoundException {
        ois.defaultReadObject(); // restore fields
        if (price < 0) throw new InvalidObjectException("Negative price");
        if (name == null || name.isBlank())
            throw new InvalidObjectException("Name required");
    }
}`,
    },
  ],
  keyTakeaways: [
    "ObjectInputStream.readObject() reconstructs an object from a byte stream.",
    "Cast readObject() result to the expected type; ClassCastException indicates type mismatch.",
    "New fields added with unchanged serialVersionUID default to null/0 when reading old streams.",
    "Removing or reordering fields with the same UID can cause InvalidClassException.",
    "Deserializing untrusted data is a critical security risk—validate or avoid it.",
    "Override readObject() to validate invariants and prevent malformed object states.",
  ],
  practiceQuestions: [
    mcq(
      "deser-mcq-1",
      "What is the safest approach when deserializing data from an untrusted external source?",
      [
        "Use ObjectInputStream with a large buffer",
        "Use a whitelist filter or avoid Java serialization entirely in favor of JSON/protobuf",
        "Set serialVersionUID to 0",
        "Mark all fields transient",
      ],
      1,
      "Untrusted streams can trigger gadget chains. Use an ObjectInputFilter whitelist or prefer explicit parsers like JSON to avoid the risk."
    ),
    mcq(
      "deser-mcq-2",
      "What happens to a newly added field when deserializing an older stream (same serialVersionUID)?",
      [
        "An exception is thrown",
        "The field is set to its default value (null or 0)",
        "The serialVersionUID auto-increments",
        "The field is skipped permanently",
      ],
      1,
      "Java sets missing fields to their default (null for objects, 0 for primitives) when reading streams that predate their addition."
    ),
    coding(
      "deser-coding-1",
      "Deserialize a Product from product.ser and print its name and price. Add a readObject override that rejects negative prices.",
      `import java.io.*;

class Product implements Serializable {
    private static final long serialVersionUID = 1L;
    String name;
    double price;
    // TODO: override readObject to reject price < 0
}

public class DeserializeDemo {
    public static void main(String[] args) throws Exception {
        // TODO: read Product from product.ser
    }
}`,
      `import java.io.*;

class Product implements Serializable {
    private static final long serialVersionUID = 1L;
    String name;
    double price;

    private void readObject(ObjectInputStream ois)
            throws IOException, ClassNotFoundException {
        ois.defaultReadObject();
        if (price < 0) throw new InvalidObjectException("Negative price");
    }
}

public class DeserializeDemo {
    public static void main(String[] args) throws Exception {
        try (ObjectInputStream ois =
                new ObjectInputStream(new FileInputStream("product.ser"))) {
            Product p = (Product) ois.readObject();
            System.out.println(p.name + " $" + p.price);
        }
    }
}`
    ),
  ],
};

// ─── 5. Networking Basics ────────────────────────────────────────────────────
const TOPIC_NETWORKING = {
  id: "networking",
  title: "Networking Basics",
  courseId: "java-advanced",
  section: "adv-features",
  prev: "deserialization-adv",
  next: "socket-programming",
  introduction:
    "Java's java.net package provides classes to work with IP addresses, DNS resolution, and HTTP connections. Understanding TCP (reliable, connection-oriented) vs UDP (fast, connectionless) helps you choose the right transport. For most modern HTTP work, higher-level libraries like OkHttp or the built-in HttpClient (Java 11+) are preferable.",
  realWorldAnalogy: {
    title: "Postal vs Courier Service",
    body:
      "TCP is like a tracked courier: delivery is guaranteed, packets arrive in order, and you get a receipt. UDP is like dropping a postcard in a mailbox: faster and lighter, but no guarantee it arrives or arrives in order. Choose based on whether reliability or speed matters more.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "InetAddress — DNS and IP Resolution",
      explanation:
        "InetAddress.getByName() resolves a hostname to an IP address. getAllByName() returns all addresses for a host. This is the foundation for any network connection: you must know where to connect before opening a socket.",
      code: `import java.net.*;

InetAddress addr = InetAddress.getByName("www.example.com");
System.out.println(addr.getHostAddress()); // e.g. 93.184.216.34
System.out.println(addr.getHostName());    // www.example.com

InetAddress local = InetAddress.getLocalHost();
System.out.println(local.getHostName());   // your machine name`,
    },
    {
      step: 2,
      title: "URL and URLConnection for HTTP",
      explanation:
        "URL and URLConnection provide a simple way to make HTTP GET requests. openStream() returns an InputStream of the response body. For POST requests or custom headers, cast to HttpURLConnection.",
      code: `import java.net.*;
import java.io.*;

URL url = new URL("https://api.github.com");
HttpURLConnection conn = (HttpURLConnection) url.openConnection();
conn.setRequestMethod("GET");

int status = conn.getResponseCode(); // 200
try (BufferedReader br = new BufferedReader(
        new InputStreamReader(conn.getInputStream()))) {
    br.lines().forEach(System.out::println);
}`,
    },
    {
      step: 3,
      title: "Java 11+ HttpClient",
      explanation:
        "HttpClient (java.net.http) is the modern replacement for URLConnection. It supports HTTP/2, async requests via sendAsync(), and a clean builder API. Prefer it over URLConnection for new code, or use OkHttp/Retrofit for Android and complex scenarios.",
      code: `import java.net.http.*;
import java.net.URI;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://api.github.com"))
    .GET()
    .build();

HttpResponse<String> response =
    client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.statusCode()); // 200
System.out.println(response.body());`,
    },
  ],
  keyTakeaways: [
    "TCP guarantees ordered, reliable delivery; UDP is faster but unreliable.",
    "InetAddress.getByName() resolves hostnames to IP addresses.",
    "URL + HttpURLConnection provides basic HTTP support in the standard library.",
    "HttpClient (Java 11+) is the modern, fluent HTTP API with HTTP/2 support.",
    "sendAsync() on HttpClient returns a CompletableFuture for non-blocking requests.",
    "For production HTTP, prefer OkHttp or Spring's RestTemplate/WebClient over raw sockets.",
  ],
  practiceQuestions: [
    mcq(
      "net-mcq-1",
      "Which protocol guarantees ordered, reliable delivery of packets?",
      ["UDP", "ICMP", "TCP", "ARP"],
      2,
      "TCP (Transmission Control Protocol) establishes a connection and ensures all packets arrive in order with acknowledgment."
    ),
    mcq(
      "net-mcq-2",
      "Which class was introduced in Java 11 to replace URLConnection for HTTP?",
      ["java.net.Socket", "java.net.URL", "java.net.http.HttpClient", "java.net.DatagramSocket"],
      2,
      "HttpClient in the java.net.http package is the modern HTTP client supporting HTTP/1.1 and HTTP/2."
    ),
    coding(
      "net-coding-1",
      "Use Java 11 HttpClient to send a GET request to https://httpbin.org/get and print the response status code.",
      `import java.net.http.*;
import java.net.URI;

public class HttpDemo {
    public static void main(String[] args) throws Exception {
        // TODO: create HttpClient, send GET to https://httpbin.org/get, print status
    }
}`,
      `import java.net.http.*;
import java.net.URI;

public class HttpDemo {
    public static void main(String[] args) throws Exception {
        HttpClient client = HttpClient.newHttpClient();
        HttpRequest req = HttpRequest.newBuilder()
            .uri(URI.create("https://httpbin.org/get"))
            .GET().build();
        HttpResponse<String> res =
            client.send(req, HttpResponse.BodyHandlers.ofString());
        System.out.println("Status: " + res.statusCode());
    }
}`
    ),
  ],
};

// ─── 6. Socket Programming ───────────────────────────────────────────────────
const TOPIC_SOCKET_PROGRAMMING = {
  id: "socket-programming",
  title: "Socket Programming",
  courseId: "java-advanced",
  section: "adv-features",
  prev: "networking",
  next: "rmi",
  introduction:
    "Java sockets provide low-level TCP communication between a client and server. ServerSocket listens for incoming connections; Socket represents one end of a connection. Data flows through standard InputStream and OutputStream, making it straightforward to build custom protocols on top of TCP.",
  realWorldAnalogy: {
    title: "Phone Call",
    body:
      "A ServerSocket is like a phone waiting for a call—it listens on a number (port) and accepts the incoming ring. A Socket is the active call between two parties. Once connected, both sides can speak (write) and listen (read) over the same channel until one hangs up (closes the socket).",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating a Server with ServerSocket",
      explanation:
        "ServerSocket binds to a port and blocks on accept() until a client connects. accept() returns a Socket for that client. Each accepted socket should typically be handled in its own thread for concurrent clients.",
      code: `import java.net.*;
import java.io.*;

// Server side
try (ServerSocket server = new ServerSocket(8080)) {
    System.out.println("Waiting for client...");
    Socket client = server.accept(); // blocks until connected
    System.out.println("Client connected: " + client.getInetAddress());
    client.close();
}`,
    },
    {
      step: 2,
      title: "Client Socket and Data Exchange",
      explanation:
        "The client creates a Socket with the server's hostname and port. Both sides wrap the socket streams in PrintWriter/BufferedReader for text communication. The server reads the client's message and writes a response.",
      code: `// Server: echo one line back to client
Socket client = server.accept();
BufferedReader in  = new BufferedReader(
    new InputStreamReader(client.getInputStream()));
PrintWriter  out = new PrintWriter(client.getOutputStream(), true);
String line = in.readLine();
out.println("Echo: " + line);
client.close();

// Client: send a message and read the echo
try (Socket s = new Socket("localhost", 8080)) {
    PrintWriter  out2 = new PrintWriter(s.getOutputStream(), true);
    BufferedReader in2 = new BufferedReader(
        new InputStreamReader(s.getInputStream()));
    out2.println("Hello Server");
    System.out.println(in2.readLine()); // Echo: Hello Server
}`,
    },
    {
      step: 3,
      title: "Multi-Client Server with Threads",
      explanation:
        "To handle multiple clients simultaneously, spawn a new Thread (or use an ExecutorService) for each accepted connection. Each thread gets its own Socket and handles its client independently without blocking others.",
      code: `try (ServerSocket server = new ServerSocket(8080)) {
    while (true) {
        Socket client = server.accept();
        new Thread(() -> {
            try (client;
                 PrintWriter out = new PrintWriter(
                     client.getOutputStream(), true);
                 BufferedReader in = new BufferedReader(
                     new InputStreamReader(client.getInputStream()))) {
                out.println("Echo: " + in.readLine());
            } catch (IOException e) { e.printStackTrace(); }
        }).start();
    }
}`,
    },
  ],
  keyTakeaways: [
    "ServerSocket.accept() blocks until a client connects and returns a Socket.",
    "Socket wraps InputStream and OutputStream for bidirectional data exchange.",
    "Use BufferedReader/PrintWriter to exchange text lines over a socket.",
    "Close sockets in a finally block or try-with-resources to free ports.",
    "Spawn a thread per accepted connection to serve multiple clients concurrently.",
    "For high concurrency, prefer NIO (java.nio) channels or Netty over one-thread-per-client.",
  ],
  practiceQuestions: [
    mcq(
      "sock-mcq-1",
      "What does ServerSocket.accept() return?",
      [
        "An InetAddress of the connecting client",
        "A Socket representing the established connection",
        "A DatagramPacket from the client",
        "A byte array of the first message",
      ],
      1,
      "accept() blocks until a client connects and then returns a Socket for that specific connection."
    ),
    mcq(
      "sock-mcq-2",
      "Why should each accepted client Socket be handled in a separate thread?",
      [
        "Sockets are not thread-safe",
        "So the server can continue accepting new connections without blocking",
        "To prevent port conflicts",
        "Because InputStream requires a thread context",
      ],
      1,
      "Without threads, the server would block on one client's I/O and be unable to accept new connections concurrently."
    ),
    coding(
      "sock-coding-1",
      "Write a TCP server on port 9090 that reads one line from the client, uppercases it, and sends it back.",
      `import java.net.*;
import java.io.*;

public class UpperCaseServer {
    public static void main(String[] args) throws Exception {
        // TODO: ServerSocket on 9090, accept one client,
        // read a line, send back uppercase version
    }
}`,
      `import java.net.*;
import java.io.*;

public class UpperCaseServer {
    public static void main(String[] args) throws Exception {
        try (ServerSocket server = new ServerSocket(9090)) {
            Socket client = server.accept();
            try (client;
                 BufferedReader in = new BufferedReader(
                     new InputStreamReader(client.getInputStream()));
                 PrintWriter out = new PrintWriter(
                     client.getOutputStream(), true)) {
                String line = in.readLine();
                out.println(line.toUpperCase());
            }
        }
    }
}`
    ),
  ],
};

// ─── 7. RMI Basics ───────────────────────────────────────────────────────────
const TOPIC_RMI = {
  id: "rmi",
  title: "RMI Basics",
  courseId: "java-advanced",
  section: "adv-features",
  prev: "socket-programming",
  next: "singleton",
  introduction:
    "Remote Method Invocation (RMI) lets a Java client call methods on an object living in a different JVM as if it were local. The client holds a stub; the server hosts the real implementation registered in the RMI registry. While RMI is largely superseded by REST and gRPC, understanding it clarifies distributed object concepts.",
  realWorldAnalogy: {
    title: "Remote Control",
    body:
      "RMI is like a TV remote control: you press a button on a small handheld device (the stub/client), and the actual operation happens inside the TV (the server). The remote hides the complexity of the signal transmission, making it feel as if you're operating the TV directly.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Defining the Remote Interface",
      explanation:
        "The remote interface extends java.rmi.Remote and declares methods that throw RemoteException. Both client and server share this interface—the client calls it, the server implements it. This contract defines what the client can invoke remotely.",
      code: `import java.rmi.*;

public interface Calculator extends Remote {
    int add(int a, int b) throws RemoteException;
    int multiply(int a, int b) throws RemoteException;
}`,
    },
    {
      step: 2,
      title: "Implementing and Registering the Remote Object",
      explanation:
        "The server class extends UnicastRemoteObject and implements the remote interface. Naming.rebind() registers the object in the RMI registry under a name. Run rmiregistry on the server before starting the application.",
      code: `import java.rmi.*;
import java.rmi.server.*;

public class CalculatorImpl extends UnicastRemoteObject
        implements Calculator {
    public CalculatorImpl() throws RemoteException {}

    public int add(int a, int b) { return a + b; }
    public int multiply(int a, int b) { return a * b; }

    public static void main(String[] args) throws Exception {
        Calculator obj = new CalculatorImpl();
        // rmiregistry must be running on default port 1099
        Naming.rebind("//localhost/Calculator", obj);
        System.out.println("Calculator server ready");
    }
}`,
    },
    {
      step: 3,
      title: "Client Lookup and RMI vs REST",
      explanation:
        "The client calls Naming.lookup() with the registry URL to obtain a stub, then calls methods normally. RMI is Java-only and tightly couples client and server versions; REST/gRPC are language-agnostic and better suited for microservices and public APIs.",
      code: `// Client
import java.rmi.*;

public class CalculatorClient {
    public static void main(String[] args) throws Exception {
        Calculator calc =
            (Calculator) Naming.lookup("//localhost/Calculator");
        System.out.println(calc.add(3, 4));      // 7
        System.out.println(calc.multiply(3, 4)); // 12
    }
}
// RMI:  Java-only, tight coupling, great for internal Java clusters
// REST: language-agnostic, stateless, standard for web/microservices`,
    },
  ],
  keyTakeaways: [
    "RMI allows calling methods on remote JVM objects as if they were local.",
    "The remote interface extends java.rmi.Remote; all methods throw RemoteException.",
    "Server implementations extend UnicastRemoteObject to export themselves over TCP.",
    "Naming.rebind() registers the remote object in the RMI registry (default port 1099).",
    "The client uses Naming.lookup() to get a stub and call remote methods.",
    "RMI is Java-only; prefer REST or gRPC for cross-language or microservice communication.",
  ],
  practiceQuestions: [
    mcq(
      "rmi-mcq-1",
      "What must every method in a Remote interface declare?",
      ["IOException", "RuntimeException", "RemoteException", "ClassNotFoundException"],
      2,
      "All methods in a Remote interface must declare throws RemoteException to handle network and communication failures."
    ),
    mcq(
      "rmi-mcq-2",
      "Which class does an RMI server implementation typically extend?",
      ["java.rmi.Remote", "java.rmi.Naming", "java.rmi.server.UnicastRemoteObject", "java.rmi.registry.Registry"],
      2,
      "UnicastRemoteObject handles the low-level socket setup and stub generation needed to export a remote object."
    ),
    coding(
      "rmi-coding-1",
      "Define a HelloService Remote interface with a greet(String name) method and write a stub implementation class.",
      `import java.rmi.*;
import java.rmi.server.*;

// TODO: define HelloService interface extending Remote
// TODO: implement HelloServiceImpl extending UnicastRemoteObject

public class RMIDemo {
    public static void main(String[] args) throws Exception {
        // TODO: create impl, bind to registry as "HelloService"
    }
}`,
      `import java.rmi.*;
import java.rmi.server.*;

interface HelloService extends Remote {
    String greet(String name) throws RemoteException;
}

class HelloServiceImpl extends UnicastRemoteObject
        implements HelloService {
    HelloServiceImpl() throws RemoteException {}
    public String greet(String name) {
        return "Hello, " + name + "!";
    }
}

public class RMIDemo {
    public static void main(String[] args) throws Exception {
        HelloService svc = new HelloServiceImpl();
        Naming.rebind("//localhost/HelloService", svc);
        System.out.println("HelloService bound");
    }
}`
    ),
  ],
};

// ─── Export Map ──────────────────────────────────────────────────────────────
export const ADV_JAVA_PART8B = {
  "java-advanced::adv-features::reflection":          TOPIC_REFLECTION,
  "java-advanced::adv-features::annotations-adv":     TOPIC_ANNOTATIONS_ADV,
  "java-advanced::adv-features::serialization-adv":   TOPIC_SERIALIZATION_ADV,
  "java-advanced::adv-features::deserialization-adv": TOPIC_DESERIALIZATION_ADV,
  "java-advanced::adv-features::networking":          TOPIC_NETWORKING,
  "java-advanced::adv-features::socket-programming":  TOPIC_SOCKET_PROGRAMMING,
  "java-advanced::adv-features::rmi":                 TOPIC_RMI,
};
