// topicsAdvancedJava_part5a.js — Advanced Java: Spring Framework Basics
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

const TOPIC_SPRING_INTRO = {
  id: "spring-intro",
  title: "Introduction to Spring",
  courseId: "java-advanced",
  section: "spring-basics",
  prev: "hibernate-caching",
  next: "spring-arch",
  introduction: "Spring is a lightweight, open-source Java framework designed as a simpler alternative to the heavy EJB (Enterprise JavaBeans) model. It is built around two core principles: Inversion of Control (IoC) and Dependency Injection (DI), enabling developers to write plain old Java objects (POJOs) without framework-specific inheritance. The Spring ecosystem has grown into a comprehensive platform covering web, data, security, messaging, and microservices.",
  realWorldAnalogy: {
    title: "The Staffing Agency",
    body: "Think of Spring as a staffing agency. Instead of a company (your class) going out to hire and manage every employee (dependency) itself, the agency (Spring container) handles recruitment and assignment. The company just declares what roles it needs, and the agency wires everything together."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Spring vs EJB — Why Spring Exists",
      explanation: "EJBs required classes to extend/implement framework types, making them hard to test and tightly coupled to the container. Spring allows plain Java classes (POJOs) to act as managed components with no mandatory inheritance. This dramatically reduces boilerplate and improves testability.",
      code: `// EJB-style (old, heavy approach)
public class OrderEJB extends javax.ejb.EntityBean {
    // must implement lifecycle callbacks
}

// Spring-style (POJO — no framework inheritance)
@Service
public class OrderService {
    public void placeOrder(Order o) { /* business logic */ }
}`
    },
    {
      step: 2,
      title: "Core Principles: IoC and DI",
      explanation: "Inversion of Control means that the framework, not the developer, controls object creation and lifecycle. Dependency Injection is Spring's primary IoC mechanism — collaborating objects are injected into a class rather than the class creating them. Together they promote loose coupling and easier unit testing.",
      code: `// Without IoC — tight coupling
public class OrderService {
    private PaymentService payment = new PaymentService(); // bad
}

// With DI — loose coupling
@Service
public class OrderService {
    private final PaymentService payment;

    @Autowired
    public OrderService(PaymentService payment) {
        this.payment = payment; // injected by Spring
    }
}`
    },
    {
      step: 3,
      title: "Spring Ecosystem Overview",
      explanation: "Spring is not a single library but a family of projects. Spring Core provides IoC/DI, Spring MVC handles web requests, Spring Data simplifies database access, Spring Security secures applications, and Spring Boot removes most configuration boilerplate. Each project integrates seamlessly with the others.",
      code: `// Typical Spring Boot application entry point
// (ties the whole ecosystem together)
@SpringBootApplication  // enables auto-config, component scan
public class App {
    public static void main(String[] args) {
        SpringApplication.run(App.class, args);
    }
}
// Spring Boot auto-configures: web server, data source,
// security defaults, etc. based on classpath dependencies`
    },
  ],
  keyTakeaways: [
    "Spring was created as a lightweight POJO-based alternative to heavy EJB containers.",
    "Inversion of Control (IoC) means the container manages object creation, not the developer.",
    "Dependency Injection (DI) wires collaborating objects together, reducing tight coupling.",
    "Spring applications are highly testable because dependencies can be swapped with mocks.",
    "The Spring ecosystem covers web, data, security, messaging, and cloud/microservices.",
    "Spring Boot builds on top of Spring to eliminate XML configuration and speed up setup.",
  ],
  practiceQuestions: [
    mcq("spring-intro-q1", "What was Spring's primary motivation over EJB?", [
      "Faster runtime performance",
      "POJO-based development without mandatory framework inheritance",
      "Better database support",
      "Built-in HTTP server"
    ], 1, "Spring was designed to let developers use plain Java objects (POJOs) without extending EJB-specific classes, reducing boilerplate and coupling."),
    mcq("spring-intro-q2", "Which two principles are at the core of the Spring Framework?", [
      "Inheritance and Polymorphism",
      "Serialization and Reflection",
      "Inversion of Control and Dependency Injection",
      "Aspect Orientation and Transactions"
    ], 2, "IoC and DI are Spring's foundational principles. IoC means the container controls object lifecycles; DI is how collaborators are provided to objects."),
    coding("spring-intro-c1", "Refactor the tightly-coupled class below to use constructor-based Dependency Injection with the @Autowired annotation.",
      `@Service
public class NotificationService {
    // TODO: inject EmailSender via constructor, not new
    private EmailSender emailSender = new EmailSender();

    public void notify(String msg) {
        emailSender.send(msg);
    }
}`,
      `@Service
public class NotificationService {
    private final EmailSender emailSender;

    @Autowired
    public NotificationService(EmailSender emailSender) {
        this.emailSender = emailSender;
    }

    public void notify(String msg) {
        emailSender.send(msg);
    }
}`
    ),
  ],
};

