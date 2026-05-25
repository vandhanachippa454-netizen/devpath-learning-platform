// topicsSpringBootBasics_part2.js — Spring Boot Basics: Sections 5–6
const mcq = (id, q, opts, ans, exp) => ({ type: "mcq", id, question: q, options: opts, answer: ans, explanation: exp });
const coding = (id, q, starter, solution) => ({ type: "coding", id, question: q, starterCode: starter, sampleSolution: solution });

// ─────────────────────────────────────────────
// SECTION 5 — Spring Boot Annotations
// ─────────────────────────────────────────────

// 1. @SpringBootApplication
const TOPIC_SPRINGBOOTAPPLICATION = {
  id: "springbootapplication",
  title: "@SpringBootApplication",
  courseId: "spring-boot-basics",
  section: "sb-annotations",
  prev: "spring-initializr",
  next: "controller-annotation",

  introduction:
    "@SpringBootApplication is the single most important annotation in any Spring Boot project. " +
    "It is a convenience meta-annotation that combines three annotations: @EnableAutoConfiguration, @ComponentScan, and @Configuration. " +
    "@EnableAutoConfiguration tells Spring Boot to automatically configure beans based on the dependencies present on the classpath. " +
    "@ComponentScan instructs Spring to scan the current package and all sub-packages for stereotype-annotated classes (@Component, @Service, @Repository, @Controller). " +
    "@Configuration marks the class itself as a bean-definition source so you can declare @Bean methods inside it. " +
    "Together, these three annotations bootstrap the entire application context with minimal boilerplate.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Grand Opening Key",
    body:
      "Imagine opening a new restaurant. Instead of manually unlocking the front door, turning on the lights, starting the kitchen equipment, and opening the register one by one, you have a single master key that does all of that simultaneously.\n\n" +
      "@SpringBootApplication is that master key. A single annotation on your main class starts the web server, connects to the database, registers all your controllers and services, and configures security — all based on what is on the classpath.\n\n" +
      "@EnableAutoConfiguration = the lighting/HVAC system turns on automatically based on the building's sensors.\n" +
      "@ComponentScan = the manager walks through every room and registers every employee present.\n" +
      "@Configuration = the manager also has a personal checklist of additional setups to perform."
  },

  conceptSteps: [
    {
      step: 1,
      title: "What @SpringBootApplication Replaces",
      explanation:
        "Before @SpringBootApplication existed, you had to declare all three annotations explicitly. Understanding what it replaces clarifies exactly what it does.",
      code: `// OLD WAY — explicit annotations (Spring Boot < 1.2)
@Configuration
@EnableAutoConfiguration
@ComponentScan(basePackages = "com.example")
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}

// NEW WAY — @SpringBootApplication replaces all three
@SpringBootApplication   // = @Configuration + @EnableAutoConfiguration + @ComponentScan
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}

// You can still customise scanBase if needed:
@SpringBootApplication(scanBasePackages = "com.example.modules")
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}`
    },
    {
      step: 2,
      title: "How Auto-Configuration Works Internally",
      explanation:
        "Spring Boot reads META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports (or spring.factories in older versions) from every JAR on the classpath. Each entry is a conditional configuration class that activates only when certain classes or beans are present.",
      code: `// Spring Boot sees spring-boot-starter-data-jpa on classpath
// → activates HibernateJpaAutoConfiguration
// → creates EntityManagerFactory, TransactionManager, etc. automatically

// Example: disable specific auto-config you don't want
@SpringBootApplication(exclude = {
    DataSourceAutoConfiguration.class,   // no DB
    SecurityAutoConfiguration.class      // no default security
})
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}

// Inspect what was auto-configured — add to application.properties:
// debug=true
// → Spring Boot prints a "CONDITIONS EVALUATION REPORT" at startup`
    },
    {
      step: 3,
      title: "Full Minimal Application Example",
      explanation:
        "A complete Spring Boot application needs only the main class annotated with @SpringBootApplication, a dependency in pom.xml, and an application.properties file. Spring Boot handles everything else.",
      code: `// src/main/java/com/example/demo/DemoApplication.java
package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;

@SpringBootApplication
public class DemoApplication {

    public static void main(String[] args) {
        // SpringApplication.run() returns the ApplicationContext
        ApplicationContext ctx = SpringApplication.run(DemoApplication.class, args);

        // Print every registered bean name (useful for learning)
        System.out.println("\\n=== Registered Beans ===");
        for (String name : ctx.getBeanDefinitionNames()) {
            System.out.println(name);
        }
    }
}

// src/main/resources/application.properties
// server.port=8080
// spring.application.name=demo`
    }
  ],

  keyTakeaways: [
    "@SpringBootApplication combines @Configuration, @EnableAutoConfiguration, and @ComponentScan into one annotation",
    "Auto-configuration activates conditionally based on what is present on the classpath — no manual bean setup needed",
    "@ComponentScan starts from the package of the annotated class and scans all sub-packages",
    "Use the `exclude` attribute to disable unwanted auto-configurations",
    "Always place the main class at the root package so @ComponentScan reaches all sub-packages"
  ],

  practiceQuestions: [
    mcq(
      "sba-springbootapp-q1",
      "Which three annotations does @SpringBootApplication combine?",
      [
        "@Component, @Autowired, @Bean",
        "@Configuration, @EnableAutoConfiguration, @ComponentScan",
        "@RestController, @Service, @Repository",
        "@EnableWebMvc, @Transactional, @ComponentScan"
      ],
      1,
      "@SpringBootApplication is a meta-annotation that combines @Configuration (bean definitions), @EnableAutoConfiguration (classpath-based auto-setup), and @ComponentScan (package scanning)."
    ),
    coding(
      "sba-springbootapp-q2",
      "Create a minimal Spring Boot main class. Disable DataSourceAutoConfiguration (no database needed) and print 'Application started!' after startup.",
      `package com.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// TODO: Add @SpringBootApplication with DataSourceAutoConfiguration excluded
public class MyApp {
    public static void main(String[] args) {
        // TODO: run the application and print 'Application started!'
    }
}`,
      `package com.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;

@SpringBootApplication(exclude = { DataSourceAutoConfiguration.class })
public class MyApp {
    public static void main(String[] args) {
        SpringApplication.run(MyApp.class, args);
        System.out.println("Application started!");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 2. @Controller
// ─────────────────────────────────────────────
const TOPIC_CONTROLLER_ANNOTATION = {
  id: "controller-annotation",
  title: "@Controller",
  courseId: "spring-boot-basics",
  section: "sb-annotations",
  prev: "springbootapplication",
  next: "restcontroller-annotation",

  introduction:
    "@Controller is a specialisation of @Component that marks a class as a Spring MVC web controller. " +
    "It tells Spring that this class handles HTTP requests and that its methods can return view names (for server-side rendering with Thymeleaf, JSP, etc.) or data (when combined with @ResponseBody). " +
    "Spring's DispatcherServlet, the front controller, intercepts every incoming HTTP request and consults a HandlerMapping to find the @Controller method that should handle it. " +
    "Handler methods are mapped to URL paths using @RequestMapping and its shortcuts (@GetMapping, @PostMapping, etc.). " +
    "When returning a view name, Spring passes the model data to a ViewResolver that renders the final HTML response.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Hotel Front Desk",
    body:
      "A hotel has many guests (HTTP requests) arriving at the front desk (DispatcherServlet). The receptionist (HandlerMapping) looks up which room attendant (@Controller method) handles each type of request.\n\n" +
      "'Check-in requests' go to the check-in desk. 'Room service requests' go to the kitchen coordinator. Each attendant knows exactly what to do with their type of request.\n\n" +
      "The @Controller annotation labels a staff member as part of the front-desk team. Without the annotation, Spring does not know the class exists as a request handler."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@Controller Internals — How Spring Registers It",
      explanation:
        "Because @Controller is meta-annotated with @Component, @ComponentScan picks it up automatically. Spring then inspects every method on the class for @RequestMapping (and shortcut) annotations and registers them with the RequestMappingHandlerMapping.",
      code: `import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

// @Controller is a @Component — Spring registers this class as a bean
@Controller
public class HomeController {

    // Maps HTTP GET /home to this method
    @RequestMapping("/home")
    public String home() {
        // Returns a VIEW NAME — Spring looks for templates/home.html
        return "home";
    }
}

// Internal annotation chain:
// @Controller → @Component → Spring scans it → registers bean
// DispatcherServlet → HandlerMapping → finds home() → invokes it → ViewResolver renders home.html`
    },
    {
      step: 2,
      title: "Returning Model Data to a View",
      explanation:
        "Handler methods receive a Model parameter that acts as a map of data passed to the view template. This is the standard pattern for server-side rendered applications.",
      code: `import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@Controller
@RequestMapping("/users")
public class UserViewController {

    private final UserService userService;

    public UserViewController(UserService userService) {
        this.userService = userService;
    }

    // GET /users  → renders templates/users/list.html
    @GetMapping
    public String listUsers(Model model) {
        model.addAttribute("users", userService.findAll());
        return "users/list";   // view name
    }

    // GET /users/42  → renders templates/users/detail.html
    @GetMapping("/{id}")
    public String userDetail(@PathVariable Long id, Model model) {
        model.addAttribute("user", userService.findById(id));
        return "users/detail";
    }
}`
    },
    {
      step: 3,
      title: "@Controller + @ResponseBody = JSON Response",
      explanation:
        "Adding @ResponseBody to a method tells Spring to serialise the return value directly to the HTTP response body (as JSON by default) rather than treating it as a view name. @RestController bundles both annotations — but understanding @Controller + @ResponseBody first clarifies what @RestController actually does.",
      code: `import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
public class MixedController {

    // Returns a VIEW (server-side rendered page)
    @GetMapping("/dashboard")
    public String dashboard() {
        return "dashboard";   // resolves to templates/dashboard.html
    }

    // Returns JSON — @ResponseBody bypasses the view resolver
    @GetMapping("/api/status")
    @ResponseBody
    public Map<String, String> status() {
        return Map.of("status", "ok", "version", "1.0");
        // Response body: {"status":"ok","version":"1.0"}
    }
}`
    }
  ],

  keyTakeaways: [
    "@Controller is a specialised @Component that marks a class as an MVC request handler",
    "DispatcherServlet routes incoming requests to the correct @Controller method via HandlerMapping",
    "Without @ResponseBody, a String return value is treated as a view name by the ViewResolver",
    "@ResponseBody on a method serialises the return object directly to the HTTP response body",
    "Use @Controller for server-side rendered views (Thymeleaf, JSP) and @RestController for REST APIs"
  ],

  practiceQuestions: [
    mcq(
      "sba-controller-q1",
      "What does a String return value from a @Controller method represent by default?",
      [
        "The HTTP response body text",
        "A JSON object serialised automatically",
        "A view name resolved by the ViewResolver",
        "The HTTP status code"
      ],
      2,
      "Without @ResponseBody, a String returned from a @Controller method is treated as a logical view name. The ViewResolver maps it to a template file (e.g., templates/myview.html)."
    ),
    coding(
      "sba-controller-q2",
      "Create a @Controller class called ProductController with a GET handler for '/products' that adds a list of product names to the Model and returns view name 'products/list'.",
      `import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.List;

// TODO: Annotate this class as a Spring MVC controller
public class ProductController {

    // TODO: Handle GET /products
    // Add attribute "products" = List.of("Laptop","Phone","Tablet") to the model
    // Return the view name "products/list"
}`,
      `import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.List;

@Controller
public class ProductController {

    @GetMapping("/products")
    public String listProducts(Model model) {
        model.addAttribute("products", List.of("Laptop", "Phone", "Tablet"));
        return "products/list";
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 3. @RestController
// ─────────────────────────────────────────────
const TOPIC_RESTCONTROLLER_ANNOTATION = {
  id: "restcontroller-annotation",
  title: "@RestController",
  courseId: "spring-boot-basics",
  section: "sb-annotations",
  prev: "controller-annotation",
  next: "autowired-annotation",

  introduction:
    "@RestController is a convenience annotation introduced in Spring 4 that combines @Controller and @ResponseBody. " +
    "It marks a class as a controller where every method automatically serialises its return value to the HTTP response body as JSON (or XML, depending on content negotiation). " +
    "This is the standard annotation for building REST APIs in Spring Boot — you no longer need to annotate each method individually with @ResponseBody. " +
    "Under the hood, Spring uses HttpMessageConverter implementations (Jackson by default) to convert Java objects to JSON. " +
    "When jackson-databind is on the classpath (included via spring-boot-starter-web), Spring Boot auto-configures MappingJackson2HttpMessageConverter.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Data-Only Delivery Service",
    body:
      "A regular @Controller is like a restaurant that can serve either plated meals (HTML views) or packaged takeaway (JSON data), depending on what you ask for.\n\n" +
      "@RestController is like a takeaway-only restaurant — every order is always packaged for delivery. There is no dine-in option. Every return value goes straight into the delivery box (HTTP response body) as structured data.\n\n" +
      "The Jackson library is the packaging machine that converts your Java object into a neat JSON box. Spring Boot installs the machine automatically when you add spring-boot-starter-web."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@RestController = @Controller + @ResponseBody",
      explanation:
        "The annotation is literally declared as @Controller + @ResponseBody at the meta level. Every method in the class inherits @ResponseBody, so return values are written directly to the response body.",
      code: `// What @RestController looks like internally (Spring source)
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@Documented
@Controller            // ← marks it as a web component
@ResponseBody          // ← every method's return value → response body
public @interface RestController {
    @AliasFor(annotation = Controller.class)
    String value() default "";
}

// Your REST controller — clean, no @ResponseBody needed on methods
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;

@RestController
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello, World!";   // written directly to response body
    }
}`
    },
    {
      step: 2,
      title: "Returning Objects as JSON",
      explanation:
        "When a method returns a POJO, Jackson serialises it to JSON automatically. The class fields become JSON keys. Jackson follows JavaBean naming conventions — getters determine the JSON field names.",
      code: `import org.springframework.web.bind.annotation.*;
