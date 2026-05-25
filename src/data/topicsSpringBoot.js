/* topicsSpringBoot.js — Complete Spring Boot content (Phases 1–4) */

function mcq(id, question, options, answer, explanation) {
  return { type: "mcq", id, question, options, answer, explanation };
}
function coding(id, question, starterCode, sampleSolution) {
  return { type: "coding", id, question, starterCode, sampleSolution };
}

/* ── Phase 1: Introduction to Spring Framework ───────────────── */
const TOPIC_SPRING_INTRO = {
  id: "spring-intro",
  title: "Introduction to Spring Framework",
  courseId: "spring-boot",
  section: "phase1",
  prev: null,
  next: "spring-core",
  introduction: `Spring Framework is a comprehensive Java application framework that simplifies enterprise Java development. It is built around three core principles: Inversion of Control (IoC), Dependency Injection (DI), and Aspect-Oriented Programming (AOP). IoC means the framework controls object creation and lifecycle instead of your code doing it manually. Together these principles reduce boilerplate, improve testability, and promote loose coupling between components.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Restaurant Kitchen",
    body: `Without Spring, your code is like a chef who grows vegetables, raises animals, bakes bread, AND cooks — managing every dependency manually.

With Spring (IoC), a kitchen manager (the container) sources all ingredients and hands them to the chef. The chef just cooks.

Dependency Injection = the manager delivers exactly what the chef needs without the chef asking.
AOP = a health inspector who automatically checks every dish before it leaves the kitchen — you never write inspection logic inside each recipe.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "What Problem Does Spring Solve?",
      explanation: "Traditional Java EE was complex — EJBs, JNDI lookups, XML configuration everywhere. Spring offered a lightweight alternative: plain Java objects (POJOs) managed by a container, wired together via configuration.",
      code: `// WITHOUT Spring — manual dependency wiring (tight coupling)
public class OrderService {
    private PaymentService paymentService;
    private EmailService emailService;

    public OrderService() {
        // hard-coded — can't swap implementations, hard to test
        this.paymentService = new StripePaymentService();
        this.emailService   = new SmtpEmailService("smtp.company.com");
    }

    public void placeOrder(Order order) {
        paymentService.charge(order.getTotal());
        emailService.sendConfirmation(order.getCustomerEmail());
    }
}

// WITH Spring — Spring creates and injects dependencies
@Service
public class OrderService {
    private final PaymentService paymentService;
    private final EmailService   emailService;

    // Spring injects whatever implementation is configured
    public OrderService(PaymentService paymentService, EmailService emailService) {
        this.paymentService = paymentService;
        this.emailService   = emailService;
    }
}`
    },
    {
      step: 2,
      title: "Inversion of Control (IoC)",
      explanation: "IoC inverts the traditional flow: instead of your objects creating their dependencies, a container creates and manages them. Your code just declares what it needs.",
      code: `// Traditional control flow — YOU control everything
public class App {
    public static void main(String[] args) {
        DataSource ds       = new MySQLDataSource("jdbc:mysql://...");
        UserRepository repo = new UserRepository(ds);
        UserService service = new UserService(repo);
        service.registerUser("alice@example.com");
    }
}

// IoC — the container controls object creation
// You just describe what you need:
@SpringBootApplication
public class App {
    public static void main(String[] args) {
        ApplicationContext ctx = SpringApplication.run(App.class, args);
        // Spring built the entire object graph for you
        UserService service = ctx.getBean(UserService.class);
        service.registerUser("alice@example.com");
    }
}`
    },
    {
      step: 3,
      title: "Dependency Injection (DI)",
      explanation: "DI is the mechanism Spring uses to implement IoC. Instead of your class creating its collaborators, Spring injects them. There are three injection styles: constructor (preferred), setter, and field injection.",
      code: `// Constructor Injection (PREFERRED — immutable, testable)
@Service
public class ProductService {
    private final ProductRepository repository;

    public ProductService(ProductRepository repository) {
        this.repository = repository;  // Spring injects this
    }
}

// Field Injection (convenient but harder to test)
@Service
public class ProductService {
    @Autowired
    private ProductRepository repository;  // Spring injects via reflection
}

// Setter Injection (optional dependencies)
@Service
public class NotificationService {
    private EmailService emailService;

    @Autowired
    public void setEmailService(EmailService emailService) {
        this.emailService = emailService;
    }
}`
    },
    {
      step: 4,
      title: "Aspect-Oriented Programming (AOP)",
      explanation: "AOP separates cross-cutting concerns (logging, security, transactions) from business logic. You define an Aspect with Advice (what to do) and Pointcut (where to apply it).",
      code: `import org.aspectj.lang.annotation.*;
import org.springframework.stereotype.Component;

// Cross-cutting concern: log every service method call
@Aspect
@Component
public class LoggingAspect {

    // Pointcut: any method in any class under com.example.service
    @Before("execution(* com.example.service.*.*(..))")
    public void logBefore(JoinPoint joinPoint) {
        System.out.println("Calling: " + joinPoint.getSignature().getName());
    }

    @AfterReturning(pointcut = "execution(* com.example.service.*.*(..))",
                    returning = "result")
    public void logAfter(JoinPoint joinPoint, Object result) {
        System.out.println("Completed: " + joinPoint.getSignature().getName()
                + " -> " + result);
    }
}

// Your service stays clean — no logging code inside it
@Service
public class UserService {
    public User findById(Long id) {
        return userRepository.findById(id).orElseThrow();
        // AOP automatically logs before and after this call
    }
}`
    }
  ],
  keyTakeaways: [
    "Spring Framework solves the complexity of enterprise Java through IoC, DI, and AOP",
    "IoC means the Spring container controls object creation and lifecycle — not your code",
    "Dependency Injection wires collaborators into your classes, enabling loose coupling and easy testing",
    "Constructor injection is preferred: it makes dependencies explicit and fields immutable",
    "AOP keeps cross-cutting concerns (logging, security, transactions) out of business logic"
  ],
  practiceQuestions: [
    mcq("sb-intro-q1", "What does Inversion of Control (IoC) mean in Spring?",
      ["Your code controls the Spring container", "The container creates and manages object lifecycles instead of your code", "Spring inverts the Java classpath", "AOP controls your service methods"],
      1, "IoC means the Spring container takes control of creating, wiring, and managing bean lifecycles. Your code declares what it needs; Spring delivers it."),
    mcq("sb-intro-q2", "Which dependency injection style is recommended in Spring and why?",
      ["Field injection — least code", "Setter injection — most flexible", "Constructor injection — immutable fields and easier unit testing", "XML injection — most explicit"],
      2, "Constructor injection is recommended because dependencies are final/immutable, clearly declared, and easy to provide in unit tests without a Spring context."),
    coding("sb-intro-q3", "Create a simple Spring service demonstrating constructor injection. Define a `GreetingService` that depends on a `MessageSource` interface, and inject it via constructor.",
      `// Define the interface
public interface MessageSource {
    String getMessage(String key);
}

// TODO: Create GreetingService with constructor injection of MessageSource
// Add @Service annotation and a greet(String name) method`,
      `import org.springframework.stereotype.Service;

public interface MessageSource {
    String getMessage(String key);
}

@Service
public class GreetingService {
    private final MessageSource messageSource;

    // Constructor injection — Spring injects the MessageSource bean
    public GreetingService(MessageSource messageSource) {
        this.messageSource = messageSource;
    }

    public String greet(String name) {
        String template = messageSource.getMessage("greeting.template");
        return template + ", " + name + "!";
    }
}`)
  ]
};

/* ── Phase 1: Spring Core — Beans & Container ────────────────── */
const TOPIC_SPRING_CORE = {
  id: "spring-core",
  title: "Spring Core — Beans & ApplicationContext",
  courseId: "spring-boot",
  section: "phase1",
  prev: "spring-intro",
  next: "boot-intro",
  introduction: `The Spring ApplicationContext is the IoC container that holds and manages all beans in your application. A bean is simply a Java object whose lifecycle is managed by Spring. You register beans using stereotype annotations like @Component, @Service, @Repository, and @Controller, or programmatically with @Configuration and @Bean. Spring then wires them together using @Autowired, resolving dependencies at startup.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Company's HR Department",
    body: `Think of the ApplicationContext as a company's HR department.

@Component / @Service / @Repository = employee job titles (all are employees, but titles convey role).
HR (Spring) creates each employee profile (bean) at startup and keeps them on staff.
@Autowired = HR assigns the right colleague to each role — "This team needs a database expert."
@Configuration + @Bean = a staffing contract specifying exactly how to create a specialist contractor.

You don't personally hire or fire — HR (the container) handles the entire lifecycle.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Stereotype Annotations",
      explanation: "Spring provides four stereotype annotations. All are specializations of @Component, but they convey semantic meaning and enable specific Spring features (e.g., @Repository adds exception translation).",
      code: `import org.springframework.stereotype.*;

// Generic bean — use when no specific role applies
@Component
public class CsvParser { ... }

// Business logic layer
@Service
public class UserService { ... }

// Data access layer — also adds PersistenceExceptionTranslation
@Repository
public class UserRepository { ... }

// Web layer — also enables @RequestMapping handling
@Controller
public class UserController { ... }

// Web layer returning JSON directly (= @Controller + @ResponseBody)
@RestController
public class UserRestController { ... }`
    },
    {
      step: 2,
      title: "ApplicationContext and Component Scan",
      explanation: "The ApplicationContext scans packages for annotated classes and registers them as beans. @SpringBootApplication enables component scanning of the package it lives in and all sub-packages.",
      code: `import org.springframework.context.ApplicationContext;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication   // enables @ComponentScan on this package
public class MyApp {
    public static void main(String[] args) {
        ApplicationContext ctx = SpringApplication.run(MyApp.class, args);

        // Retrieve beans manually (for demonstration)
        UserService svc = ctx.getBean(UserService.class);
        System.out.println("Bean: " + svc);

        // List all bean names
        String[] beanNames = ctx.getBeanDefinitionNames();
        for (String name : beanNames) {
            System.out.println(name);
        }
    }
}`
    },
    {
      step: 3,
      title: "@Autowired — Wiring Beans Together",
      explanation: "@Autowired tells Spring to inject a matching bean. Spring matches by type first; if multiple candidates exist, it uses @Qualifier or @Primary to resolve ambiguity.",
      code: `import org.springframework.beans.factory.annotation.*;
import org.springframework.stereotype.Service;

public interface NotificationSender {
    void send(String message);
}

@Component("emailSender")
public class EmailSender implements NotificationSender {
    public void send(String message) { System.out.println("Email: " + message); }
}

@Component("smsSender")
public class SmsSender implements NotificationSender {
    public void send(String message) { System.out.println("SMS: " + message); }
}

@Service
public class AlertService {
    private final NotificationSender sender;

    // @Qualifier picks the exact bean by name when multiple exist
    public AlertService(@Qualifier("emailSender") NotificationSender sender) {
        this.sender = sender;
    }

    public void alert(String msg) { sender.send(msg); }
}`
    },
    {
      step: 4,
      title: "@Configuration and @Bean — Programmatic Bean Registration",
      explanation: "For third-party classes you can't annotate, or beans requiring complex setup, use @Configuration classes with @Bean methods. Spring calls these methods and registers the return values as beans.",
      code: `import org.springframework.context.annotation.*;

@Configuration
public class AppConfig {

    // Register a bean with custom initialization
    @Bean
    public RestTemplate restTemplate() {
        RestTemplate rt = new RestTemplate();
        rt.setConnectTimeout(Duration.ofSeconds(5));
        return rt;
    }

    // Bean with dependency on another bean
    @Bean
    public EmailService emailService(MailProperties props) {
        return new SmtpEmailService(props.getHost(), props.getPort());
    }

    // Scoped bean — new instance per HTTP request
    @Bean
    @Scope("request")
    public ShoppingCart shoppingCart() {
        return new ShoppingCart();
    }
}`
    },
    {
      step: 5,
      title: "Bean Scopes and Lifecycle",
      explanation: "By default beans are singletons — one instance per container. Spring also supports prototype, request, session, and application scopes. @PostConstruct and @PreDestroy hook into the bean lifecycle.",
      code: `import jakarta.annotation.*;
import org.springframework.stereotype.Component;

@Component
public class ConnectionPool {
    private List<Connection> pool;

    // Called after Spring injects all dependencies
    @PostConstruct
    public void init() {
        pool = new ArrayList<>();
        for (int i = 0; i < 10; i++) {
            pool.add(new Connection("jdbc:mysql://localhost/db"));
        }
        System.out.println("Pool initialized with " + pool.size() + " connections");
    }

    // Called before the bean is destroyed
    @PreDestroy
    public void cleanup() {
        pool.forEach(Connection::close);
        System.out.println("Pool closed");
    }
}`
    }
  ],
  keyTakeaways: [
    "@Component, @Service, @Repository, and @Controller all register beans — choose based on the layer's role",
    "ApplicationContext is the IoC container; it manages bean creation, wiring, and destruction",
    "@Autowired performs type-based injection; use @Qualifier when multiple candidates exist",
    "@Configuration + @Bean lets you register beans programmatically for third-party classes",
    "Default bean scope is singleton; use @Scope for request/session/prototype scopes"
  ],
  practiceQuestions: [
    mcq("sb-core-q1", "Which annotation adds Spring's persistence exception translation in addition to registering a bean?",
      ["@Component", "@Service", "@Repository", "@Controller"],
      2, "@Repository registers the class as a bean AND adds a BeanPostProcessor that translates JPA/JDBC exceptions into Spring's DataAccessException hierarchy."),
    mcq("sb-core-q2", "You have two beans of type PaymentService. How do you tell Spring which one to inject?",
      ["Use @Primary or @Qualifier on the injection point", "Rename both classes", "Use @Component with different names only", "Spring always picks alphabetically"],
      0, "@Primary marks one bean as the default. @Qualifier('beanName') at the injection point picks a specific one. Both solve the NoUniqueBeanDefinitionException."),
    coding("sb-core-q3", "Create an AppConfig class that registers a `Jackson ObjectMapper` bean with pretty-printing enabled, and a `WebClient` bean that depends on a base URL property.",
      `import org.springframework.context.annotation.Configuration;

@Configuration
public class AppConfig {
    // TODO: register ObjectMapper bean with pretty-printing
    // TODO: register WebClient bean using a baseUrl parameter
}`,
      `import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.*;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
public class AppConfig {

    @Bean
    public ObjectMapper objectMapper() {
        ObjectMapper mapper = new ObjectMapper();
        mapper.enable(SerializationFeature.INDENT_OUTPUT);  // pretty-print
        mapper.disable(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);
        return mapper;
    }

    @Bean
    public WebClient webClient(@Value("\${api.base-url}") String baseUrl) {
        return WebClient.builder()
                .baseUrl(baseUrl)
                .defaultHeader("Accept", "application/json")
                .build();
    }
}`)
  ]
};

/* ── Phase 1: Spring Boot Introduction ───────────────────────── */
const TOPIC_BOOT_INTRO = {
  id: "boot-intro",
  title: "Spring Boot — Auto-Configuration & Starters",
  courseId: "spring-boot",
  section: "phase1",
  prev: "spring-core",
  next: "rest-api",
  introduction: `Spring Boot is an opinionated layer on top of Spring Framework that eliminates boilerplate configuration. Its three pillars are: auto-configuration (Spring Boot configures beans automatically based on classpath), starters (curated dependency sets for common tasks), and embedded servers (Tomcat is bundled so you run a plain JAR). The @SpringBootApplication annotation bootstraps the entire application with a single line.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Furnished Apartment vs. Empty Flat",
    body: `Plain Spring Framework = an empty flat. You must buy and assemble every piece of furniture (configure every bean, every dependency, every XML file) yourself.

Spring Boot = a fully furnished apartment. Move in on day one — the sofa, bed, and kitchen appliances are already set up sensibly. You can rearrange furniture (override auto-configuration) but you don't have to.

Starters = furniture packages: "web-package" gives you couch + table + TV stand. You don't pick individual screws.

Embedded Tomcat = the building has its own elevator — no need to install one manually.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "@SpringBootApplication — The Entry Point",
      explanation: "@SpringBootApplication is a meta-annotation combining @Configuration, @EnableAutoConfiguration, and @ComponentScan. It bootstraps the entire Spring context with sensible defaults.",
      code: `import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// Equivalent to: @Configuration + @EnableAutoConfiguration + @ComponentScan
@SpringBootApplication
public class MyApplication {

    public static void main(String[] args) {
        // Starts embedded Tomcat, loads application context, fires up the app
        SpringApplication.run(MyApplication.class, args);
    }
}

// You can customize scanning if needed:
@SpringBootApplication(scanBasePackages = {"com.example.api", "com.example.core"})
public class MyApplication {
    public static void main(String[] args) {
        SpringApplication.run(MyApplication.class, args);
    }
}`
    },
    {
      step: 2,
      title: "Spring Boot Starters",
      explanation: "Starters are dependency descriptors that pull in a coherent set of libraries. Adding spring-boot-starter-web brings Spring MVC, Jackson, Tomcat, and validation in one dependency.",
      code: `<!-- pom.xml — Spring Boot parent manages all versions -->
<parent>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-parent</artifactId>
  <version>3.2.0</version>
</parent>

<dependencies>
  <!-- Web MVC + embedded Tomcat + Jackson -->
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
  </dependency>

  <!-- JPA + Hibernate -->
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
  </dependency>

  <!-- Spring Security -->
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
  </dependency>

  <!-- Testing utilities -->
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-test</artifactId>
    <scope>test</scope>
  </dependency>
</dependencies>`
    },
    {
      step: 3,
      title: "Auto-Configuration — How It Works",
      explanation: "Spring Boot reads META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports, checks @ConditionalOn* conditions, and registers beans only when needed classes are on the classpath.",
      code: `// How DataSource auto-configuration works internally (simplified):
@AutoConfiguration
@ConditionalOnClass(DataSource.class)           // only if DataSource is on classpath
@ConditionalOnMissingBean(DataSource.class)     // only if you haven't defined your own
@EnableConfigurationProperties(DataSourceProperties.class)
public class DataSourceAutoConfiguration {

    @Bean
    public DataSource dataSource(DataSourceProperties props) {
        return DataSourceBuilder.create()
                .url(props.getUrl())
                .username(props.getUsername())
                .password(props.getPassword())
                .build();
    }
}

// You can see all auto-configuration decisions at startup:
// Add to application.properties:
// logging.level.org.springframework.boot.autoconfigure=DEBUG
// Or run with --debug flag`
    },
    {
      step: 4,
      title: "application.properties — Configuring the App",
      explanation: "Spring Boot reads src/main/resources/application.properties (or application.yml) at startup. Every auto-configured bean exposes properties you can override without writing Java code.",
      code: `# src/main/resources/application.properties

# Server
server.port=8080
server.servlet.context-path=/api

# DataSource
spring.datasource.url=jdbc:mysql://localhost:3306/mydb
spring.datasource.username=root
spring.datasource.password=secret
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA / Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# Logging
logging.level.com.example=DEBUG
logging.level.org.springframework.web=INFO

# Custom app property
app.welcome-message=Hello from Spring Boot!`
    }
  ],
  keyTakeaways: [
    "@SpringBootApplication combines @Configuration, @EnableAutoConfiguration, and @ComponentScan",
    "Starters are curated dependency bundles — spring-boot-starter-web brings MVC, Tomcat, and Jackson together",
    "Auto-configuration registers beans conditionally based on what is present on the classpath",
    "application.properties lets you override any auto-configured setting without touching Java code",
    "Spring Boot apps run as a fat JAR with an embedded Tomcat — no external server needed"
  ],
  practiceQuestions: [
    mcq("sb-boot-q1", "Which three annotations does @SpringBootApplication combine?",
      ["@Component, @Service, @Repository", "@Configuration, @EnableAutoConfiguration, @ComponentScan", "@SpringMVC, @DataJPA, @Security", "@Bean, @Autowired, @Value"],
      1, "@SpringBootApplication is a convenience meta-annotation that includes @Configuration (bean definitions), @EnableAutoConfiguration (auto-config), and @ComponentScan (class scanning)."),
    mcq("sb-boot-q2", "What annotation condition prevents auto-configuration from overriding your own bean?",
      ["@ConditionalOnClass", "@ConditionalOnMissingBean", "@ConditionalOnProperty", "@ConditionalOnWebApplication"],
      1, "@ConditionalOnMissingBean means: 'only create this bean if the user has NOT already defined one.' This lets you override any auto-configured bean by simply declaring your own."),
    coding("sb-boot-q3", "Write a Spring Boot main class for an e-commerce app. Add a CommandLineRunner bean that prints the app name and version from application.properties on startup.",
      `// application.properties has:
// app.name=ShopApp
// app.version=1.0.0

@SpringBootApplication
public class ShopApplication {
    // TODO: main method
    // TODO: CommandLineRunner bean that prints app.name and app.version
}`,
      `import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.*;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class ShopApplication {

    public static void main(String[] args) {
        SpringApplication.run(ShopApplication.class, args);
    }

    @Bean
    public CommandLineRunner startupInfo(
            @Value("\${app.name}") String name,
            @Value("\${app.version}") String version) {
        return args -> {
            System.out.println("=================================");
            System.out.println("App   : " + name);
            System.out.println("Version: " + version);
            System.out.println("Status : RUNNING");
            System.out.println("=================================");
        };
    }
}`)
  ]
};