const TOPIC_SPRING_ARCH = {
  id: "spring-arch",
  title: "Spring Architecture",
  courseId: "java-advanced",
  section: "spring-basics",
  prev: "spring-intro",
  next: "ioc-container",
  introduction: "Spring is organized as a set of loosely coupled modules, each packaged as a separate JAR you include only if needed. At the center sits the Core Container (core, beans, context, expression), and around it are modules for data access (jdbc, orm, tx), web (web, webmvc), and cross-cutting concerns (aop, aspects). ApplicationContext is the central container interface that stitches all modules together.",
  realWorldAnalogy: {
    title: "The LEGO Set",
    body: "Spring's modular architecture is like a LEGO set. You don't have to use every brick — you pick only the modules relevant to your project (web, data, security) and they all snap together through a standard interface. The Core Container is the baseplate everything attaches to."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Core Container Modules",
      explanation: "The spring-core and spring-beans modules provide the IoC and DI foundation. spring-context builds on top of them to add internationalization, event propagation, and ApplicationContext. spring-expression (SpEL) lets you query and manipulate objects at runtime using a powerful expression language.",
      code: `// Maven: include only what you need
<dependency>
    <groupId>org.springframework</groupId>
    <artifactId>spring-context</artifactId> <!-- pulls core+beans -->
    <version>6.1.0</version>
</dependency>

// ApplicationContext is the main entry point
ApplicationContext ctx =
    new AnnotationConfigApplicationContext(AppConfig.class);
MyService svc = ctx.getBean(MyService.class);`
    },
    {
      step: 2,
      title: "Data Access and Web Modules",
      explanation: "spring-jdbc simplifies JDBC by eliminating boilerplate try/catch and resource management. spring-orm integrates with JPA/Hibernate. spring-webmvc implements the Model-View-Controller pattern for building HTTP-based web applications. spring-websocket adds real-time communication support.",
      code: `// spring-jdbc: no try/catch/finally boilerplate
@Repository
public class ProductDao {
    @Autowired
    private JdbcTemplate jdbc;

    public List<Product> findAll() {
        return jdbc.query(
            "SELECT * FROM products",
            (rs, row) -> new Product(rs.getLong("id"),
                                     rs.getString("name"))
        );
    }
}`
    },
    {
      step: 3,
      title: "ApplicationContext as Central Container",
      explanation: "ApplicationContext extends BeanFactory with enterprise features: event publishing, AOP integration, internationalization, and environment abstraction. Common implementations include AnnotationConfigApplicationContext (Java config), ClassPathXmlApplicationContext (XML), and the embedded context auto-created by Spring Boot.",
      code: `// Java-config based context
@Configuration
@ComponentScan("com.example")
public class AppConfig { }

public class Main {
    public static void main(String[] args) {
        ApplicationContext ctx =
            new AnnotationConfigApplicationContext(AppConfig.class);

        // retrieve beans, publish events, access environment
        UserService us = ctx.getBean(UserService.class);
        ctx.publishEvent(new AppStartedEvent(ctx));
    }
}`
    },
  ],
  keyTakeaways: [
    "Spring is modular — include only the JARs your application actually needs.",
    "The Core Container (spring-core, spring-beans, spring-context) is the foundation.",
    "spring-jdbc and spring-orm modules remove JDBC and ORM boilerplate.",
    "spring-webmvc provides the DispatcherServlet-based MVC web framework.",
    "spring-aop enables cross-cutting concerns like logging and transaction management.",
    "ApplicationContext is the central container, extending BeanFactory with enterprise features.",
  ],
  practiceQuestions: [
    mcq("spring-arch-q1", "Which Spring module provides the core IoC and DI functionality?", [
      "spring-webmvc",
      "spring-orm",
      "spring-context",
      "spring-aop"
    ], 2, "spring-context (which includes spring-core and spring-beans) is the foundational IoC/DI module providing ApplicationContext."),
    mcq("spring-arch-q2", "What does spring-jdbc primarily eliminate?", [
      "The need for SQL queries",
      "JDBC boilerplate (try/catch, connection close, ResultSet handling)",
      "The need for a database",
      "Hibernate configuration"
    ], 1, "spring-jdbc wraps JDBC calls with JdbcTemplate, automatically managing resources and translating checked SQLExceptions to unchecked exceptions."),
    coding("spring-arch-c1", "Create an AnnotationConfigApplicationContext, retrieve a bean of type GreetingService, and call its greet() method.",
      `import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class Main {
    public static void main(String[] args) {
        // TODO: create context from AppConfig.class,
        // get GreetingService bean, call greet()
    }
}`,
      `import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class Main {
    public static void main(String[] args) {
        AnnotationConfigApplicationContext ctx =
            new AnnotationConfigApplicationContext(AppConfig.class);

        GreetingService gs = ctx.getBean(GreetingService.class);
        gs.greet();

        ctx.close();
    }
}`
    ),
  ],
};

