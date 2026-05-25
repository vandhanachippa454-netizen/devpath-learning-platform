// topicsAdvancedJava_part10.js — Advanced Java: Interview Topics
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─── iv-servlet-vs-jsp ───────────────────────────────────────────────────────
const TOPIC_IV_SERVLET_VS_JSP = {
  id: "iv-servlet-vs-jsp",
  title: "Servlet vs JSP",
  section: "interview-adv",
  prev: "env-config",
  next: "iv-hibernate-jdbc",
  analogy: "Chef (Servlet) vs recipe card (JSP) — both produce food (response) but different roles",
  conceptSteps: [
    {
      step: 1,
      content: `**Q: What is a Servlet?**
A: A Java class that processes HTTP requests and generates responses on the server side. HTML is written inside Java code using \`out.println("<html>")\`. It is compiled and runs as a Java class.

**Q: What is JSP?**
A: JSP (JavaServer Pages) is HTML with embedded Java code (scriptlets). The container translates the .jsp file into a Servlet behind the scenes, then compiles and runs it. Better suited for presentation.

| Feature       | Servlet                          | JSP                              |
|---------------|----------------------------------|----------------------------------|
| Role          | Controller / business logic      | View / presentation              |
| Focus         | Java logic                       | HTML output                      |
| File type     | .java file                       | .jsp file                        |
| HTML mixing   | Hard — out.println() everywhere  | Easy — write HTML directly       |
| Compilation   | Explicit javac                   | Auto-translated by container     |`
    },
    {
      step: 2,
      content: `**Q: Lifecycle differences?**
A: Both eventually become Servlets. JSP has an extra initial step: on the first request the container translates the .jsp into a .java Servlet, then compiles it. Subsequent requests skip translation.

**Q: When to use a Servlet?**
A: Controller logic, no direct HTML output, REST API endpoints, handling redirects/forwards, reading request parameters.

**Q: When to use JSP?**
A: HTML-heavy responses, template rendering, displaying form results, rendering view data passed from a Servlet.

**Q: Can Servlet and JSP work together?**
A: Yes — this is the classic MVC pattern: Servlet acts as the Controller (processes logic, sets attributes), then forwards to a JSP as the View (\`request.getRequestDispatcher("result.jsp").forward(req, resp)\`).`
    },
    {
      step: 3,
      content: `**Q: Can JSP include a Servlet?**
A: Yes — via \`<jsp:include page="..."\>\` or by using \`RequestDispatcher.include()\` inside a scriptlet.

**Q: Performance?**
A: Servlet is slightly faster because there is no translation step. After the first JSP request (when translation occurs), subsequent performance is equivalent since JSP becomes a Servlet.

**Q: Is JSP dead?**
A: JSP still exists in many legacy enterprise applications but is no longer the preferred view technology. Modern Spring Boot apps use Thymeleaf, Freemarker, or front-end frameworks (React/Angular) instead.

\`\`\`java
// Same "Hello User" — as a Servlet
@WebServlet("/hello")
public class HelloServlet extends HttpServlet {
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        String name = req.getParameter("name");
        res.setContentType("text/html");
        PrintWriter out = res.getWriter();
        out.println("<html><body><h1>Hello, " + name + "!</h1></body></html>");
    }
}

// Same "Hello User" — as a JSP (hello.jsp)
<%@ page contentType="text/html" %>
<html>
<body>
  <h1>Hello, <%= request.getParameter("name") %>!</h1>
</body>
</html>
\`\`\``
    }
  ],
  exercises: [
    mcq(
      "iv-servlet-vs-jsp-mcq1",
      "In the classic MVC pattern using Servlet and JSP, what is the recommended role for each?",
      [
        "A) Servlet as View, JSP as Controller",
        "B) Servlet as Controller, JSP as View",
        "C) Both Servlet and JSP as Controllers",
        "D) JSP for all roles, Servlet is unnecessary"
      ],
      "B",
      "In MVC with Servlet/JSP: Servlet handles request processing, business logic, and forwards to JSP. JSP renders the HTML response using data placed in request/session attributes by the Servlet."
    ),
    mcq(
      "iv-servlet-vs-jsp-mcq2",
      "What extra step does a JSP go through compared to a Servlet on the very first request?",
      [
        "A) JSP is compiled using javac before deployment",
        "B) JSP is translated into a Servlet class by the container, then compiled",
        "C) JSP requires a separate classloader",
        "D) JSP connects to the database before rendering"
      ],
      "B",
      "On the first request, the JSP container translates the .jsp file into a Java Servlet source file, then compiles it to a .class file. Subsequent requests use the already-compiled class, so there is no extra overhead after the first hit."
    ),
    coding(
      "iv-servlet-vs-jsp-coding1",
      `Write a Servlet that reads a 'username' request parameter and forwards to a JSP named 'welcome.jsp', passing the username as a request attribute. Then write the welcome.jsp that displays it.`,
      `// GreetingServlet.java
@WebServlet("/greet")
public class GreetingServlet extends HttpServlet {
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        // TODO: read "username" parameter, set as attribute, forward to welcome.jsp
    }
}

// welcome.jsp
<%@ page contentType="text/html" %>
<html><body>
  <!-- TODO: display the username attribute -->
</body></html>`,
      `// GreetingServlet.java
@WebServlet("/greet")
public class GreetingServlet extends HttpServlet {
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        String username = req.getParameter("username");
        if (username == null || username.isEmpty()) {
            username = "Guest";
        }
        req.setAttribute("username", username);
        req.getRequestDispatcher("/welcome.jsp").forward(req, res);
    }
}

// welcome.jsp
<%@ page contentType="text/html" %>
<html>
<body>
  <h1>Welcome, \${username}!</h1>
  <p>You are now logged in.</p>
</body>
</html>`
    )
  ]
};

