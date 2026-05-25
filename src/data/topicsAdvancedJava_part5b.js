// topicsAdvancedJava_part5b.js — Advanced Java: Spring Boot
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─── 1. Introduction to Spring Boot ───────────────────────────────────────────
const TOPIC_SB_INTRO = {
  id: "sb-intro",
  title: "Introduction to Spring Boot",
  courseId: "java-advanced",
  section: "spring-boot-adv",
  prev: "spring-modules",
  next: "sb-arch",
  introduction:
    "Spring Boot is an opinionated framework built on top of Spring that removes most of the boilerplate XML and Java configuration. Its philosophy—convention over configuration—means you get a fully working application with minimal setup, including an embedded web server so you can run with a simple `java -jar`.",
  realWorldAnalogy: {
    title: "Furnished Apartment vs Empty Building",
    body:
      "Plain Spring is like an empty building where you must install every fixture yourself. Spring Boot is a fully furnished apartment: kitchen appliances, lights, and internet are already set up. You walk in and start living immediately, changing only what you personally prefer.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "@SpringBootApplication",
      explanation:
        "@SpringBootApplication is a convenience annotation that combines @Configuration, @EnableAutoConfiguration, and @ComponentScan. It marks the entry-point class and triggers the entire Spring Boot bootstrap process. Placing it on your main class is all you need to activate the framework.",
      code:
`import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}`,
    },
    {
      step: 2,
      title: "Embedded Tomcat Server",
      explanation:
        "Spring Boot bundles an embedded Tomcat (or Jetty/Undertow) so you don't deploy a WAR to an external server. When the application starts, Tomcat starts inside the same JVM process. You can change the port with a single property in application.properties.",
      code:
`# application.properties
server.port=8081

# To switch to Jetty, exclude Tomcat and add Jetty starter:
# <dependency>
#   <groupId>org.springframework.boot</groupId>
#   <artifactId>spring-boot-starter-jetty</artifactId>
# </dependency>`,
    },
    {
      step: 3,
      title: "Fat JAR (Executable JAR)",
      explanation:
        "Running `mvn package` produces a fat JAR that contains your code plus all dependency JARs nested inside it. This single artifact is self-contained and runs anywhere Java is installed with `java -jar app.jar`. No separate application server is required for deployment.",
      code:
`<!-- pom.xml — add the Spring Boot Maven plugin -->
<build>
  <plugins>
    <plugin>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-maven-plugin</artifactId>
    </plugin>
  </plugins>
</build>

<!-- Build and run -->
<!-- mvn clean package -->
<!-- java -jar target/demo-0.0.1-SNAPSHOT.jar -->`,
    },
  ],
  keyTakeaways: [
    "Spring Boot uses convention over configuration to eliminate boilerplate setup.",
    "@SpringBootApplication combines @Configuration, @EnableAutoConfiguration, and @ComponentScan.",
    "An embedded Tomcat server is included so no external server deployment is needed.",
    "The fat JAR bundles all dependencies into a single executable archive.",
    "SpringApplication.run() bootstraps the ApplicationContext and starts the server.",
    "Spring Boot is built on top of Spring Framework and is fully compatible with it.",
  ],
  practiceQuestions: [
    mcq(
      "sb-intro-q1",
      "Which annotation is the entry-point annotation for a Spring Boot application?",
      [
        "@SpringApplication",
        "@SpringBootApplication",
        "@EnableSpringBoot",
        "@BootstrapApplication",
      ],
      1,
      "@SpringBootApplication combines @Configuration, @EnableAutoConfiguration, and @ComponentScan to bootstrap a Spring Boot app."
    ),
    mcq(
      "sb-intro-q2",
      "What is the default embedded web server provided by Spring Boot?",
      ["Jetty", "Undertow", "Tomcat", "GlassFish"],
      2,
      "Spring Boot's spring-boot-starter-web dependency includes embedded Tomcat by default."
    ),
    coding(
      "sb-intro-q3",
      "Write the minimal main class for a Spring Boot application named 'BookApp'.",
      `// Write the BookApp main class
public class BookApp {
    // TODO: add correct annotation and main method
}`,
      `import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BookApp {
    public static void main(String[] args) {
        SpringApplication.run(BookApp.class, args);
    }
}`
    ),
  ],
};

