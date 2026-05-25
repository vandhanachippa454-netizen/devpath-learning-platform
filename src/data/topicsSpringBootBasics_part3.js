// topicsSpringBootBasics_part3.js — Spring Boot Basics Sections 7–10

const mcq = (id, question, options, answer, explanation) => ({ type: "mcq", id, question, options, answer, explanation });
const coding = (id, question, starterCode, sampleSolution) => ({ type: "coding", id, question, starterCode, sampleSolution });

// ─────────────────────────────────────────────
// SECTION 7 — Configuration
// ─────────────────────────────────────────────

// 1. app-properties-config
const TOPIC_APP_PROPERTIES_CONFIG = {
  id: "app-properties-config",
  title: "application.properties",
  courseId: "spring-boot-basics",
  section: "sb-configuration",
  prev: "request-mapping",
  next: "app-yml",
  introduction: `application.properties is the default configuration file in a Spring Boot project, located at src/main/resources. Spring Boot auto-reads it at startup and binds values to components throughout the application. You can configure the server port, database connection, logging levels, custom application properties, and much more — all without writing a single line of Java configuration code. The file uses a simple key=value format, making it easy to read and maintain.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Control Panel for a Machine",
    body: `Think of application.properties as the control panel of a complex machine. The machine (Spring Boot app) has dozens of dials and switches — port number, database URL, log level, session timeout. Without a control panel, you would have to open the machine and rewire it every time a setting changes. With application.properties, you just flip the right switch (change a value) and restart — no rewiring needed. Different environments (dev, test, prod) can have different control panels without changing the machine itself.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Common Server and App Properties",
      explanation: "The most frequently used properties control the embedded server, application name, and context path. Spring Boot reads these automatically — no extra configuration class required.",
      code: `# src/main/resources/application.properties

# ── Server ────────────────────────────────────
server.port=8080
server.servlet.context-path=/api
server.servlet.session.timeout=30m

# ── Application ───────────────────────────────
spring.application.name=my-spring-app

# ── Logging ───────────────────────────────────
logging.level.root=INFO
logging.level.com.example=DEBUG
logging.file.name=logs/app.log

# ── Jackson (JSON) ────────────────────────────
spring.jackson.date-format=yyyy-MM-dd
spring.jackson.serialization.indent-output=true`
    },
    {
      step: 2,
      title: "Database and JPA Properties",
      explanation: "Spring Boot auto-configures a DataSource when it finds a JDBC driver on the classpath. You supply the connection details in application.properties. JPA/Hibernate settings control schema generation and SQL logging.",
      code: `# ── DataSource ────────────────────────────────
spring.datasource.url=jdbc:mysql://localhost:3306/mydb
spring.datasource.username=root
spring.datasource.password=secret
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# ── JPA / Hibernate ───────────────────────────
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect

# ddl-auto options:
#   none     — no schema changes
#   validate — validate schema, no changes
#   update   — update schema (safe for dev)
#   create   — drop & recreate on every start
#   create-drop — create on start, drop on stop`
    },
    {
      step: 3,
      title: "Custom Properties and @Value Injection",
      explanation: "You can define your own properties and inject them into beans using @Value. Use the ${} placeholder syntax. Providing a default value after the colon makes the property optional.",
      code: `# Custom application properties
app.name=MyAwesomeApp
app.version=1.0.0
app.max-upload-size=10MB
app.admin.email=admin@example.com

# ── In your Spring component ──────────────────
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class AppConfig {

    @Value("\${app.name}")
    private String appName;

    @Value("\${app.version}")
    private String version;

    // Default value after colon — used if property is absent
    @Value("\${app.timeout:30}")
    private int timeoutSeconds;

    @Value("\${app.admin.email}")
    private String adminEmail;

    public String getAppInfo() {
        return appName + " v" + version;
    }
}`
    }
  ],
  keyTakeaways: [
    "application.properties lives in src/main/resources and is read automatically at startup",
    "Use server.port and server.servlet.context-path to configure the embedded server",
    "Database connection and JPA/Hibernate settings are supplied as spring.datasource.* and spring.jpa.* properties",
    "@Value(\"\\${key}\") injects property values into any Spring-managed bean",
    "A colon after the key in @Value provides a default: @Value(\"\\${key:default}\")"
  ],
  practiceQuestions: [
    mcq("sbb-app-props-q1", "Where does Spring Boot look for application.properties by default?",
      ["src/main/java", "src/main/resources", "src/test/resources", "project root"],
      1, "Spring Boot auto-discovers application.properties (and application.yml) in the src/main/resources directory on the classpath."),
    mcq("sbb-app-props-q2", "Which property changes the embedded server port?",
      ["spring.port", "server.port", "app.server.port", "spring.server.port"],
      1, "server.port is the standard Spring Boot property for the embedded Tomcat/Jetty/Undertow port. Default is 8080."),
    coding("sbb-app-props-q3",
      "Add three custom properties to application.properties and inject them into a @Component called AppSettings.",
      `# application.properties
# TODO: add app.title, app.version, app.max-connections

// AppSettings.java
@Component
public class AppSettings {
    // TODO: inject the three custom properties using @Value
}`,
      `# application.properties
app.title=Learning Platform
app.version=2.0.0
app.max-connections=100

// AppSettings.java
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class AppSettings {

    @Value("\${app.title}")
    private String title;

    @Value("\${app.version}")
    private String version;

    @Value("\${app.max-connections:50}")
    private int maxConnections;

    public String getSummary() {
        return title + " v" + version + " (max conn: " + maxConnections + ")";
    }
}`)
  ]
};

// 2. app-yml
const TOPIC_APP_YML = {
  id: "app-yml",
  title: "application.yml",
  courseId: "spring-boot-basics",
  section: "sb-configuration",
  prev: "app-properties-config",
  next: "sb-profiles",
  introduction: `application.yml is an alternative configuration format to application.properties, using YAML (YAML Ain't Markup Language) syntax. YAML uses indentation to express hierarchy, making complex nested configurations much easier to read than the repeated-prefix style of .properties files. Both formats are fully supported by Spring Boot — you can even use both at once, though most teams pick one. YAML is especially popular for Kubernetes and cloud-native applications because the same format is used for deployment manifests.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Outline vs Flat List",
    body: `application.properties is like a flat shopping list:
  groceries.dairy.milk=2L
  groceries.dairy.cheese=500g
  groceries.produce.apples=6

application.yml is like a structured outline:
  groceries:
    dairy:
      milk: 2L
      cheese: 500g
    produce:
      apples: 6

The same information is expressed, but YAML's tree structure makes the hierarchy immediately visible. For deeply nested configurations (datasource pools, security chains, cloud settings), the outline wins hands-down.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "YAML Syntax Basics and Server/App Config",
      explanation: "YAML uses indentation (2 spaces, never tabs) to express nesting. Colons followed by a space separate keys and values. Lists use a dash prefix. Comments start with #.",
      code: `# src/main/resources/application.yml

server:
  port: 8080
  servlet:
    context-path: /api
    session:
      timeout: 30m

spring:
  application:
    name: my-spring-app

logging:
  level:
    root: INFO
    com.example: DEBUG
  file:
    name: logs/app.log`
    },
    {
      step: 2,
      title: "Database and JPA in YAML",
      explanation: "Deeply nested Spring Boot properties are where YAML really shines. Instead of repeating spring.datasource. on every line, you indent once under datasource: and list the keys.",
      code: `spring:
  datasource:
    url: jdbc:mysql://localhost:3306/mydb
    username: root
    password: secret
    driver-class-name: com.mysql.cj.jdbc.Driver
    hikari:
      maximum-pool-size: 10
      minimum-idle: 2
      connection-timeout: 30000

  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true
    properties:
      hibernate:
        format_sql: true
        dialect: org.hibernate.dialect.MySQL8Dialect`
    },
    {
      step: 3,
      title: "Custom Properties and @ConfigurationProperties",
      explanation: "@ConfigurationProperties is the preferred way to bind a group of YAML properties to a typed Java class. It is more type-safe and IDE-friendly than multiple @Value annotations.",
      code: `# application.yml
app:
  name: MyAwesomeApp
  version: 1.0.0
  mail:
    host: smtp.gmail.com
    port: 587
    username: noreply@example.com
  features:
    - DARK_MODE
    - NOTIFICATIONS

# ── Java binding class ───────────────────────
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;
import java.util.List;

@Component
@ConfigurationProperties(prefix = "app")
public class AppProperties {

    private String name;
    private String version;
    private Mail mail;
    private List<String> features;

    // Getters and setters required by Spring
    public static class Mail {
        private String host;
        private int port;
        private String username;
        // getters + setters
    }
    // getters + setters for outer class
}`
    }
  ],
  keyTakeaways: [
    "application.yml expresses the same properties as application.properties but with a readable tree structure",
    "YAML uses 2-space indentation — never tabs — to represent nesting levels",
    "@ConfigurationProperties(prefix=\"app\") binds a whole YAML subtree to a typed Java class",
    "YAML supports lists (- item), multi-line strings (|), and references (&anchor / *alias)",
    "Both .properties and .yml can coexist; .properties takes precedence if both define the same key"
  ],
  practiceQuestions: [
    mcq("sbb-yml-q1", "What is the correct YAML indentation character?",
      ["Tabs", "Spaces (2 or 4)", "Dashes", "Underscores"],
      1, "YAML requires spaces for indentation — tabs are not allowed and will cause a parse error. Two spaces per level is the most common convention."),
    mcq("sbb-yml-q2", "Which annotation binds a group of YAML properties to a Java class?",
      ["@Value", "@PropertySource", "@ConfigurationProperties", "@YamlProperties"],
      2, "@ConfigurationProperties(prefix=\"prefix\") maps all keys under that prefix to fields of the annotated class, with full type safety and IDE support."),
    coding("sbb-yml-q3",
      "Write application.yml entries for a custom 'notification' group with smtp.host, smtp.port, and enabled flag. Then create a NotificationProperties class bound to it.",
      `# application.yml
# TODO: add notification:
#         smtp:
#           host: ...
#           port: ...
#         enabled: ...

// NotificationProperties.java
// TODO: create @ConfigurationProperties class`,
      `# application.yml
notification:
  smtp:
    host: smtp.example.com
    port: 587
  enabled: true

// NotificationProperties.java
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Component
@ConfigurationProperties(prefix = "notification")
public class NotificationProperties {

    private boolean enabled;
    private Smtp smtp;

    public static class Smtp {
        private String host;
        private int port;

        public String getHost() { return host; }
        public void setHost(String host) { this.host = host; }
        public int getPort() { return port; }
        public void setPort(int port) { this.port = port; }
    }

    public boolean isEnabled() { return enabled; }
    public void setEnabled(boolean enabled) { this.enabled = enabled; }
    public Smtp getSmtp() { return smtp; }
    public void setSmtp(Smtp smtp) { this.smtp = smtp; }
}`)
  ]
};