// ─── iv-hibernate-jdbc ───────────────────────────────────────────────────────
const TOPIC_IV_HIBERNATE_JDBC = {
  id: "iv-hibernate-jdbc",
  title: "Hibernate vs JDBC",
  section: "interview-adv",
  prev: "iv-servlet-vs-jsp",
  next: "iv-spring-vs-boot",
  analogy: "Manual transmission (JDBC) vs automatic (Hibernate) — automatic easier, manual more control",
  conceptSteps: [
    {
      step: 1,
      content: `**Q: What is JDBC?**
A: JDBC (Java Database Connectivity) is the raw Java API for database connectivity. You write SQL manually, execute it via \`PreparedStatement\`, and manually map each \`ResultSet\` column to object fields. Very verbose boilerplate: open connection → prepare statement → execute → iterate ResultSet → close resources.

**Q: What is Hibernate?**
A: Hibernate is an ORM (Object-Relational Mapping) framework. It maps Java objects (entities) to database tables automatically using annotations like \`@Entity\`, \`@Table\`, \`@Column\`. It generates SQL, handles caching, supports lazy loading, and manages transactions.

**Q: When to use JDBC over Hibernate?**
A: Performance-critical SQL with complex hand-tuned queries, stored procedure calls, bulk inserts, complex joins that are awkward to express in HQL, or when you need fine-grained SQL control.`
    },
    {
      step: 2,
      content: `**Q: Hibernate advantages over JDBC?**
A:
- No SQL boilerplate — \`session.save(emp)\` instead of 10 lines of JDBC
- HQL (Hibernate Query Language) is portable across databases
- First-level cache (Session) and second-level cache (SessionFactory/EhCache)
- Lazy loading — related entities loaded only when accessed
- Automatic schema generation (\`hbm2ddl.auto=update\`)
- Dialect abstraction — switch DB by changing one config property

**Q: Hibernate disadvantages?**
A: Learning curve, performance overhead for simple queries, can hide SQL (makes tuning hard), and the notorious N+1 query problem.

**Q: What is the N+1 problem?**
A: When fetching N parent records, Hibernate issues 1 extra SQL query per parent to load child collections — total N+1 queries. Fix with \`@EntityGraph\`, \`JOIN FETCH\` in JPQL, or \`FetchType.EAGER\` where appropriate.

\`\`\`java
// N+1 problem
List<Department> depts = session.createQuery("FROM Department", Department.class).list();
for (Department d : depts) {
    d.getEmployees().size(); // fires 1 SQL per department!
}

// Fix with JOIN FETCH
List<Department> depts = session.createQuery(
    "SELECT DISTINCT d FROM Department d JOIN FETCH d.employees", Department.class).list();
\`\`\``
    },
    {
      step: 3,
      content: `**Q: JPA vs Hibernate?**
A: JPA (Jakarta Persistence API) is a specification — it defines the interfaces (\`EntityManager\`, \`@Entity\`, \`@Id\`, etc.) in the \`jakarta.persistence\` package. Hibernate is the most popular implementation of JPA. Code to the JPA interface for portability; Hibernate provides the runtime.

**Q: How does Hibernate caching work?**
A: Two levels:
- **First-level cache**: tied to \`Session\` scope — automatic, always on, within a single transaction
- **Second-level cache**: tied to \`SessionFactory\` — shared across sessions, optional, configure EhCache/Redis

\`\`\`java
// Plain JDBC — Employee insert (verbose)
Connection conn = DriverManager.getConnection(URL, USER, PASS);
PreparedStatement ps = conn.prepareStatement(
    "INSERT INTO employee(id, name, salary) VALUES (?, ?, ?)");
ps.setInt(1, emp.getId());
ps.setString(2, emp.getName());
ps.setDouble(3, emp.getSalary());
ps.executeUpdate();
ps.close(); conn.close();

// Hibernate — same insert (concise)
@Entity @Table(name="employee")
public class Employee {
    @Id private int id;
    private String name;
    private double salary;
    // getters/setters
}

Session session = sessionFactory.openSession();
Transaction tx = session.beginTransaction();
session.save(new Employee(1, "Alice", 75000));
tx.commit();
session.close();
\`\`\``
    }
  ],
  exercises: [
    mcq(
      "iv-hibernate-jdbc-mcq1",
      "What is the N+1 query problem in Hibernate and how is it typically fixed?",
      [
        "A) Fetching N rows with 1 query is slow — fix by using JDBC instead",
        "B) For N parent records, N extra queries fire for children — fix with JOIN FETCH or @EntityGraph",
        "C) N+1 refers to connection pool exhaustion — fix by increasing pool size",
        "D) N+1 means the first query fails and retries N times — fix with retry logic"
      ],
      "B",
      "The N+1 problem: loading N parents triggers 1 SQL per parent for lazy collections — N+1 total queries. Fix with JOIN FETCH in JPQL ('SELECT d FROM Dept d JOIN FETCH d.employees') or @EntityGraph to load associations in one query."
    ),
    mcq(
      "iv-hibernate-jdbc-mcq2",
      "What is the relationship between JPA and Hibernate?",
      [
        "A) JPA and Hibernate are competing ORMs with no relation",
        "B) JPA is a specification (interface); Hibernate is its most popular implementation",
        "C) Hibernate is a specification; JPA is Hibernate's proprietary API",
        "D) JPA replaced Hibernate completely in Java EE 7"
      ],
      "B",
      "JPA (Jakarta Persistence API) defines the standard ORM API — annotations like @Entity, @Id, EntityManager interface. Hibernate implements this specification. Coding to JPA interfaces means you can swap Hibernate for EclipseLink or OpenJPA without changing application code."
    ),
    coding(
      "iv-hibernate-jdbc-coding1",
      `Using Hibernate/JPA, create an Employee entity and write a repository method that finds all employees with salary greater than a given amount using JPQL.`,
      `// Employee.java
@Entity
@Table(name = "employees")
public class Employee {
    // TODO: add @Id, id, name, salary fields with annotations
}

// EmployeeRepository.java
public class EmployeeRepository {
    private EntityManager em;

    public EmployeeRepository(EntityManager em) {
        this.em = em;
    }

    // TODO: find all employees where salary > minSalary using JPQL
    public List<Employee> findBySalaryGreaterThan(double minSalary) {
        return null;
    }
}`,
      `// Employee.java
@Entity
@Table(name = "employees")
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private double salary;

    public Employee() {}
    public Employee(String name, double salary) {
        this.name = name;
        this.salary = salary;
    }
    // getters and setters
    public Long getId() { return id; }
    public String getName() { return name; }
    public double getSalary() { return salary; }
    public void setSalary(double salary) { this.salary = salary; }
}

// EmployeeRepository.java
public class EmployeeRepository {
    private EntityManager em;

    public EmployeeRepository(EntityManager em) {
        this.em = em;
    }

    public List<Employee> findBySalaryGreaterThan(double minSalary) {
        return em.createQuery(
            "SELECT e FROM Employee e WHERE e.salary > :minSalary ORDER BY e.salary DESC",
            Employee.class
        ).setParameter("minSalary", minSalary).getResultList();
    }

    public void save(Employee emp) {
        em.getTransaction().begin();
        em.persist(emp);
        em.getTransaction().commit();
    }
}`
    )
  ]
};

// ─── iv-spring-vs-boot ───────────────────────────────────────────────────────
const TOPIC_IV_SPRING_VS_BOOT = {
  id: "iv-spring-vs-boot",
  title: "Spring vs Spring Boot",
  section: "interview-adv",
  prev: "iv-hibernate-jdbc",
  next: "iv-rest-vs-soap",
  analogy: "IKEA flat-pack (Spring) vs fully assembled furniture (Spring Boot)",
  conceptSteps: [
    {
      step: 1,
      content: `**Q: What is the Spring Framework?**
A: A comprehensive Java enterprise framework providing: IoC container, Dependency Injection, AOP, Spring MVC, Spring Data, Spring Security, Spring Batch, and more. Requires significant manual configuration — \`applicationContext.xml\` or \`@Configuration\` classes, \`web.xml\`, separate Maven dependencies for each module, explicit DataSource/TransactionManager beans.

**Q: What is Spring Boot?**
A: An opinionated wrapper around Spring that eliminates boilerplate configuration:
- **Auto-configuration**: detects classpath dependencies and configures beans automatically
- **Starter POMs**: \`spring-boot-starter-web\` bundles Spring MVC + Tomcat + Jackson + validation
- **Embedded server**: Tomcat/Jetty/Undertow bundled — no separate server install
- **Production-ready Actuator**: \`/actuator/health\`, \`/actuator/metrics\` out of the box
- **Fat JAR**: \`java -jar app.jar\` — self-contained deployment`
    },
    {
      step: 2,
      content: `**Q: Key differences between Spring and Spring Boot?**

| Aspect            | Spring Framework              | Spring Boot                        |
|-------------------|-------------------------------|------------------------------------|
| Configuration     | Explicit (XML or @Config)     | Convention over config (auto)      |
| Deployment        | WAR to external container     | Fat JAR with embedded server       |
| Server            | External Tomcat/JBoss needed  | Embedded Tomcat/Jetty included     |
| Boilerplate       | High — many config beans      | Minimal — starters handle it       |
| Monitoring        | Manual setup                  | Actuator built-in                  |
| XML config        | Common                        | No XML needed                      |

**Q: Does Spring Boot replace Spring?**
A: No — Spring Boot IS Spring, just with auto-configuration on top. All Spring modules (MVC, Data, Security) are still used; Boot just removes the setup overhead.

**Q: When to use Spring (not Boot)?**
A: Existing web containers (deploy WAR to JBoss/WebLogic), legacy enterprise apps with established infrastructure, or when you need full manual control over every configuration detail.`
    },
    {
      step: 3,
      content: `**Q: What does @SpringBootApplication do?**
A: It is a composed annotation equivalent to:
- \`@Configuration\` — marks class as bean source
- \`@ComponentScan\` — scans sub-packages for @Component, @Service, @Repository, @Controller
- \`@EnableAutoConfiguration\` — triggers Spring Boot's auto-configuration mechanism

**Q: How does auto-configuration work?**
A: Spring Boot reads \`META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports\` (Boot 3) or \`spring.factories\` (Boot 2). Each listed class is a \`@Configuration\` with \`@Conditional\` annotations — applied only when conditions are met (e.g., \`@ConditionalOnClass(DataSource.class)\` wires a DataSource only if a driver is on the classpath).

\`\`\`java
// Spring MVC REST controller — verbose setup required
// Need: DispatcherServlet in web.xml, applicationContext.xml,
// Jackson bean, ContentNegotiationManager...
@Controller
public class HelloController {
    @RequestMapping(value = "/hello", method = RequestMethod.GET,
                    produces = "application/json")
    @ResponseBody
    public Map<String,String> hello() {
        return Collections.singletonMap("message", "Hello World");
    }
}

// Spring Boot REST controller — zero extra config
@RestController           // @Controller + @ResponseBody
public class HelloController {
    @GetMapping("/hello") // shorthand for @RequestMapping(GET)
    public Map<String,String> hello() {
        return Map.of("message", "Hello World");
    }
}
// main class
@SpringBootApplication
public class App {
    public static void main(String[] args) {
        SpringApplication.run(App.class, args); // starts embedded Tomcat
    }
}
\`\`\``
    }
  ],
  exercises: [
    mcq(
      "iv-spring-vs-boot-mcq1",
      "Which combination of annotations is @SpringBootApplication equivalent to?",
      [
        "A) @Component + @Autowired + @Bean",
        "B) @Configuration + @ComponentScan + @EnableAutoConfiguration",
        "C) @Controller + @Service + @Repository",
        "D) @EnableWebMvc + @EnableTransactionManagement + @EnableJpaRepositories"
      ],
      "B",
      "@SpringBootApplication is a meta-annotation composing @Configuration (marks it as config class), @ComponentScan (auto-discovers components in sub-packages), and @EnableAutoConfiguration (triggers classpath-based auto-wiring of beans)."
    ),
    mcq(
      "iv-spring-vs-boot-mcq2",
      "What is the primary mechanism Spring Boot uses to decide whether to auto-configure a bean?",
      [
        "A) Reading application.properties for every possible bean setting",
        "B) Scanning all JAR files for @Bean annotations",
        "C) @Conditional annotations (e.g., @ConditionalOnClass) that apply config only when conditions are met",
        "D) Requiring developers to explicitly list all beans in a bootstrap.yml"
      ],
      "C",
      "Spring Boot auto-configuration classes use @Conditional variants: @ConditionalOnClass (configure only if class is present), @ConditionalOnMissingBean (back off if user defined own bean), @ConditionalOnProperty (enable via config property). This makes it non-intrusive."
    ),
    coding(
      "iv-spring-vs-boot-coding1",
      `Create a minimal Spring Boot REST controller for a 'Product' resource with GET /products (returns list) and POST /products (accepts JSON body). Include the main application class.`,
      `// Product.java
public class Product {
    // TODO: id, name, price fields
}

// ProductController.java
// TODO: @RestController with GET and POST endpoints

// Application.java
// TODO: main class with @SpringBootApplication`,
      `// Product.java
public class Product {
    private Long id;
    private String name;
    private double price;

    public Product() {}
    public Product(Long id, String name, double price) {
        this.id = id; this.name = name; this.price = price;
    }
    public Long getId() { return id; }
    public String getName() { return name; }
    public double getPrice() { return price; }
    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setPrice(double price) { this.price = price; }
}

// ProductController.java
@RestController
@RequestMapping("/products")
public class ProductController {
    private final List<Product> products = new ArrayList<>(List.of(
        new Product(1L, "Laptop", 999.99),
        new Product(2L, "Mouse", 29.99)
    ));
    private long nextId = 3L;

    @GetMapping
    public List<Product> getAllProducts() {
        return products;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Product createProduct(@RequestBody Product product) {
        product.setId(nextId++);
        products.add(product);
        return product;
    }
}

// Application.java
@SpringBootApplication
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}`
    )
  ]
};