const TOPIC_IOC_CONTAINER = {
  id: "ioc-container",
  title: "IOC Container",
  courseId: "java-advanced",
  section: "spring-basics",
  prev: "spring-arch",
  next: "dependency-inj",
  introduction: "Inversion of Control (IoC) is a design principle where control over object creation and lifecycle is transferred from the application code to an external container. Spring's IoC container reads configuration metadata (annotations, XML, or Java config), instantiates beans, wires their dependencies, and manages their entire lifecycle. The two main container interfaces are BeanFactory (lightweight) and ApplicationContext (full-featured).",
  realWorldAnalogy: {
    title: "The Restaurant Kitchen",
    body: "In a self-service restaurant you (the class) fetch your own cutlery, plates, and food (dependencies). In a full-service restaurant (IoC container), the waiter brings everything to your table — you just declare what you want. The kitchen (container) decides when and how items are prepared and delivered."
  },
  conceptSteps: [
    {
      step: 1,
      title: "The IoC Principle",
      explanation: "Traditionally, a class controls the creation of objects it depends on (new keyword). With IoC this is inverted — the container creates and manages those objects, then hands them to the class. This reduces coupling because the class has no knowledge of how its dependencies are constructed.",
      code: `// Traditional control — class owns creation
public class ReportService {
    private DataSource ds = new HikariDataSource(config); // tightly coupled
}

// IoC — container owns creation and hands it over
@Service
public class ReportService {
    private final DataSource ds;  // provided by container

    public ReportService(DataSource ds) {
        this.ds = ds;
    }
}`
    },
    {
      step: 2,
      title: "BeanFactory vs ApplicationContext",
      explanation: "BeanFactory is the simplest container — it provides basic DI and lazy bean initialization, suitable for resource-constrained environments. ApplicationContext extends BeanFactory and adds AOP integration, event publishing, internationalization, and eager singleton initialization. In practice, ApplicationContext is almost always preferred.",
      code: `// BeanFactory — basic, lazy initialization
BeanFactory factory =
    new XmlBeanFactory(new ClassPathResource("beans.xml"));
// bean not created yet — only created on first getBean()
MyBean b = (MyBean) factory.getBean("myBean");

// ApplicationContext — eager, feature-rich
ApplicationContext ctx =
    new ClassPathXmlApplicationContext("beans.xml");
// all singletons created at startup
MyBean b2 = ctx.getBean(MyBean.class);`
    },
    {
      step: 3,
      title: "Container Configuration Sources",
      explanation: "The IoC container reads configuration metadata to know what beans to create. Spring supports three styles: XML (classic), Java @Configuration classes (type-safe), and annotation scanning with @Component/@Service. All three can be mixed in the same application.",
      code: `// 1. XML config (beans.xml)
// <bean id="userService" class="com.example.UserService"/>

// 2. Java @Configuration
@Configuration
public class AppConfig {
    @Bean
    public UserService userService() {
        return new UserService();
    }
}

// 3. Annotation-based (auto-detected via @ComponentScan)
@Service                      // Spring discovers this automatically
public class UserService { }`
    },
  ],
  keyTakeaways: [
    "IoC inverts object-creation responsibility from the class to an external container.",
    "The Spring IoC container reads metadata to instantiate, configure, and assemble beans.",
    "BeanFactory is the base container with lazy initialization; suitable for minimal environments.",
    "ApplicationContext extends BeanFactory with AOP, events, i18n, and eager initialization.",
    "Configuration can be provided via XML, Java @Configuration classes, or classpath scanning.",
    "IoC results in loose coupling, easier unit testing, and cleaner separation of concerns.",
  ],
  practiceQuestions: [
    mcq("ioc-q1", "Which container initializes all singleton beans eagerly at startup?", [
      "BeanFactory",
      "ApplicationContext",
      "Both behave the same",
      "Neither — beans are always lazy"
    ], 1, "ApplicationContext eagerly instantiates all singleton beans at context startup. BeanFactory uses lazy initialization and creates beans only on first getBean() call."),
    mcq("ioc-q2", "What does 'Inversion of Control' mean in the context of Spring?", [
      "The database controls query execution",
      "The framework controls object creation and lifecycle instead of the application code",
      "Unit tests control production behavior",
      "XML controls Java code compilation"
    ], 1, "IoC means control over creating and wiring dependencies is moved from application code (new keyword) to the Spring container, reducing coupling."),
    coding("ioc-c1", "Define a Spring @Configuration class that declares a single @Bean method returning a new instance of EmailService.",
      `import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

// TODO: complete the configuration class
public class AppConfig {
    // declare EmailService bean here
}`,
      `import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class AppConfig {
    @Bean
    public EmailService emailService() {
        return new EmailService();
    }
}`
    ),
  ],
};