/* ── Phase 2: REST API ────────────────────────────────────────── */
const TOPIC_REST_API = {
  id: "rest-api",
  title: "Building REST APIs with Spring Boot",
  courseId: "spring-boot",
  section: "phase2",
  prev: "boot-intro",
  next: "validation",
  introduction: `Spring Boot makes building REST APIs straightforward with @RestController, which combines @Controller and @ResponseBody so every method returns JSON automatically. You map HTTP methods to handler methods using @GetMapping, @PostMapping, @PutMapping, @DeleteMapping, and @PatchMapping. Request data flows in via @RequestBody (JSON body), @PathVariable (URL segments), and @RequestParam (query string). ResponseEntity gives you full control over status codes and headers.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Restaurant Waiter",
    body: `A REST controller is like a restaurant waiter:
@GetMapping = taking an order ("What would you like?") — reads data.
@PostMapping = placing a new order to the kitchen — creates data.
@PutMapping = replacing an entire order ("Cancel and replace with this") — full update.
@PatchMapping = modifying part of an order ("Add extra cheese") — partial update.
@DeleteMapping = cancelling the order — removes data.

@PathVariable = the table number in "table 5's order" — identifies the resource.
@RequestParam = dietary preferences ("no nuts?") — filters or options.
@RequestBody = the written order slip handed to you — the full data payload.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "@RestController and @RequestMapping",
      explanation: "@RestController marks the class as a REST endpoint handler. @RequestMapping on the class sets the base URL path. Method-level annotations narrow down to specific HTTP verbs.",
      code: `import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;

@RestController
@RequestMapping("/api/products")   // base path for all methods below
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // GET /api/products
    @GetMapping
    public List<Product> getAllProducts() {
        return productService.findAll();
    }

    // GET /api/products/42
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProduct(@PathVariable Long id) {
        Product p = productService.findById(id);
        return ResponseEntity.ok(p);
    }
}`
    },
    {
      step: 2,
      title: "@PostMapping and @RequestBody",
      explanation: "@RequestBody tells Spring to deserialize the incoming JSON into a Java object using Jackson. Pair it with @Valid to trigger bean validation.",
      code: `import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    // POST /api/products   body: {"name":"Laptop","price":999.99}
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)   // returns 201 Created
    public Product createProduct(@RequestBody Product product) {
        return productService.save(product);
    }

    // PUT /api/products/42   body: full product JSON
    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(
            @PathVariable Long id,
            @RequestBody Product product) {
        product.setId(id);
        Product updated = productService.update(product);
        return ResponseEntity.ok(updated);
    }

    // DELETE /api/products/42
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.delete(id);
        return ResponseEntity.noContent().build();  // 204 No Content
    }
}`
    },
    {
      step: 3,
      title: "@RequestParam — Query Parameters",
      explanation: "@RequestParam binds query string parameters. You can set defaults and mark parameters as optional to keep your API flexible.",
      code: `@RestController
@RequestMapping("/api/products")
public class ProductController {

    // GET /api/products/search?keyword=laptop&page=0&size=10&category=electronics
    @GetMapping("/search")
    public Page<Product> search(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0")    int page,
            @RequestParam(defaultValue = "10")   int size,
            @RequestParam(required = false)      String category) {

        return productService.search(keyword, category, PageRequest.of(page, size));
    }

    // GET /api/products?inStock=true&maxPrice=500
    @GetMapping
    public List<Product> getProducts(
            @RequestParam(defaultValue = "true")  boolean inStock,
            @RequestParam(required = false)       Double maxPrice) {

        return productService.filter(inStock, maxPrice);
    }
}`
    },
    {
      step: 4,
      title: "ResponseEntity — Full Control Over HTTP Response",
      explanation: "ResponseEntity lets you set the status code, headers, and body explicitly. Use it when you need to return different statuses or add custom response headers.",
      code: `import org.springframework.http.*;
import java.net.URI;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @PostMapping
    public ResponseEntity<User> createUser(@RequestBody User user) {
        User saved = userService.save(user);

        // Return 201 Created with Location header pointing to the new resource
        URI location = URI.create("/api/users/" + saved.getId());
        return ResponseEntity
                .created(location)      // 201 + Location header
                .body(saved);
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getUser(@PathVariable Long id) {
        return userService.findById(id)
                .map(ResponseEntity::ok)            // 200 OK
                .orElse(ResponseEntity.notFound().build());  // 404
    }

    @GetMapping("/export")
    public ResponseEntity<byte[]> exportCsv() {
        byte[] csv = userService.exportToCsv();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=users.csv")
                .contentType(MediaType.TEXT_PLAIN)
                .body(csv);
    }
}`
    }
  ],
  keyTakeaways: [
    "@RestController = @Controller + @ResponseBody; every return value is serialized to JSON automatically",
    "@GetMapping, @PostMapping, @PutMapping, @DeleteMapping map HTTP verbs to handler methods",
    "@PathVariable extracts values from URL segments like /products/{id}",
    "@RequestParam binds query string parameters; use defaultValue and required=false for optional params",
    "ResponseEntity gives full control over status code, headers, and body"
  ],
  practiceQuestions: [
    mcq("sb-rest-q1", "Which annotation tells Spring to deserialize the HTTP request body JSON into a Java object?",
      ["@PathVariable", "@RequestParam", "@RequestBody", "@ResponseBody"],
      2, "@RequestBody instructs Spring to read the HTTP request body and use Jackson to deserialize it into the annotated parameter type."),
    mcq("sb-rest-q2", "What HTTP status code does ResponseEntity.noContent().build() return?",
      ["200 OK", "201 Created", "204 No Content", "404 Not Found"],
      2, "noContent() sets status 204 No Content, which is the standard response for successful DELETE operations where no body is returned."),
    coding("sb-rest-q3", "Build a REST controller for a `Book` resource with endpoints to list all books, get one by ID, create a new book, and delete by ID.",
      `@RestController
@RequestMapping("/api/books")
public class BookController {
    // TODO: inject BookService
    // TODO: GET /api/books
    // TODO: GET /api/books/{id} — return 404 if not found
    // TODO: POST /api/books — return 201 Created
    // TODO: DELETE /api/books/{id} — return 204 No Content
}`,
      `import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping
    public List<Book> getAllBooks() {
        return bookService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Book> getBook(@PathVariable Long id) {
        return bookService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Book> createBook(@RequestBody Book book) {
        Book saved = bookService.save(book);
        URI location = URI.create("/api/books/" + saved.getId());
        return ResponseEntity.created(location).body(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long id) {
        bookService.delete(id);
        return ResponseEntity.noContent().build();
    }
}`)
  ]
};

/* ── Phase 2: Validation ─────────────────────────────────────── */
const TOPIC_VALIDATION = {
  id: "validation",
  title: "Validation & Exception Handling",
  courseId: "spring-boot",
  section: "phase2",
  prev: "rest-api",
  next: "logging",
  introduction: `Input validation is critical for robust APIs. Spring Boot integrates with the Bean Validation (Jakarta Validation) API, letting you annotate your model fields with constraints like @NotNull, @NotBlank, @Size, and @Email. Trigger validation on controller parameters with @Valid. When validation fails, Spring throws MethodArgumentNotValidException. @ControllerAdvice and @ExceptionHandler centralize error handling, returning consistent error responses instead of default Spring error pages.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Bank Loan Application",
    body: `Submitting data to an API is like applying for a bank loan.

@NotNull / @NotBlank = mandatory fields — you must provide your name and income. The clerk (@Valid) checks each field before proceeding.
@Size = constraints like "address must be 10–200 characters."
@Email = format check — "is this a real email format?"
@Min / @Max = value range — "loan amount must be between $1,000 and $500,000."

@ControllerAdvice = the bank's complaints department — if any application fails validation, it routes the error message back to you in a standard format rather than crashing the system.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Bean Validation Annotations on Model Fields",
      explanation: "Annotate entity/DTO fields with validation constraints. These are checked when @Valid is placed on the controller parameter.",
      code: `import jakarta.validation.constraints.*;

public class UserRequest {

    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 50, message = "Name must be 2-50 characters")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Must be a valid email address")
    private String email;

    @NotNull(message = "Age is required")
    @Min(value = 18, message = "Must be at least 18")
    @Max(value = 120, message = "Age must be realistic")
    private Integer age;

    @NotBlank
    @Pattern(regexp = "^(?=.*[A-Z])(?=.*\\d).{8,}$",
             message = "Password: min 8 chars, one uppercase, one digit")
    private String password;

    // getters and setters
}`
    },
    {
      step: 2,
      title: "@Valid in Controllers",
      explanation: "Place @Valid before the @RequestBody parameter to trigger validation. Spring automatically runs all constraints and throws MethodArgumentNotValidException if any fail.",
      code: `import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @PostMapping
    public ResponseEntity<User> createUser(@Valid @RequestBody UserRequest request) {
        // Only reaches here if ALL validations pass
        User user = userService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(user);
    }

    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(
            @PathVariable Long id,
            @Valid @RequestBody UserRequest request) {
        User updated = userService.update(id, request);
        return ResponseEntity.ok(updated);
    }
}`
    },
    {
      step: 3,
      title: "@ControllerAdvice — Global Exception Handler",
      explanation: "@ControllerAdvice intercepts exceptions thrown by any controller. @ExceptionHandler methods define how specific exception types are handled and what response to return.",
      code: `import org.springframework.http.*;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestControllerAdvice   // = @ControllerAdvice + @ResponseBody
public class GlobalExceptionHandler {

    // Handle validation failures
    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, Object> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> fieldErrors = new LinkedHashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(error ->
            fieldErrors.put(error.getField(), error.getDefaultMessage())
        );
        return Map.of(
            "status", 400,
            "error",  "Validation Failed",
            "errors", fieldErrors,
            "timestamp", System.currentTimeMillis()
        );
    }

    // Handle custom not-found exception
    @ExceptionHandler(ResourceNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public Map<String, Object> handleNotFound(ResourceNotFoundException ex) {
        return Map.of("status", 404, "message", ex.getMessage());
    }

    // Catch-all for unexpected errors
    @ExceptionHandler(Exception.class)
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    public Map<String, Object> handleGeneral(Exception ex) {
        return Map.of("status", 500, "message", "An unexpected error occurred");
    }
}`
    },
    {
      step: 4,
      title: "Custom Exceptions",
      explanation: "Define domain-specific exceptions to represent business errors. Throw them from services; @ControllerAdvice catches and formats them.",
      code: `// Custom exception classes
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String resource, Long id) {
        super(resource + " not found with id: " + id);
    }
}

public class DuplicateEmailException extends RuntimeException {
    public DuplicateEmailException(String email) {
        super("Email already registered: " + email);
    }
}

// Service throwing custom exceptions
@Service
public class UserService {

    public User findById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", id));
    }

    public User create(UserRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateEmailException(request.getEmail());
        }
        return userRepository.save(new User(request));
    }
}

// In GlobalExceptionHandler, add:
@ExceptionHandler(DuplicateEmailException.class)
@ResponseStatus(HttpStatus.CONFLICT)
public Map<String, Object> handleDuplicate(DuplicateEmailException ex) {
    return Map.of("status", 409, "message", ex.getMessage());
}`
    }
  ],
  keyTakeaways: [
    "@NotBlank, @Email, @Size, @Min, @Max annotate DTO fields with validation rules",
    "@Valid on a @RequestBody parameter triggers all constraints before the method executes",
    "Validation failure throws MethodArgumentNotValidException with field-level error details",
    "@RestControllerAdvice centralizes exception handling across all controllers",
    "Custom RuntimeException subclasses model domain errors; handle them in @ControllerAdvice"
  ],
  practiceQuestions: [
    mcq("sb-valid-q1", "Which exception is thrown when @Valid validation fails on a @RequestBody parameter?",
      ["ValidationException", "ConstraintViolationException", "MethodArgumentNotValidException", "BindException"],
      2, "MethodArgumentNotValidException is thrown when @Valid fails for @RequestBody. It contains BindingResult with all field errors. @ControllerAdvice can intercept and format it."),
    mcq("sb-valid-q2", "What is the difference between @ControllerAdvice and @RestControllerAdvice?",
      ["No difference", "@RestControllerAdvice adds @ResponseBody so handler methods return JSON automatically", "@ControllerAdvice is for REST; @RestControllerAdvice is for MVC views", "@RestControllerAdvice only handles runtime exceptions"],
      1, "@RestControllerAdvice = @ControllerAdvice + @ResponseBody. It means exception handler methods serialize their return values as JSON just like @RestController methods do."),
    coding("sb-valid-q3", "Create a ProductRequest DTO with validation constraints and a global exception handler that returns a structured error response.",
      `// ProductRequest with: name (required, 3-100 chars), price (not null, positive), category (required)
public class ProductRequest {
    // TODO: add fields with validation annotations
}

// GlobalExceptionHandler
@RestControllerAdvice
public class GlobalExceptionHandler {
    // TODO: handle MethodArgumentNotValidException returning {status, errors map}
}`,
      `import jakarta.validation.constraints.*;

public class ProductRequest {

    @NotBlank(message = "Product name is required")
    @Size(min = 3, max = 100, message = "Name must be 3-100 characters")
    private String name;

    @NotNull(message = "Price is required")
    @Positive(message = "Price must be positive")
    private Double price;

    @NotBlank(message = "Category is required")
    private String category;

    // getters and setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
}

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, Object> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new LinkedHashMap<>();
        ex.getBindingResult().getFieldErrors()
          .forEach(e -> errors.put(e.getField(), e.getDefaultMessage()));
        return Map.of(
            "status",    400,
            "error",     "Validation Failed",
            "timestamp", System.currentTimeMillis(),
            "errors",    errors
        );
    }
}`)
  ]
};

/* ── Phase 2: Logging ────────────────────────────────────────── */
const TOPIC_LOGGING = {
  id: "logging",
  title: "Logging with SLF4J & Logback",
  courseId: "spring-boot",
  section: "phase2",
  prev: "validation",
  next: "spring-data",
  introduction: `Spring Boot uses SLF4J (Simple Logging Facade for Java) as the logging API and Logback as the default implementation. SLF4J provides a common interface so you can swap logging implementations without changing code. The Lombok @Slf4j annotation auto-generates a static log field. Log levels from least to most verbose are: ERROR, WARN, INFO, DEBUG, TRACE. You control which packages log at which level through application.properties.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Flight Recorder (Black Box)",
    body: `Application logging is like an aircraft's flight recorder:

ERROR = critical malfunction — engine failure (app crashed or data lost).
WARN = warning light — fuel running low (something is wrong but recoverable).
INFO = normal flight announcements — "We have reached cruising altitude" (key lifecycle events).
DEBUG = detailed instrument readings — engine RPM, fuel flow (useful during investigation).
TRACE = every button press and switch flip — maximum detail for deep debugging.

In production, you only keep INFO+ in the black box (to save space). When investigating an incident, you temporarily dial up to DEBUG.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Adding Logging to a Class",
      explanation: "Create a logger using LoggerFactory. With Lombok's @Slf4j, this is automatic. Use parameterized logging (curly braces) instead of string concatenation for performance.",
      code: `import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

// Without Lombok
@Service
public class OrderService {
    private static final Logger log = LoggerFactory.getLogger(OrderService.class);

    public Order placeOrder(OrderRequest request) {
        log.info("Placing order for user: {}", request.getUserId());
        log.debug("Order details: items={}, total={}", request.getItems().size(), request.getTotal());

        try {
            Order order = processOrder(request);
            log.info("Order {} placed successfully", order.getId());
            return order;
        } catch (PaymentException e) {
            log.error("Payment failed for user {}: {}", request.getUserId(), e.getMessage(), e);
            throw e;
        }
    }
}

// With Lombok @Slf4j (auto-generates: private static final Logger log = ...)
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class OrderService {
    public Order placeOrder(OrderRequest request) {
        log.info("Placing order for user: {}", request.getUserId());
        // ... same log calls, no boilerplate
    }
}`
    },
    {
      step: 2,
      title: "Log Levels in application.properties",
      explanation: "Control logging verbosity per package. Production typically runs at INFO; DEBUG is enabled for specific packages during troubleshooting.",
      code: `# application.properties

# Root log level (applies to everything not explicitly configured)
logging.level.root=WARN

# Your application code — INFO in prod, DEBUG in dev
logging.level.com.example=INFO

# Spring framework internals
logging.level.org.springframework.web=DEBUG
logging.level.org.springframework.security=INFO

# Hibernate SQL logging (shows executed SQL statements)
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.orm.jdbc.bind=TRACE   # shows parameter values

# Log file output
logging.file.name=logs/application.log
logging.file.max-size=10MB
logging.file.max-history=30    # keep 30 days of rolled files

# Log pattern
logging.pattern.console=%d{HH:mm:ss} %-5level [%thread] %logger{36} - %msg%n`
    },
    {
      step: 3,
      title: "Structured Logging — What to Log and How",
      explanation: "Good logging includes context: user ID, request ID, duration, outcome. Never log passwords or sensitive data. Use MDC (Mapped Diagnostic Context) to correlate log entries for a single request.",
      code: `import org.slf4j.MDC;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import org.springframework.stereotype.Component;
import java.util.UUID;

// MDC Filter — adds request ID to every log line in a request
@Component
public class RequestIdFilter implements Filter {

    @Override
    public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain)
            throws IOException, ServletException {
        String requestId = UUID.randomUUID().toString().substring(0, 8);
        MDC.put("requestId", requestId);
        try {
            chain.doFilter(req, res);
        } finally {
            MDC.clear();  // important: clear after request completes
        }
    }
}

// Update log pattern to include requestId:
// logging.pattern.console=%d{HH:mm:ss} [%X{requestId}] %-5level %logger - %msg%n

// In your service:
@Slf4j
@Service
public class UserService {
    public User login(String email, String password) {
        log.info("Login attempt for email: {}", email);
        // NEVER log the password!
        // log.debug("Password: {}", password);  -- DO NOT DO THIS

        User user = authenticate(email, password);
        log.info("Login successful for userId: {}", user.getId());
        return user;
    }
}`
    },
    {
      step: 4,
      title: "Logback Configuration File",
      explanation: "For advanced control (multiple appenders, rolling policies, per-environment levels), create logback-spring.xml in src/main/resources.",
      code: `<!-- src/main/resources/logback-spring.xml -->
<configuration>

  <!-- Console appender with color -->
  <appender name="CONSOLE" class="ch.qos.logback.core.ConsoleAppender">
    <encoder>
      <pattern>%d{yyyy-MM-dd HH:mm:ss} [%X{requestId}] %highlight(%-5level) %cyan(%logger{36}) - %msg%n</pattern>
    </encoder>
  </appender>

  <!-- Rolling file appender -->
  <appender name="FILE" class="ch.qos.logback.core.rolling.RollingFileAppender">
    <file>logs/app.log</file>
    <rollingPolicy class="ch.qos.logback.core.rolling.TimeBasedRollingPolicy">
      <fileNamePattern>logs/app.%d{yyyy-MM-dd}.%i.log.gz</fileNamePattern>
      <maxHistory>30</maxHistory>
      <totalSizeCap>1GB</totalSizeCap>
    </rollingPolicy>
    <encoder>
      <pattern>%d{yyyy-MM-dd HH:mm:ss} %-5level [%thread] %logger - %msg%n</pattern>
    </encoder>
  </appender>

  <!-- Profile-specific config -->
  <springProfile name="prod">
    <root level="WARN">
      <appender-ref ref="FILE"/>
    </root>
  </springProfile>

  <springProfile name="dev">
    <logger name="com.example" level="DEBUG"/>
    <root level="INFO">
      <appender-ref ref="CONSOLE"/>
    </root>
  </springProfile>

</configuration>`
    }
  ],
  keyTakeaways: [
    "SLF4J is the logging API; Logback is the default implementation in Spring Boot",
    "@Slf4j (Lombok) auto-generates a static Logger field — no boilerplate needed",
    "Use parameterized logging: log.info('User {} logged in', userId) — not string concatenation",
    "logging.level.com.example=DEBUG in application.properties controls per-package verbosity",
    "MDC adds per-request context (request ID, user ID) to every log line in that request"
  ],
  practiceQuestions: [
    mcq("sb-log-q1", "Why should you use log.info('Value: {}', val) instead of log.info('Value: ' + val)?",
      ["Curly brace syntax is shorter", "String concatenation always throws an exception", "Parameterized logging skips string building when the log level is disabled, saving CPU", "Logger does not support + operator"],
      2, "With 'Value: ' + val, Java builds the string regardless of whether INFO level is enabled. With {}, the string is only built if the log statement will actually be written — a significant performance benefit in high-throughput code."),
    mcq("sb-log-q2", "Which log level should you use for an unrecoverable failure such as a database connection loss?",
      ["WARN", "INFO", "DEBUG", "ERROR"],
      3, "ERROR is for serious failures that require immediate attention or indicate the application cannot continue normally. Database connectivity loss is a classic ERROR scenario."),
    coding("sb-log-q3", "Add proper logging to a PaymentService. Log the start of payment processing (INFO), the payment details (DEBUG), success (INFO), and any failures (ERROR with stack trace).",
      `@Service
public class PaymentService {

    public PaymentResult processPayment(PaymentRequest request) {
        // TODO: add SLF4J logger (or @Slf4j)
        // TODO: log start at INFO
        // TODO: log request details at DEBUG (not the card number!)
        // TODO: log success at INFO
        // TODO: log PaymentException at ERROR with stack trace
        return chargeGateway(request);
    }
}`,
      `import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class PaymentService {

    public PaymentResult processPayment(PaymentRequest request) {
        log.info("Processing payment: orderId={}, amount={}, currency={}",
                request.getOrderId(), request.getAmount(), request.getCurrency());

        // Debug — never log the full card number
        log.debug("Payment method: type={}, last4={}",
                request.getCardType(), request.getCardLast4());

        try {
            PaymentResult result = chargeGateway(request);
            log.info("Payment successful: orderId={}, transactionId={}",
                    request.getOrderId(), result.getTransactionId());
            return result;
        } catch (PaymentGatewayException e) {
            log.error("Payment FAILED: orderId={}, reason={}",
                    request.getOrderId(), e.getMessage(), e);
            throw new PaymentException("Payment processing failed", e);
        }
    }
}`)
  ]
};