// ─── iv-rest-vs-soap ─────────────────────────────────────────────────────────
const TOPIC_IV_REST_VS_SOAP = {
  id: "iv-rest-vs-soap",
  title: "REST vs SOAP",
  section: "interview-adv",
  prev: "iv-spring-vs-boot",
  next: "iv-di",
  analogy: "Fax machine (SOAP — formal, slow, reliable) vs email (REST — fast, flexible, widely used)",
  conceptSteps: [
    {
      step: 1,
      content: `**Q: What is SOAP?**
A: SOAP (Simple Object Access Protocol) is a strict messaging protocol:
- **XML only** — request and response must be valid XML wrapped in SOAP Envelope
- **WSDL contract** — Web Service Definition Language formally describes operations and types
- **Operations-based URLs** — e.g., \`/UserService\` with action \`getUserById\`
- **WS-* standards** — WS-Security for message-level encryption/signing, WS-ReliableMessaging for guaranteed delivery, WS-AtomicTransaction for distributed transactions

**Q: What is REST?**
A: REST (Representational State Transfer) is an architectural style:
- **Any format** — JSON preferred, also XML, plain text
- **Resource-based URLs** — e.g., \`GET /users/123\`, \`POST /orders\`
- **HTTP verbs** carry meaning — GET (read), POST (create), PUT (update), DELETE (remove)
- **Stateless** — each request self-contained, no server-side session per client
- **Uses standard HTTP** — caching headers, status codes, content negotiation

**Q: SOAP advantages?**
A: Built-in WS-Security (message-level), WS-ReliableMessaging, formal WSDL contract (tooling generates client code), enterprise standards compliance, works over any transport (SMTP, JMS, not just HTTP).`
    },
    {
      step: 2,
      content: `**Q: REST advantages over SOAP?**
A:
- Simpler to learn and implement
- Lightweight — JSON much smaller than verbose XML SOAP envelope
- Human-readable responses easy to debug
- Cacheable (GET requests cache at HTTP layer)
- Language and platform agnostic — any HTTP client works
- Better performance for web/mobile clients

**Q: Which is faster?**
A: REST + JSON is significantly faster. SOAP XML envelope adds substantial overhead: parsing, namespace handling, and verbosity. A simple "get user" response might be 50 bytes in JSON vs 500 bytes in SOAP/XML.

**Q: When to choose SOAP?**
A: Banking and financial transactions requiring WS-Security, enterprise B2B integrations with formal WSDL contracts, systems requiring WS-ReliableMessaging, or integrating with existing SOAP-based systems (ERPs, legacy BPEL processes).`
    },
    {
      step: 3,
      content: `**Q: Can REST be secure?**
A: Yes — REST + HTTPS + JWT Bearer tokens + OAuth2 authorization framework + API keys is a robust security model. HTTPS provides transport-level security (equivalent to SOAP's transport security), JWT provides stateless authentication, OAuth2 handles authorization flows.

**Q: What is the WSDL equivalent for REST?**
A: OpenAPI Specification (formerly Swagger) — describes REST endpoints, parameters, request/response schemas in YAML/JSON. Tools generate client code, server stubs, and interactive docs (Swagger UI).

\`\`\`xml
<!-- SOAP request — get user by ID -->
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:usr="http://example.com/users">
  <soapenv:Header>
    <wsse:Security><!-- WS-Security token --></wsse:Security>
  </soapenv:Header>
  <soapenv:Body>
    <usr:getUserByIdRequest>
      <usr:userId>123</usr:userId>
    </usr:getUserByIdRequest>
  </soapenv:Body>
</soapenv:Envelope>
\`\`\`

\`\`\`http
GET /users/123 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGci...
Accept: application/json

// Response:
{
  "id": 123,
  "name": "Alice",
  "email": "alice@example.com"
}
\`\`\``
    }
  ],
  exercises: [
    mcq(
      "iv-rest-vs-soap-mcq1",
      "Which feature of SOAP makes it preferred in banking and financial enterprise systems?",
      [
        "A) SOAP is faster than REST for financial calculations",
        "B) SOAP uses JSON which is more secure than XML",
        "C) WS-Security provides message-level encryption/signing and WS-ReliableMessaging ensures delivery",
        "D) SOAP automatically generates database schemas for transactions"
      ],
      "C",
      "SOAP's WS-* standards provide enterprise-grade features: WS-Security for message-level signing and encryption (not just transport), WS-ReliableMessaging for guaranteed delivery acknowledgment, and WS-AtomicTransaction for distributed two-phase commit — critical for financial transactions."
    ),
    mcq(
      "iv-rest-vs-soap-mcq2",
      "What is the REST equivalent of SOAP's WSDL for describing an API contract?",
      [
        "A) JSON Schema",
        "B) RAML (RESTful API Modeling Language) only",
        "C) OpenAPI Specification (formerly Swagger)",
        "D) GraphQL Schema Definition Language"
      ],
      "C",
      "OpenAPI Specification (OAS) is the standard REST API description format. It defines endpoints, HTTP methods, parameters, request/response schemas in YAML or JSON. Tools like Swagger UI generate interactive documentation, and code generators create client SDKs from the spec."
    ),
    coding(
      "iv-rest-vs-soap-coding1",
      `Write a Spring Boot REST controller for a 'User' resource that demonstrates proper REST design: GET /users/{id} returns user or 404, DELETE /users/{id} returns 204 no content.`,
      `@RestController
@RequestMapping("/users")
public class UserController {
    private Map<Long, User> users = new HashMap<>();

    // TODO: GET /users/{id} — return user or 404 ResponseEntity
    // TODO: DELETE /users/{id} — return 204 or 404
}`,
      `@RestController
@RequestMapping("/users")
public class UserController {
    private final Map<Long, User> users = new HashMap<>(Map.of(
        1L, new User(1L, "Alice", "alice@example.com"),
        2L, new User(2L, "Bob", "bob@example.com")
    ));

    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        User user = users.get(id);
        if (user == null) {
            return ResponseEntity.notFound().build(); // 404
        }
        return ResponseEntity.ok(user); // 200 with body
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        if (!users.containsKey(id)) {
            return ResponseEntity.notFound().build(); // 404
        }
        users.remove(id);
        return ResponseEntity.noContent().build(); // 204 No Content
    }
}

// User.java
public record User(Long id, String name, String email) {}`
    )
  ]
};

