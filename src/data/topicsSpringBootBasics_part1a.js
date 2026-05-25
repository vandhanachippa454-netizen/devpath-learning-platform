// topicsSpringBootBasics_part1a.js — Spring Boot Basics: Sections 1–2
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// SECTION 1 — Introduction to Spring Boot
// ─────────────────────────────────────────────

// 1. What is Spring Boot
const TOPIC_WHAT_IS_SB = {
  id: "what-is-spring-boot",
  title: "What is Spring Boot?",
  courseId: "spring-boot-basics",
  section: "sb-basics-intro",
  prev: null,
  next: "sb-features",

  introduction:
    "Spring Boot is an opinionated, convention-over-configuration framework built on top of the Spring Framework that lets you create stand-alone, production-grade Spring applications with minimal setup. " +
    "Introduced by Pivotal (now VMware) in 2014, Spring Boot solves the most painful problem of classic Spring development: the enormous amount of XML and Java configuration required before you can write a single line of business logic. " +
    "Instead of wiring every bean, configuring every DataSource, and registering every DispatcherServlet manually, Spring Boot auto-detects what is on the classpath and configures everything for you. " +
    "A complete, runnable REST API with a database connection can be created in under five minutes, compared to hours of boilerplate with plain Spring. " +
    "Spring Boot embeds a web server (Tomcat, Jetty, or Undertow) directly inside the JAR, so the output of a build is a self-contained executable that you run with a plain `java -jar` command — no external application server required. " +
    "It is the most widely adopted Java web framework in enterprise environments and the default choice for building microservices on the JVM.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Furnished Apartment vs. an Empty Plot",
    body:
      "Building a traditional Spring application is like buying an empty plot of land: you own the land, but you must pour the foundation, erect walls, install plumbing, wire electricity, and furnish every room before you can live there.\n\n" +
      "Spring Boot is like renting a fully furnished apartment. The walls are up, the utilities are connected, the furniture is in place, and the Wi-Fi password is on the fridge. You walk in and immediately start living — meaning writing business logic — rather than spending weeks on setup.\n\n" +
      "If you need a custom layout, you can still knock down walls (override auto-configuration). But the default setup is sensible enough that most tenants never need to touch a screwdriver."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Creating Your First Spring Boot Project",
      explanation:
        "The quickest way to start is Spring Initializr (start.spring.io). You select a language, build tool, Spring Boot version, and dependencies, then download a ready-to-run project ZIP.",
      code: `// Generated main class — this is the ONLY class needed to boot a web server
package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication          // enables auto-config, component scan, and @Bean support
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);   // starts embedded Tomcat
    }
}

// pom.xml parent — all dependency versions are managed for you
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.3.0</version>
</parent>`
    },
    {
      step: 2,
      title: "Adding a REST Endpoint in Minutes",
      explanation:
        "With Spring Boot, adding a fully functional HTTP endpoint requires just one annotated class — no web.xml, no DispatcherServlet registration, no servlet mapping.",
      code: `package com.example.demo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController                          // combines @Controller + @ResponseBody
public class HelloController {

    @GetMapping("/hello")                // maps GET /hello
    public String hello() {
        return "Hello from Spring Boot!";
    }
}

// Run DemoApplication.main() → open http://localhost:8080/hello
// Response: Hello from Spring Boot!
// No XML, no deployment, no external server needed.`
    },
    {
      step: 3,
      title: "application.properties — Central Configuration",
      explanation:
        "Spring Boot reads src/main/resources/application.properties (or application.yml) at startup. This single file controls server port, database URL, logging level, and hundreds of other settings.",
      code: `# src/main/resources/application.properties

# Change the embedded server port (default is 8080)
server.port=9090

# Application name (used in logs and Actuator)
spring.application.name=demo-service

# H2 in-memory database (auto-configured when H2 is on classpath)
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driver-class-name=org.h2.Driver

# Show SQL statements in console
spring.jpa.show-sql=true

# Log level for your own packages
logging.level.com.example=DEBUG`
    }
  ],

  keyTakeaways: [
    "Spring Boot is an opinionated wrapper around the Spring Framework that eliminates boilerplate configuration.",
    "It embeds a web server (Tomcat by default) so the built JAR is fully self-contained and runs with `java -jar`.",
    "Auto-configuration inspects the classpath and wires beans automatically — you only override what you need.",
    "Spring Initializr (start.spring.io) generates a ready-to-run project skeleton in seconds.",
    "application.properties is the single source of truth for all environment-specific settings.",
    "Spring Boot does not replace Spring — it builds on top of it and uses the same core container."
  ],

  practiceQuestions: [
    mcq(
      "what-is-sb-mcq1",
      "Which of the following best describes Spring Boot?",
      [
        "A replacement for the Spring Framework with an entirely new IoC container",
        "An opinionated framework built on Spring that auto-configures beans based on classpath contents",
        "A build tool similar to Maven that compiles and packages Java projects",
        "A testing library used to write unit tests for Spring applications"
      ],
      1,
      "Spring Boot is built on top of the Spring Framework (not a replacement). Its key feature is auto-configuration: it reads what JARs are on the classpath and configures sensible defaults automatically."
    ),
    coding(
      "what-is-sb-coding1",
      "Create a minimal Spring Boot application. Write the main class annotated correctly and add a REST controller that returns 'Hello, Spring Boot!' for a GET request to /greet.",
      `package com.example;

// TODO: Add the correct annotation to make this a Spring Boot application
public class App {
    public static void main(String[] args) {
        // TODO: Launch the Spring Boot application
    }
}

// TODO: Create a RestController class with a GET mapping for "/greet"`,
      `package com.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
public class App {
    public static void main(String[] args) {
        SpringApplication.run(App.class, args);
    }
}

@RestController
class GreetController {
    @GetMapping("/greet")
    public String greet() {
        return "Hello, Spring Boot!";
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 2. Spring Boot Features
// ─────────────────────────────────────────────
const TOPIC_SB_FEATURES = {
  id: "sb-features",
  title: "Spring Boot Features",
  courseId: "spring-boot-basics",
  section: "sb-basics-intro",
  prev: "what-is-spring-boot",
  next: "sb-advantages",

  introduction:
    "Spring Boot ships with a rich set of features that collectively make production-grade Java development faster, safer, and more consistent. " +
    "Auto-configuration is the headline feature: Spring Boot scans the classpath and activates pre-written configuration classes conditionally — you get a DataSource when you add a JDBC driver, a JPA EntityManagerFactory when you add Hibernate, a security filter chain when you add Spring Security, all without writing a single configuration line. " +
    "Starter dependencies simplify dependency management: instead of hunting down compatible versions of ten related JARs, you add one starter (e.g., spring-boot-starter-web) and Spring Boot's BOM pulls in all transitive dependencies at tested, compatible versions. " +
    "The Actuator module exposes production-ready HTTP endpoints (/actuator/health, /actuator/metrics, /actuator/env) that give operations teams real-time visibility into application internals. " +
    "Spring Boot DevTools enables hot-reload in development: save a file and the application context restarts in milliseconds without rebuilding the whole JAR. " +
    "Externalized configuration lets you separate code from config: the same JAR can run against dev, staging, or production databases just by changing environment variables or property files. " +
    "Together these features form a complete development ecosystem that covers the journey from `mvn spring-boot:run` on a laptop to a horizontally scaled cluster in production.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Swiss Army Knife vs. a Single Blade",
    body:
      "A plain Spring application is like a high-quality chef's knife: excellent at its job, but you need a separate tool for every task — a bread knife, a peeler, scissors, a bottle opener.\n\n" +
      "Spring Boot is the Swiss Army Knife edition. It snaps all the tools onto one handle: the web knife (embedded Tomcat), the health tool (Actuator), the configuration screwdriver (externalized properties), the sharpener (DevTools hot-reload), and the toolbox organiser (starters).\n\n" +
      "Each blade is still the same quality as the standalone version. You can pull out exactly the blades you need and leave the rest folded away — nothing you don't use runs in production."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Auto-Configuration with @Conditional",
      explanation:
        "Every auto-configuration class in spring-boot-autoconfigure is guarded by @Conditional annotations. They activate only when specific classes, beans, or properties are present, preventing conflicts and unnecessary setup.",
      code: `// Simplified view of DataSourceAutoConfiguration (Spring Boot internals)
@Configuration
@ConditionalOnClass({ DataSource.class, EmbeddedDatabaseType.class })   // only if JDBC is on classpath
@ConditionalOnMissingBean(DataSource.class)                             // only if you haven't defined your own
@EnableConfigurationProperties(DataSourceProperties.class)
public class DataSourceAutoConfiguration {

    @Bean
    @ConditionalOnProperty(name = "spring.datasource.url")
    public DataSource dataSource(DataSourceProperties props) {
        return props.initializeDataSourceBuilder().build();
    }
}

// In application.properties you just provide the URL:
// spring.datasource.url=jdbc:mysql://localhost:3306/mydb
// spring.datasource.username=root
// spring.datasource.password=secret
// Spring Boot creates and manages the DataSource bean automatically.`
    },
    {
      step: 2,
      title: "Starter Dependencies",
      explanation:
        "Starters are curated dependency descriptors. Adding one starter to pom.xml brings in everything needed for a feature slice at tested, compatible versions.",
      code: `<!-- pom.xml — one starter replaces many individual dependencies -->

<!-- WEB: brings in spring-webmvc, embedded Tomcat, Jackson JSON, validation -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>

<!-- DATA JPA: brings in Hibernate, Spring Data JPA, JDBC -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>

<!-- SECURITY: brings in Spring Security with sensible defaults -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
</dependency>

<!-- ACTUATOR: production monitoring endpoints -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>

<!-- No version numbers needed — parent BOM manages all versions -->`
    },
    {
      step: 3,
      title: "Spring Boot Actuator — Production Visibility",
      explanation:
        "Actuator exposes HTTP endpoints that reveal the live state of a running application. Health, metrics, environment, beans, and thread dumps are available without any additional coding.",
      code: `# Enable all actuator endpoints (restrict in production!)
management.endpoints.web.exposure.include=*
management.endpoint.health.show-details=always

# After adding spring-boot-starter-actuator, try:
# GET /actuator/health
# {
#   "status": "UP",
#   "components": {
#     "db":    { "status": "UP", "details": { "database": "H2" } },
#     "diskSpace": { "status": "UP" }
#   }
# }

# GET /actuator/metrics/jvm.memory.used
# {
#   "name": "jvm.memory.used",
#   "measurements": [{ "statistic": "VALUE", "value": 1.23456789E8 }]
# }

# GET /actuator/env  — shows all resolved property sources in order`
    }
  ],

  keyTakeaways: [
    "Auto-configuration uses @Conditional annotations so only relevant beans are created — no bloat.",
    "Starters are curated dependency descriptors that pull in a complete, tested set of JARs with one line.",
    "Actuator provides /health, /metrics, /env, and more out of the box with no custom code.",
    "DevTools enables hot-reload during development; it is automatically disabled in production builds.",
    "Externalized configuration allows the same JAR to run in any environment by changing properties only.",
    "Spring Boot's opinionated defaults cover 80 % of use cases; every default can be overridden."
  ],

  practiceQuestions: [
    mcq(
      "sb-features-mcq1",
      "What is the purpose of a Spring Boot Starter dependency?",
      [
        "It starts the embedded Tomcat server when the application launches",
        "It provides a curated set of compatible transitive dependencies for a feature area",
        "It replaces the @SpringBootApplication annotation for simpler projects",
        "It configures Spring Security with default username and password"
      ],
      1,
      "Starters (e.g., spring-boot-starter-web) are dependency descriptors that pull in a complete, version-managed set of JARs needed for a feature. They simplify pom.xml and guarantee compatibility."
    ),
    coding(
      "sb-features-coding1",
      "Add the Actuator starter to a Spring Boot project and configure application.properties to expose all endpoints and show full health details. Then show what a /actuator/health response looks like.",
      `<!-- pom.xml -->
<dependencies>
    <!-- spring-boot-starter-web is already present -->
    <!-- TODO: Add the Actuator starter dependency -->
</dependencies>

# application.properties
# TODO: expose all actuator endpoints
# TODO: show full health details`,
      `<!-- pom.xml -->
<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-actuator</artifactId>
    </dependency>
</dependencies>

# application.properties
management.endpoints.web.exposure.include=*
management.endpoint.health.show-details=always

# Sample GET /actuator/health response:
# {
#   "status": "UP",
#   "components": {
#     "diskSpace": { "status": "UP", "details": { "free": 102400000 } },
#     "ping":      { "status": "UP" }
#   }
# }`
    )
  ]
};

