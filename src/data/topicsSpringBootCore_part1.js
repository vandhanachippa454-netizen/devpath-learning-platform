// topicsSpringBootCore_part1.js — Spring Boot Core: Sections 1–4
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// 1. IOC Container
// ─────────────────────────────────────────────
const TOPIC_IOC_CONTAINER = {
  id: "ioc-container",
  title: "IOC Container",
  courseId: "spring-boot-core",
  section: "sbc-spring-core",
  prev: null,
  next: "dependency-injection",

  introduction:
    "The Inversion of Control (IoC) container is the heart of the Spring Framework. " +
    "Instead of your application code creating and wiring objects together, you hand that responsibility over to the container — this is the 'inversion'. " +
    "Spring's IoC container reads configuration metadata (annotations, XML, or Java config classes) and constructs a fully-wired object graph called the Application Context. " +
    "The two core interfaces are `BeanFactory` (lazy, lightweight) and `ApplicationContext` (eager, feature-rich). " +
    "In Spring Boot, an `ApplicationContext` is auto-created for you when you call `SpringApplication.run()`.",

  realWorldAnalogy: {
    title: "Restaurant Kitchen vs. Self-Catering",
    body:
      "Traditional programming is like self-catering: you shop for ingredients, prep the kitchen, cook the meal, and clean up — all your responsibility. " +
      "IoC is like eating at a restaurant: you declare what you want (a dependency) and the kitchen (the container) sources the ingredients, prepares the dish, and delivers it to your table. " +
      "You focus on consuming the result, not on the logistics of producing it. " +
      "The menu (configuration metadata) tells the kitchen what dishes it can make and how to combine ingredients (dependencies)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "BeanFactory vs ApplicationContext",
      explanation:
        "BeanFactory is the root interface providing basic bean instantiation and wiring. " +
        "ApplicationContext extends BeanFactory and adds enterprise features: event publishing, internationalization, AOP integration, and automatic BeanPostProcessor registration. " +
        "In practice you always use ApplicationContext — Spring Boot creates a AnnotationConfigServletWebServerApplicationContext for web apps.",
      code:
`// Traditional BeanFactory (rarely used directly)
BeanFactory factory = new XmlBeanFactory(new ClassPathResource("beans.xml"));
MyService svc = factory.getBean(MyService.class); // lazy init

// ApplicationContext — preferred approach
ApplicationContext ctx = new AnnotationConfigApplicationContext(AppConfig.class);
MyService svc2 = ctx.getBean(MyService.class); // eager init by default

// In Spring Boot — container is created automatically
@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        ApplicationContext ctx = SpringApplication.run(DemoApplication.class, args);
        // Container is fully wired; all singleton beans already created
    }
}`
    },
    {
      step: 2,
      title: "Configuration Metadata: @Configuration and @Bean",
      explanation:
        "The container needs to know what beans to create and how to wire them. " +
        "You provide this via @Configuration classes with @Bean methods (Java config), or via @Component scanning. " +
        "@Configuration marks a class as a source of bean definitions; @Bean marks a method whose return value becomes a managed bean.",
      code:
`@Configuration
public class AppConfig {

    // Bean name defaults to method name: "dataSource"
    @Bean
    public DataSource dataSource() {
        HikariDataSource ds = new HikariDataSource();
        ds.setJdbcUrl("jdbc:h2:mem:testdb");
        ds.setUsername("sa");
        return ds;
    }

    // Spring injects dataSource() bean automatically
    @Bean
    public UserRepository userRepository(DataSource dataSource) {
        return new JdbcUserRepository(dataSource);
    }

    @Bean
    public UserService userService(UserRepository repo) {
        return new UserServiceImpl(repo);
    }
}`
    },
    {
      step: 3,
      title: "Component Scanning with @Component",
      explanation:
        "Rather than declaring every bean in a @Configuration class, you can annotate your classes with @Component (or its specialisations @Service, @Repository, @Controller) and tell Spring to scan the classpath. " +
        "@SpringBootApplication includes @ComponentScan targeting the package of the main class and all sub-packages.",
      code:
`// Mark as a Spring-managed bean
@Service                          // specialisation of @Component
public class OrderService {
    // dependencies injected by Spring (see next topic)
}

@Repository                       // adds persistence exception translation
public class OrderRepository { }

@RestController                   // @Component + @ResponseBody
public class OrderController { }

// @SpringBootApplication = @Configuration + @EnableAutoConfiguration + @ComponentScan
@SpringBootApplication            // scans com.example and all sub-packages
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}`
    },
    {
      step: 4,
      title: "Accessing the Container Programmatically",
      explanation:
        "After the context starts you can fetch beans by type or name, inspect the bean definitions, and check which profiles are active. " +
        "Programmatic access is mainly used in main methods, tests, or bootstrap code — in normal application code you rely on injection.",
      code:
`@SpringBootApplication
public class DemoApplication implements CommandLineRunner {

    @Autowired
    private ApplicationContext ctx;

    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }

    @Override
    public void run(String... args) {
        // List all bean names
        String[] names = ctx.getBeanDefinitionNames();
        System.out.println("Total beans: " + names.length);

        // Fetch a bean by type
        UserService us = ctx.getBean(UserService.class);

        // Check active profiles
        String[] profiles = ctx.getEnvironment().getActiveProfiles();
    }
}`
    }
  ],

  keyTakeaways: [
    "IoC inverts object creation: the container creates and wires objects; your code just declares what it needs.",
    "ApplicationContext is the full-featured container used in all real applications; BeanFactory is its lightweight parent.",
    "@SpringBootApplication automatically creates and starts an ApplicationContext on `SpringApplication.run()`.",
    "@Configuration + @Bean provides explicit Java-based bean definitions.",
    "@Component scanning (via @Service, @Repository, @Controller) is the preferred way to register beans in modern Spring Boot apps.",
    "Singleton beans are eagerly instantiated by default when the context starts."
  ],

  practiceQuestions: [
    mcq(
      "sbc-ioc-q1",
      "Which annotation is a meta-annotation that combines @Configuration, @EnableAutoConfiguration, and @ComponentScan?",
      ["@SpringBootApplication", "@EnableAutoConfiguration", "@ComponentScan", "@Configuration"],
      "@SpringBootApplication",
      "@SpringBootApplication is a convenience annotation that bundles all three. It marks the main class, enables auto-configuration, and triggers component scanning of the current package and sub-packages."
    ),
    coding(
      "sbc-ioc-c1",
      "Create a simple Spring Boot application with a @Configuration class that defines two beans: a `GreetingService` interface with a single `greet(String name)` method, and a `SimpleGreetingService` implementation. Wire them using @Bean methods and print a greeting from CommandLineRunner.",
`@SpringBootApplication
public class IocDemoApp {
    public static void main(String[] args) {
        SpringApplication.run(IocDemoApp.class, args);
    }
}

interface GreetingService {
    // TODO: declare greet(String name) returning String
}

// TODO: implement SimpleGreetingService

@Configuration
class AppConfig {
    // TODO: @Bean for GreetingService returning SimpleGreetingService
}

// TODO: CommandLineRunner bean that fetches GreetingService and prints greet("World")`,
`@SpringBootApplication
public class IocDemoApp {
    public static void main(String[] args) {
        SpringApplication.run(IocDemoApp.class, args);
    }
}

interface GreetingService {
    String greet(String name);
}

class SimpleGreetingService implements GreetingService {
    @Override
    public String greet(String name) {
        return "Hello, " + name + "!";
    }
}

@Configuration
class AppConfig {
    @Bean
    public GreetingService greetingService() {
        return new SimpleGreetingService();
    }

    @Bean
    public CommandLineRunner runner(GreetingService gs) {
        return args -> System.out.println(gs.greet("World"));
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 2. Dependency Injection
// ─────────────────────────────────────────────
const TOPIC_DEPENDENCY_INJECTION = {
  id: "dependency-injection",
  title: "Dependency Injection",
  courseId: "spring-boot-core",
  section: "sbc-spring-core",
  prev: "ioc-container",
  next: "bean-lifecycle",

  introduction:
    "Dependency Injection (DI) is the mechanism through which Spring's IoC container supplies an object's dependencies rather than letting the object create them itself. " +
    "Spring supports three injection styles: constructor injection (recommended), setter injection, and field injection (@Autowired on a field). " +
    "Constructor injection makes dependencies explicit, immutable, and easily testable without a Spring context. " +
    "@Autowired tells Spring where to inject; when there is only one constructor, Spring 4.3+ omits the need for the annotation entirely. " +
    "@Qualifier and @Primary resolve ambiguity when multiple beans of the same type exist.",

  realWorldAnalogy: {
    title: "Hiring vs. Training In-House",
    body:
      "Suppose you run a logistics company (your service class) and need a driver (a dependency). " +
      "Without DI you'd train a driver from scratch inside your company — tightly coupling you to one specific person. " +
      "With DI, an HR agency (the Spring container) hands you a fully vetted, ready-to-work driver when your company opens for business. " +
      "You don't know or care how the driver was trained; you just use them. " +
      "If you need a different type of driver (a different implementation), you tell HR — your company code doesn't change at all."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Constructor Injection (Recommended)",
      explanation:
        "Constructor injection declares all required dependencies as constructor parameters. " +
        "Spring resolves and injects them when it instantiates the bean. " +
        "Since Java 5 and Spring 4.3+, you can omit @Autowired when there is a single constructor. " +
        "Dependencies become final fields, guaranteeing immutability and making the class easy to unit-test by passing mocks directly.",
      code:
`@Service
public class OrderService {

    private final OrderRepository orderRepo;
    private final PaymentService  paymentService;

    // @Autowired is optional when there is exactly one constructor
    public OrderService(OrderRepository orderRepo, PaymentService paymentService) {
        this.orderRepo      = orderRepo;
        this.paymentService = paymentService;
    }

    public void placeOrder(Order order) {
        orderRepo.save(order);
        paymentService.charge(order.getTotal());
    }
}

// Unit test — no Spring context needed
class OrderServiceTest {
    @Test
    void placeOrder_savesAndCharges() {
        OrderRepository mockRepo    = mock(OrderRepository.class);
        PaymentService  mockPayment = mock(PaymentService.class);
        OrderService    svc         = new OrderService(mockRepo, mockPayment);
        svc.placeOrder(new Order(100.0));
        verify(mockRepo).save(any());
        verify(mockPayment).charge(100.0);
    }
}`
    },
    {
      step: 2,
      title: "Setter and Field Injection",
      explanation:
        "Setter injection uses @Autowired on a setter method and is suitable for optional dependencies that have sensible defaults. " +
        "Field injection (@Autowired directly on a field) is the most concise but the least recommended: the field cannot be final, and the class cannot be instantiated outside Spring without reflection.",
      code:
`// Setter injection — good for optional dependencies
@Service
public class NotificationService {

    private EmailSender emailSender;
    private SmsSender   smsSender;   // optional — may be null

    @Autowired
    public void setEmailSender(EmailSender emailSender) {
        this.emailSender = emailSender;
    }

    @Autowired(required = false)     // optional dependency
    public void setSmsSender(SmsSender smsSender) {
        this.smsSender = smsSender;
    }
}

// Field injection — convenient but avoid in production code
@Service
public class ReportService {

    @Autowired
    private ReportRepository repo;   // Spring sets this via reflection

    @Autowired
    private PdfGenerator pdfGen;
}`
    },
    {
      step: 3,
      title: "Resolving Ambiguity: @Qualifier and @Primary",
      explanation:
        "When multiple beans of the same type exist in the context, Spring throws NoUniqueBeanDefinitionException unless you resolve the ambiguity. " +
        "@Primary marks the default bean to inject when no qualifier is specified. " +
        "@Qualifier('beanName') at the injection point selects a specific bean by name.",
      code:
`// Two implementations of the same interface
@Service("emailNotifier")
public class EmailNotifier implements Notifier { ... }

@Service("smsNotifier")
@Primary                              // used when @Qualifier is absent
public class SmsNotifier implements Notifier { ... }

@Service
public class AlertService {

    private final Notifier defaultNotifier;   // gets SmsNotifier (@Primary)
    private final Notifier emailNotifier;     // explicitly qualified

    public AlertService(
            Notifier defaultNotifier,
            @Qualifier("emailNotifier") Notifier emailNotifier) {
        this.defaultNotifier = defaultNotifier;
        this.emailNotifier   = emailNotifier;
    }
}`
    },
    {
      step: 4,
      title: "Injecting Configuration Values with @Value",
      explanation:
        "@Value injects scalar values from application.properties / application.yml or Spring Expression Language (SpEL) expressions into fields or constructor parameters. " +
        "This is DI applied to configuration rather than to object references.",
      code:
`# application.properties
app.max-retry=3
app.service-url=https://api.example.com

@Service
public class ApiClient {

    private final String serviceUrl;
    private final int    maxRetry;

    public ApiClient(
            @Value("\${app.service-url}") String serviceUrl,
            @Value("\${app.max-retry}")   int maxRetry) {
        this.serviceUrl = serviceUrl;
        this.maxRetry   = maxRetry;
    }

    // SpEL example — compute a value at startup
    @Value("#{T(java.lang.Runtime).getRuntime().availableProcessors() * 2}")
    private int threadPoolSize;
}`
    }
  ],

  keyTakeaways: [
    "Constructor injection is preferred: dependencies are explicit, immutable (final), and the class is testable without Spring.",
    "Setter injection suits optional dependencies; field injection is concise but impedes testability.",
    "@Autowired can be omitted on a single constructor since Spring 4.3.",
    "@Primary sets a default bean; @Qualifier overrides it at specific injection points.",
    "@Value injects property values and SpEL expressions directly into fields or constructor parameters.",
    "Circular dependencies with constructor injection cause a startup failure — a useful design signal to break the cycle."
  ],

  practiceQuestions: [
    mcq(
      "sbc-di-q1",
      "Which injection style makes a Spring bean's dependencies immutable (final) and easiest to unit-test without a Spring context?",
      ["Field injection using @Autowired on a field", "Setter injection using @Autowired on a setter", "Constructor injection", "Interface injection"],
      "Constructor injection",
      "Constructor injection allows fields to be declared final (immutable after construction) and lets you instantiate the class in a test by simply calling the constructor with mock arguments — no Spring container needed."
    ),
    coding(
      "sbc-di-c1",
      "Create a ProductService that depends on a ProductRepository interface. Provide two implementations: InMemoryProductRepository and DatabaseProductRepository. Mark DatabaseProductRepository as @Primary. Use constructor injection in ProductService. Add a @Value field for 'app.currency' (default 'USD'). Show how to select InMemoryProductRepository explicitly with @Qualifier.",
`interface ProductRepository {
    // TODO: findAll() returning List<String>
}

// TODO: @Repository("inMemoryProductRepo") InMemoryProductRepository

// TODO: @Repository @Primary DatabaseProductRepository

@Service
public class ProductService {
    // TODO: constructor injection of ProductRepository
    // TODO: @Value for app.currency with default USD
    // TODO: listProducts() method
}`,
`interface ProductRepository {
    List<String> findAll();
}

@Repository("inMemoryProductRepo")
class InMemoryProductRepository implements ProductRepository {
    @Override
    public List<String> findAll() {
        return List.of("Widget", "Gadget");
    }
}

@Repository
@Primary
class DatabaseProductRepository implements ProductRepository {
    @Override
    public List<String> findAll() {
        return List.of("Widget", "Gadget", "Doohickey"); // from DB
    }
}

@Service
public class ProductService {
    private final ProductRepository repo;
    private final String currency;

    public ProductService(
            ProductRepository repo,
            @Value("\${app.currency:USD}") String currency) {
        this.repo     = repo;
        this.currency = currency;
    }

    public List<String> listProducts() { return repo.findAll(); }
}

// To select InMemoryProductRepository explicitly:
@Service
class ReportService {
    public ReportService(@Qualifier("inMemoryProductRepo") ProductRepository repo) { }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 3. Bean Lifecycle
// ─────────────────────────────────────────────
const TOPIC_BEAN_LIFECYCLE = {
  id: "bean-lifecycle",
  title: "Bean Lifecycle",
  courseId: "spring-boot-core",
  section: "sbc-spring-core",
  prev: "dependency-injection",
  next: "bean-scopes",

  introduction:
    "Every Spring bean passes through a well-defined lifecycle from instantiation to destruction. " +
    "Understanding the lifecycle lets you plug in custom initialization logic (open a connection pool, warm a cache) and cleanup logic (flush buffers, release resources). " +
    "Spring offers three equivalent ways to hook into the lifecycle: JSR-250 annotations (@PostConstruct / @PreDestroy), implementing InitializingBean / DisposableBean, and specifying initMethod / destroyMethod in @Bean. " +
    "BeanPostProcessors intercept every bean before and after initialization and power features like AOP proxying, @Autowired injection, and @Value resolution.",

  realWorldAnalogy: {
    title: "Employee Onboarding and Offboarding",
    body:
      "Hiring a new employee mirrors the Spring bean lifecycle perfectly. " +
      "The HR system (container) creates an employee record (instantiation), fills in their department and manager details (dependency injection), then runs an onboarding program (post-construct / init). " +
      "The employee then does their job (bean in use). " +
      "When they resign, HR runs an offboarding checklist (pre-destroy / destroy): return equipment, revoke access, archive files. " +
      "BeanPostProcessors are like compliance officers who review and stamp every employee's file both before and after onboarding finishes."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Full Lifecycle Sequence",
      explanation:
        "The lifecycle proceeds in this order: (1) Instantiate the bean (call constructor). " +
        "(2) Inject dependencies (@Autowired, @Value). " +
        "(3) BeanPostProcessor.postProcessBeforeInitialization. " +
        "(4) @PostConstruct / afterPropertiesSet() / initMethod. " +
        "(5) BeanPostProcessor.postProcessAfterInitialization. " +
        "(6) Bean is ready — added to the context and usable. " +
        "(7) On context close: @PreDestroy / destroy() / destroyMethod.",
      code:
`@Component
public class CacheManager {

    private Map<String, Object> cache;

    // Step 1 — Constructor (instantiation)
    public CacheManager() {
        System.out.println("1. Constructor called");
    }

    // Step 4a — runs after all dependencies are injected
    @PostConstruct
    public void init() {
        cache = new HashMap<>();
        System.out.println("2. @PostConstruct — cache initialised");
    }

    // Step 7 — runs just before the bean is destroyed
    @PreDestroy
    public void cleanup() {
        cache.clear();
        System.out.println("3. @PreDestroy — cache cleared");
    }
}`
    },
    {
      step: 2,
      title: "InitializingBean, DisposableBean, and @Bean Attributes",
      explanation:
        "The InitializingBean interface provides afterPropertiesSet() called after injection; DisposableBean provides destroy(). " +
        "These couple your class to Spring APIs. " +
        "The cleanest Spring-agnostic alternative is to specify initMethod and destroyMethod in the @Bean declaration, keeping the bean class pure POJO.",
      code:
`// Option A — Spring interfaces (couples to Spring)
@Component
public class ConnectionPool implements InitializingBean, DisposableBean {

    @Override
    public void afterPropertiesSet() {
        System.out.println("Opening connection pool");
    }

    @Override
    public void destroy() {
        System.out.println("Closing connection pool");
    }
}

// Option B — POJO with init/destroy specified on @Bean (preferred for third-party classes)
public class ThirdPartyService {
    public void start()  { System.out.println("ThirdPartyService started"); }
    public void stop()   { System.out.println("ThirdPartyService stopped"); }
}

@Configuration
public class AppConfig {
    @Bean(initMethod = "start", destroyMethod = "stop")
    public ThirdPartyService thirdPartyService() {
        return new ThirdPartyService();
    }
}`
    },
    {
      step: 3,
      title: "BeanPostProcessor",
      explanation:
        "BeanPostProcessors intercept every bean in the context. " +
        "postProcessBeforeInitialization runs before @PostConstruct; postProcessAfterInitialization runs after. " +
        "Spring's internal processors power @Autowired injection (AutowiredAnnotationBeanPostProcessor), AOP proxy creation (AbstractAutoProxyCreator), and @Value resolution (CommonAnnotationBeanPostProcessor).",
      code:
`@Component
public class LoggingBeanPostProcessor implements BeanPostProcessor {

    @Override
    public Object postProcessBeforeInitialization(Object bean, String beanName) {
        System.out.println("Before init: " + beanName);
        return bean;   // return the bean (possibly wrapped in a proxy)
    }

    @Override
    public Object postProcessAfterInitialization(Object bean, String beanName) {
        System.out.println("After init:  " + beanName);
        return bean;
    }
}

// Spring's built-in AutowiredAnnotationBeanPostProcessor handles:
// @Autowired, @Inject, @Value, @Lookup`
    }
  ],

  keyTakeaways: [
    "@PostConstruct and @PreDestroy (JSR-250) are the recommended hooks — they keep beans Spring-agnostic.",
    "The lifecycle order is: constructor → injection → BeanPostProcessor(before) → init → BeanPostProcessor(after) → use → destroy.",
    "Use @Bean(initMethod, destroyMethod) for third-party classes you cannot annotate.",
    "BeanPostProcessors are Spring's extension point for features like AOP, @Autowired, and @Value.",
    "@PreDestroy is called on context close (e.g., JVM shutdown hook or ApplicationContext.close()).",
    "Prototype-scoped beans are NOT destroyed by the container — you must manage their lifecycle manually."
  ],

  practiceQuestions: [
    mcq(
      "sbc-lifecycle-q1",
      "In the Spring bean lifecycle, in which order do the following occur? A=@PostConstruct, B=Dependency Injection, C=Constructor, D=@PreDestroy",
      ["C → A → B → D", "C → B → A → D", "B → C → A → D", "A → C → B → D"],
      "C → B → A → D",
      "The correct order is: Constructor (instantiation) → Dependency Injection → @PostConstruct (init) → bean in use → @PreDestroy (destroy on context close)."
    ),
    coding(
      "sbc-lifecycle-c1",
      "Create a DatabaseConnectionPool bean that uses @PostConstruct to simulate opening 5 connections and @PreDestroy to close them. Track open connections in a list. Also create a BeanPostProcessor that logs the name of every bean as it passes through the post-init phase.",
`@Component
public class DatabaseConnectionPool {
    private List<String> connections = new ArrayList<>();

    // TODO: @PostConstruct openConnections() — add 5 "Connection-N" strings, print count
    // TODO: @PreDestroy closeConnections() — clear list, print "Pool closed"
    // TODO: getOpenCount() method
}

// TODO: LoggingBeanPostProcessor that prints "Initialized bean: <name>" in postProcessAfterInitialization`,
`@Component
public class DatabaseConnectionPool {
    private List<String> connections = new ArrayList<>();

    @PostConstruct
    public void openConnections() {
        for (int i = 1; i <= 5; i++) {
            connections.add("Connection-" + i);
        }
        System.out.println("Pool opened with " + connections.size() + " connections");
    }

    @PreDestroy
    public void closeConnections() {
        connections.clear();
        System.out.println("Pool closed");
    }

    public int getOpenCount() { return connections.size(); }
}

@Component
public class LoggingBeanPostProcessor implements BeanPostProcessor {
    @Override
    public Object postProcessAfterInitialization(Object bean, String beanName) {
        System.out.println("Initialized bean: " + beanName);
        return bean;
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 4. Bean Scopes
// ─────────────────────────────────────────────
const TOPIC_BEAN_SCOPES = {
  id: "bean-scopes",
  title: "Bean Scopes",
  courseId: "spring-boot-core",
  section: "sbc-spring-core",
  prev: "bean-lifecycle",
  next: "auto-configuration",

  introduction:
    "Bean scope defines how many instances of a bean Spring creates and how long they live. " +
    "The default scope is singleton: one shared instance per ApplicationContext, created at startup and destroyed when the context closes. " +
    "Prototype scope creates a brand-new instance every time the bean is requested; the container does not track or destroy prototypes. " +
    "Web-aware scopes (request, session, application, websocket) tie a bean's lifetime to an HTTP request, user session, ServletContext, or WebSocket session respectively. " +
    "Custom scopes can be registered via ConfigurableBeanFactory.registerScope().",

  realWorldAnalogy: {
    title: "Shared Office Equipment vs. Personal Stationery",
    body:
      "Singleton scope is like the office printer: there is exactly one, everyone shares it, and it lives as long as the office is open. " +
      "Prototype scope is like a sticky note pad: every time you ask for one you get a brand-new pad, and once you have it the office no longer tracks it. " +
      "Request scope is like a visitor badge: it exists only for the duration of one visit (HTTP request) and is discarded at the door on the way out. " +
      "Session scope is like a long-term contractor's access card: it exists for their entire engagement (user session) and is revoked when they leave."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Singleton Scope (Default)",
      explanation:
        "Spring creates exactly one instance of a singleton bean per ApplicationContext. " +
        "All injection points that declare this bean receive the same object reference. " +
        "Singleton beans must be thread-safe since they are shared. " +
        "They are eagerly instantiated at context startup unless marked @Lazy.",
      code:
`// Singleton is the default — no annotation needed
@Service
public class TaxCalculator {
    public double calculate(double amount) {
        return amount * 0.18;
    }
}

// Verify singleton behaviour
@SpringBootApplication
public class App implements CommandLineRunner {
    @Autowired TaxCalculator t1;
    @Autowired TaxCalculator t2;

    @Override
    public void run(String... args) {
        System.out.println(t1 == t2);  // true — same instance
    }
}

// Lazy singleton — created only on first request
@Service
@Lazy
public class HeavyReportGenerator { ... }`
    },
    {
      step: 2,
      title: "Prototype Scope",
      explanation:
        "Prototype scope creates a new bean instance each time it is requested from the container (via getBean() or injection). " +
        "The container hands off the instance and forgets it — @PreDestroy is NOT called. " +
        "Injecting a prototype into a singleton is a classic pitfall: the singleton is created once, so it captures only one prototype instance.",
      code:
`@Component
@Scope("prototype")           // or @Scope(ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class ShoppingCart {
    private List<String> items = new ArrayList<>();
    public void add(String item) { items.add(item); }
    public List<String> getItems() { return items; }
}

// Correct way to use prototype inside singleton — inject ApplicationContext
@Service
public class CheckoutService {

    @Autowired
    private ApplicationContext ctx;

    public void checkout(String userId) {
        // Gets a FRESH ShoppingCart every call
        ShoppingCart cart = ctx.getBean(ShoppingCart.class);
        cart.add("Item A");
    }
}`
    },
    {
      step: 3,
      title: "Web Scopes: Request and Session",
      explanation:
        "Request scope creates one bean per HTTP request; session scope creates one per HTTP session. " +
        "They require a web-aware ApplicationContext (available in Spring Boot web apps). " +
        "When a request-scoped bean is injected into a singleton, Spring injects a scoped proxy instead of the actual bean.",
      code:
`// Request-scoped bean — one instance per HTTP request
@Component
@RequestScope                         // shortcut for @Scope("request", proxyMode=...)
public class RequestContext {
    private String traceId = UUID.randomUUID().toString();
    public String getTraceId() { return traceId; }
}

// Session-scoped bean — one instance per HTTP session
@Component
@SessionScope
public class UserSession {
    private String username;
    public String getUsername()          { return username; }
    public void   setUsername(String u)  { this.username = u; }
}

// Inject into a singleton controller — Spring creates a proxy
@RestController
public class HomeController {
    @Autowired UserSession userSession;   // actually a CGLIB proxy
}`
    },
    {
      step: 4,
      title: "Scoped Proxies",
      explanation:
        "When a shorter-lived bean (prototype, request, session) is injected into a longer-lived bean (singleton), Spring wraps it in a scoped proxy. " +
        "The proxy holds a reference to the actual bean resolver; each method call on the proxy delegates to the correctly-scoped instance at runtime.",
      code:
`// Explicit scoped proxy declaration
@Component
@Scope(value = "request", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class AuditContext {
    private String action;
    // getters/setters
}

// Without proxyMode, this singleton would capture ONE AuditContext forever
@Service
public class AuditService {

    // Spring injects a CGLIB proxy; actual AuditContext resolved per-request
    @Autowired
    private AuditContext auditContext;

    public void log(String action) {
        auditContext.setAction(action);  // delegates to current request's bean
    }
}`
    }
  ],

  keyTakeaways: [
    "Singleton (default): one instance per ApplicationContext, shared, must be thread-safe.",
    "Prototype: new instance per request; container does not manage destruction.",
    "Request/Session scopes are available only in web-aware contexts (Spring Boot web apps).",
    "Injecting a shorter-lived bean into a singleton requires a scoped proxy to avoid stale-instance bugs.",
    "@Lazy defers singleton creation until first use — useful for expensive beans not always needed.",
    "Prototype beans injected into singletons are a common pitfall — use ApplicationContext.getBean() or a scoped proxy."
  ],

  practiceQuestions: [
    mcq(
      "sbc-scopes-q1",
      "A prototype-scoped bean is injected as a field into a singleton-scoped bean. How many instances of the prototype bean are created during the lifetime of the application?",
      ["One per HTTP request", "One per method call on the singleton", "Exactly one — captured at singleton creation time", "One per ApplicationContext refresh"],
      "Exactly one — captured at singleton creation time",
      "When a prototype is directly injected into a singleton field, Spring creates the prototype once (when creating the singleton) and that single instance is held for the lifetime of the singleton. To get a new prototype per call, use ApplicationContext.getBean() or a scoped proxy."
    ),
    coding(
      "sbc-scopes-c1",
      "Demonstrate the singleton vs prototype difference. Create a Counter bean in prototype scope with an incrementing id (use AtomicInteger). Create a SingletonHolder that injects ApplicationContext and has a getNewCounter() method that fetches a fresh prototype each time. Show that calling getNewCounter() twice returns different instances.",
`import java.util.concurrent.atomic.AtomicInteger;

@Component
@Scope("prototype")
public class Counter {
    private static AtomicInteger idGen = new AtomicInteger(0);
    private final int id = idGen.incrementAndGet();
    // TODO: getId() method
}

@Service
public class SingletonHolder {
    // TODO: inject ApplicationContext
    // TODO: getNewCounter() — returns ctx.getBean(Counter.class)
}

@SpringBootApplication
public class ScopeDemo implements CommandLineRunner {
    // TODO: inject SingletonHolder
    // TODO: run() — call getNewCounter() twice, print ids, assert they differ
}`,
`import java.util.concurrent.atomic.AtomicInteger;

@Component
@Scope("prototype")
public class Counter {
    private static final AtomicInteger idGen = new AtomicInteger(0);
    private final int id = idGen.incrementAndGet();
    public int getId() { return id; }
}

@Service
public class SingletonHolder {
    @Autowired
    private ApplicationContext ctx;

    public Counter getNewCounter() {
        return ctx.getBean(Counter.class);
    }
}

@SpringBootApplication
public class ScopeDemo implements CommandLineRunner {
    @Autowired SingletonHolder holder;

    public static void main(String[] args) {
        SpringApplication.run(ScopeDemo.class, args);
    }

    @Override
    public void run(String... args) {
        Counter c1 = holder.getNewCounter();
        Counter c2 = holder.getNewCounter();
        System.out.println("c1 id: " + c1.getId());   // e.g. 1
        System.out.println("c2 id: " + c2.getId());   // e.g. 2
        System.out.println("Same instance? " + (c1 == c2)); // false
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 5. Auto Configuration
// ─────────────────────────────────────────────
const TOPIC_AUTO_CONFIGURATION = {
  id: "auto-configuration",
  title: "Auto Configuration",
  courseId: "spring-boot-core",
  section: "sbc-internal-arch",
  prev: "bean-scopes",
  next: "starter-projects",

  introduction:
    "Spring Boot Auto Configuration automatically configures beans based on what is on the classpath, what properties you have set, and what beans you have already defined. " +
    "It is triggered by @EnableAutoConfiguration (included in @SpringBootApplication) which loads all configuration classes listed in META-INF/spring/org.springframework.boot.autoconfigure.EnableAutoConfiguration (Spring Boot 3.x) or META-INF/spring.factories (Spring Boot 2.x). " +
    "Each auto-configuration class is heavily annotated with @ConditionalOn* conditions so it only activates when appropriate — for example, DataSourceAutoConfiguration only runs when a JDBC driver is on the classpath and no DataSource bean is already defined. " +
    "You can inspect what was configured and why with the --debug flag or the /actuator/conditions endpoint.",

  realWorldAnalogy: {
    title: "Smart Home vs. Manual Setup",
    body:
      "Imagine moving into a smart home. Without auto-configuration, you'd have to manually wire every light switch, connect every appliance, and configure every thermostat. " +
      "With auto-configuration, the smart home detects what appliances are plugged in and automatically sets them up with sensible defaults. " +
      "If you plug in a coffee machine, it's configured to start at 7 AM. If you never plug one in, no coffee schedule exists. " +
      "You can always override a default setting (override a bean) and the smart home respects your preference over the auto-detected default."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@ConditionalOn* Annotations",
      explanation:
        "Auto-configuration classes use @Conditional annotations to guard each bean definition. " +
        "The most common conditions: @ConditionalOnClass (a class is on the classpath), @ConditionalOnMissingBean (no bean of that type is already defined), @ConditionalOnProperty (a property has a specific value), @ConditionalOnWebApplication (running in a web context).",
      code:
`// Simplified version of DataSourceAutoConfiguration
@Configuration
@ConditionalOnClass({ DataSource.class, EmbeddedDatabaseType.class })
@ConditionalOnMissingBean(type = "io.r2dbc.spi.ConnectionFactory")
@EnableConfigurationProperties(DataSourceProperties.class)
public class DataSourceAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean                // back off if user defines their own
    @ConditionalOnSingleCandidate(DataSource.class)
    public DataSourceTransactionManager transactionManager(DataSource ds) {
        return new DataSourceTransactionManager(ds);
    }
}

// Your own DataSource definition → disables the auto-configured one
@Configuration
public class MyDataSourceConfig {
    @Bean
    public DataSource dataSource() {
        HikariDataSource ds = new HikariDataSource();
        ds.setJdbcUrl("jdbc:mysql://localhost:3306/mydb");
        return ds;
    }
}`
    },
    {
      step: 2,
      title: "Registration via AutoConfiguration.imports",
      explanation:
        "Spring Boot 3.x discovers auto-configuration classes from META-INF/spring/org.springframework.boot.autoconfigure.EnableAutoConfiguration. " +
        "Each line names a fully-qualified auto-configuration class. " +
        "Spring Boot 2.x used META-INF/spring.factories with the same key. " +
        "You can write your own auto-configuration by creating a @Configuration class with conditions and registering it in this file.",
      code:
`# META-INF/spring/org.springframework.boot.autoconfigure.EnableAutoConfiguration
# (Spring Boot 3.x format)
com.example.mylib.MyLibAutoConfiguration

# ──────────────────────────────────────────
# The auto-configuration class itself
@Configuration
@ConditionalOnClass(MyLibClient.class)
@EnableConfigurationProperties(MyLibProperties.class)
public class MyLibAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean
    public MyLibClient myLibClient(MyLibProperties props) {
        return new MyLibClient(props.getApiKey(), props.getBaseUrl());
    }
}

# application.properties
mylib.api-key=abc123
mylib.base-url=https://api.mylib.io`
    },
    {
      step: 3,
      title: "Debugging Auto Configuration",
      explanation:
        "Run with --debug flag or set logging.level.org.springframework.boot.autoconfigure=DEBUG to see a conditions evaluation report listing which auto-configurations matched, which did not, and why. " +
        "Spring Boot Actuator's /actuator/conditions endpoint provides the same report over HTTP. " +
        "Use spring.autoconfigure.exclude to disable specific auto-configurations.",
      code:
`# application.properties — disable specific auto-config
spring.autoconfigure.exclude=org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration

# Or via annotation
@SpringBootApplication(exclude = { SecurityAutoConfiguration.class })
public class DemoApplication { ... }

# Enable debug report
logging.level.org.springframework.boot.autoconfigure=DEBUG

# Run with --debug flag
java -jar app.jar --debug

# ConditionEvaluationReport output (excerpt):
# Positive matches:
#   DataSourceAutoConfiguration matched:
#     - @ConditionalOnClass found required classes 'javax.sql.DataSource' (OnClassCondition)
# Negative matches:
#   MongoAutoConfiguration:
#     - @ConditionalOnClass did not find required class 'com.mongodb.MongoClient'`
    }
  ],

  keyTakeaways: [
    "Auto-configuration reads class lists from META-INF/spring/*.EnableAutoConfiguration and activates each conditionally.",
    "@ConditionalOnClass, @ConditionalOnMissingBean, and @ConditionalOnProperty are the most common guards.",
    "Define your own bean to override an auto-configured one — Spring backs off via @ConditionalOnMissingBean.",
    "Run with --debug or check /actuator/conditions to understand what was auto-configured and why.",
    "Use spring.autoconfigure.exclude (or @SpringBootApplication(exclude=...)) to disable unwanted auto-configurations.",
    "Auto-configuration is non-invasive: it only activates when its conditions are met and never overrides explicit user beans."
  ],

  practiceQuestions: [
    mcq(
      "sbc-autoconf-q1",
      "Which @Conditional annotation prevents an auto-configured bean from being created when the developer has already defined a bean of the same type?",
      ["@ConditionalOnClass", "@ConditionalOnProperty", "@ConditionalOnMissingBean", "@ConditionalOnWebApplication"],
      "@ConditionalOnMissingBean",
      "@ConditionalOnMissingBean checks whether a bean of the specified type (or the return type of the method) already exists in the context. If it does, the auto-configured bean is skipped, allowing user-defined beans to take precedence."
    ),
    coding(
      "sbc-autoconf-c1",
      "Write a custom auto-configuration for a hypothetical 'AuditLogger' library. Create AuditLoggerProperties (enabled flag + log-level), AuditLogger bean, and AuditLoggerAutoConfiguration that only activates when AuditLogger is on the classpath and the property 'audit.enabled=true'. Show the META-INF registration line.",
`public class AuditLoggerProperties {
    // TODO: fields: enabled (boolean), logLevel (String default "INFO")
    // TODO: getters/setters
}

public class AuditLogger {
    // TODO: constructor accepting AuditLoggerProperties
    // TODO: log(String message) method
}

// TODO: @Configuration auto-config class with:
//   @ConditionalOnClass(AuditLogger.class)
//   @ConditionalOnProperty(prefix="audit", name="enabled", havingValue="true")
//   @EnableConfigurationProperties(AuditLoggerProperties.class)
//   @Bean @ConditionalOnMissingBean for AuditLogger

// TODO: show META-INF/spring/...EnableAutoConfiguration line`,
`@ConfigurationProperties(prefix = "audit")
public class AuditLoggerProperties {
    private boolean enabled = false;
    private String logLevel = "INFO";
    public boolean isEnabled()            { return enabled; }
    public void    setEnabled(boolean e)  { this.enabled = e; }
    public String  getLogLevel()          { return logLevel; }
    public void    setLogLevel(String l)  { this.logLevel = l; }
}

public class AuditLogger {
    private final AuditLoggerProperties props;
    public AuditLogger(AuditLoggerProperties props) { this.props = props; }
    public void log(String message) {
        System.out.println("[" + props.getLogLevel() + "] AUDIT: " + message);
    }
}

@Configuration
@ConditionalOnClass(AuditLogger.class)
@ConditionalOnProperty(prefix = "audit", name = "enabled", havingValue = "true")
@EnableConfigurationProperties(AuditLoggerProperties.class)
public class AuditLoggerAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean
    public AuditLogger auditLogger(AuditLoggerProperties props) {
        return new AuditLogger(props);
    }
}

// META-INF/spring/org.springframework.boot.autoconfigure.EnableAutoConfiguration:
// com.example.auditlib.AuditLoggerAutoConfiguration`
    )
  ]
};

// ─────────────────────────────────────────────
// 6. Starter Projects
// ─────────────────────────────────────────────
const TOPIC_STARTER_PROJECTS = {
  id: "starter-projects",
  title: "Starter Projects",
  courseId: "spring-boot-core",
  section: "sbc-internal-arch",
  prev: "auto-configuration",
  next: "embedded-servers",

  introduction:
    "Spring Boot Starter POMs are curated dependency descriptors that bundle all the libraries needed for a particular feature or technology. " +
    "Instead of searching for compatible versions of a dozen libraries, you add a single starter and Spring Boot's parent POM manages all version alignment. " +
    "Each starter follows the naming convention spring-boot-starter-{feature} (e.g., spring-boot-starter-web, spring-boot-starter-data-jpa, spring-boot-starter-security). " +
    "Starters bring transitive dependencies AND the corresponding auto-configuration on the classpath so the feature works out-of-the-box. " +
    "The spring-boot-starter-parent POM provides default plugin configurations, resource filtering, and the dependency management BOM.",

  realWorldAnalogy: {
    title: "Meal Kit Delivery Service",
    body:
      "Before meal-kit services, cooking a new dish meant researching the recipe, identifying every ingredient, buying each from a different store, and worrying whether they all worked together. " +
      "A meal kit (starter) delivers all pre-portioned, compatible ingredients in one box with an instruction card. " +
      "You don't manage individual ingredient versions — they're all selected to work together. " +
      "If you want to swap one ingredient (override a dependency version), you can, but the defaults are well-chosen. " +
      "Spring Boot's BOM (Bill of Materials) is the meal-kit provider's supplier contract ensuring every ingredient batch is compatible."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Core Starters and What They Include",
      explanation:
        "spring-boot-starter-web pulls in Spring MVC, Tomcat, Jackson, and validation. " +
        "spring-boot-starter-data-jpa pulls in Spring Data JPA, Hibernate ORM, and Spring JDBC. " +
        "spring-boot-starter-security adds Spring Security with sensible defaults. " +
        "spring-boot-starter-test includes JUnit 5, Mockito, AssertJ, and MockMvc.",
      code:
`<!-- pom.xml — Web + JPA + Security + Test starters -->
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.2.0</version>
</parent>

<dependencies>
    <!-- Spring MVC + Tomcat + Jackson -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>

    <!-- Spring Data JPA + Hibernate -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>

    <!-- Spring Security -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-security</artifactId>
    </dependency>

    <!-- JUnit 5 + Mockito + AssertJ -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-test</artifactId>
        <scope>test</scope>
    </dependency>
</dependencies>`
    },
    {
      step: 2,
      title: "Overriding Versions and Excluding Transitive Dependencies",
      explanation:
        "The parent POM's dependencyManagement section pins versions. " +
        "Override a single version by setting its property in your POM. " +
        "Exclude a transitive dependency when you want to swap it (e.g., replace Tomcat with Jetty or Undertow).",
      code:
`<properties>
    <!-- Override the Jackson version managed by the parent BOM -->
    <jackson.version>2.16.1</jackson.version>
</properties>

<!-- Swap Tomcat for Undertow -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
    <exclusions>
        <exclusion>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-tomcat</artifactId>
        </exclusion>
    </exclusions>
</dependency>

<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-undertow</artifactId>
</dependency>`
    },
    {
      step: 3,
      title: "Creating a Custom Starter",
      explanation:
        "A custom starter is a pair of Maven modules: an autoconfigure module (the @Configuration classes and conditions) and a starter module (a minimal POM that depends on the autoconfigure module plus any required libraries). " +
        "Following this split lets consumers exclude the autoconfigure logic while keeping the library dependencies if they need them.",
      code:
`<!-- my-audit-spring-boot-starter/pom.xml -->
<artifactId>my-audit-spring-boot-starter</artifactId>
<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter</artifactId>  <!-- base starter -->
    </dependency>
    <dependency>
        <groupId>com.example</groupId>
        <artifactId>my-audit-spring-boot-autoconfigure</artifactId>
        <version>\${project.version}</version>
    </dependency>
</dependencies>

<!-- my-audit-spring-boot-autoconfigure/pom.xml contains the @Configuration class -->
<!-- META-INF/spring/org.springframework.boot.autoconfigure.EnableAutoConfiguration: -->
<!-- com.example.audit.AuditAutoConfiguration                                        -->`
    }
  ],

  keyTakeaways: [
    "Starters are curated dependency bundles that bring compatible libraries + auto-configuration in one artifact.",
    "spring-boot-starter-parent provides dependency version management, plugin defaults, and resource filtering.",
    "Override a managed version by setting its property key (e.g., <jackson.version>) in your POM.",
    "Exclude transitive dependencies with <exclusions> to swap implementations (e.g., Tomcat → Undertow).",
    "A custom starter consists of an autoconfigure module and a thin starter POM that depends on it.",
    "Starters follow the naming convention: spring-boot-starter-{technology} for official, {vendor}-spring-boot-starter for third-party."
  ],

  practiceQuestions: [
    mcq(
      "sbc-starters-q1",
      "Which starter should you add to get Spring MVC, an embedded Tomcat server, and Jackson JSON support in one dependency?",
      ["spring-boot-starter", "spring-boot-starter-tomcat", "spring-boot-starter-web", "spring-boot-starter-mvc"],
      "spring-boot-starter-web",
      "spring-boot-starter-web is the composite starter for building web applications. It transitively includes spring-webmvc, spring-boot-starter-tomcat (embedded Tomcat), spring-boot-starter-json (Jackson), and validation support."
    ),
    coding(
      "sbc-starters-c1",
      "Write a pom.xml snippet for a Spring Boot 3.2 app that: uses spring-boot-starter-web but replaces Tomcat with Jetty, adds spring-boot-starter-data-jpa with H2, and overrides the Hibernate version to 6.4.0.Final.",
`<!-- TODO: parent block for spring-boot-starter-parent 3.2.0 -->

<properties>
    <!-- TODO: override hibernate.version -->
</properties>

<dependencies>
    <!-- TODO: spring-boot-starter-web excluding tomcat -->
    <!-- TODO: spring-boot-starter-jetty -->
    <!-- TODO: spring-boot-starter-data-jpa -->
    <!-- TODO: h2 runtime dependency -->
</dependencies>`,
`<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.2.0</version>
</parent>

<properties>
    <hibernate.version>6.4.0.Final</hibernate.version>
</properties>

<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
        <exclusions>
            <exclusion>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-starter-tomcat</artifactId>
            </exclusion>
        </exclusions>
    </dependency>

    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-jetty</artifactId>
    </dependency>

    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>

    <dependency>
        <groupId>com.h2database</groupId>
        <artifactId>h2</artifactId>
        <scope>runtime</scope>
    </dependency>
</dependencies>`
    )
  ]
};

// ─────────────────────────────────────────────
// 7. Embedded Servers
// ─────────────────────────────────────────────
const TOPIC_EMBEDDED_SERVERS = {
  id: "embedded-servers",
  title: "Embedded Servers",
  courseId: "spring-boot-core",
  section: "sbc-internal-arch",
  prev: "starter-projects",
  next: "dispatcher-servlet",

  introduction:
    "Spring Boot embeds an HTTP server (Tomcat, Jetty, or Undertow) directly inside your application JAR, eliminating the need to deploy a WAR file to an external container. " +
    "The embedded server is auto-configured via EmbeddedWebServerFactoryCustomizerAutoConfiguration and exposes a rich set of properties under the server.* namespace. " +
    "This packaging model enables cloud-native, 'fat-jar' deployments: java -jar app.jar starts a fully self-contained web application. " +
    "You can customize the server (port, SSL, compression, connection pool) through application.properties or by registering a WebServerFactoryCustomizer bean.",

  realWorldAnalogy: {
    title: "Food Truck vs. Restaurant Lease",
    body:
      "Traditional WAR deployment is like leasing a restaurant space: the building (app server) exists independently, and you bring your food (app) to operate inside it. " +
      "An embedded server is like a food truck: the kitchen is built into the vehicle. You drive the whole truck (java -jar) wherever you want — no lease, no landlord, no waiting for the building to be ready. " +
      "You can swap the truck's kitchen equipment (Tomcat → Jetty) by changing a dependency, and the truck's configuration (server port, SSL) travels with it in a config file."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Switching Between Embedded Servers",
      explanation:
        "The default embedded server is Tomcat (included via spring-boot-starter-tomcat inside spring-boot-starter-web). " +
        "To switch to Jetty or Undertow, exclude the Tomcat starter and add the desired server starter. " +
        "All three implement the WebServer interface so the rest of Spring Boot is unaffected.",
      code:
`<!-- Switch to Jetty -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
    <exclusions>
        <exclusion>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-tomcat</artifactId>
        </exclusion>
    </exclusions>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-jetty</artifactId>
</dependency>

<!-- Switch to Undertow (best async throughput) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-undertow</artifactId>
</dependency>`
    },
    {
      step: 2,
      title: "Common server.* Properties",
      explanation:
        "Spring Boot exposes hundreds of server configuration properties. " +
        "The most commonly used control the port, context path, SSL, HTTP/2, access logs, and connection limits. " +
        "All are read by EmbeddedWebServerFactoryCustomizerAutoConfiguration and applied before the server starts.",
      code:
`# application.properties

# Port (default 8080; 0 = random)
server.port=8443

# Context path
server.servlet.context-path=/api

# SSL
server.ssl.enabled=true
server.ssl.key-store=classpath:keystore.p12
server.ssl.key-store-password=changeit
server.ssl.key-store-type=PKCS12

# HTTP/2 (requires SSL on most JVMs)
server.http2.enabled=true

# Compression
server.compression.enabled=true
server.compression.mime-types=application/json,text/html
server.compression.min-response-size=2048

# Tomcat thread pool
server.tomcat.threads.max=200
server.tomcat.threads.min-spare=10
server.tomcat.connection-timeout=20s`
    },
    {
      step: 3,
      title: "WebServerFactoryCustomizer",
      explanation:
        "For programmatic customization beyond properties, implement WebServerFactoryCustomizer<TomcatServletWebServerFactory> (or the Jetty/Undertow equivalent). " +
        "This bean is called before the server starts, giving you full control over connectors, valves, and protocol handlers.",
      code:
`@Component
public class TomcatCustomizer
        implements WebServerFactoryCustomizer<TomcatServletWebServerFactory> {

    @Override
    public void customize(TomcatServletWebServerFactory factory) {
        // Add an HTTP connector on port 8080 while HTTPS runs on 8443
        factory.addAdditionalTomcatConnectors(createHttpConnector());
    }

    private Connector createHttpConnector() {
        Connector connector = new Connector(TomcatServletWebServerFactory.DEFAULT_PROTOCOL);
        connector.setScheme("http");
        connector.setPort(8080);
        connector.setSecure(false);
        connector.setRedirectPort(8443);
        return connector;
    }
}`
    },
    {
      step: 4,
      title: "Reactive Web with Netty",
      explanation:
        "When you use spring-boot-starter-webflux instead of spring-boot-starter-web, Spring Boot embeds Netty as the default reactive server (Reactor Netty). " +
        "Netty is non-blocking and event-loop-based, suited for high-concurrency reactive pipelines. " +
        "You can still switch to Tomcat or Jetty in reactive mode if needed.",
      code:
`<!-- Reactive stack — Netty is the default embedded server -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webflux</artifactId>
</dependency>

// Reactive controller using WebFlux
@RestController
public class ReactiveController {

    @GetMapping("/flux")
    public Flux<String> streamItems() {
        return Flux.just("item1", "item2", "item3")
                   .delayElements(Duration.ofMillis(100));
    }
}`
    }
  ],

  keyTakeaways: [
    "Spring Boot embeds Tomcat (default), Jetty, or Undertow — no external app server required.",
    "Fat JARs are started with `java -jar app.jar`; the embedded server starts automatically.",
    "Customize via server.* properties in application.properties for common settings.",
    "Use WebServerFactoryCustomizer for programmatic, type-safe server configuration.",
    "WebFlux apps use Reactor Netty by default instead of Tomcat.",
    "Switching servers is a dependency swap — replace spring-boot-starter-tomcat with the target server's starter."
  ],

  practiceQuestions: [
    mcq(
      "sbc-embedded-q1",
      "Which embedded server does Spring Boot use by default when spring-boot-starter-web is on the classpath?",
      ["Jetty", "Undertow", "Netty", "Tomcat"],
      "Tomcat",
      "spring-boot-starter-web includes spring-boot-starter-tomcat as a transitive dependency, making Tomcat the default embedded server. You can replace it by excluding this starter and adding spring-boot-starter-jetty or spring-boot-starter-undertow."
    ),
    coding(
      "sbc-embedded-c1",
      "Write a WebServerFactoryCustomizer for Tomcat that: sets the maximum number of threads to 150, sets the minimum spare threads to 20, and disables the default error page by adding a Tomcat ErrorValve replacement. Also show the equivalent application.properties settings.",
`@Component
public class MyTomcatCustomizer
        implements WebServerFactoryCustomizer<TomcatServletWebServerFactory> {

    @Override
    public void customize(TomcatServletWebServerFactory factory) {
        // TODO: set max threads to 150
        // TODO: set min spare threads to 20
        // TODO: add a Valve that logs all requests (AccessLogValve)
    }
}

# TODO: equivalent application.properties for threads`,
`@Component
public class MyTomcatCustomizer
        implements WebServerFactoryCustomizer<TomcatServletWebServerFactory> {

    @Override
    public void customize(TomcatServletWebServerFactory factory) {
        factory.addConnectorCustomizers(connector -> {
            ProtocolHandler handler = connector.getProtocolHandler();
            if (handler instanceof AbstractProtocol<?> proto) {
                proto.setMaxThreads(150);
                proto.setMinSpareThreads(20);
            }
        });

        // Add access log valve
        AccessLogValve accessLog = new AccessLogValve();
        accessLog.setPattern("%h %l %u %t \"%r\" %s %b");
        accessLog.setSuffix(".log");
        factory.addEngineValves(accessLog);
    }
}

# application.properties equivalent:
# server.tomcat.threads.max=150
# server.tomcat.threads.min-spare=20
# server.tomcat.accesslog.enabled=true
# server.tomcat.accesslog.pattern=%h %l %u %t "%r" %s %b`
    )
  ]
};

// ─────────────────────────────────────────────
// 8. DispatcherServlet
// ─────────────────────────────────────────────
const TOPIC_DISPATCHER_SERVLET = {
  id: "dispatcher-servlet",
  title: "DispatcherServlet",
  courseId: "spring-boot-core",
  section: "sbc-internal-arch",
  prev: "embedded-servers",
  next: "entity-mapping",

  introduction:
    "DispatcherServlet is the Front Controller at the heart of Spring MVC. " +
    "Every HTTP request to a Spring Boot web application flows through a single DispatcherServlet which orchestrates the full request processing pipeline: handler mapping → handler adapter → controller execution → return value handling → view resolution → response writing. " +
    "Spring Boot auto-configures DispatcherServlet via DispatcherServletAutoConfiguration, mapping it to '/' by default. " +
    "Understanding its pipeline helps you know where interceptors, exception handlers, message converters, and view resolvers plug in.",

  realWorldAnalogy: {
    title: "Airport Check-In Desk",
    body:
      "Think of DispatcherServlet as a central check-in supervisor at an airport. " +
      "Every passenger (HTTP request) arrives at the supervisor's desk regardless of their destination. " +
      "The supervisor consults a routing board (HandlerMapping) to find the right gate agent (controller method). " +
      "The gate agent checks the passenger's documents (request body, parameters), processes their booking (business logic), and hands back a boarding pass (response body). " +
      "If anything goes wrong (exception), a special desk (ExceptionResolver) handles it. " +
      "The supervisor ensures the whole flow happens in order, even though they never personally check in any passenger."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Request Processing Pipeline",
      explanation:
        "When a request arrives: (1) DispatcherServlet calls HandlerMapping.getHandler() to find the matching controller method plus any interceptors. " +
        "(2) It calls HandlerAdapter.handle() to invoke the controller (most commonly RequestMappingHandlerAdapter for @RequestMapping methods). " +
        "(3) The controller returns a ModelAndView or writes directly to the response. " +
        "(4) HandlerExceptionResolver handles any thrown exceptions. " +
        "(5) ViewResolver resolves a view name to a View if applicable. " +
        "(6) The View renders the response.",
      code:
`// The full pipeline in pseudo-code mirrors what DispatcherServlet.doDispatch() does:

// 1. Find handler + interceptor chain
HandlerExecutionChain chain = handlerMapping.getHandler(request);

// 2. Pre-handle interceptors
chain.applyPreHandle(request, response);

// 3. Invoke the handler (controller method) via adapter
HandlerAdapter adapter = getHandlerAdapter(chain.getHandler());
ModelAndView mv = adapter.handle(request, response, chain.getHandler());

// 4. Post-handle interceptors
chain.applyPostHandle(request, response, mv);

// 5. Resolve and render view (or skip for @ResponseBody)
processDispatchResult(request, response, chain, mv, exception);`
    },
    {
      step: 2,
      title: "HandlerMapping and Handler Adapters",
      explanation:
        "RequestMappingHandlerMapping scans @Controller/@RestController classes for @RequestMapping methods and builds an internal route table. " +
        "RequestMappingHandlerAdapter invokes those methods, handling argument resolution (@RequestBody, @PathVariable, @RequestParam) and return value handling (@ResponseBody, ResponseEntity).",
      code:
`@RestController
@RequestMapping("/products")
public class ProductController {

    // Mapped by RequestMappingHandlerMapping to GET /products/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProduct(@PathVariable Long id) {
        // RequestMappingHandlerAdapter resolves @PathVariable automatically
        // @ResponseBody + Jackson converts Product to JSON
        return ResponseEntity.ok(new Product(id, "Widget"));
    }

    // POST /products — @RequestBody resolved by MappingJackson2HttpMessageConverter
    @PostMapping
    public ResponseEntity<Product> create(@RequestBody Product product) {
        return ResponseEntity.status(HttpStatus.CREATED).body(product);
    }
}`
    },
    {
      step: 3,
      title: "Interceptors and Filters",
      explanation:
        "HandlerInterceptors plug into the DispatcherServlet pipeline (preHandle / postHandle / afterCompletion). " +
        "Servlet Filters run outside the DispatcherServlet, before it processes the request. " +
        "Use filters for cross-cutting concerns that are independent of Spring MVC (authentication tokens, CORS). " +
        "Use interceptors for concerns that need access to HandlerMethod metadata (logging, performance timing).",
      code:
`// Interceptor — plugs inside DispatcherServlet
@Component
public class TimingInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(HttpServletRequest req, HttpServletResponse res, Object handler) {
        req.setAttribute("startTime", System.currentTimeMillis());
        return true;  // continue processing
    }

    @Override
    public void afterCompletion(HttpServletRequest req, HttpServletResponse res,
                                Object handler, Exception ex) {
        long elapsed = System.currentTimeMillis() - (long) req.getAttribute("startTime");
        System.out.println(req.getRequestURI() + " took " + elapsed + " ms");
    }
}

// Register interceptors
@Configuration
public class WebMvcConfig implements WebMvcConfigurer {
    @Autowired TimingInterceptor timingInterceptor;

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(timingInterceptor).addPathPatterns("/api/**");
    }
}`
    },
    {
      step: 4,
      title: "Global Exception Handling with @ControllerAdvice",
      explanation:
        "@ControllerAdvice combined with @ExceptionHandler provides centralized exception handling across all controllers. " +
        "It integrates with HandlerExceptionResolver in the DispatcherServlet pipeline. " +
        "@RestControllerAdvice is the @ResponseBody-enabled variant for REST APIs.",
      code:
`@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public ErrorResponse handleNotFound(ResourceNotFoundException ex) {
        return new ErrorResponse("NOT_FOUND", ex.getMessage());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ErrorResponse handleValidation(MethodArgumentNotValidException ex) {
        String msg = ex.getBindingResult().getFieldErrors()
                       .stream()
                       .map(fe -> fe.getField() + ": " + fe.getDefaultMessage())
                       .collect(Collectors.joining(", "));
        return new ErrorResponse("VALIDATION_ERROR", msg);
    }

    record ErrorResponse(String code, String message) {}
}`
    }
  ],

  keyTakeaways: [
    "DispatcherServlet is the single Front Controller that routes all HTTP requests in a Spring MVC app.",
    "The pipeline: HandlerMapping → HandlerAdapter → Controller → ReturnValueHandler → ViewResolver.",
    "RequestMappingHandlerMapping builds a route table from @RequestMapping annotations.",
    "HandlerInterceptors have access to handler metadata; Servlet Filters do not.",
    "@ControllerAdvice + @ExceptionHandler centralizes exception handling across all controllers.",
    "Spring Boot auto-configures DispatcherServlet mapped to '/' via DispatcherServletAutoConfiguration."
  ],

  practiceQuestions: [
    mcq(
      "sbc-dispatcher-q1",
      "Which component in the DispatcherServlet pipeline is responsible for converting @RequestBody JSON into a Java object?",
      ["HandlerMapping", "ViewResolver", "HttpMessageConverter", "HandlerInterceptor"],
      "HttpMessageConverter",
      "HttpMessageConverters (e.g., MappingJackson2HttpMessageConverter) read the request body and deserialize it to the target type when @RequestBody is present, and serialize the return value to JSON when @ResponseBody is present."
    ),
    coding(
      "sbc-dispatcher-c1",
      "Create a HandlerInterceptor that logs the HTTP method, URI, and response status for every request to /api/**. Register it via WebMvcConfigurer. Also add a @RestControllerAdvice that catches IllegalArgumentException and returns a 400 Bad Request with a JSON error body.",
`public class RequestLoggingInterceptor implements HandlerInterceptor {
    // TODO: preHandle — log method + URI
    // TODO: afterCompletion — log response status
}

@Configuration
public class WebConfig implements WebMvcConfigurer {
    // TODO: register RequestLoggingInterceptor for /api/**
}

// TODO: @RestControllerAdvice handling IllegalArgumentException → 400`,
`public class RequestLoggingInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(HttpServletRequest req, HttpServletResponse res, Object handler) {
        System.out.println(">>> " + req.getMethod() + " " + req.getRequestURI());
        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest req, HttpServletResponse res,
                                Object handler, Exception ex) {
        System.out.println("<<< " + res.getStatus() + " " + req.getRequestURI());
    }
}

@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(new RequestLoggingInterceptor())
                .addPathPatterns("/api/**");
    }
}

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(IllegalArgumentException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, String> handleIllegalArg(IllegalArgumentException ex) {
        return Map.of("error", "BAD_REQUEST", "message", ex.getMessage());
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 9. Entity Mapping
// ─────────────────────────────────────────────
const TOPIC_ENTITY_MAPPING = {
  id: "entity-mapping",
  title: "Entity Mapping",
  courseId: "spring-boot-core",
  section: "sbc-data-jpa",
  prev: "dispatcher-servlet",
  next: "repositories",

  introduction:
    "JPA (Java Persistence API) maps Java objects to relational database tables using annotations. " +
    "An entity is a POJO annotated with @Entity whose instances correspond to rows in a table. " +
    "The mapping is declared declaratively: @Table specifies the table name, @Column customizes column details, @Id marks the primary key, and @GeneratedValue configures key generation strategy. " +
    "Spring Boot auto-configures a JPA EntityManagerFactory and transaction management when spring-boot-starter-data-jpa is on the classpath. " +
    "Hibernate is the default JPA provider.",

  realWorldAnalogy: {
    title: "Form and Filing Cabinet",
    body:
      "An entity class is like a standardized paper form (e.g., an employee form) that defines fields: name, department, salary. " +
      "The database table is like a filing cabinet drawer where each filled form (entity instance) is filed as one record (row). " +
      "@Column is like printing a specific label on each field line — it tells the filing system which cabinet column to store the data in. " +
      "@Id is like the unique employee number pre-printed at the top of each form, ensuring every record can be uniquely identified and retrieved."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Basic Entity Mapping",
      explanation:
        "@Entity marks a class as a JPA entity. " +
        "@Table(name) overrides the default table name (which equals the class name). " +
        "@Id marks the primary key field. " +
        "@GeneratedValue(strategy) chooses key generation: IDENTITY (auto-increment), SEQUENCE (DB sequence), TABLE (JPA table), AUTO (JPA picks).",
      code:
`import jakarta.persistence.*;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "product_name", nullable = false, length = 100)
    private String name;

    @Column(precision = 10, scale = 2)
    private BigDecimal price;

    @Column(name = "in_stock", columnDefinition = "BOOLEAN DEFAULT TRUE")
    private boolean inStock = true;

    // JPA requires a no-arg constructor
    protected Product() {}

    public Product(String name, BigDecimal price) {
        this.name  = name;
        this.price = price;
    }

    // getters / setters
}`
    },
    {
      step: 2,
      title: "Embedded Objects with @Embeddable",
      explanation:
        "@Embeddable marks a class whose fields are mapped into the owner entity's table rather than a separate table. " +
        "@Embedded in the owning entity includes the embedded object's columns inline. " +
        "@AttributeOverride lets you rename columns when the same embeddable is used multiple times.",
      code:
`@Embeddable
public class Address {
    private String street;
    private String city;

    @Column(length = 10)
    private String zipCode;
}

@Entity
@Table(name = "customers")
public class Customer {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Embedded
    private Address shippingAddress;

    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "street",  column = @Column(name = "billing_street")),
        @AttributeOverride(name = "city",    column = @Column(name = "billing_city")),
        @AttributeOverride(name = "zipCode", column = @Column(name = "billing_zip"))
    })
    private Address billingAddress;
}`
    },
    {
      step: 3,
      title: "Lifecycle Callbacks and @Transient",
      explanation:
        "JPA lifecycle callbacks (@PrePersist, @PostPersist, @PreUpdate, @PostLoad, etc.) let you run logic at entity lifecycle events without touching repository code. " +
        "@Transient marks a field that should NOT be persisted to the database.",
      code:
`@Entity
@Table(name = "orders")
public class Order {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Transient                    // not persisted — computed at runtime
    private String displayLabel;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    @PostLoad
    protected void computeDisplayLabel() {
        displayLabel = "Order#" + id + " (" + createdAt.toLocalDate() + ")";
    }
}`
    },
    {
      step: 4,
      title: "Spring Boot JPA Auto-Configuration",
      explanation:
        "Add spring-boot-starter-data-jpa and a database driver; Spring Boot auto-configures the DataSource, EntityManagerFactory, and PlatformTransactionManager. " +
        "application.properties controls the dialect, DDL mode, and SQL logging.",
      code:
`# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/shopdb
spring.datasource.username=root
spring.datasource.password=secret

# Hibernate DDL (create, create-drop, validate, update, none)
spring.jpa.hibernate.ddl-auto=update

# Show SQL in logs
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# Dialect (usually auto-detected)
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect`
    }
  ],

  keyTakeaways: [
    "@Entity marks a POJO for JPA persistence; @Table customizes the table name.",
    "@Id + @GeneratedValue define the primary key and its generation strategy.",
    "@Column customizes column names, nullability, length, and precision.",
    "@Embeddable / @Embedded maps value objects into the owner's table without a join.",
    "JPA lifecycle callbacks (@PrePersist, @PreUpdate, @PostLoad) run on entity lifecycle events.",
    "@Transient excludes a field from persistence; Spring Boot auto-configures JPA from application.properties."
  ],

  practiceQuestions: [
    mcq(
      "sbc-entity-q1",
      "Which GenerationType should you use for MySQL auto-increment primary keys to let the database generate the key value?",
      ["GenerationType.SEQUENCE", "GenerationType.TABLE", "GenerationType.IDENTITY", "GenerationType.AUTO"],
      "GenerationType.IDENTITY",
      "IDENTITY delegates key generation to the database column's auto-increment feature, which is the native strategy for MySQL, PostgreSQL SERIAL, and SQL Server IDENTITY columns. SEQUENCE uses a DB sequence object (better for batching), TABLE uses a JPA-managed table, and AUTO lets Hibernate pick."
    ),
    coding(
      "sbc-entity-c1",
      "Create an Employee entity mapped to a table 'employees' with: id (auto-generated), firstName, lastName (not null, max 50), email (unique), salary (BigDecimal, precision 10 scale 2), an embedded Address (street, city, zipCode), and @PrePersist to set a hireDate to today.",
`import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

// TODO: @Embeddable Address class with street, city, zipCode

@Entity
@Table(name = "employees")
public class Employee {
    // TODO: id — auto-generated
    // TODO: firstName
    // TODO: lastName — not null, max 50
    // TODO: email — unique
    // TODO: salary — precision 10, scale 2
    // TODO: @Embedded address
    // TODO: hireDate
    // TODO: @PrePersist setHireDate
}`,
`@Embeddable
public class Address {
    private String street;
    private String city;
    @Column(length = 10)
    private String zipCode;
    // getters/setters omitted for brevity
}

@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 50)
    private String lastName;

    @Column(unique = true)
    private String email;

    @Column(precision = 10, scale = 2)
    private BigDecimal salary;

    @Embedded
    private Address address;

    private LocalDate hireDate;

    protected Employee() {}

    public Employee(String firstName, String lastName, String email, BigDecimal salary) {
        this.firstName = firstName;
        this.lastName  = lastName;
        this.email     = email;
        this.salary    = salary;
    }

    @PrePersist
    protected void setHireDate() {
        this.hireDate = LocalDate.now();
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 10. Repositories
// ─────────────────────────────────────────────
const TOPIC_REPOSITORIES = {
  id: "repositories",
  title: "Repositories",
  courseId: "spring-boot-core",
  section: "sbc-data-jpa",
  prev: "entity-mapping",
  next: "jpql",

  introduction:
    "Spring Data JPA's repository abstraction eliminates boilerplate DAO code. " +
    "By extending JpaRepository<T, ID> you get a full suite of CRUD operations, pagination, and sorting without writing a single SQL statement. " +
    "Spring Data generates the implementation at startup by inspecting the interface and creating a JPA-backed proxy. " +
    "Beyond the built-in methods, you can declare query methods by following a naming convention (findByLastNameAndAgeGreaterThan), annotate methods with @Query for JPQL or native SQL, and use @Modifying for update/delete operations. " +
    "@Transactional is applied automatically to write methods in the base repository.",

  realWorldAnalogy: {
    title: "Library Catalog System",
    body:
      "Before computerized catalogs, finding a book meant asking a librarian (writing a DAO) who manually searched card drawers. " +
      "Spring Data JPA is like a smart catalog computer: you describe what you want ('findByAuthorAndPublishedYearAfter') and the system figures out the lookup query automatically. " +
      "The catalog already knows how to do basic operations — check out (save), return (delete), look up by ID (findById) — without you having to explain the mechanics. " +
      "For complex searches you can type a custom query directly into the terminal (@Query), and the system executes it precisely."
  },

  conceptSteps: [
    {
      step: 1,
      title: "JpaRepository and Built-in Methods",
      explanation:
        "JpaRepository<T, ID> extends PagingAndSortingRepository which extends CrudRepository. " +
        "You get: save(), saveAll(), findById(), findAll(), findAll(Pageable), findAll(Sort), deleteById(), delete(), count(), existsById(), and flush()/saveAndFlush() for immediate persistence.",
      code:
`import org.springframework.data.jpa.repository.JpaRepository;

// No implementation needed — Spring generates it
public interface ProductRepository extends JpaRepository<Product, Long> {
    // Inherited from JpaRepository:
    // Product save(Product entity)
    // Optional<Product> findById(Long id)
    // List<Product> findAll()
    // void deleteById(Long id)
    // long count()
    // boolean existsById(Long id)
    // Page<Product> findAll(Pageable pageable)
    // List<Product> findAll(Sort sort)
}

// Usage in a service
@Service
@Transactional
public class ProductService {
    private final ProductRepository repo;
    public ProductService(ProductRepository repo) { this.repo = repo; }

    public Product create(Product p)       { return repo.save(p); }
    public Optional<Product> get(Long id)  { return repo.findById(id); }
    public List<Product> all()             { return repo.findAll(); }
    public void remove(Long id)            { repo.deleteById(id); }
}`
    },
    {
      step: 2,
      title: "Derived Query Methods",
      explanation:
        "Spring Data parses method names to generate JPQL queries. " +
        "Keywords: findBy, countBy, existsBy, deleteBy; conditions: And, Or, Between, LessThan, GreaterThan, Like, In, IsNull, OrderBy, Containing, StartingWith, IgnoreCase.",
      code:
`public interface ProductRepository extends JpaRepository<Product, Long> {

    // SELECT p FROM Product p WHERE p.name = ?1
    List<Product> findByName(String name);

    // SELECT p FROM Product p WHERE p.price < ?1 AND p.inStock = true
    List<Product> findByPriceLessThanAndInStockTrue(BigDecimal maxPrice);

    // SELECT p FROM Product p WHERE p.name LIKE %?1%
    List<Product> findByNameContainingIgnoreCase(String keyword);

    // SELECT p FROM Product p WHERE p.price BETWEEN ?1 AND ?2
    List<Product> findByPriceBetween(BigDecimal min, BigDecimal max);

    // SELECT COUNT(p) FROM Product p WHERE p.inStock = ?1
    long countByInStock(boolean inStock);

    // SELECT p FROM Product p WHERE p.category IN (?1) ORDER BY p.price ASC
    List<Product> findByCategoryInOrderByPriceAsc(List<String> categories);
}`
    },
    {
      step: 3,
      title: "@Query for Custom JPQL and Native SQL",
      explanation:
        "@Query lets you write explicit JPQL or native SQL when method naming becomes unwieldy. " +
        "Use nativeQuery=true for database-specific SQL. " +
        "@Modifying + @Transactional are required for UPDATE/DELETE @Query methods.",
      code:
`public interface ProductRepository extends JpaRepository<Product, Long> {

    // JPQL — uses entity class name and field names
    @Query("SELECT p FROM Product p WHERE p.price > :minPrice AND p.inStock = true ORDER BY p.price")
    List<Product> findAvailableAbovePrice(@Param("minPrice") BigDecimal minPrice);

    // Native SQL — uses actual table/column names
    @Query(value = "SELECT * FROM products WHERE product_name LIKE %:keyword%",
           nativeQuery = true)
    List<Product> searchByNameNative(@Param("keyword") String keyword);

    // Bulk update — must be @Modifying + @Transactional
    @Modifying
    @Transactional
    @Query("UPDATE Product p SET p.inStock = :status WHERE p.category = :cat")
    int updateStockStatusByCategory(@Param("cat") String category,
                                    @Param("status") boolean status);
}`
    },
    {
      step: 4,
      title: "Projections and Partial Data",
      explanation:
        "Projections let you fetch only a subset of columns as a plain interface or DTO, avoiding the overhead of loading full entity graphs. " +
        "Interface-based projections are declared as nested interfaces; class-based projections (DTO projections) use constructor expressions in JPQL.",
      code:
`// Interface projection — only name and price
public interface ProductSummary {
    String getName();
    BigDecimal getPrice();
}

public interface ProductRepository extends JpaRepository<Product, Long> {

    // Spring generates a proxy implementing ProductSummary
    List<ProductSummary> findByInStockTrue();
}

// DTO (class) projection via JPQL constructor expression
public record ProductDTO(String name, BigDecimal price) {}

public interface ProductRepository extends JpaRepository<Product, Long> {
    @Query("SELECT new com.example.dto.ProductDTO(p.name, p.price) FROM Product p WHERE p.inStock = true")
    List<ProductDTO> findSummaries();
}`
    }
  ],

  keyTakeaways: [
    "Extending JpaRepository<T, ID> provides full CRUD + pagination + sorting with zero implementation code.",
    "Derived query methods are generated from method names following Spring Data keywords.",
    "@Query supports explicit JPQL and native SQL for complex queries.",
    "@Modifying + @Transactional are required for @Query UPDATE/DELETE operations.",
    "Projections (interface or DTO) fetch partial data efficiently without loading full entity graphs.",
    "Spring Data generates JPA repository implementations at startup using JDK dynamic proxies."
  ],

  practiceQuestions: [
    mcq(
      "sbc-repo-q1",
      "What annotations are required on a repository method that executes a JPQL UPDATE statement via @Query?",
      ["@Transactional only", "@Modifying only", "@Modifying and @Transactional", "@Query and @Transactional"],
      "@Modifying and @Transactional",
      "@Modifying tells Spring Data the query modifies data (not a SELECT), enabling it to clear the first-level cache and check for unsupported features. @Transactional ensures the update runs within a transaction. Both are needed together."
    ),
    coding(
      "sbc-repo-c1",
      "Create a OrderRepository extending JpaRepository<Order, Long> with: a derived method to find orders by customerId and status, a @Query JPQL method to find orders with total greater than a value, a @Modifying query to mark all orders for a customer as CANCELLED, and an interface projection OrderSummary with id and total.",
`public interface OrderSummary {
    // TODO: getId(), getTotal()
}

public interface OrderRepository extends JpaRepository<Order, Long> {
    // TODO: findByCustomerIdAndStatus(Long customerId, String status)
    // TODO: @Query — findByTotalGreaterThan(BigDecimal amount)
    // TODO: @Modifying @Query — cancelAllByCustomerId(Long customerId) returns int
    // TODO: findSummariesByCustomerId(Long customerId) returning List<OrderSummary>
}`,
`public interface OrderSummary {
    Long getId();
    BigDecimal getTotal();
}

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByCustomerIdAndStatus(Long customerId, String status);

    @Query("SELECT o FROM Order o WHERE o.total > :amount ORDER BY o.total DESC")
    List<Order> findByTotalGreaterThan(@Param("amount") BigDecimal amount);

    @Modifying
    @Transactional
    @Query("UPDATE Order o SET o.status = 'CANCELLED' WHERE o.customerId = :customerId")
    int cancelAllByCustomerId(@Param("customerId") Long customerId);

    List<OrderSummary> findSummariesByCustomerId(Long customerId);
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 11. JPQL
// ─────────────────────────────────────────────
const TOPIC_JPQL = {
  id: "jpql",
  title: "JPQL",
  courseId: "spring-boot-core",
  section: "sbc-data-jpa",
  prev: "repositories",
  next: "pagination-sorting",

  introduction:
    "JPQL (Java Persistence Query Language) is an object-oriented query language defined by the JPA specification. " +
    "It operates on entity objects and their fields rather than database tables and columns, making queries portable across different databases. " +
    "JPQL is a subset of HQL (Hibernate Query Language) and supports SELECT, UPDATE, and DELETE statements, JOIN (including JOIN FETCH for eager loading), aggregate functions, subqueries, and named parameters. " +
    "Queries are written against entity class names and field names exactly as declared in Java — not SQL column names — and the JPA provider (Hibernate) translates them to the appropriate SQL dialect.",

  realWorldAnalogy: {
    title: "Universal Language Translator",
    body:
      "Think of JPQL as a universal translator in a diplomatic conference. " +
      "You speak in a standardized object language ('find all Employees in Department Finance with salary above 50000'). " +
      "The translator (Hibernate) converts your statement into the native dialect of whichever country (database) is hosting: MySQL SQL, PostgreSQL SQL, Oracle SQL. " +
      "You write the query once in JPQL and it works regardless of which database is under the hood — just as a diplomat's statement works regardless of which country's representatives are in the room."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Basic SELECT, WHERE, and Parameters",
      explanation:
        "JPQL SELECT queries reference entity class names (case-sensitive) and entity field names, not SQL table/column names. " +
        "Named parameters (:paramName) are preferred over positional parameters (?1) for readability. " +
        "Use EntityManager.createQuery() for one-off queries or @Query in Spring Data repositories.",
      code:
`// Using EntityManager directly
@Repository
public class ProductQueryRepository {

    @PersistenceContext
    private EntityManager em;

    public List<Product> findCheapProducts(BigDecimal maxPrice) {
        // Entity class name "Product", field name "price" — not SQL
        return em.createQuery(
            "SELECT p FROM Product p WHERE p.price <= :max ORDER BY p.price ASC",
            Product.class)
            .setParameter("max", maxPrice)
            .getResultList();
    }

    public long countInStock() {
        return em.createQuery(
            "SELECT COUNT(p) FROM Product p WHERE p.inStock = true",
            Long.class)
            .getSingleResult();
    }
}`
    },
    {
      step: 2,
      title: "JOIN and JOIN FETCH",
      explanation:
        "JPQL JOIN navigates entity associations. " +
        "Regular JOIN just joins for filtering but does NOT load the related entity eagerly. " +
        "JOIN FETCH forces eager loading in the same query, solving the N+1 problem where accessing a lazy collection triggers one extra SQL query per row.",
      code:
`// Regular JOIN — filter by related entity field
@Query("SELECT o FROM Order o JOIN o.customer c WHERE c.city = :city")
List<Order> findOrdersByCustomerCity(@Param("city") String city);

// JOIN FETCH — loads Order + Customer in one SQL query (avoids N+1)
@Query("SELECT o FROM Order o JOIN FETCH o.customer WHERE o.status = 'PENDING'")
List<Order> findPendingOrdersWithCustomers();

// LEFT JOIN FETCH — include orders even if customer is null
@Query("SELECT o FROM Order o LEFT JOIN FETCH o.items WHERE o.id = :id")
Optional<Order> findOrderWithItems(@Param("id") Long id);

// DISTINCT prevents duplicate results when joining collections
@Query("SELECT DISTINCT o FROM Order o JOIN FETCH o.items WHERE o.customerId = :cid")
List<Order> findOrdersWithItemsByCustomer(@Param("cid") Long customerId);`
    },
    {
      step: 3,
      title: "Aggregate Functions and GROUP BY",
      explanation:
        "JPQL supports COUNT, SUM, AVG, MIN, MAX aggregate functions. " +
        "GROUP BY groups results by entity fields; HAVING filters groups. " +
        "Aggregate results are often returned as Object[] or mapped to a DTO using a constructor expression.",
      code:
`// Aggregate by category — returns Object[] { category, count, avg }
@Query("SELECT p.category, COUNT(p), AVG(p.price) " +
       "FROM Product p GROUP BY p.category HAVING COUNT(p) > 5")
List<Object[]> getCategoryStats();

// Constructor expression — maps directly to a DTO
@Query("SELECT new com.example.dto.CategoryStats(p.category, COUNT(p), AVG(p.price)) " +
       "FROM Product p GROUP BY p.category")
List<CategoryStats> getCategoryStatsDTOs();

// record used as DTO
public record CategoryStats(String category, long count, double avgPrice) {}`
    },
    {
      step: 4,
      title: "Named Queries with @NamedQuery",
      explanation:
        "@NamedQuery declares a JPQL query on the entity class. " +
        "Named queries are validated at startup (fast failure) and can be cached by the JPA provider. " +
        "They are referenced by name in EntityManager.createNamedQuery().",
      code:
`@Entity
@Table(name = "products")
@NamedQuery(
    name  = "Product.findByCategory",
    query = "SELECT p FROM Product p WHERE p.category = :category ORDER BY p.name"
)
@NamedQuery(
    name  = "Product.countByInStock",
    query = "SELECT COUNT(p) FROM Product p WHERE p.inStock = :inStock"
)
public class Product { ... }

// Usage
List<Product> electronics = em.createNamedQuery("Product.findByCategory", Product.class)
    .setParameter("category", "Electronics")
    .getResultList();`
    }
  ],

  keyTakeaways: [
    "JPQL uses entity class names and Java field names, not SQL table/column names.",
    "Named parameters (:name) are preferred over positional parameters (?1) for readability.",
    "JOIN FETCH eagerly loads related entities in one query, solving the N+1 select problem.",
    "DISTINCT in JPQL prevents duplicate entities when joining to a collection.",
    "Constructor expressions (SELECT new ClassName(...)) map aggregate results directly to DTOs.",
    "@NamedQuery validates JPQL at startup and enables provider-level query caching."
  ],

  practiceQuestions: [
    mcq(
      "sbc-jpql-q1",
      "What is the purpose of JOIN FETCH in JPQL compared to a regular JOIN?",
      [
        "JOIN FETCH filters results more efficiently than JOIN",
        "JOIN FETCH eagerly loads the associated entity in the same SQL query, preventing N+1 queries",
        "JOIN FETCH is required to use aggregate functions",
        "JOIN FETCH creates a database index on the joined column"
      ],
      "JOIN FETCH eagerly loads the associated entity in the same SQL query, preventing N+1 queries",
      "JOIN FETCH instructs Hibernate to include the associated entity's columns in the SELECT, loading it eagerly in one query. A regular JOIN is used only for filtering (WHERE clause) and does not load the associated entity — accessing a lazy association afterwards triggers one additional query per row (the N+1 problem)."
    ),
    coding(
      "sbc-jpql-c1",
      "Write an EmployeeQueryRepository using EntityManager with: a method to find employees by department name using JOIN, a JOIN FETCH method that loads employees with their projects in one query, an aggregate query that returns a DTO DepartmentStats(departmentName, count, avgSalary) using a constructor expression.",
`public record DepartmentStats(String departmentName, long count, double avgSalary) {}

@Repository
public class EmployeeQueryRepository {

    @PersistenceContext
    private EntityManager em;

    // TODO: findByDepartmentName(String deptName) using JOIN
    // TODO: findWithProjectsByDepartment(String dept) using JOIN FETCH
    // TODO: getDepartmentStats() returning List<DepartmentStats> with constructor expression
}`,
`public record DepartmentStats(String departmentName, long count, double avgSalary) {}

@Repository
public class EmployeeQueryRepository {

    @PersistenceContext
    private EntityManager em;

    public List<Employee> findByDepartmentName(String deptName) {
        return em.createQuery(
            "SELECT e FROM Employee e JOIN e.department d WHERE d.name = :dept",
            Employee.class)
            .setParameter("dept", deptName)
            .getResultList();
    }

    public List<Employee> findWithProjectsByDepartment(String dept) {
        return em.createQuery(
            "SELECT DISTINCT e FROM Employee e JOIN FETCH e.projects p " +
            "JOIN e.department d WHERE d.name = :dept",
            Employee.class)
            .setParameter("dept", dept)
            .getResultList();
    }

    public List<DepartmentStats> getDepartmentStats() {
        return em.createQuery(
            "SELECT new com.example.dto.DepartmentStats(d.name, COUNT(e), AVG(e.salary)) " +
            "FROM Employee e JOIN e.department d GROUP BY d.name ORDER BY COUNT(e) DESC",
            DepartmentStats.class)
            .getResultList();
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 12. Pagination and Sorting
// ─────────────────────────────────────────────
const TOPIC_PAGINATION_SORTING = {
  id: "pagination-sorting",
  title: "Pagination and Sorting",
  courseId: "spring-boot-core",
  section: "sbc-data-jpa",
  prev: "jpql",
  next: "relationships-mapping",

  introduction:
    "Retrieving all rows from a large table in one query is impractical. " +
    "Spring Data JPA provides first-class support for pagination and sorting through the Pageable and Sort abstractions. " +
    "JpaRepository extends PagingAndSortingRepository which exposes findAll(Pageable) returning a Page<T> — a slice of results along with metadata (total elements, total pages, current page number). " +
    "Pageable is built via PageRequest.of(page, size) or PageRequest.of(page, size, Sort.by(...)). " +
    "In a REST controller, Spring MVC can auto-bind Pageable from HTTP query parameters (page, size, sort) via @EnableSpringDataWebSupport.",

  realWorldAnalogy: {
    title: "Paginated Book Index",
    body:
      "Imagine a phone directory with millions of entries. Reading the whole book to find ten names is wasteful. " +
      "Pagination is like a table of contents that lets you jump to page 47 (offset) and read the next 20 entries (page size) without touching the rest. " +
      "Sorting is like choosing whether the directory is ordered A-Z by surname or by street address. " +
      "The 'total pages' metadata tells you how many pages of results exist so your application can render navigation controls like '← Previous | Page 3 of 47 | Next →'."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Page and Pageable Basics",
      explanation:
        "PageRequest.of(pageNumber, pageSize) creates a Pageable for zero-based page numbers. " +
        "findAll(Pageable) returns a Page<T> containing the content list, total element count, total pages, and whether there is a next/previous page. " +
        "Slice<T> is a lighter alternative that only knows if there is a next slice (no total count query).",
      code:
`// Service layer
@Service
public class ProductService {

    private final ProductRepository repo;

    public Page<Product> getProductPage(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);  // 0-based page index
        return repo.findAll(pageable);
    }

    public void printPageInfo(Page<Product> page) {
        System.out.println("Content:       " + page.getContent());
        System.out.println("Page number:   " + page.getNumber());      // 0-based
        System.out.println("Page size:     " + page.getSize());
        System.out.println("Total pages:   " + page.getTotalPages());
        System.out.println("Total elements:" + page.getTotalElements());
        System.out.println("Has next?      " + page.hasNext());
        System.out.println("Has previous?  " + page.hasPrevious());
    }
}`
    },
    {
      step: 2,
      title: "Sorting with Sort and PageRequest",
      explanation:
        "Sort.by(propertyName) creates ascending sort. " +
        "Sort.by(Sort.Direction.DESC, propertyName) descends. " +
        "Multiple sort orders are combined with .and(). " +
        "Pass Sort to PageRequest.of(page, size, sort) or use findAll(Sort) without pagination.",
      code:
`// Sort by price ascending
Sort byPriceAsc = Sort.by("price");

// Sort by price descending
Sort byPriceDesc = Sort.by(Sort.Direction.DESC, "price");

// Multi-column sort: first by category asc, then by price desc
Sort multiSort = Sort.by("category").and(Sort.by(Sort.Direction.DESC, "price"));

// PageRequest with sort
Pageable pageable = PageRequest.of(0, 10, Sort.by(Sort.Direction.DESC, "createdAt"));
Page<Product> latest = productRepository.findAll(pageable);

// Sort without pagination — returns all records sorted
List<Product> allSorted = productRepository.findAll(Sort.by("name"));`
    },
    {
      step: 3,
      title: "Pagination in Custom Repository Methods",
      explanation:
        "Derived query methods and @Query methods can accept Pageable as the last parameter. " +
        "Returning Page<T> triggers a count query automatically; returning Slice<T> avoids the count query for better performance when total count is not needed.",
      code:
`public interface ProductRepository extends JpaRepository<Product, Long> {

    // Derived method with Pageable
    Page<Product> findByCategory(String category, Pageable pageable);

    // @Query with Pageable — Spring runs a count query automatically
    @Query("SELECT p FROM Product p WHERE p.price < :max AND p.inStock = true")
    Page<Product> findCheapAvailable(@Param("max") BigDecimal max, Pageable pageable);

    // Slice — no total count query (cheaper for infinite scroll)
    Slice<Product> findByInStockTrue(Pageable pageable);
}

// Usage
Page<Product> electronics = repo.findByCategory(
    "Electronics",
    PageRequest.of(0, 5, Sort.by("name"))
);`
    },
    {
      step: 4,
      title: "REST Controller with Auto-Bound Pageable",
      explanation:
        "Annotate your @SpringBootApplication or @Configuration class with @EnableSpringDataWebSupport to make Spring MVC auto-resolve Pageable from HTTP query parameters: ?page=0&size=10&sort=name,asc.",
      code:
`@SpringBootApplication
@EnableSpringDataWebSupport(
    pageSerializationMode = EnableSpringDataWebSupport.PageSerializationMode.VIA_DTO
)
public class App { ... }

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductRepository repo;

    // GET /api/products?page=0&size=10&sort=price,asc
    @GetMapping
    public Page<Product> list(Pageable pageable) {
        return repo.findAll(pageable);
    }

    // GET /api/products/category/Electronics?page=1&size=5&sort=name,desc
    @GetMapping("/category/{cat}")
    public Page<Product> byCategory(@PathVariable String cat, Pageable pageable) {
        return repo.findByCategory(cat, pageable);
    }
}`
    }
  ],

  keyTakeaways: [
    "PageRequest.of(page, size) creates a Pageable — page numbers are zero-based.",
    "Page<T> includes content, totalElements, totalPages, and navigation flags.",
    "Sort.by() and Sort.Direction control ordering; combine sorts with .and().",
    "Slice<T> avoids the total-count query, useful for infinite-scroll UIs.",
    "@EnableSpringDataWebSupport auto-binds ?page, ?size, ?sort HTTP params to Pageable in controllers.",
    "Custom query methods accept Pageable as the last parameter to get paginated results."
  ],

  practiceQuestions: [
    mcq(
      "sbc-pagination-q1",
      "What is the key difference between returning Page<T> and Slice<T> from a Spring Data repository method?",
      [
        "Page<T> supports sorting; Slice<T> does not",
        "Slice<T> performs an additional COUNT query; Page<T> does not",
        "Page<T> performs an additional COUNT query to know totalElements; Slice<T> only knows if there is a next slice",
        "Page<T> and Slice<T> are identical in behavior"
      ],
      "Page<T> performs an additional COUNT query to know totalElements; Slice<T> only knows if there is a next slice",
      "Page<T> runs a COUNT query to calculate totalElements and totalPages, allowing 'Page X of Y' navigation. Slice<T> skips the COUNT query — it only knows if there is a next slice by fetching size+1 records, making it more efficient for infinite scroll or cursor-based UIs."
    ),
    coding(
      "sbc-pagination-c1",
      "Create an ArticleRepository with a method that finds published articles by tag, sorted and paginated. Add a REST controller endpoint GET /api/articles that accepts page, size, and sort via Pageable. Return a Page<Article>. Show how to call the endpoint with curl.",
`public interface ArticleRepository extends JpaRepository<Article, Long> {
    // TODO: findByTagsContainingAndPublishedTrue(String tag, Pageable pageable)
}

@RestController
@RequestMapping("/api/articles")
public class ArticleController {
    // TODO: inject ArticleRepository
    // TODO: GET / endpoint accepting Pageable, filtering by optional ?tag param
}

// TODO: show curl example`,
`public interface ArticleRepository extends JpaRepository<Article, Long> {
    Page<Article> findByTagsContainingAndPublishedTrue(String tag, Pageable pageable);
}

@RestController
@RequestMapping("/api/articles")
public class ArticleController {

    private final ArticleRepository repo;

    public ArticleController(ArticleRepository repo) { this.repo = repo; }

    @GetMapping
    public Page<Article> list(
            @RequestParam(defaultValue = "") String tag,
            Pageable pageable) {
        if (tag.isBlank()) {
            return repo.findAll(pageable);
        }
        return repo.findByTagsContainingAndPublishedTrue(tag, pageable);
    }
}

// curl examples:
// All articles, page 0, size 10, sorted by publishedAt descending:
// curl "http://localhost:8080/api/articles?page=0&size=10&sort=publishedAt,desc"
//
// Articles tagged "java", page 1, size 5:
// curl "http://localhost:8080/api/articles?tag=java&page=1&size=5&sort=title,asc"`
    )
  ]
};

// ─────────────────────────────────────────────
// 13. Relationships Mapping
// ─────────────────────────────────────────────
const TOPIC_RELATIONSHIPS_MAPPING = {
  id: "relationships-mapping",
  title: "Relationships Mapping",
  courseId: "spring-boot-core",
  section: "sbc-data-jpa",
  prev: "pagination-sorting",
  next: "rest-principles",

  introduction:
    "JPA models database foreign-key relationships as Java object associations. " +
    "The four relationship types are @OneToOne, @OneToMany, @ManyToOne, and @ManyToMany. " +
    "Each has two critical attributes: fetch type (LAZY vs EAGER) and cascade type (which operations propagate from parent to child). " +
    "Bidirectional relationships require a mappedBy attribute on the non-owning side to tell JPA which field owns the foreign key. " +
    "The owning side is always the entity that holds the foreign key column (the @JoinColumn side). " +
    "Choosing incorrect fetch or cascade settings is the most common source of performance issues and data-integrity bugs in JPA applications.",

  realWorldAnalogy: {
    title: "Organizational Chart",
    body:
      "A @ManyToOne relationship is like the 'reports to' line on an org chart: many employees report to one manager. " +
      "A @OneToMany is the reverse: one department contains many employees. " +
      "@ManyToMany is like project team membership: one project has many employees and one employee can be on many projects. " +
      "Cascade is like a manager's authority: if a department is deleted (cascade = REMOVE), all its employees may also be dismissed. " +
      "Lazy fetch is like an on-demand briefing: you only request an employee's full project list when you actually need it, not every time you mention the employee."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@ManyToOne and @OneToMany (Bidirectional)",
      explanation:
        "@ManyToOne goes on the child entity (the FK side). " +
        "@OneToMany(mappedBy) goes on the parent entity. " +
        "The mappedBy value must match the field name in the child that holds the @ManyToOne. " +
        "Default fetch for @ManyToOne is EAGER; for @OneToMany it is LAZY — prefer LAZY for both and use JOIN FETCH when you need data.",
      code:
`@Entity
public class Department {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;

    // mappedBy = field name in Employee that holds the FK
    @OneToMany(mappedBy = "department",
               cascade  = CascadeType.ALL,
               fetch    = FetchType.LAZY,
               orphanRemoval = true)
    private List<Employee> employees = new ArrayList<>();

    // Helper methods to keep both sides in sync
    public void addEmployee(Employee e) {
        employees.add(e);
        e.setDepartment(this);
    }
    public void removeEmployee(Employee e) {
        employees.remove(e);
        e.setDepartment(null);
    }
}

@Entity
public class Employee {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;

    @ManyToOne(fetch = FetchType.LAZY)   // FK column: department_id
    @JoinColumn(name = "department_id", nullable = false)
    private Department department;
    // getter/setter
}`
    },
    {
      step: 2,
      title: "@OneToOne Mapping",
      explanation:
        "@OneToOne maps a one-to-one association. The owning side holds the FK column via @JoinColumn. " +
        "The non-owning side uses mappedBy. " +
        "Use optional=false when the relationship is mandatory (generates NOT NULL constraint).",
      code:
`@Entity
public class User {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String username;

    // Owning side — holds FK: user_profile_id
    @OneToOne(cascade = CascadeType.ALL, fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "profile_id", unique = true)
    private UserProfile profile;
}

@Entity
public class UserProfile {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String bio;
    private String avatarUrl;

    // Non-owning side
    @OneToOne(mappedBy = "profile", fetch = FetchType.LAZY)
    private User user;
}`
    },
    {
      step: 3,
      title: "@ManyToMany with Join Table",
      explanation:
        "@ManyToMany uses a join table by default. " +
        "@JoinTable on the owning side specifies the join table name and FK column names. " +
        "The non-owning side uses mappedBy. " +
        "CascadeType.REMOVE is typically NOT used with @ManyToMany — removing a project should not delete all students associated with it.",
      code:
`@Entity
public class Student {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;

    @ManyToMany(fetch = FetchType.LAZY,
                cascade = { CascadeType.PERSIST, CascadeType.MERGE })
    @JoinTable(
        name               = "student_course",
        joinColumns        = @JoinColumn(name = "student_id"),
        inverseJoinColumns = @JoinColumn(name = "course_id")
    )
    private Set<Course> courses = new HashSet<>();
}

@Entity
public class Course {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;

    // Non-owning side — no JoinTable here
    @ManyToMany(mappedBy = "courses", fetch = FetchType.LAZY)
    private Set<Student> students = new HashSet<>();
}`
    },
    {
      step: 4,
      title: "Cascade Types and orphanRemoval",
      explanation:
        "CascadeType.PERSIST propagates persist to children. " +
        "CascadeType.MERGE propagates merge. " +
        "CascadeType.REMOVE deletes children when parent is deleted. " +
        "CascadeType.ALL = all of the above. " +
        "orphanRemoval = true automatically deletes a child entity when it is removed from the parent's collection (even without explicit delete). " +
        "Use orphanRemoval for compositions (the child cannot exist without the parent).",
      code:
`@Entity
public class Order {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // CascadeType.ALL + orphanRemoval: order items cannot exist without an order
    @OneToMany(mappedBy    = "order",
               cascade     = CascadeType.ALL,
               orphanRemoval = true,
               fetch       = FetchType.LAZY)
    private List<OrderItem> items = new ArrayList<>();

    public void addItem(OrderItem item) {
        items.add(item);
        item.setOrder(this);
    }

    public void removeItem(OrderItem item) {
        items.remove(item);
        item.setOrder(null);  // triggers DELETE via orphanRemoval
    }
}

// Summary of cascade strategies:
// CascadeType.PERSIST  — parent.save() also saves children
// CascadeType.MERGE    — parent.merge() also merges children
// CascadeType.REMOVE   — parent.delete() also deletes children
// CascadeType.REFRESH  — parent.refresh() also refreshes children
// CascadeType.ALL      — all of the above
// orphanRemoval = true — delete child when removed from parent's collection`
    }
  ],

  keyTakeaways: [
    "@ManyToOne is the FK-holding side; @OneToMany(mappedBy) is the inverse — always set mappedBy.",
    "Default fetch: @ManyToOne = EAGER, @OneToMany/@ManyToMany = LAZY. Use LAZY everywhere; JOIN FETCH when needed.",
    "@ManyToMany requires a join table; avoid CascadeType.REMOVE on many-to-many.",
    "orphanRemoval=true deletes child entities removed from the parent's collection automatically.",
    "Always add helper methods (addChild/removeChild) to keep both sides of a bidirectional relationship in sync.",
    "The owning side (holding @JoinColumn) determines the FK column; the inverse side uses mappedBy."
  ],

  practiceQuestions: [
    mcq(
      "sbc-rel-q1",
      "In a bidirectional @OneToMany / @ManyToOne relationship, which side must have the mappedBy attribute?",
      ["The @ManyToOne side (child entity)", "The @OneToMany side (parent entity)", "Both sides must have mappedBy", "Neither side — JPA infers it automatically"],
      "The @OneToMany side (parent entity)",
      "mappedBy is placed on the non-owning (inverse) side — the @OneToMany. It tells JPA 'the FK is managed by the field named X on the other (child) entity'. The owning side is the @ManyToOne, which holds the actual FK column via @JoinColumn."
    ),
    coding(
      "sbc-rel-c1",
      "Model a Library system: Library has many Books (@OneToMany, cascade ALL, orphanRemoval). Book has many Authors and Author has many Books (@ManyToMany). Use proper fetch types, join table for the many-to-many, and helper methods on Library to add/remove Books.",
`@Entity
public class Library {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    // TODO: @OneToMany books — cascade ALL, orphanRemoval, LAZY
    // TODO: addBook / removeBook helper methods
}

@Entity
public class Book {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    // TODO: @ManyToOne library — LAZY, @JoinColumn
    // TODO: @ManyToMany authors — join table book_author
}

@Entity
public class Author {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    // TODO: @ManyToMany(mappedBy="authors") books
}`,
`@Entity
public class Library {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;

    @OneToMany(mappedBy = "library", cascade = CascadeType.ALL,
               orphanRemoval = true, fetch = FetchType.LAZY)
    private List<Book> books = new ArrayList<>();

    public void addBook(Book book) { books.add(book); book.setLibrary(this); }
    public void removeBook(Book book) { books.remove(book); book.setLibrary(null); }
}

@Entity
public class Book {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "library_id")
    private Library library;

    @ManyToMany(fetch = FetchType.LAZY,
                cascade = { CascadeType.PERSIST, CascadeType.MERGE })
    @JoinTable(
        name = "book_author",
        joinColumns = @JoinColumn(name = "book_id"),
        inverseJoinColumns = @JoinColumn(name = "author_id")
    )
    private Set<Author> authors = new HashSet<>();
    // setter for library
    public void setLibrary(Library l) { this.library = l; }
}

@Entity
public class Author {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;

    @ManyToMany(mappedBy = "authors", fetch = FetchType.LAZY)
    private Set<Book> books = new HashSet<>();
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 14. REST Principles
// ─────────────────────────────────────────────
const TOPIC_REST_PRINCIPLES = {
  id: "rest-principles",
  title: "REST Principles",
  courseId: "spring-boot-core",
  section: "sbc-restful",
  prev: "relationships-mapping",
  next: "response-entity",

  introduction:
    "REST (Representational State Transfer) is an architectural style for designing networked APIs defined by Roy Fielding in 2000. " +
    "A RESTful API exposes resources (nouns) over HTTP using standard HTTP methods (verbs): GET (read), POST (create), PUT/PATCH (update), DELETE (delete). " +
    "REST constraints include: statelessness (each request carries all needed information), uniform interface (consistent resource naming and HTTP method semantics), client-server separation, cacheability, and layered system. " +
    "Spring Boot's @RestController, @RequestMapping, and ResponseEntity make it straightforward to build REST APIs that honour these constraints. " +
    "Proper HTTP status codes (200, 201, 204, 400, 404, 409, 500) are a core part of the REST uniform interface.",

  realWorldAnalogy: {
    title: "Post Office with Standardized Forms",
    body:
      "A RESTful API is like a well-organized post office with standardized forms. " +
      "Every parcel (resource) has a unique address (URL). " +
      "The action you want to take is indicated by the form type, not the address: a RETRIEVE form (GET) asks for the parcel, a NEW DEPOSIT form (POST) sends a new one, a REPLACEMENT form (PUT) swaps the contents entirely, a CORRECTION form (PATCH) updates part of the address label, and a WITHDRAWAL form (DELETE) removes it. " +
      "The clerk (server) is stateless: each visit you hand in a complete form — they don't remember your last visit. " +
      "The response comes back with a status stamp (200 OK, 404 Not Found) telling you exactly what happened."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Resource Naming and HTTP Methods",
      explanation:
        "Resources are named with plural nouns. HTTP methods express the action. " +
        "GET /products — list all. GET /products/{id} — get one. POST /products — create. PUT /products/{id} — full update. PATCH /products/{id} — partial update. DELETE /products/{id} — delete. " +
        "Avoid verbs in URLs: /getProducts or /createProduct violates REST.",
      code:
`@RestController
@RequestMapping("/api/products")          // resource: /api/products
public class ProductController {

    private final ProductService service;

    // GET /api/products — list all products
    @GetMapping
    public List<Product> listAll() { return service.findAll(); }

    // GET /api/products/42 — get one product
    @GetMapping("/{id}")
    public Product getOne(@PathVariable Long id) { return service.findById(id); }

    // POST /api/products — create a new product
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Product create(@RequestBody Product product) { return service.create(product); }

    // PUT /api/products/42 — full replace
    @PutMapping("/{id}")
    public Product replace(@PathVariable Long id, @RequestBody Product product) {
        return service.replace(id, product);
    }

    // DELETE /api/products/42
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}`
    },
    {
      step: 2,
      title: "HTTP Status Code Semantics",
      explanation:
        "Correct status codes are essential to the REST uniform interface. " +
        "2xx: 200 OK (success with body), 201 Created (resource created, include Location header), 204 No Content (success without body). " +
        "4xx: 400 Bad Request (invalid input), 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict (duplicate resource). " +
        "5xx: 500 Internal Server Error.",
      code:
`// Status codes matched to operations:

// 200 OK — successful GET or PUT with response body
@GetMapping("/{id}")
public ResponseEntity<Product> get(@PathVariable Long id) {
    return ResponseEntity.ok(service.findById(id));  // 200 + body
}

// 201 Created — successful POST
@PostMapping
public ResponseEntity<Product> create(@RequestBody Product p) {
    Product saved = service.create(p);
    URI location = URI.create("/api/products/" + saved.getId());
    return ResponseEntity.created(location).body(saved);  // 201 + Location header
}

// 204 No Content — successful DELETE
@DeleteMapping("/{id}")
public ResponseEntity<Void> delete(@PathVariable Long id) {
    service.delete(id);
    return ResponseEntity.noContent().build();  // 204
}

// 404 Not Found — resource not found
@GetMapping("/{id}")
public ResponseEntity<Product> get(@PathVariable Long id) {
    return service.findById(id)
                  .map(ResponseEntity::ok)
                  .orElse(ResponseEntity.notFound().build());  // 404
}`
    },
    {
      step: 3,
      title: "Statelessness and HATEOAS",
      explanation:
        "Each request must contain all information needed to process it — no session state on the server. " +
        "Authentication tokens (JWT, API keys) travel with every request in HTTP headers. " +
        "HATEOAS (Hypermedia as the Engine of Application State) extends REST by including links in responses so clients can discover available actions without prior knowledge.",
      code:
`// Stateless: authentication via Authorization header on every request
// Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...

// HATEOAS with Spring HATEOAS library
@GetMapping("/{id}")
public EntityModel<Product> getWithLinks(@PathVariable Long id) {
    Product product = service.findById(id);

    return EntityModel.of(product,
        // Self link
        linkTo(methodOn(ProductController.class).getWithLinks(id)).withSelfRel(),
        // Related resource link
        linkTo(methodOn(ProductController.class).listAll()).withRel("all-products"),
        // Action link
        linkTo(methodOn(OrderController.class).createForProduct(id)).withRel("order")
    );
}
// Response body includes:
// { "id": 1, "name": "Widget", "_links": { "self": {...}, "all-products": {...}, "order": {...} } }`
    }
  ],

  keyTakeaways: [
    "Resources are plural nouns in the URL; HTTP methods (GET/POST/PUT/PATCH/DELETE) are the verbs.",
    "Statelessness: each request carries all context — no server-side session.",
    "Use correct HTTP status codes: 201 for create, 204 for no-content, 404 for not found, 409 for conflict.",
    "POST creates a new resource; PUT fully replaces; PATCH partially updates; DELETE removes.",
    "Include a Location header in 201 Created responses pointing to the new resource URL.",
    "HATEOAS embeds links in responses so clients can navigate the API without hardcoded URLs."
  ],

  practiceQuestions: [
    mcq(
      "sbc-rest-q1",
      "Which HTTP method and status code combination correctly represents 'a new resource was created successfully'?",
      ["POST + 200 OK", "POST + 201 Created", "PUT + 201 Created", "GET + 201 Created"],
      "POST + 201 Created",
      "POST is used to create a new resource, and 201 Created is the correct status code. The response should also include a Location header pointing to the URL of the newly created resource. 200 OK implies success with a body but not necessarily resource creation."
    ),
    coding(
      "sbc-rest-c1",
      "Create a fully RESTful CustomerController for a Customer entity with id, name, email. Implement all five operations (list, get, create, update, delete) with correct HTTP methods, status codes, and a Location header on create. Handle 404 with a ResourceNotFoundException.",
`@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    // TODO: GET / — return all customers (200)
    // TODO: GET /{id} — return one or 404
    // TODO: POST / — create, return 201 + Location header
    // TODO: PUT /{id} — full update, return 200 or 404
    // TODO: DELETE /{id} — delete, return 204
}

class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String msg) { super(msg); }
}`,
`@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    private final CustomerRepository repo;
    public CustomerController(CustomerRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Customer> listAll() { return repo.findAll(); }

    @GetMapping("/{id}")
    public Customer getOne(@PathVariable Long id) {
        return repo.findById(id)
                   .orElseThrow(() -> new ResourceNotFoundException("Customer not found: " + id));
    }

    @PostMapping
    public ResponseEntity<Customer> create(@RequestBody Customer customer) {
        Customer saved = repo.save(customer);
        URI location = URI.create("/api/customers/" + saved.getId());
        return ResponseEntity.created(location).body(saved);
    }

    @PutMapping("/{id}")
    public Customer update(@PathVariable Long id, @RequestBody Customer incoming) {
        return repo.findById(id).map(existing -> {
            existing.setName(incoming.getName());
            existing.setEmail(incoming.getEmail());
            return repo.save(existing);
        }).orElseThrow(() -> new ResourceNotFoundException("Customer not found: " + id));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        if (!repo.existsById(id)) throw new ResourceNotFoundException("Customer not found: " + id);
        repo.deleteById(id);
    }
}

@ResponseStatus(HttpStatus.NOT_FOUND)
class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String msg) { super(msg); }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 15. ResponseEntity
// ─────────────────────────────────────────────
const TOPIC_RESPONSE_ENTITY = {
  id: "response-entity",
  title: "ResponseEntity",
  courseId: "spring-boot-core",
  section: "sbc-restful",
  prev: "rest-principles",
  next: "path-variables",

  introduction:
    "ResponseEntity<T> is Spring MVC's representation of an entire HTTP response — status code, headers, and body — in a single, type-safe return value. " +
    "It gives controller methods full control over the HTTP response without requiring direct manipulation of HttpServletResponse. " +
    "The fluent builder API (ResponseEntity.ok(), ResponseEntity.created(), ResponseEntity.status()) makes constructing responses readable and concise. " +
    "ResponseEntity is the preferred return type for REST controllers where different outcomes (success, not found, conflict) need different status codes or headers.",

  realWorldAnalogy: {
    title: "Courier Dispatch Package",
    body:
      "Without ResponseEntity, returning data from a controller is like handing a courier just the item to deliver — the courier decides the packaging, label, and delivery instructions. " +
      "ResponseEntity is like handing the courier a fully assembled shipment: the box (body), the shipping label with destination and special instructions (headers), and a priority sticker (status code). " +
      "You control every aspect of the delivery. " +
      "The courier (Spring MVC) simply sends what you've packaged — no guessing about status codes or missing headers."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Builder API: ok, created, noContent, status",
      explanation:
        "ResponseEntity.ok(body) creates a 200 response with a body. " +
        "ResponseEntity.created(location).body(body) creates 201 with Location header. " +
        "ResponseEntity.noContent().build() creates 204 with no body. " +
        "ResponseEntity.status(HttpStatus.CONFLICT).body(body) creates any status code with a body.",
      code:
`@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @GetMapping("/{id}")
    public ResponseEntity<Order> get(@PathVariable Long id) {
        return orderService.findById(id)
            .map(ResponseEntity::ok)                          // 200 with body
            .orElse(ResponseEntity.notFound().build());       // 404 no body
    }

    @PostMapping
    public ResponseEntity<Order> create(@RequestBody Order order) {
        Order saved = orderService.create(order);
        URI loc = URI.create("/api/orders/" + saved.getId());
        return ResponseEntity.created(loc).body(saved);       // 201 + Location
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancel(@PathVariable Long id) {
        orderService.cancel(id);
        return ResponseEntity.noContent().build();            // 204
    }

    @PostMapping("/{id}/confirm")
    public ResponseEntity<Order> confirm(@PathVariable Long id) {
        if (orderService.isAlreadyConfirmed(id)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                                 .body(orderService.findById(id).get());  // 409
        }
        return ResponseEntity.ok(orderService.confirm(id));  // 200
    }
}`
    },
    {
      step: 2,
      title: "Adding Custom Headers",
      explanation:
        "ResponseEntity.ok().header(name, value) adds individual headers. " +
        "HttpHeaders can be built separately and passed to the ResponseEntity constructor for multiple headers. " +
        "Common use cases: X-Total-Count for paginated responses, Cache-Control, ETag, custom correlation IDs.",
      code:
`@GetMapping
public ResponseEntity<List<Product>> list(Pageable pageable) {
    Page<Product> page = repo.findAll(pageable);

    // Add X-Total-Count header for the frontend
    HttpHeaders headers = new HttpHeaders();
    headers.add("X-Total-Count", String.valueOf(page.getTotalElements()));
    headers.add("X-Total-Pages", String.valueOf(page.getTotalPages()));

    return ResponseEntity.ok()
                         .headers(headers)
                         .body(page.getContent());
}

@GetMapping("/{id}")
public ResponseEntity<Product> getWithETag(@PathVariable Long id) {
    Product p = service.findById(id);
    String  etag = "\"" + p.getVersion() + "\"";  // optimistic locking version

    return ResponseEntity.ok()
                         .eTag(etag)
                         .cacheControl(CacheControl.maxAge(60, TimeUnit.SECONDS))
                         .body(p);
}`
    },
    {
      step: 3,
      title: "Generic ResponseEntity and Error Bodies",
      explanation:
        "ResponseEntity<?> (wildcard) allows a method to return different body types depending on the outcome — a success body on 200 and an error body on 4xx/5xx. " +
        "In practice, using @ControllerAdvice for error handling is cleaner, but ResponseEntity<?> is useful for simple cases.",
      code:
`record ErrorResponse(String code, String message, Instant timestamp) {
    static ErrorResponse of(String code, String msg) {
        return new ErrorResponse(code, msg, Instant.now());
    }
}

@PostMapping("/transfer")
public ResponseEntity<?> transfer(@RequestBody TransferRequest req) {
    if (req.amount() <= 0) {
        return ResponseEntity.badRequest()
                             .body(ErrorResponse.of("INVALID_AMOUNT",
                                   "Amount must be positive"));  // 400 + error body
    }
    try {
        Transfer result = bankService.transfer(req);
        return ResponseEntity.ok(result);                         // 200 + success body
    } catch (InsufficientFundsException e) {
        return ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY)
                             .body(ErrorResponse.of("INSUFFICIENT_FUNDS", e.getMessage())); // 422
    }
}`
    }
  ],

  keyTakeaways: [
    "ResponseEntity gives full control over HTTP status, headers, and body from a controller method.",
    "Use the fluent builder: ResponseEntity.ok(), .created(), .noContent(), .status().",
    "ResponseEntity.created(URI) automatically sets the Location header for 201 responses.",
    "Custom headers (X-Total-Count, ETag, Cache-Control) are added via .header() or HttpHeaders.",
    "ResponseEntity<?> allows different body types for success vs. error paths in the same method.",
    "Prefer @ControllerAdvice for consistent error handling across all endpoints over per-method ResponseEntity<?> returns."
  ],

  practiceQuestions: [
    mcq(
      "sbc-response-entity-q1",
      "Which ResponseEntity builder method returns a 201 status AND sets the Location header automatically?",
      ["ResponseEntity.ok(body)", "ResponseEntity.status(201).body(body)", "ResponseEntity.created(uri).body(body)", "ResponseEntity.accepted().body(body)"],
      "ResponseEntity.created(uri).body(body)",
      "ResponseEntity.created(URI) sets the HTTP status to 201 Created AND automatically adds the Location header with the provided URI value. The other options do not set the Location header automatically."
    ),
    coding(
      "sbc-response-entity-c1",
      "Write an InvoiceController with endpoints: GET /api/invoices/{id} (returns 200 or 404), POST /api/invoices (returns 201 with Location), GET /api/invoices (returns 200 with X-Total-Count header from Page), and PATCH /api/invoices/{id}/pay (returns 200 if unpaid, 409 if already paid).",
`@RestController
@RequestMapping("/api/invoices")
public class InvoiceController {

    // TODO: GET /{id} — 200 or 404
    // TODO: POST / — 201 + Location
    // TODO: GET / with Pageable — 200 + X-Total-Count header
    // TODO: PATCH /{id}/pay — 200 if unpaid, 409 if already paid
}`,
`@RestController
@RequestMapping("/api/invoices")
public class InvoiceController {

    private final InvoiceRepository repo;
    public InvoiceController(InvoiceRepository repo) { this.repo = repo; }

    @GetMapping("/{id}")
    public ResponseEntity<Invoice> getById(@PathVariable Long id) {
        return repo.findById(id)
                   .map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Invoice> create(@RequestBody Invoice invoice) {
        Invoice saved = repo.save(invoice);
        URI loc = URI.create("/api/invoices/" + saved.getId());
        return ResponseEntity.created(loc).body(saved);
    }

    @GetMapping
    public ResponseEntity<List<Invoice>> list(Pageable pageable) {
        Page<Invoice> page = repo.findAll(pageable);
        return ResponseEntity.ok()
                             .header("X-Total-Count", String.valueOf(page.getTotalElements()))
                             .body(page.getContent());
    }

    @PatchMapping("/{id}/pay")
    public ResponseEntity<Invoice> pay(@PathVariable Long id) {
        Invoice inv = repo.findById(id)
                          .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        if ("PAID".equals(inv.getStatus())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(inv);
        }
        inv.setStatus("PAID");
        return ResponseEntity.ok(repo.save(inv));
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 16. Path Variables
// ─────────────────────────────────────────────
const TOPIC_PATH_VARIABLES = {
  id: "path-variables",
  title: "Path Variables",
  courseId: "spring-boot-core",
  section: "sbc-restful",
  prev: "response-entity",
  next: "request-parameters",

  introduction:
    "Path variables are the dynamic segments of a URL enclosed in curly braces, e.g. /api/products/{id}. " +
    "Spring MVC binds them to controller method parameters using @PathVariable. " +
    "They identify a specific resource instance and are mandatory by nature. " +
    "Path variables support automatic type conversion (String to Long, Integer, UUID, LocalDate, Enum, etc.) via Spring's ConversionService. " +
    "Multiple path variables can appear in a single URL template, and the variable name in the annotation must match the template placeholder unless the parameter name is available via compiler debug info.",

  realWorldAnalogy: {
    title: "Library Call Number",
    body:
      "A library URL with a path variable is like a library shelf address: 'Aisle 3, Shelf B, Slot 42'. " +
      "The template is the fixed shelf system (/api/books/{aisle}/{slot}); the actual numbers (3 and 42) identify a specific book. " +
      "To retrieve the book at aisle 3, slot 42, you walk to /api/books/3/42. " +
      "The librarian (controller) knows that the first segment after /api/books is always the aisle number and the second is the slot — they don't guess based on context, they extract the values directly from the address."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Basic @PathVariable Binding",
      explanation:
        "Declare the template variable in @RequestMapping/@GetMapping and add a @PathVariable parameter with the same name. " +
        "Spring converts the String segment to the declared parameter type automatically.",
      code:
`@RestController
@RequestMapping("/api/products")
public class ProductController {

    // Single path variable — Long conversion is automatic
    @GetMapping("/{id}")
    public Product getById(@PathVariable Long id) {
        return productService.findById(id);
    }

    // Multiple path variables
    @GetMapping("/category/{category}/brand/{brand}")
    public List<Product> getByCategoryAndBrand(
            @PathVariable String category,
            @PathVariable String brand) {
        return productService.findByCategoryAndBrand(category, brand);
    }

    // UUID path variable
    @GetMapping("/sku/{sku}")
    public Product getBySku(@PathVariable UUID sku) {
        return productService.findBySku(sku);
    }
}`
    },
    {
      step: 2,
      title: "Renaming and Optional Path Variables",
      explanation:
        "If the method parameter name differs from the template variable, use @PathVariable(\"templateName\"). " +
        "Path variables are mandatory by default. " +
        "Optional path variables are achieved by mapping two methods at different paths or using a regex constraint in the template.",
      code:
`@RestController
@RequestMapping("/api/users")
public class UserController {

    // Explicit name mapping — "userId" in URL, "id" in Java
    @GetMapping("/{userId}")
    public User getUser(@PathVariable("userId") Long id) {
        return userService.findById(id);
    }

    // Regex constraint — only match numeric ids
    @GetMapping("/{id:[0-9]+}")
    public User getByNumericId(@PathVariable Long id) {
        return userService.findById(id);
    }

    // Optional path variable via two mappings
    @GetMapping({ "/orders", "/orders/{status}" })
    public List<Order> getOrders(
            @PathVariable(value = "status", required = false) String status) {
        return status != null
            ? orderService.findByStatus(status)
            : orderService.findAll();
    }
}`
    },
    {
      step: 3,
      title: "Nested Resource URLs",
      explanation:
        "REST APIs often use nested resource paths to represent parent-child relationships. " +
        "Multiple @PathVariables capture both the parent and child identifiers. " +
        "The parent id should be validated to exist before operating on the child.",
      code:
`@RestController
@RequestMapping("/api/orders/{orderId}/items")
public class OrderItemController {

    // GET /api/orders/10/items
    @GetMapping
    public List<OrderItem> getItems(@PathVariable Long orderId) {
        return orderService.getItems(orderId);
    }

    // GET /api/orders/10/items/3
    @GetMapping("/{itemId}")
    public OrderItem getItem(@PathVariable Long orderId,
                             @PathVariable Long itemId) {
        return orderService.getItem(orderId, itemId);
    }

    // DELETE /api/orders/10/items/3
    @DeleteMapping("/{itemId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeItem(@PathVariable Long orderId,
                           @PathVariable Long itemId) {
        orderService.removeItem(orderId, itemId);
    }
}`
    }
  ],

  keyTakeaways: [
    "@PathVariable binds URL template segments to method parameters by name.",
    "Spring automatically converts path variable strings to Long, Integer, UUID, Enum, and other types.",
    "Use @PathVariable(\"name\") when the parameter name differs from the template placeholder.",
    "Regex constraints in templates ({id:[0-9]+}) restrict which values match a path.",
    "Nested resource URLs (/orders/{orderId}/items/{itemId}) clearly express parent-child relationships.",
    "Path variables identify specific resources; request parameters filter or modify behaviour — choose accordingly."
  ],

  practiceQuestions: [
    mcq(
      "sbc-path-q1",
      "Given the mapping @GetMapping(\"/departments/{deptId}/employees/{empId}\"), which annotations correctly bind both variables?",
      [
        "@RequestParam Long deptId, @RequestParam Long empId",
        "@PathVariable Long deptId, @PathVariable Long empId",
        "@PathVariable(\"deptId\") Long dept, @RequestParam Long empId",
        "@RequestBody Long deptId, @PathVariable Long empId"
      ],
      "@PathVariable Long deptId, @PathVariable Long empId",
      "@PathVariable binds URL template variables. Since the parameter names (deptId, empId) match the template placeholders, no explicit name is needed in the annotation. @RequestParam binds query string parameters (?key=value), not URL segments."
    ),
    coding(
      "sbc-path-c1",
      "Create a CourseController for nested resources: Course has many Lessons. Implement GET /api/courses/{courseId}/lessons (list lessons), GET /api/courses/{courseId}/lessons/{lessonId} (get one lesson), POST /api/courses/{courseId}/lessons (add lesson), and DELETE /api/courses/{courseId}/lessons/{lessonId} (remove lesson with 204).",
`@RestController
@RequestMapping("/api/courses/{courseId}/lessons")
public class CourseLessonController {

    // TODO: GET / — list lessons for courseId
    // TODO: GET /{lessonId} — get specific lesson
    // TODO: POST / — add lesson to course, return 201
    // TODO: DELETE /{lessonId} — remove lesson, return 204
}`,
`@RestController
@RequestMapping("/api/courses/{courseId}/lessons")
public class CourseLessonController {

    private final LessonService lessonService;

    public CourseLessonController(LessonService lessonService) {
        this.lessonService = lessonService;
    }

    @GetMapping
    public List<Lesson> listLessons(@PathVariable Long courseId) {
        return lessonService.findByCourseId(courseId);
    }

    @GetMapping("/{lessonId}")
    public ResponseEntity<Lesson> getLesson(@PathVariable Long courseId,
                                            @PathVariable Long lessonId) {
        return lessonService.findByCourseAndId(courseId, lessonId)
                            .map(ResponseEntity::ok)
                            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Lesson> addLesson(@PathVariable Long courseId,
                                            @RequestBody Lesson lesson) {
        Lesson saved = lessonService.addToCourse(courseId, lesson);
        URI loc = URI.create("/api/courses/" + courseId + "/lessons/" + saved.getId());
        return ResponseEntity.created(loc).body(saved);
    }

    @DeleteMapping("/{lessonId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeLesson(@PathVariable Long courseId,
                             @PathVariable Long lessonId) {
        lessonService.removeFromCourse(courseId, lessonId);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 17. Request Parameters
// ─────────────────────────────────────────────
const TOPIC_REQUEST_PARAMETERS = {
  id: "request-parameters",
  title: "Request Parameters",
  courseId: "spring-boot-core",
  section: "sbc-restful",
  prev: "path-variables",
  next: "validation",

  introduction:
    "Request parameters (query parameters) appear in the URL after the '?' character, e.g. /api/products?category=Electronics&inStock=true&page=0. " +
    "Spring MVC binds them to controller method parameters using @RequestParam. " +
    "Unlike path variables which identify a specific resource, request parameters typically filter, sort, or paginate a collection. " +
    "Request parameters can be required (default) or optional, can have default values, and support the same automatic type conversion as path variables. " +
    "For complex filtering scenarios, a dedicated filter DTO bound with @ModelAttribute or a Specification is often cleaner than a long list of @RequestParam annotations.",

  realWorldAnalogy: {
    title: "Search Form Filters",
    body:
      "Visiting an e-commerce site, you browse to the 'Products' page (the resource URL). " +
      "Then you narrow your results using the filter panel: category = 'Electronics', price range = 100-500, in stock only = true, sorted by = 'price', page = 2. " +
      "These filters are request parameters — they don't change which resource you're looking at (products), they change how the resource is presented. " +
      "Request parameters are like the knobs on a coffee machine: the machine (resource) stays the same; the knobs (parameters) control the output."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Basic @RequestParam Binding",
      explanation:
        "@RequestParam binds a query string parameter by name. " +
        "By default parameters are required; missing values cause a 400 error. " +
        "Use required=false or defaultValue to make them optional.",
      code:
`@RestController
@RequestMapping("/api/products")
public class ProductController {

    // Required: GET /api/products/search?keyword=widget
    @GetMapping("/search")
    public List<Product> search(@RequestParam String keyword) {
        return productService.search(keyword);
    }

    // Optional with default: GET /api/products?category=all&inStock=true&page=0&size=10
    @GetMapping
    public List<Product> list(
            @RequestParam(defaultValue = "all")       String  category,
            @RequestParam(defaultValue = "true")      boolean inStock,
            @RequestParam(defaultValue = "0")         int     page,
            @RequestParam(defaultValue = "10")        int     size) {
        return productService.filter(category, inStock, page, size);
    }

    // Optional nullable: GET /api/products/price-range?min=10&max=100
    @GetMapping("/price-range")
    public List<Product> byPriceRange(
            @RequestParam(required = false) BigDecimal min,
            @RequestParam(required = false) BigDecimal max) {
        return productService.findByPriceRange(min, max);
    }
}`
    },
    {
      step: 2,
      title: "Multi-Value Parameters and Map",
      explanation:
        "A parameter can accept multiple values using a List: ?tag=java&tag=spring. " +
        "@RequestParam Map<String,String> captures all query parameters as a map — useful for dynamic or unknown parameter sets.",
      code:
`@RestController
@RequestMapping("/api/articles")
public class ArticleController {

    // Multi-value: GET /api/articles?tag=java&tag=spring&tag=jpa
    @GetMapping
    public List<Article> byTags(
            @RequestParam(required = false) List<String> tag) {
        return tag == null || tag.isEmpty()
            ? articleService.findAll()
            : articleService.findByTags(tag);
    }

    // All params as a Map: GET /api/articles/filter?status=published&author=alice
    @GetMapping("/filter")
    public List<Article> filter(@RequestParam Map<String, String> filters) {
        return articleService.dynamicFilter(filters);
    }

    // Enum binding: GET /api/articles?sort=NEWEST
    @GetMapping("/sorted")
    public List<Article> sorted(
            @RequestParam(defaultValue = "NEWEST") ArticleSortOrder sort) {
        return articleService.findSorted(sort);
    }
}`
    },
    {
      step: 3,
      title: "Filter DTO with @ModelAttribute",
      explanation:
        "When you have many optional filter parameters, binding them into a POJO with @ModelAttribute is cleaner than individual @RequestParam annotations. " +
        "Spring populates the DTO's fields from matching query parameter names using setters.",
      code:
`// Filter DTO — all fields are optional
public class ProductFilter {
    private String  category;
    private Boolean inStock;
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
    private String  brand;
    // getters + setters
}

@RestController
@RequestMapping("/api/products")
public class ProductController {

    // GET /api/products/filter?category=Electronics&inStock=true&minPrice=50
    @GetMapping("/filter")
    public List<Product> filter(@ModelAttribute ProductFilter filter) {
        return productService.filter(filter);
    }
}

// ProductService translates the DTO to a JPA Specification:
@Service
public class ProductService {
    public List<Product> filter(ProductFilter f) {
        Specification<Product> spec = Specification.where(null);
        if (f.getCategory() != null)  spec = spec.and(hasCategory(f.getCategory()));
        if (f.getInStock()  != null)  spec = spec.and(isInStock(f.getInStock()));
        if (f.getMinPrice() != null)  spec = spec.and(priceGte(f.getMinPrice()));
        return repo.findAll(spec);
    }
}`
    }
  ],

  keyTakeaways: [
    "@RequestParam binds ?key=value query parameters — different from @PathVariable which binds URL segments.",
    "Use defaultValue to provide a fallback; use required=false for truly optional parameters.",
    "Multiple values for the same key (?tag=java&tag=spring) bind to List<String> parameters.",
    "@RequestParam Map<String,String> captures all query parameters dynamically.",
    "@ModelAttribute binds multiple query parameters to a POJO — cleaner for complex filter scenarios.",
    "Request parameters filter/sort/paginate resources; path variables identify specific resource instances."
  ],

  practiceQuestions: [
    mcq(
      "sbc-reqparam-q1",
      "Which URL correctly passes two values for a multi-value @RequestParam List<String> colors in a GET request?",
      [
        "/api/products?colors=[red,blue]",
        "/api/products?colors=red,blue",
        "/api/products?colors=red&colors=blue",
        "/api/products?colors={red,blue}"
      ],
      "/api/products?colors=red&colors=blue",
      "Spring MVC binds multiple values for the same parameter name to a List when the same key is repeated: ?colors=red&colors=blue. Some clients also support comma-separated values with spring.mvc.converters.preferred-json-mapper, but the standard HTTP multi-value form repeats the key."
    ),
    coding(
      "sbc-reqparam-c1",
      "Create a BookController with a GET /api/books endpoint that accepts optional query parameters: title (String), author (String), minYear and maxYear (Integer), genre (List<String>), and page/size (int, defaults 0/20). Return a filtered Page<Book>.",
`@RestController
@RequestMapping("/api/books")
public class BookController {

    // TODO: GET / with optional title, author, minYear, maxYear, genre (List), page, size
    // Return Page<Book> using PageRequest
}`,
`@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookRepository repo;
    public BookController(BookRepository repo) { this.repo = repo; }

    @GetMapping
    public Page<Book> list(
            @RequestParam(required = false)          String       title,
            @RequestParam(required = false)          String       author,
            @RequestParam(required = false)          Integer      minYear,
            @RequestParam(required = false)          Integer      maxYear,
            @RequestParam(required = false)          List<String> genre,
            @RequestParam(defaultValue = "0")        int          page,
            @RequestParam(defaultValue = "20")       int          size) {

        Pageable pageable = PageRequest.of(page, size, Sort.by("title"));

        // Build a dynamic specification
        Specification<Book> spec = Specification.where(null);
        if (title   != null) spec = spec.and((r,q,cb) -> cb.like(cb.lower(r.get("title")),  "%" + title.toLowerCase()  + "%"));
        if (author  != null) spec = spec.and((r,q,cb) -> cb.like(cb.lower(r.get("author")), "%" + author.toLowerCase() + "%"));
        if (minYear != null) spec = spec.and((r,q,cb) -> cb.greaterThanOrEqualTo(r.get("publishedYear"), minYear));
        if (maxYear != null) spec = spec.and((r,q,cb) -> cb.lessThanOrEqualTo(r.get("publishedYear"), maxYear));
        if (genre   != null && !genre.isEmpty()) spec = spec.and((r,q,cb) -> r.get("genre").in(genre));

        return repo.findAll(spec, pageable);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 18. Validation
// ─────────────────────────────────────────────
const TOPIC_VALIDATION = {
  id: "validation",
  title: "Validation",
  courseId: "spring-boot-core",
  section: "sbc-restful",
  prev: "request-parameters",
  next: "authentication",

  introduction:
    "Bean Validation (JSR-380 / Jakarta Validation) provides a declarative, annotation-driven validation model that integrates seamlessly with Spring Boot. " +
    "Constraints are declared on entity or DTO fields (@NotNull, @NotBlank, @Size, @Min, @Max, @Email, @Pattern, etc.) and Spring automatically validates them when @Valid or @Validated is placed on a controller method parameter. " +
    "Validation failures throw MethodArgumentNotValidException (for @RequestBody) or ConstraintViolationException (for @RequestParam / @PathVariable). " +
    "spring-boot-starter-validation brings Hibernate Validator (the reference implementation) to the classpath. " +
    "Custom constraints can be created by implementing ConstraintValidator<A, T>.",

  realWorldAnalogy: {
    title: "Passport Control at Border",
    body:
      "Submitting data to a REST API without validation is like boarding a flight without checking passports. " +
      "Bean Validation is the passport control checkpoint. " +
      "Each constraint (@NotBlank, @Email, @Size) is a specific rule the border officer applies: 'Is the passport non-expired? Is the photo a face? Is the name field not empty?'. " +
      "If any check fails, the traveller (request) is turned back with a precise reason. " +
      "@Valid is the instruction to 'check this passport'. " +
      "@ControllerAdvice is the supervisor who formats all rejection notices consistently before sending them back."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Constraint Annotations on DTOs",
      explanation:
        "Add spring-boot-starter-validation to the POM. " +
        "Annotate DTO or entity fields with constraint annotations. " +
        "Add @Valid to the @RequestBody parameter in the controller. " +
        "Spring validates the object before the method runs and throws MethodArgumentNotValidException if any constraint fails.",
      code:
`// DTO with validation constraints
public class CreateProductRequest {

    @NotBlank(message = "Product name is required")
    @Size(min = 2, max = 100, message = "Name must be 2–100 characters")
    private String name;

    @NotNull(message = "Price is required")
    @DecimalMin(value = "0.01", message = "Price must be at least 0.01")
    @Digits(integer = 8, fraction = 2, message = "Invalid price format")
    private BigDecimal price;

    @NotBlank
    @Size(max = 50)
    private String category;

    @Min(0)
    private int stockQuantity;

    // getters / setters
}

@RestController
@RequestMapping("/api/products")
public class ProductController {

    @PostMapping
    public ResponseEntity<Product> create(@Valid @RequestBody CreateProductRequest req) {
        // If validation fails, MethodArgumentNotValidException is thrown before this runs
        Product saved = productService.create(req);
        return ResponseEntity.created(URI.create("/api/products/" + saved.getId())).body(saved);
    }
}`
    },
    {
      step: 2,
      title: "Handling Validation Errors with @ControllerAdvice",
      explanation:
        "MethodArgumentNotValidException is thrown when @Valid fails on a @RequestBody. " +
        "ConstraintViolationException is thrown when @Validated fails on method parameters (@RequestParam, @PathVariable). " +
        "Handle both in @ControllerAdvice to return consistent, structured 400 error responses.",
      code:
`@RestControllerAdvice
public class ValidationExceptionHandler {

    // Handles @Valid @RequestBody validation failures
    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, Object> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> fieldErrors = new LinkedHashMap<>();
        ex.getBindingResult().getFieldErrors()
          .forEach(fe -> fieldErrors.put(fe.getField(), fe.getDefaultMessage()));

        return Map.of(
            "status",      400,
            "error",       "Validation Failed",
            "fieldErrors", fieldErrors,
            "timestamp",   Instant.now()
        );
    }

    // Handles @Validated on method params (path/query)
    @ExceptionHandler(ConstraintViolationException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, Object> handleConstraint(ConstraintViolationException ex) {
        String message = ex.getConstraintViolations().stream()
            .map(cv -> cv.getPropertyPath() + ": " + cv.getMessage())
            .collect(Collectors.joining(", "));
        return Map.of("status", 400, "error", message);
    }
}`
    },
    {
      step: 3,
      title: "Custom Constraints with ConstraintValidator",
      explanation:
        "Create a custom constraint by: (1) defining an annotation meta-annotated with @Constraint, (2) implementing ConstraintValidator<Annotation, TargetType>. " +
        "The validator's isValid() method contains the validation logic. " +
        "Cross-field constraints (e.g., password matches confirmation) are class-level constraints.",
      code:
`// Step 1: Define the annotation
@Documented
@Constraint(validatedBy = ValidSkuValidator.class)
@Target({ ElementType.FIELD })
@Retention(RetentionPolicy.RUNTIME)
public @interface ValidSku {
    String message() default "SKU must be in format ABC-1234";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}

// Step 2: Implement the validator
public class ValidSkuValidator implements ConstraintValidator<ValidSku, String> {
    private static final Pattern SKU_PATTERN = Pattern.compile("^[A-Z]{3}-\\d{4}\$");

    @Override
    public boolean isValid(String value, ConstraintValidatorContext ctx) {
        if (value == null) return true;  // let @NotNull handle null
        return SKU_PATTERN.matcher(value).matches();
    }
}

// Step 3: Use the custom constraint
public class CreateProductRequest {
    @ValidSku
    private String sku;
    // other fields...
}`
    },
    {
      step: 4,
      title: "Validation Groups and @Validated",
      explanation:
        "Validation groups allow different constraint subsets for create vs. update operations. " +
        "Define marker interfaces for groups, assign groups to constraints, and use @Validated(Group.class) in the controller. " +
        "@Validated (from Spring) supports groups; @Valid (Jakarta) does not.",
      code:
`// Marker interfaces for groups
public interface OnCreate {}
public interface OnUpdate {}

public class ProductRequest {

    @Null(groups = OnCreate.class, message = "ID must be null on create")
    @NotNull(groups = OnUpdate.class, message = "ID is required for update")
    private Long id;

    @NotBlank(groups = { OnCreate.class, OnUpdate.class })
    private String name;

    @NotNull(groups = OnCreate.class)
    private BigDecimal price;
}

@RestController
@RequestMapping("/api/products")
public class ProductController {

    @PostMapping
    public ResponseEntity<Product> create(
            @Validated(OnCreate.class) @RequestBody ProductRequest req) {
        // id must be null
        return ResponseEntity.created(URI.create("/api/products/1")).body(new Product());
    }

    @PutMapping("/{id}")
    public Product update(@PathVariable Long id,
                          @Validated(OnUpdate.class) @RequestBody ProductRequest req) {
        // id must not be null
        return productService.update(id, req);
    }
}`
    }
  ],

  keyTakeaways: [
    "Add spring-boot-starter-validation to get Hibernate Validator; annotate DTOs with @NotBlank, @Size, @Email, @Min, etc.",
    "@Valid on @RequestBody triggers validation before the method runs.",
    "Handle MethodArgumentNotValidException in @ControllerAdvice for consistent 400 error responses.",
    "Custom constraints are created by combining a @Constraint annotation with a ConstraintValidator implementation.",
    "Validation groups (@Validated(OnCreate.class)) apply different constraint subsets for create vs. update scenarios.",
    "@Validated (Spring) supports groups; @Valid (Jakarta standard) does not."
  ],

  practiceQuestions: [
    mcq(
      "sbc-validation-q1",
      "Which exception is thrown by Spring MVC when @Valid fails on a @RequestBody parameter?",
      ["ConstraintViolationException", "BindException", "MethodArgumentNotValidException", "ValidationException"],
      "MethodArgumentNotValidException",
      "MethodArgumentNotValidException is thrown when bean validation fails on a @RequestBody parameter annotated with @Valid. ConstraintViolationException is thrown when @Validated fails on method-level parameters like @RequestParam or @PathVariable. BindException occurs for form data binding failures."
    ),
    coding(
      "sbc-validation-c1",
      "Create a UserRegistrationRequest DTO with validation: username (3-20 chars, not blank, only alphanumeric), email (valid email format), password (min 8 chars, at least one digit via @Pattern), age (18-120). Add a custom @Adult constraint that checks age >= 18. Handle validation errors in a @RestControllerAdvice returning structured JSON.",
`// Custom @Adult constraint
@Constraint(validatedBy = AdultValidator.class)
@Target(ElementType.FIELD)
@Retention(RetentionPolicy.RUNTIME)
public @interface Adult {
    // TODO: message, groups, payload
}

// TODO: AdultValidator implements ConstraintValidator<Adult, Integer>

public class UserRegistrationRequest {
    // TODO: username — @NotBlank, @Size(3-20), @Pattern alphanumeric
    // TODO: email — @NotBlank, @Email
    // TODO: password — @NotBlank, @Size(min=8), @Pattern with digit requirement
    // TODO: age — @Adult
}

// TODO: @RestControllerAdvice for MethodArgumentNotValidException → 400 JSON`,
`@Documented
@Constraint(validatedBy = AdultValidator.class)
@Target({ ElementType.FIELD })
@Retention(RetentionPolicy.RUNTIME)
public @interface Adult {
    String message() default "User must be at least 18 years old";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}

public class AdultValidator implements ConstraintValidator<Adult, Integer> {
    @Override
    public boolean isValid(Integer age, ConstraintValidatorContext ctx) {
        return age != null && age >= 18;
    }
}

public class UserRegistrationRequest {

    @NotBlank(message = "Username is required")
    @Size(min = 3, max = 20, message = "Username must be 3-20 characters")
    @Pattern(regexp = "^[a-zA-Z0-9]+\$", message = "Username must be alphanumeric")
    private String username;

    @NotBlank(message = "Email is required")
    @Email(message = "Must be a valid email address")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 8, message = "Password must be at least 8 characters")
    @Pattern(regexp = ".*\\d.*", message = "Password must contain at least one digit")
    private String password;

    @NotNull(message = "Age is required")
    @Adult
    private Integer age;

    // getters / setters
}

@RestControllerAdvice
public class ValidationHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, Object> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new LinkedHashMap<>();
        ex.getBindingResult().getFieldErrors()
          .forEach(fe -> errors.put(fe.getField(), fe.getDefaultMessage()));
        return Map.of(
            "status",      400,
            "error",       "Validation Failed",
            "fieldErrors", errors,
            "timestamp",   Instant.now().toString()
        );
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────
export const SB_CORE_PART1 = {
  "spring-boot-core::sbc-spring-core::ioc-container":        TOPIC_IOC_CONTAINER,
  "spring-boot-core::sbc-spring-core::dependency-injection": TOPIC_DEPENDENCY_INJECTION,
  "spring-boot-core::sbc-spring-core::bean-lifecycle":       TOPIC_BEAN_LIFECYCLE,
  "spring-boot-core::sbc-spring-core::bean-scopes":          TOPIC_BEAN_SCOPES,
  "spring-boot-core::sbc-internal-arch::auto-configuration": TOPIC_AUTO_CONFIGURATION,
  "spring-boot-core::sbc-internal-arch::starter-projects":   TOPIC_STARTER_PROJECTS,
  "spring-boot-core::sbc-internal-arch::embedded-servers":   TOPIC_EMBEDDED_SERVERS,
  "spring-boot-core::sbc-internal-arch::dispatcher-servlet": TOPIC_DISPATCHER_SERVLET,
  "spring-boot-core::sbc-data-jpa::entity-mapping":          TOPIC_ENTITY_MAPPING,
  "spring-boot-core::sbc-data-jpa::repositories":            TOPIC_REPOSITORIES,
  "spring-boot-core::sbc-data-jpa::jpql":                    TOPIC_JPQL,
  "spring-boot-core::sbc-data-jpa::pagination-sorting":      TOPIC_PAGINATION_SORTING,
  "spring-boot-core::sbc-data-jpa::relationships-mapping":   TOPIC_RELATIONSHIPS_MAPPING,
  "spring-boot-core::sbc-restful::rest-principles":          TOPIC_REST_PRINCIPLES,
  "spring-boot-core::sbc-restful::response-entity":          TOPIC_RESPONSE_ENTITY,
  "spring-boot-core::sbc-restful::path-variables":           TOPIC_PATH_VARIABLES,
  "spring-boot-core::sbc-restful::request-parameters":       TOPIC_REQUEST_PARAMETERS,
  "spring-boot-core::sbc-restful::validation":               TOPIC_VALIDATION,
};