const TOPIC_DEPENDENCY_INJ = {
  id: "dependency-inj",
  title: "Dependency Injection",
  courseId: "java-advanced",
  section: "spring-basics",
  prev: "ioc-container",
  next: "spring-bean-lc",
  introduction: "Dependency Injection (DI) is the mechanism through which Spring implements IoC — instead of a class creating its own collaborators, they are injected by the container at runtime. Spring supports three injection styles: constructor injection (recommended for mandatory dependencies), setter injection (for optional dependencies), and field injection (convenient but harder to test). @Autowired and @Qualifier are the key annotations.",
  realWorldAnalogy: {
    title: "The Car Assembly Line",
    body: "A car frame doesn't go out and fetch its own engine and tyres — the assembly line (container) brings the exact right parts and installs them. If two engines fit the same slot (@Qualifier), the supervisor picks the correct one by label. The frame just declares what slots it has."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Constructor vs Setter Injection",
      explanation: "Constructor injection passes dependencies through the constructor, making them mandatory and allowing fields to be final (immutable). Setter injection uses public setters, making dependencies optional and replaceable after construction. Constructor injection is preferred for required dependencies because it prevents partially initialized objects.",
      code: `// Constructor injection (preferred for required deps)
@Service
public class OrderService {
    private final PaymentGateway gateway;

    @Autowired  // optional if single constructor (Spring 4.3+)
    public OrderService(PaymentGateway gateway) {
        this.gateway = gateway;
    }
}

// Setter injection (use for optional deps)
@Service
public class ReportService {
    private Formatter formatter;

    @Autowired
    public void setFormatter(Formatter formatter) {
        this.formatter = formatter;
    }
}`
    },
    {
      step: 2,
      title: "@Autowired and @Qualifier",
      explanation: "@Autowired tells Spring to inject a matching bean by type. When multiple beans of the same type exist, Spring throws a NoUniqueBeanDefinitionException. @Qualifier disambiguates by specifying the exact bean name to inject.",
      code: `@Component("smtpSender")
public class SmtpEmailSender implements EmailSender { }

@Component("mockSender")
public class MockEmailSender implements EmailSender { }

@Service
public class NotificationService {
    private final EmailSender sender;

    @Autowired
    public NotificationService(
            @Qualifier("smtpSender") EmailSender sender) {
        this.sender = sender;  // injects SmtpEmailSender
    }
}`
    },
    {
      step: 3,
      title: "Benefits of DI",
      explanation: "DI improves testability because real dependencies can be swapped with mocks in unit tests without changing production code. It promotes loose coupling since classes depend on interfaces, not concrete implementations. It also centralizes configuration, making it easy to change implementations application-wide.",
      code: `// Production wiring — Spring injects real implementation
@Service
public class UserService {
    private final UserRepository repo; // interface

    @Autowired
    public UserService(UserRepository repo) { this.repo = repo; }
}

// Unit test — inject a mock without touching UserService
@Test
void testFindUser() {
    UserRepository mockRepo = Mockito.mock(UserRepository.class);
    when(mockRepo.findById(1L)).thenReturn(Optional.of(new User()));

    UserService svc = new UserService(mockRepo); // constructor DI
    assertNotNull(svc.findById(1L));
}`
    },
  ],
  keyTakeaways: [
    "Constructor injection is preferred for mandatory dependencies; it allows final fields.",
    "Setter injection suits optional dependencies that may be changed after construction.",
    "@Autowired instructs Spring to inject a bean matching the parameter type.",
    "@Qualifier resolves ambiguity when multiple beans of the same type exist.",
    "DI enables easy unit testing by allowing mock dependencies to be injected.",
    "Loose coupling via interfaces means implementations can be swapped with zero code changes.",
  ],
  practiceQuestions: [
    mcq("di-q1", "Which injection style allows declaring a field as final?", [
      "Field injection",
      "Setter injection",
      "Constructor injection",
      "Method injection"
    ], 2, "Only constructor injection sets the field before the object is fully constructed, allowing the field to be declared final and guaranteeing immutability."),
    mcq("di-q2", "What Spring annotation is used to pick a specific bean when multiple candidates exist?", [
      "@Primary",
      "@Qualifier",
      "@Component",
      "@Required"
    ], 1, "@Qualifier specifies the exact bean name to inject when @Autowired finds more than one matching bean. @Primary is an alternative that marks a default but @Qualifier overrides it."),
    coding("di-c1", "Add constructor-based DI to OrderProcessor so it receives an InventoryService. Use @Autowired.",
      `@Service
public class OrderProcessor {
    // TODO: inject InventoryService via constructor

    public void process(Order order) {
        // inventoryService.reserve(order);
    }
}`,
      `@Service
public class OrderProcessor {
    private final InventoryService inventoryService;

    @Autowired
    public OrderProcessor(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    public void process(Order order) {
        inventoryService.reserve(order);
    }
}`
    ),
  ],
};