// ─────────────────────────────────────────────
// 3. Spring Boot Advantages
// ─────────────────────────────────────────────
const TOPIC_SB_ADVANTAGES = {
  id: "sb-advantages",
  title: "Spring Boot Advantages",
  courseId: "spring-boot-basics",
  section: "sb-basics-intro",
  prev: "sb-features",
  next: "spring-vs-spring-boot",

  introduction:
    "Spring Boot delivers a set of concrete, measurable advantages over traditional Java EE and plain Spring development that explain its rapid adoption across enterprises and startups alike. " +
    "The most significant advantage is developer productivity: a working REST API backed by a database can be scaffolded in under ten minutes versus hours of XML configuration with legacy frameworks. " +
    "Opinionated defaults eliminate decision fatigue — you do not need to choose a connection pool (HikariCP is the default), a JSON mapper (Jackson), or a logging framework (Logback via SLF4J); sensible choices are pre-selected and can be swapped when needed. " +
    "The embedded server model removes the operational complexity of deploying WAR files to an application server: the same JAR that runs on a developer's laptop runs in a Docker container in production, closing the 'works on my machine' gap. " +
    "Spring Boot's large, active community and extensive official documentation mean that almost every integration problem has a StackOverflow answer, a GitHub issue, or a Spring Guide. " +
    "Microservice readiness is built in: Spring Boot integrates with Spring Cloud, Docker, Kubernetes, and service-discovery tools out of the box, making it the de-facto standard for building independently deployable services. " +
    "Finally, the Actuator module and native support for distributed tracing (Micrometer, Zipkin, OpenTelemetry) give operations teams the observability hooks needed to manage Spring Boot services confidently in production.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Assembling IKEA Furniture vs. Hiring a Carpenter",
    body:
      "Traditional Spring development is like hiring a skilled carpenter to build custom furniture from raw timber. The result is perfect for your exact requirements, but it takes weeks, requires expertise, and every piece must be measured, cut, and joined by hand.\n\n" +
      "Spring Boot is the IKEA model. The pieces are pre-cut, pre-tested, and designed to snap together predictably. You still assemble the final product (write your business logic), but you skip weeks of preparation. Most people's furniture needs are well served by the catalogue — and for truly custom requirements, the carpenter (manual configuration) is still available.\n\n" +
      "The IKEA model also means the same assembly instructions work in Stockholm, Seoul, or São Paulo — just as the same Spring Boot JAR runs identically on a developer laptop, a CI server, and a production Kubernetes node."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Zero XML Configuration",
      explanation:
        "Spring Boot eliminates applicationContext.xml, web.xml, and persistence.xml entirely. Beans are discovered via classpath scanning and configured in pure Java with annotations.",
      code: `// BEFORE Spring Boot — web.xml required for every project
<web-app>
    <servlet>
        <servlet-name>dispatcher</servlet-name>
        <servlet-class>org.springframework.web.servlet.DispatcherServlet</servlet-class>
        <init-param>
            <param-name>contextConfigLocation</param-name>
            <param-value>/WEB-INF/spring-mvc.xml</param-value>
        </init-param>
    </servlet>
    <servlet-mapping>
        <servlet-name>dispatcher</servlet-name>
        <url-pattern>/</url-pattern>
    </servlet-mapping>
</web-app>

// AFTER Spring Boot — the ENTIRE above block is replaced by one annotation
@SpringBootApplication   // DispatcherServlet is registered automatically
public class App {
    public static void main(String[] args) {
        SpringApplication.run(App.class, args);
    }
}`
    },
    {
      step: 2,
      title: "Standalone Deployment — Executable JAR",
      explanation:
        "Spring Boot's Maven and Gradle plugins repackage the JAR to include an embedded Tomcat and all dependencies. The output is a single, portable executable.",
      code: `// Build and run — two commands, no app server needed
// mvn clean package
// java -jar target/my-app-1.0.0.jar

// The fat-JAR contains:
// BOOT-INF/classes/        — your compiled classes
// BOOT-INF/lib/            — all dependency JARs
// org/springframework/boot/loader/   — Spring Boot launcher

// Dockerfile becomes trivially simple:
FROM eclipse-temurin:21-jre
COPY target/my-app-1.0.0.jar app.jar
ENTRYPOINT ["java", "-jar", "/app.jar"]

// Environment-specific config via environment variables:
// SPRING_DATASOURCE_URL=jdbc:mysql://prod-db:3306/mydb java -jar app.jar`
    },
    {
      step: 3,
      title: "Production-Ready Out of the Box",
      explanation:
        "Actuator, Micrometer metrics, structured logging, and graceful shutdown are available with minimal configuration, turning a development application into a production-ready service.",
      code: `# Enable graceful shutdown (drains in-flight requests before stopping)
server.shutdown=graceful
spring.lifecycle.timeout-per-shutdown-phase=30s

# Micrometer + Prometheus — expose /actuator/prometheus for scraping
management.endpoints.web.exposure.include=health,info,prometheus
management.metrics.export.prometheus.enabled=true

# Structured JSON logging (Spring Boot 3.4+)
logging.structured.format.console=ecs

# Health groups — liveness and readiness probes for Kubernetes
management.endpoint.health.group.liveness.include=livenessState
management.endpoint.health.group.readiness.include=readinessState,db
management.health.livenessstate.enabled=true
management.health.readinessstate.enabled=true`
    }
  ],

  keyTakeaways: [
    "Spring Boot eliminates XML configuration; all setup happens through annotations and properties.",
    "Executable JARs bundle the embedded server so any machine with a JRE can run the application.",
    "Opinionated defaults (HikariCP, Jackson, Logback) are pre-selected but fully replaceable.",
    "Production-ready features (health checks, metrics, graceful shutdown) are built in, not bolted on.",
    "The same JAR behaves identically in development, CI, and production — no environment drift.",
    "Spring Boot's ecosystem covers microservices, security, data access, messaging, and cloud natively."
  ],

  practiceQuestions: [
    mcq(
      "sb-advantages-mcq1",
      "Which of the following is NOT an advantage of using Spring Boot over traditional Spring?",
      [
        "Embedded server eliminates the need for an external application server",
        "Auto-configuration reduces boilerplate setup code",
        "Spring Boot replaces the Spring IoC container with a faster custom one",
        "Starters manage compatible dependency versions automatically"
      ],
      2,
      "Spring Boot uses the same Spring IoC container — it does not replace it. All three other options are genuine Spring Boot advantages."
    ),
    coding(
      "sb-advantages-coding1",
      "Configure a Spring Boot application for production deployment. Set the port to 8443, enable graceful shutdown with a 20-second timeout, and expose only the health and info Actuator endpoints.",
      `# src/main/resources/application.properties
# TODO: set server port to 8443
# TODO: enable graceful shutdown
# TODO: set graceful shutdown timeout to 20 seconds
# TODO: expose only health and info actuator endpoints`,
      `# src/main/resources/application.properties
server.port=8443
server.shutdown=graceful
spring.lifecycle.timeout-per-shutdown-phase=20s
management.endpoints.web.exposure.include=health,info`
    )
  ]
};