// ─── 2. Spring Boot Architecture ──────────────────────────────────────────────
const TOPIC_SB_ARCH = {
  id: "sb-arch",
  title: "Spring Boot Architecture",
  courseId: "java-advanced",
  section: "spring-boot-adv",
  prev: "sb-intro",
  next: "sb-starters",
  introduction:
    "Spring Boot's architecture is layered: at the top sits your application code, below it the Spring Boot auto-configuration layer, then the Spring Framework core, and finally the embedded container. Understanding this layering explains how Spring Boot magically configures itself based on the JARs on the classpath.",
  realWorldAnalogy: {
    title: "Smart Home Controller",
    body:
      "Spring Boot is like a smart home hub. When you plug in a device (add a JAR), the hub auto-detects it and configures the right driver (auto-configuration). You can override any default setting through a central control panel (application.properties) without touching the hub's internals.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Auto-Configuration Layer",
      explanation:
        "The auto-configuration layer inspects classpath JARs and beans already registered, then conditionally creates beans to complete the application setup. It sits between your code and Spring Framework core, acting as an intelligent default-bean factory. You can override any auto-configured bean by defining your own.",
      code:
`// Spring Boot sees spring-boot-starter-web on classpath
// → auto-configures DispatcherServlet, Jackson, Tomcat
// Your app code only needs to write the controller:

@RestController
public class HelloController {
    @GetMapping("/hello")
    public String hello() {
        return "Hello, Spring Boot!";
    }
}`,
    },
    {
      step: 2,
      title: "Layered Application Stack",
      explanation:
        "A typical Spring Boot web app has four layers: Controller (REST endpoints), Service (business logic), Repository (data access), and Database. Spring Boot wires these layers together via dependency injection. Each layer depends only on the abstraction below it, not the concrete implementation.",
      code:
`// Controller layer
@RestController
public class UserController {
    private final UserService service;
    UserController(UserService s) { this.service = s; }

    @GetMapping("/users/{id}")
    public User get(@PathVariable Long id) {
        return service.findById(id);
    }
}

// Service layer
@Service
public class UserService {
    private final UserRepository repo;
    UserService(UserRepository r) { this.repo = r; }
    public User findById(Long id) { return repo.findById(id).orElseThrow(); }
}`,
    },
    {
      step: 3,
      title: "Spring Boot vs Plain Spring MVC",
      explanation:
        "Plain Spring MVC requires web.xml, a DispatcherServlet declaration, a context configuration XML or @Configuration class, and an external server. Spring Boot eliminates all of that: no web.xml, no servlet registration, no server config. The only entry point is the main method annotated with @SpringBootApplication.",
      code:
`// Plain Spring MVC needed (in web.xml):
//   <servlet> DispatcherServlet config </servlet>
//   <context-param> applicationContext.xml </context-param>

// Spring Boot replaces ALL of that with:
@SpringBootApplication
public class App {
    public static void main(String[] args) {
        SpringApplication.run(App.class, args);
    }
}
// No web.xml, no servlet config, no external server needed.`,
    },
  ],
  keyTakeaways: [
    "Spring Boot architecture has four layers: auto-config, Spring core, embedded container, and your app.",
    "Auto-configuration conditionally creates beans based on classpath contents.",
    "The typical application stack is Controller → Service → Repository → Database.",
    "Spring Boot eliminates web.xml and external server configuration needed by plain Spring MVC.",
    "Dependency injection wires layers together; each layer depends on an abstraction, not a concrete class.",
    "You can override any auto-configured bean by defining your own bean of the same type.",
  ],
  practiceQuestions: [
    mcq(
      "sb-arch-q1",
      "Which Spring Boot layer inspects classpath JARs and registers default beans?",
      ["Spring Core", "Embedded Container", "Auto-Configuration Layer", "Component Scan"],
      2,
      "The auto-configuration layer uses @ConditionalOn* annotations to register beans based on what's on the classpath."
    ),
    mcq(
      "sb-arch-q2",
      "In a layered Spring Boot app, which layer handles business logic?",
      ["Controller", "Repository", "Service", "Configuration"],
      2,
      "The Service layer contains business logic, sits between Controller and Repository, and is annotated with @Service."
    ),
    coding(
      "sb-arch-q3",
      "Create a simple 3-layer skeleton: a ProductController, ProductService, and ProductRepository interface.",
      `// TODO: define ProductRepository (extends JpaRepository),
// ProductService (uses ProductRepository),
// ProductController (uses ProductService, GET /products)
public class LayerSkeleton {}`,
      `import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;
import java.util.List;

interface ProductRepository extends JpaRepository<Product, Long> {}

@Service
class ProductService {
    private final ProductRepository repo;
    ProductService(ProductRepository r) { this.repo = r; }
    List<Product> findAll() { return repo.findAll(); }
}

@RestController
@RequestMapping("/products")
class ProductController {
    private final ProductService service;
    ProductController(ProductService s) { this.service = s; }
    @GetMapping
    List<Product> list() { return service.findAll(); }
}`
    ),
  ],
};

// ─── 3. Starter Dependencies ───────────────────────────────────────────────────
const TOPIC_SB_STARTERS = {
  id: "sb-starters",
  title: "Starter Dependencies",
  courseId: "java-advanced",
  section: "spring-boot-adv",
  prev: "sb-arch",
  next: "sb-autoconfig",
  introduction:
    "Spring Boot starters are curated dependency descriptors that pull in everything you need for a particular feature with a single Maven/Gradle entry. Instead of manually declaring 10 JARs and worrying about version compatibility, you declare one starter and Spring Boot's BOM manages all transitive dependencies.",
  realWorldAnalogy: {
    title: "Meal Kit Subscription",
    body:
      "A starter is like ordering a meal kit: you say 'I want pasta night' and the kit arrives with pre-measured pasta, sauce, vegetables, and spices in compatible quantities. You don't browse the supermarket for each ingredient separately or worry about whether the spice measurements clash with the sauce.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "spring-boot-starter-web",
      explanation:
        "spring-boot-starter-web pulls in Spring MVC, Jackson (JSON), validation, and embedded Tomcat in one declaration. It is the go-to starter for building REST APIs and web applications. Jackson is auto-configured to serialize/deserialize Java objects to/from JSON automatically.",
      code:
`<!-- pom.xml -->
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-web</artifactId>
</dependency>

<!-- Brings in automatically:
     spring-webmvc, jackson-databind,
     hibernate-validator, tomcat-embed-core -->`,
    },
    {
      step: 2,
      title: "spring-boot-starter-data-jpa",
      explanation:
        "spring-boot-starter-data-jpa brings Hibernate ORM, Spring Data JPA, and JDBC together. Combined with a database driver dependency, you get full ORM support with no manual SessionFactory or EntityManagerFactory configuration. Spring Boot auto-configures the DataSource and EntityManagerFactory from application.properties.",
      code:
`<!-- pom.xml -->
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<dependency>
  <groupId>com.h2database</groupId>
  <artifactId>h2</artifactId>
  <scope>runtime</scope>
</dependency>

<!-- Brings in: hibernate-core, spring-data-jpa, spring-jdbc -->`,
    },
    {
      step: 3,
      title: "spring-boot-starter-test",
      explanation:
        "spring-boot-starter-test bundles JUnit 5, Mockito, AssertJ, and Spring Test utilities. It is automatically scoped to 'test' so none of these libraries end up in production. @SpringBootTest loads the full ApplicationContext for integration tests, while @WebMvcTest loads only the web layer.",
      code:
`<!-- pom.xml (scope is test by default) -->
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-test</artifactId>
  <scope>test</scope>
</dependency>

// Usage
@SpringBootTest
class AppTest {
    @Autowired ApplicationContext ctx;

    @Test
    void contextLoads() {
        assertNotNull(ctx);
    }
}`,
    },
  ],
  keyTakeaways: [
    "Starters are curated dependency sets that resolve version compatibility via Spring Boot's BOM.",
    "spring-boot-starter-web includes Spring MVC, Jackson, validation, and embedded Tomcat.",
    "spring-boot-starter-data-jpa includes Hibernate, Spring Data JPA, and JDBC support.",
    "spring-boot-starter-test bundles JUnit 5, Mockito, AssertJ, and Spring Test utilities.",
    "Adding a starter triggers corresponding auto-configuration for that technology.",
    "You never need to specify individual dependency versions when using the Spring Boot parent POM.",
  ],
  practiceQuestions: [
    mcq(
      "sb-starters-q1",
      "Which starter provides Jackson JSON support and an embedded Tomcat?",
      [
        "spring-boot-starter-json",
        "spring-boot-starter-tomcat",
        "spring-boot-starter-web",
        "spring-boot-starter-mvc",
      ],
      2,
      "spring-boot-starter-web transitively includes Jackson databind, hibernate-validator, and embedded Tomcat."
    ),
    mcq(
      "sb-starters-q2",
      "What test scope annotation loads only the web layer (controllers) without full context?",
      ["@SpringBootTest", "@DataJpaTest", "@WebMvcTest", "@ContextTest"],
      2,
      "@WebMvcTest loads only the MVC layer (controllers, filters) and auto-configures MockMvc."
    ),
    coding(
      "sb-starters-q3",
      "Write the Maven pom.xml dependencies block for a Spring Boot app that needs Web, JPA, H2, and Test starters.",
      `<!-- TODO: add the four starter dependencies -->
<dependencies>
</dependencies>`,
      `<dependencies>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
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
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-test</artifactId>
    <scope>test</scope>
  </dependency>
</dependencies>`
    ),
  ],
};