import java.util.List;

// Simple POJO — Jackson serialises this to JSON
public class Product {
    private Long id;
    private String name;
    private double price;

    // getters and setters (or use Lombok @Data)
    public Long getId() { return id; }
    public String getName() { return name; }
    public double getPrice() { return price; }
}

@RestController
@RequestMapping("/api/products")
public class ProductRestController {

    private final ProductService productService;

    public ProductRestController(ProductService productService) {
        this.productService = productService;
    }

    // GET /api/products → [{"id":1,"name":"Laptop","price":999.99}, ...]
    @GetMapping
    public List<Product> getAllProducts() {
        return productService.findAll();
    }

    // GET /api/products/1 → {"id":1,"name":"Laptop","price":999.99}
    @GetMapping("/{id}")
    public Product getProduct(@PathVariable Long id) {
        return productService.findById(id);
    }
}`
    },
    {
      step: 3,
      title: "Returning ResponseEntity for Full Control",
      explanation:
        "ResponseEntity wraps the response body along with HTTP status codes and headers, giving you complete control over the HTTP response. This is the preferred pattern when you need to set status codes explicitly.",
      code: `import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserRestController {

    private final UserService userService;

    public UserRestController(UserService userService) {
        this.userService = userService;
    }

    // Returns 200 OK with body
    @GetMapping("/{id}")
    public ResponseEntity<User> getUser(@PathVariable Long id) {
        return userService.findById(id)
            .map(user -> ResponseEntity.ok(user))             // 200 OK
            .orElse(ResponseEntity.notFound().build());       // 404 Not Found
    }

    // Returns 201 Created with body
    @PostMapping
    public ResponseEntity<User> createUser(@RequestBody User user) {
        User saved = userService.save(user);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);  // 201
    }

    // Returns 204 No Content
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.delete(id);
        return ResponseEntity.noContent().build();    // 204 No Content
    }
}`
    }
  ],

  keyTakeaways: [
    "@RestController combines @Controller and @ResponseBody — every method returns data directly to the response body",
    "Jackson (included via spring-boot-starter-web) automatically converts Java objects to JSON",
    "Use ResponseEntity<T> when you need to control HTTP status codes and response headers",
    "@RequestMapping at the class level sets a base path; method-level @GetMapping/@PostMapping adds to it",
    "@RestController is the standard annotation for all REST API controllers in Spring Boot"
  ],

  practiceQuestions: [
    mcq(
      "sba-restcontroller-q1",
      "What is the difference between @Controller and @RestController?",
      [
        "@RestController only handles GET requests",
        "@RestController adds @ResponseBody to every method, so return values go to the response body instead of a view",
        "@Controller cannot handle JSON at all",
        "@RestController disables security"
      ],
      1,
      "@RestController = @Controller + @ResponseBody applied to the whole class. Every method's return value is serialised to the HTTP response body (typically as JSON) rather than resolved as a view name."
    ),
    coding(
      "sba-restcontroller-q2",
      "Create a @RestController for '/api/books' that returns a hardcoded list of book titles as JSON strings on GET /api/books.",
      `import org.springframework.web.bind.annotation.*;
import java.util.List;

// TODO: Annotate this class as a REST controller mapped to /api/books
public class BookController {