// 3. sb-profiles
const TOPIC_SB_PROFILES = {
  id: "sb-profiles",
  title: "Profiles",
  courseId: "spring-boot-basics",
  section: "sb-configuration",
  prev: "app-yml",
  next: "connecting-mysql",
  introduction: `Spring Boot Profiles let you maintain separate configurations for different environments — development, testing, staging, and production — within the same codebase. You create profile-specific property files (application-dev.properties, application-prod.yml, etc.) and activate the right profile at runtime. Beans can also be conditionally created for specific profiles using @Profile. This eliminates the "it works on my machine" problem and makes deployments safer and more predictable.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Wardrobe for Different Occasions",
    body: `Imagine you have one wardrobe with labelled sections: "Work", "Gym", "Beach". Every morning you pick a section based on your plans for the day. The clothes in each section are appropriate for that context — you would not wear beach shorts to a board meeting.

Spring Boot Profiles are exactly that wardrobe. Your application has one codebase (wardrobe), but different configuration sections: dev (local database, debug logging), prod (cloud database, minimal logging, HTTPS). You activate the right profile when you start the app — it picks the correct "outfit" automatically.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating Profile-Specific Property Files",
      explanation: "Name your files application-{profile}.properties or application-{profile}.yml. Spring Boot merges the base file with the active profile file, with the profile file taking precedence for any overlapping keys.",
      code: `# src/main/resources/application.properties  (base — all profiles)
spring.application.name=my-app
logging.level.root=INFO

# src/main/resources/application-dev.properties  (development)
server.port=8080
spring.datasource.url=jdbc:mysql://localhost:3306/mydb_dev
spring.datasource.username=root
spring.datasource.password=devpassword
spring.jpa.hibernate.ddl-auto=create-drop
logging.level.com.example=DEBUG

# src/main/resources/application-prod.properties  (production)
server.port=443
spring.datasource.url=jdbc:mysql://prod-db.example.com:3306/mydb
spring.datasource.username=prod_user
spring.datasource.password=\${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
logging.level.com.example=WARN`
    },
    {
      step: 2,
      title: "Activating a Profile",
      explanation: "You can activate a profile in three ways: in the base properties file, as a JVM argument, or as an environment variable. The environment variable approach is most common for containerised deployments.",
      code: `# Option 1: in application.properties (default active profile)
spring.profiles.active=dev

# Option 2: JVM argument when starting the JAR
java -jar myapp.jar --spring.profiles.active=prod

# Option 3: environment variable (ideal for Docker / Kubernetes)
export SPRING_PROFILES_ACTIVE=prod
java -jar myapp.jar

# Option 4: in application.yml using YAML multi-document separator (---)
# application.yml
spring:
  application:
    name: my-app

---
spring:
  config:
    activate:
      on-profile: dev
  datasource:
    url: jdbc:mysql://localhost:3306/mydb_dev

---
spring:
  config:
    activate:
      on-profile: prod
  datasource:
    url: jdbc:mysql://prod-db.example.com/mydb`
    },
    {
      step: 3,
      title: "@Profile on Beans",
      explanation: "You can annotate @Component, @Service, @Repository, or @Configuration beans with @Profile to make them only active in specific environments. This is useful for swapping implementations — e.g., a mock email service in dev vs a real SMTP service in prod.",
      code: `import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;

// Common interface
public interface EmailService {
    void sendEmail(String to, String subject, String body);
}

// Only created when 'dev' profile is active
@Service
@Profile("dev")
public class MockEmailService implements EmailService {
    @Override
    public void sendEmail(String to, String subject, String body) {
        System.out.println("[DEV MOCK] Email to: " + to + " | " + subject);
    }
}

// Only created when 'prod' profile is active
@Service
@Profile("prod")
public class SmtpEmailService implements EmailService {
    @Override
    public void sendEmail(String to, String subject, String body) {
        // Real SMTP sending logic
        System.out.println("Sending real email to: " + to);
    }
}

// The controller injects EmailService — doesn't care which profile
@RestController
public class NotificationController {
    private final EmailService emailService;

    public NotificationController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping("/notify")
    public String notify(@RequestParam String to) {
        emailService.sendEmail(to, "Hello", "Welcome!");
        return "Notification sent";
    }
}`
    }
  ],
  keyTakeaways: [
    "Profile-specific files follow the naming pattern application-{profile}.properties / .yml",
    "The base application.properties provides shared defaults; profile files override specific keys",
    "Activate profiles via spring.profiles.active property, --spring.profiles.active JVM arg, or SPRING_PROFILES_ACTIVE env var",
    "@Profile(\"dev\") on a bean means that bean is only instantiated when the dev profile is active",
    "YAML supports multiple profiles in one file using the --- document separator"
  ],
  practiceQuestions: [
    mcq("sbb-profiles-q1", "Which file name pattern creates a Spring Boot configuration for the 'staging' profile?",
      ["application.staging.properties", "application-staging.properties", "staging-application.properties", "config-staging.properties"],
      1, "Spring Boot looks for application-{profile}.properties (or .yml) in src/main/resources. So application-staging.properties activates for the 'staging' profile."),
    mcq("sbb-profiles-q2", "How do you restrict a Spring bean to only the 'prod' profile?",
      ["@ActiveProfile(\"prod\")", "@ConditionalOnProfile(\"prod\")", "@Profile(\"prod\")", "@Environment(\"prod\")"],
      2, "@Profile(\"prod\") on a @Component or @Bean method tells the Spring container to only create that bean when the 'prod' profile is active."),
    coding("sbb-profiles-q3",
      "Create two beans implementing a StorageService interface: LocalStorageService (for 'dev') and S3StorageService (for 'prod'). Both print a message in their upload() method.",
      `public interface StorageService {
    void upload(String filename);
}

// TODO: LocalStorageService — @Profile("dev")
// TODO: S3StorageService    — @Profile("prod")`,
      `import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;

public interface StorageService {
    void upload(String filename);
}

@Service
@Profile("dev")
public class LocalStorageService implements StorageService {
    @Override
    public void upload(String filename) {
        System.out.println("[DEV] Saving to local disk: " + filename);
    }
}

@Service
@Profile("prod")
public class S3StorageService implements StorageService {
    @Override
    public void upload(String filename) {
        System.out.println("[PROD] Uploading to AWS S3: " + filename);
    }
}`)
  ]
};

// ─────────────────────────────────────────────
// SECTION 8 — Database Basics
// ─────────────────────────────────────────────

// 4. connecting-mysql
const TOPIC_CONNECTING_MYSQL = {
  id: "connecting-mysql",
  title: "Connecting MySQL",
  courseId: "spring-boot-basics",
  section: "sb-database",
  prev: "sb-profiles",
  next: "jpa-basics",
  introduction: `Connecting a Spring Boot application to MySQL requires three things: the MySQL JDBC driver on the classpath, the spring-boot-starter-data-jpa dependency, and your database URL/credentials in application.properties. Spring Boot auto-configures a HikariCP connection pool and a JPA EntityManagerFactory — you do not write a single line of DataSource configuration code. Within minutes of adding two Maven dependencies, your app can persist data to a real relational database.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Connecting a Pipe to a Water Main",
    body: `Before you can use water in a new house, a plumber connects a pipe from the house to the city water main. The plumber needs three things: the right pipe size (JDBC driver), the address of the main (database URL), and authorisation (username/password).

Spring Boot auto-configures the plumbing once you supply those three pieces. You do not build the pump, the pressure regulator, or the filtration system — Spring Boot provides all that (HikariCP pool, connection management, transaction handling). You just turn on the tap (call a repository method) and water flows.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Maven Dependencies",
      explanation: "Add the JPA starter and the MySQL connector to pom.xml. Spring Boot's parent POM manages compatible versions automatically — no need to specify version numbers for managed dependencies.",
      code: `<!-- pom.xml -->
<dependencies>

    <!-- Spring Data JPA + Hibernate + HikariCP -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>

    <!-- MySQL JDBC Driver -->
    <dependency>
        <groupId>com.mysql</groupId>
        <artifactId>mysql-connector-j</artifactId>
        <scope>runtime</scope>
    </dependency>

    <!-- Web starter (if building REST APIs) -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>

</dependencies>`
    },
    {
      step: 2,
      title: "application.properties — DataSource Configuration",
      explanation: "Supply the JDBC URL, credentials, and driver class. Spring Boot reads these and configures a HikariCP pool. The ddl-auto=update setting tells Hibernate to create or update tables to match your @Entity classes.",
      code: `# application.properties

# ── Database connection ───────────────────────
spring.datasource.url=jdbc:mysql://localhost:3306/student_db?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=root123
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# ── JPA / Hibernate ───────────────────────────
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect

# ── HikariCP pool (optional tuning) ──────────
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=2
spring.datasource.hikari.connection-timeout=30000`
    },
    {
      step: 3,
      title: "Verify Connection with a Simple Entity",
      explanation: "Create a minimal @Entity class and a JpaRepository. If the app starts without errors and Hibernate prints CREATE TABLE or validates the schema, the connection is working.",
      code: `// Student.java — minimal entity to verify connection
import jakarta.persistence.*;

@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;

    // Constructors
    public Student() {}
    public Student(String name, String email) {
        this.name  = name;
        this.email = email;
    }
    // Getters and setters omitted for brevity
}

// StudentRepository.java
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
    // Spring Data provides all basic CRUD for free
}

// ConnectionTestRunner.java — verify on startup
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class ConnectionTestRunner implements CommandLineRunner {

    private final StudentRepository repo;

    public ConnectionTestRunner(StudentRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        repo.save(new Student("Alice", "alice@example.com"));
        System.out.println("Connected! Student count: " + repo.count());
    }
}`
    }
  ],
  keyTakeaways: [
    "Add spring-boot-starter-data-jpa and mysql-connector-j to pom.xml to enable JPA + MySQL",
    "spring.datasource.url, .username, and .password in application.properties are all that Spring Boot needs",
    "Spring Boot auto-configures HikariCP connection pooling — no DataSource @Bean required",
    "spring.jpa.hibernate.ddl-auto=update creates/alters tables to match @Entity classes at startup",
    "spring.jpa.show-sql=true prints every SQL statement to the console — useful during development"
  ],
  practiceQuestions: [
    mcq("sbb-mysql-q1", "Which Spring Boot starter automatically brings in Hibernate and HikariCP?",
      ["spring-boot-starter-jdbc", "spring-boot-starter-data-jpa", "spring-boot-starter-orm", "spring-boot-starter-hibernate"],
      1, "spring-boot-starter-data-jpa transitively pulls in Hibernate (JPA implementation) and HikariCP (connection pool), wired together by Spring Boot auto-configuration."),
    mcq("sbb-mysql-q2", "What does spring.jpa.hibernate.ddl-auto=create-drop do?",
      ["Creates tables only if they don't exist", "Validates schema without changes", "Drops and recreates schema on start; drops on stop", "Updates schema incrementally"],
      2, "create-drop drops all tables and recreates them each time the application starts, then drops them again on shutdown. Useful for tests but dangerous in production."),
    coding("sbb-mysql-q3",
      "Write the application.properties entries needed to connect to a MySQL database named 'school_db' on localhost, with username 'admin' and password 'pass123', and enable SQL logging.",
      `# application.properties
# TODO: add all required datasource and JPA properties`,
      `# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/school_db?useSSL=false&serverTimezone=UTC
spring.datasource.username=admin
spring.datasource.password=pass123
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect`)
  ]
};