const TOPIC_SPRING_BEAN_LC = {
  id: "spring-bean-lc",
  title: "Bean Lifecycle",
  courseId: "java-advanced",
  section: "spring-basics",
  prev: "dependency-inj",
  next: "spring-config",
  introduction: "Spring beans go through a well-defined lifecycle managed by the IoC container: instantiation, property injection, post-initialization callbacks, active use, and pre-destruction callbacks before the bean is discarded. Developers hook into this lifecycle using @PostConstruct (setup) and @PreDestroy (cleanup). Bean scope controls how many instances are created — singleton (default, one per container) or prototype (new instance per request).",
  realWorldAnalogy: {
    title: "The Employee Lifecycle",
    body: "A new hire (bean instantiation) fills in their profile (property injection), then attends orientation (@PostConstruct). They work productively (active use). On their last day they hand over responsibilities (@PreDestroy) before leaving (destruction). A singleton is like one permanent employee; a prototype is like hiring a new contractor for each task."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Lifecycle Phases",
      explanation: "Spring creates a bean, injects its dependencies, then calls the @PostConstruct method for any setup work (opening connections, warming caches). When the context closes, @PreDestroy is called before the bean is destroyed, allowing graceful shutdown and resource release.",
      code: `@Component
public class CacheManager {
    private Map<String, Object> cache;

    @PostConstruct          // called after DI, before first use
    public void init() {
        cache = new HashMap<>();
        System.out.println("Cache initialized");
    }

    @PreDestroy             // called before bean is destroyed
    public void destroy() {
        cache.clear();
        System.out.println("Cache cleared");
    }
}`
    },
    {
      step: 2,
      title: "Singleton vs Prototype Scope",
      explanation: "Singleton scope (default) means the container creates exactly one instance of the bean and reuses it for every request. Prototype scope creates a brand-new instance each time the bean is requested from the container. Spring does not call @PreDestroy for prototype beans — the caller is responsible for cleanup.",
      code: `// Singleton (default) — one shared instance
@Component
// same as: @Scope("singleton")
public class AppConfig { }

// Prototype — new instance each time
@Component
@Scope("prototype")
public class ReportBuilder {
    private List<String> rows = new ArrayList<>();
    // each caller gets a fresh ReportBuilder
}`
    },
    {
      step: 3,
      title: "Additional Scopes and BeanPostProcessor",
      explanation: "Beyond singleton and prototype, Spring provides request and session scopes for web applications. BeanPostProcessor is an extension point that intercepts beans before and after initialization — Spring uses this internally for AOP proxies, validation, and @Autowired processing.",
      code: `// Web-scoped beans
@Component
@Scope(value = "request",
       proxyMode = ScopedProxyMode.TARGET_CLASS)
public class RequestContext {
    private String requestId = UUID.randomUUID().toString();
}

// Custom BeanPostProcessor
@Component
public class AuditPostProcessor implements BeanPostProcessor {
    @Override
    public Object postProcessAfterInitialization(
            Object bean, String beanName) {
        System.out.println("Bean ready: " + beanName);
        return bean;
    }
}`
    },
  ],
  keyTakeaways: [
    "Spring manages the full bean lifecycle: instantiate → inject → @PostConstruct → use → @PreDestroy → destroy.",
    "@PostConstruct runs after all dependencies are injected; ideal for initialization logic.",
    "@PreDestroy runs before the bean is removed; ideal for releasing resources.",
    "Singleton scope (default) creates one shared instance per ApplicationContext.",
    "Prototype scope creates a new instance each time the bean is requested.",
    "BeanPostProcessor allows customizing bean initialization behavior across all beans.",
  ],
  practiceQuestions: [
    mcq("bean-lc-q1", "When is a @PostConstruct method called?", [
      "Before constructor execution",
      "After the bean is created and dependencies are injected",
      "After @PreDestroy",
      "Only for prototype-scoped beans"
    ], 1, "@PostConstruct is called by Spring after the bean's constructor runs and all @Autowired dependencies are injected, making it the right place for initialization."),
    mcq("bean-lc-q2", "Which scope creates a new bean instance for every getBean() call?", [
      "singleton",
      "session",
      "prototype",
      "request"
    ], 2, "Prototype scope tells the container to create a fresh instance each time the bean is requested. Singleton returns the same shared instance every time."),
    coding("bean-lc-c1", "Add @PostConstruct and @PreDestroy methods to the DatabasePool class that print 'Pool opened' and 'Pool closed' respectively.",
      `import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.springframework.stereotype.Component;

@Component
public class DatabasePool {
    // TODO: add lifecycle callbacks
}`,
      `import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.springframework.stereotype.Component;

@Component
public class DatabasePool {

    @PostConstruct
    public void open() {
        System.out.println("Pool opened");
    }

    @PreDestroy
    public void close() {
        System.out.println("Pool closed");
    }
}`
    ),
  ],
};