    // TODO: Handle GET /api/books
    // Return List.of("Clean Code", "Effective Java", "Spring in Action")
}`,
      `import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {

    @GetMapping
    public List<String> getBooks() {
        return List.of("Clean Code", "Effective Java", "Spring in Action");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 4. @Autowired
// ─────────────────────────────────────────────
const TOPIC_AUTOWIRED_ANNOTATION = {
  id: "autowired-annotation",
  title: "@Autowired",
  courseId: "spring-boot-basics",
  section: "sb-annotations",
  prev: "restcontroller-annotation",
  next: "component-annotation",

  introduction:
    "@Autowired instructs the Spring IoC container to inject a dependency automatically. " +
    "When Spring creates a bean and finds @Autowired on a constructor, setter method, or field, it looks up the ApplicationContext for a bean that matches the required type and injects it. " +
    "This process is called dependency injection. " +
    "Constructor injection (the preferred style) works even without @Autowired in Spring 4.3+ when there is only one constructor — Spring injects automatically. " +
    "If multiple beans of the same type exist, you must use @Qualifier or @Primary to resolve the ambiguity. " +
    "Understanding @Autowired deeply means understanding how Spring resolves beans by type, then by name, and how it handles optional and circular dependencies.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Smart Office Supply System",
    body:
      "Imagine a smart office where every employee's desk has a sensor. When you sit down, the system automatically delivers exactly what you need — a developer gets a laptop and keyboard, a designer gets a drawing tablet, an accountant gets spreadsheet software.\n\n" +
      "@Autowired is the sensor on your desk. You declare 'I need a PaymentService' and Spring's smart supply system delivers the right implementation without you fetching it yourself.\n\n" +
      "@Qualifier is like putting a specific label on your desk: 'I need the STRIPE payment service, not the PayPal one.' Spring reads the label and delivers the exact variant you requested."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Three Injection Styles",
      explanation:
        "Spring supports @Autowired on constructors, setter methods, and fields. Constructor injection is strongly preferred because it makes dependencies explicit, supports immutability, and requires no Spring context in unit tests.",
      code: `// ✅ PREFERRED: Constructor Injection (no @Autowired needed in Spring 4.3+)
@Service
public class OrderService {
    private final PaymentService paymentService;
    private final InventoryService inventoryService;

    // Single constructor → Spring injects automatically
    public OrderService(PaymentService paymentService,
                        InventoryService inventoryService) {
        this.paymentService = paymentService;
        this.inventoryService = inventoryService;
    }
}

// ⚠️ ACCEPTABLE: Setter Injection (for optional dependencies)
@Service
public class NotificationService {
    private EmailService emailService;

    @Autowired(required = false)   // optional — won't fail if no bean found
    public void setEmailService(EmailService emailService) {
        this.emailService = emailService;
    }
}

// ❌ AVOID: Field Injection (hard to test, hides dependencies)
@Service
public class ReportService {
    @Autowired                     // Spring injects via reflection
    private DataSource dataSource; // cannot be final; hard to mock in tests
}`
    },
    {
      step: 2,
      title: "Resolving Ambiguity with @Qualifier",
      explanation:
        "When multiple beans of the same type are registered, Spring throws NoUniqueBeanDefinitionException. Use @Qualifier to specify which bean to inject, or @Primary to mark the default choice.",
      code: `// Two implementations of the same interface
@Service("stripePayment")
public class StripePaymentService implements PaymentService { ... }

@Service("paypalPayment")
public class PayPalPaymentService implements PaymentService { ... }

// Without @Qualifier → NoUniqueBeanDefinitionException at startup!
// With @Qualifier → Spring injects the specified bean
@Service
public class CheckoutService {
    private final PaymentService paymentService;

    public CheckoutService(
            @Qualifier("stripePayment") PaymentService paymentService) {
        this.paymentService = paymentService;
    }
}

// Alternative: @Primary marks the default when no @Qualifier is given
@Primary
@Service("stripePayment")
public class StripePaymentService implements PaymentService { ... }

// Now Spring picks StripePaymentService by default wherever PaymentService is needed`
    },
    {
      step: 3,
      title: "How Spring Resolves @Autowired Internally",
      explanation:
        "Spring's AutowiredAnnotationBeanPostProcessor processes @Autowired annotations. It first matches by type, then by name (field or parameter name), and finally consults @Qualifier. Understanding this resolution order helps debug injection failures.",
      code: `// Resolution order for @Autowired:
// 1. Find all beans matching the required TYPE
// 2. If exactly one → inject it
// 3. If multiple → check for @Primary → use it
// 4. If multiple without @Primary → match by NAME (field/param name == bean name)
// 5. If @Qualifier present → use it
// 6. If still ambiguous → NoUniqueBeanDefinitionException

// Example: Spring resolves by field name when names match
@Service
public class PaymentRouter {
    @Autowired
    private PaymentService stripePayment;  // Spring matches bean named "stripePayment"
}

// Unit testing WITHOUT Spring context (why constructor injection wins):
public class OrderServiceTest {
    @Test
    void testPlaceOrder() {
        // No Spring needed — inject mocks via constructor
        PaymentService mockPayment = Mockito.mock(PaymentService.class);
        InventoryService mockInventory = Mockito.mock(InventoryService.class);
        OrderService service = new OrderService(mockPayment, mockInventory);
        // test...
    }
}`
    }
  ],

  keyTakeaways: [
    "@Autowired tells Spring to inject a matching bean from the ApplicationContext",
    "Constructor injection is preferred: it is explicit, supports final fields, and is framework-independent in tests",
    "When multiple beans of the same type exist, use @Qualifier to specify which one or @Primary to set the default",
    "Spring 4.3+ can inject via a single-constructor class without @Autowired",
    "@Autowired(required = false) makes a dependency optional — Spring skips injection if no matching bean is found"
  ],

  practiceQuestions: [
    mcq(
      "sba-autowired-q1",
      "Which injection style is preferred in Spring and why?",
      [
        "Field injection — fewest lines of code",
        "Setter injection — most flexible at runtime",
        "Constructor injection — dependencies are explicit, fields can be final, and unit tests do not need Spring",
        "XML injection — most transparent"
      ],
      2,
      "Constructor injection is preferred because dependencies are declared explicitly in the constructor signature, fields can be marked final (immutable), and unit tests can inject mocks directly without a Spring context."
    ),
    coding(
      "sba-autowired-q2",
      "Create a ShippingService that uses constructor injection to receive a WarehouseRepository dependency. Add a method shipOrder(Long orderId) that calls warehouseRepository.findOrder(orderId).",
      `import org.springframework.stereotype.Service;

public interface WarehouseRepository {
    String findOrder(Long orderId);
}

// TODO: Annotate ShippingService as a Spring service
// TODO: Inject WarehouseRepository via constructor
public class ShippingService {

    // TODO: add field, constructor, and shipOrder method
}`,
      `import org.springframework.stereotype.Service;

public interface WarehouseRepository {
    String findOrder(Long orderId);
}

@Service
public class ShippingService {
    private final WarehouseRepository warehouseRepository;

    public ShippingService(WarehouseRepository warehouseRepository) {
        this.warehouseRepository = warehouseRepository;
    }

    public String shipOrder(Long orderId) {
        return warehouseRepository.findOrder(orderId);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 5. @Component
// ─────────────────────────────────────────────
const TOPIC_COMPONENT_ANNOTATION = {
  id: "component-annotation",
  title: "@Component",
  courseId: "spring-boot-basics",
  section: "sb-annotations",
  prev: "autowired-annotation",
  next: "service-annotation",

  introduction:
    "@Component is the generic stereotype annotation that marks a Java class as a Spring-managed bean. " +
    "When @ComponentScan scans the classpath, it detects every class annotated with @Component (and its specialisations) and registers them in the ApplicationContext. " +
    "Spring instantiates these classes, manages their lifecycle (creation, dependency injection, destruction), and makes them available for injection throughout the application. " +
    "@Component is the base annotation; @Service, @Repository, and @Controller are all specialisations of @Component and behave identically for component scanning purposes, but carry additional semantic meaning and may trigger extra Spring behaviour (e.g., @Repository enables exception translation).",

  realWorldAnalogy: {
    title: "Real-World Analogy: Employee Badge System",
    body:
      "Imagine a large company where employees wear badges to get through security. @Component is the basic 'Employee' badge that grants general access to the building.\n\n" +
      "@Service is a 'Senior Developer' badge — still an employee badge, but with a clearer role title.\n" +
      "@Repository is a 'Database Admin' badge — employee badge plus special access to the server room.\n" +
      "@Controller is a 'Client Relations' badge — employee badge plus permission to speak to clients directly.\n\n" +
      "Spring's @ComponentScan is the security system: it scans everyone coming in, reads their badge (@Component), and assigns them to their department (registers them as beans)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@Component Registration and Bean Naming",
      explanation:
        "By default, Spring names the bean after the class name with the first letter lowercased. You can override the bean name by passing a value to @Component. Understanding bean names matters when using @Qualifier or getBean().",
      code: `import org.springframework.stereotype.Component;

// Default bean name: "emailValidator" (class name, first letter lowercase)
@Component
public class EmailValidator {
    public boolean isValid(String email) {
        return email != null && email.contains("@");
    }
}

// Custom bean name: "myValidator"
@Component("myValidator")
public class PhoneValidator {
    public boolean isValid(String phone) {
        return phone != null && phone.matches("\\\\d{10}");
    }
}

// Retrieve by name (rarely needed in practice — prefer @Autowired)
@SpringBootApplication
public class App {
    public static void main(String[] args) {
        var ctx = SpringApplication.run(App.class, args);
        EmailValidator ev = ctx.getBean("emailValidator", EmailValidator.class);
        PhoneValidator pv = ctx.getBean("myValidator", PhoneValidator.class);
    }
}`
    },
    {
      step: 2,
      title: "@Component vs @Bean — When to Use Each",
      explanation:
        "@Component is used on your own classes. @Bean is used inside @Configuration classes when you need to instantiate third-party classes or when construction logic is too complex for annotation-based scanning.",
      code: `// @Component — annotate YOUR classes directly
@Component
public class CsvParser {
    public List<String[]> parse(String filePath) { /* ... */ return List.of(); }
}

// @Bean inside @Configuration — use for third-party classes or complex wiring
@Configuration
public class AppConfig {

    // You cannot annotate ObjectMapper (third-party) with @Component
    // So you declare it as a @Bean
    @Bean
    public ObjectMapper objectMapper() {
        return new ObjectMapper()
            .configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false)
            .findAndRegisterModules();
    }

    // Complex construction logic → @Bean
    @Bean
    public RestTemplate restTemplate() {
        RestTemplate rt = new RestTemplate();
        rt.setInterceptors(List.of(new LoggingInterceptor()));
        rt.setErrorHandler(new CustomErrorHandler());
        return rt;
    }
}`
    },
    {
      step: 3,
      title: "Bean Scope — Singleton vs Prototype",
      explanation:
        "By default, every @Component bean is a singleton — Spring creates one instance shared across the entire application. Use @Scope('prototype') when each injection point needs a fresh instance.",
      code: `import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

// Default: SINGLETON — one instance for the whole application
@Component
public class AppSettings {
    private final Map<String, String> settings = new HashMap<>();
    // All classes share this single instance
}

// PROTOTYPE — new instance every time it is injected or requested
@Component
@Scope("prototype")
public class RequestContext {
    private final String requestId = UUID.randomUUID().toString();

    public String getRequestId() { return requestId; }
}

// REQUEST scope — one instance per HTTP request (web apps only)
@Component
@Scope(value = "request", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class UserSession {
    private String username;
    // Different users get different instances
}

// Available scopes: singleton (default), prototype, request, session, application`
    }
  ],

  keyTakeaways: [
    "@Component is the base stereotype annotation that registers a class as a Spring bean",
    "@Service, @Repository, and @Controller are all @Component specialisations with additional semantic meaning",
    "Default bean name = class name with first letter lowercased; override by passing a string to @Component",
    "Use @Component on your own classes; use @Bean in @Configuration for third-party or complex beans",
    "Beans are singletons by default; use @Scope('prototype') when each injection needs a fresh instance"
  ],

  practiceQuestions: [
    mcq(
      "sba-component-q1",
      "What is the default bean name Spring assigns to a class annotated with @Component?",
      [
        "The fully-qualified class name",
        "The class name with the first letter lowercased",
        "The class name in UPPERCASE",
        "A random UUID generated at startup"
      ],
      1,
      "Spring derives the default bean name from the simple class name by lowercasing the first letter. A class named PasswordEncoder becomes the bean named 'passwordEncoder'."
    ),
    coding(
      "sba-component-q2",
      "Create a @Component called TemperatureConverter with a method celsiusToFahrenheit(double celsius) that returns the Fahrenheit value.",
      `import org.springframework.stereotype.Component;

// TODO: Annotate as a Spring component
public class TemperatureConverter {

    // TODO: implement celsiusToFahrenheit(double celsius)
    // Formula: (celsius * 9/5) + 32
}`,
      `import org.springframework.stereotype.Component;

@Component
public class TemperatureConverter {

    public double celsiusToFahrenheit(double celsius) {
        return (celsius * 9.0 / 5.0) + 32.0;
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 6. @Service
// ─────────────────────────────────────────────
const TOPIC_SERVICE_ANNOTATION = {
  id: "service-annotation",
  title: "@Service",
  courseId: "spring-boot-basics",
  section: "sb-annotations",
  prev: "component-annotation",
  next: "repository-annotation",

  introduction:
    "@Service is a specialisation of @Component that marks a class as a business-logic layer component. " +
    "From a component-scanning perspective, @Service is identical to @Component — both cause Spring to register the class as a bean. " +
    "The distinction is semantic: using @Service communicates intent to other developers and tooling. " +
    "Service classes typically orchestrate calls to repositories, apply business rules, manage transactions, and coordinate between different parts of the application. " +
    "In layered architecture, the flow is: Controller (web layer) → Service (business layer) → Repository (data layer). " +
    "@Transactional is often applied at the service layer to manage database transaction boundaries.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Bank's Operations Team",
    body:
      "In a bank:\n" +
      "- The @Controller is the teller at the counter — receives requests from customers.\n" +
      "- The @Service is the operations team — applies business rules (check account balance, verify limits, calculate interest).\n" +
      "- The @Repository is the records department — reads from and writes to the actual ledger (database).\n\n" +
      "The teller never touches the ledger directly. They hand the request to the operations team, who apply rules and tell the records department what to update. This separation keeps responsibilities clean and swappable."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@Service in the Layered Architecture",
      explanation:
        "A typical Spring Boot application follows three layers: Controller, Service, Repository. Each layer has a single responsibility and depends on the layer below it. The Service layer is where business logic lives.",
      code: `// Layer 1: Controller — handles HTTP, calls Service
@RestController
@RequestMapping("/api/accounts")
public class AccountController {
    private final AccountService accountService;   // ← depends on Service layer

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @PostMapping("/{id}/withdraw")
    public ResponseEntity<String> withdraw(@PathVariable Long id,
                                           @RequestParam double amount) {
        accountService.withdraw(id, amount);
        return ResponseEntity.ok("Withdrawal successful");
    }
}

// Layer 2: Service — applies business rules
@Service
public class AccountService {
    private final AccountRepository accountRepository;   // ← depends on Repository layer

    public AccountService(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    public void withdraw(Long accountId, double amount) {
        Account account = accountRepository.findById(accountId)
            .orElseThrow(() -> new AccountNotFoundException(accountId));
        if (account.getBalance() < amount) {
            throw new InsufficientFundsException("Balance too low");
        }
        account.setBalance(account.getBalance() - amount);
        accountRepository.save(account);
    }
}

// Layer 3: Repository — data access only (next topic)`
    },
    {
      step: 2,
      title: "@Transactional on Service Methods",
      explanation:
        "@Transactional is commonly placed on @Service methods to define transaction boundaries. Spring wraps the method in a transaction: if it completes without exception, the transaction commits; if a RuntimeException is thrown, it rolls back.",
      code: `import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TransferService {
    private final AccountRepository accountRepository;

    public TransferService(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    // Entire method runs in ONE transaction
    // If any step throws RuntimeException → entire transaction rolls back
    @Transactional
    public void transfer(Long fromId, Long toId, double amount) {
        Account from = accountRepository.findById(fromId).orElseThrow();
        Account to   = accountRepository.findById(toId).orElseThrow();

        from.setBalance(from.getBalance() - amount);  // step 1
        accountRepository.save(from);

        // If an exception occurs here, step 1 is rolled back automatically
        to.setBalance(to.getBalance() + amount);      // step 2
        accountRepository.save(to);
    }

    // Read-only transaction — database can optimise (no dirty-check, no flush)
    @Transactional(readOnly = true)
    public Account getAccount(Long id) {
        return accountRepository.findById(id).orElseThrow();
    }
}`
    },
    {
      step: 3,
      title: "Service Layer Best Practices",
      explanation:
        "Service classes should be thin orchestrators: delegate data access to repositories, apply business logic, and throw domain-specific exceptions. Avoid HTTP-specific code (request/response objects) inside the Service layer.",
      code: `import org.springframework.stereotype.Service;
import java.util.List;

// Custom domain exceptions — not HTTP-specific
public class ProductNotFoundException extends RuntimeException {
    public ProductNotFoundException(Long id) {
        super("Product not found: " + id);
    }
}

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public ProductService(ProductRepository productRepository,
                          CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    // Business rule: price must be positive
    public Product createProduct(String name, double price, Long categoryId) {
        if (price <= 0) {
            throw new IllegalArgumentException("Price must be positive");
        }
        Category category = categoryRepository.findById(categoryId)
            .orElseThrow(() -> new RuntimeException("Category not found: " + categoryId));

        Product product = new Product(name, price, category);
        return productRepository.save(product);
    }

    public List<Product> findByCategory(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }

    public Product findById(Long id) {
        return productRepository.findById(id)
            .orElseThrow(() -> new ProductNotFoundException(id));
    }
}`
    }
  ],

  keyTakeaways: [
    "@Service is a specialised @Component that semantically marks a class as the business-logic layer",
    "In layered architecture: Controller → Service → Repository; each layer has one responsibility",
    "@Transactional on a service method wraps it in a database transaction with automatic commit/rollback",
    "Service classes should throw domain-specific exceptions, not HTTP status codes",
    "Keep HTTP concerns (request/response objects) in the Controller layer, not the Service layer"
  ],

  practiceQuestions: [
    mcq(
      "sba-service-q1",
      "In a standard Spring Boot layered architecture, which layer should contain business logic and transaction management?",
      [
        "@Controller layer — closest to the HTTP request",
        "@Repository layer — closest to the database",
        "@Service layer — between Controller and Repository",
        "@Component layer — the base of all annotations"
      ],
      2,
      "The @Service layer sits between Controller (web) and Repository (data). It is responsible for business rules, orchestrating calls to repositories, and managing transactions via @Transactional."
    ),
    coding(
      "sba-service-q2",
      "Create an InvoiceService annotated with @Service. Add a transactional method calculateTotal(List<Double> items) that returns the sum of all items. Throw IllegalArgumentException if the list is empty.",
      `import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

// TODO: Annotate as a Service
public class InvoiceService {

    // TODO: Add @Transactional calculateTotal method
    // Throw IllegalArgumentException if items is null or empty
    // Return the sum of all items
}`,
      `import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class InvoiceService {

    @Transactional
    public double calculateTotal(List<Double> items) {
        if (items == null || items.isEmpty()) {
            throw new IllegalArgumentException("Items list must not be empty");
        }
        return items.stream().mapToDouble(Double::doubleValue).sum();
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 7. @Repository
// ─────────────────────────────────────────────
const TOPIC_REPOSITORY_ANNOTATION = {
  id: "repository-annotation",
  title: "@Repository",
  courseId: "spring-boot-basics",
  section: "sb-annotations",
  prev: "service-annotation",
  next: "get-api",

  introduction:
    "@Repository is a specialisation of @Component that marks a class as a data-access object (DAO). " +
    "It has two purposes beyond @Component: it communicates the data-access role clearly, and it enables Spring's persistence exception translation. " +
    "Exception translation converts low-level, technology-specific exceptions (SQLException from JDBC, HibernateException from Hibernate, JPA exceptions) into Spring's unified DataAccessException hierarchy. " +
    "This means your service layer does not need to handle JDBC-specific or ORM-specific exceptions — it catches predictable Spring exceptions instead. " +
    "In modern Spring Boot applications, most data access is handled through Spring Data JPA interfaces that extend JpaRepository. " +
    "Spring Data automatically implements these interfaces and applies @Repository behaviour, so you rarely write @Repository on your own classes.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Filing Cabinet Clerk",
    body:
      "A @Repository class is like a filing cabinet clerk. Their only job is to:\n" +
      "1. Store documents (save records to the database)\n" +
      "2. Retrieve documents (query the database)\n" +
      "3. Update documents (update records)\n" +
      "4. Shred documents (delete records)\n\n" +
      "The clerk does NOT decide what to file or why — that is the operations team's (@Service) job. The clerk just knows where things are stored and how to retrieve them efficiently.\n\n" +
      "Exception translation: if the filing cabinet jams (database error), the clerk converts the raw cabinet malfunction into a standard error report that the operations team can understand, regardless of what brand of filing cabinet is used."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@Repository with Spring Data JPA",
      explanation:
        "The most common pattern in Spring Boot is extending JpaRepository, which provides full CRUD operations. Spring Data generates the implementation at startup — you only write the interface.",
      code: `import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

// Spring Data JPA generates all CRUD methods automatically
// @Repository is optional here — Spring Data adds it internally
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Spring generates: SELECT * FROM product WHERE name = ?
    List<Product> findByName(String name);

    // Spring generates: SELECT * FROM product WHERE price < ?
    List<Product> findByPriceLessThan(double maxPrice);

    // Spring generates: SELECT * FROM product WHERE category_id = ? AND active = true
    List<Product> findByCategoryIdAndActiveTrue(Long categoryId);

    // Custom JPQL query
    @Query("SELECT p FROM Product p WHERE p.price BETWEEN :min AND :max")
    List<Product> findByPriceRange(double min, double max);
}`
    },
    {
      step: 2,
      title: "Exception Translation in Action",
      explanation:
        "@Repository triggers Spring's PersistenceExceptionTranslationPostProcessor, which wraps the bean in a proxy. Any JPA/Hibernate/JDBC exception thrown by a method is caught and re-thrown as a Spring DataAccessException subclass.",
      code: `import org.springframework.dao.DataAccessException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.stereotype.Repository;

// Custom @Repository (manual DAO — less common but illustrative)
@Repository
public class CustomUserRepository {
    private final JdbcTemplate jdbcTemplate;

    public CustomUserRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public User findById(Long id) {
        try {
            return jdbcTemplate.queryForObject(
                "SELECT * FROM users WHERE id = ?",
                (rs, row) -> new User(rs.getLong("id"), rs.getString("email")),
                id
            );
        } catch (EmptyResultDataAccessException e) {
            return null;   // Spring exception — not JDBC-specific
        }
    }
}

// Service catches Spring's exception hierarchy — not raw SQLException:
@Service
public class UserService {
    public User getUser(Long id) {
        try {
            return userRepository.findById(id);
        } catch (DataIntegrityViolationException e) {
            throw new BusinessException("Data constraint violated");
        } catch (DataAccessException e) {
            throw new BusinessException("Database error occurred");
        }
    }
}`
    },
    {
      step: 3,
      title: "Full CRUD with JpaRepository",
      explanation:
        "JpaRepository inherits from PagingAndSortingRepository and CrudRepository, providing over 20 ready-to-use methods. Knowing these prevents you from writing unnecessary custom queries.",
      code: `// JpaRepository provides all of these for free:
// save(entity)           → INSERT or UPDATE
// findById(id)           → SELECT by primary key → Optional<T>
// findAll()              → SELECT all records → List<T>
// findAll(pageable)      → paginated SELECT → Page<T>
// count()                → SELECT COUNT(*)
// existsById(id)         → SELECT EXISTS
// deleteById(id)         → DELETE by primary key
// delete(entity)         → DELETE the entity
// deleteAll()            → DELETE all records

@Service
public class CategoryService {
    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public Category create(String name) {
        Category cat = new Category();
        cat.setName(name);
        return categoryRepository.save(cat);    // INSERT
    }

    public Optional<Category> findById(Long id) {
        return categoryRepository.findById(id); // SELECT by PK
    }

    public List<Category> findAll() {
        return categoryRepository.findAll();    // SELECT all
    }

    public void delete(Long id) {
        categoryRepository.deleteById(id);      // DELETE
    }

    public long count() {
        return categoryRepository.count();      // COUNT(*)
    }
}`
    }
  ],

  keyTakeaways: [
    "@Repository marks a class as a data-access component and enables Spring's persistence exception translation",
    "Exception translation converts technology-specific exceptions (SQLException, HibernateException) to Spring's DataAccessException hierarchy",
    "Spring Data JPA interfaces extending JpaRepository get a full CRUD implementation generated automatically at startup",
    "Method names in Spring Data JPA interfaces are parsed into SQL queries (findByName, findByPriceLessThan, etc.)",
    "In modern Spring Boot apps, you rarely write @Repository on your own classes — Spring Data adds it to generated implementations"
  ],

  practiceQuestions: [
    mcq(
      "sba-repository-q1",
      "What extra feature does @Repository add beyond what @Component provides?",
      [
        "It enables HTTP request mapping",
        "It enables persistence exception translation — converting ORM/JDBC exceptions to Spring's DataAccessException hierarchy",
        "It enables automatic transaction management",
        "It enables JSON serialisation"
      ],
      1,
      "@Repository activates Spring's PersistenceExceptionTranslationPostProcessor for that bean, which intercepts ORM/JDBC exceptions and re-throws them as Spring's unified DataAccessException subclasses."
    ),
    coding(
      "sba-repository-q2",
      "Create a Spring Data JPA repository interface for an Employee entity (fields: Long id, String name, String department). Add a method to find all employees by department.",
      `import org.springframework.data.jpa.repository.JpaRepository;
import javax.persistence.*;

@Entity
public class Employee {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String department;
    // getters/setters omitted for brevity
}

// TODO: Create EmployeeRepository interface extending JpaRepository
// TODO: Add findByDepartment(String department) method`,
      `import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    // Spring Data generates: SELECT * FROM employee WHERE department = ?
    List<Employee> findByDepartment(String department);
}`
    )
  ]
};