// ─── iv-di ───────────────────────────────────────────────────────────────────
const TOPIC_IV_DI = {
  id: "iv-di",
  title: "Dependency Injection",
  section: "interview-adv",
  prev: "iv-rest-vs-soap",
  next: "iv-ioc",
  analogy: "Restaurant ordering (DI) vs cooking yourself (new keyword) — you get what you need without knowing how it's made",
  conceptSteps: [
    {
      step: 1,
      content: `**Q: What is Dependency Injection?**
A: DI is a design pattern where an object receives its dependencies from an external source rather than creating them itself. The dependent object declares what it needs (via constructor, setter, or field), and a DI container or calling code provides the concrete implementation.

**Q: DI vs the new keyword?**

| Approach        | \`new\` keyword                        | Dependency Injection                    |
|-----------------|----------------------------------------|-----------------------------------------|
| Coupling        | Tight — hardcoded concrete class       | Loose — depends on interface            |
| Testing         | Hard — cannot mock                     | Easy — inject mock/stub                 |
| Flexibility     | Fixed at compile time                  | Swap implementation at runtime/config   |
| Lifecycle       | Caller manages memory                  | Container manages lifecycle             |

**Q: What is a DI container?**
A: A framework component that manages object creation and dependency wiring. It scans for components, resolves their dependencies, creates instances in the right order, and manages their lifecycle. Spring's IoC container is the most widely used Java DI container.`
    },
    {
      step: 2,
      content: `**Q: Types of Dependency Injection?**

**1. Constructor Injection (recommended)**
\`\`\`java
@Service
public class OrderService {
    private final PaymentGateway gateway; // final — immutable
    public OrderService(PaymentGateway gateway) { // explicit contract
        this.gateway = gateway;
    }
}
\`\`\`
Benefits: required deps guaranteed, object fully initialized, works in plain JUnit (no DI container needed), thread-safe (final field).

**2. Setter Injection (optional dependencies)**
\`\`\`java
@Service
public class ReportService {
    private EmailSender emailSender; // optional
    @Autowired(required = false)
    public void setEmailSender(EmailSender emailSender) {
        this.emailSender = emailSender;
    }
}
\`\`\`

**3. Field Injection (discouraged)**
\`\`\`java
@Service
public class UserService {
    @Autowired // directly on field — avoid this
    private UserRepository repo;
}
\`\`\`
Problems: cannot test without DI container, hides dependencies (not visible in constructor), breaks immutability.

**Q: Why is constructor injection preferred?**
A: No partially-initialized objects possible, dependencies are immutable (\`final\`), dependencies are explicit and visible, works in plain unit tests without Spring context.`
    },
    {
      step: 3,
      content: `**Q: Spring DI in action?**
A: \`@Component\` (or \`@Service\`, \`@Repository\`) marks a class for detection by \`@ComponentScan\`. Spring creates a bean and injects it where \`@Autowired\` is found. If multiple beans match by type, use \`@Qualifier("beanName")\` to select one.

\`\`\`java
// Interface (abstraction)
public interface NotificationService {
    void send(String message);
}

// Implementation
@Service("emailNotification")
public class EmailNotificationService implements NotificationService {
    public void send(String message) { /* send email */ }
}

// Consumer — constructor injection
@Service
public class OrderService {
    private final NotificationService notificationService;
    public OrderService(@Qualifier("emailNotification")
                        NotificationService notificationService) {
        this.notificationService = notificationService;
    }
    public void placeOrder(Order order) {
        // business logic...
        notificationService.send("Order placed: " + order.getId());
    }
}
\`\`\`

**Q: What is the IoC container lifecycle for a bean?**
A: Container created → \`@Autowired\` dependencies injected → \`@PostConstruct\` method called → bean used → \`@PreDestroy\` called on shutdown → bean destroyed.

\`\`\`java
// Without DI — tight coupling
public class OrderService {
    private PaymentGateway gateway = new StripeGateway(); // hardcoded!
}

// With DI — loose coupling
@Service
public class OrderService {
    private final PaymentGateway gateway; // interface type
    public OrderService(PaymentGateway gateway) {
        this.gateway = gateway; // injected — could be Stripe, PayPal, mock
    }
}
\`\`\``
    }
  ],
  exercises: [
    mcq(
      "iv-di-mcq1",
      "Why is constructor injection preferred over field injection in Spring?",
      [
        "A) Constructor injection is faster at runtime",
        "B) Field injection requires more annotations",
        "C) Constructor injection enables immutable fields, works without a DI container in tests, and makes dependencies explicit",
        "D) Field injection is deprecated in Spring 6"
      ],
      "C",
      "Constructor injection advantages: dependencies are final (immutable, thread-safe), all required dependencies must be provided at instantiation (no partially-initialized state), and classes can be tested with plain 'new MyService(mockDep)' without loading Spring context. Field injection hides dependencies and requires reflection."
    ),
    mcq(
      "iv-di-mcq2",
      "You have two beans implementing the same interface. How do you tell Spring which one to inject?",
      [
        "A) Spring will throw an error and you must delete one implementation",
        "B) Use @Qualifier(\"beanName\") at the injection point to specify which bean to use",
        "C) Rename the interface to match the desired bean",
        "D) Use @Primary on both beans"
      ],
      "B",
      "When multiple beans match the same type, Spring throws NoUniqueBeanDefinitionException. Solutions: @Qualifier(\"beanName\") at the injection point selects a specific bean, or @Primary on one implementation makes it the default. Both can be combined — @Primary for default, @Qualifier for explicit override."
    ),
    coding(
      "iv-di-coding1",
      `Demonstrate loose coupling with DI: create a MessageService interface with two implementations (EmailService, SmsService). Create a NotificationManager that uses constructor injection. Show how to test it with a mock without Spring.`,
      `// MessageService.java
public interface MessageService {
    // TODO: send method
}

// EmailService.java
// TODO: implement MessageService

// SmsService.java
// TODO: implement MessageService

// NotificationManager.java
// TODO: use constructor injection

// Test without Spring
public class NotificationManagerTest {
    // TODO: test with a mock/stub
}`,
      `// MessageService.java
public interface MessageService {
    void send(String recipient, String message);
}

// EmailService.java
@Service
public class EmailService implements MessageService {
    @Override
    public void send(String recipient, String message) {
        System.out.println("Email to " + recipient + ": " + message);
    }
}

// SmsService.java
@Service
public class SmsService implements MessageService {
    @Override
    public void send(String recipient, String message) {
        System.out.println("SMS to " + recipient + ": " + message);
    }
}

// NotificationManager.java — constructor injection
@Service
public class NotificationManager {
    private final MessageService messageService;

    public NotificationManager(MessageService messageService) {
        this.messageService = messageService; // injected — not hardcoded
    }

    public void notifyUser(String userId, String event) {
        messageService.send(userId, "Event: " + event);
    }
}

// Test without Spring — inject a simple stub
public class NotificationManagerTest {
    @Test
    void testNotifyUser() {
        List<String> sentMessages = new ArrayList<>();
        // Anonymous stub — no Spring needed
        MessageService mockService = (recipient, message) ->
            sentMessages.add(recipient + ":" + message);

        NotificationManager manager = new NotificationManager(mockService);
        manager.notifyUser("user@test.com", "ORDER_PLACED");

        assertEquals(1, sentMessages.size());
        assertTrue(sentMessages.get(0).contains("ORDER_PLACED"));
    }
}`
    )
  ]
};

