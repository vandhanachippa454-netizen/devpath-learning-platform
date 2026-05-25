// topicsAdvancedJava_part4.js — Advanced Java: JavaBeans + ORM/Hibernate
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─── Section: javabeans ───────────────────────────────────────────────────────

const TOPIC_BEAN_PROPERTIES = {
  id: "bean-properties",
  title: "Bean Properties",
  courseId: "java-advanced",
  section: "javabeans",
  prev: "mvc-servlet-jsp",
  next: "bean-getset",
  introduction: "A JavaBean is a reusable Java class that follows a specific set of conventions established by Sun Microsystems. These conventions allow tools, frameworks, and IDEs to introspect and manipulate bean instances generically without knowing their specific types at compile time.",
  realWorldAnalogy: {
    title: "Standardized Electrical Outlet",
    body: "Just as electrical outlets follow a standard shape so any compliant plug can connect, JavaBeans follow a standard interface so any compliant framework can plug in and use them. The standard makes interoperability possible without custom wiring for every combination."
  },
  conceptSteps: [
    {
      step: 1,
      title: "The JavaBean Specification",
      explanation: "A JavaBean must have a public no-argument constructor, implement java.io.Serializable, and expose its state through public getter/setter methods. Private fields hide internal state while the public accessor methods form the bean's property interface.",
      code: `import java.io.Serializable;

public class PersonBean implements Serializable {
    private static final long serialVersionUID = 1L;
    private String name;
    private int age;

    // Required: public no-arg constructor
    public PersonBean() {}

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }
}`
    },
    {
      step: 2,
      title: "Naming Conventions",
      explanation: "For a property named 'x', the getter is getX() and the setter is setX(). Boolean properties use isX() instead of getX() as the getter. These exact naming rules allow frameworks to discover properties automatically via Java Reflection.",
      code: `public class StatusBean implements java.io.Serializable {
    private boolean active;
    private String status;

    public StatusBean() {}

    // Boolean: use 'is' prefix
    public boolean isActive()  { return active; }
    public void setActive(boolean active) { this.active = active; }

    // String: use 'get' prefix
    public String getStatus()  { return status; }
    public void setStatus(String status) { this.status = status; }
}`
    },
    {
      step: 3,
      title: "Why the Standard Matters for Frameworks",
      explanation: "Frameworks like Spring, JSP, and Hibernate rely on the JavaBean convention to wire dependencies, populate form data, and map database rows to objects automatically. Without this standard, each framework would need custom code to interact with every class.",
      code: `import java.beans.BeanInfo;
import java.beans.Introspector;
import java.beans.PropertyDescriptor;

// Frameworks use Reflection + Introspector to discover bean properties
BeanInfo info = Introspector.getBeanInfo(PersonBean.class);
for (PropertyDescriptor pd : info.getPropertyDescriptors()) {
    System.out.println("Property: " + pd.getName()
        + "  getter: " + pd.getReadMethod()
        + "  setter: " + pd.getWriteMethod());
}
// Output lists: name, age — frameworks use this to set/get values`
    },
  ],
  keyTakeaways: [
    "JavaBeans must have a public no-argument constructor.",
    "All fields should be private; state is exposed via public getters/setters.",
    "Boolean properties use isX() as the getter, not getX().",
    "Implementing Serializable allows beans to be saved and transferred.",
    "Naming conventions enable automatic property discovery via Reflection.",
    "Frameworks like Spring and JSP depend on the JavaBean standard for integration.",
  ],
  practiceQuestions: [
    mcq("bean-props-q1", "Which method name is the correct getter for a boolean property named 'active'?", ["getActive()", "isActive()", "fetchActive()", "active()"], 1, "Boolean properties follow the 'is' prefix convention: isActive() is the correct getter name per the JavaBean specification."),
    mcq("bean-props-q2", "Which of the following is NOT required by the JavaBean specification?", ["Public no-arg constructor", "Private fields", "Implement Serializable", "Extend Object class"], 3, "All Java classes implicitly extend Object, so it is not a JavaBean-specific requirement. The three JavaBean requirements are: public no-arg constructor, private fields, and implementing Serializable."),
    coding("bean-props-c1", "Create a JavaBean class named 'ProductBean' with private fields: id (int), name (String), inStock (boolean). Include a no-arg constructor and appropriate getters/setters.", `import java.io.Serializable;

public class ProductBean implements Serializable {
    // Add fields, constructor, getters, setters
}`, `import java.io.Serializable;

public class ProductBean implements Serializable {
    private static final long serialVersionUID = 1L;
    private int id;
    private String name;
    private boolean inStock;

    public ProductBean() {}

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public boolean isInStock() { return inStock; }
    public void setInStock(boolean inStock) { this.inStock = inStock; }
}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const TOPIC_BEAN_GETSET = {
  id: "bean-getset",
  title: "Getter and Setter Methods",
  courseId: "java-advanced",
  section: "javabeans",
  prev: "bean-properties",
  next: "bean-lifecycle",
  introduction: "Getter and setter methods form the public API of a JavaBean, providing controlled access to its private fields. Beyond simple field access, they can include validation logic, computed values, and change notifications that make beans more robust.",
  realWorldAnalogy: {
    title: "Bank Teller Window",
    body: "You cannot reach directly into a bank vault to get or deposit money. Instead you go through a teller who validates your request, applies rules, and performs the operation. Getters and setters act as teller windows — controlled access points to a bean's private data."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Accessor Pattern and Property Naming Rules",
      explanation: "Each property name maps to a getter and setter by capitalizing the first letter and prefixing with get/set. For example, property 'firstName' maps to getFirstName() and setFirstName(). The property name is derived by de-capitalizing the method name after the prefix.",
      code: `public class EmployeeBean implements java.io.Serializable {
    private String firstName;
    private String lastName;
    private double salary;

    public EmployeeBean() {}

    // getter: 'get' + 'FirstName'
    public String getFirstName() { return firstName; }
    // setter: 'set' + 'FirstName'
    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public double getSalary() { return salary; }
    public void setSalary(double salary) { this.salary = salary; }
}`
    },
    {
      step: 2,
      title: "Read-Only and Write-Only Properties",
      explanation: "A read-only property has only a getter (no setter), useful for computed or immutable values. A write-only property has only a setter (no getter), used for sensitive data like passwords. Most properties are read-write with both methods.",
      code: `public class AccountBean implements java.io.Serializable {
    private String owner;
    private double balance;
    private String password;

    public AccountBean() {}

    // Read-write property
    public String getOwner() { return owner; }
    public void setOwner(String owner) { this.owner = owner; }

    // Read-only: computed, no setter
    public String getSummary() {
        return owner + " | Balance: " + balance;
    }

    // Write-only: sensitive, no getter
    public void setPassword(String password) {
        this.password = "HASHED:" + password;
    }
}`
    },
    {
      step: 3,
      title: "Adding Validation in Setters",
      explanation: "Setters are the ideal place to enforce business rules before data is stored. Throwing IllegalArgumentException from a setter prevents the bean from entering an invalid state. IDE tools can auto-generate basic getter/setter pairs which you can then augment with validation.",
      code: `public class AgeBean implements java.io.Serializable {
    private int age;

    public AgeBean() {}

    public int getAge() { return age; }

    public void setAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException(
                "Age must be 0-150, got: " + age);
        }
        this.age = age;
    }
}`
    },
  ],
  keyTakeaways: [
    "Getter names are formed as 'get' + capitalized property name.",
    "Setter names are formed as 'set' + capitalized property name.",
    "Boolean properties use 'is' prefix for getters.",
    "Read-only properties expose only a getter; write-only expose only a setter.",
    "Setters can contain validation logic to protect data integrity.",
    "IDEs can auto-generate getters/setters; always add validation where needed.",
  ],
  practiceQuestions: [
    mcq("bean-getset-q1", "What is the correct getter name for a property named 'totalPrice'?", ["getTotalPrice()", "isTotal()", "total()", "fetchTotalPrice()"], 0, "The getter is formed by 'get' + capitalized first letter + rest of name: getTotalPrice()."),
    mcq("bean-getset-q2", "A property with only a getter and no setter is called?", ["Write-only", "Read-only", "Static", "Transient"], 1, "A read-only property exposes only a getter method. It cannot be set externally, making it useful for computed or immutable values."),
    coding("bean-getset-c1", "Write a setter for a 'score' field (int) that throws IllegalArgumentException if score is negative or greater than 100.", `public class ScoreBean implements java.io.Serializable {
    private int score;
    public ScoreBean() {}
    public int getScore() { return score; }
    // Write the validated setter below
    public void setScore(int score) {
        // TODO
    }
}`, `public class ScoreBean implements java.io.Serializable {
    private int score;
    public ScoreBean() {}
    public int getScore() { return score; }
    public void setScore(int score) {
        if (score < 0 || score > 100) {
            throw new IllegalArgumentException(
                "Score must be 0-100, got: " + score);
        }
        this.score = score;
    }
}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const TOPIC_BEAN_LIFECYCLE = {
  id: "bean-lifecycle",
  title: "Bean Lifecycle",
  courseId: "java-advanced",
  section: "javabeans",
  prev: "bean-getset",
  next: "beans-in-jsp",
  introduction: "The lifecycle of a JavaBean describes the stages it goes through from creation to disposal. Understanding the lifecycle is important for managing resources correctly and for contrasting plain JavaBeans with container-managed beans like those in Spring or EJB.",
  realWorldAnalogy: {
    title: "Rental Car",
    body: "A rental car is created at the factory, configured for a specific customer, used during the rental period, stored when not in use, and eventually retired. A JavaBean is similarly instantiated, configured via setters, used by application code, optionally serialized for storage, and eventually garbage collected."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Instantiation and Property Setting",
      explanation: "The lifecycle begins with the JVM calling the public no-arg constructor to create the bean instance. Property values are then injected via setter methods. This two-phase approach — create then configure — is the foundation of dependency injection frameworks.",
      code: `// Phase 1: Instantiation via no-arg constructor
PersonBean person = new PersonBean();

// Phase 2: Property setting via setters
person.setName("Alice");
person.setAge(30);

// Phase 3: Use — call business methods or read state
System.out.println(person.getName() + " is " + person.getAge());`
    },
    {
      step: 2,
      title: "Serialization and Deserialization",
      explanation: "Because JavaBeans implement Serializable, they can be written to a byte stream and reconstructed later — enabling session persistence, caching, and network transfer. The serialVersionUID field controls version compatibility during deserialization.",
      code: `import java.io.*;

// Serialize (save state)
PersonBean p = new PersonBean();
p.setName("Bob"); p.setAge(25);
try (ObjectOutputStream oos =
        new ObjectOutputStream(new FileOutputStream("person.ser"))) {
    oos.writeObject(p);
}

// Deserialize (restore state)
try (ObjectInputStream ois =
        new ObjectInputStream(new FileInputStream("person.ser"))) {
    PersonBean restored = (PersonBean) ois.readObject();
    System.out.println(restored.getName()); // Bob
}`
    },
    {
      step: 3,
      title: "Garbage Collection vs Spring-Managed Beans",
      explanation: "Plain JavaBeans are garbage collected when no references remain — the developer manages their scope manually. Spring-managed beans live in an IoC container that controls their lifecycle via @PostConstruct and @PreDestroy, enabling automatic resource management.",
      code: `// Plain JavaBean — developer controls lifecycle
PersonBean bean = new PersonBean();
bean.setName("Charlie");
// ... use bean ...
bean = null; // eligible for GC — no cleanup callback

// Spring-managed bean — container controls lifecycle
// @Component
// public class PersonService {
//     @PostConstruct
//     public void init() { /* called after injection */ }
//     @PreDestroy
//     public void cleanup() { /* called before disposal */ }
// }`
    },
  ],
  keyTakeaways: [
    "The no-arg constructor is the entry point for bean instantiation.",
    "Setter injection follows instantiation to configure the bean.",
    "Serializable beans can be saved to disk or transferred over a network.",
    "serialVersionUID ensures version-compatible deserialization.",
    "Plain beans are garbage collected when dereferenced; no lifecycle callbacks.",
    "Spring adds @PostConstruct/@PreDestroy lifecycle hooks on top of the bean convention.",
  ],
  practiceQuestions: [
    mcq("bean-lc-q1", "What happens to a plain JavaBean when all references to it are set to null?", ["It calls its destroy() method", "It becomes eligible for garbage collection", "It is serialized automatically", "It throws an exception"], 1, "Plain JavaBeans have no container managing them. When all references are removed, the object becomes eligible for Java's garbage collector — no cleanup callback is invoked."),
    mcq("bean-lc-q2", "What is the purpose of serialVersionUID in a Serializable bean?", ["Sets the bean's version number for display", "Controls class version compatibility during deserialization", "Prevents the bean from being serialized", "Identifies the package"], 1, "serialVersionUID is used during deserialization to verify that the loaded class matches the serialized instance. A mismatch throws InvalidClassException."),
    coding("bean-lc-c1", "Demonstrate the plain-JavaBean lifecycle: create a 'TaskBean' with field 'title', set the title, use it, then serialize and deserialize it using a ByteArrayOutputStream.", `import java.io.*;

public class TaskBean implements Serializable {
    private static final long serialVersionUID = 1L;
    private String title;
    public TaskBean() {}
    public String getTitle() { return title; }
    public void setTitle(String t) { this.title = t; }
}

// Write lifecycle demo here`, `import java.io.*;

public class TaskBean implements Serializable {
    private static final long serialVersionUID = 1L;
    private String title;
    public TaskBean() {}
    public String getTitle() { return title; }
    public void setTitle(String t) { this.title = t; }
}

TaskBean task = new TaskBean();        // 1. Instantiate
task.setTitle("Write unit tests");     // 2. Configure
System.out.println(task.getTitle());   // 3. Use

// 4. Serialize to byte array
ByteArrayOutputStream baos = new ByteArrayOutputStream();
new ObjectOutputStream(baos).writeObject(task);

// 5. Deserialize
TaskBean restored = (TaskBean)
    new ObjectInputStream(
        new ByteArrayInputStream(baos.toByteArray())).readObject();
System.out.println(restored.getTitle()); // Write unit tests`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const TOPIC_BEANS_IN_JSP = {
  id: "beans-in-jsp",
  title: "Using JavaBeans in JSP",
  courseId: "java-advanced",
  section: "javabeans",
  prev: "bean-lifecycle",
  next: "orm-intro",
  introduction: "JSP provides built-in tags to work with JavaBeans declaratively, reducing scriptlet code. The jsp:useBean, jsp:setProperty, and jsp:getProperty actions, combined with Expression Language (EL), make it easy to display and populate bean data in view pages.",
  realWorldAnalogy: {
    title: "Form Auto-Fill",
    body: "When you return to a website and the form fields are already filled with your saved information, the page has located your profile object and populated the fields automatically. JSP bean tags do exactly this — find or create a bean, set its properties from request parameters, and display its values."
  },
  conceptSteps: [
    {
      step: 1,
      title: "jsp:useBean and Scope Attribute",
      explanation: "jsp:useBean locates an existing bean in the specified scope or creates a new one if none exists. The scope attribute can be page (current request processing), request, session, or application — controlling how long the bean lives and how widely it is shared.",
      code: `<%-- Locate or create a PersonBean in session scope --%>
<jsp:useBean id="person" class="com.example.PersonBean" scope="session" />

<%-- Scopes:
     page        — current page only (default)
     request     — current HTTP request
     session     — user's HTTP session
     application — entire web application (shared)
--%>

<%-- After this tag, 'person' is available as a variable --%>`
    },
    {
      step: 2,
      title: "jsp:setProperty and jsp:getProperty",
      explanation: "jsp:setProperty copies a request parameter into a bean property by matching names. Using property='*' maps all matching request parameters at once. jsp:getProperty reads a property value and outputs it as a string into the response.",
      code: `<%-- Map all request params to matching bean properties --%>
<jsp:setProperty name="person" property="*" />

<%-- Set a specific property from a named request param --%>
<jsp:setProperty name="person" property="name" param="userName" />

<%-- Set a literal value --%>
<jsp:setProperty name="person" property="age" value="25" />

<%-- Output a property value --%>
<p>Name: <jsp:getProperty name="person" property="name" /></p>
<p>Age:  <jsp:getProperty name="person" property="age"  /></p>`
    },
    {
      step: 3,
      title: "Expression Language (EL) Access",
      explanation: "EL syntax ${beanId.propertyName} is the modern, preferred way to read bean properties in JSP, replacing jsp:getProperty. EL automatically navigates the scope chain (page → request → session → application) to find the named bean.",
      code: `<%-- Modern approach: EL instead of jsp:getProperty --%>
<jsp:useBean id="person" class="com.example.PersonBean" scope="session" />
<jsp:setProperty name="person" property="*" />

<html><body>
  <h2>Hello, \${person.name}!</h2>
  <p>Age: \${person.age}</p>
  <%-- EL supports arithmetic expressions --%>
  <p>Next year you will be \${person.age + 1}</p>
</body></html>`
    },
  ],
  keyTakeaways: [
    "jsp:useBean creates or retrieves a bean from the specified scope.",
    "scope values are page, request, session, and application.",
    "jsp:setProperty with property='*' auto-maps all matching request parameters.",
    "jsp:getProperty renders a bean property as text in the response.",
    "EL (${bean.property}) is the modern replacement for jsp:getProperty.",
    "EL searches scopes from page up to application automatically.",
  ],
  practiceQuestions: [
    mcq("beans-jsp-q1", "Which scope makes a JavaBean available for the entire web application lifetime?", ["page", "request", "session", "application"], 3, "The 'application' scope stores the bean in the ServletContext, making it shared across all users and requests for the lifetime of the web application."),
    mcq("beans-jsp-q2", "What does property='*' do in jsp:setProperty?", ["Deletes all bean properties", "Maps all matching request parameters to bean properties automatically", "Sets all properties to empty string", "Reads all properties and prints them"], 1, "property='*' instructs JSP to match all request parameter names to bean property names and call the corresponding setters automatically."),
    coding("beans-jsp-c1", "Write a JSP snippet that creates a session-scoped 'UserBean' (class com.example.UserBean), maps all request parameters to it, and displays the 'username' and 'email' properties using EL.", `<%-- JSP snippet --%>
<%-- Create session-scoped UserBean --%>

<%-- Map request params --%>

<%-- Display username and email with EL --%>`, `<%-- JSP snippet --%>
<jsp:useBean id="user" class="com.example.UserBean" scope="session" />
<jsp:setProperty name="user" property="*" />

<p>Username: \${user.username}</p>
<p>Email:    \${user.email}</p>`),
  ],
};

// ─── Section: orm ─────────────────────────────────────────────────────────────

const TOPIC_ORM_INTRO = {
  id: "orm-intro",
  title: "Introduction to ORM",
  courseId: "java-advanced",
  section: "orm",
  prev: "beans-in-jsp",
  next: "hibernate-arch",
  introduction: "Object-Relational Mapping (ORM) bridges the gap between object-oriented Java code and relational databases. Instead of writing SQL manually, developers work with Java objects while the ORM framework handles all database communication transparently.",
  realWorldAnalogy: {
    title: "Universal Translator",
    body: "In Star Trek, the universal translator allows humans to speak naturally while it converts speech to any alien language behind the scenes. ORM acts as a universal translator between Java objects (your natural language) and SQL/relational tables (the database's language) — you speak Java, ORM handles the translation."
  },
  conceptSteps: [
    {
      step: 1,
      title: "The Impedance Mismatch Problem",
      explanation: "Java models data as objects with inheritance, polymorphism, and object references. Relational databases model data as flat tables with foreign keys and joins. This structural difference — called impedance mismatch — causes friction when persisting objects to a database manually.",
      code: `// Java: objects with references
class Order {
    private Customer customer;   // object reference
    private List<Item> items;    // collection
}

// SQL: flat tables with foreign keys
// CREATE TABLE orders (
//   order_id   INT PRIMARY KEY,
//   customer_id INT,             -- foreign key, not an object
//   FOREIGN KEY (customer_id) REFERENCES customers(id)
// );
// Items stored in a separate table — no direct List concept`
    },
    {
      step: 2,
      title: "How ORM Works",
      explanation: "ORM frameworks map Java classes to database tables, class fields to columns, and object instances to rows. The developer annotates the class (or provides XML mapping), and the framework generates the SQL. CRUD operations become method calls on Java objects.",
      code: `@Entity
@Table(name = "employees")
public class Employee {
    @Id @GeneratedValue
    private int id;

    @Column(name = "full_name")
    private String name;
    // getters/setters...
}

// Save — no SQL written by developer
Session session = sessionFactory.openSession();
session.beginTransaction();
Employee e = new Employee();
e.setName("Alice");
session.save(e);   // Hibernate generates: INSERT INTO employees...
session.getTransaction().commit();`
    },
    {
      step: 3,
      title: "ORM Benefits vs Raw JDBC and JPA as Standard",
      explanation: "ORM eliminates repetitive JDBC boilerplate (open connection, prepare statement, map ResultSet), provides database portability via dialects, and adds caching. JPA (Java Persistence API) is the standard specification; Hibernate is the most popular JPA provider.",
      code: `// Raw JDBC — verbose and error-prone
Connection con = DriverManager.getConnection(url, user, pass);
PreparedStatement ps = con.prepareStatement(
    "INSERT INTO employees(full_name) VALUES(?)");
ps.setString(1, "Alice");
ps.executeUpdate();
ps.close(); con.close();

// JPA (standard API) + Hibernate (provider) — clean, portable
// EntityManager em = emf.createEntityManager();
// em.getTransaction().begin();
// em.persist(employee);   // no SQL needed
// em.getTransaction().commit();`
    },
  ],
  keyTakeaways: [
    "Impedance mismatch is the structural difference between objects and relational tables.",
    "ORM maps classes to tables, fields to columns, and instances to rows.",
    "Developers work with Java objects; the ORM generates SQL automatically.",
    "ORM eliminates repetitive JDBC boilerplate code.",
    "JPA is the Java standard ORM specification; Hibernate is its most popular implementation.",
    "ORM provides database portability by abstracting vendor-specific SQL via dialects.",
  ],
  practiceQuestions: [
    mcq("orm-intro-q1", "What is 'impedance mismatch' in the context of ORM?", ["A network latency issue between app and DB", "The structural difference between object-oriented models and relational tables", "A type casting error in JDBC", "The overhead of opening database connections"], 1, "Impedance mismatch refers to the conceptual difference between how Java models data (objects, inheritance, collections) and how relational databases model data (tables, foreign keys, joins)."),
    mcq("orm-intro-q2", "What is the relationship between JPA and Hibernate?", ["They are the same framework", "JPA is the standard specification; Hibernate is a JPA implementation", "Hibernate is the standard; JPA is a Hibernate-specific extension", "JPA replaces Hibernate entirely"], 1, "JPA (Java Persistence API) defines the standard ORM API. Hibernate is a popular framework that implements the JPA specification, meaning code written to the JPA API can run on Hibernate or other providers."),
    coding("orm-intro-c1", "Write a minimal JPA entity class 'Product' with id (int, auto-generated) and name (String) fields.", `import javax.persistence.*;

// Annotate and write the Product entity
public class Product {
    // fields, constructor, getters/setters
}`, `import javax.persistence.*;

@Entity
@Table(name = "products")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "name", nullable = false)
    private String name;

    public Product() {}

    public int getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const TOPIC_HIBERNATE_ARCH = {
  id: "hibernate-arch",
  title: "Hibernate Architecture",
  courseId: "java-advanced",
  section: "orm",
  prev: "orm-intro",
  next: "hibernate-config",
  introduction: "Hibernate is organized as a layered architecture that sits between application code and the JDBC layer. Understanding its four core components — Configuration, SessionFactory, Session, and Transaction — is essential for using Hibernate correctly.",
  realWorldAnalogy: {
    title: "Restaurant Kitchen",
    body: "A restaurant has a one-time setup phase (kitchen design, menu — like Configuration/SessionFactory), individual orders handled by a specific cook per table (Session per request), and a single ticket per order that either fully completes or is cancelled (Transaction). Hibernate mirrors this structure precisely."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Configuration and SessionFactory",
      explanation: "Configuration reads hibernate.cfg.xml and mapping metadata to build a SessionFactory. The SessionFactory is a heavyweight, thread-safe object created once per application (or once per database). It stores compiled mappings and connection pool settings.",
      code: `import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

// One-time startup code
SessionFactory sessionFactory =
    new Configuration()
        .configure("hibernate.cfg.xml")  // reads config
        .buildSessionFactory();           // expensive — do once

// Modern Hibernate 5+ approach:
// StandardServiceRegistry registry =
//     new StandardServiceRegistryBuilder().configure().build();
// SessionFactory sf =
//     new MetadataSources(registry).buildMetadata().buildSessionFactory();`
    },
    {
      step: 2,
      title: "Session and Transaction",
      explanation: "A Session is a lightweight, short-lived object that wraps a single JDBC connection. It is the primary interface for CRUD operations and represents a single unit of work. A Transaction demarcates the begin/commit/rollback boundaries within a Session.",
      code: `Session session = sessionFactory.openSession();
Transaction tx = null;
try {
    tx = session.beginTransaction();

    Employee e = new Employee();
    e.setName("Bob");
    session.save(e);        // buffered — not yet sent to DB

    tx.commit();            // flush + commit to DB
} catch (Exception ex) {
    if (tx != null) tx.rollback();
} finally {
    session.close();        // return JDBC connection to pool
}`
    },
    {
      step: 3,
      title: "Layered Architecture and Dialect",
      explanation: "Hibernate sits above JDBC and below the application layer. It uses a Dialect class to generate database-specific SQL (MySQL, PostgreSQL, Oracle, etc.) without the developer writing vendor-specific code. This is what makes Hibernate applications portable across databases.",
      code: `// hibernate.cfg.xml — dialect selects SQL flavor
// <property name="hibernate.dialect">
//     org.hibernate.dialect.MySQLDialect
// </property>

// Architecture layers:
// Application Layer  (your Java code)
//       |
// Hibernate Layer    (Session, Query, Criteria)
//       |
// JDBC Layer         (Connection, PreparedStatement)
//       |
// Database           (MySQL / PostgreSQL / Oracle)

// Switching databases: change dialect only — no Java code changes`
    },
  ],
  keyTakeaways: [
    "Configuration reads hibernate.cfg.xml and mapping metadata.",
    "SessionFactory is heavyweight and should be created once per application.",
    "Session is lightweight, short-lived, and not thread-safe.",
    "Transaction marks the unit of work within a Session.",
    "Hibernate layers above JDBC, abstracting connection management.",
    "Dialect generates database-specific SQL, enabling database portability.",
  ],
  practiceQuestions: [
    mcq("hib-arch-q1", "How many SessionFactory instances should typically exist per database in a Hibernate application?", ["One per request", "One per thread", "One per application (database)", "One per entity class"], 2, "SessionFactory is a heavyweight, thread-safe factory that should be created once per database/application and reused. Creating it per-request would be extremely expensive."),
    mcq("hib-arch-q2", "What is the role of Hibernate Dialect?", ["It validates XML mapping files", "It generates database-specific SQL for the target database", "It manages connection pooling", "It handles transaction isolation levels"], 1, "The Dialect class tells Hibernate which SQL flavor to generate (MySQL, PostgreSQL, Oracle, etc.), enabling the same Java code to work with multiple database vendors."),
    coding("hib-arch-c1", "Write the Hibernate startup code that creates a SessionFactory from hibernate.cfg.xml using the modern StandardServiceRegistry approach.", `import org.hibernate.SessionFactory;
// Write the SessionFactory creation code`, `import org.hibernate.SessionFactory;
import org.hibernate.boot.MetadataSources;
import org.hibernate.boot.registry.StandardServiceRegistry;
import org.hibernate.boot.registry.StandardServiceRegistryBuilder;

StandardServiceRegistry registry =
    new StandardServiceRegistryBuilder()
        .configure() // reads hibernate.cfg.xml from classpath
        .build();

SessionFactory sessionFactory =
    new MetadataSources(registry)
        .buildMetadata()
        .buildSessionFactory();`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const TOPIC_HIBERNATE_CONFIG = {
  id: "hibernate-config",
  title: "Hibernate Configuration",
  courseId: "java-advanced",
  section: "orm",
  prev: "hibernate-arch",
  next: "session-factory",
  introduction: "Hibernate configuration specifies how the framework connects to the database, which SQL dialect to use, how to handle schema generation, and which mapping resources to load. Configuration can be XML-based (hibernate.cfg.xml) or programmatic via the Java API.",
  realWorldAnalogy: {
    title: "Application Setup Wizard",
    body: "When you install software, the setup wizard asks for database host, username, password, and options like 'create tables automatically'. hibernate.cfg.xml is that setup wizard's saved answers — it tells Hibernate everything it needs to initialize itself before your application starts handling requests."
  },
  conceptSteps: [
    {
      step: 1,
      title: "hibernate.cfg.xml Structure",
      explanation: "The configuration file lives on the classpath and contains connection properties (URL, driver, username, password), the SQL dialect, the hbm2ddl.auto strategy, and references to annotated entity classes. The show_sql property logs generated SQL for debugging.",
      code: `<!-- src/main/resources/hibernate.cfg.xml -->
<!DOCTYPE hibernate-configuration PUBLIC
    "-//Hibernate/Hibernate Configuration DTD 3.0//EN"
    "http://hibernate.sourceforge.net/hibernate-configuration-3.0.dtd">
<hibernate-configuration>
  <session-factory>
    <property name="hibernate.connection.driver_class">com.mysql.cj.jdbc.Driver</property>
    <property name="hibernate.connection.url">jdbc:mysql://localhost:3306/mydb</property>
    <property name="hibernate.connection.username">root</property>
    <property name="hibernate.connection.password">secret</property>
    <property name="hibernate.dialect">org.hibernate.dialect.MySQLDialect</property>
    <property name="hibernate.hbm2ddl.auto">update</property>
    <property name="hibernate.show_sql">true</property>
    <mapping class="com.example.Employee"/>
  </session-factory>
</hibernate-configuration>`
    },
    {
      step: 2,
      title: "hbm2ddl.auto Values",
      explanation: "The hbm2ddl.auto property controls schema generation. 'create' drops and recreates tables on startup (dev only). 'update' alters existing tables to match mappings. 'validate' checks mappings against the DB without changing it. 'none' disables automatic DDL.",
      code: `<!-- hbm2ddl.auto options: -->

<!-- create      — DROP + CREATE tables each startup (loses data!) -->
<!-- update      — ALTER tables to match entities (safe for dev)  -->
<!-- validate    — check schema matches mappings; throw if mismatch -->
<!-- none/missing — do nothing (recommended for production)        -->

<!-- Example for development: -->
<property name="hibernate.hbm2ddl.auto">update</property>

<!-- Example for production: -->
<!-- <property name="hibernate.hbm2ddl.auto">none</property> -->`
    },
    {
      step: 3,
      title: "Programmatic Configuration",
      explanation: "Hibernate can also be configured in Java code instead of XML, which is useful for dynamic environments or testing. Properties are set on a Configuration object using key-value pairs before building the SessionFactory.",
      code: `import org.hibernate.cfg.Configuration;
import org.hibernate.SessionFactory;

SessionFactory sf = new Configuration()
    .setProperty("hibernate.connection.driver_class",
                  "com.mysql.cj.jdbc.Driver")
    .setProperty("hibernate.connection.url",
                  "jdbc:mysql://localhost:3306/mydb")
    .setProperty("hibernate.connection.username", "root")
    .setProperty("hibernate.connection.password", "secret")
    .setProperty("hibernate.dialect",
                  "org.hibernate.dialect.MySQLDialect")
    .setProperty("hibernate.hbm2ddl.auto", "update")
    .addAnnotatedClass(Employee.class)
    .buildSessionFactory();`
    },
  ],
  keyTakeaways: [
    "hibernate.cfg.xml is placed on the classpath and loaded automatically.",
    "Connection properties (driver, URL, username, password) are mandatory.",
    "The dialect property selects database-specific SQL generation.",
    "hbm2ddl.auto controls schema creation; use 'none' in production.",
    "show_sql=true logs generated SQL for debugging.",
    "Programmatic configuration allows dynamic setup without XML files.",
  ],
  practiceQuestions: [
    mcq("hib-cfg-q1", "Which hbm2ddl.auto value is safest for a production database?", ["create", "update", "validate", "none"], 3, "'none' (or 'missing') disables automatic DDL changes, preventing Hibernate from accidentally altering or dropping production tables. Schema changes should be managed by migration tools like Flyway in production."),
    mcq("hib-cfg-q2", "What does setting hibernate.show_sql=true do?", ["Enables SQL logging to standard output", "Executes SQL immediately without transactions", "Validates SQL against the database schema", "Disables prepared statements"], 0, "show_sql=true tells Hibernate to print every generated SQL statement to standard output, which is useful for debugging but should be disabled in production."),
    coding("hib-cfg-c1", "Write the essential hibernate.cfg.xml for an H2 in-memory database with hbm2ddl.auto=create-drop and a mapping for class com.example.Task.", `<!-- hibernate.cfg.xml -->
<!-- Fill in the required configuration -->`, `<!-- hibernate.cfg.xml -->
<!DOCTYPE hibernate-configuration PUBLIC
    "-//Hibernate/Hibernate Configuration DTD 3.0//EN"
    "http://hibernate.sourceforge.net/hibernate-configuration-3.0.dtd">
<hibernate-configuration>
  <session-factory>
    <property name="hibernate.connection.driver_class">org.h2.Driver</property>
    <property name="hibernate.connection.url">jdbc:h2:mem:testdb</property>
    <property name="hibernate.connection.username">sa</property>
    <property name="hibernate.connection.password"></property>
    <property name="hibernate.dialect">org.hibernate.dialect.H2Dialect</property>
    <property name="hibernate.hbm2ddl.auto">create-drop</property>
    <mapping class="com.example.Task"/>
  </session-factory>
</hibernate-configuration>`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const TOPIC_SESSION_FACTORY = {
  id: "session-factory",
  title: "SessionFactory and Session",
  courseId: "java-advanced",
  section: "orm",
  prev: "hibernate-config",
  next: "hibernate-crud",
  introduction: "SessionFactory and Session are the two central Hibernate interfaces every developer uses directly. Understanding when and how to use each — and the difference between openSession and getCurrentSession — prevents common resource leak and concurrency bugs.",
  realWorldAnalogy: {
    title: "Factory and Worker",
    body: "A car factory (SessionFactory) is built once at great expense and produces individual workers (Sessions) on demand. Each worker handles one job from start to finish, then goes off the clock. The factory persists; workers are created and discarded for each unit of work."
  },
  conceptSteps: [
    {
      step: 1,
      title: "SessionFactory — Heavyweight, Thread-Safe",
      explanation: "SessionFactory is built once at application startup from the Configuration object. It is expensive to create because it compiles all mapping metadata and sets up the connection pool. It is thread-safe and should be shared as a singleton across the entire application.",
      code: `// Typically stored as a static singleton
public class HibernateUtil {
    private static final SessionFactory SESSION_FACTORY;

    static {
        SESSION_FACTORY = new Configuration()
            .configure()
            .buildSessionFactory();
    }

    public static SessionFactory getSessionFactory() {
        return SESSION_FACTORY;
    }

    public static void shutdown() {
        SESSION_FACTORY.close();
    }
}`
    },
    {
      step: 2,
      title: "Session — Lightweight, Not Thread-Safe",
      explanation: "A Session wraps a single JDBC connection and represents a single unit of work (one request or one transaction). It is cheap to open and should be closed after use. Sessions must not be shared between threads because they are not thread-safe.",
      code: `// Open a new Session for each unit of work
Session session = HibernateUtil.getSessionFactory().openSession();
try {
    session.beginTransaction();

    Employee e = session.get(Employee.class, 1);
    e.setName("Updated Name");

    session.getTransaction().commit();
} catch (Exception ex) {
    session.getTransaction().rollback();
} finally {
    session.close(); // ALWAYS close — returns connection to pool
}`
    },
    {
      step: 3,
      title: "openSession vs getCurrentSession",
      explanation: "openSession always creates a new Session that the developer must close manually. getCurrentSession returns the Session bound to the current transaction context (requires an active transaction) and is closed automatically when the transaction ends. getCurrentSession is preferred in managed environments.",
      code: `// openSession — developer manages lifecycle
Session s1 = sessionFactory.openSession();
// must call s1.close() explicitly

// getCurrentSession — transaction manages lifecycle
// Requires in hibernate.cfg.xml:
// <property name="current_session_context_class">thread</property>
Session s2 = sessionFactory.getCurrentSession();
s2.beginTransaction();
// ... do work ...
s2.getTransaction().commit();
// s2 is automatically closed after commit/rollback`
    },
  ],
  keyTakeaways: [
    "SessionFactory is created once at startup and shared as a singleton.",
    "Session is created per unit of work and must be closed after use.",
    "Session is not thread-safe — never share a Session between threads.",
    "openSession creates a new Session the developer must close manually.",
    "getCurrentSession returns the transaction-bound Session, auto-closed on commit/rollback.",
    "Failing to close Sessions causes connection pool exhaustion.",
  ],
  practiceQuestions: [
    mcq("sf-q1", "Why should SessionFactory be created only once per application?", ["Sessions cannot be reused", "It is thread-safe so only one is needed", "It is expensive to build and should be shared as a singleton", "Multiple factories cause duplicate SQL"], 2, "Building a SessionFactory compiles all mapping metadata and initializes the connection pool — an expensive operation. It is thread-safe and designed to be shared, so one instance per database is the correct pattern."),
    mcq("sf-q2", "What is the key difference between openSession() and getCurrentSession()?", ["openSession is faster", "getCurrentSession always creates a new connection", "getCurrentSession returns the transaction-bound session and closes automatically", "openSession does not support transactions"], 2, "getCurrentSession returns the Session bound to the active transaction context and closes itself when the transaction ends. openSession always creates a fresh Session that the developer must close."),
    coding("sf-c1", "Write a HibernateUtil class with a static SessionFactory and a helper method getSession() that returns a new Session.", `public class HibernateUtil {
    // static SessionFactory
    // getSession() method
}`, `import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

public class HibernateUtil {
    private static final SessionFactory SESSION_FACTORY =
        new Configuration().configure().buildSessionFactory();

    public static Session getSession() {
        return SESSION_FACTORY.openSession();
    }

    public static void shutdown() {
        SESSION_FACTORY.close();
    }
}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const TOPIC_HIBERNATE_CRUD = {
  id: "hibernate-crud",
  title: "CRUD Operations",
  courseId: "java-advanced",
  section: "orm",
  prev: "session-factory",
  next: "hql",
  introduction: "Hibernate provides straightforward Session methods for all four CRUD operations. Unlike JDBC, there is no SQL to write — the framework generates it automatically based on the entity mappings and the dialect configured for the target database.",
  realWorldAnalogy: {
    title: "Library Desk",
    body: "At a library desk you can register a new book (save), look up a book by ID (get), update a book's details (update), and remove a book from the catalog (delete). The librarian handles all the catalog bookkeeping behind the scenes — just like Hibernate handles SQL behind the scenes."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Create — save() and persist()",
      explanation: "session.save(entity) inserts the entity and returns the generated ID. session.persist(entity) is the JPA-standard equivalent with a void return. Both must be called within an active transaction. After the transaction commits, Hibernate flushes the INSERT to the database.",
      code: `Session session = HibernateUtil.getSession();
Transaction tx = session.beginTransaction();

Employee emp = new Employee();
emp.setName("Alice");
emp.setSalary(75000);

// Hibernate-native: returns generated ID
int id = (int) session.save(emp);

// JPA-standard alternative: void return
// session.persist(emp);

tx.commit();
session.close();
System.out.println("Saved with id: " + id);`
    },
    {
      step: 2,
      title: "Read — get() and load()",
      explanation: "session.get(Class, id) executes a SELECT immediately and returns null if not found. session.load(Class, id) returns a proxy and only hits the database when a property is first accessed — it throws ObjectNotFoundException if the record is missing. Use get() when existence is uncertain.",
      code: `Session session = HibernateUtil.getSession();
session.beginTransaction();

// get() — immediate SELECT, returns null if not found
Employee e = session.get(Employee.class, 1);
if (e != null) {
    System.out.println(e.getName());
}

// load() — lazy proxy, throws ObjectNotFoundException if id missing
// Employee proxy = session.load(Employee.class, 99);
// System.out.println(proxy.getName()); // may throw

session.getTransaction().commit();
session.close();`
    },
    {
      step: 3,
      title: "Update and Delete — update(), merge(), delete()",
      explanation: "session.update(entity) re-attaches a detached entity and marks it dirty. session.merge(entity) copies state into a managed instance (preferred JPA approach). session.delete(entity) removes the entity. All changes are sent to the database on transaction commit.",
      code: `Session session = HibernateUtil.getSession();
Transaction tx = session.beginTransaction();

// Update: modify and commit
Employee e = session.get(Employee.class, 1);
e.setSalary(80000);
session.update(e);       // UPDATE sent on commit

// Merge (JPA-preferred for detached entities):
// Employee merged = session.merge(detachedEmp);

// Delete
Employee toDelete = session.get(Employee.class, 2);
if (toDelete != null) {
    session.delete(toDelete); // DELETE sent on commit
}

tx.commit();
session.close();`
    },
  ],
  keyTakeaways: [
    "session.save() inserts an entity and returns the generated ID.",
    "session.persist() is the JPA-standard insert that returns void.",
    "session.get() performs an immediate SELECT; returns null if not found.",
    "session.load() returns a lazy proxy; throws ObjectNotFoundException if missing.",
    "session.update() re-attaches a detached entity for UPDATE.",
    "session.delete() marks an entity for removal on transaction commit.",
  ],
  practiceQuestions: [
    mcq("hib-crud-q1", "What does session.get(Employee.class, 5) return if no Employee with id=5 exists?", ["An empty Employee object", "null", "It throws ObjectNotFoundException", "A proxy object"], 1, "session.get() performs an immediate database query. If the record is not found, it returns null — unlike session.load() which throws ObjectNotFoundException when the proxy is first accessed."),
    mcq("hib-crud-q2", "What is the key difference between session.save() and session.persist()?", ["save() is JPA-standard; persist() is Hibernate-specific", "save() returns the generated ID; persist() returns void", "persist() is deprecated in Hibernate 5", "save() does not require a transaction"], 1, "session.save() is Hibernate-native and returns the generated identifier. session.persist() is the JPA-standard equivalent with a void return type. Both are valid for inserting new entities."),
    coding("hib-crud-c1", "Write a method that finds a Product by ID, updates its price, and saves the change within a transaction.", `import org.hibernate.*;

public void updatePrice(int productId, double newPrice) {
    // Open session, get product, update price, commit
}`, `import org.hibernate.*;

public void updatePrice(int productId, double newPrice) {
    Session session = HibernateUtil.getSession();
    Transaction tx = session.beginTransaction();
    try {
        Product p = session.get(Product.class, productId);
        if (p != null) {
            p.setPrice(newPrice);
            session.update(p);
        }
        tx.commit();
    } catch (Exception e) {
        tx.rollback();
        throw e;
    } finally {
        session.close();
    }
}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const TOPIC_HQL = {
  id: "hql",
  title: "HQL",
  courseId: "java-advanced",
  section: "orm",
  prev: "hibernate-crud",
  next: "criteria-api",
  introduction: "Hibernate Query Language (HQL) is an object-oriented query language similar to SQL but operating on entity names and property names instead of table and column names. HQL queries are database-independent — Hibernate translates them to the appropriate SQL dialect at runtime.",
  realWorldAnalogy: {
    title: "GPS Navigation",
    body: "You tell GPS your destination in plain language ('home', 'nearest coffee shop') rather than GPS coordinates. The GPS translates your intent to exact coordinates internally. HQL lets you query in object terms (entity.property) and Hibernate translates it to database-specific SQL."
  },
  conceptSteps: [
    {
      step: 1,
      title: "HQL Syntax — Entity Names, Not Table Names",
      explanation: "The key distinction of HQL is that the FROM clause uses the Java entity class name, and WHERE clause uses Java property names, not column names. Case matters for class names; SQL keywords like SELECT, FROM, WHERE are case-insensitive.",
      code: `Session session = HibernateUtil.getSession();
session.beginTransaction();

// HQL: use entity name 'Employee', property 'salary'
List<Employee> highEarners = session.createQuery(
    "FROM Employee WHERE salary > 50000", Employee.class)
    .list();

// SELECT specific properties
List<String> names = session.createQuery(
    "SELECT e.name FROM Employee e ORDER BY e.name", String.class)
    .list();

session.getTransaction().commit();
session.close();`
    },
    {
      step: 2,
      title: "Named Parameters and JOIN",
      explanation: "HQL supports named parameters with a colon prefix (:paramName), which are safer than positional parameters and more readable. HQL also supports JOIN across entity associations, navigating object relationships rather than writing raw JOIN ON conditions.",
      code: `Session session = HibernateUtil.getSession();
session.beginTransaction();

// Named parameter — prevents SQL injection
List<Employee> result = session.createQuery(
    "FROM Employee e WHERE e.department.name = :deptName",
    Employee.class)
    .setParameter("deptName", "Engineering")
    .list();

// JOIN via object association
List<Object[]> rows = session.createQuery(
    "SELECT e.name, d.name FROM Employee e JOIN e.department d",
    Object[].class)
    .list();

session.getTransaction().commit();
session.close();`
    },
    {
      step: 3,
      title: "HQL vs SQL",
      explanation: "SQL works on tables and columns and is database-vendor specific. HQL works on entity classes and properties, is database-independent, and understands Java inheritance and associations. Hibernate automatically translates HQL to the correct SQL for the configured dialect.",
      code: `// SQL (database-specific, table/column names):
// SELECT e.full_name, d.dept_name
// FROM employees e
// INNER JOIN departments d ON e.dept_id = d.id
// WHERE d.dept_name = 'Engineering'

// Equivalent HQL (entity/property names, database-independent):
String hql = "SELECT e.name, d.name " +
             "FROM Employee e JOIN e.department d " +
             "WHERE d.name = :dept";
List<Object[]> list = session.createQuery(hql, Object[].class)
    .setParameter("dept", "Engineering")
    .list();`
    },
  ],
  keyTakeaways: [
    "HQL uses Java entity class names, not database table names.",
    "HQL uses Java property names, not database column names.",
    "Named parameters (:name) are preferred over positional parameters.",
    "HQL is translated to database-specific SQL by Hibernate at runtime.",
    "HQL supports JOIN via Java object associations, not raw table keys.",
    "HQL queries are database-independent and portable across dialects.",
  ],
  practiceQuestions: [
    mcq("hql-q1", "In HQL, what does the FROM clause reference?", ["Database table names", "SQL view names", "Java entity class names", "Column names"], 2, "HQL is object-oriented. The FROM clause uses the Java entity class name (e.g., FROM Employee), not the underlying database table name (e.g., employees)."),
    mcq("hql-q2", "How are named parameters specified in an HQL query string?", ["Using ? placeholders", "Using :paramName syntax", "Using @paramName syntax", "Using ${paramName} syntax"], 1, "HQL named parameters use a colon prefix: :paramName. They are set with setParameter('paramName', value) and are preferred for readability and safety over positional ? placeholders."),
    coding("hql-c1", "Write an HQL query that retrieves all 'Order' entities where the 'totalAmount' is greater than a named parameter 'minAmount', ordered by totalAmount descending.", `Session session = HibernateUtil.getSession();
session.beginTransaction();

double minAmount = 100.0;
// Write the HQL query with named parameter`, `Session session = HibernateUtil.getSession();
session.beginTransaction();

double minAmount = 100.0;
List<Order> orders = session.createQuery(
    "FROM Order o WHERE o.totalAmount > :minAmount " +
    "ORDER BY o.totalAmount DESC",
    Order.class)
    .setParameter("minAmount", minAmount)
    .list();

session.getTransaction().commit();
session.close();`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const TOPIC_CRITERIA_API = {
  id: "criteria-api",
  title: "Criteria API",
  courseId: "java-advanced",
  section: "orm",
  prev: "hql",
  next: "hibernate-annot",
  introduction: "The JPA Criteria API provides a type-safe, programmatic way to build queries using Java objects instead of query strings. It eliminates string-based query errors caught only at runtime and integrates with IDE code completion and refactoring tools.",
  realWorldAnalogy: {
    title: "Query Builder UI",
    body: "A database GUI like DBeaver has a visual query builder where you select a table, click columns to add to WHERE, and the tool constructs the SQL for you. The Criteria API is that query builder in code form — you compose query pieces as Java objects and the framework assembles the final query."
  },
  conceptSteps: [
    {
      step: 1,
      title: "CriteriaBuilder, CriteriaQuery, and Root",
      explanation: "CriteriaBuilder is the factory for query objects, obtained from the EntityManager. CriteriaQuery defines the result type and structure. Root represents the entity being queried and provides type-safe access to its attributes.",
      code: `import javax.persistence.*;
import javax.persistence.criteria.*;
import java.util.List;

EntityManager em = emf.createEntityManager();
CriteriaBuilder cb = em.getCriteriaBuilder();

// Define result type
CriteriaQuery<Employee> cq = cb.createQuery(Employee.class);

// Root = the entity being queried (FROM Employee)
Root<Employee> root = cq.from(Employee.class);

// Simple "select all" query
cq.select(root);
List<Employee> all = em.createQuery(cq).getResultList();`
    },
    {
      step: 2,
      title: "Adding Predicates for WHERE Clauses",
      explanation: "A Predicate represents a WHERE condition. CriteriaBuilder provides methods like greaterThan, equal, like, and, or to build conditions. Multiple predicates are combined with cb.and() or cb.or() and applied via cq.where().",
      code: `CriteriaBuilder cb = em.getCriteriaBuilder();
CriteriaQuery<Employee> cq = cb.createQuery(Employee.class);
Root<Employee> root = cq.from(Employee.class);

// WHERE salary > 50000 AND department = 'Engineering'
Predicate salaryFilter =
    cb.greaterThan(root.get("salary"), 50000.0);
Predicate deptFilter =
    cb.equal(root.get("department"), "Engineering");

cq.select(root).where(cb.and(salaryFilter, deptFilter));
cq.orderBy(cb.desc(root.get("salary")));

List<Employee> result = em.createQuery(cq).getResultList();`
    },
    {
      step: 3,
      title: "Advantage Over String-Based HQL",
      explanation: "String-based HQL fails at runtime if a property name is misspelled. The Criteria API catches such errors at compile time because property names are accessed as Java code. This makes Criteria queries safer to write and easier to refactor.",
      code: `// HQL — typo in 'sallary' discovered only at runtime:
// session.createQuery("FROM Employee WHERE sallary > 50000")
//   .list(); // runtime HibernateException

// Criteria API — IDE highlights bad property names:
// root.get("sallary")  // IDE warning: no such property

// Combined with JPA metamodel: fully compile-time safe
// root.get(Employee_.salary)  // compile error if renamed

Predicate p = cb.greaterThan(root.<Double>get("salary"), 50000.0);
// Refactoring 'salary' → IDE updates all get("salary") calls`
    },
  ],
  keyTakeaways: [
    "CriteriaBuilder is the factory for all Criteria API objects.",
    "CriteriaQuery defines the query structure and return type.",
    "Root represents the entity in the FROM clause.",
    "Predicate objects represent WHERE conditions; combine with cb.and()/cb.or().",
    "Criteria API provides compile-time safety vs runtime-only HQL strings.",
    "The JPA metamodel enables fully type-safe property references.",
  ],
  practiceQuestions: [
    mcq("criteria-q1", "What is the primary advantage of the Criteria API over HQL strings?", ["It executes faster than HQL", "It is type-safe and catches errors at compile time", "It supports more SQL features than HQL", "It does not require a transaction"], 1, "The Criteria API builds queries using Java objects, allowing the compiler and IDE to catch property name errors. HQL string-based queries can only reveal mistakes like typos at runtime."),
    mcq("criteria-q2", "Which object is used to create WHERE conditions in the Criteria API?", ["CriteriaQuery", "Root", "Predicate", "EntityManager"], 2, "A Predicate represents a conditional expression (WHERE clause). It is created via CriteriaBuilder methods like equal(), greaterThan(), like() and applied to the query via cq.where()."),
    coding("criteria-c1", "Write a Criteria API query to fetch all 'Product' entities where name contains 'phone' (case-insensitive LIKE).", `EntityManager em = emf.createEntityManager();
// Write Criteria API query`, `EntityManager em = emf.createEntityManager();
CriteriaBuilder cb = em.getCriteriaBuilder();
CriteriaQuery<Product> cq = cb.createQuery(Product.class);
Root<Product> root = cq.from(Product.class);

Predicate nameLike = cb.like(
    cb.lower(root.get("name")), "%phone%");
cq.select(root).where(nameLike);

List<Product> products = em.createQuery(cq).getResultList();`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const TOPIC_HIBERNATE_ANNOT = {
  id: "hibernate-annot",
  title: "Hibernate Annotations",
  courseId: "java-advanced",
  section: "orm",
  prev: "criteria-api",
  next: "mapping-types",
  introduction: "Hibernate annotations replace XML mapping files by embedding mapping metadata directly in entity classes. Using standard JPA annotations from the javax.persistence package, you define how Java classes and fields map to database tables and columns.",
  realWorldAnalogy: {
    title: "Labeled Storage Bins",
    body: "Instead of a separate index file listing what belongs in each bin, you stick labels directly on each bin. Annotations are labels stuck directly on Java classes and fields telling Hibernate exactly how to store and retrieve them — no separate XML file needed."
  },
  conceptSteps: [
    {
      step: 1,
      title: "@Entity, @Table, @Id, and @GeneratedValue",
      explanation: "@Entity marks the class as a persistent entity. @Table customizes the table name. @Id designates the primary key field. @GeneratedValue specifies the strategy for auto-generating primary key values (IDENTITY, SEQUENCE, AUTO, TABLE).",
      code: `import javax.persistence.*;

@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;       // auto-increment PK column

    private String name;  // maps to 'name' column by default

    public Employee() {}
    // getters/setters...
}`
    },
    {
      step: 2,
      title: "@Column for Field Customization",
      explanation: "@Column customizes the mapped column's name, length, nullability, and uniqueness. Without @Column, Hibernate maps the field to a column with the same name. Using @Column makes the mapping explicit and documents constraints alongside the Java code.",
      code: `@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "full_name", length = 100, nullable = false)
    private String name;

    @Column(name = "email", unique = true, nullable = false)
    private String email;

    @Column(name = "salary", precision = 10, scale = 2)
    private double salary;

    public Employee() {}
    // getters/setters...
}`
    },
    {
      step: 3,
      title: "@OneToMany, @ManyToOne, and @JoinColumn",
      explanation: "@ManyToOne maps the owning side of a many-to-one relationship (the foreign key side). @OneToMany maps the inverse side and uses mappedBy to reference the field in the owning entity. @JoinColumn specifies the foreign key column name.",
      code: `@Entity
public class Department {
    @Id @GeneratedValue
    private int id;
    private String name;

    @OneToMany(mappedBy = "department")
    private List<Employee> employees;
    // getters/setters...
}

@Entity
public class Employee {
    @Id @GeneratedValue
    private int id;
    private String name;

    @ManyToOne
    @JoinColumn(name = "dept_id")  // FK column in employees table
    private Department department;
    // getters/setters...
}`
    },
  ],
  keyTakeaways: [
    "@Entity marks a class as a Hibernate-managed persistent entity.",
    "@Table overrides the default table name derived from the class name.",
    "@Id designates the primary key; @GeneratedValue sets the generation strategy.",
    "@Column customizes column name, length, nullability, and uniqueness.",
    "@ManyToOne on the FK side; @OneToMany with mappedBy on the inverse side.",
    "@JoinColumn names the foreign key column in the owning table.",
  ],
  practiceQuestions: [
    mcq("hib-annot-q1", "Which annotation marks a field as the primary key in a Hibernate entity?", ["@PrimaryKey", "@Key", "@Id", "@GeneratedValue"], 2, "@Id (from javax.persistence) designates the primary key field of an entity. @GeneratedValue is a companion annotation that specifies how the key value is generated, but @Id alone is required to mark the key."),
    mcq("hib-annot-q2", "What does the 'mappedBy' attribute in @OneToMany indicate?", ["The column name used for the join", "The field in the owning entity that holds the FK", "The table to join to", "The cascade type"], 1, "mappedBy specifies the name of the field in the owning entity (the @ManyToOne side) that owns the foreign key. This tells Hibernate the relationship is already mapped on the other side and avoids creating a redundant join table."),
    coding("hib-annot-c1", "Write an Employee entity with id (auto-generated), name (not null, max 100 chars), and a @ManyToOne reference to a Department entity.", `import javax.persistence.*;

@Entity
public class Employee {
    // Add fields and annotations
}`, `import javax.persistence.*;

@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @ManyToOne
    @JoinColumn(name = "dept_id")
    private Department department;

    public Employee() {}
    public int getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Department getDepartment() { return department; }
    public void setDepartment(Department d) { this.department = d; }
}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const TOPIC_MAPPING_TYPES = {
  id: "mapping-types",
  title: "Mapping Types",
  courseId: "java-advanced",
  section: "orm",
  prev: "hibernate-annot",
  next: "hibernate-caching",
  introduction: "Hibernate supports four types of entity associations: One-to-One, One-to-Many, Many-to-One, and Many-to-Many. Each association can be fetched lazily or eagerly, and the choice has significant performance implications.",
  realWorldAnalogy: {
    title: "Organizational Chart",
    body: "A company has one CEO (one-to-one with the company), one department with many employees (one-to-many), many employees each in one department (many-to-one), and employees who belong to multiple projects with each project having multiple employees (many-to-many). These are the exact four relationship types Hibernate models."
  },
  conceptSteps: [
    {
      step: 1,
      title: "One-to-One and One-to-Many",
      explanation: "@OneToOne maps a relationship where one entity instance is associated with exactly one other. @OneToMany maps a parent entity to a collection of child entities. The collection is typically a List or Set on the parent side with mappedBy pointing to the child's foreign key field.",
      code: `// One-to-One: each Employee has one Passport
@Entity public class Employee {
    @Id @GeneratedValue private int id;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "passport_id")
    private Passport passport;
}

// One-to-Many: one Department has many Employees
@Entity public class Department {
    @Id @GeneratedValue private int id;
    private String name;

    @OneToMany(mappedBy = "department", cascade = CascadeType.ALL)
    private List<Employee> employees = new ArrayList<>();
}`
    },
    {
      step: 2,
      title: "Many-to-Many with @JoinTable",
      explanation: "A many-to-many relationship requires a join table in the database. @JoinTable names the join table and specifies the two foreign key columns. Only the owning side needs @JoinTable; the other side uses mappedBy.",
      code: `@Entity public class Student {
    @Id @GeneratedValue private int id;
    private String name;

    @ManyToMany
    @JoinTable(
        name = "student_course",
        joinColumns = @JoinColumn(name = "student_id"),
        inverseJoinColumns = @JoinColumn(name = "course_id")
    )
    private List<Course> courses = new ArrayList<>();
}

@Entity public class Course {
    @Id @GeneratedValue private int id;
    private String title;

    @ManyToMany(mappedBy = "courses")
    private List<Student> students = new ArrayList<>();
}`
    },
    {
      step: 3,
      title: "FetchType.LAZY vs EAGER",
      explanation: "FetchType.LAZY loads associated data only when the collection or association is first accessed — better for performance when associations are not always needed. FetchType.EAGER loads the association immediately with the parent — simpler but can cause N+1 problems and excess data loading.",
      code: `@Entity public class Department {
    @Id @GeneratedValue private int id;
    private String name;

    // LAZY (default for collections): loaded on demand
    @OneToMany(mappedBy = "department", fetch = FetchType.LAZY)
    private List<Employee> employees;
}

// Default fetch types summary:
// @OneToMany  → LAZY  (collection, load on access)
// @ManyToMany → LAZY  (collection, load on access)
// @ManyToOne  → EAGER (single object, loaded immediately)
// @OneToOne   → EAGER (single object, loaded immediately)`
    },
  ],
  keyTakeaways: [
    "@OneToOne maps a single-instance association; often uses @JoinColumn.",
    "@OneToMany maps a parent to a child collection; use mappedBy on the parent.",
    "@ManyToMany requires a @JoinTable with joinColumns and inverseJoinColumns.",
    "FetchType.LAZY loads associations on first access — better performance.",
    "FetchType.EAGER loads associations immediately — can cause over-fetching.",
    "Collections (@OneToMany, @ManyToMany) default to LAZY; @ManyToOne defaults to EAGER.",
  ],
  practiceQuestions: [
    mcq("map-types-q1", "What annotation and attribute is required on the owning side of a Many-to-Many relationship to specify the join table?", ["@JoinColumn", "@JoinTable with joinColumns and inverseJoinColumns", "@ManyToMany with tableName", "@Table with secondaryTable"], 1, "@JoinTable specifies the join table name and the two foreign key columns. It is placed on the owning side of the @ManyToMany relationship. The non-owning side uses mappedBy."),
    mcq("map-types-q2", "Which FetchType is the default for a @OneToMany collection?", ["EAGER", "LAZY", "SELECT", "JOIN"], 1, "@OneToMany and @ManyToMany collections default to FetchType.LAZY — associated collections are loaded from the database only when first accessed, not when the parent entity is loaded."),
    coding("map-types-c1", "Write a Book entity with a Many-to-Many relationship to Author, specifying the join table 'book_author' with foreign keys 'book_id' and 'author_id'.", `@Entity public class Book {
    @Id @GeneratedValue private int id;
    private String title;
    // Add Many-to-Many to Author
}`, `import javax.persistence.*;
import java.util.*;

@Entity
public class Book {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String title;

    @ManyToMany
    @JoinTable(
        name = "book_author",
        joinColumns = @JoinColumn(name = "book_id"),
        inverseJoinColumns = @JoinColumn(name = "author_id")
    )
    private List<Author> authors = new ArrayList<>();

    public Book() {}
    public int getId() { return id; }
    public String getTitle() { return title; }
    public void setTitle(String t) { this.title = t; }
    public List<Author> getAuthors() { return authors; }
}`),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const TOPIC_HIBERNATE_CACHING = {
  id: "hibernate-caching",
  title: "Caching",
  courseId: "java-advanced",
  section: "orm",
  prev: "mapping-types",
  next: "spring-intro",
  introduction: "Hibernate provides a multi-level caching system to reduce database round trips. First-level cache is built in and automatic; second-level cache is optional and configurable with providers like EhCache; the query cache stores results of specific HQL/Criteria queries.",
  realWorldAnalogy: {
    title: "Bookshelf and Library",
    body: "When you read a book, you keep it on your desk (L1 cache — your session). Frequently referenced books go on an office bookshelf shared with colleagues (L2 cache — SessionFactory-wide). A reading list of compiled results is the query cache. Each level saves a trip to the central library (database)."
  },
  conceptSteps: [
    {
      step: 1,
      title: "First-Level Cache — Session Scoped",
      explanation: "The first-level (L1) cache is automatically enabled for every Hibernate Session. Within a single Session, if you load the same entity by ID twice, Hibernate returns the cached instance on the second call without hitting the database. The cache is destroyed when the Session is closed.",
      code: `Session session = HibernateUtil.getSession();
session.beginTransaction();

// First load — hits the database (SELECT issued)
Employee e1 = session.get(Employee.class, 1);

// Second load within the SAME session — L1 cache hit, no DB query
Employee e2 = session.get(Employee.class, 1);

System.out.println(e1 == e2); // true — same cached instance

// Manual eviction from L1 cache:
session.evict(e1);

session.getTransaction().commit();
session.close(); // L1 cache destroyed with the session`
    },
    {
      step: 2,
      title: "Second-Level Cache — SessionFactory Scoped",
      explanation: "The L2 cache is shared across all Sessions of a SessionFactory and persists between requests. It must be explicitly enabled in configuration and a cache provider (e.g., EhCache) must be on the classpath. Entities opt in with the @Cache annotation.",
      code: `// 1. Add to hibernate.cfg.xml:
// <property name="hibernate.cache.use_second_level_cache">true</property>
// <property name="hibernate.cache.region.factory_class">
//     org.hibernate.cache.ehcache.EhCacheRegionFactory
// </property>

// 2. Annotate the entity to cache:
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

@Entity
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
public class Employee {
    @Id @GeneratedValue private int id;
    private String name;
    // ...
}
// Employee instances now survive across Sessions until evicted/expired`
    },
    {
      step: 3,
      title: "Query Cache",
      explanation: "The query cache stores the result sets of specific queries (as a list of IDs) so repeated identical queries skip the database. It depends on the L2 cache being enabled and must be explicitly activated per query with setCacheable(true).",
      code: `// Enable query cache in hibernate.cfg.xml:
// <property name="hibernate.cache.use_query_cache">true</property>

Session session = HibernateUtil.getSession();
session.beginTransaction();

// Mark this query as cacheable
List<Employee> engineers = session.createQuery(
    "FROM Employee WHERE department = :dept", Employee.class)
    .setParameter("dept", "Engineering")
    .setCacheable(true)           // enable query cache
    .setCacheRegion("dept-cache") // optional named region
    .list();

// Identical second call — served from query cache, no DB round-trip
session.getTransaction().commit();
session.close();`
    },
  ],
  keyTakeaways: [
    "L1 cache is automatic, Session-scoped, and always enabled.",
    "Within one Session, identical ID lookups return the cached instance.",
    "L2 cache is SessionFactory-scoped, optional, and requires a provider like EhCache.",
    "@Cache annotation on an entity opts it into L2 caching.",
    "Query cache stores result sets of specific queries; requires L2 cache to be enabled.",
    "Use setCacheable(true) on a query to enable query cache for that query.",
  ],
  practiceQuestions: [
    mcq("hib-cache-q1", "What is the scope of Hibernate's first-level cache?", ["Application-wide", "SessionFactory", "Single Session", "Single transaction"], 2, "The first-level cache is scoped to a single Session. It is automatically enabled and stores entity instances loaded within that session. When the Session closes, the L1 cache is discarded."),
    mcq("hib-cache-q2", "What must be enabled for the Hibernate query cache to work?", ["Only hibernate.cache.use_query_cache=true", "The second-level cache must also be enabled", "A dedicated query cache provider", "The show_sql property"], 1, "The query cache is built on top of the second-level cache infrastructure. Both hibernate.cache.use_second_level_cache and hibernate.cache.use_query_cache must be set to true, and a cache provider must be configured."),
    coding("hib-cache-c1", "Show the hibernate.cfg.xml properties needed to enable EhCache as L2 cache and query cache, then write a cacheable HQL query for all active users.", `<!-- hibernate.cfg.xml properties -->
<!-- ... -->

// Then write the cacheable query:`, `<!-- hibernate.cfg.xml properties -->
<!-- <property name="hibernate.cache.use_second_level_cache">true</property>     -->
<!-- <property name="hibernate.cache.region.factory_class">                      -->
<!--     org.hibernate.cache.ehcache.EhCacheRegionFactory                        -->
<!-- </property>                                                                  -->
<!-- <property name="hibernate.cache.use_query_cache">true</property>            -->

// Cacheable HQL query
List<User> activeUsers = session.createQuery(
    "FROM User u WHERE u.active = true", User.class)
    .setCacheable(true)
    .list();`),
  ],
};

// ─── Export Map ───────────────────────────────────────────────────────────────

export const ADV_JAVA_PART4 = {
  "java-advanced::javabeans::bean-properties":    TOPIC_BEAN_PROPERTIES,
  "java-advanced::javabeans::bean-getset":         TOPIC_BEAN_GETSET,
  "java-advanced::javabeans::bean-lifecycle":      TOPIC_BEAN_LIFECYCLE,
  "java-advanced::javabeans::beans-in-jsp":        TOPIC_BEANS_IN_JSP,
  "java-advanced::orm::orm-intro":                 TOPIC_ORM_INTRO,
  "java-advanced::orm::hibernate-arch":            TOPIC_HIBERNATE_ARCH,
  "java-advanced::orm::hibernate-config":          TOPIC_HIBERNATE_CONFIG,
  "java-advanced::orm::session-factory":           TOPIC_SESSION_FACTORY,
  "java-advanced::orm::hibernate-crud":            TOPIC_HIBERNATE_CRUD,
  "java-advanced::orm::hql":                       TOPIC_HQL,
  "java-advanced::orm::criteria-api":              TOPIC_CRITERIA_API,
  "java-advanced::orm::hibernate-annot":           TOPIC_HIBERNATE_ANNOT,
  "java-advanced::orm::mapping-types":             TOPIC_MAPPING_TYPES,
  "java-advanced::orm::hibernate-caching":         TOPIC_HIBERNATE_CACHING,
};