/* ── Phase 3: Spring Data JPA ────────────────────────────────── */
const TOPIC_SPRING_DATA = {
  id: "spring-data",
  title: "Spring Data JPA — Database Integration",
  courseId: "spring-boot",
  section: "phase3",
  prev: "logging",
  next: "advanced-db",
  introduction: `Spring Data JPA dramatically simplifies database access by eliminating boilerplate DAO code. You define an entity with @Entity annotations, extend JpaRepository, and Spring automatically implements CRUD methods, derived query methods, and pagination. Under the hood, Spring Data JPA uses Hibernate as the JPA provider. Configuration is minimal: add the starter dependency and set datasource properties in application.properties.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Personal Assistant at a Filing Office",
    body: `Without Spring Data JPA, you are a new employee who must hand-write every database query, manage connections, close statements, and handle exceptions yourself.

With Spring Data JPA, you have a highly skilled personal assistant (JpaRepository). You say "find all customers named 'Smith'" and the assistant:
- Opens the filing cabinet (database connection)
- Searches the correct drawer (table)
- Returns the matching folders (entities)
- Closes everything up (connection management)

You never wrote a single SQL statement. Derived query methods = telling your assistant "findByLastNameAndCity()" and they figure out the filing logic automatically.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Entity Mapping with JPA Annotations",
      explanation: "@Entity marks a class as a database table. @Id designates the primary key. @GeneratedValue lets the database auto-generate the ID. Column names default to field names but can be customized.",
      code: `import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")   // explicit table name
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)  // auto-increment
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(precision = 10, scale = 2)
    private Double price;

    @Column(name = "stock_quantity")
    private Integer stockQuantity;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
    }

    // Getters and setters
    public Long getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }
    // ...
}`
    },
    {
      step: 2,
      title: "JpaRepository — Built-in CRUD",
      explanation: "Extend JpaRepository<Entity, IdType> to get dozens of CRUD methods for free. You don't write any implementation — Spring generates it at runtime.",
      code: `import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    // Built-in methods inherited from JpaRepository:
    // save(entity), findById(id), findAll(), deleteById(id),
    // count(), existsById(id), findAll(Pageable), saveAll(Iterable)

    // Derived query methods — Spring generates SQL from the method name:
    List<Product> findByName(String name);
    List<Product> findByPriceLessThan(Double maxPrice);
    List<Product> findByNameContainingIgnoreCase(String keyword);
    Optional<Product> findByNameAndCategory(String name, String category);
    boolean existsByName(String name);
    long countByCategory(String category);
    List<Product> findTop5ByOrderByPriceDesc();  // top 5 most expensive
}`
    },
    {
      step: 3,
      title: "Service Layer Using Repository",
      explanation: "The service layer calls the repository for data access. Use Optional properly — orElseThrow() turns a missing entity into a meaningful exception.",
      code: `import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional(readOnly = true)  // default: read-only for all methods
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> findAll() {
        return productRepository.findAll();
    }

    public Product findById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", id));
    }

    @Transactional   // override: needs write transaction
    public Product create(Product product) {
        return productRepository.save(product);
    }

    @Transactional
    public Product update(Long id, Product updates) {
        Product existing = findById(id);
        existing.setName(updates.getName());
        existing.setPrice(updates.getPrice());
        return productRepository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Product", id);
        }
        productRepository.deleteById(id);
    }
}`
    },
    {
      step: 4,
      title: "Datasource Configuration — H2 and MySQL",
      explanation: "H2 is an in-memory database great for development and testing. Switch to MySQL for production. Spring Boot auto-configures the datasource from application.properties.",
      code: `# H2 (development / testing)
spring.datasource.url=jdbc:h2:mem:devdb;DB_CLOSE_DELAY=-1
spring.datasource.driver-class-name=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=
spring.h2.console.enabled=true           # visit /h2-console in browser
spring.jpa.hibernate.ddl-auto=create-drop  # recreate schema each run

# -----------------------------------------------

# MySQL (production)
spring.datasource.url=jdbc:mysql://localhost:3306/shopdb?useSSL=false&serverTimezone=UTC
spring.datasource.username=\${DB_USERNAME}
spring.datasource.password=\${DB_PASSWORD}
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=validate   # validate schema matches entities
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# Connection pool (HikariCP — Spring Boot default)
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=2
spring.datasource.hikari.connection-timeout=30000`
    }
  ],
  keyTakeaways: [
    "@Entity maps a Java class to a database table; @Id and @GeneratedValue configure the primary key",
    "JpaRepository provides save, findById, findAll, deleteById and many more out of the box",
    "Derived query methods like findByPriceLessThan() let Spring generate SQL from method names",
    "@Transactional(readOnly=true) optimizes read operations; override with @Transactional for writes",
    "H2 is ideal for development; switch to MySQL/PostgreSQL in production via application.properties"
  ],
  practiceQuestions: [
    mcq("sb-data-q1", "What does @GeneratedValue(strategy = GenerationType.IDENTITY) do?",
      ["Generates a UUID for the primary key", "Lets the database auto-increment the primary key column", "Spring generates the ID in Java code", "A sequence object in the database generates the ID"],
      1, "GenerationType.IDENTITY delegates ID generation to the database's auto-increment mechanism (e.g., MySQL AUTO_INCREMENT, PostgreSQL SERIAL). It's the most common strategy for relational databases."),
    mcq("sb-data-q2", "Which derived query method finds products whose name contains a keyword, ignoring case?",
      ["findByNameLike(String kw)", "findByNameIgnoreCase(String kw)", "findByNameContainingIgnoreCase(String kw)", "findByNameEquals(String kw)"],
      2, "Spring Data derives the SQL from the method name: Containing maps to LIKE '%keyword%' and IgnoreCase applies LOWER() on both sides. The full method name is findByNameContainingIgnoreCase."),
    coding("sb-data-q3", "Create a `Category` entity and a `CategoryRepository` with a method to find categories by name (case-insensitive) and count how many categories exist.",
      `// Category entity with id, name, description
// CategoryRepository with:
// - findByNameIgnoreCase(String name)
// - countAll() using repository built-in
// - existsByName(String name)`,
      `import jakarta.persistence.*;

@Entity
@Table(name = "categories")
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String name;

    @Column(length = 255)
    private String description;

    public Long getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    Optional<Category> findByNameIgnoreCase(String name);
    boolean existsByName(String name);
    // count() is inherited from JpaRepository — no need to declare it
}`)
  ]
};

/* ── Phase 3: Advanced Database ──────────────────────────────── */
const TOPIC_ADVANCED_DB = {
  id: "advanced-db",
  title: "Advanced Spring Data — Queries, Transactions & Relations",
  courseId: "spring-boot",
  section: "phase3",
  prev: "spring-data",
  next: "config",
  introduction: `Beyond basic CRUD, Spring Data JPA supports custom JPQL and native SQL queries via @Query, declarative transaction management with @Transactional, pagination and sorting with Pageable, and JPA relationship mappings. @OneToMany and @ManyToOne model parent-child relationships like an Order containing many OrderItems. Understanding FetchType, CascadeType, and transaction propagation is essential for building efficient, correct data access layers.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Library Database System",
    body: `@Query (custom JPQL) = asking the librarian for a specific search like "all mystery books published after 2020 with rating > 4" — beyond what the catalogue's basic search offers.

@Transactional = a library transaction: when a member borrows a book, three things happen atomically: (1) the book is marked unavailable, (2) a loan record is created, (3) the member's count updates. If step 3 fails, steps 1 and 2 are rolled back — the system stays consistent.

@OneToMany (Author → Books) = one author can write many books. Each Book has a @ManyToOne back to its Author.

Pageable = browsing the catalogue page by page — you don't load all 50,000 books at once.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "@Query — Custom JPQL and Native SQL",
      explanation: "@Query lets you write JPQL (entity-based) or native SQL when derived methods can't express the query. Use named parameters with :paramName for clarity.",
      code: `import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {

    // JPQL — uses entity/field names, not table/column names
    @Query("SELECT p FROM Product p WHERE p.price BETWEEN :min AND :max ORDER BY p.price ASC")
    List<Product> findByPriceRange(@Param("min") Double min, @Param("max") Double max);

    // JPQL with JOIN
    @Query("SELECT p FROM Product p JOIN p.category c WHERE c.name = :categoryName")
    List<Product> findByCategoryName(@Param("categoryName") String categoryName);

    // Native SQL — uses actual table/column names
    @Query(value = "SELECT * FROM products WHERE MATCH(name, description) AGAINST (:keyword IN BOOLEAN MODE)",
           nativeQuery = true)
    List<Product> fullTextSearch(@Param("keyword") String keyword);

    // Modifying query — needs @Modifying and @Transactional
    @Modifying
    @Transactional
    @Query("UPDATE Product p SET p.price = p.price * :multiplier WHERE p.category.id = :categoryId")
    int applyPriceMarkup(@Param("categoryId") Long categoryId, @Param("multiplier") Double multiplier);
}`
    },
    {
      step: 2,
      title: "Pagination and Sorting with Pageable",
      explanation: "Pass a Pageable parameter to repository methods to get paginated results. PageRequest.of(page, size, Sort) constructs the request. The Page<T> return type includes metadata.",
      code: `import org.springframework.data.domain.*;
import org.springframework.web.bind.annotation.*;

// Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    Page<Product> findByCategory(String category, Pageable pageable);
    Page<Product> findByNameContainingIgnoreCase(String keyword, Pageable pageable);
}

// Controller
@RestController
@RequestMapping("/api/products")
public class ProductController {

    @GetMapping
    public Page<Product> getProducts(
            @RequestParam(defaultValue = "0")  int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "name") String sortBy,
            @RequestParam(defaultValue = "asc")  String direction) {

        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        Pageable pageable = PageRequest.of(page, size, sort);
        return productRepository.findAll(pageable);
        // Response includes: content[], totalElements, totalPages, number, size
    }
}`
    },
    {
      step: 3,
      title: "@OneToMany and @ManyToOne Relationships",
      explanation: "Map database foreign key relationships with JPA annotations. @ManyToOne is the owning side (holds the FK column). @OneToMany(mappedBy) is the inverse side.",
      code: `import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String customerName;

    // One order has many items
    // cascade = operations on Order cascade to OrderItems
    // orphanRemoval = deleting an item from the list deletes it from DB
    @OneToMany(mappedBy = "order",
               cascade = CascadeType.ALL,
               orphanRemoval = true,
               fetch = FetchType.LAZY)
    private List<OrderItem> items = new ArrayList<>();

    public void addItem(OrderItem item) {
        items.add(item);
        item.setOrder(this);      // keep both sides in sync
    }
}

@Entity
public class OrderItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String productName;
    private int quantity;
    private double price;

    // Many items belong to one order — FK column "order_id" in order_items table
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;

    public void setOrder(Order order) { this.order = order; }
}`
    },
    {
      step: 4,
      title: "@Transactional — Propagation and Isolation",
      explanation: "@Transactional ensures a group of operations either all succeed or all roll back. Propagation controls whether to join an existing transaction or create a new one.",
      code: `import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Isolation;

@Service
public class OrderService {

    // REQUIRED (default): joins existing transaction or creates one
    @Transactional
    public Order placeOrder(OrderRequest request) {
        Order order = new Order();
        order.setCustomerName(request.getCustomer());

        // Both operations are in the same transaction
        inventoryService.reserveItems(request.getItems());   // may throw
        Order saved = orderRepository.save(order);
        emailService.sendConfirmation(saved);                 // runs even after save

        return saved;  // if anything throws, whole transaction rolls back
    }

    // REQUIRES_NEW: always creates a new independent transaction
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void logAuditEvent(String event) {
        // This commits independently — audit log persists even if caller rolls back
        auditRepository.save(new AuditEvent(event, LocalDateTime.now()));
    }

    // READ_COMMITTED isolation: won't read uncommitted data from other transactions
    @Transactional(isolation = Isolation.READ_COMMITTED, readOnly = true)
    public List<Order> getActiveOrders() {
        return orderRepository.findByStatus("ACTIVE");
    }
}`
    }
  ],
  keyTakeaways: [
    "@Query supports JPQL (entity-based) and nativeQuery=true for raw SQL when derived methods fall short",
    "@Modifying + @Transactional are required for UPDATE and DELETE @Query methods",
    "Pageable and Page<T> enable server-side pagination and sorting with a single parameter",
    "@OneToMany(mappedBy, cascade, orphanRemoval) and @ManyToOne(fetch=LAZY) model parent-child relations",
    "@Transactional propagation controls transaction boundaries; REQUIRES_NEW creates isolated transactions"
  ],
  practiceQuestions: [
    mcq("sb-advdb-q1", "Why should @OneToMany relationships use FetchType.LAZY instead of EAGER by default?",
      ["LAZY is faster to type", "EAGER always throws exceptions", "LAZY loads child entities only when accessed, avoiding loading thousands of records on every parent query", "LAZY is required by JPA specification"],
      2, "FetchType.EAGER loads all child entities immediately with every parent query — a major performance problem when a parent has thousands of children. LAZY defers loading until the collection is accessed, which is usually what you want."),
    mcq("sb-advdb-q2", "What does @Modifying do when used with @Query?",
      ["Makes the query read-only", "Tells Spring Data the query modifies data (UPDATE/DELETE), enabling it to clear the persistence context", "Enables native SQL mode", "Adds optimistic locking"],
      1, "@Modifying tells Spring Data that the @Query will modify data (not a SELECT). Without it, Spring Data treats all @Query as reads and throws an InvalidDataAccessApiUsageException for UPDATE/DELETE statements."),
    coding("sb-advdb-q3", "Write a repository method using @Query to find all orders by a customer email within a date range, and a service method that calls it with pagination.",
      `// Order entity has: id, customerEmail, status, createdAt
public interface OrderRepository extends JpaRepository<Order, Long> {
    // TODO: @Query to find orders by customerEmail between startDate and endDate
}

@Service
public class OrderService {
    // TODO: method getPaginatedOrders(email, startDate, endDate, page, size)
}`,
      `import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.data.domain.*;
import java.time.LocalDateTime;

public interface OrderRepository extends JpaRepository<Order, Long> {

    @Query("SELECT o FROM Order o " +
           "WHERE o.customerEmail = :email " +
           "AND o.createdAt BETWEEN :start AND :end " +
           "ORDER BY o.createdAt DESC")
    Page<Order> findByCustomerAndDateRange(
            @Param("email") String email,
            @Param("start") LocalDateTime start,
            @Param("end")   LocalDateTime end,
            Pageable pageable);
}

@Service
public class OrderService {

    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    public Page<Order> getPaginatedOrders(
            String email, LocalDateTime startDate, LocalDateTime endDate,
            int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return orderRepository.findByCustomerAndDateRange(email, startDate, endDate, pageable);
    }
}`)
  ]
};

/* ── Phase 4: Configuration ──────────────────────────────────── */
const TOPIC_CONFIG = {
  id: "config",
  title: "Configuration — Properties, Profiles & @Value",
  courseId: "spring-boot",
  section: "phase4",
  prev: "advanced-db",
  next: "actuator",
  introduction: `Spring Boot supports two configuration formats: application.properties (key=value) and application.yml (hierarchical YAML). External values are injected into beans via @Value for individual properties or @ConfigurationProperties for binding a whole group of properties to a typed class. Spring Profiles (@Profile, spring.profiles.active) enable environment-specific configuration — dev, test, and prod can each have their own settings without code changes.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Franchise Restaurant's Operations Manual",
    body: `application.properties = the corporate operations manual with all default settings (default oil type, opening hours, standard portion sizes).

Spring Profiles = regional editions of the manual: the "US" profile overrides portion sizes; the "UK" profile changes measurements to metric.

@Value = a chef reading one specific instruction from the manual: "use exactly @Value('\${oil.temperature}') degrees."

@ConfigurationProperties = handing the entire "Fryer Settings" chapter to the head chef — they get all fryer-related settings as a typed object, not one line at a time.

spring.profiles.active = telling the restaurant manager "we're in Texas today" — the Texas-edition manual takes precedence over the corporate default.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "application.properties vs application.yml",
      explanation: "Both formats are equivalent. YAML is preferred for hierarchical config; properties files are simpler for flat settings. You can have both — Spring merges them.",
      code: `# application.properties (flat key=value)
server.port=8080
server.servlet.context-path=/api
spring.datasource.url=jdbc:mysql://localhost/mydb
spring.datasource.username=root
app.email.host=smtp.gmail.com
app.email.port=587
app.email.enabled=true

# ----- EQUIVALENT in application.yml (hierarchical) -----
server:
  port: 8080
  servlet:
    context-path: /api

spring:
  datasource:
    url: jdbc:mysql://localhost/mydb
    username: root

app:
  email:
    host: smtp.gmail.com
    port: 587
    enabled: true`
    },
    {
      step: 2,
      title: "@Value — Injecting Individual Properties",
      explanation: "@Value injects a single property value into a field or constructor parameter. Use default values with a colon: @Value('${prop:default}'). Escape dollar signs in code to prevent JS template literal issues.",
      code: `import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    // Inject from properties — uses \${} syntax
    @Value("\${app.email.host}")
    private String host;

    @Value("\${app.email.port:587}")      // default 587 if not set
    private int port;

    @Value("\${app.email.enabled:true}")
    private boolean enabled;

    @Value("\${app.email.from}")
    private String fromAddress;

    public void send(String to, String subject, String body) {
        if (!enabled) {
            log.info("Email disabled — skipping send to {}", to);
            return;
        }
        // use host, port, fromAddress to send
    }
}`
    },
    {
      step: 3,
      title: "@ConfigurationProperties — Typed Property Binding",
      explanation: "@ConfigurationProperties binds a whole group of related properties to a Java class. It is type-safe, supports nested objects, and integrates with bean validation.",
      code: `import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;
import jakarta.validation.constraints.*;

// Binds all properties prefixed with "app.email"
@Component
@ConfigurationProperties(prefix = "app.email")
public class EmailProperties {

    @NotBlank
    private String host;

    @Min(1) @Max(65535)
    private int port = 587;

    private boolean enabled = true;

    private String from;

    // Nested object
    private Credentials credentials = new Credentials();

    public static class Credentials {
        private String username;
        private String password;
        // getters and setters
        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    // Getters and setters for all fields
    public String getHost() { return host; }
    public void setHost(String host) { this.host = host; }
    public int getPort() { return port; }
    public void setPort(int port) { this.port = port; }
    public boolean isEnabled() { return enabled; }
    public void setEnabled(boolean enabled) { this.enabled = enabled; }
    public Credentials getCredentials() { return credentials; }
}

// application.yml for the above:
// app:
//   email:
//     host: smtp.gmail.com
//     port: 587
//     from: noreply@example.com
//     credentials:
//       username: myuser
//       password: secret`
    },
    {
      step: 4,
      title: "Spring Profiles — Environment-Specific Config",
      explanation: "Profiles let you maintain separate settings per environment. application-dev.yml overrides application.yml when the dev profile is active. @Profile on beans activates them only for specific environments.",
      code: `# application.yml (common defaults)
server:
  port: 8080
spring:
  jpa:
    show-sql: false

---
# application-dev.yml (overrides for development)
spring:
  datasource:
    url: jdbc:h2:mem:devdb
  jpa:
    show-sql: true
    hibernate:
      ddl-auto: create-drop
  h2:
    console:
      enabled: true
logging:
  level:
    com.example: DEBUG

---
# application-prod.yml (overrides for production)
spring:
  datasource:
    url: jdbc:mysql://prod-server:3306/shopdb
    username: \${DB_USERNAME}
    password: \${DB_PASSWORD}
  jpa:
    hibernate:
      ddl-auto: validate
logging:
  level:
    root: WARN`
    },
    {
      step: 5,
      title: "@Profile — Profile-Specific Beans",
      explanation: "@Profile on a @Bean or @Component activates that bean only when the named profile is active. Useful for swapping implementations between environments.",
      code: `import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;

// Email sending — real implementation for prod
@Service
@Profile("prod")
public class SmtpEmailService implements EmailService {
    public void send(String to, String subject, String body) {
        // Actually sends email via SMTP
        System.out.println("SMTP: Sending to " + to);
    }
}

// Fake implementation for dev — just logs
@Service
@Profile({"dev", "test"})
public class FakeEmailService implements EmailService {
    public void send(String to, String subject, String body) {
        System.out.println("FAKE EMAIL to: " + to + " | " + subject);
    }
}

// Activate a profile:
// application.properties: spring.profiles.active=dev
// JVM arg:               -Dspring.profiles.active=prod
// Environment variable:  SPRING_PROFILES_ACTIVE=prod`
    }
  ],
  keyTakeaways: [
    "application.properties and application.yml are equivalent; yml is preferred for hierarchical config",
    "@Value injects a single property; support defaults with @Value(\"\\${prop:default}\")",
    "@ConfigurationProperties binds a whole property prefix to a typed class — type-safe and validatable",
    "Spring Profiles (application-dev.yml, application-prod.yml) keep environment configs separate",
    "@Profile on beans activates them only in specific environments — great for swapping implementations"
  ],
  practiceQuestions: [
    mcq("sb-config-q1", "Which approach is better for binding 10 related configuration properties to a Java class?",
      ["@Value for each property separately", "@ConfigurationProperties with a prefix", "@Autowired with Environment", "Reading System.getenv() manually"],
      1, "@ConfigurationProperties binds all properties sharing a prefix to a typed Java class in one declaration. It supports nested objects, list/map binding, and bean validation — far better than 10 separate @Value annotations."),
    mcq("sb-config-q2", "How do you activate the 'prod' profile at runtime without changing application.properties?",
      ["Add @Profile('prod') to main class", "Set SPRING_PROFILES_ACTIVE=prod environment variable or -Dspring.profiles.active=prod JVM arg", "Create a file named prod.properties", "Call SpringApplication.setActiveProfiles() in main()"],
      1, "The SPRING_PROFILES_ACTIVE environment variable and -Dspring.profiles.active JVM argument are the standard ways to activate profiles without modifying code or config files — essential for CI/CD deployments."),
    coding("sb-config-q3", "Create an AppProperties class bound to the prefix 'app' with fields: name, version, and a nested FeatureFlags class with booleans enableRegistration and enablePayments.",
      `# application.yml has:
# app:
#   name: MyShop
#   version: 2.1.0
#   features:
#     enable-registration: true
#     enable-payments: false

@ConfigurationProperties(prefix = "app")
public class AppProperties {
    // TODO: name, version fields
    // TODO: nested FeatureFlags class with enableRegistration, enablePayments
}`,
      `import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Component
@ConfigurationProperties(prefix = "app")
public class AppProperties {

    private String name;
    private String version;
    private FeatureFlags features = new FeatureFlags();

    public static class FeatureFlags {
        private boolean enableRegistration = true;
        private boolean enablePayments = false;

        public boolean isEnableRegistration() { return enableRegistration; }
        public void setEnableRegistration(boolean v) { enableRegistration = v; }
        public boolean isEnablePayments() { return enablePayments; }
        public void setEnablePayments(boolean v) { enablePayments = v; }
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getVersion() { return version; }
    public void setVersion(String version) { this.version = version; }
    public FeatureFlags getFeatures() { return features; }
    public void setFeatures(FeatureFlags features) { this.features = features; }
}`)
  ]
};