// ─────────────────────────────────────────────
// 4. Spring vs Spring Boot
// ─────────────────────────────────────────────
const TOPIC_SPRING_VS_SB = {
  id: "spring-vs-spring-boot",
  title: "Spring vs Spring Boot",
  courseId: "spring-boot-basics",
  section: "sb-basics-intro",
  prev: "sb-advantages",
  next: "sb-architecture",

  introduction:
    "Understanding the precise relationship between the Spring Framework and Spring Boot prevents the common misconception that they are competing technologies. " +
    "The Spring Framework, released in 2003, is a comprehensive Java application framework centred on an Inversion of Control (IoC) container that manages beans and their dependencies. " +
    "It provides modules for web MVC, data access (JDBC, ORM), AOP, transaction management, messaging, and security — but each module must be configured explicitly, often through verbose XML or Java @Configuration classes. " +
    "Spring Boot, released in 2014, is not a replacement for Spring. It is a tool built on top of Spring that automates the configuration of Spring modules based on what is on the classpath. " +
    "Every annotation you use in Spring Boot (@Component, @Service, @Autowired, @Transactional, @RequestMapping) is a Spring Framework annotation — Spring Boot changes nothing about how the IoC container works. " +
    "The key differences are: setup time (minutes with Spring Boot vs. hours with plain Spring), deployment model (fat JAR vs. WAR), and opinionation (Spring Boot makes choices; Spring leaves all choices to you). " +
    "Knowing when to use plain Spring configuration (complex conditional bean graphs, legacy projects) versus relying on Spring Boot auto-configuration (greenfield projects, microservices) is an important architect-level skill.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Engine vs. Car",
    body:
      "The Spring Framework is the engine — a powerful, precisely engineered component that converts configuration fuel into running beans. You can do anything with an engine, but you still need to build a chassis, attach wheels, wire a dashboard, and install seats before you can drive.\n\n" +
      "Spring Boot is the complete car. It installs the Spring engine under the hood and surrounds it with sensible default bodywork: wheels (embedded Tomcat), dashboard (Actuator), fuel injection calibration (auto-config), and a pre-configured sound system (logging). You sit down and drive immediately.\n\n" +
      "A Formula 1 engineer (a Spring expert building a custom framework) might still prefer to start from the bare engine and tune every component. But for the vast majority of trips — enterprise CRUD services, REST APIs, batch jobs — the car beats the raw engine every time."
  },

  conceptSteps: [
    {
      step: 1,
      title: "What Spring Framework Requires Without Spring Boot",
      explanation:
        "To appreciate Spring Boot, it helps to see exactly what you must write manually with plain Spring MVC — the same application that Spring Boot bootstraps in seconds.",
      code: `// Plain Spring MVC — files required BEFORE writing a single controller:

// 1. web.xml (or WebApplicationInitializer)
public class WebAppInitializer implements WebApplicationInitializer {
    @Override
    public void onStartup(ServletContext ctx) {
        AnnotationConfigWebApplicationContext appCtx = new AnnotationConfigWebApplicationContext();
        appCtx.register(AppConfig.class);
        ServletRegistration.Dynamic dispatcher = ctx.addServlet("dispatcher",
                new DispatcherServlet(appCtx));
        dispatcher.setLoadOnStartup(1);
        dispatcher.addMapping("/");
    }
}

// 2. AppConfig.java
@Configuration
@EnableWebMvc
@ComponentScan("com.example")
public class AppConfig implements WebMvcConfigurer {
    @Bean public ViewResolver viewResolver() { /* ... */ }
    @Bean public DataSource dataSource()     { /* ... */ }
    @Bean public LocalEntityManagerFactoryBean emf() { /* ... */ }
    @Bean public PlatformTransactionManager txMgr()  { /* ... */ }
}

// Spring Boot replaces ALL of the above with:
@SpringBootApplication
public class App {
    public static void main(String[] args) { SpringApplication.run(App.class, args); }
}`
    },
    {
      step: 2,
      title: "Side-by-Side Feature Comparison",
      explanation:
        "A structured comparison of the two technologies clarifies exactly where Spring Boot adds value and where the underlying Spring Framework is still responsible.",
      code: `/*
┌─────────────────────────┬──────────────────────────┬──────────────────────────┐
│ Aspect                  │ Spring Framework           │ Spring Boot              │
├─────────────────────────┼──────────────────────────┼──────────────────────────┤
│ IoC Container           │ Yes (owns it)             │ Yes (delegates to Spring)│
│ Web MVC                 │ Manual DispatcherServlet  │ Auto-configured          │
│ Configuration style     │ XML or Java @Config       │ Auto-config + properties │
│ Embedded server         │ No (deploy to ext. server)│ Yes (Tomcat/Jetty/Undertow│
│ Starter dependencies    │ No                        │ Yes                      │
│ Actuator                │ No                        │ Yes (starter)            │
│ DevTools                │ No                        │ Yes                      │
│ Boilerplate             │ High                      │ Minimal                  │
│ Learning curve          │ Steep                     │ Gentle (for basics)      │
│ Override flexibility    │ Total                     │ Total (can override all) │
└─────────────────────────┴──────────────────────────┴──────────────────────────┘
*/`
    },
    {
      step: 3,
      title: "Overriding Spring Boot Auto-Configuration",
      explanation:
        "Spring Boot's auto-configuration is conditional: if you define your own bean of the same type, Spring Boot backs off and uses yours. You are always in control.",
      code: `// Spring Boot would auto-create a DataSource from application.properties.
// If you need a custom DataSource (e.g., custom connection pool settings),
// just declare your own @Bean and Boot's auto-config backs off completely.

@Configuration
public class DatabaseConfig {

    @Bean                             // Boot sees this and skips DataSourceAutoConfiguration
    public DataSource dataSource() {
        HikariDataSource ds = new HikariDataSource();
        ds.setJdbcUrl("jdbc:mysql://localhost:3306/mydb");
        ds.setUsername("root");
        ds.setPassword("secret");
        ds.setMaximumPoolSize(20);          // custom pool size
        ds.setConnectionTimeout(3000);     // custom timeout
        ds.setConnectionTestQuery("SELECT 1");
        return ds;
    }
}`
    }
  ],

  keyTakeaways: [
    "Spring Boot is built on top of the Spring Framework; it does not replace the IoC container.",
    "All Spring annotations (@Component, @Autowired, @Transactional) work identically in Spring Boot.",
    "Plain Spring requires manual DispatcherServlet, DataSource, and EntityManagerFactory configuration; Boot auto-configures all three.",
    "Spring Boot backs off from any auto-configuration when you supply your own bean of that type.",
    "Choose plain Spring only for highly customised infrastructure wiring; default to Spring Boot for application code.",
    "Spring Boot adds embedded servers, starters, Actuator, and DevTools — none of these exist in plain Spring."
  ],

  practiceQuestions: [
    mcq(
      "spring-vs-sb-mcq1",
      "What happens when you define your own DataSource @Bean in a Spring Boot application that has DataSourceAutoConfiguration on the classpath?",
      [
        "Spring Boot throws a ConflictingBeanDefinitionException at startup",
        "Both the auto-configured and your custom DataSource beans are registered",
        "Spring Boot's auto-configuration backs off and uses your custom DataSource bean",
        "Spring Boot ignores your custom bean and uses the auto-configured one"
      ],
      2,
      "Spring Boot auto-configuration classes are annotated with @ConditionalOnMissingBean. When you declare your own DataSource bean, the condition evaluates to false and Spring Boot skips its auto-configuration entirely."
    ),
    coding(
      "spring-vs-sb-coding1",
      "Override Spring Boot's default DataSource auto-configuration by providing a custom HikariCP DataSource bean with a maximum pool size of 10 and a connection timeout of 5000 ms.",
      `package com.example.config;

import com.zaxxer.hikari.HikariDataSource;
import org.springframework.context.annotation.Configuration;

// TODO: Declare this as a @Configuration class
// TODO: Define a @Bean method that returns a DataSource
// TODO: Set jdbcUrl, username, password, maximumPoolSize, connectionTimeout
public class DatabaseConfig {
    // implement here
}`,
      `package com.example.config;

import com.zaxxer.hikari.HikariDataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import javax.sql.DataSource;

@Configuration
public class DatabaseConfig {

    @Bean
    public DataSource dataSource() {
        HikariDataSource ds = new HikariDataSource();
        ds.setJdbcUrl("jdbc:mysql://localhost:3306/mydb");
        ds.setUsername("root");
        ds.setPassword("secret");
        ds.setMaximumPoolSize(10);
        ds.setConnectionTimeout(5000);
        return ds;
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 5. Spring Boot Architecture
// ─────────────────────────────────────────────
const TOPIC_SB_ARCHITECTURE = {
  id: "sb-architecture",
  title: "Spring Boot Architecture",
  courseId: "spring-boot-basics",
  section: "sb-basics-intro",
  prev: "spring-vs-spring-boot",
  next: "installing-java",

  introduction:
    "Spring Boot applications follow a layered architecture that cleanly separates concerns and maps directly to the responsibilities of web application components. " +
    "At the top sits the Presentation Layer (Web Layer): @RestController and @Controller classes receive HTTP requests via DispatcherServlet, validate input, call the service layer, and serialize responses to JSON or HTML. " +
    "Below that is the Service Layer: @Service-annotated classes hold the core business logic. They are transaction boundaries — @Transactional annotates methods that must run atomically — and they orchestrate one or more repositories. " +
    "The Persistence Layer consists of @Repository interfaces (usually extending JpaRepository or CrudRepository) that translate object operations into SQL via Hibernate/JPA. Spring Data generates query implementations automatically from method names. " +
    "The Database Layer is the actual relational database (or NoSQL store) that stores state; Spring Boot auto-configures the connection pool and EntityManagerFactory. " +
    "Cross-cutting concerns — security, logging, caching, exception handling — are woven in via AOP (aspect-oriented programming) or Spring's @ControllerAdvice mechanism. " +
    "The SpringApplication class bootstraps this entire stack: it creates the ApplicationContext, triggers auto-configuration, refreshes beans, and finally starts the embedded web server and begins accepting requests.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Restaurant's Kitchen Hierarchy",
    body:
      "A Spring Boot application works like a well-organised restaurant. The waiter (DispatcherServlet / @RestController) takes orders from customers (HTTP clients) and passes them to the kitchen. The head chef (@Service) decides how to prepare each dish — what ingredients to use, what technique to apply, whether to call a sous chef. The pantry (@Repository) stores all raw ingredients and handles retrieval and storage. The walk-in freezer (Database) is the source of truth for all stored items.\n\n" +
      "The restaurant manager (@SpringBootApplication) does a morning walk-through (ApplicationContext refresh), verifies all stations are stocked (auto-configuration), and opens the front door (starts the embedded server) only when everything is ready.\n\n" +
      "Health inspectors (Actuator) can walk through at any time and check that refrigerators are at the right temperature (database UP), the kitchen is clean (disk space OK), and orders are flowing (metrics)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "The Four Layers in Code",
      explanation:
        "Each layer uses a specific stereotype annotation. Spring scans for these during startup and registers the classes as managed beans in the ApplicationContext.",
      code: `// ── LAYER 1: Presentation (Web) ──────────────────────────────
@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {     // constructor injection
        this.userService = userService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserDTO> getUser(@PathVariable Long id) {
        return ResponseEntity.ok(userService.findById(id));
    }
}

// ── LAYER 2: Service (Business Logic) ────────────────────────
@Service
@Transactional(readOnly = true)               // default read-only; override per method
public class UserService {
    private final UserRepository userRepo;

    public UserService(UserRepository userRepo) { this.userRepo = userRepo; }

    public UserDTO findById(Long id) {
        User user = userRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User " + id));
        return new UserDTO(user.getId(), user.getName(), user.getEmail());
    }
}

// ── LAYER 3: Persistence (Data Access) ───────────────────────
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);   // generated automatically by Spring Data
}