// ─── 4. Auto Configuration ─────────────────────────────────────────────────────
const TOPIC_SB_AUTOCONFIG = {
  id: "sb-autoconfig",
  title: "Auto Configuration",
  courseId: "java-advanced",
  section: "spring-boot-adv",
  prev: "sb-starters",
  next: "sb-properties",
  introduction:
    "Auto-configuration is the core mechanism that makes Spring Boot feel magical. It reads META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports (or the legacy spring.factories) and applies configuration classes conditionally based on what's on the classpath, existing beans, and properties.",
  realWorldAnalogy: {
    title: "Adaptive Car Setup",
    body:
      "Auto-configuration is like a smart car that detects whether you plugged in a trailer, ski rack, or nothing, and automatically adjusts suspension and tow settings. You don't reconfigure the car manually each time; it senses the context and adapts. If you override a setting manually, the car respects your choice.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "@EnableAutoConfiguration and spring.factories",
      explanation:
        "@EnableAutoConfiguration (included in @SpringBootApplication) triggers the loading of auto-configuration classes listed in META-INF/spring.factories under the key EnableAutoConfiguration. Each listed class is a @Configuration class that conditionally registers beans. You can see what was applied by running the app with --debug.",
      code:
`# META-INF/spring.factories (Spring Boot < 2.7)
org.springframework.boot.autoconfigure.EnableAutoConfiguration=\
  org.springframework.boot.autoconfigure.web.servlet.WebMvcAutoConfiguration,\
  org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration

# Run with debug to see auto-config report:
# java -jar app.jar --debug`,
    },
    {
      step: 2,
      title: "@ConditionalOnClass and @ConditionalOnMissingBean",
      explanation:
        "@ConditionalOnClass applies a configuration only when a specific class is on the classpath, ensuring JPA config is skipped if Hibernate is absent. @ConditionalOnMissingBean skips bean creation if the application already defined one, which is the main override mechanism. These two annotations guard most Spring Boot auto-configuration classes.",
      code:
`@Configuration
@ConditionalOnClass(DataSource.class)       // only if DataSource is present
public class DataSourceAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean               // skip if user defined their own
    public DataSource dataSource() {
        return DataSourceBuilder.create()
            .url("jdbc:h2:mem:testdb")
            .build();
    }
}`,
    },
    {
      step: 3,
      title: "Disabling Specific Auto-Configuration",
      explanation:
        "You can exclude auto-configuration classes either via the exclude attribute of @SpringBootApplication or via spring.autoconfigure.exclude in application.properties. This is useful when a starter pulls in a configuration you don't need, such as DataSourceAutoConfiguration when you're not using a database.",
      code:
`// Option 1: annotation exclude
@SpringBootApplication(exclude = {
    DataSourceAutoConfiguration.class
})
public class App {
    public static void main(String[] args) {
        SpringApplication.run(App.class, args);
    }
}

// Option 2: application.properties
// spring.autoconfigure.exclude=\
//   org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration`,
    },
  ],
  keyTakeaways: [
    "@EnableAutoConfiguration loads configuration classes listed in spring.factories or AutoConfiguration.imports.",
    "@ConditionalOnClass activates a config only when the specified class is present on the classpath.",
    "@ConditionalOnMissingBean skips auto-configuration if the user has already defined the same bean.",
    "The --debug flag prints a detailed auto-configuration report showing what was applied and why.",
    "Unwanted auto-configurations can be excluded via @SpringBootApplication(exclude=...) or a property.",
    "Auto-configuration is always applied after user-defined beans, giving your config higher priority.",
  ],
  practiceQuestions: [
    mcq(
      "sb-autoconfig-q1",
      "Which annotation prevents a Spring Boot auto-config bean from being created when you define your own?",
      [
        "@ConditionalOnClass",
        "@ConditionalOnMissingBean",
        "@ConditionalOnProperty",
        "@ConditionalOnBean",
      ],
      1,
      "@ConditionalOnMissingBean checks if a bean of that type already exists and skips creation if it does."
    ),
    mcq(
      "sb-autoconfig-q2",
      "How can you see a report of all auto-configurations applied at startup?",
      [
        "Add logging.level=DEBUG",
        "Run the app with the --debug flag",
        "Add @AutoConfigureReport annotation",
        "Enable spring.boot.report=true",
      ],
      1,
      "Starting the app with --debug prints the auto-configuration conditions report to the console."
    ),
    coding(
      "sb-autoconfig-q3",
      "Write a custom auto-configuration class that creates a GreetingService bean only when GreetingService is not already defined.",
      `// TODO: annotate and implement
public class GreetingAutoConfiguration {
    // create GreetingService bean conditionally
}

class GreetingService {
    String greet() { return "Hello!"; }
}`,
      `import org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GreetingAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean
    public GreetingService greetingService() {
        return new GreetingService();
    }
}

class GreetingService {
    String greet() { return "Hello from auto-config!"; }
}`
    ),
  ],
};