// ─────────────────────────────────────────────
// SECTION 6 — REST API Basics
// ─────────────────────────────────────────────

// 8. GET API
const TOPIC_GET_API = {
  id: "get-api",
  title: "GET API",
  courseId: "spring-boot-basics",
  section: "sb-rest-basics",
  prev: "repository-annotation",
  next: "post-api",

  introduction:
    "The HTTP GET method is used to retrieve data from a server without modifying any state. " +
    "In Spring Boot, GET endpoints are created by annotating a @RestController method with @GetMapping (a shortcut for @RequestMapping(method = RequestMethod.GET)). " +
    "GET requests are idempotent and safe: calling the same endpoint multiple times produces the same result and does not change server state. " +
    "Data can be passed to a GET endpoint via path variables (@PathVariable), query parameters (@RequestParam), or request headers. " +
    "The standard HTTP status code for a successful GET is 200 OK. " +
    "When a resource is not found, the API should return 404 Not Found instead of 200 with an empty body.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Reading a Library Book",
    body:
      "A GET request is like visiting a library and asking to read a book. You are not changing the library — you are only reading.\n\n" +
      "GET /api/books → 'Show me all books in the library' (list all resources)\n" +
      "GET /api/books/42 → 'Show me the book with ID 42' (get one specific resource)\n" +
      "GET /api/books?author=Martin → 'Show me books by Martin' (filter via query param)\n\n" +
      "The librarian (@Service) checks the catalog (@Repository) and hands you the book. The library's collection is unchanged after your visit."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Basic @GetMapping — List and Single Resource",
      explanation:
        "The most common GET patterns are retrieving a collection (list all) and retrieving a single item by its identifier. Use @PathVariable to extract the ID from the URL path.",
      code: `import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // GET /api/employees → 200 OK with list of all employees
    @GetMapping
    public List<Employee> getAllEmployees() {
        return employeeService.findAll();
    }

    // GET /api/employees/5 → 200 OK with one employee, or 404 if not found
    @GetMapping("/{id}")
    public ResponseEntity<Employee> getEmployeeById(@PathVariable Long id) {
        return employeeService.findById(id)
            .map(ResponseEntity::ok)                  // 200 OK
            .orElse(ResponseEntity.notFound().build()); // 404 Not Found
    }
}`
    },
    {
      step: 2,
      title: "Query Parameters with @RequestParam",
      explanation:
        "@RequestParam binds HTTP query string parameters (e.g., ?department=IT&active=true) to method arguments. Parameters can be optional by setting required = false and providing a defaultValue.",
      code: `import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // GET /api/employees/search?department=IT
    // GET /api/employees/search?department=IT&minSalary=50000
    @GetMapping("/search")
    public List<Employee> searchEmployees(
            @RequestParam String department,
            @RequestParam(required = false, defaultValue = "0") double minSalary) {

        return employeeService.findByDepartmentAndMinSalary(department, minSalary);
    }

    // GET /api/employees?page=0&size=10&sort=name
    @GetMapping
    public ResponseEntity<List<Employee>> getEmployees(
            @RequestParam(defaultValue = "0")  int page,
            @RequestParam(defaultValue = "10") int size) {

        List<Employee> employees = employeeService.findPaginated(page, size);
        return ResponseEntity.ok(employees);
    }
}`
    },
    {
      step: 3,
      title: "Complete GET Controller with Proper Status Codes",
      explanation:
        "A production-quality GET controller returns appropriate HTTP status codes, uses ResponseEntity for control, and maps service exceptions to proper error responses. This example shows the full pattern.",
      code: `import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // GET /api/products → 200 OK, list
    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {
        List<Product> products = productService.findAll();
        return ResponseEntity.ok(products);    // 200 OK
    }

    // GET /api/products/7 → 200 OK or 404
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProduct(@PathVariable Long id) {
        try {
            Product product = productService.findById(id);
            return ResponseEntity.ok(product);             // 200 OK
        } catch (ProductNotFoundException e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, e.getMessage());
        }
    }

    // GET /api/products/category/3 → list by category
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<Product>> getByCategory(@PathVariable Long categoryId) {
        List<Product> products = productService.findByCategory(categoryId);
        if (products.isEmpty()) {
            return ResponseEntity.noContent().build();     // 204 No Content
        }
        return ResponseEntity.ok(products);                // 200 OK
    }
}

// Example responses:
// GET /api/products        → 200 [{"id":1,"name":"Laptop","price":999.99}, ...]
// GET /api/products/99     → 404 {"message":"Product not found: 99"}
// GET /api/products/cat/5  → 204 (if no products in that category)`
    }
  ],

  keyTakeaways: [
    "@GetMapping maps HTTP GET requests to a controller method; it is a shortcut for @RequestMapping(method = GET)",
    "GET is idempotent and safe — it should never modify server state",
    "Use @PathVariable to extract values from the URL path (e.g., /products/{id})",
    "Use @RequestParam to bind query string parameters (e.g., ?sort=name&page=0)",
    "Return 200 OK for successful retrieval, 404 Not Found when the resource does not exist"
  ],

  practiceQuestions: [
    mcq(
      "sba-getapi-q1",
      "Which HTTP status code should a GET endpoint return when the requested resource does not exist?",
      ["200 OK with null body", "204 No Content", "404 Not Found", "400 Bad Request"],
      2,
      "404 Not Found is the correct status when a specific resource cannot be found. 200 OK with null/empty body is misleading. 204 No Content means success with no data to return."
    ),
    coding(
      "sba-getapi-q2",
      "Create a GET endpoint '/api/courses/{id}' that returns a Course object if found (200 OK) or 404 Not Found if not. Use ResponseEntity and Optional.",
      `import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

// Assume CourseService has: Optional<Course> findById(Long id)
// Assume Course has fields: Long id, String title

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    // TODO: Add GET /{id} endpoint
    // Return 200 with course if found, 404 if not
}`,
      `import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Course> getCourse(@PathVariable Long id) {
        return courseService.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 9. POST API
// ─────────────────────────────────────────────
const TOPIC_POST_API = {
  id: "post-api",
  title: "POST API",
  courseId: "spring-boot-basics",
  section: "sb-rest-basics",
  prev: "get-api",
  next: "put-api",

  introduction:
    "The HTTP POST method is used to create a new resource on the server. " +
    "The client sends data in the request body (typically JSON), and the server creates the resource and returns either the created resource or its location. " +
    "In Spring Boot, POST endpoints use @PostMapping and @RequestBody to deserialise the incoming JSON into a Java object. " +
    "The standard HTTP status code for a successful resource creation is 201 Created. " +
    "Best practice is to also include a Location header pointing to the newly created resource's URL. " +
    "Input validation is critical in POST endpoints — use Bean Validation (@Valid with @NotNull, @Size, etc.) to validate the request body before processing.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Filling Out a Registration Form",
    body:
      "A POST request is like filling out a new membership registration form at a gym. You provide your details (request body), hand the form to the receptionist (@Controller), who passes it to the admin (@Service), who creates your membership record in the system (@Repository) and gives you a membership card with your new ID (201 Created response).\n\n" +
      "The difference from GET: you are CREATING something new. After the POST, a new record exists that did not exist before.\n\n" +
      "POST is not idempotent — submitting the same form twice creates two separate memberships. This distinguishes it from PUT, which updates an existing record."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@PostMapping and @RequestBody",
      explanation:
        "@PostMapping maps HTTP POST requests to a method. @RequestBody tells Spring to deserialise the JSON request body into the specified Java object using Jackson. Without @RequestBody, the parameter is null.",
      code: `import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

// Request DTO — represents the JSON body the client sends
public class CreateProductRequest {
    private String name;
    private double price;
    private Long categoryId;

    // getters and setters
    public String getName()       { return name; }
    public double getPrice()      { return price; }
    public Long getCategoryId()   { return categoryId; }
}

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // POST /api/products
    // Request body: {"name":"Laptop","price":999.99,"categoryId":1}
    // Response: 201 Created with the saved product
    @PostMapping
    public ResponseEntity<Product> createProduct(
            @RequestBody CreateProductRequest request) {

        Product saved = productService.createProduct(
            request.getName(),
            request.getPrice(),
            request.getCategoryId()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);  // 201
    }
}`
    },
    {
      step: 2,
      title: "Input Validation with @Valid",
      explanation:
        "Always validate POST request bodies before processing. Spring integrates with Hibernate Validator via @Valid. Add javax.validation annotations to your DTO, then annotate the @RequestBody parameter with @Valid. Spring throws MethodArgumentNotValidException (400 Bad Request) if validation fails.",
      code: `import javax.validation.Valid;
import javax.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

// Validated DTO
public class CreateUserRequest {
    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 50, message = "Name must be 2–50 characters")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Email must be a valid address")
    private String email;

    @NotNull(message = "Age is required")
    @Min(value = 18, message = "Must be at least 18")
    @Max(value = 120, message = "Age must be realistic")
    private Integer age;

    // getters...
}

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // @Valid triggers validation before the method body runs
    // Invalid input → 400 Bad Request with validation error details
    @PostMapping
    public ResponseEntity<User> createUser(@Valid @RequestBody CreateUserRequest request) {
        User saved = userService.create(request.getName(), request.getEmail(), request.getAge());
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}`
    },
    {
      step: 3,
      title: "Returning 201 Created with Location Header",
      explanation:
        "REST best practice: after creating a resource, return 201 Created with a Location header pointing to the new resource's URL. Use UriComponentsBuilder (injected by Spring) to build the URL programmatically.",
      code: `import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;