const TOPIC_SPRING_CONFIG = {
  id: "spring-config",
  title: "Spring Configuration",
  courseId: "java-advanced",
  section: "spring-basics",
  prev: "spring-bean-lc",
  next: "spring-annot",
  introduction: "Spring supports three approaches to configuring beans: classic XML (beans.xml), Java-based @Configuration classes with @Bean methods, and annotation-driven auto-detection with @Component and @ComponentScan. All three can coexist in one application. Choosing the right approach depends on team conventions, need for type-safety, and how dynamic the configuration needs to be.",
  realWorldAnalogy: {
    title: "Blueprint Formats",
    body: "Building a house can be specified in hand-drawn blueprints (XML), structured CAD files (Java @Configuration), or by using smart prefab modules that self-describe their connections (annotations). All three produce the same house — the choice depends on tooling, team skill, and project needs."
  },
  conceptSteps: [
    {
      step: 1,
      title: "XML Configuration",
      explanation: "XML was Spring's original configuration style. A beans.xml file declares beans with <bean> elements and wires dependencies with <property> or <constructor-arg> tags. It is verbose but keeps configuration external to code — useful when configuration must be changed without recompiling.",
      code: `<!-- beans.xml -->
<beans xmlns="http://www.springframework.org/schema/beans"
       xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
       xsi:schemaLocation="...">

    <bean id="dataSource" class="com.zaxxer.hikari.HikariDataSource">
        <property name="jdbcUrl" value="jdbc:mysql://localhost/mydb"/>
    </bean>

    <bean id="userRepo" class="com.example.UserRepository">
        <constructor-arg ref="dataSource"/>
    </bean>
</beans>`
    },
    {
      step: 2,
      title: "Java @Configuration",
      explanation: "@Configuration marks a class as a source of bean definitions. @Bean methods are called by the container and their return values are registered as managed beans. This approach is type-safe, refactorable, and IDE-friendly, making it the modern preferred style for explicit wiring.",
      code: `@Configuration
public class DataConfig {

    @Bean
    public DataSource dataSource() {
        HikariDataSource ds = new HikariDataSource();
        ds.setJdbcUrl("jdbc:mysql://localhost/mydb");
        return ds;
    }

    @Bean
    public UserRepository userRepository(DataSource ds) {
        return new UserRepository(ds);  // Spring injects dataSource()
    }
}`
    },
    {
      step: 3,
      title: "Annotation-Based Auto-Detection",
      explanation: "@ComponentScan tells Spring to scan a package for classes annotated with @Component, @Service, @Repository, or @Controller and register them as beans automatically. This is the most concise approach and is standard in Spring Boot applications, reducing explicit bean declarations to nearly zero.",
      code: `@Configuration
@ComponentScan("com.example")   // scan this package and sub-packages
public class AppConfig { }      // no @Bean methods needed!

// Spring automatically discovers these:
@Service
public class ProductService { }   // registered as bean

@Repository
public class ProductDao { }       // registered as bean

@RestController
public class ProductController { } // registered as bean`
    },
  ],
  keyTakeaways: [
    "XML configuration is verbose but keeps wiring external to compiled code.",
    "@Configuration + @Bean provides type-safe, IDE-refactorable explicit bean definitions.",
    "@ComponentScan enables automatic bean detection via stereotype annotations.",
    "All three styles can coexist and are frequently mixed in real projects.",
    "Spring Boot relies heavily on annotation-based config plus auto-configuration.",
    "Use @Configuration for infrastructure beans (DataSource, etc.) and @Component for application beans.",
  ],
  practiceQuestions: [
    mcq("spring-cfg-q1", "Which annotation marks a class as a source of @Bean method definitions?", [
      "@Component",
      "@Configuration",
      "@Service",
      "@EnableBeans"
    ], 1, "@Configuration designates a class as a configuration class whose @Bean-annotated methods produce beans managed by the Spring container."),
    mcq("spring-cfg-q2", "What does @ComponentScan do?", [
      "Scans for security vulnerabilities",
      "Registers all classes in a JAR as beans",
      "Instructs Spring to search specified packages for stereotype-annotated classes",
      "Generates XML from Java classes"
    ], 2, "@ComponentScan directs Spring to scan the given packages for @Component, @Service, @Repository, and @Controller classes and register them as beans automatically."),
    coding("spring-cfg-c1", "Write a @Configuration class named InfraConfig with a @Bean method that creates and returns a new PasswordEncoder (BCryptPasswordEncoder).",
      `import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

// TODO: complete InfraConfig
public class InfraConfig {

}`,
      `import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class InfraConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}`
    ),
  ],
};