// ─── 5. application.properties ────────────────────────────────────────────────
const TOPIC_SB_PROPERTIES = {
  id: "sb-properties",
  title: "application.properties",
  courseId: "java-advanced",
  section: "spring-boot-adv",
  prev: "sb-autoconfig",
  next: "sb-rest",
  introduction:
    "application.properties (or application.yml) is the central configuration file for a Spring Boot application. It controls server settings, datasource URLs, logging levels, and any custom properties your beans need. Spring Boot reads this file automatically from the classpath root without any additional configuration.",
  realWorldAnalogy: {
    title: "TV Remote Control",
    body:
      "application.properties is the remote control for your Spring Boot app. Just as you adjust volume, channel, or brightness without opening the TV, you configure ports, database URLs, or cache sizes without touching Java code. Profiles are like different 'viewing modes' (movie mode vs game mode) that apply a preset group of settings.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Common Properties and server.port",
      explanation:
        "Spring Boot exposes hundreds of well-known properties that directly configure auto-configured beans. server.port changes the HTTP port, spring.datasource.url sets the JDBC URL, and spring.jpa.show-sql enables SQL logging. All these map to fields in auto-configuration classes without any extra code.",
      code:
`# application.properties
server.port=8080
spring.datasource.url=jdbc:mysql://localhost:3306/mydb
spring.datasource.username=root
spring.datasource.password=secret
spring.jpa.show-sql=true
spring.jpa.hibernate.ddl-auto=update
logging.level.org.springframework=INFO`,
    },
    {
      step: 2,
      title: "Profiles with application-{profile}.properties",
      explanation:
        "Spring profiles let you maintain environment-specific configuration files such as application-dev.properties and application-prod.properties. Activate a profile via spring.profiles.active in the base file or as a command-line argument. Only the base file and the active profile's file are loaded; profile-specific values override base values.",
      code:
`# application.properties (base)
spring.profiles.active=dev

# application-dev.properties
server.port=8080
spring.datasource.url=jdbc:h2:mem:devdb

# application-prod.properties
server.port=80
spring.datasource.url=jdbc:mysql://prod-db:3306/mydb

# Activate via command line:
# java -jar app.jar --spring.profiles.active=prod`,
    },
    {
      step: 3,
      title: "@Value and @ConfigurationProperties",
      explanation:
        "@Value injects a single property directly into a field. @ConfigurationProperties binds a group of related properties to a POJO, which is better for structured configs. @ConfigurationProperties classes must be annotated with @Component or registered via @EnableConfigurationProperties.",
      code:
`# application.properties
app.name=MyApp
app.max-retries=3

// @Value for single properties
@Value("\${app.name}")
private String appName;

// @ConfigurationProperties for grouped properties
@Component
@ConfigurationProperties(prefix = "app")
public class AppConfig {
    private String name;
    private int maxRetries;
    // getters and setters required
    public String getName() { return name; }
    public void setName(String n) { this.name = n; }
    public int getMaxRetries() { return maxRetries; }
    public void setMaxRetries(int r) { this.maxRetries = r; }
}`,
    },
  ],
  keyTakeaways: [
    "application.properties is auto-loaded from the classpath root with no extra configuration.",
    "server.port, spring.datasource.*, and spring.jpa.* are the most commonly used built-in properties.",
    "Profiles (application-dev.properties, application-prod.properties) allow environment-specific config.",
    "Activate a profile with spring.profiles.active or the --spring.profiles.active CLI argument.",
    "@Value injects a single property value; @ConfigurationProperties binds a whole group to a POJO.",
    "@ConfigurationProperties requires getters/setters and should be annotated with @Component.",
  ],
  practiceQuestions: [
    mcq(
      "sb-properties-q1",
      "Which annotation binds a group of application.properties values to a Java class?",
      ["@Value", "@PropertySource", "@ConfigurationProperties", "@Autowired"],
      2,
      "@ConfigurationProperties(prefix='...') maps all matching properties to fields in the annotated class."
    ),
    mcq(
      "sb-properties-q2",
      "How do you activate the 'staging' profile from the command line?",
      [
        "java -jar app.jar -profile=staging",
        "java -jar app.jar --spring.profiles.active=staging",
        "java -jar app.jar --active-profile=staging",
        "java -jar app.jar -Dprofile=staging",
      ],
      1,
      "--spring.profiles.active=staging is the standard Spring Boot CLI flag for activating a profile."
    ),
    coding(
      "sb-properties-q3",
      "Create an AppSettings class that binds 'app.title' and 'app.version' from application.properties.",
      `// application.properties has:
// app.title=DevPath
// app.version=2.0

// TODO: create AppSettings @ConfigurationProperties class
public class AppSettings {
}`,
      `import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Component
@ConfigurationProperties(prefix = "app")
public class AppSettings {
    private String title;
    private String version;

    public String getTitle() { return title; }
    public void setTitle(String t) { this.title = t; }
    public String getVersion() { return version; }
    public void setVersion(String v) { this.version = v; }
}`
    ),
  ],
};