// ── LAYER 4: Domain (Entity) ──────────────────────────────────
@Entity
@Table(name = "users")
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String email;
    // getters/setters omitted
}`
    },
    {
      step: 2,
      title: "Request Lifecycle — From HTTP to Database",
      explanation:
        "Tracing a single GET request through all layers makes the architecture concrete. Each layer adds a discrete responsibility.",
      code: `/*
HTTP GET /api/users/42
  │
  ▼
DispatcherServlet (embedded Tomcat)
  │  matches /api/users/{id} → UserController.getUser(42)
  ▼
UserController.getUser(42)           [Presentation Layer]
  │  calls userService.findById(42)
  ▼
UserService.findById(42)             [Service Layer]
  │  @Transactional opens a transaction
  │  calls userRepo.findById(42)
  ▼
UserRepository.findById(42)          [Persistence Layer]
  │  Hibernate generates: SELECT * FROM users WHERE id = 42
  ▼
Database (H2 / MySQL / PostgreSQL)   [Data Layer]
  │  returns row
  ▲
UserRepository returns Optional<User>
  ▲
UserService maps User → UserDTO, transaction commits
  ▲
UserController wraps in ResponseEntity<UserDTO>
  ▲
Jackson serialises to JSON: {"id":42,"name":"Alice","email":"alice@example.com"}
  ▲
HTTP 200 OK sent back to client
*/`
    },
    {
      step: 3,
      title: "Cross-Cutting Concerns with @ControllerAdvice",
      explanation:
        "Exception handling, validation errors, and global response formatting are handled in a single @ControllerAdvice class, keeping each layer clean of error-handling boilerplate.",
      code: `@RestControllerAdvice                        // global exception handler for all controllers
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(ResourceNotFoundException ex) {
        ErrorResponse body = new ErrorResponse(
            HttpStatus.NOT_FOUND.value(),
            ex.getMessage(),
            Instant.now()
        );
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(body);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(MethodArgumentNotValidException ex) {
        String message = ex.getBindingResult().getFieldErrors().stream()
            .map(e -> e.getField() + ": " + e.getDefaultMessage())
            .collect(Collectors.joining(", "));
        return ResponseEntity.badRequest()
            .body(new ErrorResponse(400, message, Instant.now()));
    }
}`
    }
  ],

  keyTakeaways: [
    "Spring Boot follows a four-layer architecture: Controller → Service → Repository → Database.",
    "@RestController handles HTTP, @Service holds business logic, @Repository accesses data.",
    "Constructor injection is the recommended style — it makes dependencies explicit and enables easy testing.",
    "@Transactional on the service layer ensures database operations are atomic and consistent.",
    "Spring Data JPA generates repository implementations automatically from method-name conventions.",
    "@ControllerAdvice centralises error handling so individual controllers stay clean."
  ],

  practiceQuestions: [
    mcq(
      "sb-architecture-mcq1",
      "In a standard Spring Boot layered architecture, where should database query logic live?",
      [
        "Directly inside the @RestController to minimise the number of classes",
        "In a @Service class that is annotated with @Transactional",
        "In a @Repository interface that extends JpaRepository",
        "In the main @SpringBootApplication class"
      ],
      2,
      "Database query logic belongs in the @Repository layer. @Service orchestrates business rules and calls repositories; @RestController only handles HTTP. Putting queries in controllers or the main class violates separation of concerns."
    ),
    coding(
      "sb-architecture-coding1",
      "Implement the three-layer skeleton for a Product API. Create a Product entity, a ProductRepository extending JpaRepository, a ProductService with a findAll() method, and a ProductController with GET /api/products.",
      `package com.example.product;