// 5. jpa-basics
const TOPIC_JPA_BASICS = {
  id: "jpa-basics",
  title: "JPA Basics",
  courseId: "spring-boot-basics",
  section: "sb-database",
  prev: "connecting-mysql",
  next: "crud-operations",
  introduction: `JPA (Jakarta Persistence API) is a Java specification that defines how to map Java objects to relational database tables. Hibernate is the most popular JPA implementation and is bundled with Spring Boot. The core idea is Object-Relational Mapping (ORM): you annotate a plain Java class with @Entity and JPA handles all the SQL — SELECT, INSERT, UPDATE, DELETE — so you never write raw JDBC. Spring Data JPA goes one step further, providing repository interfaces with ready-made CRUD methods so you rarely even write JPQL queries.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Auto-Translator Between Two Languages",
    body: `Your Java code speaks "object language" — classes, fields, method calls. Your database speaks "table language" — rows, columns, SQL. Traditionally, a developer had to manually translate between the two by writing JDBC code full of SQL strings, PreparedStatements, and ResultSet loops.

JPA is a professional auto-translator. You write your message in object language (@Entity Student with name and email fields), and JPA translates it into the correct table language (CREATE TABLE students ..., INSERT INTO students ...) automatically. Hibernate is the specific translator Spring Boot ships with by default.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Core JPA Annotations",
      explanation: "Every JPA entity is a plain Java class annotated with @Entity. JPA maps each field to a column. @Id marks the primary key. @GeneratedValue delegates key generation to the database (auto-increment).",
      code: `import jakarta.persistence.*;
import java.time.LocalDate;

@Entity                          // marks this class as a DB table
@Table(name = "employees")       // optional: override default table name
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)  // auto-increment
    private Long id;

    @Column(name = "full_name", nullable = false, length = 100)
    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(name = "hire_date")
    private LocalDate hireDate;

    @Enumerated(EnumType.STRING)   // store enum as "ACTIVE"/"INACTIVE" not 0/1
    private EmployeeStatus status;

    @Transient                     // NOT persisted to the database
    private String temporaryNote;

    public enum EmployeeStatus { ACTIVE, INACTIVE, ON_LEAVE }

    // No-arg constructor required by JPA
    protected Employee() {}

    public Employee(String name, String email, LocalDate hireDate) {
        this.name     = name;
        this.email    = email;
        this.hireDate = hireDate;
        this.status   = EmployeeStatus.ACTIVE;
    }
    // Getters and setters ...
}`
    },
    {
      step: 2,
      title: "Spring Data JPA Repository",
      explanation: "Extend JpaRepository<Entity, IdType> and Spring Data generates the implementation at runtime. You get save(), findById(), findAll(), deleteById(), and count() for free — no SQL needed.",
      code: `import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    // ── Derived query methods (Spring Data generates SQL from method name) ──
    Optional<Employee> findByEmail(String email);

    List<Employee> findByStatus(Employee.EmployeeStatus status);

    List<Employee> findByNameContainingIgnoreCase(String keyword);

    List<Employee> findByStatusOrderByNameAsc(Employee.EmployeeStatus status);

    // ── Custom JPQL query ──────────────────────────────────────────────────
    @Query("SELECT e FROM Employee e WHERE e.hireDate >= :date")
    List<Employee> findHiredAfter(@Param("date") java.time.LocalDate date);

    // ── Native SQL query ───────────────────────────────────────────────────
    @Query(value = "SELECT * FROM employees WHERE email LIKE %:domain",
           nativeQuery = true)
    List<Employee> findByEmailDomain(@Param("domain") String domain);
}`
    },
    {
      step: 3,
      title: "Entity Relationships",
      explanation: "JPA supports four relationship types. @ManyToOne and @OneToMany are the most common. The owning side holds the foreign key column. @JoinColumn specifies the FK column name.",
      code: `// Department.java — one department has many employees
@Entity
@Table(name = "departments")
public class Department {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    // mappedBy refers to the field in Employee that owns the relationship
    @OneToMany(mappedBy = "department", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Employee> employees = new ArrayList<>();

    // constructors, getters, setters ...
}

// Employee.java — each employee belongs to one department
@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    // owning side: this table has the department_id FK column
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "department_id", nullable = false)
    private Department department;

    // constructors, getters, setters ...
}`
    }
  ],
  keyTakeaways: [
    "@Entity maps a Java class to a database table; @Id + @GeneratedValue handles the primary key",
    "@Column customises the column name, nullability, length, and uniqueness",
    "Extending JpaRepository<T, ID> gives you full CRUD without writing any SQL",
    "Spring Data derives SQL from method names: findByEmail(), findByStatusOrderByNameAsc()",
    "@ManyToOne (owning side with FK) and @OneToMany (mapped side) model parent-child relationships"
  ],
  practiceQuestions: [
    mcq("sbb-jpa-q1", "Which annotation marks a field as NOT persisted to the database?",
      ["@Ignore", "@Transient", "@NotPersisted", "@Skip"],
      1, "@Transient tells JPA to ignore that field when mapping to columns. The field exists in Java but has no corresponding database column."),
    mcq("sbb-jpa-q2", "What SQL does Spring Data generate for findByEmailContainingIgnoreCase(String s)?",
      ["SELECT * FROM t WHERE email = s", "SELECT * FROM t WHERE LOWER(email) LIKE LOWER('%s%')", "SELECT * FROM t WHERE email CONTAINS s", "SELECT * FROM t WHERE email ILIKE s"],
      1, "Spring Data translates the method name parts: findBy → WHERE, EmailContaining → LIKE '%s%', IgnoreCase → LOWER(). It generates a case-insensitive LIKE query."),
    coding("sbb-jpa-q3",
      "Create a Product @Entity with id, name, price, and category fields. Then write a ProductRepository with methods to find by category and find by price less than a given value.",
      `// Product.java
@Entity
public class Product {
    // TODO: id (auto-generated), name, price (Double), category
}

// ProductRepository.java
public interface ProductRepository extends JpaRepository<Product, Long> {
    // TODO: findByCategory, findByPriceLessThan
}`,
      `import jakarta.persistence.*;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private Double price;

    @Column(nullable = false)
    private String category;

    protected Product() {}

    public Product(String name, Double price, String category) {
        this.name     = name;
        this.price    = price;
        this.category = category;
    }
    // getters and setters ...
}

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategory(String category);
    List<Product> findByPriceLessThan(Double maxPrice);
}`)
  ]
};