const TOPIC_SPRING_ANNOT = {
  id: "spring-annot",
  title: "Spring Annotations",
  courseId: "java-advanced",
  section: "spring-basics",
  prev: "spring-config",
  next: "spring-modules",
  introduction: "Spring provides a rich set of annotations that drive component scanning, dependency injection, configuration, and bean metadata. Stereotype annotations (@Component, @Service, @Repository, @Controller) identify bean roles. Injection annotations (@Autowired, @Qualifier, @Value) wire dependencies and properties. Scope and scan annotations (@Scope, @ComponentScan) control instantiation and discovery.",
  realWorldAnalogy: {
    title: "Job Titles and Badges",
    body: "In a company, job titles (Engineer, Manager, Salesperson) are like stereotype annotations — they indicate a role and unlock role-specific tools. A badge (@Autowired) gives automatic access to shared resources. A name tag (@Qualifier) resolves which of two engineers with the same skill to call. A desk location (@Scope) determines whether someone is permanent staff or a temp."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Stereotype Annotations",
      explanation: "@Component is the generic marker for any Spring-managed bean. @Service specializes @Component for business-logic classes. @Repository specializes it for data-access classes (and enables exception translation). @Controller marks MVC web controllers. All four trigger auto-detection under @ComponentScan.",
      code: `@Component          // generic managed bean
public class UtilHelper { }

@Service            // business layer
public class InvoiceService { }

@Repository         // data access layer — also wraps DB exceptions
public class InvoiceRepository { }

@Controller         // Spring MVC web controller
public class InvoiceController { }

// All four are discovered by @ComponentScan and registered
// as Spring beans automatically.`
    },
    {
      step: 2,
      title: "@Autowired, @Qualifier, and @Value",
      explanation: "@Autowired injects a matching bean by type into a field, constructor, or setter. @Value injects scalar values from application.properties or SpEL expressions. @Qualifier selects a specific bean by name when multiple candidates exist for the same type.",
      code: `@Service
public class AppService {

    // inject from application.properties: app.name=MyApp
    @Value("\${app.name}")
    private String appName;

    // inject bean by type
    @Autowired
    private MetricsCollector metrics;

    // inject specific bean when two EmailSender beans exist
    @Autowired
    @Qualifier("smtpSender")
    private EmailSender emailSender;
}`
    },
    {
      step: 3,
      title: "@Scope and @ComponentScan",
      explanation: "@Scope on a component class overrides the default singleton scope. Accepted values include 'singleton', 'prototype', 'request', and 'session'. @ComponentScan on a @Configuration class specifies which package(s) to scan. It accepts basePackages (strings) or basePackageClasses (type-safe class references).",
      code: `// Prototype-scoped service
@Service
@Scope("prototype")
public class ReportGenerator {
    // new instance per injection point
}

// Targeted component scan
@Configuration
@ComponentScan(
    basePackages = "com.example.services",
    basePackageClasses = { RepoMarker.class } // type-safe alternative
)
public class AppConfig { }`
    },
  ],
  keyTakeaways: [
    "@Component, @Service, @Repository, and @Controller are stereotype annotations that mark beans.",
    "@Repository additionally enables Spring's DataAccessException translation for DB errors.",
    "@Autowired injects beans by type; works on constructors, setters, and fields.",
    "@Qualifier resolves ambiguity when multiple beans match the same injection type.",
    "@Value injects property values or SpEL expressions into fields.",
    "@ComponentScan defines which packages Spring searches for annotated components.",
  ],
  practiceQuestions: [
    mcq("spring-annot-q1", "Which annotation is best suited for a data-access class that also benefits from exception translation?", [
      "@Component",
      "@Service",
      "@Repository",
      "@Controller"
    ], 2, "@Repository is the right stereotype for DAO classes. Spring automatically translates JDBC/JPA exceptions into Spring's DataAccessException hierarchy for @Repository beans."),
    mcq("spring-annot-q2", "How do you inject a value from application.properties into a Spring bean field?", [
      "@Autowired",
      "@Inject",
      "@Value",
      "@Property"
    ], 2, "@Value(\"${property.key}\") reads the value of the specified key from the application's environment (application.properties, environment variables, etc.) and injects it."),
    coding("spring-annot-c1", "Create a @Service class DiscountService with a field maxDiscount injected from property 'discount.max' using @Value, and a field NotificationService injected via @Autowired.",
      `import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

// TODO: complete DiscountService
public class DiscountService {

}`,
      `import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class DiscountService {

    @Value("\${discount.max}")
    private double maxDiscount;

    @Autowired
    private NotificationService notificationService;
}`
    ),
  ],
};