/* ── Phase 4: Actuator ───────────────────────────────────────── */
const TOPIC_ACTUATOR = {
  id: "actuator",
  title: "Spring Boot Actuator — Monitoring & Metrics",
  courseId: "spring-boot",
  section: "phase4",
  prev: "config",
  next: "swagger",
  introduction: `Spring Boot Actuator adds production-ready monitoring endpoints to your application. Once the starter is added, endpoints like /actuator/health, /actuator/metrics, and /actuator/info expose operational data without writing any extra code. You control which endpoints are enabled and who can access them. Actuator integrates with Micrometer for metrics that can be exported to Prometheus, Grafana, Datadog, and other monitoring systems. Custom health indicators and info contributors let you add domain-specific checks.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Car's Dashboard",
    body: `Your Spring Boot application is a car. Actuator is the instrument dashboard.

/actuator/health = the warning light panel — green means all systems operational, red means something needs attention.
/actuator/metrics = the speedometer, fuel gauge, RPM counter — live numbers about what the engine is doing.
/actuator/info = the sticker on the glove box — app version, build date, environment.
/actuator/env = the car's ECU diagnostics — all configuration values currently in memory.
/actuator/loggers = the volume knob for the radio — you can turn up DEBUG logging for one package at runtime without restarting.

You (the driver) don't rebuild the engine to read the fuel gauge — Actuator exposes all this without touching your business code.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Adding Actuator and Exposing Endpoints",
      explanation: "Add the starter dependency. By default, only /health is exposed over HTTP. Use management properties to expose additional endpoints.",
      code: `<!-- pom.xml -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>

# application.properties

# Expose specific endpoints over HTTP
management.endpoints.web.exposure.include=health,info,metrics,loggers,env

# Or expose ALL (not recommended in production without security)
management.endpoints.web.exposure.include=*

# Change actuator base path (default: /actuator)
management.endpoints.web.base-path=/manage

# Run actuator on a separate port (keeps it off the public port)
management.server.port=8081

# Show full health details
management.endpoint.health.show-details=always`
    },
    {
      step: 2,
      title: "Health, Metrics, and Info Endpoints",
      explanation: "The three most commonly used endpoints. /health reports component status, /metrics provides counters and gauges, /info shows application metadata.",
      code: `# GET /actuator/health — response:
# {
#   "status": "UP",
#   "components": {
#     "db":        { "status": "UP", "details": { "database": "MySQL", "validationQuery": "isValid()" } },
#     "diskSpace": { "status": "UP", "details": { "total": 499963174912, "free": 211348480000 } }
#   }
# }

# GET /actuator/metrics — lists all metric names
# GET /actuator/metrics/http.server.requests — detailed request metrics
# GET /actuator/metrics/jvm.memory.used — JVM memory usage

# application.properties for /info content:
info.app.name=My Shop API
info.app.version=2.1.0
info.app.description=E-commerce REST API
info.java.version=\${java.version}

# GET /actuator/info — response:
# {
#   "app": { "name": "My Shop API", "version": "2.1.0" },
#   "java": { "version": "21.0.1" }
# }`
    },
    {
      step: 3,
      title: "Custom Health Indicator",
      explanation: "Implement HealthIndicator to add domain-specific health checks. Spring includes your check in /actuator/health automatically.",
      code: `import org.springframework.boot.actuate.health.*;
import org.springframework.stereotype.Component;

@Component
public class PaymentGatewayHealthIndicator implements HealthIndicator {

    private final PaymentGatewayClient gatewayClient;

    public PaymentGatewayHealthIndicator(PaymentGatewayClient gatewayClient) {
        this.gatewayClient = gatewayClient;
    }

    @Override
    public Health health() {
        try {
            boolean pingOk = gatewayClient.ping();
            if (pingOk) {
                return Health.up()
                        .withDetail("gateway", "Stripe")
                        .withDetail("responseTime", "< 200ms")
                        .build();
            }
            return Health.down()
                    .withDetail("gateway", "Stripe")
                    .withDetail("reason", "Ping failed")
                    .build();
        } catch (Exception e) {
            return Health.down(e)
                    .withDetail("gateway", "Stripe")
                    .build();
        }
    }
}
// Result in /actuator/health:
// "paymentGateway": { "status": "UP", "details": { "gateway": "Stripe", ... } }`
    },
    {
      step: 4,
      title: "Custom Metrics with Micrometer",
      explanation: "Micrometer is Spring Boot's metrics facade. Use MeterRegistry to create counters, gauges, and timers in your business code. These appear in /actuator/metrics and export to monitoring systems.",
      code: `import io.micrometer.core.instrument.*;
import org.springframework.stereotype.Service;

@Service
public class OrderService {

    private final MeterRegistry meterRegistry;
    private final Counter orderCounter;
    private final Timer orderTimer;

    public OrderService(MeterRegistry meterRegistry) {
        this.meterRegistry = meterRegistry;

        // Counter: monotonically increasing value
        this.orderCounter = Counter.builder("orders.placed")
                .description("Total orders placed")
                .tag("environment", "production")
                .register(meterRegistry);

        // Timer: measures duration and count
        this.orderTimer = Timer.builder("orders.processing.time")
                .description("Time to process an order")
                .register(meterRegistry);
    }

    public Order placeOrder(OrderRequest request) {
        return orderTimer.record(() -> {           // measures execution time
            Order order = processOrder(request);
            orderCounter.increment();              // increment on success
            meterRegistry.gauge("orders.active",
                    orderRepository.countByStatus("ACTIVE"));
            return order;
        });
    }
}
// GET /actuator/metrics/orders.placed
// GET /actuator/metrics/orders.processing.time`
    }
  ],
  keyTakeaways: [
    "spring-boot-starter-actuator adds /health, /metrics, /info and more — zero extra code needed",
    "management.endpoints.web.exposure.include controls which endpoints are accessible over HTTP",
    "Run actuator on a separate port (management.server.port) to keep ops endpoints off public traffic",
    "Implement HealthIndicator to add custom checks (payment gateway, external APIs) to /health",
    "MeterRegistry (Micrometer) lets you create counters, timers, and gauges that export to Prometheus/Grafana"
  ],
  practiceQuestions: [
    mcq("sb-actuator-q1", "By default, how many Actuator endpoints are exposed over HTTP in Spring Boot?",
      ["All endpoints", "None — you must enable each one", "Only /actuator/health", "Only /health and /info"],
      2, "By default, Spring Boot exposes only the /actuator/health endpoint over HTTP. All others must be explicitly enabled via management.endpoints.web.exposure.include in application.properties."),
    mcq("sb-actuator-q2", "What is the purpose of running Actuator on a separate port (management.server.port)?",
      ["It makes Actuator faster", "It separates operational endpoints from business API traffic and enables firewall rules to block public access to management endpoints", "It is required for custom health indicators", "It enables HTTPS for metrics only"],
      1, "Putting Actuator on a separate port (e.g., 8081) means your load balancer serves only port 8080 publicly. Port 8081 stays internal/firewall-blocked, preventing exposure of sensitive operational data."),
    coding("sb-actuator-q3", "Create a custom health indicator that checks whether an external inventory service URL is reachable, returning UP with response time or DOWN with the error message.",
      `@Component
public class InventoryServiceHealthIndicator implements HealthIndicator {
    // TODO: inject RestTemplate or WebClient
    // TODO: GET http://inventory-service/health
    // TODO: return Health.up() with responseTime detail, or Health.down() with error
    @Override
    public Health health() {
        // implement here
        return null;
    }
}`,
      `import org.springframework.boot.actuate.health.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class InventoryServiceHealthIndicator implements HealthIndicator {

    private static final String INVENTORY_URL = "http://inventory-service/actuator/health";
    private final RestTemplate restTemplate;

    public InventoryServiceHealthIndicator(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @Override
    public Health health() {
        long start = System.currentTimeMillis();
        try {
            restTemplate.getForObject(INVENTORY_URL, String.class);
            long elapsed = System.currentTimeMillis() - start;
            return Health.up()
                    .withDetail("service", "inventory-service")
                    .withDetail("responseTimeMs", elapsed)
                    .build();
        } catch (Exception e) {
            return Health.down()
                    .withDetail("service", "inventory-service")
                    .withDetail("error", e.getMessage())
                    .build();
        }
    }
}`)
  ]
};

/* ── Phase 4: Swagger / OpenAPI ──────────────────────────────── */
const TOPIC_SWAGGER = {
  id: "swagger",
  title: "API Documentation with Swagger / OpenAPI",
  courseId: "spring-boot",
  section: "phase4",
  prev: "actuator",
  next: "file-upload",
  introduction: `Swagger UI and the OpenAPI specification let you document and interactively test REST APIs in a browser. The springdoc-openapi library auto-generates OpenAPI JSON from your Spring MVC annotations with zero extra configuration. You enrich the documentation using @OpenAPIDefinition for global info, @Operation for endpoint descriptions, @Parameter for parameter details, and @ApiResponse for response schemas. The result is a /swagger-ui.html page where consumers can explore and test your API without writing any client code.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Restaurant Menu",
    body: `An undocumented API is a restaurant with no menu. Customers must guess what is available.

Swagger UI = a beautifully designed menu with photos, descriptions, ingredients (parameters), and prices (response shapes). Customers immediately know what to order and what they'll get.

@Operation = the dish description: "Grilled salmon with lemon butter sauce, served with asparagus."
@Parameter = ingredient note: "specify gluten-free (query param: glutenFree=true)."
@ApiResponse = what arrives: "200 OK returns a JSON plate object; 404 means we're out of that dish."
@OpenAPIDefinition = the restaurant's name, address, and opening hours on the menu cover.

Swagger UI's "Try it out" = the ability to order directly from the menu, see what comes back.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Adding springdoc-openapi",
      explanation: "Add the springdoc-openapi-starter-webmvc-ui dependency. Spring Boot auto-configures it. Visit /swagger-ui.html and /v3/api-docs immediately — no extra Java configuration needed.",
      code: `<!-- pom.xml -->
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>2.3.0</version>
</dependency>

# application.properties (optional customization)
springdoc.swagger-ui.path=/swagger-ui.html      # default path
springdoc.api-docs.path=/v3/api-docs            # JSON spec path
springdoc.swagger-ui.operations-sorter=alpha    # sort endpoints alphabetically
springdoc.swagger-ui.tags-sorter=alpha
springdoc.packages-to-scan=com.example.controller
springdoc.paths-to-match=/api/**

# Visit in browser:
# http://localhost:8080/swagger-ui.html  — interactive UI
# http://localhost:8080/v3/api-docs      — raw OpenAPI JSON`
    },
    {
      step: 2,
      title: "@OpenAPIDefinition — Global API Info",
      explanation: "@OpenAPIDefinition on your main class (or any @Configuration) sets the global title, version, description, and contact for the entire API.",
      code: `import io.swagger.v3.oas.annotations.*;
import io.swagger.v3.oas.annotations.info.*;
import io.swagger.v3.oas.annotations.servers.Server;

@OpenAPIDefinition(
    info = @Info(
        title       = "Shop API",
        version     = "2.1.0",
        description = "RESTful API for managing products, orders, and customers",
        contact     = @Contact(name = "Dev Team", email = "api@myshop.com"),
        license     = @License(name = "Apache 2.0", url = "https://www.apache.org/licenses/LICENSE-2.0")
    ),
    servers = {
        @Server(url = "http://localhost:8080", description = "Development"),
        @Server(url = "https://api.myshop.com", description = "Production")
    }
)
@SpringBootApplication
public class ShopApplication {
    public static void main(String[] args) {
        SpringApplication.run(ShopApplication.class, args);
    }
}`
    },
    {
      step: 3,
      title: "@Operation, @Parameter, and @ApiResponse",
      explanation: "Enrich individual controller methods with @Operation (summary/description), @Parameter (param details), and @ApiResponse (response codes and schema).",
      code: `import io.swagger.v3.oas.annotations.*;
import io.swagger.v3.oas.annotations.media.*;
import io.swagger.v3.oas.annotations.responses.*;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

@Tag(name = "Products", description = "Product catalog management")
@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Operation(
        summary     = "Get product by ID",
        description = "Returns a single product. Returns 404 if the product does not exist."
    )
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Product found",
            content = @Content(schema = @Schema(implementation = Product.class))),
        @ApiResponse(responseCode = "404", description = "Product not found",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProduct(
            @Parameter(description = "Product ID", example = "42", required = true)
            @PathVariable Long id) {
        return productService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Search products", description = "Full-text search with pagination")
    @GetMapping("/search")
    public Page<Product> search(
            @Parameter(description = "Search keyword", example = "laptop")
            @RequestParam String keyword,
            @Parameter(description = "Page number (0-based)", example = "0")
            @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size", example = "10")
            @RequestParam(defaultValue = "10") int size) {
        return productService.search(keyword, PageRequest.of(page, size));
    }
}`
    },
    {
      step: 4,
      title: "@Schema — Documenting Model Classes",
      explanation: "@Schema on DTO/entity fields adds descriptions, examples, and constraints to the generated OpenAPI schema, making the model section of Swagger UI informative.",
      code: `import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

@Schema(description = "Request body for creating or updating a product")
public class ProductRequest {

    @Schema(description = "Product name", example = "MacBook Pro 16-inch", minLength = 3, maxLength = 100)
    @NotBlank
    @Size(min = 3, max = 100)
    private String name;

    @Schema(description = "Price in USD", example = "1999.99", minimum = "0.01")
    @NotNull
    @Positive
    private Double price;

    @Schema(description = "Product category", example = "Electronics",
            allowableValues = {"Electronics", "Clothing", "Books", "Food"})
    @NotBlank
    private String category;

    @Schema(description = "Available stock quantity", example = "50", minimum = "0")
    @Min(0)
    private Integer stockQuantity;

    // getters and setters
}`
    }
  ],
  keyTakeaways: [
    "springdoc-openapi auto-generates /swagger-ui.html and /v3/api-docs from Spring MVC annotations",
    "@OpenAPIDefinition sets global API title, version, description, contact, and server URLs",
    "@Tag groups related endpoints; @Operation documents individual methods with summary and description",
    "@Parameter documents individual parameters; @ApiResponse documents each possible HTTP response",
    "@Schema on DTO fields adds examples, descriptions, and constraints to the OpenAPI model section"
  ],
  practiceQuestions: [
    mcq("sb-swagger-q1", "Which springdoc-openapi URL shows the interactive Swagger UI by default?",
      ["/api-docs", "/openapi", "/swagger-ui.html", "/docs"],
      2, "springdoc-openapi serves the interactive Swagger UI at /swagger-ui.html by default. The raw OpenAPI JSON is at /v3/api-docs. Both paths are customizable via application.properties."),
    mcq("sb-swagger-q2", "What is the purpose of the @Tag annotation on a @RestController?",
      ["It adds security authentication", "It groups related endpoints under a named section in Swagger UI", "It defines the HTTP content type", "It marks the controller for component scanning"],
      1, "@Tag(name='Products') groups all endpoints in that controller under a 'Products' section in Swagger UI, making the documentation organized and easy to navigate when there are many controllers."),
    coding("sb-swagger-q3", "Add complete Swagger documentation to a UserController endpoint that gets a user by ID. Include @Operation, @ApiResponse for 200 and 404, and @Parameter for the path variable.",
      `@RestController
@RequestMapping("/api/users")
public class UserController {

    // TODO: Add @Tag to the class
    // TODO: Document the getUser method with @Operation, @ApiResponse (200 and 404), @Parameter
    @GetMapping("/{id}")
    public ResponseEntity<User> getUser(@PathVariable Long id) {
        return userService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}`,
      `import io.swagger.v3.oas.annotations.*;
import io.swagger.v3.oas.annotations.media.*;
import io.swagger.v3.oas.annotations.responses.*;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Tag(name = "Users", description = "User account management operations")
@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @Operation(
        summary     = "Get user by ID",
        description = "Retrieves a single user account by their unique identifier. " +
                      "Returns 404 if no user exists with the given ID."
    )
    @ApiResponses({
        @ApiResponse(
            responseCode = "200",
            description  = "User found successfully",
            content = @Content(
                mediaType = "application/json",
                schema    = @Schema(implementation = User.class)
            )
        ),
        @ApiResponse(
            responseCode = "404",
            description  = "User not found",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class))
        )
    })
    @GetMapping("/{id}")
    public ResponseEntity<User> getUser(
            @Parameter(description = "Unique user ID", example = "42", required = true)
            @PathVariable Long id) {
        return userService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}`)
  ]
};

/* ── Phase 4: File Upload ────────────────────────────────────── */
const TOPIC_FILE_UPLOAD = {
  id: "file-upload",
  title: "File Upload & Download",
  courseId: "spring-boot",
  section: "phase4",
  prev: "swagger",
  next: null,
  introduction: `Spring Boot handles file uploads through the MultipartFile interface, which provides access to the file's original name, content type, size, and byte content. You configure size limits in application.properties and handle the file in a @PostMapping method annotated with @RequestParam("file"). Files can be stored on the local filesystem, served back as byte arrays with appropriate Content-Disposition headers, or streamed to cloud storage (S3). Proper validation of file type and size protects against malicious uploads.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Post Office Parcel Counter",
    body: `File upload is like bringing a parcel to the post office:
- MultipartFile = the parcel handed to the clerk (contains content, size, label).
- @RequestParam("file") = the parcel slot labeled "file" at the counter.
- Size limit (spring.servlet.multipart.max-file-size) = the maximum parcel weight rule.
- Validation = the clerk checking the parcel isn't prohibited (no liquids, no malware — no .exe files).
- Storing to disk = placing the parcel in a warehouse bin with a unique tracking number.
- Download endpoint = the recipient retrieving the parcel later using their tracking number.
- Content-Disposition header = the label telling the browser "this is an attachment to save, not display."
`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Configuring Multipart Upload Limits",
      explanation: "Spring Boot enables multipart uploads by default. Set max file and request sizes in application.properties to prevent resource exhaustion.",
      code: `# application.properties

# Maximum size of a single uploaded file
spring.servlet.multipart.max-file-size=10MB

# Maximum size of the entire multipart request (file + other fields)
spring.servlet.multipart.max-request-size=15MB

# Write to disk for files > this threshold (instead of keeping in memory)
spring.servlet.multipart.file-size-threshold=2KB

# Directory for temporary file storage
spring.servlet.multipart.location=/tmp/uploads

# Upload storage directory (custom app property)
app.upload.dir=uploads`
    },
    {
      step: 2,
      title: "Upload Controller with MultipartFile",
      explanation: "Use @RequestParam('file') MultipartFile to receive the uploaded file. Validate file type and size, then persist it to the filesystem using Files.copy().",
      code: `import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import java.nio.file.*;
import java.util.UUID;
import java.util.List;

@RestController
@RequestMapping("/api/files")
public class FileController {

    private final FileStorageService fileStorageService;

    public FileController(FileStorageService fileStorageService) {
        this.fileStorageService = fileStorageService;
    }

    // Single file upload
    @PostMapping("/upload")
    public ResponseEntity<FileUploadResponse> uploadFile(
            @RequestParam("file") MultipartFile file) {

        String fileName = fileStorageService.store(file);
        return ResponseEntity.ok(new FileUploadResponse(fileName, file.getSize(),
                "/api/files/download/" + fileName));
    }

    // Multiple file upload
    @PostMapping("/upload/multiple")
    public ResponseEntity<List<FileUploadResponse>> uploadMultiple(
            @RequestParam("files") List<MultipartFile> files) {

        List<FileUploadResponse> responses = files.stream()
                .map(f -> {
                    String name = fileStorageService.store(f);
                    return new FileUploadResponse(name, f.getSize(),
                            "/api/files/download/" + name);
                }).toList();

        return ResponseEntity.ok(responses);
    }
}`
    },
    {
      step: 3,
      title: "FileStorageService — Saving Files to Disk",
      explanation: "The storage service handles validation, generates a unique filename, and writes the file to the configured directory using Java NIO.",
      code: `import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.nio.file.*;
import java.util.*;

@Service
public class FileStorageService {

    @Value("\${app.upload.dir:uploads}")
    private String uploadDir;

    @PostConstruct
    public void init() throws IOException {
        Files.createDirectories(Path.of(uploadDir));
    }

    public String store(MultipartFile file) {
        // Validate file is not empty
        if (file.isEmpty()) {
            throw new IllegalArgumentException("Cannot upload empty file");
        }

        // Validate content type
        String contentType = file.getContentType();
        List<String> allowed = List.of("image/jpeg", "image/png", "image/gif",
                                        "application/pdf", "text/csv");
        if (!allowed.contains(contentType)) {
            throw new IllegalArgumentException("File type not allowed: " + contentType);
        }

        // Generate unique filename to prevent collisions and path traversal
        String originalName = Path.of(file.getOriginalFilename()).getFileName().toString();
        String extension = originalName.contains(".")
                ? originalName.substring(originalName.lastIndexOf('.'))
                : "";
        String uniqueName = UUID.randomUUID() + extension;

        try {
            Path destination = Path.of(uploadDir).resolve(uniqueName);
            Files.copy(file.getInputStream(), destination, StandardCopyOption.REPLACE_EXISTING);
            return uniqueName;
        } catch (IOException e) {
            throw new RuntimeException("Failed to store file: " + e.getMessage(), e);
        }
    }
}`
    },
    {
      step: 4,
      title: "File Download Endpoint",
      explanation: "Serve files back using ResponseEntity<byte[]> with Content-Disposition header. Set attachment for download or inline for in-browser display.",
      code: `import org.springframework.core.io.*;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.io.IOException;
import java.nio.file.*;

@RestController
@RequestMapping("/api/files")
public class FileController {

    @Value("\${app.upload.dir:uploads}")
    private String uploadDir;

    // Download — forces browser to save the file
    @GetMapping("/download/{filename}")
    public ResponseEntity<Resource> downloadFile(@PathVariable String filename) {
        try {
            // Prevent path traversal attack
            Path filePath = Path.of(uploadDir)
                    .resolve(filename)
                    .normalize();

            if (!filePath.startsWith(Path.of(uploadDir))) {
                return ResponseEntity.badRequest().build();
            }

            Resource resource = new UrlResource(filePath.toUri());
            if (!resource.exists() || !resource.isReadable()) {
                return ResponseEntity.notFound().build();
            }

            String contentType = Files.probeContentType(filePath);
            if (contentType == null) contentType = "application/octet-stream";

            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .header(HttpHeaders.CONTENT_DISPOSITION,
                            "attachment; filename=\"" + resource.getFilename() + "\"")
                    .body(resource);

        } catch (IOException e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    // View inline — browser displays PDF/image instead of downloading
    @GetMapping("/view/{filename}")
    public ResponseEntity<Resource> viewFile(@PathVariable String filename) throws IOException {
        Path filePath = Path.of(uploadDir).resolve(filename).normalize();
        Resource resource = new UrlResource(filePath.toUri());
        String contentType = Files.probeContentType(filePath);

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType != null ? contentType : "application/octet-stream"))
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + resource.getFilename() + "\"")
                .body(resource);
    }
}`
    }
  ],
  keyTakeaways: [
    "MultipartFile provides getOriginalFilename(), getContentType(), getSize(), and getInputStream()",
    "spring.servlet.multipart.max-file-size and max-request-size control upload size limits",
    "Always validate file type via getContentType() — never trust the filename extension alone",
    "Generate a UUID-based filename to prevent collisions and path traversal attacks",
    "Serve files with Content-Disposition: attachment for download, inline for in-browser display"
  ],
  practiceQuestions: [
    mcq("sb-upload-q1", "Why should you generate a UUID-based filename instead of using the original uploaded filename?",
      ["UUIDs compress better", "The original filename may contain path traversal characters (../), collide with existing files, or expose internal naming", "Spring Boot requires UUID filenames", "UUIDs are shorter"],
      1, "The original filename is user-controlled and can contain directory traversal sequences (../../etc/passwd), overwrite existing files, or reveal server paths. A server-generated UUID avoids all these security and collision issues."),
    mcq("sb-upload-q2", "What does Content-Disposition: attachment; filename='report.pdf' do?",
      ["Tells the server to compress the file", "Tells the browser to display the PDF inline", "Tells the browser to save the response as a file named report.pdf rather than rendering it", "Sets the request content type"],
      2, "Content-Disposition: attachment tells the browser the response is a downloadable file, not page content. The filename= part suggests what to name the saved file. Use inline instead of attachment to display PDFs and images in the browser."),
    coding("sb-upload-q3", "Write a complete upload endpoint that accepts a profile picture (JPEG or PNG, max 5MB), validates it, saves it, and returns the download URL.",
      `@RestController