// 6. crud-operations
const TOPIC_CRUD_OPERATIONS = {
  id: "crud-operations",
  title: "CRUD Operations",
  courseId: "spring-boot-basics",
  section: "sb-database",
  prev: "jpa-basics",
  next: "try-catch",
  introduction: `CRUD stands for Create, Read, Update, Delete — the four fundamental database operations. In a Spring Boot REST API, you expose these operations as HTTP endpoints: POST (create), GET (read), PUT/PATCH (update), DELETE (delete). The service layer orchestrates business logic and calls the repository, which talks to the database via JPA. This three-layer architecture (Controller → Service → Repository) keeps each layer focused on a single responsibility and makes the code easy to test and maintain.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Library System",
    body: `A library performs exactly four operations on its book catalogue:
- Add a new book (Create / POST)
- Look up a book by title or ISBN (Read / GET)
- Update a book's details — new edition, corrected author (Update / PUT)
- Remove a book from the catalogue (Delete / DELETE)

The librarian (Controller) talks to the catalogue manager (Service), who updates the physical card index (Repository → Database). Each person has a specific role — the librarian does not rearrange shelves, and the catalogue manager does not talk to patrons directly.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Entity + Repository Layer",
      explanation: "Start with the data model. The @Entity defines the table structure, and the JpaRepository provides all CRUD methods out of the box.",
      code: `// Student.java — Entity
import jakarta.persistence.*;

@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    @Column
    private String course;

    protected Student() {}

    public Student(String name, String email, String course) {
        this.name   = name;
        this.email  = email;
        this.course = course;
    }
    // Getters and Setters
    public Long getId()          { return id; }
    public String getName()      { return name; }
    public void setName(String n){ this.name = n; }
    public String getEmail()     { return email; }
    public void setEmail(String e){ this.email = e; }
    public String getCourse()    { return course; }
    public void setCourse(String c){ this.course = c; }
}

// StudentRepository.java — Repository
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByEmail(String email);
    boolean existsByEmail(String email);
}`
    },
    {
      step: 2,
      title: "Service Layer",
      explanation: "The service layer contains business logic. It uses the repository for persistence. Returning a custom ResourceNotFoundException (covered in Section 9) makes error handling explicit.",
      code: `// StudentService.java
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    // CREATE
    public Student createStudent(Student student) {
        if (repository.existsByEmail(student.getEmail())) {
            throw new RuntimeException("Email already in use: " + student.getEmail());
        }
        return repository.save(student);
    }

    // READ ALL
    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    // READ ONE
    public Student getStudentById(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Student not found: " + id));
    }

    // UPDATE
    public Student updateStudent(Long id, Student updatedData) {
        Student existing = getStudentById(id);
        existing.setName(updatedData.getName());
        existing.setEmail(updatedData.getEmail());
        existing.setCourse(updatedData.getCourse());
        return repository.save(existing);  // save() performs UPDATE when id exists
    }

    // DELETE
    public void deleteStudent(Long id) {
        Student existing = getStudentById(id);
        repository.delete(existing);
    }
}`
    },
    {
      step: 3,
      title: "Controller Layer — REST Endpoints",
      explanation: "The controller maps HTTP requests to service methods. @RequestBody deserialises JSON to Java. @PathVariable extracts URL path segments. ResponseEntity lets you control the HTTP status code.",
      code: `// StudentController.java
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    // POST /api/students — Create
    @PostMapping
    public ResponseEntity<Student> create(@RequestBody Student student) {
        Student created = service.createStudent(student);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // GET /api/students — Read all
    @GetMapping
    public List<Student> getAll() {
        return service.getAllStudents();
    }

    // GET /api/students/{id} — Read one
    @GetMapping("/{id}")
    public ResponseEntity<Student> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getStudentById(id));
    }

    // PUT /api/students/{id} — Update
    @PutMapping("/{id}")
    public ResponseEntity<Student> update(@PathVariable Long id,
                                          @RequestBody Student student) {
        return ResponseEntity.ok(service.updateStudent(id, student));
    }

    // DELETE /api/students/{id} — Delete
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteStudent(id);
        return ResponseEntity.noContent().build();  // 204 No Content
    }
}`
    }
  ],
  keyTakeaways: [
    "CRUD maps to POST (create), GET (read), PUT (update), DELETE (delete) HTTP methods",
    "The three-layer pattern — Controller → Service → Repository — separates HTTP, business logic, and data access concerns",
    "JpaRepository.save() performs INSERT when id is null and UPDATE when id exists",
    "ResponseEntity lets you set the HTTP status code explicitly (201 CREATED, 204 NO CONTENT, etc.)",
    "Always validate uniqueness constraints in the service layer before calling save() to produce meaningful error messages"
  ],
  practiceQuestions: [
    mcq("sbb-crud-q1", "Which HTTP status code should a successful POST (create) endpoint return?",
      ["200 OK", "201 Created", "202 Accepted", "204 No Content"],
      1, "201 Created is the semantically correct response when a new resource has been created. 200 OK is for successful reads or updates; 204 is for successful deletes with no response body."),
    mcq("sbb-crud-q2", "In JPA, when does repository.save(entity) perform an UPDATE instead of an INSERT?",
      ["When @Update is added to the method", "When the entity has a non-null @Id value", "When ddl-auto is set to update", "When the entity implements Serializable"],
      1, "Spring Data JPA's save() checks whether the entity is 'new' (null or zero id). If the id is set, it calls merge() on the EntityManager, which translates to an SQL UPDATE."),
    coding("sbb-crud-q3",
      "Add a PATCH endpoint to the StudentController that only updates the student's course (not name or email).",
      `// Add to StudentController:
// PATCH /api/students/{id}/course?course=Mathematics
@PatchMapping("/{id}/course")
public ResponseEntity<Student> updateCourse(@PathVariable Long id,
                                             @RequestParam String course) {
    // TODO: call a service method to update only the course field
    return null;
}

// Add to StudentService:
public Student updateCourse(Long id, String course) {
    // TODO: find student, update course, save and return
    return null;
}`,
      `// StudentService.java — add this method
public Student updateCourse(Long id, String course) {
    Student existing = getStudentById(id);
    existing.setCourse(course);
    return repository.save(existing);
}

// StudentController.java — add this endpoint
@PatchMapping("/{id}/course")
public ResponseEntity<Student> updateCourse(@PathVariable Long id,
                                             @RequestParam String course) {
    Student updated = service.updateCourse(id, course);
    return ResponseEntity.ok(updated);
}`)
  ]
};

// ─────────────────────────────────────────────
// SECTION 9 — Exception Handling
// ─────────────────────────────────────────────

// 7. try-catch
const TOPIC_TRY_CATCH = {
  id: "try-catch",
  title: "try-catch",
  courseId: "spring-boot-basics",
  section: "sb-exception",
  prev: "crud-operations",
  next: "global-exception",
  introduction: `Exception handling is how a program responds gracefully to unexpected conditions — a missing record, a bad input, a network timeout. Java uses try-catch-finally blocks to intercept exceptions at the point they occur. In Spring Boot, unhandled exceptions bubble up to the DispatcherServlet, which returns a plain 500 Internal Server Error response. By catching exceptions and returning meaningful HTTP responses with appropriate status codes, you build APIs that are easy for clients to consume and debug.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Safety Net in a Circus",
    body: `When an acrobat performs a high-wire act, the circus puts a safety net below. If the acrobat falls (exception), the net catches them gracefully — the show doesn't end in disaster. Without the net, a single slip ends the performance (app crash / 500 error).

try { risky acrobatics } is the act.
catch (FallException e) { land in the net } is the recovery.
finally { bow to the audience } runs no matter what — even if the act went perfectly.

In Spring Boot, the "safety net" for REST APIs is proper exception handling: catch the problem, return a helpful error response, and keep the application running for the next request.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Basic try-catch-finally",
      explanation: "try wraps risky code. catch handles a specific exception type. finally always runs (used for cleanup). Multiple catch blocks handle different exception types.",
      code: `import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/demo")
public class TryCatchDemoController {

    @GetMapping("/parse/{value}")
    public String parseNumber(@PathVariable String value) {
        try {
            // Risky: value might not be a valid integer
            int number = Integer.parseInt(value);
            return "Parsed successfully: " + number;

        } catch (NumberFormatException e) {
            // Handle the specific exception
            return "Invalid number format: " + value;

        } finally {
            // Always runs — useful for cleanup (closing resources, logging)
            System.out.println("parseNumber() finished for input: " + value);
        }
    }

    @GetMapping("/divide/{a}/{b}")
    public String divide(@PathVariable int a, @PathVariable int b) {
        try {
            int result = a / b;
            return a + " / " + b + " = " + result;

        } catch (ArithmeticException e) {
            return "Cannot divide by zero";

        } catch (Exception e) {
            // Generic catch-all for unexpected exceptions
            return "Unexpected error: " + e.getMessage();
        }
    }
}`
    },
    {
      step: 2,
      title: "Returning Proper HTTP Error Responses",
      explanation: "Instead of returning a plain string on error, return a ResponseEntity with the correct HTTP status code. This makes the API client-friendly and follows REST conventions.",
      code: `import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id) {
        try {
            Student student = service.getStudentById(id);
            return ResponseEntity.ok(student);  // 200 OK

        } catch (RuntimeException e) {
            // Build a structured error body
            Map<String, Object> error = new LinkedHashMap<>();
            error.put("status",  404);
            error.put("error",   "Not Found");
            error.put("message", e.getMessage());
            error.put("path",    "/api/students/" + id);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);  // 404
        }
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Student student) {
        try {
            Student saved = service.createStudent(student);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);   // 201

        } catch (RuntimeException e) {
            Map<String, Object> error = new LinkedHashMap<>();
            error.put("status",  409);
            error.put("error",   "Conflict");
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.CONFLICT).body(error);  // 409
        }
    }
}`
    },
    {
      step: 3,
      title: "try-with-resources for Auto-Closeable Objects",
      explanation: "For resources that implement AutoCloseable (streams, database connections, files), try-with-resources automatically calls close() when the block exits — even if an exception occurs. This prevents resource leaks.",
      code: `import java.io.*;
import java.nio.file.*;

@Service
public class FileProcessingService {

    public String readFile(String filePath) {
        // try-with-resources — reader.close() called automatically
        try (BufferedReader reader = new BufferedReader(new FileReader(filePath))) {

            StringBuilder content = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) {
                content.append(line).append("\\n");
            }
            return content.toString();

        } catch (FileNotFoundException e) {
            throw new RuntimeException("File not found: " + filePath, e);

        } catch (IOException e) {
            throw new RuntimeException("Error reading file: " + filePath, e);
        }
    }

    // Multiple resources in one try-with-resources
    public void copyFile(String src, String dest) {
        try (InputStream  in  = new FileInputStream(src);
             OutputStream out = new FileOutputStream(dest)) {

            byte[] buffer = new byte[4096];
            int bytesRead;
            while ((bytesRead = in.read(buffer)) != -1) {
                out.write(buffer, 0, bytesRead);
            }
            System.out.println("File copied successfully");

        } catch (IOException e) {
            throw new RuntimeException("File copy failed", e);
        }
    }
}`
    }
  ],
  keyTakeaways: [
    "try wraps risky code; catch(ExceptionType e) handles specific failures; finally always executes",
    "Catch the most specific exception type first — put broad Exception catch blocks last",
    "Return ResponseEntity with an appropriate HTTP status code (404, 409, 400) rather than a plain error string",
    "try-with-resources automatically closes AutoCloseable resources, preventing leaks",
    "Re-throw exceptions as RuntimeException when you cannot recover — let the global handler deal with it"
  ],
  practiceQuestions: [
    mcq("sbb-try-q1", "Which block in a try-catch-finally always executes?",
      ["try", "catch", "finally", "Only the block where no exception occurred"],
      2, "The finally block always runs regardless of whether an exception was thrown or caught. It is used for cleanup tasks like closing connections or releasing resources."),
    mcq("sbb-try-q2", "What is the advantage of try-with-resources over a regular try-finally?",
      ["It runs faster", "It automatically calls close() on AutoCloseable resources even if an exception occurs", "It catches more exception types", "It works without the catch block"],
      1, "try-with-resources guarantees that close() is called on each declared resource when the block exits — no need to manually call close() in a finally block, reducing boilerplate and preventing leaks."),
    coding("sbb-try-q3",
      "Write a method parseInt(String s) that returns the integer value, or -1 if parsing fails, logging the error.",
      `public int parseInt(String s) {
    // TODO: try to parse, catch NumberFormatException, return -1 on failure
}`,
      `public int parseInt(String s) {
    try {
        return Integer.parseInt(s);
    } catch (NumberFormatException e) {
        System.err.println("Failed to parse integer from: '" + s + "' — " + e.getMessage());
        return -1;
    }
}`)
  ]
};