// ─── iv-ioc ──────────────────────────────────────────────────────────────────
const TOPIC_IV_IOC = {
  id: "iv-ioc",
  title: "IOC Container",
  section: "interview-adv",
  prev: "iv-di",
  next: "iv-session-cookies",
  analogy: "Assembly factory (IoC container) — you don't build the car, the factory assembles it from parts and hands it to you",
  conceptSteps: [
    {
      step: 1,
      content: `**Q: What is Inversion of Control?**
A: IoC is a design principle where the control of object creation and dependency management is inverted — instead of your code creating and wiring objects, the framework does it. This is also called the **Hollywood Principle**: "Don't call us, we'll call you."

In traditional code: \`MyService svc = new MyService(new Repo(new DataSource(...)));\` — you manage everything.
With IoC: you define what you need, the container creates and injects it.

**Q: IoC vs DI — what's the difference?**
A: IoC is the broader **principle** — give up control of object creation to a framework. DI is one **technique** to implement IoC (inject dependencies into objects). Other IoC techniques:
- **Service Locator** — object asks a registry for its dependency
- **Template Method** — framework calls your hook methods
- **Factory pattern** — factory decides which concrete class to instantiate

DI is the preferred IoC mechanism in Spring because it is explicit, testable, and avoids the service locator anti-pattern.`
    },
    {
      step: 2,
      content: `**Q: BeanFactory vs ApplicationContext?**

| Feature                    | BeanFactory                    | ApplicationContext                  |
|----------------------------|--------------------------------|-------------------------------------|
| Bean instantiation         | Lazy (on first \`getBean()\`)   | Eager (all singletons at startup)   |
| Memory footprint           | Lighter                        | Heavier                             |
| Event publishing           | No                             | Yes (\`ApplicationEventPublisher\`) |
| i18n / MessageSource       | No                             | Yes                                 |
| AOP integration            | Manual                         | Automatic                           |
| @PostConstruct / @PreDestroy| Not supported                 | Supported                           |
| **Use in production?**     | Avoid                          | Always use this                     |

**Q: ApplicationContext types?**
- \`ClassPathXmlApplicationContext\` — loads beans from XML on classpath (legacy)
- \`AnnotationConfigApplicationContext\` — loads from \`@Configuration\` classes (modern)
- \`GenericWebApplicationContext\` — web applications (Servlet container)
- \`SpringApplication.run()\` — Spring Boot creates the right type automatically`
    },
    {
      step: 3,
      content: `**Q: What is the full Spring Bean lifecycle?**

1. **Instantiation** — container creates bean instance (calls constructor)
2. **Populate properties** — \`@Autowired\` / setter injection applied
3. **Aware interfaces** — \`BeanNameAware.setBeanName()\`, \`BeanFactoryAware.setBeanFactory()\`
4. **BeanPostProcessor.postProcessBeforeInitialization()** — AOP proxies applied here
5. **\`@PostConstruct\`** / \`InitializingBean.afterPropertiesSet()\` — initialization logic
6. **Bean ready** — used by application
7. **\`@PreDestroy\`** / \`DisposableBean.destroy()\` — cleanup on context close

**Q: Singleton vs Prototype scope?**
- **Singleton** (default): one shared instance per Spring container — same object returned on every \`getBean()\`
- **Prototype**: new instance created on every \`getBean()\` call — container does not manage lifecycle after creation

\`\`\`java
@Component
public class DatabaseConnection {
    private String status;

    @PostConstruct
    public void init() {
        status = "CONNECTED";
        System.out.println("DB connection initialized — status: " + status);
    }

    @PreDestroy
    public void cleanup() {
        status = "CLOSED";
        System.out.println("DB connection closed — status: " + status);
    }

    public String getStatus() { return status; }
}

// Prototype scope — new instance each time
@Component
@Scope("prototype")
public class RequestProcessor {
    private final String id = UUID.randomUUID().toString();
    public String getId() { return id; }
}
\`\`\``
    }
  ],
  exercises: [
    mcq(
      "iv-ioc-mcq1",
      "What is the key difference between BeanFactory and ApplicationContext in Spring?",
      [
        "A) BeanFactory supports annotations; ApplicationContext only supports XML",
        "B) ApplicationContext is eager (initializes all singletons at startup) and adds event publishing, i18n, and AOP support",
        "C) BeanFactory is for web apps; ApplicationContext is for standalone apps",
        "D) They are identical — ApplicationContext is just an alias"
      ],
      "B",
      "ApplicationContext extends BeanFactory and adds: eager singleton initialization (fails fast on misconfiguration), ApplicationEventPublisher (events), MessageSource (i18n), resource loading, and seamless AOP proxy support. In production, always use ApplicationContext. BeanFactory is only for very memory-constrained environments."
    ),
    mcq(
      "iv-ioc-mcq2",
      "In what order are the following Spring bean lifecycle events executed?",
      [
        "A) @PostConstruct → @Autowired → Constructor → @PreDestroy",
        "B) Constructor → @Autowired → @PostConstruct → (use) → @PreDestroy",
        "C) @Autowired → Constructor → @PostConstruct → @PreDestroy",
        "D) Constructor → @PostConstruct → @Autowired → (use) → @PreDestroy"
      ],
      "B",
      "Spring bean lifecycle: 1) Constructor called (instantiation), 2) @Autowired dependencies injected (property population), 3) @PostConstruct method runs (initialization — all deps available), 4) bean serves requests, 5) @PreDestroy runs on context close (cleanup). This order ensures @PostConstruct has access to all injected dependencies."
    ),
    coding(
      "iv-ioc-coding1",
      `Create a Spring bean that demonstrates the full lifecycle: constructor, @Autowired injection, @PostConstruct initialization, use, and @PreDestroy cleanup. Also show a Prototype-scoped bean.`,
      `// LifecycleBean.java
@Component
public class LifecycleBean {
    // TODO: inject a dependency
    // TODO: @PostConstruct — log initialization
    // TODO: a method to use the bean
    // TODO: @PreDestroy — log cleanup
}

// PrototypeScopedBean.java
// TODO: prototype-scoped bean with unique ID`,
      `// LifecycleBean.java
@Component
public class LifecycleBean {
    private final ApplicationEventPublisher eventPublisher;
    private boolean initialized = false;

    // 1. Constructor called first
    public LifecycleBean(ApplicationEventPublisher eventPublisher) {
        System.out.println("[1] Constructor called");
        this.eventPublisher = eventPublisher;
    }

    // 3. Called after all @Autowired injections are done
    @PostConstruct
    public void init() {
        System.out.println("[3] @PostConstruct — bean fully initialized");
        initialized = true;
        // safe to use injected dependencies here
    }

    // 4. Normal use
    public String doWork(String task) {
        if (!initialized) throw new IllegalStateException("Not initialized!");
        return "Processed: " + task;
    }

    // 5. Called before bean is destroyed
    @PreDestroy
    public void cleanup() {
        System.out.println("[5] @PreDestroy — releasing resources");
        initialized = false;
    }
}

// PrototypeScopedBean.java — new instance every getBean() call
@Component
@Scope("prototype")
public class PrototypeScopedBean {
    private final String instanceId;

    public PrototypeScopedBean() {
        this.instanceId = UUID.randomUUID().toString().substring(0, 8);
        System.out.println("New prototype instance: " + instanceId);
    }

    public String getInstanceId() { return instanceId; }
}

// Demonstration
@SpringBootApplication
public class IoCDemo implements CommandLineRunner {
    @Autowired private ApplicationContext context;
    @Autowired private LifecycleBean lifecycleBean;

    public static void main(String[] args) { SpringApplication.run(IoCDemo.class, args); }

    @Override
    public void run(String... args) {
        System.out.println(lifecycleBean.doWork("task1"));

        // Prototype — different instance each time
        PrototypeScopedBean p1 = context.getBean(PrototypeScopedBean.class);
        PrototypeScopedBean p2 = context.getBean(PrototypeScopedBean.class);
        System.out.println("Same instance? " + (p1 == p2)); // false
    }
}`
    )
  ]
};