// ─── 6. REST API Development ───────────────────────────────────────────────────
const TOPIC_SB_REST = {
  id: "sb-rest",
  title: "REST API Development",
  courseId: "java-advanced",
  section: "spring-boot-adv",
  prev: "sb-properties",
  next: "sb-crud",
  introduction:
    "Spring Boot makes building REST APIs straightforward through a set of annotations that map HTTP methods to Java methods. @RestController combines @Controller and @ResponseBody so every method return value is serialized to JSON automatically. HTTP mapping annotations and ResponseEntity give precise control over status codes and headers.",
  realWorldAnalogy: {
    title: "Restaurant Order System",
    body:
      "A REST controller is like a restaurant's order-taking system. GET is 'read the menu', POST is 'place an order', PUT is 'modify an existing order', and DELETE is 'cancel the order'. The waiter (@RestController) receives the request, passes it to the kitchen (service), and returns the response on a tray (ResponseEntity).",
  },
  conceptSteps: [
    {
      step: 1,
      title: "@RestController and HTTP Mapping Annotations",
      explanation:
        "@RestController marks a class as a REST endpoint handler where every method's return value is written directly to the HTTP response body as JSON. @GetMapping, @PostMapping, @PutMapping, and @DeleteMapping bind methods to their respective HTTP verbs and URL paths. You can also use @RequestMapping at class level to set a common base path.",
      code:
`@RestController
@RequestMapping("/api/books")
public class BookController {

    @GetMapping
    public List<String> getAll() {
        return List.of("Clean Code", "Effective Java");
    }

    @GetMapping("/{id}")
    public String getOne(@PathVariable Long id) {
        return "Book #" + id;
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        // delete logic
    }
}`,
    },
    {
      step: 2,
      title: "@RequestBody and @PathVariable",
      explanation:
        "@RequestBody deserializes the incoming JSON request body into a Java object using Jackson. @PathVariable extracts a value from the URL path template (e.g., /books/{id}). You can also use @RequestParam for query string parameters like /books?page=2.",
      code:
`@RestController
@RequestMapping("/api/books")
public class BookController {

    @PostMapping
    public Book create(@RequestBody Book book) {
        // Jackson deserializes JSON body into Book object
        return book;  // returned as JSON
    }

    @PutMapping("/{id}")
    public Book update(@PathVariable Long id,
                       @RequestBody Book book) {
        book.setId(id);
        return book;
    }
}`,
    },
    {
      step: 3,
      title: "ResponseEntity for Fine-Grained Responses",
      explanation:
        "ResponseEntity wraps the response body along with HTTP status code and headers. It allows you to return 201 Created with a Location header on POST, or 404 Not Found when a resource is missing. It is the most expressive way to control HTTP responses in Spring Boot.",
      code:
`@PostMapping
public ResponseEntity<Book> create(@RequestBody Book book) {
    Book saved = service.save(book);
    URI location = URI.create("/api/books/" + saved.getId());
    return ResponseEntity.created(location).body(saved);
}

@GetMapping("/{id}")
public ResponseEntity<Book> getOne(@PathVariable Long id) {
    return service.findById(id)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
}`,
    },
  ],
  keyTakeaways: [
    "@RestController = @Controller + @ResponseBody; all return values are serialized to JSON.",
    "@GetMapping, @PostMapping, @PutMapping, @DeleteMapping map methods to HTTP verbs.",
    "@RequestBody deserializes the JSON request body into a Java object via Jackson.",
    "@PathVariable extracts segments from the URL path template.",
    "ResponseEntity allows full control over status code, headers, and body.",
    "Use @RequestMapping at the class level to define a common base path for all methods.",
  ],
  practiceQuestions: [
    mcq(
      "sb-rest-q1",
      "Which annotation combination does @RestController implicitly include?",
      [
        "@Controller + @RequestMapping",
        "@Controller + @ResponseBody",
        "@Component + @ResponseBody",
        "@Service + @Controller",
      ],
      1,
      "@RestController is a shortcut for @Controller combined with @ResponseBody, making every method return directly to the response body."
    ),
    mcq(
      "sb-rest-q2",
      "Which annotation extracts the value 42 from the URL /books/42?",
      ["@RequestParam", "@RequestBody", "@PathVariable", "@QueryParam"],
      2,
      "@PathVariable binds a URI template variable like {id} to a method parameter."
    ),
    coding(
      "sb-rest-q3",
      "Write a REST endpoint POST /api/orders that accepts an Order JSON body and returns HTTP 201 Created with the saved order.",
      `@RestController
@RequestMapping("/api/orders")
public class OrderController {
    // TODO: POST endpoint returning 201 Created
}

class Order { Long id; String item; /* getters/setters omitted */ }`,
      `@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @PostMapping
    public ResponseEntity<Order> createOrder(@RequestBody Order order) {
        order.setId(1L); // simulate saved ID
        URI location = URI.create("/api/orders/" + order.getId());
        return ResponseEntity.created(location).body(order);
    }
}

class Order {
    Long id;
    String item;
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getItem() { return item; }
    public void setItem(String item) { this.item = item; }
}`
    ),
  ],
};

// ─── 7. CRUD Operations ────────────────────────────────────────────────────────
const TOPIC_SB_CRUD = {
  id: "sb-crud",
  title: "CRUD Operations",
  courseId: "java-advanced",
  section: "spring-boot-adv",
  prev: "sb-rest",
  next: "sb-exception",
  introduction:
    "Spring Data JPA's JpaRepository interface provides out-of-the-box CRUD methods — save, findById, findAll, deleteById — without writing SQL. Combined with a JPA entity class annotated with @Entity and @Id, you get a fully functional data layer wired to a relational database in minutes.",
  realWorldAnalogy: {
    title: "Library Catalog System",
    body:
      "JpaRepository is like the catalog desk at a library. It already knows how to add a new book (save), look up a book by ISBN (findById), list all books (findAll), and remove a book (delete). You simply tell it what type of 'book' you're dealing with; you don't write the lookup procedures yourself.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "@Entity + @Id + @GeneratedValue",
      explanation:
        "@Entity marks a class as a JPA-managed table, where each field corresponds to a column. @Id designates the primary key field. @GeneratedValue(strategy = GenerationType.IDENTITY) delegates key generation to the database's auto-increment feature, so you never manually assign IDs.",
      code:
`import jakarta.persistence.*;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private double price;

    // getters and setters
}`,
    },
    {
      step: 2,
      title: "JpaRepository CRUD Methods",
      explanation:
        "Extending JpaRepository<T, ID> gives you save(), findById(), findAll(), deleteById(), and count() for free. Spring Data generates the implementation at runtime; you only write the interface. Custom queries can be added using method name conventions like findByName() or via @Query.",
      code:
`import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository
        extends JpaRepository<Product, Long> {

    // Custom finder — Spring Data derives query from method name
    List<Product> findByNameContaining(String keyword);
}

// Usage in service:
// repo.save(product);          // INSERT / UPDATE
// repo.findById(1L);           // SELECT by PK
// repo.findAll();              // SELECT all
// repo.deleteById(1L);         // DELETE by PK`,
    },
    {
      step: 3,
      title: "Connecting REST Layer to JPA",
      explanation:
        "The Service layer calls JpaRepository methods and wraps results for the Controller. The Controller delegates to the Service; it never calls the Repository directly. This separation keeps each layer focused and makes testing easier by allowing you to mock the Service in controller tests.",
      code:
`@Service
public class ProductService {
    private final ProductRepository repo;
    ProductService(ProductRepository r) { this.repo = r; }

    public Product create(Product p)  { return repo.save(p); }
    public Optional<Product> read(Long id) { return repo.findById(id); }
    public List<Product> readAll()    { return repo.findAll(); }
    public void delete(Long id)       { repo.deleteById(id); }
}

@RestController
@RequestMapping("/products")
public class ProductController {
    private final ProductService svc;
    ProductController(ProductService s) { this.svc = s; }

    @GetMapping       public List<Product> all()            { return svc.readAll(); }
    @PostMapping      public Product create(@RequestBody Product p){ return svc.create(p); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id){ svc.delete(id); }
}`,
    },
  ],
  keyTakeaways: [
    "@Entity maps a Java class to a database table; @Id marks the primary key.",
    "@GeneratedValue(strategy = IDENTITY) lets the database auto-increment the primary key.",
    "JpaRepository provides save, findById, findAll, deleteById without writing SQL.",
    "Custom queries can be derived from method names (findByField) or written with @Query.",
    "The Service layer sits between Controller and Repository to enforce separation of concerns.",
    "Spring Data JPA generates repository implementations at runtime via dynamic proxies.",
  ],
  practiceQuestions: [
    mcq(
      "sb-crud-q1",
      "Which JpaRepository method performs both INSERT (new entity) and UPDATE (existing entity)?",
      ["insert()", "persist()", "save()", "update()"],
      2,
      "save() checks whether the entity has an ID. If not, it inserts; if it does, it merges (updates)."
    ),
    mcq(
      "sb-crud-q2",
      "What does @GeneratedValue(strategy = GenerationType.IDENTITY) mean?",
      [
        "The application generates the ID using UUID",
        "The database auto-increments the ID",
        "IDs are generated from a sequence table",
        "IDs are assigned manually",
      ],
      1,
      "IDENTITY delegates ID generation to the database column's auto-increment feature (e.g., MySQL AUTO_INCREMENT)."
    ),
    coding(
      "sb-crud-q3",
      "Write a Category entity with id and name fields, a CategoryRepository extending JpaRepository, and a method findByName.",
      `// TODO: Category entity and repository
public class Category {}`,
      `import jakarta.persistence.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

@Entity
public class Category {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}

interface CategoryRepository extends JpaRepository<Category, Long> {
    Optional<Category> findByName(String name);
}`
    ),
  ],
};