// 8. global-exception
const TOPIC_GLOBAL_EXCEPTION = {
  id: "global-exception",
  title: "Global Exception Handling",
  courseId: "spring-boot-basics",
  section: "sb-exception",
  prev: "try-catch",
  next: "custom-exceptions",
  introduction: `Scattering try-catch blocks in every controller method creates duplication and inconsistent error responses. Spring Boot provides @RestControllerAdvice — a global exception handler that intercepts exceptions thrown anywhere in the application and converts them into structured, consistent HTTP error responses. Combined with @ExceptionHandler methods, you define the error handling logic once and it applies to every controller automatically. This is the standard approach in production Spring Boot APIs.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Airport Customer Service Desk",
    body: `Imagine every gate at an airport had its own complaints desk, each with different rules, forms, and response times. Chaos. Instead, airports centralise complaints at a single Customer Service Desk that handles all problems consistently — lost baggage, flight delays, overbooking — with a standard process.

@RestControllerAdvice is that central Customer Service Desk for your Spring Boot app. No matter which gate (controller) the problem originates from, all exceptions arrive at the same place, get processed with the same logic, and return consistent, well-structured responses to the caller.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating a Global Exception Handler",
      explanation: "@RestControllerAdvice combines @ControllerAdvice and @ResponseBody. @ExceptionHandler(SomeException.class) maps a specific exception type to a handler method. The method builds and returns the error response.",
      code: `import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // ── Handle RuntimeException (generic) ────────────────────────────────
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, Object>> handleRuntimeException(
            RuntimeException ex) {

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("timestamp", LocalDateTime.now().toString());
        body.put("status",    500);
        body.put("error",     "Internal Server Error");
        body.put("message",   ex.getMessage());

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(body);
    }

    // ── Handle IllegalArgumentException ───────────────────────────────────
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, Object>> handleBadRequest(
            IllegalArgumentException ex) {

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("timestamp", LocalDateTime.now().toString());
        body.put("status",    400);
        body.put("error",     "Bad Request");
        body.put("message",   ex.getMessage());

        return ResponseEntity.badRequest().body(body);
    }
}`
    },
    {
      step: 2,
      title: "Structured Error Response DTO",
      explanation: "Rather than building a Map every time, define an ErrorResponse record or class. This ensures all error responses have the same JSON structure, making the API predictable for clients.",
      code: `// ErrorResponse.java — reusable error DTO
import java.time.LocalDateTime;

public class ErrorResponse {

    private LocalDateTime timestamp;
    private int           status;
    private String        error;
    private String        message;
    private String        path;

    public ErrorResponse(int status, String error, String message, String path) {
        this.timestamp = LocalDateTime.now();
        this.status    = status;
        this.error     = error;
        this.message   = message;
        this.path      = path;
    }

    // Getters (Jackson needs these to serialise to JSON)
    public LocalDateTime getTimestamp() { return timestamp; }
    public int           getStatus()    { return status; }
    public String        getError()     { return error; }
    public String        getMessage()   { return message; }
    public String        getPath()      { return path; }
}

// GlobalExceptionHandler.java — updated to use ErrorResponse
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ErrorResponse> handleBadRequest(
            IllegalArgumentException ex,
            HttpServletRequest request) {

        ErrorResponse err = new ErrorResponse(
            400, "Bad Request", ex.getMessage(), request.getRequestURI()
        );
        return ResponseEntity.badRequest().body(err);
    }
}`
    },
    {
      step: 3,
      title: "Handling Validation and Spring MVC Exceptions",
      explanation: "Spring's MethodArgumentNotValidException fires when @Valid fails on a request body. @ExceptionHandler catches it and extracts field-level error messages into a list.",
      code: `import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import jakarta.servlet.http.HttpServletRequest;
import java.util.*;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // ── Validation errors (@Valid on @RequestBody) ─────────────────────
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidationErrors(
            MethodArgumentNotValidException ex,
            HttpServletRequest request) {

        List<String> errors = ex.getBindingResult()
            .getFieldErrors()
            .stream()
            .map(FieldError::getDefaultMessage)
            .toList();

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("timestamp", java.time.LocalDateTime.now().toString());
        body.put("status",    400);
        body.put("error",     "Validation Failed");
        body.put("errors",    errors);
        body.put("path",      request.getRequestURI());

        return ResponseEntity.badRequest().body(body);
    }

    // ── 404 Not Found (thrown from service layer) ──────────────────────
    @ExceptionHandler(org.springframework.web.server.ResponseStatusException.class)
    public ResponseEntity<Map<String, Object>> handleResponseStatus(
            org.springframework.web.server.ResponseStatusException ex,
            HttpServletRequest request) {

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status",  ex.getStatusCode().value());
        body.put("error",   ex.getReason());
        body.put("path",    request.getRequestURI());

        return ResponseEntity.status(ex.getStatusCode()).body(body);
    }
}`
    }
  ],
  keyTakeaways: [
    "@RestControllerAdvice creates a central exception handler that applies to all controllers in the application",
    "@ExceptionHandler(Type.class) maps a specific exception class to a handler method",
    "Define an ErrorResponse DTO to ensure all error responses share the same JSON structure",
    "MethodArgumentNotValidException carries field-level validation errors accessible via getBindingResult()",
    "More specific @ExceptionHandler methods take priority over less specific ones (e.g., ResourceNotFoundException before RuntimeException)"
  ],
  practiceQuestions: [
    mcq("sbb-global-q1", "What does @RestControllerAdvice do?",
      ["It adds REST endpoints automatically", "It intercepts exceptions from all controllers and returns structured HTTP responses", "It validates request bodies globally", "It configures the DispatcherServlet"],
      1, "@RestControllerAdvice combines @ControllerAdvice (intercepts exceptions across all controllers) and @ResponseBody (serialises the return value to JSON). It is the standard way to implement centralised error handling."),
    mcq("sbb-global-q2", "Which exception is thrown when a @Valid annotated request body fails validation?",
      ["ValidationException", "ConstraintViolationException", "MethodArgumentNotValidException", "BindException"],
      2, "When Spring validates a @RequestBody with @Valid and binding fails, it throws MethodArgumentNotValidException, which contains the list of FieldError objects describing each failed constraint."),
    coding("sbb-global-q3",
      "Write a @RestControllerAdvice handler for NullPointerException that returns a 500 response with a JSON body containing 'status', 'error', and 'message' fields.",
      `@RestControllerAdvice
public class GlobalExceptionHandler {
    // TODO: handle NullPointerException
}`,
      `import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.LinkedHashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(NullPointerException.class)
    public ResponseEntity<Map<String, Object>> handleNullPointer(
            NullPointerException ex) {

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status",  500);
        body.put("error",   "Internal Server Error");
        body.put("message", ex.getMessage() != null
                            ? ex.getMessage()
                            : "A null pointer exception occurred");

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(body);
    }
}`)
  ]
};