// TODO: Create Product entity with id (Long) and name (String)

// TODO: Create ProductRepository extending JpaRepository<Product, Long>

// TODO: Create ProductService with findAll() that returns List<Product>

// TODO: Create ProductController with GET /api/products returning all products`,
      `package com.example.product;

import jakarta.persistence.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@Entity
public class Product {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    public Long getId() { return id; }
    public String getName() { return name; }
}

@Repository
interface ProductRepository extends JpaRepository<Product, Long> {}

@Service
class ProductService {
    private final ProductRepository repo;
    ProductService(ProductRepository repo) { this.repo = repo; }
    public List<Product> findAll() { return repo.findAll(); }
}

@RestController
@RequestMapping("/api/products")
class ProductController {
    private final ProductService service;
    ProductController(ProductService service) { this.service = service; }

    @GetMapping
    public List<Product> getAll() { return service.findAll(); }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// SECTION 2 — Setting Up Spring Boot
// ─────────────────────────────────────────────

// 6. Installing Java
const TOPIC_INSTALLING_JAVA = {
  id: "installing-java",
  title: "Installing Java",
  courseId: "spring-boot-basics",
  section: "sb-setup",
  prev: "sb-architecture",
  next: "installing-maven",

  introduction:
    "Spring Boot 3.x requires Java 17 or later; Spring Boot 2.x supports Java 8 and above. " +
    "Java development requires two components: the JRE (Java Runtime Environment), which can only run compiled bytecode, and the JDK (Java Development Kit), which also includes the compiler (javac), debugger (jdb), and other developer tools. " +
    "You must install a JDK — not just a JRE — for Spring Boot development. " +
    "Multiple JDK distributions are available: Oracle JDK (commercial licence for production), Eclipse Temurin / Adoptium (open-source, community-supported, recommended for most developers), Amazon Corretto (AWS-optimised open-source build), Azul Zulu, and Microsoft Build of OpenJDK. " +
    "All distributions ship with identical class libraries for standard Java APIs; they differ in vendor-specific patches, GC tuning defaults, and support terms. " +
    "Eclipse Temurin (formerly AdoptOpenJDK) is the most popular open-source choice because it is free, has a predictable release cadence, provides long-term support (LTS) builds, and covers all major operating systems including Windows, macOS, and Linux. " +
    "After installation, the JAVA_HOME environment variable must point to the JDK root directory, and the JDK's bin folder must be on the system PATH so that `java` and `javac` commands are accessible from any terminal.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Installing the Language Before Writing",
    body:
      "Imagine you want to write a novel in French, but you have never learned French. Before writing a single sentence, you need to learn the language — its alphabet, grammar, and vocabulary. Only then can you write and have others read it.\n\n" +
      "The JDK is the French language for your computer. Spring Boot applications are written in Java syntax, and the JDK is the toolchain that understands, compiles, and runs that syntax. Without it, the computer cannot parse your .java files any more than it could read handwritten French without a translator.\n\n" +
      "JAVA_HOME is like telling your translation agency the address of your French dictionary. When build tools like Maven need to compile Java, they look up JAVA_HOME to find the dictionary (JDK) they need."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Downloading and Installing Eclipse Temurin JDK 21",
      explanation:
        "Eclipse Temurin 21 is the current LTS release and the recommended JDK for new Spring Boot 3.x projects. Download the installer from adoptium.net.",
      code: `# Windows (PowerShell) — download via winget
winget install EclipseAdoptium.Temurin.21.JDK

# macOS (Homebrew)
brew install --cask temurin@21

# Ubuntu / Debian
wget https://github.com/adoptium/temurin21-binaries/releases/download/\\
jdk-21.0.3+9/OpenJDK21U-jdk_x64_linux_hotspot_21.0.3_9.tar.gz
tar -xzf OpenJDK21U-jdk_x64_linux_hotspot_21.0.3_9.tar.gz -C /opt/
sudo mv /opt/jdk-21.0.3+9 /opt/jdk-21

# SDKMAN (cross-platform — highly recommended for managing multiple JDKs)
curl -s "https://get.sdkman.io" | bash
sdk install java 21.0.3-tem`
    },
    {
      step: 2,
      title: "Setting JAVA_HOME and PATH",
      explanation:
        "After installation, the environment must be configured so that build tools and shells can locate the JDK. JAVA_HOME should point to the JDK root.",
      code: `# ── Windows (System Environment Variables) ────────────────────────
# 1. Search "Environment Variables" in Start Menu
# 2. Under System Variables → New:
#    Variable name:  JAVA_HOME
#    Variable value: C:\\Program Files\\Eclipse Adoptium\\jdk-21.0.3.9-hotspot
# 3. Edit PATH → Add new entry: %JAVA_HOME%\\bin

# ── macOS / Linux (add to ~/.zshrc or ~/.bashrc) ──────────────────
export JAVA_HOME=/opt/jdk-21
export PATH=\${JAVA_HOME}/bin:\${PATH}
source ~/.zshrc      # reload the shell

# ── Verify installation ───────────────────────────────────────────
java -version
# openjdk version "21.0.3" 2024-04-16 LTS
# OpenJDK Runtime Environment Temurin-21.0.3+9 (build 21.0.3+9-LTS)
# OpenJDK 64-Bit Server VM Temurin-21.0.3+9 (build 21.0.3+9-LTS, mixed mode)

javac -version
# javac 21.0.3

echo \$JAVA_HOME
# /opt/jdk-21`
    },
    {
      step: 3,
      title: "Managing Multiple JDK Versions with SDKMAN",
      explanation:
        "Real projects often require different Java versions. SDKMAN lets you install, switch, and manage multiple JDKs on the same machine without touching system environment variables.",
      code: `# Install SDKMAN (macOS/Linux/WSL)
curl -s "https://get.sdkman.io" | bash

# Install multiple JDK versions
sdk install java 17.0.11-tem      # Spring Boot 3.x minimum
sdk install java 21.0.3-tem       # Spring Boot 3.x recommended
sdk install java 11.0.23-tem      # legacy projects

# Switch globally
sdk default java 21.0.3-tem

# Switch for current shell session only
sdk use java 17.0.11-tem

# See all installed versions
sdk list java | grep installed

# Per-project JDK via .sdkmanrc file (auto-switch on cd)
# create .sdkmanrc in project root:
# java=21.0.3-tem
sdk env install   # installs version specified in .sdkmanrc
sdk env           # activates it`
    }
  ],

  keyTakeaways: [
    "Spring Boot 3.x requires JDK 17 or later; always install a JDK, not just a JRE.",
    "Eclipse Temurin (Adoptium) is the recommended open-source, free JDK distribution.",
    "JAVA_HOME must point to the JDK root directory; the JDK bin folder must be on PATH.",
    "Verify installation with `java -version` and `javac -version` in a new terminal window.",
    "SDKMAN is the easiest cross-platform tool for managing multiple JDK versions on one machine.",
    "LTS versions (11, 17, 21) are preferred for production; new Spring Boot projects should target Java 21."
  ],

  practiceQuestions: [
    mcq(
      "installing-java-mcq1",
      "A developer installs a JRE on their machine and tries to compile a Spring Boot project with `mvn package`. What will happen?",
      [
        "The project compiles successfully because the JRE includes javac",
        "Maven uses its own bundled compiler, so the JRE is sufficient",
        "Compilation fails because javac is only included in the JDK, not the JRE",
        "The project compiles but the resulting JAR cannot run on any JRE"
      ],
      2,
      "The JRE (Runtime Environment) only contains the JVM and class libraries needed to run bytecode. The Java compiler (javac) is part of the JDK (Development Kit). Maven requires a JDK to compile .java files."
    ),
    coding(
      "installing-java-coding1",
      "Write a shell script (bash) that checks if JAVA_HOME is set and if the Java version is 17 or higher. Print a success message or an error message accordingly.",
      `#!/bin/bash
# TODO: Check if JAVA_HOME is set; print error and exit if not
# TODO: Get the Java major version number
# TODO: Print success if version >= 17, error otherwise`,
      `#!/bin/bash
if [ -z "\${JAVA_HOME}" ]; then
    echo "ERROR: JAVA_HOME is not set. Please install a JDK and set JAVA_HOME."
    exit 1
fi

JAVA_VERSION=\$("\${JAVA_HOME}/bin/java" -version 2>&1 | head -1 | awk -F '"' '{print \$2}' | cut -d. -f1)

if [ "\${JAVA_VERSION}" -ge 17 ]; then
    echo "SUCCESS: Java \${JAVA_VERSION} detected at \${JAVA_HOME}. Ready for Spring Boot 3.x."
else
    echo "ERROR: Java \${JAVA_VERSION} detected, but Spring Boot 3.x requires Java 17 or higher."
    exit 1
fi`
    )
  ]
};