// ─── 8. Exception Handling ─────────────────────────────────────────────────────
const TOPIC_SB_EXCEPTION = {
  id: "sb-exception",
  title: "Exception Handling",
  courseId: "java-advanced",
  section: "spring-boot-adv",
  prev: "sb-crud",
  next: "sb-validation",
  introduction:
    "Proper exception handling ensures your REST API returns meaningful HTTP status codes and error messages instead of stack traces. Spring Boot provides @ExceptionHandler for method-level handling and @RestControllerAdvice for a global handler that applies across all controllers.",
  realWorldAnalogy: {
    title: "Airport Customer Service Desk",
    body:
      "A @RestControllerAdvice is like a centralized customer service desk at an airport. Instead of each gate agent (controller) handling every complaint individually, all unresolved issues escalate to the desk, which applies standard procedures — returning the right form (error body) and escalation level (HTTP status) regardless of which gate the problem originated.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "@ExceptionHandler in a Controller",
      explanation:
        "@ExceptionHandler placed inside a @RestController handles exceptions thrown only by methods in that same controller. It receives the exception as a parameter and returns a custom response. This is useful for controller-specific error handling but doesn't scale across multiple controllers.",
      code:
`@RestController
@RequestMapping("/books")
public class BookController {

    @GetMapping("/{id}")
    public Book getBook(@PathVariable Long id) {
        return service.findById(id)
            .orElseThrow(() -> new BookNotFoundException(id));
    }

    @ExceptionHandler(BookNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public Map<String, String> handleNotFound(BookNotFoundException ex) {
        return Map.of("error", ex.getMessage());
    }
}`,
    },
    {
      step: 2,
      title: "@RestControllerAdvice for Global Handling",
      explanation:
        "@RestControllerAdvice is a @ControllerAdvice that also applies @ResponseBody to all handler methods. It intercepts exceptions thrown from any controller in the application. This is the recommended approach for consistent error responses across all endpoints.",
      code:
`@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(
            ResourceNotFoundException ex) {
        ErrorResponse body = new ErrorResponse(404, ex.getMessage());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(body);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGeneral(Exception ex) {
        ErrorResponse body = new ErrorResponse(500, "Internal Server Error");
        return ResponseEntity.internalServerError().body(body);
    }
}`,
    },
    {
      step: 3,
      title: "Custom Error Response Body",
      explanation:
        "Returning a structured error POJO ensures API consumers always receive a predictable JSON shape. A common pattern includes a timestamp, HTTP status code, and message. Spring Boot's default error response is the /error endpoint, but @RestControllerAdvice replaces it with your custom shape.",
      code:
`public class ErrorResponse {
    private int status;
    private String message;
    private LocalDateTime timestamp;

    public ErrorResponse(int status, String message) {
        this.status = status;
        this.message = message;
        this.timestamp = LocalDateTime.now();
    }
    // getters
    public int getStatus()          { return status; }
    public String getMessage()      { return message; }
    public LocalDateTime getTimestamp() { return timestamp; }
}

// JSON response produced:
// { "status": 404, "message": "Book not found", "timestamp": "2024-01-01T10:00:00" }`,
    },
  ],
  keyTakeaways: [
    "@ExceptionHandler handles exceptions thrown within the same controller class.",
    "@RestControllerAdvice applies exception handling globally across all controllers.",
    "Return ResponseEntity to control the HTTP status code alongside the error body.",
    "A structured error POJO (status, message, timestamp) gives API consumers predictable error shapes.",
    "Specific exception types should be handled before the generic Exception fallback.",
    "Spring Boot's default /error endpoint is bypassed when @RestControllerAdvice is present.",
  ],
  practiceQuestions: [
    mcq(
      "sb-exception-q1",
      "Which annotation creates a global exception handler that applies to all controllers?",
      ["@ExceptionHandler", "@ControllerAdvice", "@RestControllerAdvice", "@GlobalHandler"],
      2,
      "@RestControllerAdvice combines @ControllerAdvice and @ResponseBody for global REST exception handling."
    ),
    mcq(
      "sb-exception-q2",
      "What HTTP status should be returned for a 'resource not found' scenario?",
      ["200 OK", "400 Bad Request", "404 Not Found", "500 Internal Server Error"],
      2,
      "HTTP 404 Not Found is the standard status code when a requested resource does not exist."
    ),
    coding(
      "sb-exception-q3",
      "Create a global exception handler that catches OrderNotFoundException and returns a 404 response with a message field.",
      `class OrderNotFoundException extends RuntimeException {
    OrderNotFoundException(Long id) { super("Order not found: " + id); }
}

// TODO: write the global handler
public class GlobalHandler {}`,
      `import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import java.util.Map;

class OrderNotFoundException extends RuntimeException {
    OrderNotFoundException(Long id) { super("Order not found: " + id); }
}

@RestControllerAdvice
public class GlobalHandler {

    @ExceptionHandler(OrderNotFoundException.class)
    public ResponseEntity<Map<String, String>> handleOrder(OrderNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
            .body(Map.of("message", ex.getMessage()));
    }
}`
    ),
  ],
};