@RequestMapping("/api/users")
public class UserController {

    // TODO: POST /api/users/{id}/avatar
    // Accept MultipartFile "avatar"
    // Validate: JPEG or PNG only, max 5MB
    // Save to disk with UUID name
    // Return { "avatarUrl": "/api/files/download/<uuid>.jpg" }
}`,
      `import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.beans.factory.annotation.Value;
import java.io.IOException;
import java.nio.file.*;
import java.util.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Value("\${app.upload.dir:uploads}")
    private String uploadDir;

    private static final long MAX_SIZE = 5 * 1024 * 1024;   // 5MB
    private static final Set<String> ALLOWED_TYPES =
            Set.of("image/jpeg", "image/png");

    @PostMapping("/{id}/avatar")
    public ResponseEntity<Map<String, String>> uploadAvatar(
            @PathVariable Long id,
            @RequestParam("avatar") MultipartFile file) throws IOException {

        // Validate not empty
        if (file.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "File is empty"));
        }

        // Validate content type
        if (!ALLOWED_TYPES.contains(file.getContentType())) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Only JPEG and PNG images are allowed"));
        }

        // Validate size
        if (file.getSize() > MAX_SIZE) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "File size exceeds 5MB limit"));
        }

        // Generate safe unique filename
        String ext = file.getContentType().equals("image/jpeg") ? ".jpg" : ".png";
        String fileName = "avatar-" + id + "-" + UUID.randomUUID() + ext;

        // Save to disk
        Files.createDirectories(Path.of(uploadDir));
        Path destination = Path.of(uploadDir).resolve(fileName);
        Files.copy(file.getInputStream(), destination, StandardCopyOption.REPLACE_EXISTING);

        String url = "/api/files/download/" + fileName;
        return ResponseEntity.ok(Map.of("avatarUrl", url));
    }
}`)
  ]
};

/* ── Phase 5 — Security ────────────────────────────────────────── */
const TOPIC_SECURITY = {
  id: "security",
  title: "Spring Security Basics",
  courseId: "spring-boot",
  section: "phase5",
  prev: "file-upload",
  next: "jwt",
  introduction: `Spring Security is the standard security framework for Spring applications. It handles authentication (who are you?) and authorization (what can you do?) with minimal configuration. Spring Boot auto-configures basic security the moment you add the dependency.`,
  realWorldAnalogy: {
    title: "The Office Building Security Analogy",
    body: `Think of Spring Security as an office building's security system. The reception (authentication filter) checks your ID badge at the entrance. Once inside, door access cards (authorization) determine which floors and rooms you can enter. Security is enforced at every door, not just the entrance — just like Spring Security applies filters to every HTTP request.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Adding Spring Security",
      explanation: "Add the starter dependency and Spring Boot auto-configures basic HTTP Basic authentication with a generated password.",
      code: `// pom.xml
// <dependency>
//   <groupId>org.springframework.boot</groupId>
//   <artifactId>spring-boot-starter-security</artifactId>
// </dependency>

// application.properties — override default user
spring.security.user.name=admin
spring.security.user.password=secret`
    },
    {
      step: 2,
      title: "Security Configuration",
      explanation: "Create a @Configuration class extending SecurityFilterChain to define custom rules.",
      code: `@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/public/**").permitAll()
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated()
            )
            .formLogin(Customizer.withDefaults())
            .httpBasic(Customizer.withDefaults());
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}`
    },
    {
      step: 3,
      title: "UserDetailsService",
      explanation: "Implement UserDetailsService to load users from your database.",
      code: `@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String username)
            throws UsernameNotFoundException {
        User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));

        return org.springframework.security.core.userdetails.User
            .withUsername(user.getUsername())
            .password(user.getPassword())  // BCrypt encoded
            .roles(user.getRole())
            .build();
    }
}`
    },
    {
      step: 4,
      title: "Method-Level Security",
      explanation: "Use @PreAuthorize and @Secured on service methods for fine-grained access control.",
      code: `@Configuration
@EnableMethodSecurity
public class MethodSecurityConfig {}

@Service
public class ProductService {

    @PreAuthorize("hasRole('ADMIN')")
    public void deleteProduct(Long id) { ... }

    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    public List<Product> getAllProducts() { ... }

    @PreAuthorize("#username == authentication.name")
    public UserProfile getProfile(String username) { ... }
}`
    }
  ],
  keyTakeaways: [
    "Spring Security auto-configures basic auth when added to classpath",
    "SecurityFilterChain bean defines URL access rules and authentication methods",
    "BCryptPasswordEncoder is the standard for encoding passwords",
    "UserDetailsService loads user data from any source (DB, LDAP, etc.)",
    "@PreAuthorize enables method-level access control with SpEL expressions"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-sec-q1",
      question: "Which annotation enables method-level security with @PreAuthorize?",
      options: ["@EnableWebSecurity","@EnableMethodSecurity","@EnableGlobalSecurity","@SecureConfig"],
      answer: 1,
      explanation: "@EnableMethodSecurity (Spring Security 5.6+) enables @PreAuthorize, @PostAuthorize, and @Secured annotations on service methods."
    },
    {
      type: "mcq", id: "sb-sec-q2",
      question: "What does BCryptPasswordEncoder do?",
      options: ["Encrypts passwords with AES","Hashes passwords with a salt using bcrypt","Converts passwords to Base64","Stores passwords in plain text"],
      answer: 1,
      explanation: "BCryptPasswordEncoder applies the bcrypt hashing function with a random salt. The salt is embedded in the hash, so matches() can verify without storing the salt separately."
    },
    {
      type: "coding", id: "sb-sec-q3",
      question: "Create a SecurityFilterChain that: allows /api/public/** without auth, requires ADMIN role for /api/admin/**, requires authentication for all other endpoints, and disables CSRF (for REST APIs).",
      starterCode: `@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        // TODO: configure rules
        return http.build();
    }
}`,
      sampleSolution: `@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/public/**").permitAll()
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated()
            )
            .sessionManagement(sess -> sess
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS));
        return http.build();
    }
}`
    }
  ]
};

const TOPIC_JWT = {
  id: "jwt",
  title: "JWT Authentication",
  courseId: "spring-boot",
  section: "phase5",
  prev: "security",
  next: "oauth2",
  introduction: `JSON Web Tokens (JWT) are the industry standard for stateless authentication in REST APIs. Instead of server-side sessions, the server issues a signed token that the client includes in every request. Spring Security can validate these tokens without any database lookup, making it perfect for microservices.`,
  realWorldAnalogy: {
    title: "The Signed Ticket Analogy",
    body: `A JWT is like a signed concert ticket. The venue (server) issues tickets with your seat number and entry privileges stamped on them. At each gate (API endpoint), staff verify the ticket's authenticity by checking the organizer's signature — they don't need to call the box office each time. The ticket is self-contained, tamper-proof, and expires after the event.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "JWT Structure",
      explanation: "A JWT has three Base64-encoded parts: Header (algorithm), Payload (claims), Signature.",
      code: `// JWT format: header.payload.signature
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.  <- Header (Base64)
// eyJzdWIiOiJ1c2VyMSIsInJvbGVzIjpbIlVTRVIiXSwiaWF0IjoxNjAwMDAwMDAwLCJleHAiOjE2MDAwMDM2MDB9. <- Payload
// SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c  <- Signature

// Payload claims:
// sub  = subject (username)
// iat  = issued at (epoch seconds)
// exp  = expiry
// roles = custom claim

// Add JJWT dependency in pom.xml:
// <groupId>io.jsonwebtoken</groupId> <artifactId>jjwt-api</artifactId> <version>0.12.3</version>`
    },
    {
      step: 2,
      title: "JWT Utility Class",
      explanation: "Create a service to generate and validate tokens using the JJWT library.",
      code: `@Component
public class JwtUtil {

    @Value("\${jwt.secret}")
    private String secret;

    @Value("\${jwt.expiration:86400000}")
    private long expiration;  // 24 hours in ms

    private SecretKey key() {
        return Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }

    public String generateToken(String username, List<String> roles) {
        return Jwts.builder()
            .subject(username)
            .claim("roles", roles)
            .issuedAt(new Date())
            .expiration(new Date(System.currentTimeMillis() + expiration))
            .signWith(key())
            .compact();
    }

    public String extractUsername(String token) {
        return Jwts.parser().verifyWith(key()).build()
            .parseSignedClaims(token).getPayload().getSubject();
    }

    public boolean isValid(String token) {
        try {
            Jwts.parser().verifyWith(key()).build().parseSignedClaims(token);
            return true;
        } catch (JwtException e) { return false; }
    }
}`
    },
    {
      step: 3,
      title: "JWT Authentication Filter",
      explanation: "Intercept every request, extract the token from the Authorization header, and set the SecurityContext.",
      code: `@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    @Autowired private JwtUtil jwtUtil;
    @Autowired private UserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(HttpServletRequest req,
            HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {

        String authHeader = req.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            if (jwtUtil.isValid(token)) {
                String username = jwtUtil.extractUsername(token);
                UserDetails ud = userDetailsService.loadUserByUsername(username);
                UsernamePasswordAuthenticationToken auth =
                    new UsernamePasswordAuthenticationToken(ud, null, ud.getAuthorities());
                auth.setDetails(new WebAuthenticationDetailsSource().buildDetails(req));
                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        }
        chain.doFilter(req, res);
    }
}`
    },
    {
      step: 4,
      title: "Login Endpoint",
      explanation: "Create an /auth/login endpoint that returns a JWT on valid credentials.",
      code: `@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired private AuthenticationManager authManager;
    @Autowired private JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        try {
            Authentication auth = authManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.username(), req.password())
            );
            UserDetails user = (UserDetails) auth.getPrincipal();
            List<String> roles = user.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority).toList();
            String token = jwtUtil.generateToken(user.getUsername(), roles);
            return ResponseEntity.ok(Map.of("token", token));
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
        }
    }
}

record LoginRequest(String username, String password) {}`
    }
  ],
  keyTakeaways: [
    "JWT is stateless — no server-side session storage needed",
    "Token has three parts: Header, Payload (claims), Signature",
    "JJWT library simplifies token generation and parsing in Java",
    "JwtAuthFilter reads the Bearer token and populates SecurityContext",
    "Always validate token expiry and signature before trusting claims"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-jwt-q1",
      question: "What HTTP header conventionally carries a JWT?",
      options: ["X-Auth-Token","Cookie","Authorization: Bearer <token>","X-JWT"],
      answer: 2,
      explanation: "The standard is the Authorization header with 'Bearer ' prefix: Authorization: Bearer eyJ..."
    },
    {
      type: "mcq", id: "sb-jwt-q2",
      question: "Which JWT claim represents when the token expires?",
      options: ["iat","sub","exp","iss"],
      answer: 2,
      explanation: "'exp' (expiration) is a numeric date value representing when the token expires. 'iat' is issued-at, 'sub' is subject (username), 'iss' is issuer."
    },
    {
      type: "coding", id: "sb-jwt-q3",
      question: "Write a JwtUtil method called isTokenExpired(String token) that returns true if the token's expiration date is before now.",
      starterCode: `public boolean isTokenExpired(String token) {
    // TODO: parse token claims and check expiration
}`,
      sampleSolution: `public boolean isTokenExpired(String token) {
    Date expiration = Jwts.parser()
        .verifyWith(key())
        .build()
        .parseSignedClaims(token)
        .getPayload()
        .getExpiration();
    return expiration.before(new Date());
}`
    }
  ]
};

const TOPIC_OAUTH2 = {
  id: "oauth2",
  title: "OAuth2 & SSO",
  courseId: "spring-boot",
  section: "phase5",
  prev: "jwt",
  next: "microservices",
  introduction: `OAuth2 is an authorization framework that lets users grant third-party apps access to their data without sharing passwords. Spring Security's OAuth2 support makes it easy to add "Login with Google/GitHub" or protect APIs as a resource server. OpenID Connect (OIDC) builds on OAuth2 to add identity (who the user is).`,
  realWorldAnalogy: {
    title: "The Hotel Key Card Analogy",
    body: `OAuth2 is like a hotel key card system. When you check in (authorization), the hotel (authorization server) issues a key card (access token) that opens specific doors (scopes). You never give the hotel master key to anyone — instead you give them a limited-access key card. If it gets stolen, it expires quickly and can be revoked without changing the master key.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "OAuth2 Login with Google",
      explanation: "Add the oauth2-client starter and configure Google credentials in application.properties.",
      code: `// application.properties
spring.security.oauth2.client.registration.google.client-id=\${GOOGLE_CLIENT_ID}
spring.security.oauth2.client.registration.google.client-secret=\${GOOGLE_CLIENT_SECRET}
spring.security.oauth2.client.registration.google.scope=openid,profile,email

// pom.xml dependency:
// spring-boot-starter-oauth2-client

// SecurityConfig — enable OAuth2 login:
http.oauth2Login(oauth2 -> oauth2
    .defaultSuccessUrl("/dashboard", true)
    .failureUrl("/login?error")
);`
    },
    {
      step: 2,
      title: "Resource Server (JWT)",
      explanation: "Protect your REST API by validating JWTs issued by an authorization server (Keycloak, Auth0, etc.).",
      code: `// application.properties
spring.security.oauth2.resourceserver.jwt.issuer-uri=https://auth.example.com/realms/myrealm

// SecurityConfig
http
    .oauth2ResourceServer(oauth2 -> oauth2
        .jwt(jwt -> jwt.jwtAuthenticationConverter(jwtConverter()))
    );

@Bean
JwtAuthenticationConverter jwtConverter() {
    JwtGrantedAuthoritiesConverter grantedAuthConverter = new JwtGrantedAuthoritiesConverter();
    grantedAuthConverter.setAuthoritiesClaimName("roles");
    grantedAuthConverter.setAuthorityPrefix("ROLE_");

    JwtAuthenticationConverter converter = new JwtAuthenticationConverter();
    converter.setJwtGrantedAuthoritiesConverter(grantedAuthConverter);
    return converter;
}`
    },
    {
      step: 3,
      title: "Accessing User Info",
      explanation: "After OAuth2 login, access the authenticated user's details in your controllers.",
      code: `@RestController
public class UserController {

    // Get current OAuth2 user
    @GetMapping("/api/me")
    public Map<String, Object> getCurrentUser(
            @AuthenticationPrincipal OAuth2User principal) {
        return Map.of(
            "name",  principal.getAttribute("name"),
            "email", principal.getAttribute("email"),
            "picture", principal.getAttribute("picture")
        );
    }

    // Or via Authentication object
    @GetMapping("/api/profile")
    public String profile(Authentication auth) {
        return "Logged in as: " + auth.getName();
    }
}`
    }
  ],
  keyTakeaways: [
    "OAuth2 delegates authentication to a trusted provider (Google, GitHub, Keycloak)",
    "spring-boot-starter-oauth2-client handles the OAuth2 flow automatically",
    "Resource Server mode validates JWTs from an authorization server",
    "@AuthenticationPrincipal injects the current authenticated user",
    "OpenID Connect (OIDC) extends OAuth2 to provide user identity information"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-oauth-q1",
      question: "What is the difference between OAuth2 and OpenID Connect?",
      options: [
        "OAuth2 is for authorization, OIDC adds identity (who the user is)",
        "OAuth2 is older and insecure, OIDC is the replacement",
        "OAuth2 uses JWT, OIDC uses cookies",
        "They are the same thing"
      ],
      answer: 0,
      explanation: "OAuth2 is an authorization framework (what you can access). OIDC is built on top of OAuth2 and adds an ID token that identifies the user (who they are)."
    },
    {
      type: "mcq", id: "sb-oauth-q2",
      question: "Which Spring Boot starter is needed for 'Login with Google'?",
      options: ["spring-boot-starter-security","spring-boot-starter-oauth2-resource-server","spring-boot-starter-oauth2-client","spring-boot-starter-social"],
      answer: 2,
      explanation: "spring-boot-starter-oauth2-client provides the OAuth2 login support. The resource-server starter is for APIs that validate tokens issued by an authorization server."
    },
    {
      type: "coding", id: "sb-oauth-q3",
      question: "Write a controller endpoint /api/me that returns the current user's name and email using @AuthenticationPrincipal OAuth2User.",
      starterCode: `@RestController
public class ProfileController {
    // GET /api/me
    // Return map with name and email from OAuth2 principal
}`,
      sampleSolution: `@RestController
public class ProfileController {

    @GetMapping("/api/me")
    public ResponseEntity<Map<String, Object>> getMe(
            @AuthenticationPrincipal OAuth2User principal) {
        if (principal == null) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(Map.of(
            "name",  principal.getAttribute("name"),
            "email", principal.getAttribute("email")
        ));
    }
}`
    }
  ]
};

/* ── Phase 6 — Microservices ────────────────────────────────────── */
const TOPIC_MICROSERVICES = {
  id: "microservices",
  title: "Microservices Architecture",
  courseId: "spring-boot",
  section: "phase6",
  prev: "oauth2",
  next: "spring-cloud",
  introduction: `Microservices architecture decomposes a monolithic application into small, independently deployable services, each owning its domain and data. Each service runs in its own process, communicates over HTTP/messaging, and can be deployed, scaled, and updated independently. Spring Boot is the most popular framework for building microservices in Java.`,
  realWorldAnalogy: {
    title: "The Restaurant vs. Food Court Analogy",
    body: `A monolith is like a single restaurant where one kitchen handles everything — burgers, sushi, pizza. When the pizza oven breaks, the whole restaurant closes. Microservices is like a food court — each stall (service) specializes in one thing. If the pizza stall closes, you still get sushi. Each stall has its own staff (team), ingredients (database), and cash register (API).`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Microservices Principles",
      explanation: "Core principles: single responsibility, loose coupling, independent deployment, decentralized data.",
      code: `// Monolith vs Microservices decomposition example:

// Monolith: everything in one Spring Boot app
// - UserController, ProductController, OrderController
// - Single database with all tables
// - Deploy everything together

// Microservices decomposition:
// user-service    → port 8081 → users DB
// product-service → port 8082 → products DB
// order-service   → port 8083 → orders DB
// api-gateway     → port 8080 → routes to all services

// Each service is its own Spring Boot app with its own:
// - pom.xml (dependencies)
// - application.properties
// - Docker container`
    },
    {
      step: 2,
      title: "Service Structure",
      explanation: "Each microservice follows the same layered structure but stays within its bounded context.",
      code: `// user-service/
// src/main/java/com/example/userservice/
// ├── UserServiceApplication.java
// ├── controller/UserController.java
// ├── service/UserService.java
// ├── repository/UserRepository.java
// ├── model/User.java
// └── dto/UserDTO.java

@SpringBootApplication
public class UserServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(UserServiceApplication.class, args);
    }
}

// application.properties
// server.port=8081
// spring.application.name=user-service`
    },
    {
      step: 3,
      title: "API Gateway Pattern",
      explanation: "A single entry point that routes client requests to the appropriate microservice.",
      code: `// Spring Cloud Gateway — application.yml
spring:
  cloud:
    gateway:
      routes:
        - id: user-service
          uri: lb://USER-SERVICE
          predicates:
            - Path=/api/users/**
        - id: product-service
          uri: lb://PRODUCT-SERVICE
          predicates:
            - Path=/api/products/**
        - id: order-service
          uri: lb://ORDER-SERVICE
          predicates:
            - Path=/api/orders/**

// Benefits: SSL termination, rate limiting, auth, logging at one place`
    }
  ],
  keyTakeaways: [
    "Each microservice owns a single business domain and its data",
    "Services communicate via HTTP REST or asynchronous messaging",
    "API Gateway is the single entry point for all client requests",
    "Independent deployment means one service change doesn't redeploy everything",
    "Challenges: distributed transactions, network latency, service discovery"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-ms-q1",
      question: "What is the 'database per service' pattern in microservices?",
      options: [
        "All services share one large database",
        "Each service has its own dedicated database",
        "Services use only in-memory databases",
        "A single read-only replica shared across services"
      ],
      answer: 1,
      explanation: "Database per service ensures loose coupling — each service controls its own schema and data. Services cannot directly query each other's databases; they communicate via APIs."
    },
    {
      type: "mcq", id: "sb-ms-q2",
      question: "What problem does an API Gateway solve in microservices?",
      options: [
        "Keeps all services in one process",
        "Provides a single entry point, handling routing, auth, and rate limiting",
        "Replaces the need for service discovery",
        "Merges all microservice databases into one"
      ],
      answer: 1,
      explanation: "Without a gateway, clients need to know the address of every service. The gateway provides one URL, routes requests internally, and can handle cross-cutting concerns like authentication and rate limiting."
    },
    {
      type: "coding", id: "sb-ms-q3",
      question: "Write a Spring Boot main class for a 'product-service' microservice that runs on port 8082.",
      starterCode: `// Create ProductServiceApplication.java
// Configure it to run on port 8082
// Set spring.application.name to product-service`,
      sampleSolution: `@SpringBootApplication
public class ProductServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(ProductServiceApplication.class, args);
    }
}

// src/main/resources/application.properties:
// server.port=8082
// spring.application.name=product-service`
    }
  ]
};