// ─────────────────────────────────────────────
// 7. Installing Maven
// ─────────────────────────────────────────────
const TOPIC_INSTALLING_MAVEN = {
  id: "installing-maven",
  title: "Installing Maven",
  courseId: "spring-boot-basics",
  section: "sb-setup",
  prev: "installing-java",
  next: "installing-ide",

  introduction:
    "Apache Maven is the most widely used build and dependency management tool in the Java ecosystem. " +
    "It uses a Project Object Model (pom.xml) to describe a project's structure, dependencies, build lifecycle, and plugins in a standardised, declarative format. " +
    "When you add a dependency to pom.xml, Maven downloads the JAR (and all its transitive dependencies) from Maven Central and caches them in the local repository (~/.m2/repository). " +
    "Maven defines a standard build lifecycle: validate → compile → test → package → verify → install → deploy. Running `mvn package` executes all phases up to and including package, producing a JAR or WAR in the target/ directory. " +
    "Spring Boot's parent POM (spring-boot-starter-parent) provides dependency management (BOM), default compiler settings (Java 17), resource filtering, and a pre-configured repackage plugin that turns a regular JAR into a fat-JAR with an embedded server. " +
    "While Gradle is gaining popularity, Maven remains the default in Spring Initializr and in the majority of enterprise Java projects, making it the essential build tool to learn first for Spring Boot development. " +
    "Modern IDEs (IntelliJ IDEA, Eclipse) bundle Maven and can manage projects without a system-level install, but having a standalone Maven installation is important for CI/CD pipelines and command-line builds.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Maven as a Procurement Manager",
    body:
      "Imagine building a house with hundreds of required materials: bricks, cement, wiring, plumbing fixtures, paint. Without a procurement manager, you would spend weeks visiting suppliers, negotiating prices, and ensuring compatible materials arrive on site together.\n\n" +
      "Maven is your procurement manager (pom.xml is the bill of materials). You describe what you need (spring-boot-starter-web version 3.3.0), and Maven automatically identifies all 30+ transitive dependencies, downloads them from the central warehouse (Maven Central) at compatible versions, and places them exactly where the build tools expect them.\n\n" +
      "Maven's lifecycle is the construction schedule: validate the site, compile the plans, test the materials, package everything, and deploy to the building site — all in a standard, repeatable order that every Maven project follows."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Installing Maven and Verifying Setup",
      explanation:
        "Download the Maven binary archive from maven.apache.org, extract it, and add the bin directory to PATH. Alternatively, use a package manager.",
      code: `# ── Windows (winget) ──────────────────────────────────────────
winget install Apache.Maven

# ── macOS (Homebrew) ──────────────────────────────────────────
brew install maven

# ── Ubuntu / Debian ───────────────────────────────────────────
sudo apt update && sudo apt install maven

# ── Manual install (all platforms) ───────────────────────────
# 1. Download apache-maven-3.9.7-bin.zip from https://maven.apache.org/download.cgi
# 2. Extract to C:\\tools\\maven (Windows) or /opt/maven (Unix)
# 3. Set M2_HOME and add to PATH:

# Windows (PowerShell profile / System env vars):
\$env:M2_HOME = "C:\\tools\\maven\\apache-maven-3.9.7"
\$env:PATH    = "\$env:M2_HOME\\bin;\$env:PATH"

# macOS/Linux (~/.zshrc):
export M2_HOME=/opt/maven/apache-maven-3.9.7
export PATH=\${M2_HOME}/bin:\${PATH}

# Verify
mvn --version
# Apache Maven 3.9.7 (cecedd343002696d0abb50b32b541b8a6ba2883f)
# Maven home: /opt/maven/apache-maven-3.9.7
# Java version: 21.0.3, vendor: Eclipse Adoptium`
    },
    {
      step: 2,
      title: "Understanding pom.xml Structure",
      explanation:
        "Every Spring Boot project has a pom.xml. The parent declaration, dependencies section, and build plugins section are the three most important areas to understand.",
      code: `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0">
    <modelVersion>4.0.0</modelVersion>

    <!-- ① Inherit Spring Boot's dependency management and plugin config -->
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.3.0</version>
    </parent>

    <!-- ② Project coordinates — uniquely identify your artifact -->
    <groupId>com.example</groupId>
    <artifactId>my-app</artifactId>
    <version>1.0.0-SNAPSHOT</version>
    <packaging>jar</packaging>

    <!-- ③ Dependencies — no version needed if managed by parent BOM -->
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>      <!-- only on test classpath -->
        </dependency>
    </dependencies>

    <!-- ④ Build plugins — repackage creates the executable fat-JAR -->
    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>`
    },
    {
      step: 3,
      title: "Common Maven Commands for Spring Boot",
      explanation:
        "A small set of Maven commands covers 95 % of day-to-day Spring Boot development tasks.",
      code: `# Compile and run all tests
mvn test

# Build the fat-JAR (skip tests for speed during development)
mvn package -DskipTests

# Run the application without building a JAR (uses Maven plugin)
mvn spring-boot:run

# Run with a specific Spring profile
mvn spring-boot:run -Dspring-boot.run.profiles=dev

# Clean the target/ directory and rebuild from scratch
mvn clean package

# Install the JAR to the local ~/.m2 repository (for multi-module projects)
mvn install

# Show the full resolved dependency tree (diagnose version conflicts)
mvn dependency:tree

# Download sources and JavaDocs for all dependencies (IDE use)
mvn dependency:sources`
    }
  ],

  keyTakeaways: [
    "Maven uses pom.xml to declare dependencies and build configuration in a standardised format.",
    "spring-boot-starter-parent manages all Spring dependency versions; you rarely need explicit version numbers.",
    "Maven Central is the default public repository; dependencies are cached in ~/.m2/repository.",
    "`mvn spring-boot:run` is the fastest way to start a Spring Boot app during development.",
    "`mvn clean package` produces a fat-JAR in target/; run it with `java -jar`.",
    "`mvn dependency:tree` is invaluable for diagnosing version conflicts."
  ],

  practiceQuestions: [
    mcq(
      "installing-maven-mcq1",
      "Which Maven command builds the project AND runs all unit tests AND produces an executable JAR?",
      [
        "mvn compile",
        "mvn spring-boot:run",
        "mvn package",
        "mvn install -DskipTests"
      ],
      2,
      "`mvn package` executes the full lifecycle through the package phase: validate → compile → test → package. It runs unit tests and produces the JAR in target/. `mvn compile` stops before testing. `mvn spring-boot:run` starts the app without producing a JAR. `mvn install -DskipTests` skips tests."
    ),
    coding(
      "installing-maven-coding1",
      "Create a minimal pom.xml for a Spring Boot 3.3.0 web application named 'bookstore' with group 'com.library'. Include the web starter and the test starter. Add the Spring Boot Maven plugin.",
      `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0">
    <modelVersion>4.0.0</modelVersion>

    <!-- TODO: Add Spring Boot parent 3.3.0 -->

    <!-- TODO: Set groupId=com.library, artifactId=bookstore, version=1.0.0-SNAPSHOT -->

    <dependencies>
        <!-- TODO: Add spring-boot-starter-web -->
        <!-- TODO: Add spring-boot-starter-test with test scope -->
    </dependencies>

    <!-- TODO: Add the Spring Boot Maven plugin in the build section -->
</project>`,
      `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
             https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.3.0</version>
    </parent>

    <groupId>com.library</groupId>
    <artifactId>bookstore</artifactId>
    <version>1.0.0-SNAPSHOT</version>

    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>`
    )
  ]
};