// ─── 9. Validation ─────────────────────────────────────────────────────────────
const TOPIC_SB_VALIDATION = {
  id: "sb-validation",
  title: "Validation",
  courseId: "java-advanced",
  section: "spring-boot-adv",
  prev: "sb-exception",
  next: "sb-database",
  introduction:
    "Bean Validation (JSR-380) lets you declare constraints directly on model fields using annotations like @NotNull, @Size, and @Email. Spring Boot integrates this with @Valid on @RequestBody parameters, so invalid requests are automatically rejected before reaching your business logic.",
  realWorldAnalogy: {
    title: "Online Form Submission",
    body:
      "Bean Validation is like a web form that highlights empty required fields or malformed email addresses before submission. The browser (or Spring's validator) checks the rules you declared in the HTML (or annotations) and blocks the submission. Your server-side logic only runs when the data passes every check.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Bean Validation Annotations",
      explanation:
        "@NotNull prevents null values, @NotBlank ensures a string is not null or whitespace, @Size(min, max) constrains string length or collection size, and @Email validates email format. These annotations come from jakarta.validation.constraints and work with any Spring Boot project that includes the validation starter.",
      code:
`import jakarta.validation.constraints.*;

public class UserRequest {

    @NotBlank(message = "Name is required")
    private String name;

    @Email(message = "Invalid email format")
    @NotNull
    private String email;

    @Size(min = 8, message = "Password must be at least 8 characters")
    private String password;

    @Min(18) @Max(120)
    private int age;

    // getters and setters
}`,
    },
    {
      step: 2,
      title: "@Valid in Controller",
      explanation:
        "Adding @Valid before a @RequestBody parameter tells Spring to run Bean Validation on the deserialized object. If any constraint fails, Spring throws MethodArgumentNotValidException before your method body executes. You handle this exception in a @RestControllerAdvice to return readable error details.",
      code:
`@RestController
@RequestMapping("/users")
public class UserController {

    @PostMapping
    public ResponseEntity<User> createUser(
            @Valid @RequestBody UserRequest req) {
        // Only reached if all constraints pass
        User saved = service.create(req);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}`,
    },
    {
      step: 3,
      title: "Handling MethodArgumentNotValidException",
      explanation:
        "MethodArgumentNotValidException is thrown when @Valid validation fails. Its BindingResult contains a list of FieldError objects, each identifying the failing field and the violation message. Extract these in a @RestControllerAdvice handler to return a descriptive 400 Bad Request response.",
      code:
`@RestControllerAdvice
public class ValidationHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidation(
            MethodArgumentNotValidException ex) {

        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getFieldErrors()
          .forEach(err -> errors.put(err.getField(), err.getDefaultMessage()));

        return ResponseEntity.badRequest().body(errors);
    }
}
// Response: { "email": "Invalid email format", "name": "Name is required" }`,
    },
  ],
  keyTakeaways: [
    "@NotNull, @NotBlank, @Size, @Email, @Min, @Max are the most common Bean Validation annotations.",
    "Add @Valid before @RequestBody in a controller parameter to trigger validation.",
    "Failed validation throws MethodArgumentNotValidException before the method body runs.",
    "BindingResult.getFieldErrors() gives a list of field-level constraint violations.",
    "Handle MethodArgumentNotValidException in @RestControllerAdvice to return 400 Bad Request.",
    "spring-boot-starter-validation must be added if not using the web starter (it's included in the web starter).",
  ],
  practiceQuestions: [
    mcq(
      "sb-validation-q1",
      "Which annotation on a controller parameter triggers Bean Validation?",
      ["@Validated", "@Valid", "@Constraint", "@Verify"],
      1,
      "@Valid (from javax/jakarta.validation) triggers constraint checking on the annotated method parameter."
    ),
    mcq(
      "sb-validation-q2",
      "Which exception is thrown when a @Valid @RequestBody fails validation?",
      [
        "ValidationException",
        "ConstraintViolationException",
        "MethodArgumentNotValidException",
        "BindException",
      ],
      2,
      "MethodArgumentNotValidException is thrown for @RequestBody validation failures and contains BindingResult with all field errors."
    ),
    coding(
      "sb-validation-q3",
      "Create a ProductRequest class with name (not blank), price (must be positive), and an endpoint POST /products that validates it.",
      `// TODO: ProductRequest with constraints
// TODO: controller method that uses @Valid
public class ProductRequest {}`,
      `import jakarta.validation.constraints.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

public class ProductRequest {
    @NotBlank(message = "Name cannot be blank")
    private String name;

    @Positive(message = "Price must be positive")
    private double price;

    public String getName() { return name; }
    public void setName(String n) { this.name = n; }
    public double getPrice() { return price; }
    public void setPrice(double p) { this.price = p; }
}

@RestController
@RequestMapping("/products")
class ProductController {
    @PostMapping
    public ResponseEntity<ProductRequest> create(@Valid @RequestBody ProductRequest req) {
        return ResponseEntity.ok(req);
    }
}`
    ),
  ],
};