// ─── iv-session-cookies ──────────────────────────────────────────────────────
const TOPIC_IV_SESSION_COOKIES = {
  id: "iv-session-cookies",
  title: "Session vs Cookies",
  section: "interview-adv",
  prev: "iv-ioc",
  next: "iv-get-vs-post",
  analogy: "Wristband (cookie) vs coat check ticket (session) — wristband carries info with you, ticket maps to your coat in the cloakroom",
  conceptSteps: [
    {
      step: 1,
      content: `**Q: What is a Cookie?**
A: A small piece of data (key=value) stored in the **browser**, automatically sent with every HTTP request to the matching domain. Characteristics:
- Max size: ~4KB per cookie
- **Session cookie**: no Max-Age — lives until browser is closed (in memory)
- **Persistent cookie**: has Max-Age or Expires — stored on disk until expiry
- Key security attributes:
  - \`HttpOnly\` — not accessible via JavaScript (prevents XSS theft)
  - \`Secure\` — only sent over HTTPS
  - \`SameSite=Strict/Lax\` — controls cross-site sending (prevents CSRF)
  - \`Path\` / \`Domain\` — scope the cookie to specific paths/subdomains

**Q: What is an HttpSession?**
A: Server-side storage of user data, identified by a session ID. The server stores a map of session-id → data. A \`JSESSIONID\` cookie (or URL parameter if cookies disabled) is sent to the browser to link each request to the right server-side session. Default timeout: 30 minutes of inactivity.`
    },
    {
      step: 2,
      content: `**Q: When to use Cookie vs Session?**

| Use Case                        | Cookie                          | Session (HttpSession)             |
|---------------------------------|---------------------------------|-----------------------------------|
| User preferences (theme, lang)  | Yes — non-sensitive, persisted  | Overkill                          |
| Remember-me token               | Yes — encrypted/signed JWT      | No — don't store tokens server    |
| Shopping cart (sensitive)       | No                              | Yes — server-side safe            |
| Authenticated user ID           | No (use session or JWT)         | Yes                               |
| Analytics / tracking            | Yes                             | No                                |

**Q: Security comparison?**
- **Cookies**: Sent with every request → CSRF risk (use SameSite + CSRF token). JavaScript-accessible by default → XSS risk (mitigate with HttpOnly). Content visible/tamperable → always sign or encrypt sensitive cookies.
- **Sessions**: Data stays on server (safer). But: consumes server memory, session fixation attacks, clustering challenges — sticky sessions or distributed cache required.`
    },
    {
      step: 3,
      content: `**Q: JWT vs Session — which to choose?**
- **Session (stateful)**: Server stores state — needs shared storage (Redis) for multi-node clusters; easier to invalidate (delete server session)
- **JWT (stateless)**: Token contains claims — no server storage, scales horizontally; harder to invalidate before expiry (need blocklist or short TTL + refresh tokens)

**Q: How does session clustering work?**
- **Sticky sessions**: Load balancer always routes user to same server (no shared storage needed; single point of failure)
- **Distributed session store**: All servers share Redis/Memcached session store (Spring Session + Redis); any node handles any request

\`\`\`java
// Creating and reading a Cookie
@GetMapping("/set-pref")
public ResponseEntity<String> setPreference(HttpServletResponse response) {
    Cookie cookie = new Cookie("theme", "dark");
    cookie.setMaxAge(30 * 24 * 60 * 60); // 30 days
    cookie.setHttpOnly(true);
    cookie.setSecure(true);
    cookie.setPath("/");
    response.addCookie(cookie);
    return ResponseEntity.ok("Preference saved");
}

@GetMapping("/get-pref")
public ResponseEntity<String> getPreference(
        @CookieValue(value="theme", defaultValue="light") String theme) {
    return ResponseEntity.ok("Theme: " + theme);
}

// Creating and reading an HttpSession
@PostMapping("/login")
public ResponseEntity<String> login(@RequestBody LoginRequest req,
                                     HttpSession session) {
    // authenticate user...
    session.setAttribute("userId", authenticatedUser.getId());
    session.setAttribute("role", authenticatedUser.getRole());
    session.setMaxInactiveInterval(30 * 60); // 30 min timeout
    return ResponseEntity.ok("Logged in");
}

@GetMapping("/dashboard")
public ResponseEntity<String> dashboard(HttpSession session) {
    Long userId = (Long) session.getAttribute("userId");
    if (userId == null) return ResponseEntity.status(401).body("Not logged in");
    return ResponseEntity.ok("Dashboard for user: " + userId);
}
\`\`\``
    }
  ],
  exercises: [
    mcq(
      "iv-session-cookies-mcq1",
      "Which cookie attribute prevents JavaScript from accessing the cookie, protecting against XSS attacks?",
      [
        "A) Secure",
        "B) SameSite=Strict",
        "C) HttpOnly",
        "D) Path=/"
      ],
      "C",
      "HttpOnly flag tells the browser: do not expose this cookie to document.cookie or any JavaScript API. This prevents XSS scripts from stealing session cookies even if they can execute on the page. Secure ensures the cookie is only sent over HTTPS. SameSite prevents CSRF. Both HttpOnly and Secure should be set on sensitive cookies."
    ),
    mcq(
      "iv-session-cookies-mcq2",
      "In a microservices deployment with multiple server instances, what is the recommended approach for session management?",
      [
        "A) Store sessions in each server's local memory",
        "B) Use sticky sessions (always route user to same server)",
        "C) Use a distributed session store like Redis (Spring Session) so any node can handle the request",
        "D) Disable sessions entirely and use only cookies"
      ],
      "C",
      "Distributed session store (Redis + Spring Session) is the recommended production approach: any server can handle any request since session data is in shared Redis. Sticky sessions work but create single-node dependency (node failure loses sessions). Local server memory doesn't work with multiple nodes."
    ),
    coding(
      "iv-session-cookies-coding1",
      `Implement a simple login system using HttpSession: POST /login (sets userId in session), GET /profile (reads from session or 401), POST /logout (invalidates session).`,
      `@RestController
public class AuthController {
    // TODO: POST /login — validate credentials, store in session
    // TODO: GET /profile — return userId from session or 401
    // TODO: POST /logout — invalidate session
}`,
      `@RestController
public class AuthController {
    // Simulated user store
    private final Map<String, String> users = Map.of(
        "alice", "password123",
        "bob", "secret456"
    );

    @PostMapping("/login")
    public ResponseEntity<String> login(
            @RequestBody Map<String, String> credentials,
            HttpSession session) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        if (username == null || !password.equals(users.get(username))) {
            return ResponseEntity.status(401).body("Invalid credentials");
        }

        session.setAttribute("userId", username);
        session.setAttribute("loginTime", System.currentTimeMillis());
        session.setMaxInactiveInterval(30 * 60); // 30 minutes
        return ResponseEntity.ok("Logged in as: " + username);
    }

    @GetMapping("/profile")
    public ResponseEntity<String> getProfile(HttpSession session) {
        String userId = (String) session.getAttribute("userId");
        if (userId == null) {
            return ResponseEntity.status(401).body("Not authenticated — please login");
        }
        Long loginTime = (Long) session.getAttribute("loginTime");
        return ResponseEntity.ok("Profile: " + userId +
            " | Session ID: " + session.getId() +
            " | Logged in at: " + new java.util.Date(loginTime));
    }

    @PostMapping("/logout")
    public ResponseEntity<String> logout(HttpSession session) {
        String userId = (String) session.getAttribute("userId");
        session.invalidate(); // removes all attributes and invalidates session ID
        return ResponseEntity.ok("Logged out: " + (userId != null ? userId : "unknown"));
    }
}`
    )
  ]
};