import java.net.URI;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<Order> createOrder(
            @Valid @RequestBody CreateOrderRequest request,
            UriComponentsBuilder uriBuilder) {

        Order saved = orderService.create(request);

        // Build Location header: /api/orders/123
        URI location = uriBuilder
            .path("/api/orders/{id}")
            .buildAndExpand(saved.getId())
            .toUri();

        return ResponseEntity
            .created(location)       // sets status to 201 AND adds Location header
            .body(saved);
    }
}

// Response headers:
// HTTP/1.1 201 Created
// Location: http://localhost:8080/api/orders/123
// Content-Type: application/json
//
// Response body: {"id":123,"status":"PENDING","total":249.99}`
    }
  ],

  keyTakeaways: [
    "@PostMapping maps HTTP POST requests for creating new resources",
    "@RequestBody deserialises the JSON request body into a Java object via Jackson",
    "The correct HTTP status code for successful resource creation is 201 Created",
    "Use @Valid on the @RequestBody parameter to trigger Bean Validation before the method runs",
    "Return a Location header pointing to the new resource's URL as a REST best practice"
  ],

  practiceQuestions: [
    mcq(
      "sba-postapi-q1",
      "What HTTP status code should a successful POST endpoint return when creating a new resource?",
      ["200 OK", "201 Created", "202 Accepted", "204 No Content"],
      1,
      "201 Created is the correct status for a successful resource creation. 200 OK implies the request was processed but does not specifically indicate creation. 202 Accepted means the request was received but not yet processed."
    ),
    coding(
      "sba-postapi-q2",
      "Create a POST endpoint '/api/categories' that accepts a JSON body with a 'name' field (required, 2–30 chars), creates a Category, and returns 201 Created.",
      `import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import javax.validation.Valid;
import javax.validation.constraints.*;

public class CreateCategoryRequest {
    // TODO: add name field with @NotBlank and @Size(min=2, max=30) constraints
    private String name;
    public String getName() { return name; }
}

// Assume Category has Long id, String name
// Assume CategoryService has Category create(String name)

@RestController
@RequestMapping("/api/categories")
public class CategoryController {
    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    // TODO: Add POST /api/categories endpoint with @Valid validation
}`,
      `import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import javax.validation.Valid;
import javax.validation.constraints.*;

public class CreateCategoryRequest {
    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 30, message = "Name must be 2–30 characters")
    private String name;
    public String getName() { return name; }
}

@RestController
@RequestMapping("/api/categories")
public class CategoryController {
    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @PostMapping
    public ResponseEntity<Category> createCategory(
            @Valid @RequestBody CreateCategoryRequest request) {
        Category saved = categoryService.create(request.getName());
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 10. PUT API
// ─────────────────────────────────────────────
const TOPIC_PUT_API = {
  id: "put-api",
  title: "PUT API",
  courseId: "spring-boot-basics",
  section: "sb-rest-basics",
  prev: "post-api",
  next: "delete-api",

  introduction:
    "The HTTP PUT method is used to replace an existing resource entirely with the data provided in the request body. " +
    "PUT is idempotent: calling it multiple times with the same data produces the same result — no side effects accumulate. " +
    "In Spring Boot, PUT endpoints use @PutMapping and @RequestBody. The resource to update is typically identified in the URL path via @PathVariable. " +
    "The standard HTTP status code for a successful full update is 200 OK (with the updated resource in the body) or 204 No Content (update successful, no body). " +
    "Unlike PATCH (partial update), PUT replaces the entire resource — if a field is missing from the request body, it is typically set to null or a default value. " +
    "If the resource does not exist, the convention varies: some APIs return 404, others create the resource (upsert pattern).",

  realWorldAnalogy: {
    title: "Real-World Analogy: Replacing a Form on File",
    body:
      "PUT is like completely replacing a form in a filing cabinet. You take out the old form and put in an entirely new one.\n\n" +
      "If your employee profile previously had: name=Alice, department=Sales, salary=50000\n" +
      "And you PUT: name=Alice, department=Engineering (missing salary)\n" +
      "The result is: name=Alice, department=Engineering, salary=null (the entire record is replaced)\n\n" +
      "This differs from PATCH (partial update), which would be like using correction fluid — you change only the specific fields you mention and leave the rest intact.\n\n" +
      "PUT is idempotent: replacing the form with the same data 100 times gives the same result as doing it once."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@PutMapping — Full Resource Replacement",
      explanation:
        "@PutMapping maps HTTP PUT requests. The ID in the path identifies which resource to update. @RequestBody provides the new state of the entire resource. Always validate that the path ID matches the body ID to prevent inconsistencies.",
      code: `import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

public class UpdateEmployeeRequest {
    private String name;
    private String department;
    private double salary;
    private String email;

    // getters and setters
    public String getName()       { return name; }
    public String getDepartment() { return department; }
    public double getSalary()     { return salary; }
    public String getEmail()      { return email; }
}

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // PUT /api/employees/5
    // Request body: {"name":"Alice","department":"Engineering","salary":75000,"email":"alice@co.com"}
    // Response: 200 OK with updated employee
    @PutMapping("/{id}")
    public ResponseEntity<Employee> updateEmployee(
            @PathVariable Long id,
            @Valid @RequestBody UpdateEmployeeRequest request) {

        Employee updated = employeeService.update(id, request);
        return ResponseEntity.ok(updated);   // 200 OK with body
    }
}`
    },
    {
      step: 2,
      title: "Service Layer for PUT — Replace vs Create",
      explanation:
        "The service method for PUT must: find the existing resource, replace all its fields, and save. Optionally, implement upsert — create if not exists. Return 404 if strictly updating is required.",
      code: `import org.springframework.stereotype.Service;

@Service
public class EmployeeService {
    private final EmployeeRepository employeeRepository;

    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    // STRICT UPDATE — return 404 if not found
    public Employee update(Long id, UpdateEmployeeRequest request) {
        Employee existing = employeeRepository.findById(id)
            .orElseThrow(() -> new EmployeeNotFoundException(id));

        // Replace ALL fields (this is what PUT means)
        existing.setName(request.getName());
        existing.setDepartment(request.getDepartment());
        existing.setSalary(request.getSalary());
        existing.setEmail(request.getEmail());
        // Fields not in the request should be set to null/default in a true PUT
        // existing.setPhoneNumber(null);   // ← cleared if not in request

        return employeeRepository.save(existing);
    }

    // UPSERT — create if not exists (alternative PUT behaviour)
    public Employee upsert(Long id, UpdateEmployeeRequest request) {
        Employee employee = employeeRepository.findById(id)
            .orElse(new Employee());  // create new if not found

        employee.setId(id);
        employee.setName(request.getName());
        employee.setDepartment(request.getDepartment());
        employee.setSalary(request.getSalary());
        employee.setEmail(request.getEmail());

        return employeeRepository.save(employee);
    }
}`
    },
    {
      step: 3,
      title: "PUT vs PATCH — Choosing the Right Method",
      explanation:
        "Understanding when to use PUT vs PATCH prevents API design mistakes. Use PUT for full replacement, PATCH for partial updates. Spring Boot supports PATCH via @PatchMapping.",
      code: `import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // PUT — REPLACES the entire user
    // Client must send ALL fields; missing fields are cleared
    @PutMapping("/{id}")
    public ResponseEntity<User> replaceUser(
            @PathVariable Long id,
            @Valid @RequestBody UserUpdateRequest request) {
        User updated = userService.replace(id, request);
        return ResponseEntity.ok(updated);
    }

    // PATCH — UPDATES only supplied fields
    // Client sends only the fields to change; others are preserved
    @PatchMapping("/{id}")
    public ResponseEntity<User> partialUpdate(
            @PathVariable Long id,
            @RequestBody Map<String, Object> updates) {
        User updated = userService.partialUpdate(id, updates);
        return ResponseEntity.ok(updated);
    }
}