const TOPIC_SPRING_CLOUD = {
  id: "spring-cloud",
  title: "Spring Cloud — Eureka & Gateway",
  courseId: "spring-boot",
  section: "phase6",
  prev: "microservices",
  next: "inter-service",
  introduction: `Spring Cloud provides tools for common microservices patterns: service discovery (Eureka), API gateway (Spring Cloud Gateway), centralized config (Config Server), and circuit breaking (Resilience4j). These tools solve the hard distributed systems problems so you can focus on business logic.`,
  realWorldAnalogy: {
    title: "The Phone Directory Analogy",
    body: `Eureka is like a phone directory for microservices. Instead of hardcoding IP addresses (which change when containers restart), each service registers itself with Eureka on startup. When Order Service needs to call User Service, it asks Eureka for the current address. The Gateway is the receptionist — clients call one number and the receptionist routes them to the right department.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Eureka Server",
      explanation: "Service registry where all microservices register themselves.",
      code: `// pom.xml: spring-cloud-starter-netflix-eureka-server

@SpringBootApplication
@EnableEurekaServer
public class EurekaServerApp {
    public static void main(String[] args) {
        SpringApplication.run(EurekaServerApp.class, args);
    }
}

// application.properties:
// server.port=8761
// eureka.client.register-with-eureka=false
// eureka.client.fetch-registry=false`
    },
    {
      step: 2,
      title: "Eureka Client (each microservice)",
      explanation: "Each service registers with Eureka and can discover other services by name.",
      code: `// pom.xml: spring-cloud-starter-netflix-eureka-client

// application.properties:
// spring.application.name=user-service
// eureka.client.service-url.defaultZone=http://localhost:8761/eureka/

// Spring Boot auto-registers — no extra code needed!
// Other services discover via: http://USER-SERVICE/api/users
// (Eureka resolves USER-SERVICE to actual host:port)`
    },
    {
      step: 3,
      title: "Spring Cloud Gateway",
      explanation: "Route requests to microservices with filters for auth, rate limiting, and logging.",
      code: `// pom.xml: spring-cloud-starter-gateway

// application.yml
spring:
  cloud:
    gateway:
      routes:
        - id: user-service
          uri: lb://USER-SERVICE    # lb = load-balanced via Eureka
          predicates:
            - Path=/api/users/**
          filters:
            - StripPrefix=0
            - AddRequestHeader=X-Gateway, true
        - id: product-service
          uri: lb://PRODUCT-SERVICE
          predicates:
            - Path=/api/products/**`
    }
  ],
  keyTakeaways: [
    "Eureka Server is a service registry — services register and discover each other",
    "@EnableEurekaServer on main class sets up the registry server",
    "Eureka Client auto-registers your service on startup",
    "Spring Cloud Gateway routes traffic with lb:// for load-balanced Eureka-resolved URIs",
    "Config Server centralizes application.properties for all microservices"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-sc-q1",
      question: "What port does Eureka Server run on by default?",
      options: ["8080","8443","8761","9090"],
      answer: 2,
      explanation: "Eureka Server conventionally runs on port 8761. The default Eureka dashboard is at http://localhost:8761."
    },
    {
      type: "mcq", id: "sb-sc-q2",
      question: "In Spring Cloud Gateway, what does 'lb://USER-SERVICE' mean?",
      options: [
        "Load-balance across all USER-SERVICE instances registered in Eureka",
        "Connect to a local binary named USER-SERVICE",
        "Use a literal hostname 'USER-SERVICE'",
        "Load from a configuration file USER-SERVICE.yml"
      ],
      answer: 0,
      explanation: "'lb://' prefix tells the gateway to use the load-balanced discovery client. It resolves USER-SERVICE by asking Eureka for its current instances and distributes traffic across them."
    },
    {
      type: "coding", id: "sb-sc-q3",
      question: "Write the application.properties for a microservice named 'order-service' to register with a Eureka server at localhost:8761.",
      starterCode: `# application.properties for order-service
# TODO: set application name
# TODO: configure Eureka server URL`,
      sampleSolution: `server.port=8083
spring.application.name=order-service
eureka.client.service-url.defaultZone=http://localhost:8761/eureka/
eureka.instance.prefer-ip-address=true`
    }
  ]
};

const TOPIC_INTER_SERVICE = {
  id: "inter-service",
  title: "Inter-Service Communication",
  courseId: "spring-boot",
  section: "phase6",
  prev: "spring-cloud",
  next: "kafka-spring",
  introduction: `Microservices need to communicate. Synchronous communication uses HTTP (RestTemplate, WebClient, or OpenFeign). Asynchronous communication uses messaging (Kafka, RabbitMQ). OpenFeign is the most elegant approach — write a Java interface and Spring generates the HTTP client implementation.`,
  realWorldAnalogy: {
    title: "The Office Memo vs. Phone Call Analogy",
    body: `Synchronous communication (Feign/REST) is like a phone call — you wait for the other person to answer and respond. Asynchronous messaging (Kafka) is like sending a memo — you drop it in the inbox and continue your work. The recipient reads it when ready. Phone calls are simpler but block you; memos are more resilient but require thinking about eventual consistency.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "OpenFeign Client",
      explanation: "Declare an interface annotated with @FeignClient and Spring generates the HTTP implementation.",
      code: `// pom.xml: spring-cloud-starter-openfeign

@SpringBootApplication
@EnableFeignClients
public class OrderServiceApp { ... }

// Feign interface — Spring implements this automatically
@FeignClient(name = "user-service", fallback = UserClientFallback.class)
public interface UserClient {

    @GetMapping("/api/users/{id}")
    UserDTO getUserById(@PathVariable Long id);

    @GetMapping("/api/users")
    List<UserDTO> getAllUsers();
}

// Usage in service
@Service
public class OrderService {
    @Autowired private UserClient userClient;

    public OrderDTO createOrder(Long userId, ...) {
        UserDTO user = userClient.getUserById(userId); // calls user-service via Eureka
        ...
    }
}`
    },
    {
      step: 2,
      title: "Circuit Breaker with Resilience4j",
      explanation: "Prevent cascade failures when a service is down using circuit breakers.",
      code: `// application.properties
// resilience4j.circuitbreaker.instances.user-service.failure-rate-threshold=50
// resilience4j.circuitbreaker.instances.user-service.wait-duration-in-open-state=10s

@Service
public class OrderService {

    @Autowired private UserClient userClient;

    @CircuitBreaker(name = "user-service", fallbackMethod = "userFallback")
    @Retry(name = "user-service")
    public UserDTO getUser(Long id) {
        return userClient.getUserById(id);
    }

    public UserDTO userFallback(Long id, Exception e) {
        return new UserDTO(id, "Unknown User", "N/A");
    }
}`
    }
  ],
  keyTakeaways: [
    "OpenFeign generates HTTP client code from annotated interfaces",
    "@EnableFeignClients on main class activates Feign scanning",
    "Circuit breaker prevents cascade failures when a downstream service is down",
    "Resilience4j provides circuit breaker, retry, rate limiter for Spring Boot",
    "Prefer async messaging (Kafka) for operations that don't need immediate response"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-is-q1",
      question: "What does @FeignClient(name = 'product-service') do?",
      options: [
        "Creates a REST controller named product-service",
        "Declares an HTTP client that calls the 'product-service' registered in Eureka",
        "Registers this service as product-service in Eureka",
        "Creates a message consumer for product-service"
      ],
      answer: 1,
      explanation: "Feign generates an HTTP client implementation that routes calls to the 'product-service' instances discovered through Eureka (or direct URL if name not in registry)."
    },
    {
      type: "mcq", id: "sb-is-q2",
      question: "What does a circuit breaker do when the failure rate exceeds the threshold?",
      options: [
        "Retries the request indefinitely",
        "Opens the circuit and calls the fallback method instead of the failing service",
        "Restarts the failing service",
        "Redirects to a different microservice"
      ],
      answer: 1,
      explanation: "When failures exceed the threshold, the circuit 'opens' — subsequent calls go directly to the fallback without even attempting the remote call. After a wait period, it transitions to 'half-open' to test recovery."
    },
    {
      type: "coding", id: "sb-is-q3",
      question: "Write a Feign client interface for product-service that has a method to get a product by ID (GET /api/products/{id}) returning a ProductDTO.",
      starterCode: `// ProductClient.java
// Annotate as Feign client targeting 'product-service'
// Add method: getProductById(Long id)`,
      sampleSolution: `@FeignClient(name = "product-service")
public interface ProductClient {

    @GetMapping("/api/products/{id}")
    ProductDTO getProductById(@PathVariable("id") Long id);
}`
    }
  ]
};

/* ── Phase 7 — Messaging ────────────────────────────────────────── */
const TOPIC_KAFKA_SPRING = {
  id: "kafka-spring",
  title: "Apache Kafka Integration",
  courseId: "spring-boot",
  section: "phase7",
  prev: "inter-service",
  next: "rabbitmq",
  introduction: `Apache Kafka is a distributed event streaming platform. In Spring Boot, you produce events to Kafka topics using KafkaTemplate and consume them with @KafkaListener. It's ideal for microservice communication where you need high throughput, message replay, and decoupled producers/consumers.`,
  realWorldAnalogy: {
    title: "The News Broadcast Analogy",
    body: `Kafka is like a news broadcast system. When something happens (order placed), the news anchor (producer) broadcasts it on a channel (topic). Anyone who subscribed to that channel (consumer) receives the news. The broadcast is recorded (persisted on disk), so late subscribers can replay missed news. Multiple news organizations can subscribe to the same feed independently.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Kafka Configuration",
      explanation: "Configure producer and consumer properties in application.properties.",
      code: `# application.properties
spring.kafka.bootstrap-servers=localhost:9092
spring.kafka.consumer.group-id=order-group
spring.kafka.consumer.auto-offset-reset=earliest
spring.kafka.consumer.key-deserializer=org.apache.kafka.common.serialization.StringDeserializer
spring.kafka.consumer.value-deserializer=org.springframework.kafka.support.serializer.JsonDeserializer
spring.kafka.consumer.properties.spring.json.trusted.packages=com.example.events
spring.kafka.producer.key-serializer=org.apache.kafka.common.serialization.StringSerializer
spring.kafka.producer.value-serializer=org.springframework.kafka.support.serializer.JsonSerializer`
    },
    {
      step: 2,
      title: "Kafka Producer",
      explanation: "Use KafkaTemplate to send events to a Kafka topic.",
      code: `@Service
public class OrderEventProducer {

    @Autowired
    private KafkaTemplate<String, OrderEvent> kafkaTemplate;

    private static final String TOPIC = "order-events";

    public void sendOrderCreated(Order order) {
        OrderEvent event = new OrderEvent(
            order.getId(), "ORDER_CREATED", order.getUserId(),
            order.getTotalAmount(), Instant.now()
        );
        kafkaTemplate.send(TOPIC, String.valueOf(order.getId()), event)
            .whenComplete((result, ex) -> {
                if (ex != null) log.error("Failed to send event", ex);
                else log.info("Sent event to partition {}", result.getRecordMetadata().partition());
            });
    }
}`
    },
    {
      step: 3,
      title: "Kafka Consumer",
      explanation: "Use @KafkaListener to consume messages from a topic.",
      code: `@Component
public class OrderEventConsumer {

    @KafkaListener(topics = "order-events", groupId = "notification-group")
    public void handleOrderEvent(OrderEvent event,
            @Header(KafkaHeaders.RECEIVED_TOPIC) String topic,
            @Header(KafkaHeaders.RECEIVED_PARTITION) int partition) {

        log.info("Received {} from topic={} partition={}", event.getType(), topic, partition);

        switch (event.getType()) {
            case "ORDER_CREATED" -> sendConfirmationEmail(event.getUserId());
            case "ORDER_SHIPPED" -> sendShippingNotification(event.getUserId());
        }
    }

    private void sendConfirmationEmail(Long userId) { ... }
    private void sendShippingNotification(Long userId) { ... }
}`
    }
  ],
  keyTakeaways: [
    "Kafka persists messages on disk — consumers can replay past events",
    "KafkaTemplate sends messages; @KafkaListener receives them",
    "Consumer groups allow multiple instances to share the load of a topic",
    "JsonSerializer/Deserializer handle Java object serialization automatically",
    "Kafka is ideal for high-throughput event streaming between microservices"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-kafka-q1",
      question: "What is a Kafka consumer group?",
      options: [
        "A group of Kafka brokers in a cluster",
        "Multiple consumer instances sharing the work of consuming a topic's partitions",
        "A group of topics related to one domain",
        "The admin group that manages Kafka configuration"
      ],
      answer: 1,
      explanation: "Consumer group is a set of consumers cooperating to consume a topic. Each partition is consumed by exactly one consumer in the group, enabling parallel processing and horizontal scaling."
    },
    {
      type: "mcq", id: "sb-kafka-q2",
      question: "What does auto-offset-reset=earliest mean?",
      options: [
        "Start consuming from the latest (newest) message",
        "Start consuming from the earliest (oldest) message when no committed offset exists",
        "Automatically reset offsets every hour",
        "Delete all messages after consumption"
      ],
      answer: 1,
      explanation: "When earliest, a new consumer group with no committed offset starts reading from the beginning of the topic. 'latest' would start from messages produced after joining."
    },
    {
      type: "coding", id: "sb-kafka-q3",
      question: "Write a KafkaListener that listens to the 'payment-events' topic in group 'payment-processor' and logs the received PaymentEvent's orderId and amount.",
      starterCode: `@Component
public class PaymentEventConsumer {
    // Listen to payment-events topic
    // Log orderId and amount from PaymentEvent
}`,
      sampleSolution: `@Component
@Slf4j
public class PaymentEventConsumer {

    @KafkaListener(topics = "payment-events", groupId = "payment-processor")
    public void handlePaymentEvent(PaymentEvent event) {
        log.info("Payment received - orderId: {}, amount: {}",
            event.getOrderId(), event.getAmount());
    }
}`
    }
  ]
};

const TOPIC_RABBITMQ = {
  id: "rabbitmq",
  title: "RabbitMQ",
  courseId: "spring-boot",
  section: "phase7",
  prev: "kafka-spring",
  next: "webflux",
  introduction: `RabbitMQ is a message broker implementing the AMQP protocol. Unlike Kafka's topic-based streaming, RabbitMQ uses exchanges and queues with flexible routing. Spring AMQP (via spring-boot-starter-amqp) makes it easy to send and receive messages with simple configuration and annotations.`,
  realWorldAnalogy: {
    title: "The Post Office Analogy",
    body: `RabbitMQ is like a post office. The exchange is the sorting center that receives all packages (messages). Based on routing rules, it forwards packages to specific mailboxes (queues). Direct exchange routes to one queue like sending a letter to a specific address. Fanout exchange broadcasts to all queues like a bulk flyer drop. Topic exchange routes based on patterns like routing by zip code.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "RabbitMQ Configuration",
      explanation: "Declare exchanges, queues, and bindings as Spring beans.",
      code: `// application.properties
spring.rabbitmq.host=localhost
spring.rabbitmq.port=5672
spring.rabbitmq.username=guest
spring.rabbitmq.password=guest

@Configuration
public class RabbitMQConfig {

    public static final String QUEUE    = "order-queue";
    public static final String EXCHANGE = "order-exchange";
    public static final String ROUTING_KEY = "order.created";

    @Bean Queue orderQueue() { return new Queue(QUEUE, true); }

    @Bean DirectExchange orderExchange() { return new DirectExchange(EXCHANGE); }

    @Bean Binding binding() {
        return BindingBuilder.bind(orderQueue())
            .to(orderExchange()).with(ROUTING_KEY);
    }
}`
    },
    {
      step: 2,
      title: "Sending Messages",
      explanation: "Use RabbitTemplate to send messages to an exchange with a routing key.",
      code: `@Service
public class OrderMessageSender {

    @Autowired private RabbitTemplate rabbitTemplate;

    public void sendOrderCreated(Order order) {
        rabbitTemplate.convertAndSend(
            RabbitMQConfig.EXCHANGE,
            RabbitMQConfig.ROUTING_KEY,
            order
        );
        log.info("Sent order {} to exchange", order.getId());
    }
}`
    },
    {
      step: 3,
      title: "Receiving Messages",
      explanation: "Use @RabbitListener to consume messages from a queue.",
      code: `@Component
@Slf4j
public class OrderMessageConsumer {

    @RabbitListener(queues = RabbitMQConfig.QUEUE)
    public void handleOrder(Order order) {
        log.info("Processing order: {}", order.getId());
        // process the order...
    }
}`
    }
  ],
  keyTakeaways: [
    "RabbitMQ uses exchanges (routing) and queues (storage) — messages are not stored long-term by default",
    "RabbitTemplate sends messages; @RabbitListener receives them",
    "Direct exchange routes to the queue matching the exact routing key",
    "Fanout exchange broadcasts to all bound queues (routing key ignored)",
    "Kafka is better for high-throughput streaming; RabbitMQ for flexible routing patterns"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-rmq-q1",
      question: "What is the role of an Exchange in RabbitMQ?",
      options: [
        "Stores messages until consumers are ready",
        "Receives messages from producers and routes them to queues based on rules",
        "Authenticates producers before accepting messages",
        "Persists messages to disk"
      ],
      answer: 1,
      explanation: "Exchanges receive messages from producers and route them to queues based on the exchange type (direct, fanout, topic, headers) and binding rules. Queues store the messages."
    },
    {
      type: "mcq", id: "sb-rmq-q2",
      question: "Which exchange type sends messages to ALL bound queues regardless of routing key?",
      options: ["DirectExchange","TopicExchange","FanoutExchange","HeadersExchange"],
      answer: 2,
      explanation: "FanoutExchange broadcasts to all queues bound to it, ignoring the routing key. Useful for event broadcasting (e.g., cache invalidation across multiple services)."
    },
    {
      type: "coding", id: "sb-rmq-q3",
      question: "Write a @RabbitListener method that receives a String message from queue 'notification-queue' and prints it to the log.",
      starterCode: `@Component
public class NotificationConsumer {
    // Listen to notification-queue
    // Log the received message
}`,
      sampleSolution: `@Component
@Slf4j
public class NotificationConsumer {

    @RabbitListener(queues = "notification-queue")
    public void receiveNotification(String message) {
        log.info("Notification received: {}", message);
    }
}`
    }
  ]
};

/* ── Phase 8 — Reactive ─────────────────────────────────────────── */
const TOPIC_WEBFLUX = {
  id: "webflux",
  title: "Spring WebFlux — Reactive",
  courseId: "spring-boot",
  section: "phase8",
  prev: "rabbitmq",
  next: "testing",
  introduction: `Spring WebFlux is Spring's reactive web framework for building non-blocking, asynchronous applications. Instead of one thread per request, reactive uses event loops that handle thousands of concurrent connections with fewer threads. It uses Reactor's Mono (0-1 items) and Flux (0-N items) as its core types.`,
  realWorldAnalogy: {
    title: "The Waiter vs. Self-Service Analogy",
    body: `Traditional blocking is like a waiter who stands at your table waiting for your order, doing nothing else. Reactive is like a self-service restaurant — the waiter takes your order, gives you a buzzer, and immediately serves other customers. When your food is ready, the buzzer notifies you. One waiter can serve hundreds of tables because they're never blocked waiting.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Mono and Flux",
      explanation: "Mono represents 0 or 1 item; Flux represents 0 to N items — the core reactive types.",
      code: `// Mono — single value (like Optional or CompletableFuture)
Mono<User> userMono = Mono.just(new User("Alice"));
Mono<User> empty    = Mono.empty();
Mono<User> error    = Mono.error(new RuntimeException("Not found"));

// Flux — stream of values (like Stream but async + push-based)
Flux<Integer> numbers = Flux.just(1, 2, 3, 4, 5);
Flux<String> names    = Flux.fromIterable(List.of("Alice", "Bob", "Charlie"));
Flux<Long> timer      = Flux.interval(Duration.ofSeconds(1));  // infinite stream

// Transformations
Flux<String> upper = names.map(String::toUpperCase);
Flux<User> users   = Flux.fromIterable(ids).flatMap(id -> fetchUser(id));  // async`
      },
    {
      step: 2,
      title: "Reactive REST Controller",
      explanation: "Use @RestController with Mono/Flux return types instead of plain objects.",
      code: `@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired private ReactiveUserRepository repository;

    @GetMapping
    public Flux<User> getAllUsers() {
        return repository.findAll();          // returns Flux<User>
    }

    @GetMapping("/{id}")
    public Mono<ResponseEntity<User>> getUserById(@PathVariable String id) {
        return repository.findById(id)
            .map(ResponseEntity::ok)
            .defaultIfEmpty(ResponseEntity.notFound().build());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Mono<User> createUser(@RequestBody Mono<User> userMono) {
        return userMono.flatMap(repository::save);
    }
}`
    },
    {
      step: 3,
      title: "Reactive Repository (R2DBC / MongoDB)",
      explanation: "Use ReactiveMongoRepository or R2dbcRepository for fully reactive data access.",
      code: `// MongoDB reactive
public interface UserRepository extends ReactiveMongoRepository<User, String> {
    Flux<User> findByRole(String role);
    Mono<User> findByEmail(String email);
}

// application.properties (MongoDB)
// spring.data.mongodb.uri=mongodb://localhost:27017/userdb

// Service layer
@Service
public class UserService {
    @Autowired private UserRepository repository;

    public Flux<User> getAdmins() {
        return repository.findByRole("ADMIN")
            .filter(u -> u.isActive())
            .map(u -> { u.setPassword(null); return u; });
    }
}`
    }
  ],
  keyTakeaways: [
    "WebFlux is non-blocking — uses fewer threads to handle more concurrent connections",
    "Mono = 0 or 1 item, Flux = 0 to N items — never block these streams",
    "Use ReactiveMongoRepository or R2dbcRepository for fully reactive data access",
    "flatMap is used for async operations that return Mono/Flux; map for synchronous transforms",
    "Don't mix blocking calls (JDBC, Thread.sleep) inside reactive pipelines"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-wf-q1",
      question: "What is the difference between map() and flatMap() in Project Reactor?",
      options: [
        "map() is for Flux, flatMap() is for Mono",
        "map() transforms synchronously; flatMap() handles async operations returning Mono/Flux",
        "map() is faster; flatMap() is slower",
        "They are identical in WebFlux"
      ],
      answer: 1,
      explanation: "map() applies a synchronous function (String::toUpperCase). flatMap() applies a function that returns a reactive type (Mono/Flux) and subscribes to the inner publisher, enabling async operations like database calls."
    },
    {
      type: "mcq", id: "sb-wf-q2",
      question: "Which pom.xml dependency should you use for reactive Spring Boot instead of spring-boot-starter-web?",
      options: [
        "spring-boot-starter-webmvc",
        "spring-boot-starter-webflux",
        "spring-boot-starter-reactor",
        "spring-boot-starter-async"
      ],
      answer: 1,
      explanation: "spring-boot-starter-webflux pulls in Spring WebFlux with Reactor Netty as the default server. Do NOT include spring-boot-starter-web alongside it — they conflict."
    },
    {
      type: "coding", id: "sb-wf-q3",
      question: "Write a reactive GET /api/products endpoint that returns Flux<Product> from a ReactiveProductRepository.",
      starterCode: `@RestController
@RequestMapping("/api/products")
public class ProductController {
    // Inject ReactiveProductRepository
    // GET / returns all products reactively
}`,
      sampleSolution: `@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ReactiveProductRepository repository;

    @GetMapping
    public Flux<Product> getAllProducts() {
        return repository.findAll();
    }
}`
    }
  ]
};