const TOPIC_SPRING_MODULES = {
  id: "spring-modules",
  title: "Spring Modules",
  courseId: "java-advanced",
  section: "spring-basics",
  prev: "spring-annot",
  next: "sb-intro",
  introduction: "The Spring ecosystem consists of specialized modules that address different enterprise concerns. Spring Core provides IoC/DI, Spring MVC handles RESTful web APIs, Spring Data eliminates boilerplate repository code, Spring Security handles authentication and authorization, Spring AOP adds cross-cutting concerns, and Spring Boot wraps everything with auto-configuration and an embedded server. Understanding which module solves which problem is key to effective Spring development.",
  realWorldAnalogy: {
    title: "The Swiss Army Knife",
    body: "The Spring ecosystem is like a Swiss Army knife. The main blade (Core) does fundamental work, but there are specialized tools for cutting wire (Security), opening bottles (Data), filing (AOP), and so on. Spring Boot is the handle that makes every tool easier to grip and deploy quickly."
  },
  conceptSteps: [
    {
      step: 1,
      title: "Spring Core, MVC, and Data",
      explanation: "Spring Core is the foundation providing IoC, DI, and the ApplicationContext. Spring MVC (spring-webmvc) provides the DispatcherServlet, @RestController, and request mapping for building HTTP APIs. Spring Data provides repository abstractions (JpaRepository, MongoRepository) that auto-generate CRUD operations from interface methods.",
      code: `// Spring MVC — REST endpoint
@RestController
@RequestMapping("/api/users")
public class UserController {
    @Autowired private UserRepository repo;

    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id) {
        return repo.findById(id).orElseThrow();
    }
}

// Spring Data — zero boilerplate repository
public interface UserRepository
        extends JpaRepository<User, Long> {
    List<User> findByLastName(String lastName); // auto-implemented
}`
    },
    {
      step: 2,
      title: "Spring Security and Spring AOP",
      explanation: "Spring Security integrates with Spring MVC to provide authentication (who are you?) and authorization (what can you do?) with minimal boilerplate. Spring AOP enables cross-cutting concerns — logging, transactions, caching — to be applied to beans using advice and pointcuts without modifying business logic.",
      code: `// Spring Security — protect endpoints
@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http)
            throws Exception {
        http.authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/admin/**").hasRole("ADMIN")
            .anyRequest().authenticated());
        return http.build();
    }
}

// Spring AOP — cross-cutting logging
@Aspect @Component
public class LoggingAspect {
    @Before("execution(* com.example.service.*.*(..))")
    public void logBefore(JoinPoint jp) {
        System.out.println("Calling: " + jp.getSignature());
    }
}`
    },
    {
      step: 3,
      title: "Spring Boot — The Accelerator",
      explanation: "Spring Boot builds on top of all Spring modules and adds auto-configuration (detects classpath dependencies and configures them automatically), starter POMs (curated dependency sets), an embedded web server (Tomcat/Jetty), and Actuator endpoints for health monitoring. It enables production-ready Spring apps in minutes without XML.",
      code: `// One dependency pulls in MVC + Tomcat + Jackson + more
// pom.xml:
// <dependency>
//   <groupId>org.springframework.boot</groupId>
//   <artifactId>spring-boot-starter-web</artifactId>
// </dependency>

@SpringBootApplication          // @Configuration + @ComponentScan
public class App {              // + @EnableAutoConfiguration
    public static void main(String[] args) {
        SpringApplication.run(App.class, args);
        // embedded Tomcat starts on port 8080 automatically
    }
}`
    },
  ],
  keyTakeaways: [
    "Spring Core provides the IoC container and DI that all other modules build upon.",
    "Spring MVC handles HTTP requests via DispatcherServlet and @RestController.",
    "Spring Data generates repository implementations automatically from interface definitions.",
    "Spring Security provides pluggable authentication and role-based authorization.",
    "Spring AOP applies cross-cutting logic (logging, transactions) via aspects and pointcuts.",
    "Spring Boot auto-configures modules based on classpath, eliminating most manual setup.",
  ],
  practiceQuestions: [
    mcq("spring-mod-q1", "Which Spring module automatically implements CRUD methods for a JpaRepository interface?", [
      "Spring AOP",
      "Spring MVC",
      "Spring Data",
      "Spring Security"
    ], 2, "Spring Data JPA inspects repository interfaces extending JpaRepository and generates implementations for standard CRUD and query methods at startup."),
    mcq("spring-mod-q2", "What is the purpose of Spring Boot's auto-configuration?", [
      "It compiles Java code faster",
      "It automatically configures Spring beans based on classpath dependencies",
      "It replaces Spring Core",
      "It provides a visual configuration UI"
    ], 1, "Spring Boot auto-configuration detects libraries on the classpath (e.g., Hibernate, Tomcat) and configures sensible default beans, removing the need for explicit setup."),
    coding("spring-mod-c1", "Define a Spring Data JPA repository interface for an Employee entity (Long id) that extends JpaRepository and adds a derived query method to find employees by department name.",
      `import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

// TODO: define the repository interface
`,
      `import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EmployeeRepository
        extends JpaRepository<Employee, Long> {

    // Spring Data generates the SQL automatically
    List<Employee> findByDepartmentName(String departmentName);
}`
    ),
  ],
};

export const ADV_JAVA_PART5A = {
  "java-advanced::spring-basics::spring-intro":     TOPIC_SPRING_INTRO,
  "java-advanced::spring-basics::spring-arch":      TOPIC_SPRING_ARCH,
  "java-advanced::spring-basics::ioc-container":    TOPIC_IOC_CONTAINER,
  "java-advanced::spring-basics::dependency-inj":   TOPIC_DEPENDENCY_INJ,
  "java-advanced::spring-basics::spring-bean-lc":   TOPIC_SPRING_BEAN_LC,
  "java-advanced::spring-basics::spring-config":    TOPIC_SPRING_CONFIG,
  "java-advanced::spring-basics::spring-annot":     TOPIC_SPRING_ANNOT,
  "java-advanced::spring-basics::spring-modules":   TOPIC_SPRING_MODULES,
};