// 9. custom-exceptions
const TOPIC_CUSTOM_EXCEPTIONS = {
  id: "custom-exceptions",
  title: "Custom Exceptions",
  courseId: "spring-boot-basics",
  section: "sb-exception",
  prev: "global-exception",
  next: "running-app",
  introduction: `Generic exceptions like RuntimeException carry little meaning — "RuntimeException: null" tells a developer almost nothing. Custom exception classes give names to specific failure scenarios: ResourceNotFoundException, DuplicateEmailException, InsufficientStockException. Combined with @RestControllerAdvice, custom exceptions form a clean contract between your service layer (which knows what went wrong) and your API layer (which decides what HTTP response to send). They make error handling readable, testable, and self-documenting.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Specific Error Codes on a Dashboard",
    body: `When a car has a problem, the dashboard shows a specific warning light — not just a single "something is wrong" light. "Low fuel", "check engine", "tyre pressure", "battery" are all distinct signals that tell the driver exactly what action to take.

Generic RuntimeException is the single "something is wrong" light. Custom exceptions are the specific warning codes: ResourceNotFoundException tells the controller "send a 404", DuplicateEmailException means "send a 409 Conflict", InsufficientStockException means "send a 422 Unprocessable Entity". Each exception name is its own diagnostic code, routing the error to the correct handler.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Defining Custom Exception Classes",
      explanation: "Extend RuntimeException (unchecked) for most application exceptions — callers are not forced to declare them in throws clauses. Add constructors that accept a message and optionally a cause.",
      code: `// ResourceNotFoundException.java — thrown when an entity is not found
public class ResourceNotFoundException extends RuntimeException {

    private final String resourceName;
    private final Long   resourceId;

    public ResourceNotFoundException(String resourceName, Long id) {
        super(resourceName + " not found with id: " + id);
        this.resourceName = resourceName;
        this.resourceId   = id;
    }

    public String getResourceName() { return resourceName; }
    public Long   getResourceId()   { return resourceId; }
}

// DuplicateResourceException.java — thrown on uniqueness violation
public class DuplicateResourceException extends RuntimeException {

    public DuplicateResourceException(String message) {
        super(message);
    }
}

// BadRequestException.java — thrown for invalid input
public class BadRequestException extends RuntimeException {

    public BadRequestException(String message) {
        super(message);
    }

    public BadRequestException(String message, Throwable cause) {
        super(message, cause);
    }
}`
    },
    {
      step: 2,
      title: "Throwing Custom Exceptions from the Service Layer",
      explanation: "Service methods throw custom exceptions when business rules are violated. This keeps controller code clean — controllers just call the service and let the global handler manage errors.",
      code: `@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public Student getById(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Student", id));
        // Throws: "Student not found with id: 42"
    }

    public Student create(Student student) {
        if (repository.existsByEmail(student.getEmail())) {
            throw new DuplicateResourceException(
                "A student with email '" + student.getEmail() + "' already exists"
            );
        }
        if (student.getName() == null || student.getName().isBlank()) {
            throw new BadRequestException("Student name must not be blank");
        }
        return repository.save(student);
    }

    public Student update(Long id, Student data) {
        Student existing = getById(id);  // throws ResourceNotFoundException if missing

        if (!existing.getEmail().equals(data.getEmail())
                && repository.existsByEmail(data.getEmail())) {
            throw new DuplicateResourceException(
                "Email '" + data.getEmail() + "' is already in use"
            );
        }

        existing.setName(data.getName());
        existing.setEmail(data.getEmail());
        existing.setCourse(data.getCourse());
        return repository.save(existing);
    }
}`
    },
    {
      step: 3,
      title: "Wiring Custom Exceptions to the Global Handler",
      explanation: "Add @ExceptionHandler methods in @RestControllerAdvice for each custom exception. Now the exception class name determines the HTTP status automatically — no try-catch in controllers needed.",
      code: `import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // 404 — resource not found
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleNotFound(
            ResourceNotFoundException ex,
            HttpServletRequest request) {

        return buildResponse(HttpStatus.NOT_FOUND, ex.getMessage(), request.getRequestURI());
    }

    // 409 — duplicate resource
    @ExceptionHandler(DuplicateResourceException.class)
    public ResponseEntity<Map<String, Object>> handleConflict(
            DuplicateResourceException ex,
            HttpServletRequest request) {

        return buildResponse(HttpStatus.CONFLICT, ex.getMessage(), request.getRequestURI());
    }

    // 400 — bad request / invalid input
    @ExceptionHandler(BadRequestException.class)
    public ResponseEntity<Map<String, Object>> handleBadRequest(
            BadRequestException ex,
            HttpServletRequest request) {

        return buildResponse(HttpStatus.BAD_REQUEST, ex.getMessage(), request.getRequestURI());
    }

    // Helper to build a consistent error body
    private ResponseEntity<Map<String, Object>> buildResponse(
            HttpStatus status, String message, String path) {

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("timestamp", LocalDateTime.now().toString());
        body.put("status",    status.value());
        body.put("error",     status.getReasonPhrase());
        body.put("message",   message);
        body.put("path",      path);

        return ResponseEntity.status(status).body(body);
    }
}`
    }
  ],
  keyTakeaways: [
    "Custom exceptions extend RuntimeException so callers are not forced to declare them in throws clauses",
    "Name exceptions after the failure scenario: ResourceNotFoundException, DuplicateEmailException, InsufficientStockException",
    "Throw custom exceptions from the service layer — the global handler in @RestControllerAdvice maps them to HTTP status codes",
    "Each custom exception maps to one @ExceptionHandler method, one HTTP status, and one consistent error response shape",
    "A shared buildResponse() helper in @RestControllerAdvice ensures all error responses have identical JSON structure"
  ],
  practiceQuestions: [
    mcq("sbb-custom-ex-q1", "Why do most Spring Boot custom exceptions extend RuntimeException instead of Exception?",
      ["RuntimeException is faster", "RuntimeException exceptions don't need to be declared in method signatures with throws", "Only RuntimeException can be caught by @ExceptionHandler", "Exception cannot be serialised to JSON"],
      1, "RuntimeException is unchecked — callers don't need to declare it in a throws clause or wrap calls in try-catch. This keeps service and controller code clean. Checked exceptions (extending Exception) force every caller to handle or re-declare them."),
    mcq("sbb-custom-ex-q2", "A service throws ResourceNotFoundException. Which HTTP status should the @ExceptionHandler return?",
      ["400 Bad Request", "401 Unauthorized", "404 Not Found", "500 Internal Server Error"],
      2, "404 Not Found is the correct HTTP status when a requested resource does not exist. ResourceNotFoundException semantically maps to 404."),
    coding("sbb-custom-ex-q3",
      "Create an InsufficientStockException that carries the productId and requestedQuantity. Then write its @ExceptionHandler returning 422 Unprocessable Entity.",
      `// InsufficientStockException.java
public class InsufficientStockException extends RuntimeException {
    // TODO: fields: productId, requestedQuantity
    // TODO: constructor and getters
}

// In GlobalExceptionHandler:
// TODO: @ExceptionHandler for InsufficientStockException -> 422`,
      `// InsufficientStockException.java
public class InsufficientStockException extends RuntimeException {

    private final Long productId;
    private final int  requestedQuantity;

    public InsufficientStockException(Long productId, int requestedQuantity) {
        super("Insufficient stock for product " + productId
              + ". Requested: " + requestedQuantity);
        this.productId         = productId;
        this.requestedQuantity = requestedQuantity;
    }

    public Long getProductId()        { return productId; }
    public int  getRequestedQuantity(){ return requestedQuantity; }
}

// In GlobalExceptionHandler.java:
@ExceptionHandler(InsufficientStockException.class)
public ResponseEntity<Map<String, Object>> handleInsufficientStock(
        InsufficientStockException ex,
        HttpServletRequest request) {

    Map<String, Object> body = new LinkedHashMap<>();
    body.put("timestamp",          java.time.LocalDateTime.now().toString());
    body.put("status",             422);
    body.put("error",              "Unprocessable Entity");
    body.put("message",            ex.getMessage());
    body.put("productId",          ex.getProductId());
    body.put("requestedQuantity",  ex.getRequestedQuantity());
    body.put("path",               request.getRequestURI());

    return ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(body);
}`)
  ]
};

// ─────────────────────────────────────────────
// SECTION 10 — Running and Testing
// ─────────────────────────────────────────────

// 10. running-app
const TOPIC_RUNNING_APP = {
  id: "running-app",
  title: "Running Application",
  courseId: "spring-boot-basics",
  section: "sb-running-testing",
  prev: "custom-exceptions",
  next: "postman-testing",
  introduction: `A Spring Boot application is a self-contained executable JAR with an embedded web server (Tomcat by default). You can run it directly from an IDE, from the command line with Maven, or as a standalone JAR — no external server installation required. The entry point is a class annotated with @SpringBootApplication and a standard main() method that calls SpringApplication.run(). Understanding how to run, configure, and package the application is essential for every Spring Boot developer.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Self-Contained Food Truck vs a Restaurant",
    body: `A traditional Java EE application is like a restaurant — you need to rent a building (install an application server like JBoss or WebLogic), set up the kitchen (configure the server), and then install your menu (deploy your WAR). The building and the restaurant are separate.

A Spring Boot application is like a food truck. The truck has everything built in — the kitchen, the oven, the generator. You just turn the key and you are ready to serve. No separate building required. You can drive it anywhere (deploy to any server with Java installed) or park it in the cloud (containerise it). That is the power of the embedded Tomcat server.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "The @SpringBootApplication Entry Point",
      explanation: "@SpringBootApplication is a composed annotation combining @SpringBootConfiguration, @EnableAutoConfiguration, and @ComponentScan. SpringApplication.run() bootstraps the application context and starts the embedded server.",
      code: `// MyApplication.java — entry point
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
// Equivalent to:
//   @SpringBootConfiguration     — marks this as a configuration class
//   @EnableAutoConfiguration     — enables Spring Boot auto-config
//   @ComponentScan               — scans this package and sub-packages for beans
public class MyApplication {

    public static void main(String[] args) {
        SpringApplication.run(MyApplication.class, args);
        // This:
        //  1. Creates the ApplicationContext
        //  2. Registers all @Component/@Service/@Repository/@Controller beans
        //  3. Applies auto-configuration (DataSource, JPA, MVC, etc.)
        //  4. Starts the embedded Tomcat on the configured port
        //  5. Prints the startup banner and logs
    }
}

/*
  Startup output (summarised):
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
...
  :: Spring Boot ::               (v3.x.x)

  Started MyApplication in 2.847 seconds (JVM running for 3.3)
*/`
    },
    {
      step: 2,
      title: "Running from IDE, Maven, and as a JAR",
      explanation: "There are three common ways to run a Spring Boot application: right-click in the IDE, the Maven Spring Boot plugin during development, and as a packaged JAR for deployment.",
      code: `# ── Option 1: Run from IDE ─────────────────────────────────────────
# Right-click MyApplication.java → Run 'MyApplication.main()'
# or press the green ▶ button in IntelliJ / STS

# ── Option 2: Maven Spring Boot plugin (hot-reload in dev) ──────────
mvn spring-boot:run
# Add DevTools dependency for automatic restart on code changes:
# <dependency>
#     <groupId>org.springframework.boot</groupId>
#     <artifactId>spring-boot-devtools</artifactId>
#     <optional>true</optional>
# </dependency>

# ── Option 3: Build and run the JAR ─────────────────────────────────
# Step 1: Package
mvn clean package -DskipTests

# Step 2: Run (JAR is in the target/ directory)
java -jar target/my-app-0.0.1-SNAPSHOT.jar

# Step 3: Override properties at runtime
java -jar target/my-app-0.0.1-SNAPSHOT.jar \\
     --server.port=9090 \\
     --spring.profiles.active=prod

# ── Verify it is running ──────────────────────────────────────────────
# Open browser or curl:
curl http://localhost:8080/api/students
# Expected: [] or a list of students`
    },
    {
      step: 3,
      title: "CommandLineRunner and ApplicationRunner for Startup Logic",
      explanation: "Implement CommandLineRunner or ApplicationRunner to execute code once the application context is fully loaded. Useful for seeding test data, warming up caches, or printing startup diagnostics.",
      code: `import org.springframework.boot.*;
import org.springframework.stereotype.Component;

// CommandLineRunner — receives raw String[] args
@Component
public class DataSeeder implements CommandLineRunner {

    private final StudentRepository studentRepo;
    private final StudentService    studentService;

    public DataSeeder(StudentRepository repo, StudentService svc) {
        this.studentRepo    = repo;
        this.studentService = svc;
    }

    @Override
    public void run(String... args) throws Exception {
        // Only seed if the table is empty
        if (studentRepo.count() == 0) {
            studentService.createStudent(new Student("Alice", "alice@example.com", "Java"));
            studentService.createStudent(new Student("Bob",   "bob@example.com",   "Python"));
            System.out.println("Seeded " + studentRepo.count() + " students");
        }
    }
}

// ApplicationRunner — receives typed ApplicationArguments
@Component
public class StartupDiagnostics implements ApplicationRunner {

    @Override
    public void run(ApplicationArguments args) throws Exception {
        System.out.println("=== Application Started ===");
        System.out.println("Active profiles : " + java.util.Arrays.toString(args.getSourceArgs()));
        System.out.println("Option names    : " + args.getOptionNames());
    }
}`
    }
  ],
  keyTakeaways: [
    "@SpringBootApplication enables component scanning, auto-configuration, and marks the entry point class",
    "SpringApplication.run() bootstraps the entire application context and starts the embedded Tomcat",
    "Use mvn spring-boot:run during development and java -jar target/*.jar for deployment",
    "Pass runtime overrides with --server.port=9090 or --spring.profiles.active=prod after the JAR name",
    "Implement CommandLineRunner or ApplicationRunner to run initialisation logic after the context loads"
  ],
  practiceQuestions: [
    mcq("sbb-run-q1", "What three annotations does @SpringBootApplication combine?",
      ["@Component, @Autowired, @Configuration", "@SpringBootConfiguration, @EnableAutoConfiguration, @ComponentScan", "@Service, @Repository, @Controller", "@Bean, @Primary, @Qualifier"],
      1, "@SpringBootApplication is a meta-annotation composed of @SpringBootConfiguration (marks config class), @EnableAutoConfiguration (triggers auto-config), and @ComponentScan (scans the current package and sub-packages for beans)."),
    mcq("sbb-run-q2", "How do you pass a runtime property override when running a Spring Boot JAR?",
      ["Add it to pom.xml", "Edit application.properties before packaging", "Pass --property.key=value as a command-line argument after the JAR name", "Use an environment file named overrides.properties"],
      2, "Command-line arguments prefixed with -- override application.properties values. Example: java -jar app.jar --server.port=9090. Spring Boot's property hierarchy gives command-line arguments the highest priority."),
    coding("sbb-run-q3",
      "Write a CommandLineRunner that prints 'Application is running on port: <port>' at startup, injecting the server.port property with @Value.",
      `@Component
public class StartupMessage implements CommandLineRunner {
    // TODO: inject server.port
    // TODO: implement run() to print the port
}`,
      `import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class StartupMessage implements CommandLineRunner {

    @Value("\${server.port:8080}")
    private int serverPort;

    @Override
    public void run(String... args) {
        System.out.println("Application is running on port: " + serverPort);
    }
}`)
  ]
};