/* ── Phase 9 — Testing ──────────────────────────────────────────── */
const TOPIC_TESTING_SB = {
  id: "testing",
  title: "Testing in Spring Boot",
  courseId: "spring-boot",
  section: "phase9",
  prev: "webflux",
  next: "docker",
  introduction: `Spring Boot provides first-class testing support via @SpringBootTest, @WebMvcTest, @DataJpaTest, and MockMvc. Tests range from unit tests (plain JUnit, Mockito) to integration tests (full application context) to slice tests (only the web layer or database layer). Good tests catch regressions before they reach production.`,
  realWorldAnalogy: {
    title: "The Building Inspection Analogy",
    body: `Unit tests are like inspecting each brick individually — quick, isolated, cheap. Integration tests are like testing each floor of the building — slower but catches cross-component issues. @SpringBootTest is like a full building inspection with all systems running — thorough but takes time. MockMvc is like testing the building's doors and locks without the plumbing.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Unit Testing with Mockito",
      explanation: "Test service logic in isolation by mocking dependencies.",
      code: `@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserService userService;

    @Test
    void getUserById_whenUserExists_returnsUser() {
        User mockUser = new User(1L, "Alice", "alice@example.com");
        when(userRepository.findById(1L)).thenReturn(Optional.of(mockUser));

        User result = userService.getUserById(1L);

        assertThat(result.getName()).isEqualTo("Alice");
        verify(userRepository, times(1)).findById(1L);
    }

    @Test
    void getUserById_whenNotFound_throwsException() {
        when(userRepository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(UserNotFoundException.class, () -> userService.getUserById(99L));
    }
}`
    },
    {
      step: 2,
      title: "Controller Testing with @WebMvcTest",
      explanation: "Test only the web layer (controllers) without starting the full Spring context.",
      code: `@WebMvcTest(UserController.class)
class UserControllerTest {

    @Autowired private MockMvc mockMvc;
    @MockBean  private UserService userService;
    @Autowired private ObjectMapper objectMapper;

    @Test
    void getUser_returnsUser() throws Exception {
        UserDTO dto = new UserDTO(1L, "Alice", "alice@example.com");
        when(userService.getUserById(1L)).thenReturn(dto);

        mockMvc.perform(get("/api/users/1")
                .accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.name").value("Alice"))
            .andExpect(jsonPath("$.email").value("alice@example.com"));
    }

    @Test
    void createUser_withValidBody_returns201() throws Exception {
        UserDTO dto = new UserDTO(null, "Bob", "bob@example.com");
        when(userService.createUser(any())).thenReturn(new UserDTO(2L, "Bob", "bob@example.com"));

        mockMvc.perform(post("/api/users")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(dto)))
            .andExpect(status().isCreated());
    }
}`
    },
    {
      step: 3,
      title: "Repository Testing with @DataJpaTest",
      explanation: "Test only the persistence layer using an in-memory H2 database.",
      code: `@DataJpaTest
class UserRepositoryTest {

    @Autowired private TestEntityManager entityManager;
    @Autowired private UserRepository userRepository;

    @Test
    void findByEmail_returnsUser() {
        User user = new User(null, "Alice", "alice@example.com");
        entityManager.persistAndFlush(user);

        Optional<User> found = userRepository.findByEmail("alice@example.com");

        assertThat(found).isPresent();
        assertThat(found.get().getName()).isEqualTo("Alice");
    }

    @Test
    void save_persistsUser() {
        User saved = userRepository.save(new User(null, "Bob", "bob@example.com"));
        assertThat(saved.getId()).isNotNull();
    }
}`
    }
  ],
  keyTakeaways: [
    "@WebMvcTest loads only the web layer (controllers) — fast and focused",
    "@DataJpaTest loads only JPA repositories with an H2 in-memory database",
    "@SpringBootTest loads the full application context — use for integration tests",
    "@MockBean replaces a real bean with a Mockito mock in the Spring context",
    "MockMvc lets you test HTTP endpoints without starting a real server"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-test-q1",
      question: "Which annotation loads only the web layer for testing controllers?",
      options: ["@SpringBootTest","@DataJpaTest","@WebMvcTest","@ContextConfiguration"],
      answer: 2,
      explanation: "@WebMvcTest loads only the MVC components (controllers, filters, ControllerAdvice) without loading the full application context. You mock service dependencies with @MockBean."
    },
    {
      type: "mcq", id: "sb-test-q2",
      question: "What is the difference between @Mock and @MockBean?",
      options: [
        "@Mock is for Mockito-only tests; @MockBean replaces a bean in the Spring context",
        "@Mock is slower; @MockBean is faster",
        "@MockBean is for unit tests; @Mock is for integration tests",
        "They are identical"
      ],
      answer: 0,
      explanation: "@Mock (Mockito) creates a mock outside Spring context. @MockBean (Spring Boot Test) creates a Mockito mock AND registers it as a bean in the Spring ApplicationContext, replacing any existing bean of the same type."
    },
    {
      type: "coding", id: "sb-test-q3",
      question: "Write a @WebMvcTest for a DELETE /api/users/{id} endpoint that should return 204 No Content.",
      starterCode: `@WebMvcTest(UserController.class)
class UserControllerDeleteTest {
    @Autowired private MockMvc mockMvc;
    @MockBean  private UserService userService;

    @Test
    void deleteUser_returns204() throws Exception {
        // TODO: perform DELETE, verify 204
    }
}`,
      sampleSolution: `@WebMvcTest(UserController.class)
class UserControllerDeleteTest {
    @Autowired private MockMvc mockMvc;
    @MockBean  private UserService userService;

    @Test
    void deleteUser_returns204() throws Exception {
        doNothing().when(userService).deleteUser(1L);

        mockMvc.perform(delete("/api/users/1"))
            .andExpect(status().isNoContent());

        verify(userService, times(1)).deleteUser(1L);
    }
}`
    }
  ]
};

/* ── Phase 10 — DevOps ──────────────────────────────────────────── */
const TOPIC_DOCKER = {
  id: "docker",
  title: "Docker for Spring Boot",
  courseId: "spring-boot",
  section: "phase10",
  prev: "testing",
  next: "kubernetes",
  introduction: `Docker packages your Spring Boot application and all its dependencies into a portable container image. The same image runs identically on your laptop, CI server, and production cloud. Spring Boot 2.3+ includes built-in support for creating optimized Docker images using layered JARs and Cloud Native Buildpacks.`,
  realWorldAnalogy: {
    title: "The Shipping Container Analogy",
    body: `Before shipping containers, loading cargo onto ships was chaotic — every package was different. Containers standardized everything: the same container fits any ship, train, or truck. Docker does the same for software — your app and all its dependencies are packed into a standard container that runs identically on any host, eliminating the "works on my machine" problem.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Writing a Dockerfile",
      explanation: "Create a multi-stage Dockerfile to build and package the Spring Boot JAR.",
      code: `# Dockerfile (multi-stage — keeps the final image small)
FROM eclipse-temurin:21-jdk AS builder
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# Final image — only JRE needed
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]`
    },
    {
      step: 2,
      title: "Layered JARs for Faster Builds",
      explanation: "Spring Boot's layered JAR separates dependencies from app code, making Docker layer caching effective.",
      code: `# pom.xml — already default in Spring Boot 2.3+
# <layers><enabled>true</enabled></layers> in spring-boot-maven-plugin

# Optimized Dockerfile using layers
FROM eclipse-temurin:21-jre AS layers
WORKDIR /app
COPY target/*.jar app.jar
RUN java -Djarmode=layertools -jar app.jar extract

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=layers /app/dependencies/ ./
COPY --from=layers /app/spring-boot-loader/ ./
COPY --from=layers /app/snapshot-dependencies/ ./
COPY --from=layers /app/application/ ./
ENTRYPOINT ["java", "org.springframework.boot.loader.JarLauncher"]`
    },
    {
      step: 3,
      title: "Docker Compose",
      explanation: "Run Spring Boot with its dependencies (MySQL, Redis) using docker-compose.yml.",
      code: `# docker-compose.yml
services:
  app:
    build: .
    ports:
      - "8080:8080"
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://db:3306/myapp
      SPRING_DATASOURCE_USERNAME: root
      SPRING_DATASOURCE_PASSWORD: secret
    depends_on:
      - db

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: secret
      MYSQL_DATABASE: myapp
    volumes:
      - db-data:/var/lib/mysql

volumes:
  db-data:`
    }
  ],
  keyTakeaways: [
    "Multi-stage Dockerfile: build stage uses JDK, final stage uses smaller JRE",
    "Layered JARs split dependencies from app code for efficient Docker cache reuse",
    "docker-compose.yml orchestrates the app + its database/cache dependencies",
    "EXPOSE documents the port; docker run -p 8080:8080 actually publishes it",
    "Spring Boot Buildpacks (mvn spring-boot:build-image) create OCI images without a Dockerfile"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-docker-q1",
      question: "Why use a multi-stage Dockerfile for Spring Boot?",
      options: [
        "To run multiple apps in one container",
        "To keep the final image small by not including the JDK build tools",
        "To run build and tests in parallel",
        "Multi-stage is required for Spring Boot"
      ],
      answer: 1,
      explanation: "The build stage uses a full JDK (~400MB). The final stage copies only the JAR into a JRE image (~200MB). This reduces image size, attack surface, and pull times."
    },
    {
      type: "mcq", id: "sb-docker-q2",
      question: "What does 'depends_on' do in docker-compose.yml?",
      options: [
        "Waits until the dependency service is fully healthy before starting",
        "Starts services in order (but doesn't wait for health)",
        "Shares network between services",
        "Copies files between containers"
      ],
      answer: 1,
      explanation: "depends_on starts services in dependency order but only waits for the container to start — not for the app inside to be ready. Use healthcheck with condition: service_healthy for true readiness waiting."
    },
    {
      type: "coding", id: "sb-docker-q3",
      question: "Write a simple Dockerfile for a Spring Boot app JAR named 'myapp.jar' using JRE 21, exposing port 8080.",
      starterCode: `# Dockerfile
# Base image: eclipse-temurin:21-jre
# Copy myapp.jar
# Expose 8080
# Set entrypoint`,
      sampleSolution: `FROM eclipse-temurin:21-jre
WORKDIR /app
COPY myapp.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]`
    }
  ]
};

const TOPIC_KUBERNETES_SB = {
  id: "kubernetes",
  title: "Kubernetes Deployment",
  courseId: "spring-boot",
  section: "phase10",
  prev: "docker",
  next: "cicd",
  introduction: `Kubernetes (K8s) is the industry standard for deploying, scaling, and managing containerized applications. A Spring Boot app in Kubernetes runs as Pods managed by Deployments, exposed via Services, and configured via ConfigMaps and Secrets. Kubernetes handles restarts, load balancing, and rolling updates automatically.`,
  realWorldAnalogy: {
    title: "The Hotel Manager Analogy",
    body: `Kubernetes is like a hotel manager for your containers. You tell the manager "I need 3 rooms of type A available at all times" (Deployment replicas). If a guest leaves (Pod crashes), the manager immediately books a replacement. When demand spikes, you say "now I need 10 rooms" (scale). The manager handles all the logistics — room assignment, check-in, and turnover.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Deployment YAML",
      explanation: "Define how many pod replicas to run and which container image to use.",
      code: `# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: user-service
spec:
  replicas: 3
  selector:
    matchLabels:
      app: user-service
  template:
    metadata:
      labels:
        app: user-service
    spec:
      containers:
        - name: user-service
          image: myregistry/user-service:1.0.0
          ports:
            - containerPort: 8080
          env:
            - name: SPRING_PROFILES_ACTIVE
              value: "prod"
            - name: DB_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: db-secret
                  key: password`
    },
    {
      step: 2,
      title: "Service YAML",
      explanation: "Expose the pods internally (ClusterIP) or externally (LoadBalancer/NodePort).",
      code: `# service.yaml
apiVersion: v1
kind: Service
metadata:
  name: user-service
spec:
  selector:
    app: user-service
  ports:
    - protocol: TCP
      port: 80
      targetPort: 8080
  type: ClusterIP   # use LoadBalancer for external access

# Apply both files:
# kubectl apply -f deployment.yaml
# kubectl apply -f service.yaml
# kubectl get pods
# kubectl logs -f deployment/user-service`
    },
    {
      step: 3,
      title: "ConfigMap and Secrets",
      explanation: "Externalize Spring Boot configuration using Kubernetes ConfigMaps and Secrets.",
      code: `# configmap.yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: user-service-config
data:
  application.properties: |
    server.port=8080
    spring.datasource.url=jdbc:mysql://mysql-service:3306/userdb
    logging.level.com.example=INFO

# secret.yaml
apiVersion: v1
kind: Secret
metadata:
  name: db-secret
type: Opaque
data:
  password: c2VjcmV0MTIz   # base64 encoded "secret123"

# Mount in deployment:
# volumeMounts:
#   - mountPath: /config
#     name: config-volume
# volumes:
#   - name: config-volume
#     configMap:
#       name: user-service-config`
    }
  ],
  keyTakeaways: [
    "Deployment manages pod replicas — Kubernetes restarts crashed pods automatically",
    "Service provides stable DNS/IP for pods (pods are ephemeral with changing IPs)",
    "ConfigMap stores non-sensitive config; Secret stores sensitive data (base64 encoded)",
    "kubectl apply -f applies YAML files; kubectl get pods shows pod status",
    "Rolling updates: Kubernetes gradually replaces old pods with new ones (zero downtime)"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-k8s-q1",
      question: "What does a Kubernetes Service do for Spring Boot pods?",
      options: [
        "Builds and tests the application",
        "Provides a stable DNS name and load balances requests across all matching pods",
        "Stores environment variables for pods",
        "Pulls the Docker image from a registry"
      ],
      answer: 1,
      explanation: "Pods are ephemeral and change IP addresses. A Service provides a stable name (e.g., 'user-service') and automatically load balances requests across all pods with the matching label selector."
    },
    {
      type: "mcq", id: "sb-k8s-q2",
      question: "How do you update an existing deployment to use a new image version?",
      options: [
        "Delete the deployment and recreate it",
        "kubectl set image deployment/user-service user-service=myregistry/user-service:2.0.0",
        "Manually update each pod",
        "Restart the Kubernetes cluster"
      ],
      answer: 1,
      explanation: "kubectl set image performs a rolling update — it gradually replaces old pods with new ones, ensuring zero downtime. You can also update the image in YAML and run kubectl apply -f."
    },
    {
      type: "coding", id: "sb-k8s-q3",
      question: "Write a minimal Kubernetes Service YAML that exposes pods labeled 'app: order-service' on port 8080, accessible within the cluster on port 80.",
      starterCode: `# service.yaml for order-service
# type: ClusterIP
# selector: app=order-service
# port 80 -> targetPort 8080`,
      sampleSolution: `apiVersion: v1
kind: Service
metadata:
  name: order-service
spec:
  selector:
    app: order-service
  ports:
    - port: 80
      targetPort: 8080
  type: ClusterIP`
    }
  ]
};

const TOPIC_CICD = {
  id: "cicd",
  title: "CI/CD — Jenkins & GitHub Actions",
  courseId: "spring-boot",
  section: "phase10",
  prev: "kubernetes",
  next: "cloud",
  introduction: `CI/CD (Continuous Integration / Continuous Delivery) automates building, testing, and deploying your Spring Boot application on every code push. GitHub Actions is the most accessible — define a workflow YAML and GitHub runs it on their servers. Jenkins offers more control for on-premise pipelines. Both integrate naturally with Maven/Gradle and Docker.`,
  realWorldAnalogy: {
    title: "The Car Assembly Line Analogy",
    body: `Manual deployment is like hand-building a car — slow, error-prone, and inconsistent. CI/CD is an automated assembly line: every time a part arrives (code push), the line runs the same quality checks (tests), applies the same assembly steps (build + Docker), and delivers a finished car (deployed app) consistently. The line runs 24/7 without human error.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "GitHub Actions Workflow",
      explanation: "Define a workflow that builds, tests, and packages your Spring Boot app on every push.",
      code: `# .github/workflows/ci.yml
name: Spring Boot CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Set up JDK 21
        uses: actions/setup-java@v4
        with:
          java-version: '21'
          distribution: 'temurin'
          cache: maven

      - name: Build and Test
        run: mvn clean verify

      - name: Build Docker Image
        run: docker build -t myapp:\${{ github.sha }} .`
    },
    {
      step: 2,
      title: "Deploy to Kubernetes via GitHub Actions",
      explanation: "Push image to registry and update Kubernetes deployment in a CD step.",
      code: `      - name: Login to Docker Hub
        uses: docker/login-action@v3
        with:
          username: \${{ secrets.DOCKERHUB_USERNAME }}
          password: \${{ secrets.DOCKERHUB_TOKEN }}

      - name: Push Image
        run: |
          docker tag myapp:\${{ github.sha }} myuser/myapp:latest
          docker push myuser/myapp:latest

      - name: Deploy to K8s
        uses: azure/k8s-deploy@v4
        with:
          manifests: k8s/deployment.yaml
          images: myuser/myapp:latest`
    }
  ],
  keyTakeaways: [
    "GitHub Actions workflows live in .github/workflows/*.yml and run on GitHub's servers",
    "on: push triggers the workflow on every push to specified branches",
    "Secrets (DOCKERHUB_TOKEN, K8S credentials) are stored in GitHub repository settings",
    "mvn clean verify runs tests; mvn clean package -DskipTests skips them for speed",
    "Cache Maven dependencies with actions/setup-java cache: maven to speed up builds"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-cicd-q1",
      question: "Where do you store sensitive credentials (API keys) for GitHub Actions?",
      options: [
        "In the workflow YAML file directly",
        "In a .env file committed to the repository",
        "In GitHub repository Settings > Secrets and variables",
        "In the application.properties file"
      ],
      answer: 2,
      explanation: "GitHub repository Secrets are encrypted and injected as environment variables at runtime. Never commit secrets to YAML or code — use secrets.${{ secrets.SECRET_NAME }} in workflows."
    },
    {
      type: "mcq", id: "sb-cicd-q2",
      question: "What Maven command runs tests AND fails the build if tests fail?",
      options: ["mvn package","mvn test","mvn clean verify","mvn install -DskipTests"],
      answer: 2,
      explanation: "mvn clean verify runs the full lifecycle including integration tests and fails if any test fails. mvn package compiles and packages but the verify phase runs additional checks."
    },
    {
      type: "coding", id: "sb-cicd-q3",
      question: "Write the trigger section of a GitHub Actions workflow that runs on push to 'main' and on pull requests targeting 'main'.",
      starterCode: `# .github/workflows/ci.yml
name: CI Pipeline
# TODO: define triggers`,
      sampleSolution: `# .github/workflows/ci.yml
name: CI Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]`
    }
  ]
};

/* ── Phase 11 — Cloud & Production ─────────────────────────────── */
const TOPIC_CLOUD = {
  id: "cloud",
  title: "Cloud Deployment — AWS/Azure",
  courseId: "spring-boot",
  section: "phase11",
  prev: "cicd",
  next: "monitoring",
  introduction: `Deploying Spring Boot to the cloud means running your Docker containers on managed infrastructure. AWS Elastic Beanstalk handles everything automatically (EC2, load balancer, scaling). AWS ECS/EKS and Azure Container Apps give more control. All major clouds support Spring Boot Docker images natively.`,
  realWorldAnalogy: {
    title: "The Rental vs. Ownership Analogy",
    body: `On-premise servers are like owning a house — you manage everything (plumbing, electricity, maintenance). Cloud is like renting a fully-serviced apartment — the landlord (AWS/Azure) handles infrastructure. Elastic Beanstalk is like a fully-furnished apartment — just bring your app. ECS/EKS is like renting empty rooms — more control, more responsibility.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "AWS Elastic Beanstalk",
      explanation: "Deploy a Spring Boot JAR to Elastic Beanstalk with minimal configuration.",
      code: `# Procfile (tells Elastic Beanstalk how to start the app)
web: java -jar app.jar --server.port=5000

# Elastic Beanstalk expects port 5000 by default
# application.properties:
server.port=5000

# Deploy via AWS CLI:
# eb init my-spring-app --platform "Java 21" --region us-east-1
# eb create my-spring-env
# eb deploy

# Or deploy JAR directly in EB console:
# Application → Upload and deploy → select target/*.jar`
    },
    {
      step: 2,
      title: "AWS ECS (Elastic Container Service)",
      explanation: "Run Spring Boot Docker containers on managed EC2 or Fargate (serverless).",
      code: `# ECS Task Definition (JSON)
{
  "family": "user-service",
  "containerDefinitions": [{
    "name": "user-service",
    "image": "123456.dkr.ecr.us-east-1.amazonaws.com/user-service:latest",
    "portMappings": [{"containerPort": 8080}],
    "environment": [
      {"name": "SPRING_PROFILES_ACTIVE", "value": "prod"}
    ],
    "secrets": [
      {"name": "DB_PASSWORD", "valueFrom": "arn:aws:secretsmanager:us-east-1:..."}
    ],
    "logConfiguration": {
      "logDriver": "awslogs",
      "options": {
        "awslogs-group": "/ecs/user-service",
        "awslogs-region": "us-east-1"
      }
    }
  }],
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512", "memory": "1024"
}`
    }
  ],
  keyTakeaways: [
    "Elastic Beanstalk automates EC2, load balancer, and auto-scaling for Spring Boot",
    "ECS Fargate runs Docker containers serverlessly — no EC2 instances to manage",
    "AWS Secrets Manager securely provides sensitive config (DB passwords, API keys)",
    "ECR (Elastic Container Registry) stores your Docker images privately on AWS",
    "Azure Container Apps and Google Cloud Run offer similar managed container runtimes"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-cloud-q1",
      question: "What is AWS Fargate?",
      options: [
        "A managed Kubernetes service",
        "Serverless container execution — runs Docker containers without managing EC2 instances",
        "A CDN service for static assets",
        "A managed database service"
      ],
      answer: 1,
      explanation: "Fargate is a serverless compute engine for containers. You define CPU/memory and provide your Docker image — AWS runs it without you provisioning or managing EC2 instances."
    },
    {
      type: "mcq", id: "sb-cloud-q2",
      question: "Which port should Spring Boot use for AWS Elastic Beanstalk?",
      options: ["8080","8443","5000","3000"],
      answer: 2,
      explanation: "Elastic Beanstalk's nginx reverse proxy forwards traffic to port 5000 by default. Set server.port=5000 in application.properties or via environment variable SERVER_PORT=5000."
    },
    {
      type: "coding", id: "sb-cloud-q3",
      question: "Write the Procfile content needed to deploy a Spring Boot app to AWS Elastic Beanstalk, and the corresponding server.port property.",
      starterCode: `# Procfile (project root)
# application.properties`,
      sampleSolution: `# Procfile
web: java -jar target/myapp.jar --server.port=5000

# application.properties
server.port=5000`
    }
  ]
};