// ─── iv-get-vs-post ──────────────────────────────────────────────────────────
const TOPIC_IV_GET_VS_POST = {
  id: "iv-get-vs-post",
  title: "GET vs POST",
  section: "interview-adv",
  prev: "iv-session-cookies",
  next: "iv-microservices",
  analogy: "Postcard (GET) vs sealed envelope (POST) — postcard is visible to anyone handling it",
  conceptSteps: [
    {
      step: 1,
      content: `**Q: Key differences between GET and POST?**

| Feature           | GET                                   | POST                                  |
|-------------------|---------------------------------------|---------------------------------------|
| Parameters        | In URL query string (?key=val)        | In request body                       |
| Bookmarkable      | Yes                                   | No                                    |
| Browser cache     | Cached by browser and proxies         | Not cached by default                 |
| Idempotent        | Yes — safe to repeat                  | No — may cause side effects           |
| URL length limit  | ~2048 chars (browser dependent)       | No practical size limit               |
| Data format       | URL-encoded ASCII only                | Any format (JSON, binary, multipart)  |
| History           | Appears in browser history            | Not stored                            |
| Back button       | Safe to re-fetch                      | Browser warns "resubmit?"             |

**Q: When to use GET vs POST?**
- **GET**: Read operations — search queries, fetch a resource by ID, filter/sort lists, navigation
- **POST**: Create operations, submit credentials (passwords), upload files, send large JSON payloads, any action that changes server state`
    },
    {
      step: 2,
      content: `**Q: Is GET more secure than POST?**
A: **No** — neither is secure without HTTPS. The misconception is that POST "hides" data. Reality:
- POST body is not visible in the URL but IS visible in browser DevTools (Network tab), server access logs, and to anyone with access to the HTTP traffic
- **HTTPS is the only way to secure data in transit** — both GET and POST parameters are encrypted over TLS
- POST params also appear in server logs unless explicitly suppressed (log sanitization for passwords)

**Q: Can a GET request have a body?**
A: The HTTP spec technically allows it but it is strongly discouraged. Many proxies, caches, and servers strip or ignore GET request bodies. Use query parameters instead.

**Q: What is CSRF and how does it relate to GET/POST?**
A: CSRF (Cross-Site Request Forgery) tricks an authenticated user's browser into making unauthorized requests.
- **GET requests should have NO side effects** (safe + idempotent) — CSRF less harmful for read-only operations
- **POST/PUT/DELETE** requests need CSRF tokens (Spring Security provides this automatically)
- \`SameSite\` cookie attribute also mitigates CSRF`
    },
    {
      step: 3,
      content: `**Q: Other important HTTP methods?**

| Method  | Purpose                    | Idempotent | Safe | Has Body |
|---------|----------------------------|------------|------|----------|
| GET     | Retrieve resource          | Yes        | Yes  | No       |
| POST    | Create resource            | No         | No   | Yes      |
| PUT     | Full update (replace)      | Yes        | No   | Yes      |
| PATCH   | Partial update             | No*        | No   | Yes      |
| DELETE  | Delete resource            | Yes        | No   | No       |
| HEAD    | GET without response body  | Yes        | Yes  | No       |
| OPTIONS | Discover allowed methods   | Yes        | Yes  | No       |

**Q: Idempotent definition?**
A: An operation is idempotent if calling it multiple times produces the same result as calling it once. GET /users/1 always returns the same user. DELETE /users/1 — first call deletes, subsequent calls return 404, but the state is the same (no user). POST /users creates a new user each time — not idempotent.

\`\`\`html
<!-- GET form — params in URL: /search?q=java&page=1 -->
<form action="/search" method="GET">
  <input name="q" value="java" />
  <input name="page" value="1" />
  <button>Search</button>
</form>
<!-- Browser URL becomes: /search?q=java&page=1  (visible, bookmarkable) -->

<!-- POST form — params in body (not in URL) -->
<form action="/login" method="POST">
  <input name="username" />
  <input name="password" type="password" />
  <button>Login</button>
</form>
<!-- URL stays: /login  — but body contains: username=alice&password=secret -->
<!-- Still needs HTTPS — body is visible in DevTools without it -->
\`\`\``
    }
  ],
  exercises: [
    mcq(
      "iv-get-vs-post-mcq1",
      "Which statement about GET and POST security is correct?",
      [
        "A) POST is always more secure than GET because parameters are in the body",
        "B) GET is more secure because it has no body to intercept",
        "C) Both GET and POST are insecure without HTTPS; POST body is visible in DevTools and server logs",
        "D) Only GET requests are susceptible to CSRF attacks"
      ],
      "C",
      "POST parameters appear in the request body, not the URL — but they are fully visible in browser DevTools Network tab, server access logs, and any network inspection tool. HTTPS encrypts both GET query params and POST body. POST does not provide security by itself — HTTPS does."
    ),
    mcq(
      "iv-get-vs-post-mcq2",
      "Which HTTP methods are considered idempotent?",
      [
        "A) GET and POST only",
        "B) POST, PUT, and PATCH",
        "C) GET, PUT, DELETE, and HEAD",
        "D) Only GET"
      ],
      "C",
      "Idempotent methods produce the same server state regardless of how many times called: GET (read-only, no change), PUT (replace — same result), DELETE (first call deletes, subsequent 404 — state unchanged), HEAD (like GET, no body). POST is not idempotent (each call may create a new resource). PATCH is typically not idempotent (relative updates like 'increment by 1')."
    ),
    coding(
      "iv-get-vs-post-coding1",
      `Write a Spring Boot controller demonstrating proper HTTP method usage: GET /products (list, supports query params for filtering), POST /products (create), PUT /products/{id} (full update), DELETE /products/{id} (delete).`,
      `@RestController
@RequestMapping("/products")
public class ProductController {
    // TODO: GET — list with optional ?minPrice= and ?name= filter params
    // TODO: POST — create, return 201 Created
    // TODO: PUT /{id} — full update, return 200 or 404
    // TODO: DELETE /{id} — return 204 or 404
}`,
      `@RestController
@RequestMapping("/products")
public class ProductController {
    private final Map<Long, Product> store = new ConcurrentHashMap<>(Map.of(
        1L, new Product(1L, "Laptop", 999.0),
        2L, new Product(2L, "Mouse", 29.0)
    ));
    private final AtomicLong idGen = new AtomicLong(3);

    // GET — idempotent, safe, supports filtering via query params
    @GetMapping
    public List<Product> list(
            @RequestParam(required = false) Double minPrice,
            @RequestParam(required = false) String name) {
        return store.values().stream()
            .filter(p -> minPrice == null || p.price() >= minPrice)
            .filter(p -> name == null || p.name().toLowerCase().contains(name.toLowerCase()))
            .toList();
    }

    // POST — not idempotent, creates new resource, returns 201
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Product create(@RequestBody Product product) {
        long id = idGen.getAndIncrement();
        Product created = new Product(id, product.name(), product.price());
        store.put(id, created);
        return created;
    }

    // PUT — idempotent, full replacement
    @PutMapping("/{id}")
    public ResponseEntity<Product> update(@PathVariable Long id,
                                           @RequestBody Product product) {
        if (!store.containsKey(id)) return ResponseEntity.notFound().build();
        Product updated = new Product(id, product.name(), product.price());
        store.put(id, updated);
        return ResponseEntity.ok(updated);
    }

    // DELETE — idempotent (repeated deletes return 404 — no side effect)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (store.remove(id) == null) return ResponseEntity.notFound().build();
        return ResponseEntity.noContent().build(); // 204
    }
}

public record Product(Long id, String name, double price) {}`
    )
  ]
};