// ─── 10. Spring Boot with Database ────────────────────────────────────────────
const TOPIC_SB_DATABASE = {
  id: "sb-database",
  title: "Spring Boot with Database",
  courseId: "java-advanced",
  section: "spring-boot-adv",
  prev: "sb-validation",
  next: "rest-arch",
  introduction:
    "Spring Boot simplifies database integration by auto-configuring a DataSource and EntityManagerFactory from application.properties. H2 in-memory database lets you prototype without installing a database server, while schema.sql and data.sql files automatically initialize the schema and seed data on startup.",
  realWorldAnalogy: {
    title: "Pop-Up Restaurant",
    body:
      "H2 in-memory database is like a pop-up restaurant: it appears when the app starts, serves all requests perfectly, and vanishes when the app shuts down. When you're ready for a permanent location, you swap in a real database (MySQL, PostgreSQL) by changing a few lines in application.properties — the menu (code) stays the same.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "H2 In-Memory DataSource Configuration",
      explanation:
        "Adding the H2 dependency with runtime scope and spring-boot-starter-data-jpa is all you need. Spring Boot auto-configures an in-memory DataSource, creates tables from entity classes, and exposes the H2 console at /h2-console for debugging. The database is recreated fresh each application restart.",
      code:
`# application.properties
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driver-class-name=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.h2.console.enabled=true
spring.jpa.hibernate.ddl-auto=create-drop`,
    },
    {
      step: 2,
      title: "schema.sql and data.sql Initialization",
      explanation:
        "Placing schema.sql in src/main/resources runs DDL statements (CREATE TABLE) at startup. data.sql in the same location runs DML statements (INSERT) after the schema is created. This allows you to seed test data deterministically without writing Java code. Set spring.jpa.defer-datasource-initialization=true when using both JPA and these scripts.",
      code:
`-- src/main/resources/schema.sql
CREATE TABLE IF NOT EXISTS product (
    id   BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2)
);

-- src/main/resources/data.sql
INSERT INTO product (name, price) VALUES ('Laptop', 999.99);
INSERT INTO product (name, price) VALUES ('Mouse', 29.99);

# application.properties
spring.jpa.defer-datasource-initialization=true`,
    },
    {
      step: 3,
      title: "@Transactional for Data Integrity",
      explanation:
        "@Transactional on a service method wraps the entire method in a database transaction. If any exception is thrown, the transaction rolls back automatically, ensuring partial changes never persist. Spring Boot uses JPA's underlying transaction manager, so no extra configuration is needed.",
      code:
`@Service
public class OrderService {

    @Transactional          // rolls back on any RuntimeException
    public void placeOrder(Order order, List<OrderItem> items) {
        orderRepo.save(order);
        items.forEach(item -> {
            item.setOrder(order);
            itemRepo.save(item);
        });
        // if any save throws, both order and items are rolled back
    }

    @Transactional(readOnly = true)   // optimization for SELECT-only
    public List<Order> findAll() {
        return orderRepo.findAll();
    }
}`,
    },
  ],
  keyTakeaways: [
    "H2 in-memory database requires no installation and is auto-configured by Spring Boot.",
    "spring.jpa.hibernate.ddl-auto=create-drop recreates the schema on each restart (use update in production).",
    "schema.sql runs DDL and data.sql runs DML at startup to initialize the database.",
    "spring.jpa.defer-datasource-initialization=true is needed when combining JPA entities with SQL scripts.",
    "@Transactional wraps a service method in a transaction that rolls back on unchecked exceptions.",
    "@Transactional(readOnly=true) is a performance hint for SELECT-only operations.",
  ],
  practiceQuestions: [
    mcq(
      "sb-database-q1",
      "Which application.properties value recreates the database schema on every application restart?",
      [
        "spring.jpa.hibernate.ddl-auto=update",
        "spring.jpa.hibernate.ddl-auto=validate",
        "spring.jpa.hibernate.ddl-auto=create-drop",
        "spring.jpa.hibernate.ddl-auto=none",
      ],
      2,
      "create-drop creates the schema on startup and drops it on shutdown, making each restart a fresh database."
    ),
    mcq(
      "sb-database-q2",
      "What happens when a RuntimeException is thrown inside a @Transactional method?",
      [
        "The exception is swallowed and changes are committed",
        "Only the last operation is rolled back",
        "The entire transaction is rolled back",
        "The application shuts down",
      ],
      2,
      "@Transactional rolls back the entire transaction when an unchecked (Runtime) exception propagates out of the method."
    ),
    coding(
      "sb-database-q3",
      "Write a TransferService with a @Transactional transfer(from, to, amount) method that debits one account and credits another.",
      `@Service
public class TransferService {
    // TODO: inject AccountRepository and implement transfer
}

interface AccountRepository extends JpaRepository<Account, Long> {
    // assume Account has id, balance fields
}`,
      `import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TransferService {
    private final AccountRepository repo;

    TransferService(AccountRepository r) { this.repo = r; }

    @Transactional
    public void transfer(Long fromId, Long toId, double amount) {
        Account from = repo.findById(fromId).orElseThrow();
        Account to   = repo.findById(toId).orElseThrow();
        if (from.getBalance() < amount) {
            throw new IllegalStateException("Insufficient funds");
        }
        from.setBalance(from.getBalance() - amount);
        to.setBalance(to.getBalance() + amount);
        repo.save(from);
        repo.save(to);
        // if save throws, both debits and credits are rolled back
    }
}`
    ),
  ],
};

// ─── Export ────────────────────────────────────────────────────────────────────
export const ADV_JAVA_PART5B = {
  "java-advanced::spring-boot-adv::sb-intro":        TOPIC_SB_INTRO,
  "java-advanced::spring-boot-adv::sb-arch":         TOPIC_SB_ARCH,
  "java-advanced::spring-boot-adv::sb-starters":     TOPIC_SB_STARTERS,
  "java-advanced::spring-boot-adv::sb-autoconfig":   TOPIC_SB_AUTOCONFIG,
  "java-advanced::spring-boot-adv::sb-properties":   TOPIC_SB_PROPERTIES,
  "java-advanced::spring-boot-adv::sb-rest":         TOPIC_SB_REST,
  "java-advanced::spring-boot-adv::sb-crud":         TOPIC_SB_CRUD,
  "java-advanced::spring-boot-adv::sb-exception":    TOPIC_SB_EXCEPTION,
  "java-advanced::spring-boot-adv::sb-validation":   TOPIC_SB_VALIDATION,
  "java-advanced::spring-boot-adv::sb-database":     TOPIC_SB_DATABASE,
};