const TOPIC_MONITORING = {
  id: "monitoring",
  title: "Monitoring — Prometheus & Grafana",
  courseId: "spring-boot",
  section: "phase11",
  prev: "cloud",
  next: "design-patterns",
  introduction: `Production Spring Boot apps need observability: metrics (Prometheus), dashboards (Grafana), and distributed tracing (Micrometer Tracing). Spring Boot Actuator exposes metrics that Prometheus scrapes, and Grafana visualizes them. This stack gives you real-time visibility into JVM health, HTTP request rates, and database performance.`,
  realWorldAnalogy: {
    title: "The Car Dashboard Analogy",
    body: `Without monitoring, running a production app is like driving with no dashboard — no speedometer, fuel gauge, or warning lights. Actuator is the car's onboard diagnostics (OBD). Prometheus is a data recorder that collects readings every few seconds. Grafana is the dashboard display showing speed, fuel level, and engine temperature as real-time graphs. Alerts are the warning lights.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Exposing Metrics with Actuator + Micrometer",
      explanation: "Add the Prometheus dependency and Actuator exposes /actuator/prometheus endpoint.",
      code: `// pom.xml
// spring-boot-starter-actuator
// micrometer-registry-prometheus

// application.properties
management.endpoints.web.exposure.include=health,info,metrics,prometheus
management.endpoint.health.show-details=always
management.metrics.export.prometheus.enabled=true

// Custom counter metric
@Service
public class OrderService {
    private final Counter orderCounter;

    public OrderService(MeterRegistry registry) {
        this.orderCounter = Counter.builder("orders.created")
            .description("Total orders created")
            .tag("currency", "USD")
            .register(registry);
    }

    public Order createOrder(OrderRequest req) {
        orderCounter.increment();
        // ... business logic
    }
}`
    },
    {
      step: 2,
      title: "Prometheus Scrape Config",
      explanation: "Tell Prometheus where to scrape your Spring Boot app's metrics.",
      code: `# prometheus.yml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'spring-boot-app'
    metrics_path: '/actuator/prometheus'
    static_configs:
      - targets: ['localhost:8080']

# Run Prometheus:
# docker run -p 9090:9090 -v ./prometheus.yml:/etc/prometheus/prometheus.yml prom/prometheus

# Key metrics available:
# http_server_requests_seconds_count{uri="/api/users", method="GET", status="200"}
# jvm_memory_used_bytes{area="heap"}
# hikaricp_connections_active (DB connection pool)`
    }
  ],
  keyTakeaways: [
    "micrometer-registry-prometheus enables /actuator/prometheus endpoint",
    "Prometheus scrapes metrics at regular intervals and stores time-series data",
    "Grafana connects to Prometheus and visualizes metrics as dashboards",
    "MeterRegistry.counter/gauge/timer lets you create custom application metrics",
    "Spring Boot Actuator's /actuator/health is used as the Kubernetes liveness probe"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-mon-q1",
      question: "What dependency enables Prometheus metrics in Spring Boot?",
      options: ["spring-boot-starter-metrics","micrometer-registry-prometheus","spring-boot-starter-prometheus","actuator-metrics-prometheus"],
      answer: 1,
      explanation: "micrometer-registry-prometheus adds the Prometheus MeterRegistry and exposes /actuator/prometheus in the Prometheus text format. spring-boot-starter-actuator is also required."
    },
    {
      type: "mcq", id: "sb-mon-q2",
      question: "What property exposes the /actuator/prometheus endpoint?",
      options: [
        "management.prometheus.enabled=true",
        "management.endpoints.web.exposure.include=prometheus",
        "actuator.endpoints.expose=all",
        "management.security.disable=true"
      ],
      answer: 1,
      explanation: "management.endpoints.web.exposure.include lists which actuator endpoints to expose over HTTP. By default, only /actuator/health and /actuator/info are exposed."
    },
    {
      type: "coding", id: "sb-mon-q3",
      question: "Write the application.properties to expose the health, metrics, and prometheus actuator endpoints, and show full health details.",
      starterCode: `# application.properties
# TODO: expose health, metrics, prometheus endpoints
# TODO: show full health details`,
      sampleSolution: `management.endpoints.web.exposure.include=health,metrics,prometheus
management.endpoint.health.show-details=always
management.metrics.export.prometheus.enabled=true`
    }
  ]
};

/* ── Phase 12 — Architecture ────────────────────────────────────── */
const TOPIC_DESIGN_PATTERNS_SB = {
  id: "design-patterns",
  title: "Design Patterns — Enterprise",
  courseId: "spring-boot",
  section: "phase12",
  prev: "monitoring",
  next: "system-design",
  introduction: `Enterprise design patterns in Spring Boot solve recurring architectural problems: Repository pattern for data access, Service pattern for business logic, DTO pattern for API contracts, and Factory/Strategy for extensibility. Spring's dependency injection makes implementing these patterns clean and testable.`,
  realWorldAnalogy: {
    title: "The Blueprint Analogy",
    body: `Design patterns are like architectural blueprints. When an architect needs a staircase, they don't invent staircase design from scratch — they use proven blueprints. Similarly, the Repository pattern is a proven blueprint for data access, the Strategy pattern for swappable algorithms. The blueprint specifies structure but not materials — the pattern specifies intent but not implementation.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Repository Pattern",
      explanation: "Encapsulate data access logic behind an interface, decoupling business logic from persistence.",
      code: `// Repository interface (domain layer)
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserId(Long userId);
    List<Order> findByStatusAndCreatedAtAfter(OrderStatus status, LocalDateTime date);
}

// Usage in service — service doesn't know it's JPA
@Service
public class OrderService {
    @Autowired private OrderRepository orderRepository;

    public List<Order> getPendingOrders(Long userId) {
        return orderRepository.findByUserId(userId).stream()
            .filter(o -> o.getStatus() == OrderStatus.PENDING)
            .toList();
    }
}`
    },
    {
      step: 2,
      title: "Strategy Pattern",
      explanation: "Define a family of algorithms, encapsulate each, and make them interchangeable.",
      code: `// Strategy interface
public interface PaymentStrategy {
    PaymentResult process(PaymentRequest request);
}

// Concrete strategies
@Component("creditCard")
public class CreditCardPayment implements PaymentStrategy {
    public PaymentResult process(PaymentRequest req) { ... }
}

@Component("paypal")
public class PayPalPayment implements PaymentStrategy {
    public PaymentResult process(PaymentRequest req) { ... }
}

// Context — selects strategy at runtime
@Service
public class PaymentService {
    @Autowired private Map<String, PaymentStrategy> strategies;

    public PaymentResult pay(String method, PaymentRequest req) {
        PaymentStrategy strategy = strategies.get(method);
        if (strategy == null) throw new IllegalArgumentException("Unknown: " + method);
        return strategy.process(req);
    }
}`
    },
    {
      step: 3,
      title: "DTO Pattern",
      explanation: "Use separate Data Transfer Objects for API request/response, keeping domain models clean.",
      code: `// Domain model (rich, with business logic)
@Entity
public class User {
    @Id Long id;
    String username;
    String passwordHash;  // never expose this!
    String email;
    LocalDateTime createdAt;
    // ... business methods
}

// Response DTO (only safe fields)
public record UserResponseDTO(Long id, String username, String email) {}

// Request DTO (for creation)
public record CreateUserRequest(
    @NotBlank String username,
    @Email String email,
    @Size(min=8) String password
) {}

// Mapper (use MapStruct in production)
@Component
public class UserMapper {
    public UserResponseDTO toDTO(User user) {
        return new UserResponseDTO(user.getId(), user.getUsername(), user.getEmail());
    }
}`
    }
  ],
  keyTakeaways: [
    "Repository pattern decouples business logic from data access implementation",
    "Strategy pattern enables swappable algorithms (payment methods, notification channels)",
    "DTO pattern keeps domain models clean and prevents over-exposure of internal data",
    "Builder pattern (Lombok @Builder) creates readable construction of complex objects",
    "Observer pattern (ApplicationEventPublisher) decouples domain events from side effects"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-dp-q1",
      question: "Why use DTOs instead of exposing JPA @Entity objects directly in API responses?",
      options: [
        "Entities are too slow for serialization",
        "To control exactly what data is exposed, prevent lazy-loading issues, and decouple API contract from schema",
        "Spring cannot serialize @Entity objects",
        "DTOs are required by REST standard"
      ],
      answer: 1,
      explanation: "Exposing entities risks: leaking sensitive fields (passwords), causing LazyInitializationException from JPA relationships, and coupling API changes to database schema changes. DTOs define an explicit contract."
    },
    {
      type: "mcq", id: "sb-dp-q2",
      question: "In the Strategy pattern, how does Spring Boot select the correct implementation?",
      options: [
        "Via a switch statement in the service",
        "By injecting Map<String, StrategyInterface> — Spring maps bean names to implementations",
        "By using @Primary on each strategy",
        "By creating instances with new"
      ],
      answer: 1,
      explanation: "Spring can inject Map<String, Interface> where keys are bean names and values are implementations. This makes adding new strategies as simple as adding a new @Component without changing the service."
    },
    {
      type: "coding", id: "sb-dp-q3",
      question: "Create a NotificationStrategy interface with a send(String message) method, and two implementations: EmailNotification and SmsNotification as Spring components.",
      starterCode: `// NotificationStrategy.java
// EmailNotification.java — @Component("email")
// SmsNotification.java   — @Component("sms")`,
      sampleSolution: `public interface NotificationStrategy {
    void send(String message);
}

@Component("email")
public class EmailNotification implements NotificationStrategy {
    public void send(String message) {
        System.out.println("Email: " + message);
    }
}

@Component("sms")
public class SmsNotification implements NotificationStrategy {
    public void send(String message) {
        System.out.println("SMS: " + message);
    }
}`
    }
  ]
};

const TOPIC_SYSTEM_DESIGN = {
  id: "system-design",
  title: "System Design",
  courseId: "spring-boot",
  section: "phase12",
  prev: "design-patterns",
  next: "performance",
  introduction: `System design is the process of defining the architecture, components, and data flows for a large-scale software system. For Spring Boot developers, this means understanding load balancing, caching, database sharding, message queues, CDNs, and how to design scalable REST APIs. These concepts are essential for senior engineering interviews.`,
  realWorldAnalogy: {
    title: "The City Planning Analogy",
    body: `System design is like urban planning. You don't just build houses — you design roads (API routes), traffic management (load balancers), warehouses (caches), water supply (databases), and postal system (message queues). Good city planning handles current population and scales for growth. Bad planning creates bottlenecks and gridlock — just like bad system design creates latency and downtime.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Scalability Fundamentals",
      explanation: "Horizontal scaling (more servers) vs vertical scaling (bigger server). Stateless services scale horizontally.",
      code: `// Stateless Spring Boot service — scales horizontally
// No session state stored in memory (use Redis for sessions)

// application.properties — Redis session store
// spring.session.store-type=redis
// spring.redis.host=redis-cluster
// spring.redis.port=6379

// Horizontal scaling: 3 instances behind load balancer
// Load balancer algorithms:
// - Round Robin: distribute evenly (default)
// - Least Connections: send to least busy
// - IP Hash: same client → same server (sticky sessions)`
    },
    {
      step: 2,
      title: "Caching Strategy",
      explanation: "Cache at multiple levels to reduce database load and improve response time.",
      code: `// Cache-Aside Pattern (most common)
@Service
public class ProductService {

    @Cacheable(value = "products", key = "#id")
    public Product getProduct(Long id) {
        return productRepository.findById(id)  // only called on cache miss
            .orElseThrow(() -> new NotFoundException(id));
    }

    @CacheEvict(value = "products", key = "#product.id")
    public Product updateProduct(Product product) {
        return productRepository.save(product);  // invalidate on update
    }
}

// application.properties
// spring.cache.type=redis
// spring.cache.redis.time-to-live=3600000  (1 hour in ms)

// Cache levels:
// L1: Application (Spring Cache — in-memory or Redis)
// L2: CDN (static assets, API responses)
// L3: Database query cache (MySQL query cache)`
    },
    {
      step: 3,
      title: "Database Design at Scale",
      explanation: "Read replicas, connection pooling, and query optimization for high-traffic applications.",
      code: `// Read/Write split — route reads to replica
@Configuration
public class DataSourceConfig {

    @Bean
    @Primary
    public DataSource primaryDataSource() { ... }  // write

    @Bean
    public DataSource replicaDataSource() { ... }  // read-only

    // Use @Transactional(readOnly=true) on read operations
    // Spring routes to replica automatically
}

// HikariCP connection pool tuning
// spring.datasource.hikari.maximum-pool-size=20
// spring.datasource.hikari.minimum-idle=5
// spring.datasource.hikari.connection-timeout=30000

// Key indexes for performance
// @Index(name = "idx_user_email", columnList = "email")
// @Index(name = "idx_order_user", columnList = "userId, createdAt")`
    }
  ],
  keyTakeaways: [
    "Stateless services scale horizontally — store session state in Redis, not memory",
    "Cache-Aside pattern: application checks cache, falls back to DB, updates cache",
    "Read replicas handle SELECT queries; primary handles INSERT/UPDATE/DELETE",
    "Message queues (Kafka, RabbitMQ) decouple services and absorb traffic spikes",
    "CDN caches static content at edge locations, reducing origin server load"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-sd-q1",
      question: "What makes a Spring Boot service 'stateless' and easier to scale horizontally?",
      options: [
        "Using @Stateless annotation",
        "Storing no session data in server memory — using Redis for sessions and JWT for auth",
        "Running on a single large server",
        "Disabling the HTTP session"
      ],
      answer: 1,
      explanation: "Stateless services don't store user state in memory. With JWT, auth state is in the token. With Redis sessions, session state is shared across all instances. Any instance can handle any request — enabling horizontal scaling."
    },
    {
      type: "mcq", id: "sb-sd-q2",
      question: "What does @Cacheable do in Spring Boot?",
      options: [
        "Permanently caches the method result in memory",
        "Caches the return value on first call and returns cached result on subsequent calls with same key",
        "Caches HTTP responses in the browser",
        "Enables database query caching"
      ],
      answer: 1,
      explanation: "@Cacheable stores the return value in the cache (keyed by parameters). Subsequent calls with the same key return the cached value without executing the method. @CacheEvict removes the entry on updates."
    },
    {
      type: "coding", id: "sb-sd-q3",
      question: "Write a service method that caches user profiles in a cache named 'users' keyed by ID, and a method to evict the cache when a user is updated.",
      starterCode: `@Service
public class UserProfileService {
    @Autowired private UserRepository repository;

    // GET - cacheable
    public UserProfile getProfile(Long id) { ... }

    // UPDATE - evict cache
    public User updateUser(Long id, User user) { ... }
}`,
      sampleSolution: `@Service
public class UserProfileService {
    @Autowired private UserRepository repository;

    @Cacheable(value = "users", key = "#id")
    public UserProfile getProfile(Long id) {
        return repository.findById(id)
            .map(u -> new UserProfile(u.getId(), u.getName(), u.getEmail()))
            .orElseThrow();
    }

    @CacheEvict(value = "users", key = "#id")
    public User updateUser(Long id, User user) {
        user.setId(id);
        return repository.save(user);
    }
}`
    }
  ]
};

/* ── Phase 13 — Performance ─────────────────────────────────────── */
const TOPIC_PERFORMANCE = {
  id: "performance",
  title: "Performance Tuning & Caching",
  courseId: "spring-boot",
  section: "phase13",
  prev: "system-design",
  next: null,
  introduction: `Performance tuning in Spring Boot involves JVM tuning, database optimization, caching with Redis, HTTP response compression, and connection pool sizing. The goal is to reduce latency, increase throughput, and handle more concurrent users with the same hardware. Always measure before optimizing — profile first, tune second.`,
  realWorldAnalogy: {
    title: "The Restaurant Kitchen Analogy",
    body: `Performance tuning is like optimizing a restaurant kitchen. You identify bottlenecks: is the grill (database) the slowest part? Add more grills (read replicas). Are orders being prepared from scratch every time? Pre-cook common dishes (cache). Is the kitchen underpowered? Upgrade equipment (JVM heap). Always measure where time is spent before buying new equipment.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Redis Caching",
      explanation: "Use Spring Cache with Redis as the backing store for distributed caching.",
      code: `// pom.xml: spring-boot-starter-data-redis, spring-boot-starter-cache

@SpringBootApplication
@EnableCaching
public class App { ... }

// application.properties
spring.cache.type=redis
spring.data.redis.host=localhost
spring.data.redis.port=6379
spring.cache.redis.time-to-live=1800000  // 30 minutes

@Service
public class CatalogService {

    @Cacheable("products")
    public List<Product> getAllProducts() {
        return productRepository.findAll();  // hit DB only on cache miss
    }

    @CachePut(value = "product", key = "#product.id")
    public Product save(Product product) {
        return productRepository.save(product);
    }

    @CacheEvict(value = "products", allEntries = true)
    public void clearCache() {}
}`
    },
    {
      step: 2,
      title: "JVM and Connection Pool Tuning",
      explanation: "Size the JVM heap and HikariCP connection pool for your workload.",
      code: `# JVM flags for production (in JAVA_OPTS or Dockerfile CMD)
# -Xms512m -Xmx2g        — initial and max heap
# -XX:+UseG1GC           — G1 GC (default Java 9+)
# -XX:MaxGCPauseMillis=200 — target GC pause time

# application.properties — HikariCP pool sizing
spring.datasource.hikari.maximum-pool-size=20
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.connection-timeout=30000
spring.datasource.hikari.idle-timeout=600000
spring.datasource.hikari.max-lifetime=1800000

# Formula for pool size:
# pool_size = (num_cores * 2) + effective_spindle_count
# For 4-core server: (4 * 2) + 1 = ~9-10 connections`
    },
    {
      step: 3,
      title: "HTTP Compression and Async",
      explanation: "Enable Gzip compression and use @Async for non-blocking background tasks.",
      code: `# HTTP Gzip compression
server.compression.enabled=true
server.compression.mime-types=application/json,application/xml,text/html
server.compression.min-response-size=1024

# Async processing
@SpringBootApplication
@EnableAsync
public class App { ... }

@Service
public class ReportService {

    @Async
    public CompletableFuture<Report> generateReport(Long userId) {
        // Runs in a separate thread pool
        Report report = expensiveReportGeneration(userId);
        return CompletableFuture.completedFuture(report);
    }
}

// Controller
@GetMapping("/api/reports/{userId}")
public CompletableFuture<ResponseEntity<Report>> getReport(@PathVariable Long userId) {
    return reportService.generateReport(userId)
        .thenApply(ResponseEntity::ok);
}`
    }
  ],
  keyTakeaways: [
    "@EnableCaching + @Cacheable with Redis reduces database load for read-heavy workloads",
    "HikariCP pool size formula: (cores × 2) + spindle count — don't over-provision",
    "G1GC is the default in Java 9+ and handles large heaps well with predictable pauses",
    "HTTP Gzip compression can reduce JSON response size by 60-80%",
    "@Async offloads long-running tasks to background threads, keeping request threads free"
  ],
  practiceQuestions: [
    {
      type: "mcq", id: "sb-perf-q1",
      question: "What is the purpose of spring.datasource.hikari.maximum-pool-size?",
      options: [
        "Maximum number of Spring Boot instances",
        "Maximum number of database connections in the HikariCP pool",
        "Maximum request size for the web server",
        "Maximum heap size for the JVM"
      ],
      answer: 1,
      explanation: "HikariCP maintains a pool of reusable database connections. maximum-pool-size caps the pool. Too small causes connection timeouts under load; too large overwhelms the database with simultaneous connections."
    },
    {
      type: "mcq", id: "sb-perf-q2",
      question: "What does @Async do to a Spring method?",
      options: [
        "Makes the method synchronous",
        "Runs the method in a separate thread and immediately returns a Future to the caller",
        "Caches the method result",
        "Disables transaction management for the method"
      ],
      answer: 1,
      explanation: "@Async delegates the method execution to Spring's task executor thread pool. The caller gets a CompletableFuture immediately and continues. The method runs in a background thread. Requires @EnableAsync."
    },
    {
      type: "coding", id: "sb-perf-q3",
      question: "Write the application.properties to enable Redis caching with a 1-hour TTL and enable HTTP Gzip compression for JSON responses over 1KB.",
      starterCode: `# application.properties
# TODO: Redis cache config
# TODO: HTTP compression config`,
      sampleSolution: `# Redis cache
spring.cache.type=redis
spring.data.redis.host=localhost
spring.data.redis.port=6379
spring.cache.redis.time-to-live=3600000

# HTTP compression
server.compression.enabled=true
server.compression.mime-types=application/json
server.compression.min-response-size=1024`
    }
  ]
};

/* ── Registry and Exports ────────────────────────────────────────── */
export const SPRING_BOOT_REGISTRY = {
  "spring-boot::phase1::spring-intro":  TOPIC_SPRING_INTRO,
  "spring-boot::phase1::spring-core":   TOPIC_SPRING_CORE,
  "spring-boot::phase1::boot-intro":    TOPIC_BOOT_INTRO,
  "spring-boot::phase2::rest-api":      TOPIC_REST_API,
  "spring-boot::phase2::validation":    TOPIC_VALIDATION,
  "spring-boot::phase2::logging":       TOPIC_LOGGING,
  "spring-boot::phase3::spring-data":   TOPIC_SPRING_DATA,
  "spring-boot::phase3::advanced-db":   TOPIC_ADVANCED_DB,
  "spring-boot::phase4::config":        TOPIC_CONFIG,
  "spring-boot::phase4::actuator":      TOPIC_ACTUATOR,
  "spring-boot::phase4::swagger":       TOPIC_SWAGGER,
  "spring-boot::phase4::file-upload":   TOPIC_FILE_UPLOAD,
  "spring-boot::phase5::security":      TOPIC_SECURITY,
  "spring-boot::phase5::jwt":           TOPIC_JWT,
  "spring-boot::phase5::oauth2":        TOPIC_OAUTH2,
  "spring-boot::phase6::microservices": TOPIC_MICROSERVICES,
  "spring-boot::phase6::spring-cloud":  TOPIC_SPRING_CLOUD,
  "spring-boot::phase6::inter-service": TOPIC_INTER_SERVICE,
  "spring-boot::phase7::kafka-spring":  TOPIC_KAFKA_SPRING,
  "spring-boot::phase7::rabbitmq":      TOPIC_RABBITMQ,
  "spring-boot::phase8::webflux":       TOPIC_WEBFLUX,
  "spring-boot::phase9::testing":       TOPIC_TESTING_SB,
  "spring-boot::phase10::docker":       TOPIC_DOCKER,
  "spring-boot::phase10::kubernetes":   TOPIC_KUBERNETES_SB,
  "spring-boot::phase10::cicd":         TOPIC_CICD,
  "spring-boot::phase11::cloud":        TOPIC_CLOUD,
  "spring-boot::phase11::monitoring":   TOPIC_MONITORING,
  "spring-boot::phase12::design-patterns": TOPIC_DESIGN_PATTERNS_SB,
  "spring-boot::phase12::system-design":   TOPIC_SYSTEM_DESIGN,
  "spring-boot::phase13::performance":     TOPIC_PERFORMANCE,
};

export function getSpringBootContent(courseId, sectionId, topicId) {
  return SPRING_BOOT_REGISTRY[`${courseId}::${sectionId}::${topicId}`] || null;
}