// 11. postman-testing
const TOPIC_POSTMAN_TESTING = {
  id: "postman-testing",
  title: "Postman Testing",
  courseId: "spring-boot-basics",
  section: "sb-running-testing",
  prev: "running-app",
  next: "basic-unit-testing",
  introduction: `Postman is a popular GUI tool for sending HTTP requests to REST APIs and inspecting responses without writing any frontend code. When developing a Spring Boot REST API, Postman lets you test every endpoint immediately — create records with POST, fetch them with GET, update with PUT, and delete with DELETE. You can set headers, send JSON bodies, manage authentication tokens, and organise requests into collections for team sharing. Postman is the de-facto standard for manual API testing during development.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Universal Remote Control",
    body: `Imagine buying a new TV without a remote. You would need to write a custom app just to change the channel. Postman is a universal remote control for REST APIs — it works with any HTTP server, any endpoint, any content type. You point it at your Spring Boot app's address, press the buttons (configure the HTTP method, headers, body), and see exactly what the TV (server) sends back. No frontend, no coding, just instant feedback on whether your API is working correctly.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Testing CRUD Endpoints with Postman",
      explanation: "Each HTTP method maps to a Postman request. For POST and PUT, set the Body tab to raw + JSON and paste the request payload. For GET and DELETE, the URL is usually enough.",
      code: `// ── Your Spring Boot REST API endpoints ──────────────────────────────

// GET    /api/students         → list all students
// GET    /api/students/{id}    → get one student
// POST   /api/students         → create a student
// PUT    /api/students/{id}    → update a student
// DELETE /api/students/{id}    → delete a student

/* ── Postman: POST /api/students ─────────────────────────────────────
   Method : POST
   URL    : http://localhost:8080/api/students
   Headers: Content-Type: application/json
   Body   : raw → JSON
   {
     "name":   "Alice",
     "email":  "alice@example.com",
     "course": "Spring Boot"
   }

   Expected response: 201 Created
   {
     "id":     1,
     "name":   "Alice",
     "email":  "alice@example.com",
     "course": "Spring Boot"
   }
*/

/* ── Postman: GET /api/students/1 ────────────────────────────────────
   Method : GET
   URL    : http://localhost:8080/api/students/1
   Headers: (none required)

   Expected response: 200 OK
   { "id": 1, "name": "Alice", "email": "alice@example.com", "course": "Spring Boot" }

   If id=999 does not exist:
   Response: 404 Not Found
   { "status": 404, "error": "Not Found", "message": "Student not found with id: 999" }
*/`
    },
    {
      step: 2,
      title: "Organising Requests into Collections",
      explanation: "A Postman Collection is a folder of related requests. Save all endpoints for your API in one collection. Collections can be exported as JSON and committed to version control, enabling the entire team to use the same tests.",
      code: `/* ── How to create a Postman Collection ─────────────────────────────
   1. Open Postman → click "New Collection" → name it "Student API"

   2. Add requests:
      - GET  All Students    → GET  http://localhost:8080/api/students
      - GET  Student By Id   → GET  http://localhost:8080/api/students/{{studentId}}
      - POST Create Student  → POST http://localhost:8080/api/students
      - PUT  Update Student  → PUT  http://localhost:8080/api/students/{{studentId}}
      - DELETE Student       → DELETE http://localhost:8080/api/students/{{studentId}}

   3. Use variables ({{studentId}}) for reusable values
      Collection → Variables → Add: studentId = 1

   4. Export collection: ••• menu → Export → Collection v2.1
      Commit Student-API.postman_collection.json to your repo

   ── Automated tests in the Tests tab ─────────────────────────────────
   // Paste this in the Tests tab of the POST request:
   pm.test("Status is 201", function () {
       pm.response.to.have.status(201);
   });

   pm.test("Response has id", function () {
       const body = pm.response.json();
       pm.expect(body).to.have.property("id");
       pm.expect(body.id).to.be.a("number");
   });

   // Save the created id for use in subsequent requests:
   const body = pm.response.json();
   pm.collectionVariables.set("studentId", body.id);
*/`
    },
    {
      step: 3,
      title: "Testing Error Scenarios and Headers",
      explanation: "Good API testing includes verifying error responses. Test that your global exception handler returns the correct status codes for invalid requests. Also verify the Content-Type header in responses.",
      code: `/* ── Testing 404 Not Found ───────────────────────────────────────────
   GET http://localhost:8080/api/students/9999

   Expected:
   Status: 404 Not Found
   Body:
   {
     "timestamp": "2024-01-15T10:30:00",
     "status":    404,
     "error":     "Not Found",
     "message":   "Student not found with id: 9999",
     "path":      "/api/students/9999"
   }

── Testing 409 Conflict (duplicate email) ───────────────────────────
   POST http://localhost:8080/api/students
   Body: { "name": "Alice", "email": "alice@example.com", "course": "Java" }
   (Sending same email twice)

   Expected:
   Status: 409 Conflict
   Body: { "status": 409, "error": "Conflict", "message": "..." }

── Checking response headers ─────────────────────────────────────────
   In the response Headers tab:
   Content-Type: application/json   ← Spring Boot sets this automatically
   Transfer-Encoding: chunked

── Adding a Bearer token for secured endpoints ───────────────────────
   Authorization tab → Bearer Token → paste your JWT
   Postman adds: Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
*/

// Postman Tests tab — validate error response shape:
pm.test("404 has correct structure", function () {
    const body = pm.response.json();
    pm.expect(body).to.have.all.keys("timestamp", "status", "error", "message");
    pm.expect(body.status).to.equal(404);
});`
    }
  ],
  keyTakeaways: [
    "Postman sends HTTP requests and displays responses — no frontend code needed to test a REST API",
    "Set Content-Type: application/json in the Headers tab and use the raw JSON body for POST/PUT requests",
    "Use {{variableName}} in URLs and Collection Variables to make requests reusable across tests",
    "The Tests tab supports JavaScript assertions with pm.test() and pm.expect() for automated response validation",
    "Export collections as JSON and commit them to version control so the whole team uses identical API tests"
  ],
  practiceQuestions: [
    mcq("sbb-postman-q1", "Which Postman body type should you select when sending JSON to a POST endpoint?",
      ["form-data", "x-www-form-urlencoded", "raw → JSON", "binary"],
      2, "Select Body → raw → and choose JSON from the dropdown. This sets the Content-Type header to application/json and lets you type a JSON object that Spring Boot deserialises with @RequestBody."),
    mcq("sbb-postman-q2", "What does pm.collectionVariables.set('id', value) do in the Postman Tests tab?",
      ["Saves a variable only for the current request", "Saves a variable shared across all requests in the collection", "Sends a new request with the variable", "Logs the variable to Postman Console"],
      1, "pm.collectionVariables.set() saves a variable at the collection scope, accessible by all requests in that collection via {{variableName}}. This is how you chain requests — store the id from a POST response, then use it in subsequent GET/PUT/DELETE requests."),
    coding("sbb-postman-q3",
      "Write a Spring Boot endpoint GET /api/health that returns a JSON object with 'status': 'UP' and 'timestamp': <current time>. Then describe the Postman test to verify it.",
      `// HealthController.java
@RestController
public class HealthController {
    // TODO: GET /api/health returning { status, timestamp }
}

/* Postman test to verify:
   - Status is 200
   - Body has 'status' field equal to 'UP'
*/`,
      `// HealthController.java
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class HealthController {

    @GetMapping("/health")
    public Map<String, Object> health() {
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("status",    "UP");
        response.put("timestamp", LocalDateTime.now().toString());
        return response;
    }
}

/* Postman test (Tests tab):
   Method : GET
   URL    : http://localhost:8080/api/health
   Tests  :
   pm.test("Status is 200", () => {
       pm.response.to.have.status(200);
   });
   pm.test("Status field is UP", () => {
       const body = pm.response.json();
       pm.expect(body.status).to.equal("UP");
   });
   pm.test("Timestamp is present", () => {
       pm.expect(pm.response.json()).to.have.property("timestamp");
   });
*/`)
  ]
};