// PUT example — send all fields:
// PUT /api/users/1  {"name":"Alice","email":"alice@new.com","age":30}
// → replaces entire user record

// PATCH example — send only changed fields:
// PATCH /api/users/1  {"email":"alice@new.com"}
// → only email is updated; name and age stay the same`
    }
  ],

  keyTakeaways: [
    "@PutMapping maps HTTP PUT requests for replacing an existing resource",
    "PUT is idempotent — calling it multiple times with the same data produces the same result",
    "PUT replaces the entire resource; missing fields in the request body should be cleared or set to defaults",
    "Use PATCH (via @PatchMapping) for partial updates where only specified fields change",
    "Return 200 OK with the updated resource or 204 No Content on success; 404 if the resource does not exist"
  ],

  practiceQuestions: [
    mcq(
      "sba-putapi-q1",
      "What is the key difference between PUT and PATCH in REST APIs?",
      [
        "PUT is for creating, PATCH is for deleting",
        "PUT replaces the entire resource; PATCH updates only the specified fields",
        "PUT uses query parameters; PATCH uses a request body",
        "PUT is not idempotent; PATCH is idempotent"
      ],
      1,
      "PUT replaces the entire resource — all fields must be sent and missing fields are cleared. PATCH is a partial update — only the specified fields are changed and the rest of the resource remains intact."
    ),
    coding(
      "sba-putapi-q2",
      "Create a PUT endpoint '/api/tasks/{id}' that accepts a JSON body with 'title' (required) and 'completed' (boolean) fields and returns the updated Task (200 OK) or 404 if not found.",
      `import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import javax.validation.Valid;
import javax.validation.constraints.NotBlank;

public class UpdateTaskRequest {
    @NotBlank
    private String title;
    private boolean completed;
    public String getTitle()     { return title; }
    public boolean isCompleted() { return completed; }
}

// Assume TaskService has: Task update(Long id, String title, boolean completed)
// That throws TaskNotFoundException if not found

@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    // TODO: Add PUT /{id} endpoint
}`,
      `import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import javax.validation.Valid;
import javax.validation.constraints.NotBlank;

public class UpdateTaskRequest {
    @NotBlank
    private String title;
    private boolean completed;
    public String getTitle()     { return title; }
    public boolean isCompleted() { return completed; }
}

@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @PutMapping("/{id}")
    public ResponseEntity<Task> updateTask(
            @PathVariable Long id,
            @Valid @RequestBody UpdateTaskRequest request) {
        try {
            Task updated = taskService.update(id, request.getTitle(), request.isCompleted());
            return ResponseEntity.ok(updated);
        } catch (TaskNotFoundException e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, e.getMessage());
        }
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 11. DELETE API
// ─────────────────────────────────────────────
const TOPIC_DELETE_API = {
  id: "delete-api",
  title: "DELETE API",
  courseId: "spring-boot-basics",
  section: "sb-rest-basics",
  prev: "put-api",
  next: "request-mapping",

  introduction:
    "The HTTP DELETE method is used to remove a resource from the server. " +
    "In Spring Boot, DELETE endpoints use @DeleteMapping. The resource to delete is identified via @PathVariable in the URL path. " +
    "DELETE is idempotent: deleting the same resource multiple times produces the same final state (the resource is absent). " +
    "However, after the first deletion, subsequent requests should return 404 Not Found rather than 200 OK, since the resource no longer exists. " +
    "The standard HTTP status code for a successful deletion is 204 No Content (the operation succeeded and there is nothing to return). " +
    "Some APIs return 200 OK with a confirmation message, but 204 No Content is the RESTful convention. " +
    "Soft delete (marking a record as inactive rather than physically deleting it) is a common production pattern for audit trails and data recovery.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Cancelling a Subscription",
    body:
      "A DELETE request is like cancelling a magazine subscription. You send a cancellation request (DELETE /api/subscriptions/42), the system cancels it (204 No Content), and the subscription no longer exists.\n\n" +
      "DELETE is idempotent: if you call the cancellation hotline five times, the result is the same — the subscription is cancelled. But the second call onwards will say 'No subscription found with that ID' (404 Not Found) because it was already cancelled on the first call.\n\n" +
      "Soft delete: some companies do not immediately destroy your data — they mark your account as 'cancelled' but keep it for 30 days so you can reactivate. This is the soft delete pattern."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Basic @DeleteMapping",
      explanation:
        "@DeleteMapping maps HTTP DELETE requests. The endpoint path typically ends with a resource identifier. Return 204 No Content on success, 404 Not Found if the resource does not exist.",
      code: `import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // DELETE /api/products/7 → 204 No Content (success, nothing to return)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.delete(id);
        return ResponseEntity.noContent().build();   // 204 No Content
    }
}