// ─────────────────────────────────────────────
// 8. Installing IDE
// ─────────────────────────────────────────────
const TOPIC_INSTALLING_IDE = {
  id: "installing-ide",
  title: "Installing an IDE",
  courseId: "spring-boot-basics",
  section: "sb-setup",
  prev: "installing-maven",
  next: "first-project",

  introduction:
    "An Integrated Development Environment (IDE) dramatically accelerates Spring Boot development by combining code editing, compilation, debugging, database tools, and application server management in a single window. " +
    "Three IDEs dominate the Spring Boot landscape: IntelliJ IDEA (by JetBrains), Spring Tools 4 for Eclipse (STS4), and Visual Studio Code with the Java Extension Pack. " +
    "IntelliJ IDEA is the industry standard for Java and Spring Boot development. Its Ultimate edition has built-in Spring Boot support (run configurations, Actuator tooling, endpoint live previews, @ConfigurationProperties completion), but the free Community edition is sufficient for learning — it handles Java compilation, Maven/Gradle, debugging, and database access. " +
    "Spring Tools 4 (STS4) is a free Eclipse-based IDE with deep Spring integration maintained by VMware. It is the best free option for Spring-specific features like the Spring Explorer and @ConfigurationProperties validation. " +
    "VS Code with the Extension Pack for Java and Spring Boot Extension Pack provides lightweight, fast editing with decent Spring Boot support — a good choice on lower-spec machines or for developers coming from a frontend background. " +
    "Beyond code editing, a good IDE provides: live compilation errors as you type, auto-import of Spring classes, application run and debug integration, Maven/Gradle side panels, database query tools, Git integration, and HTTP client tools for testing REST endpoints. " +
    "This course uses IntelliJ IDEA Community Edition in all examples.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Notepad vs. a Professional Workbench",
    body:
      "You could write Spring Boot code in Windows Notepad. Save as .java, run javac from the command line, manually manage the classpath, and use print statements for debugging. This is the equivalent of building furniture with just a hand saw and a hammer.\n\n" +
      "An IDE is a fully-equipped professional workbench: a circular saw with a laser guide (auto-complete), a measuring tape that marks incorrect cuts before you make them (real-time error highlighting), a magnetic parts tray (import organiser), a vice grip (debugger), and a blueprint desk (project structure view).\n\n" +
      "The furniture you produce is identical — compiled Java bytecode — but the professional workbench lets you produce it in a fraction of the time with far fewer mistakes."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Installing IntelliJ IDEA Community Edition",
      explanation:
        "IntelliJ IDEA Community is free, covers all Spring Boot development needs for learning, and is available on Windows, macOS, and Linux via JetBrains Toolbox.",
      code: `# Option 1 — JetBrains Toolbox (recommended: manages updates automatically)
# Download from: https://www.jetbrains.com/toolbox-app/
# Install Toolbox → open it → find "IntelliJ IDEA Community" → Install

# Option 2 — Direct installer
# Download from: https://www.jetbrains.com/idea/download/
# Windows: run the .exe installer
# macOS:   drag IntelliJ IDEA CE.app to Applications folder
# Linux:   extract tar.gz, run idea.sh from bin/

# Option 3 — Package managers
winget install JetBrains.IntelliJIDEA.Community      # Windows
brew install --cask intellij-idea-ce                  # macOS
snap install intellij-idea-community --classic        # Ubuntu

# After first launch:
# Plugins to install (Settings → Plugins → Marketplace):
#   - Spring Boot (if using Ultimate; Community has basic support)
#   - .ignore (manage .gitignore easily)
#   - Rainbow Brackets (readability)
#   - Lombok (required for @Data, @Builder, etc.)`
    },
    {
      step: 2,
      title: "Configuring the Project JDK in IntelliJ",
      explanation:
        "IntelliJ must know which JDK to compile and run your project. You set this in Project Structure and can configure a different SDK per module.",
      code: `// IntelliJ IDEA — Configure Project JDK
// File → Project Structure (Ctrl+Alt+Shift+S / ⌘+;)

// ── Project Settings → Project ──────────────────────────────────
// SDK:          temurin-21 (click "Add SDK" → JDK → browse to JAVA_HOME)
// Language level: 21 – ... (or "SDK default")

// ── SDKs → Add new SDK ──────────────────────────────────────────
// Click the "+" button → JDK
// Windows path: C:\\Program Files\\Eclipse Adoptium\\jdk-21.0.3.9-hotspot
// macOS path:   /Library/Java/JavaVirtualMachines/temurin-21.jdk/Contents/Home
// Linux path:   /opt/jdk-21

// ── Verify via terminal inside IntelliJ (Alt+F12) ───────────────
// java -version
// javac -version
// mvn --version

// IntelliJ also auto-detects JDKs in common locations.
// If JAVA_HOME is set correctly, it usually appears in the dropdown automatically.`
    },
    {
      step: 3,
      title: "Key IntelliJ Shortcuts for Spring Boot Development",
      explanation:
        "A handful of IntelliJ shortcuts cover most development tasks. Learning them early pays compounding dividends throughout the course.",
      code: `/*
┌─────────────────────────────────────┬──────────────────────┬──────────────────────┐
│ Action                              │ Windows/Linux        │ macOS                │
├─────────────────────────────────────┼──────────────────────┼──────────────────────┤
│ Run application                     │ Shift+F10            │ ⌃R                   │
│ Debug application                   │ Shift+F9             │ ⌃D                   │
│ Stop running application            │ Ctrl+F2              │ ⌘F2                  │
│ Auto-import / fix all errors        │ Alt+Enter            │ ⌥⏎                   │
│ Search everywhere (classes/files)   │ Double Shift         │ Double Shift         │
│ Go to class                         │ Ctrl+N               │ ⌘O                   │
│ Reformat code                       │ Ctrl+Alt+L           │ ⌘⌥L                  │
│ Optimise imports                    │ Ctrl+Alt+O           │ ⌃⌥O                  │
│ Generate (constructor/getter/etc.)  │ Alt+Insert           │ ⌘N                   │
│ Surround with try-catch             │ Ctrl+Alt+T           │ ⌘⌥T                  │
│ Find usages                         │ Alt+F7               │ ⌥F7                  │
│ Rename refactor                     │ Shift+F6             │ ⇧F6                  │
│ Open terminal                       │ Alt+F12              │ ⌥F12                 │
│ Maven tool window                   │ View→ToolWindows     │ View→ToolWindows     │
└─────────────────────────────────────┴──────────────────────┴──────────────────────┘
*/`
    }
  ],

  keyTakeaways: [
    "IntelliJ IDEA Community is the recommended free IDE for Spring Boot; it covers all learning-phase needs.",
    "JetBrains Toolbox is the easiest way to install and update IntelliJ on all platforms.",
    "Project JDK must be configured in File → Project Structure before compiling any Spring Boot code.",
    "Alt+Enter (IntelliJ) fixes almost any error including missing imports and unimplemented methods.",
    "VS Code with Extension Pack for Java is a lightweight alternative for lower-spec machines.",
    "Spring Tools 4 (STS4) is the best free IDE if you need deep Spring Framework tooling support."
  ],

  practiceQuestions: [
    mcq(
      "installing-ide-mcq1",
      "A developer opens a new Spring Boot project in IntelliJ IDEA Community and sees red errors on every import statement. What is the most likely cause?",
      [
        "The pom.xml is missing the spring-boot-starter-parent declaration",
        "IntelliJ has not yet downloaded the Maven dependencies or the Project SDK is not configured",
        "IntelliJ Community Edition cannot open Spring Boot projects",
        "The Java source files must be in the src/main/java directory for IntelliJ to recognise them"
      ],
      1,
      "Red import errors in a new project almost always mean Maven dependencies have not been downloaded yet (right-click pom.xml → Maven → Reload Project) or the Project SDK is not set (File → Project Structure → SDK). IntelliJ Community fully supports Spring Boot."
    ),
    coding(
      "installing-ide-coding1",
      "A Spring Boot main class is written below but has several issues that IntelliJ would flag. Identify and fix all compilation errors.",
      `package com.example;

// Missing import for SpringApplication
// Missing import for SpringBootApplication

public class AppMain {
    public static void main(String args) {    // wrong parameter type
        SpringApplication.run(AppMain, args); // wrong class reference syntax
    }
}`,
      `package com.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class AppMain {
    public static void main(String[] args) {           // fixed: String[] args
        SpringApplication.run(AppMain.class, args);    // fixed: AppMain.class
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 9. First Project
// ─────────────────────────────────────────────
const TOPIC_FIRST_PROJECT = {
  id: "first-project",
  title: "Creating Your First Spring Boot Project",
  courseId: "spring-boot-basics",
  section: "sb-setup",
  prev: "installing-ide",
  next: "src-main-java",

  introduction:
    "Creating a Spring Boot project from scratch is deliberately approachable: Spring Initializr (start.spring.io) generates a complete, runnable skeleton in seconds. " +
    "You visit start.spring.io, choose Maven or Gradle, select Java, pick a Spring Boot version, fill in group/artifact/name, and click the dependencies you need (Web, JPA, H2, etc.). Clicking 'Generate' downloads a ZIP with pom.xml, the main application class, a test class, and application.properties pre-configured. " +
    "The same capability is built into IntelliJ IDEA (File → New → Project → Spring Initializr) and Spring Tools 4, so you never need to leave your IDE. " +
    "Once the project is open, the main class annotated with @SpringBootApplication is the entry point. Running its main() method triggers SpringApplication.run(), which bootstraps the ApplicationContext, auto-configures all detected starters, and starts the embedded Tomcat on port 8080. " +
    "The project structure follows Maven conventions: src/main/java for source code, src/main/resources for configuration (application.properties), and src/test/java for tests. " +
    "Within a few minutes of clicking 'Generate', you will have a running web server that you can curl or open in a browser, a complete Maven build pipeline, and a test harness ready for TDD — without writing a single line of configuration yourself.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Ordering a Pre-Built PC vs. Building from Scratch",
    body:
      "Setting up a Java web project before Spring Boot was like building a PC from scratch: you sourced a motherboard, CPU, RAM, PSU, storage, and case separately, verified compatibility, assembled the components, installed the OS, and configured drivers — before doing any actual work.\n\n" +
      "Spring Initializr is the PC configurator on a retailer's website. You check boxes (8 GB RAM = spring-boot-starter-web, SSD = H2 database, GPU = Spring Security), click 'Buy', and a fully assembled, tested machine arrives at your door ready to turn on. The internals follow industry standards, and you can upgrade any component later.\n\n" +
      "The first `mvn spring-boot:run` is the moment you power on the pre-built PC for the first time: everything works immediately, and you can start doing real work within minutes of unboxing."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Generating a Project with Spring Initializr",
      explanation:
        "Spring Initializr at start.spring.io is the canonical project generator. Fill in the form, add dependencies, download, and import into your IDE.",
      code: `// What to fill in at start.spring.io:
// ─────────────────────────────────────────────
// Project:       Maven
// Language:      Java
// Spring Boot:   3.3.x (latest stable)
// Group:         com.example
// Artifact:      demo
// Name:          demo
// Description:   Demo project for Spring Boot
// Package name:  com.example.demo
// Packaging:     Jar
// Java:          21
//
// Dependencies to add:
//   ✓ Spring Web          (spring-boot-starter-web)
//   ✓ Spring Boot DevTools (auto-restart on save)
//   ✓ Lombok              (@Data, @Builder, @Slf4j)
//
// Click "GENERATE" → download demo.zip → extract → open in IntelliJ
// File → Open → navigate to the extracted folder → OK
// IntelliJ prompts "Trust project?" → Trust → Maven auto-imports

// Generated project structure:
// demo/
// ├── pom.xml
// ├── src/
// │   ├── main/
// │   │   ├── java/com/example/demo/
// │   │   │   └── DemoApplication.java
// │   │   └── resources/
// │   │       ├── application.properties
// │   │       ├── static/
// │   │       └── templates/
// │   └── test/java/com/example/demo/
// │       └── DemoApplicationTests.java
// └── .gitignore`
    },
    {
      step: 2,
      title: "Running the Application and Adding a Controller",
      explanation:
        "The generated main class runs out of the box. Start it, then add a simple controller to verify the web layer works.",
      code: `// src/main/java/com/example/demo/DemoApplication.java
package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}
// Run → console shows:
// Tomcat started on port 8080 (http) with context path ''
// Started DemoApplication in 1.432 seconds

// Add a controller in the same package:
// src/main/java/com/example/demo/WelcomeController.java
package com.example.demo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class WelcomeController {

    @GetMapping("/")
    public String home() {
        return "Spring Boot is running!";
    }

    @GetMapping("/ping")
    public String ping() {
        return "pong";
    }
}
// DevTools detects the change and restarts automatically (< 1 second)
// curl http://localhost:8080/       → Spring Boot is running!
// curl http://localhost:8080/ping   → pong`
    },
    {
      step: 3,
      title: "Running the First Integration Test",
      explanation:
        "The generated DemoApplicationTests class already contains a context-loads test. Passing this test confirms the entire ApplicationContext boots without errors.",
      code: `// src/test/java/com/example/demo/DemoApplicationTests.java
package com.example.demo;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest            // loads the full ApplicationContext for integration tests
class DemoApplicationTests {

    @Test
    void contextLoads() {
        // If the ApplicationContext fails to start (misconfiguration, missing bean),
        // this test fails and shows exactly which bean caused the problem.
    }
}

// Run test: mvn test
// [INFO] Tests run: 1, Failures: 0, Errors: 0, Skipped: 0
// [INFO] BUILD SUCCESS

// More targeted test — mock the web layer only (faster):
@WebMvcTest(WelcomeController.class)      // only loads web layer
class WelcomeControllerTest {
    @Autowired MockMvc mockMvc;

    @Test
    void pingReturnsPong() throws Exception {
        mockMvc.perform(get("/ping"))
               .andExpect(status().isOk())
               .andExpect(content().string("pong"));
    }
}`
    }
  ],

  keyTakeaways: [
    "Spring Initializr (start.spring.io) generates a complete Maven project in seconds — use it for every new project.",
    "The generated @SpringBootApplication main class runs immediately with an embedded Tomcat on port 8080.",
    "DevTools enables hot-reload: save a file and the context restarts in under a second during development.",
    "Controllers must be in the same package or a sub-package of the main class to be component-scanned.",
    "The generated contextLoads() test is the first safety net — always keep it passing.",
    "@WebMvcTest tests only the web layer without starting a real server, making them fast and focused."
  ],

  practiceQuestions: [
    mcq(
      "first-project-mcq1",
      "You create a Spring Boot project and place a @RestController class in the package com.example.utils, but the main class is in com.example.demo. HTTP requests to your controller's endpoints return 404. What is the most likely cause?",
      [
        "A @RestController must be in the same file as the @SpringBootApplication class",
        "The controller class is outside the component-scan base package, so Spring does not register it as a bean",
        "You need to add spring-boot-starter-web to pom.xml for controllers to be detected",
        "The embedded Tomcat does not serve requests from non-default packages"
      ],
      1,
      "@SpringBootApplication enables @ComponentScan from the package of the annotated class and all sub-packages. com.example.utils is not a sub-package of com.example.demo, so its beans are not scanned. Fix: move the controller to com.example.demo.utils, or add scanBasePackages = \"com.example\" to @SpringBootApplication."
    ),
    coding(
      "first-project-coding1",
      "Create a complete minimal Spring Boot application that exposes two endpoints: GET /hello returns 'Hello, World!' and GET /version returns '1.0.0'. Include the main class and the controller class.",
      `package com.example.myapp;

// TODO: Write the @SpringBootApplication main class

// TODO: Write a @RestController with:
//   GET /hello  → "Hello, World!"
//   GET /version → "1.0.0"`,
      `package com.example.myapp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
public class MyApp {
    public static void main(String[] args) {
        SpringApplication.run(MyApp.class, args);
    }
}

@RestController
class InfoController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello, World!";
    }

    @GetMapping("/version")
    public String version() {
        return "1.0.0";
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────
export const SB_BASICS_PART1A = {
  "spring-boot-basics::sb-basics-intro::what-is-spring-boot": TOPIC_WHAT_IS_SB,
  "spring-boot-basics::sb-basics-intro::sb-features": TOPIC_SB_FEATURES,
  "spring-boot-basics::sb-basics-intro::sb-advantages": TOPIC_SB_ADVANTAGES,
  "spring-boot-basics::sb-basics-intro::spring-vs-spring-boot": TOPIC_SPRING_VS_SB,
  "spring-boot-basics::sb-basics-intro::sb-architecture": TOPIC_SB_ARCHITECTURE,
  "spring-boot-basics::sb-setup::installing-java": TOPIC_INSTALLING_JAVA,
  "spring-boot-basics::sb-setup::installing-maven": TOPIC_INSTALLING_MAVEN,
  "spring-boot-basics::sb-setup::installing-ide": TOPIC_INSTALLING_IDE,
  "spring-boot-basics::sb-setup::first-project": TOPIC_FIRST_PROJECT,
};