// 12. basic-unit-testing
const TOPIC_BASIC_UNIT_TESTING = {
  id: "basic-unit-testing",
  title: "Basic Unit Testing",
  courseId: "spring-boot-basics",
  section: "sb-running-testing",
  prev: "postman-testing",
  next: null,
  introduction: `Unit testing verifies that individual components of your application work correctly in isolation. In Spring Boot, JUnit 5 is the standard testing framework and Mockito is used to mock dependencies. The spring-boot-starter-test dependency bundles both, plus AssertJ for fluent assertions and MockMvc for testing controllers. A good unit test is fast (no database, no network), focused (tests one behaviour), and independent (does not depend on other tests). Tests are the safety net that lets you refactor code confidently.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Quality Control on an Assembly Line",
    body: `A car factory does not wait until the car is fully assembled to check quality. Each component — engine, gearbox, brakes — is tested individually before it is installed. If the engine fails its test, it is fixed before it ever reaches the car body. Finding the defect early is fast and cheap.

Unit tests are the quality control stations for individual software components. You test the service layer without the database (mock the repository), the controller without the full server (use MockMvc), and the utility methods in pure isolation. Problems found at this stage take minutes to fix. Problems found in production take hours.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Testing the Service Layer with Mockito",
      explanation: "@ExtendWith(MockitoExtension.class) enables Mockito annotations. @Mock creates a mock repository. @InjectMocks creates the service with the mock injected. Mockito stubs the mock's behaviour with when().thenReturn().",
      code: `import org.junit.jupiter.api.*;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)         // activates @Mock and @InjectMocks
class StudentServiceTest {

    @Mock
    private StudentRepository repository;   // Mockito creates a fake repository

    @InjectMocks
    private StudentService service;         // service gets the mock injected

    @Test
    void getById_existingId_returnsStudent() {
        // ARRANGE — tell the mock what to return
        Student alice = new Student("Alice", "alice@example.com", "Java");
        when(repository.findById(1L)).thenReturn(Optional.of(alice));

        // ACT — call the real service method
        Student result = service.getById(1L);

        // ASSERT — verify the result
        assertThat(result.getName()).isEqualTo("Alice");
        assertThat(result.getEmail()).isEqualTo("alice@example.com");
    }

    @Test
    void getById_missingId_throwsResourceNotFoundException() {
        // ARRANGE — mock returns empty Optional
        when(repository.findById(99L)).thenReturn(Optional.empty());

        // ACT + ASSERT — verify the exception is thrown
        assertThatThrownBy(() -> service.getById(99L))
            .isInstanceOf(ResourceNotFoundException.class)
            .hasMessageContaining("99");
    }

    @Test
    void createStudent_duplicateEmail_throwsDuplicateResourceException() {
        // ARRANGE
        when(repository.existsByEmail("alice@example.com")).thenReturn(true);

        Student duplicate = new Student("Alice2", "alice@example.com", "Python");

        // ACT + ASSERT
        assertThatThrownBy(() -> service.create(duplicate))
            .isInstanceOf(DuplicateResourceException.class);

        verify(repository, never()).save(any()); // save() must NOT be called
    }
}`
    },
    {
      step: 2,
      title: "Testing the Controller Layer with MockMvc",
      explanation: "@WebMvcTest loads only the web layer (controller + MVC config) — no full application context. MockMvc simulates HTTP requests without starting a real server. @MockBean replaces the real service with a Mockito mock.",
      code: `import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(StudentController.class)   // only loads StudentController
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;           // performs fake HTTP requests

    @MockBean
    private StudentService service;    // replaces the real service

    @Test
    void getById_existingStudent_returns200() throws Exception {
        Student alice = new Student("Alice", "alice@example.com", "Java");
        when(service.getById(1L)).thenReturn(alice);

        mockMvc.perform(get("/api/students/1")
                .contentType(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.name").value("Alice"))
            .andExpect(jsonPath("$.email").value("alice@example.com"));
    }

    @Test
    void getById_missing_returns404() throws Exception {
        when(service.getById(99L))
            .thenThrow(new ResourceNotFoundException("Student", 99L));

        mockMvc.perform(get("/api/students/99"))
            .andExpect(status().isNotFound())
            .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    void create_validBody_returns201() throws Exception {
        String json = """
            { "name": "Bob", "email": "bob@example.com", "course": "Python" }
            """;
        Student saved = new Student("Bob", "bob@example.com", "Python");
        when(service.create(any(Student.class))).thenReturn(saved);

        mockMvc.perform(post("/api/students")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.name").value("Bob"));
    }
}`
    },
    {
      step: 3,
      title: "Integration Testing with @SpringBootTest",
      explanation: "@SpringBootTest loads the full application context. Combined with @AutoConfigureMockMvc, it tests the complete request-to-database flow. Use an H2 in-memory database in the test classpath to avoid touching the real MySQL database.",
      code: `// src/test/resources/application.properties
// spring.datasource.url=jdbc:h2:mem:testdb
// spring.datasource.driver-class-name=org.h2.Driver
// spring.jpa.hibernate.ddl-auto=create-drop

/* pom.xml — add H2 test dependency */
// <dependency>
//     <groupId>com.h2database</groupId>
//     <artifactId>h2</artifactId>
//     <scope>test</scope>
// </dependency>

import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest                    // loads full application context
@AutoConfigureMockMvc              // configures MockMvc automatically
class StudentIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private StudentRepository repository;

    @BeforeEach
    void setUp() {
        repository.deleteAll();    // reset DB before each test
    }

    @Test
    void createAndRetrieveStudent() throws Exception {
        // Create
        String json = """
            {"name":"Alice","email":"alice@test.com","course":"Java"}
            """;

        String response = mockMvc.perform(post("/api/students")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
            .andExpect(status().isCreated())
            .andReturn().getResponse().getContentAsString();

        // Extract id and retrieve
        long id = com.fasterxml.jackson.databind.json.JsonMapper.builder()
            .build().readTree(response).get("id").asLong();

        mockMvc.perform(get("/api/students/" + id))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.name").value("Alice"));
    }
}`
    }
  ],
  keyTakeaways: [
    "spring-boot-starter-test bundles JUnit 5, Mockito, AssertJ, and MockMvc — all you need for testing",
    "@ExtendWith(MockitoExtension.class) + @Mock + @InjectMocks tests the service layer without any Spring context",
    "@WebMvcTest loads only the controller layer; @MockBean replaces real dependencies with mocks",
    "@SpringBootTest loads the full context for integration tests — pair with H2 in-memory DB to avoid hitting production MySQL",
    "The AAA pattern (Arrange–Act–Assert) keeps tests readable: set up data, call the method, verify the result"
  ],
  practiceQuestions: [
    mcq("sbb-unit-q1", "What is the difference between @Mock and @MockBean?",
      ["They are identical", "@Mock is for Mockito unit tests without Spring; @MockBean registers a mock in the Spring application context", "@MockBean creates a real bean; @Mock creates a fake", "@Mock works with JUnit 4; @MockBean works with JUnit 5"],
      1, "@Mock (Mockito) creates a mock object in a plain Java test — no Spring context needed. @MockBean (Spring Boot Test) creates a Mockito mock AND registers it in the Spring application context, replacing the real bean. Use @Mock with @ExtendWith(MockitoExtension.class) and @MockBean with @WebMvcTest or @SpringBootTest."),
    mcq("sbb-unit-q2", "Which annotation limits the test to loading only the web/controller layer?",
      ["@SpringBootTest", "@DataJpaTest", "@WebMvcTest", "@RestClientTest"],
      2, "@WebMvcTest(Controller.class) loads only the Spring MVC infrastructure and the specified controller — no JPA, no services, no full context. This makes controller tests fast and focused."),
    coding("sbb-unit-q3",
      "Write a Mockito unit test for a StudentService.create() method that verifies the student is saved when the email is not already in use.",
      `@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository repository;

    @InjectMocks
    private StudentService service;

    @Test
    void create_newEmail_savesAndReturnsStudent() {
        // TODO: arrange mock, act, assert
    }
}`,
      `import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository repository;

    @InjectMocks
    private StudentService service;

    @Test
    void create_newEmail_savesAndReturnsStudent() {
        // ARRANGE
        Student newStudent = new Student("Charlie", "charlie@example.com", "Spring Boot");

        when(repository.existsByEmail("charlie@example.com")).thenReturn(false);
        when(repository.save(newStudent)).thenReturn(newStudent);

        // ACT
        Student result = service.create(newStudent);

        // ASSERT
        assertThat(result.getName()).isEqualTo("Charlie");
        verify(repository, times(1)).save(newStudent);  // save called exactly once
    }
}`)
  ]
};

// ─────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────

export const SB_BASICS_PART3 = {
  "spring-boot-basics::sb-configuration::app-properties-config": TOPIC_APP_PROPERTIES_CONFIG,
  "spring-boot-basics::sb-configuration::app-yml":               TOPIC_APP_YML,
  "spring-boot-basics::sb-configuration::sb-profiles":           TOPIC_SB_PROFILES,
  "spring-boot-basics::sb-database::connecting-mysql":           TOPIC_CONNECTING_MYSQL,
  "spring-boot-basics::sb-database::jpa-basics":                 TOPIC_JPA_BASICS,
  "spring-boot-basics::sb-database::crud-operations":            TOPIC_CRUD_OPERATIONS,
  "spring-boot-basics::sb-exception::try-catch":                 TOPIC_TRY_CATCH,
  "spring-boot-basics::sb-exception::global-exception":          TOPIC_GLOBAL_EXCEPTION,
  "spring-boot-basics::sb-exception::custom-exceptions":         TOPIC_CUSTOM_EXCEPTIONS,
  "spring-boot-basics::sb-running-testing::running-app":         TOPIC_RUNNING_APP,
  "spring-boot-basics::sb-running-testing::postman-testing":     TOPIC_POSTMAN_TESTING,
  "spring-boot-basics::sb-running-testing::basic-unit-testing":  TOPIC_BASIC_UNIT_TESTING,
};