// Service — throws exception if not found
@Service
public class ProductService {
    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public void delete(Long id) {
        if (!productRepository.existsById(id)) {
            throw new ProductNotFoundException(id);   // caught by controller
        }
        productRepository.deleteById(id);
    }
}`
    },
    {
      step: 2,
      title: "Handling 404 on Delete",
      explanation:
        "When the resource to delete does not exist, return 404 Not Found. Map the domain exception to an HTTP response using ResponseStatusException or a @ControllerAdvice exception handler.",
      code: `import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/comments")
public class CommentController {

    private final CommentService commentService;

    public CommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteComment(@PathVariable Long id) {
        try {
            commentService.delete(id);
            return ResponseEntity.noContent().build();   // 204
        } catch (CommentNotFoundException e) {
            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Comment not found: " + id
            );
        }
    }
}

// Alternative: use @ExceptionHandler in a @ControllerAdvice class
// for a centralised mapping from domain exceptions to HTTP status codes:
@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ProductNotFoundException.class)
    public ResponseEntity<String> handleNotFound(ProductNotFoundException e) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
}`
    },
    {
      step: 3,
      title: "Soft Delete Pattern",
      explanation:
        "Soft delete marks a record as deleted without physically removing it from the database. This preserves history, enables recovery, and satisfies audit requirements. The @Where annotation in Hibernate can filter out soft-deleted records automatically.",
      code: `import org.hibernate.annotations.Where;
import javax.persistence.*;
import java.time.LocalDateTime;

// Entity with soft delete
@Entity
@Where(clause = "deleted = false")   // Hibernate always appends WHERE deleted = false
public class Order {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String status;
    private boolean deleted = false;
    private LocalDateTime deletedAt;

    // getters/setters
    public void softDelete() {
        this.deleted    = true;
        this.deletedAt  = LocalDateTime.now();
    }
}

// Repository — findAll() automatically excludes deleted records
public interface OrderRepository extends JpaRepository<Order, Long> { }

// Service — soft delete
@Service
public class OrderService {
    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    public void delete(Long id) {
        Order order = orderRepository.findById(id)
            .orElseThrow(() -> new OrderNotFoundException(id));
        order.softDelete();           // mark as deleted
        orderRepository.save(order); // save the flag — no physical DELETE
    }
}

// Controller stays the same — still returns 204 No Content
@DeleteMapping("/{id}")
public ResponseEntity<Void> deleteOrder(@PathVariable Long id) {
    orderService.delete(id);
    return ResponseEntity.noContent().build();
}`
    }
  ],

  keyTakeaways: [
    "@DeleteMapping maps HTTP DELETE requests for removing a resource",
    "The standard success status code for DELETE is 204 No Content — success with no response body",
    "DELETE is idempotent: the result is the same no matter how many times it is called",
    "Return 404 Not Found if the resource does not exist at the time of the delete request",
    "Soft delete marks records as inactive rather than physically removing them, preserving history for auditing"
  ],

  practiceQuestions: [
    mcq(
      "sba-deleteapi-q1",
      "What is the correct HTTP status code when a DELETE request successfully removes a resource and there is nothing to return in the response body?",
      ["200 OK", "201 Created", "204 No Content", "410 Gone"],
      2,
      "204 No Content is the standard status for a successful DELETE when there is no body to return. 200 OK can also be used if you return a confirmation message, but 204 is the RESTful convention."
    ),
    coding(
      "sba-deleteapi-q2",
      "Create a DELETE endpoint '/api/notes/{id}' that deletes a note and returns 204 No Content. If the note is not found, return 404. Use ResponseStatusException.",
      `import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

// Assume NoteService has: void delete(Long id) throws NoteNotFoundException

@RestController
@RequestMapping("/api/notes")
public class NoteController {
    private final NoteService noteService;