// ─── iv-microservices ─────────────────────────────────────────────────────────
const TOPIC_IV_MICROSERVICES = {
  id: "iv-microservices",
  title: "Microservices Concepts",
  section: "interview-adv",
  prev: "iv-get-vs-post",
  next: null,
  analogy: "City neighborhood shops (microservices) vs one department store (monolith) — each shop specializes, scales independently, and runs its own cash register",
  conceptSteps: [
    {
      step: 1,
      content: `**Q: What are microservices?**
A: An architectural style where an application is built as a suite of small, independently deployable services. Each service:
- Owns a **bounded context** — one business capability (Orders, Payments, Inventory, Users)
- Has its **own database** — no shared DB
- Communicates via **APIs** (REST, gRPC, or messaging)
- Can be deployed and scaled **independently**
- Can use a **different technology stack** per service

**Q: Monolith vs Microservices tradeoffs?**

| Aspect           | Monolith                           | Microservices                         |
|------------------|------------------------------------|---------------------------------------|
| Development      | Simpler, one codebase              | Complex — distributed system          |
| Deployment       | Deploy everything at once          | Deploy services independently         |
| Scaling          | Scale the whole app                | Scale only bottleneck services        |
| Fault isolation  | One bug can crash all              | Failure isolated to one service       |
| Technology       | One stack                          | Best tool per service                 |
| Debugging        | Easier — single process            | Hard — distributed tracing needed     |

**Q: When NOT to use microservices?**
A: Small teams (< 5 devs), simple domain, startup/MVP phase, limited DevOps maturity. **Monolith first** — extract microservices when you have clear domain boundaries, scaling bottlenecks, and independent deployment needs.`
    },
    {
      step: 2,
      content: `**Q: What is service discovery?**
A: Services register their location (host:port) with a registry on startup. Clients query the registry instead of using hardcoded URLs. If a service moves or scales up/down, the registry updates automatically.
- **Eureka** (Netflix/Spring Cloud): services self-register, health-checked
- **Consul**: also provides config store and health checking
- **Client-side discovery**: client queries registry + load balances (Spring Cloud LoadBalancer)
- **Server-side discovery**: load balancer queries registry (AWS ALB + ECS service discovery)

**Q: What is an API Gateway?**
A: Single entry point for all external requests. Handles cross-cutting concerns:
- **Routing** — forward /orders to Order Service, /users to User Service
- **Authentication** — validate JWT before forwarding
- **Rate limiting** — throttle abusive clients
- **SSL termination** — HTTPS at gateway, HTTP internally
- Spring Cloud Gateway (reactive), Kong, AWS API Gateway, NGINX

**Q: What is a Circuit Breaker?**
A: Pattern to prevent cascade failures when a downstream service is unhealthy.
- **CLOSED**: requests flow normally, error rate tracked
- **OPEN**: threshold exceeded → fail fast without calling service (return fallback)
- **HALF-OPEN**: after timeout, allow test request — if success → CLOSED, if fail → OPEN again
- Resilience4j is the standard Spring Boot circuit breaker library`
    },
    {
      step: 3,
      content: `**Q: How to manage data in microservices?**
A: **Database per service** pattern — each service owns its data store (no shared DB). This enables loose coupling and independent scaling but requires:
- **Eventual consistency** — data synchronized via domain events (Kafka/RabbitMQ)
- **Saga pattern** for distributed transactions:
  - **Choreography**: each service publishes events, others react (no central coordinator)
  - **Orchestration**: central saga orchestrator sends commands to services

**Q: Synchronous vs Asynchronous communication?**
- **Synchronous** (REST/gRPC): simpler, immediate response, but creates temporal coupling (caller waits, failure propagates)
- **Asynchronous** (Kafka/RabbitMQ): decoupled, resilient, but eventual consistency, harder to debug

**Q: How to monitor microservices?**
- **Distributed tracing**: Jaeger/Zipkin + Spring Cloud Sleuth (Micrometer Tracing in Boot 3) — trace a request across all services with a correlation ID
- **Centralized logging**: ELK Stack (Elasticsearch + Logstash + Kibana) or Grafana Loki
- **Metrics**: Prometheus (scrapes \`/actuator/prometheus\`) + Grafana dashboards

\`\`\`yaml
# Eureka Server — application.yml
server:
  port: 8761
eureka:
  client:
    register-with-eureka: false
    fetch-registry: false

# Order Service — registers with Eureka
spring:
  application:
    name: order-service
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/

# Spring Cloud Gateway routing config
spring:
  cloud:
    gateway:
      routes:
        - id: order-service
          uri: lb://order-service    # lb:// = load-balanced via Eureka
          predicates:
            - Path=/orders/**
          filters:
            - StripPrefix=0
        - id: user-service
          uri: lb://user-service
          predicates:
            - Path=/users/**
\`\`\`

\`\`\`java
// Circuit Breaker with Resilience4j
@Service
public class OrderService {
    private final RestTemplate restTemplate;

    @CircuitBreaker(name = "inventory", fallbackMethod = "fallbackStock")
    public int getAvailableStock(Long productId) {
        return restTemplate.getForObject(
            "http://inventory-service/stock/" + productId, Integer.class);
    }

    // Fallback — called when circuit is OPEN
    public int fallbackStock(Long productId, Exception e) {
        System.out.println("Circuit open — returning cached stock for " + productId);
        return 0; // safe default
    }
}
\`\`\``
    }
  ],
  exercises: [
    mcq(
      "iv-microservices-mcq1",
      "What is the Circuit Breaker pattern and what problem does it solve in microservices?",
      [
        "A) It encrypts inter-service communication to prevent data leaks",
        "B) It prevents cascade failures by failing fast when a downstream service is unhealthy, with CLOSED/OPEN/HALF-OPEN states",
        "C) It routes requests to the least-loaded service instance",
        "D) It manages database connections across multiple services"
      ],
      "B",
      "Circuit Breaker (Resilience4j) solves cascade failure: if Service B is slow/down, all threads in Service A queue up waiting → A also fails. Circuit Breaker tracks failure rate; when threshold exceeded → OPEN (fail fast, return fallback immediately). After a timeout → HALF-OPEN (test recovery). This isolates failures and keeps the rest of the system responsive."
    ),
    mcq(
      "iv-microservices-mcq2",
      "What is the 'Database per Service' pattern and why is it important?",
      [
        "A) All microservices share one central database for data consistency",
        "B) Each service has its own database, ensuring loose coupling and independent scaling, with eventual consistency via events",
        "C) Each service stores data in a separate table in the same database",
        "D) Services use read replicas but share one write database"
      ],
      "B",
      "Database per Service: each microservice owns its data store exclusively — no other service can access it directly. This enforces loose coupling (schema changes don't break other services), allows using the best DB type per service (SQL, NoSQL, graph), and enables independent scaling. The tradeoff is eventual consistency managed via domain events (Kafka) and the Saga pattern for distributed transactions."
    ),
    coding(
      "iv-microservices-coding1",
      `Write a Spring Boot microservice skeleton: an Order Service that uses Eureka client registration, calls an Inventory Service via RestTemplate with a Resilience4j circuit breaker, and exposes a health actuator endpoint.`,
      `// OrderServiceApplication.java
// TODO: @SpringBootApplication with @EnableDiscoveryClient

// OrderController.java
// TODO: POST /orders endpoint

// InventoryClient.java
// TODO: call inventory-service with circuit breaker fallback

// application.yml
// TODO: Eureka config, service name, actuator config`,
      `// OrderServiceApplication.java
@SpringBootApplication
@EnableDiscoveryClient // Register with Eureka
public class OrderServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }

    @Bean
    @LoadBalanced // enables lb:// URI scheme for Eureka
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}

// Order.java
public record Order(Long id, Long productId, int quantity) {}

// OrderController.java
@RestController
@RequestMapping("/orders")
public class OrderController {
    private final InventoryClient inventoryClient;

    public OrderController(InventoryClient inventoryClient) {
        this.inventoryClient = inventoryClient;
    }

    @PostMapping
    public ResponseEntity<String> createOrder(@RequestBody Order order) {
        int availableStock = inventoryClient.getStock(order.productId());
        if (availableStock < order.quantity()) {
            return ResponseEntity.status(409)
                .body("Insufficient stock: available=" + availableStock);
        }
        // process order...
        return ResponseEntity.status(201)
            .body("Order created for product " + order.productId());
    }
}

// InventoryClient.java
@Service
public class InventoryClient {
    private final RestTemplate restTemplate;

    public InventoryClient(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @CircuitBreaker(name = "inventory", fallbackMethod = "fallbackGetStock")
    @TimeLimiter(name = "inventory")
    public int getStock(Long productId) {
        // lb://inventory-service resolved via Eureka
        return restTemplate.getForObject(
            "http://inventory-service/stock/" + productId, Integer.class);
    }

    // Fallback when circuit is OPEN or timeout
    public int fallbackGetStock(Long productId, Exception e) {
        System.err.println("Inventory service unavailable: " + e.getMessage());
        return -1; // signal unknown stock
    }
}

# application.yml
# server:
#   port: 8081
# spring:
#   application:
#     name: order-service
# eureka:
#   client:
#     service-url:
#       defaultZone: http://localhost:8761/eureka/
#   instance:
#     prefer-ip-address: true
# management:
#   endpoints:
#     web:
#       exposure:
#         include: health,info,metrics,circuitbreakers
#   endpoint:
#     health:
#       show-details: always
# resilience4j:
#   circuitbreaker:
#     instances:
#       inventory:
#         failure-rate-threshold: 50
#         wait-duration-in-open-state: 10s
#         sliding-window-size: 10`
    )
  ]
};

// ─── Export ───────────────────────────────────────────────────────────────────
export const ADV_JAVA_PART10 = {
  "java-advanced::interview-adv::iv-servlet-vs-jsp":  TOPIC_IV_SERVLET_VS_JSP,
  "java-advanced::interview-adv::iv-hibernate-jdbc":  TOPIC_IV_HIBERNATE_JDBC,
  "java-advanced::interview-adv::iv-spring-vs-boot":  TOPIC_IV_SPRING_VS_BOOT,
  "java-advanced::interview-adv::iv-rest-vs-soap":    TOPIC_IV_REST_VS_SOAP,
  "java-advanced::interview-adv::iv-di":              TOPIC_IV_DI,
  "java-advanced::interview-adv::iv-ioc":             TOPIC_IV_IOC,
  "java-advanced::interview-adv::iv-session-cookies": TOPIC_IV_SESSION_COOKIES,
  "java-advanced::interview-adv::iv-get-vs-post":     TOPIC_IV_GET_VS_POST,
  "java-advanced::interview-adv::iv-microservices":   TOPIC_IV_MICROSERVICES,
};