    public NoteController(NoteService noteService) {
        this.noteService = noteService;
    }

    // TODO: Add DELETE /{id} endpoint
    // Return 204 on success, 404 if NoteNotFoundException is thrown
}`,
      `import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/notes")
public class NoteController {
    private final NoteService noteService;

    public NoteController(NoteService noteService) {
        this.noteService = noteService;
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNote(@PathVariable Long id) {
        try {
            noteService.delete(id);
            return ResponseEntity.noContent().build();
        } catch (NoteNotFoundException e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, e.getMessage());
        }
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 12. Request Mapping
// ─────────────────────────────────────────────
const TOPIC_REQUEST_MAPPING = {
  id: "request-mapping",
  title: "Request Mapping",
  courseId: "spring-boot-basics",
  section: "sb-rest-basics",
  prev: "delete-api",
  next: "app-properties-config",

  introduction:
    "@RequestMapping is the foundational annotation for mapping HTTP requests to controller methods. " +
    "It can be applied at the class level (to set a base URL prefix) and at the method level (to add a specific path and HTTP method). " +
    "The shortcut annotations @GetMapping, @PostMapping, @PutMapping, @DeleteMapping, and @PatchMapping are all composed from @RequestMapping with a fixed HTTP method — they exist purely for readability. " +
    "@RequestMapping supports mapping by path, HTTP method, request parameters, headers, and content type (consumes/produces). " +
    "Understanding @RequestMapping deeply helps you handle advanced routing scenarios: multiple paths per method, versioned APIs, content negotiation, and path variable patterns.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Post Office Sorting System",
    body:
      "Think of @RequestMapping as a post office's sorting system. Every incoming parcel (HTTP request) has:\n" +
      "- A destination address (URL path)\n" +
      "- A type of delivery (HTTP method: letter, parcel, registered mail = GET, POST, PUT)\n" +
      "- Contents type (Content-Type header: documents vs fragile items)\n\n" +
      "@RequestMapping at the class level is the post office building address: 'Everything for Elm Street goes to this building.'\n" +
      "@GetMapping / @PostMapping at the method level is the specific counter inside: 'First-class mail goes to counter A. Parcels go to counter B.'\n\n" +
      "The sorting system (DispatcherServlet + HandlerMapping) reads all these labels and routes each parcel to the right counter automatically."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@RequestMapping at Class and Method Level",
      explanation:
        "Class-level @RequestMapping sets a base path applied to all method-level mappings. Method-level mappings are relative to the class-level base. This avoids repeating the base path on every method.",
      code: `import org.springframework.web.bind.annotation.*;

// All methods in this controller are reachable under /api/v1/customers
@RestController
@RequestMapping("/api/v1/customers")
public class CustomerController {

    // Full path: GET /api/v1/customers
    @GetMapping
    public List<Customer> list() { /* ... */ return List.of(); }

    // Full path: GET /api/v1/customers/{id}
    @GetMapping("/{id}")
    public Customer getOne(@PathVariable Long id) { /* ... */ return null; }

    // Full path: POST /api/v1/customers
    @PostMapping
    public Customer create(@RequestBody Customer c) { /* ... */ return c; }

    // Full path: PUT /api/v1/customers/{id}
    @PutMapping("/{id}")
    public Customer update(@PathVariable Long id, @RequestBody Customer c) { /* ... */ return c; }

    // Full path: DELETE /api/v1/customers/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        return ResponseEntity.noContent().build();
    }
}`
    },
    {
      step: 2,
      title: "Advanced @RequestMapping Features",
      explanation:
        "@RequestMapping supports content negotiation (produces/consumes), header matching, and multiple path mappings per method. These features are used for API versioning, content negotiation, and supporting legacy URLs.",
      code: `import org.springframework.web.bind.annotation.*;
import org.springframework.http.MediaType;

@RestController
public class AdvancedController {

    // Map to MULTIPLE paths (both URLs invoke this method)
    @GetMapping(path = {"/ping", "/health", "/status"})
    public String ping() {
        return "OK";
    }

    // Content negotiation — respond with JSON or XML based on Accept header
    @GetMapping(
        path = "/api/report",
        produces = { MediaType.APPLICATION_JSON_VALUE, MediaType.APPLICATION_XML_VALUE }
    )
    public Report getReport() {
        return new Report("Q1", 100_000.0);
    }

    // Only accept JSON body — reject other content types with 415 Unsupported
    @PostMapping(
        path = "/api/data",
        consumes = MediaType.APPLICATION_JSON_VALUE,
        produces = MediaType.APPLICATION_JSON_VALUE
    )
    public DataResponse processData(@RequestBody DataRequest req) {
        return new DataResponse("processed", req.getPayload());
    }

    // API versioning via URL path
    @GetMapping("/api/v1/users/{id}")
    public UserV1 getUserV1(@PathVariable Long id) { return new UserV1(); }

    @GetMapping("/api/v2/users/{id}")
    public UserV2 getUserV2(@PathVariable Long id) { return new UserV2(); }
}`
    },
    {
      step: 3,
      title: "Path Variable Patterns and @RequestParam vs @PathVariable",
      explanation:
        "Path variable patterns support regex constraints inside the URL template. Understanding when to use @PathVariable (identifies a specific resource) vs @RequestParam (optional filter/search parameters) is a key REST API design skill.",
      code: `import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
public class CatalogController {

    // @PathVariable — identifies a specific resource
    // GET /api/products/42
    @GetMapping("/products/{id}")
    public Product getProduct(@PathVariable Long id) { return null; }

    // Path variable with regex constraint — only numeric IDs
    // GET /api/items/123     → matches
    // GET /api/items/abc     → 404 (does not match \\d+)
    @GetMapping("/items/{id:\\\\d+}")
    public Item getItem(@PathVariable Long id) { return null; }

    // Multiple path variables
    // GET /api/categories/3/products/7
    @GetMapping("/categories/{catId}/products/{prodId}")
    public Product getProductInCategory(
            @PathVariable Long catId,
            @PathVariable Long prodId) { return null; }

    // @RequestParam — optional filters, search, pagination
    // GET /api/products?category=electronics&maxPrice=500&page=0&size=20
    @GetMapping("/products")
    public List<Product> searchProducts(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(defaultValue = "0")  int page,
            @RequestParam(defaultValue = "20") int size) {
        return List.of();
    }
}

// Rule of thumb:
// /products/42          → @PathVariable (specific resource by ID)
// /products?name=Laptop → @RequestParam (search/filter)
// /categories/5/products → @PathVariable (hierarchical resource)`
    }
  ],

  keyTakeaways: [
    "@RequestMapping is the foundation; @GetMapping/@PostMapping/@PutMapping/@DeleteMapping are shortcut aliases",
    "Class-level @RequestMapping sets a base URL prefix; method-level mappings are appended to it",
    "Use 'produces' for content negotiation and 'consumes' to restrict accepted Content-Type",
    "Use @PathVariable for resource identity in the URL and @RequestParam for optional query filters",
    "Path variable patterns support inline regex constraints (e.g., {id:\\\\d+}) to restrict matched values"
  ],

  practiceQuestions: [
    mcq(
      "sba-requestmapping-q1",
      "A class has @RequestMapping('/api/orders') and a method has @GetMapping('/{id}/items'). What is the full URL to reach that method?",
      [
        "/api/{id}/items",
        "/orders/{id}/items",
        "/api/orders/{id}/items",
        "/{id}/items/api/orders"
      ],
      2,
      "Class-level and method-level paths are concatenated. '/api/orders' + '/{id}/items' = '/api/orders/{id}/items'."
    ),
    coding(
      "sba-requestmapping-q2",
      "Create a controller for '/api/v2/books'. Add a GET endpoint for '/{id}' and a GET endpoint for '/search' that accepts a required query param 'title' and an optional 'author' (default empty string).",
      `import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

// Assume BookService has:
//   Optional<Book> findById(Long id)
//   List<Book> search(String title, String author)

@RestController
// TODO: Set base path to /api/v2/books
public class BookV2Controller {
    private final BookService bookService;

    public BookV2Controller(BookService bookService) {
        this.bookService = bookService;
    }

    // TODO: GET /{id} → 200 or 404
    // TODO: GET /search?title=X&author=Y (author optional, default "")
}`,
      `import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v2/books")
public class BookV2Controller {
    private final BookService bookService;

    public BookV2Controller(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Book> getBook(@PathVariable Long id) {
        return bookService.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public List<Book> searchBooks(
            @RequestParam String title,
            @RequestParam(defaultValue = "") String author) {
        return bookService.search(title, author);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────
export const SB_BASICS_PART2 = {
  "spring-boot-basics::sb-annotations::springbootapplication":    TOPIC_SPRINGBOOTAPPLICATION,
  "spring-boot-basics::sb-annotations::controller-annotation":    TOPIC_CONTROLLER_ANNOTATION,
  "spring-boot-basics::sb-annotations::restcontroller-annotation": TOPIC_RESTCONTROLLER_ANNOTATION,
  "spring-boot-basics::sb-annotations::autowired-annotation":     TOPIC_AUTOWIRED_ANNOTATION,
  "spring-boot-basics::sb-annotations::component-annotation":     TOPIC_COMPONENT_ANNOTATION,
  "spring-boot-basics::sb-annotations::service-annotation":       TOPIC_SERVICE_ANNOTATION,
  "spring-boot-basics::sb-annotations::repository-annotation":    TOPIC_REPOSITORY_ANNOTATION,
  "spring-boot-basics::sb-rest-basics::get-api":                  TOPIC_GET_API,
  "spring-boot-basics::sb-rest-basics::post-api":                 TOPIC_POST_API,
  "spring-boot-basics::sb-rest-basics::put-api":                  TOPIC_PUT_API,
  "spring-boot-basics::sb-rest-basics::delete-api":               TOPIC_DELETE_API,
  "spring-boot-basics::sb-rest-basics::request-mapping":          TOPIC_REQUEST_MAPPING,
};
